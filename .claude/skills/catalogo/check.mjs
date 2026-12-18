import { execSync } from 'node:child_process'
import { readFileSync, readdirSync, statSync } from 'node:fs'
import { join, relative } from 'node:path'

const root = execSync('git rev-parse --show-toplevel').toString().trim()
const catalog = join(root, 'src/catalog')
const sinceAt = process.argv.indexOf('--since')
const since = sinceAt > 0 ? process.argv[sinceAt + 1] : ''
const changedOnly = process.argv.includes('--changed') || !!since
const base = since || 'HEAD'
try {
  execSync(`git rev-parse --verify --quiet ${base}^{commit}`, { cwd: root, stdio: 'ignore' })
} catch {
  console.log(`--since ${base}: no es un commit de este repo. Se pasa su hash.`)
  process.exit(1)
}

const walk = (dir) =>
  readdirSync(dir).flatMap((name) => {
    const path = join(dir, name)
    return statSync(path).isDirectory() ? walk(path) : path.endsWith('.ts') ? [path] : []
  })

const changed = () => {
  const tracked = execSync(`git diff --name-only ${base}`, { cwd: root }).toString().split('\n')
  const untracked = execSync('git ls-files --others --exclude-standard', { cwd: root }).toString().split('\n')
  return new Set([...tracked, ...untracked].filter(Boolean).map((file) => join(root, file)))
}

const kindOf = (file) => {
  const path = relative(catalog, file)
  const [frontier, layer, folder] = path.split('/')
  if (frontier === 'example' || path.endsWith('/example.ts') || layer === 'example') return 'example'
  if (layer === 'widgets' && folder === 'examples') return 'example'
  if (layer === 'core') return 'core'
  if (layer === 'primitives') return 'primitive'
  if (layer === 'containers') return 'container'
  if (layer === 'widgets') return 'widget'
  return 'other'
}

const frontierOf = (file) => relative(catalog, file).split('/')[0]
const widgetOf = (file) => {
  const [, layer, folder] = relative(catalog, file).split('/')
  return layer === 'widgets' && folder !== 'examples' ? folder : ''
}

const bases = new Set(
  walk(catalog)
    .filter((file) => kindOf(file) === 'core')
    .flatMap((file) => [...readFileSync(file, 'utf8').matchAll(/export (?:abstract )?class (\w+)/g)].map((m) => m[1])),
)

const declarative = ['widget', 'container', 'example']

const rules = [
  {
    id: 'comentario',
    level: 'error',
    test: (line) => /(^|[^:'"`])\/\/|\/\*/.test(line),
  },
  {
    id: 'console',
    level: 'error',
    test: (line) => /\bconsole\./.test(line),
  },
  {
    id: 'colecciones en código declarativo',
    level: 'error',
    kinds: declarative,
    test: (line) => /\.(map|filter|find|forEach|some|every|reduce|flatMap)\(/.test(line),
  },
  {
    id: 'colecciones en primitiva',
    level: 'aviso',
    kinds: ['primitive'],
    test: (line) => /\.(map|filter|find|forEach|some|every|reduce|flatMap)\(/.test(line),
  },
  {
    id: 'comprobación defensiva',
    level: 'error',
    kinds: declarative,
    test: (line) => /typeof |Array\.isArray|instanceof /.test(line),
  },
  {
    id: 'widget con código',
    level: 'error',
    kinds: ['widget', 'example'],
    test: (line) => /^\s+(const|let|if|for)\b|\bthis\.set\(/.test(line),
  },
  {
    id: 'new HtmlContainer suelto',
    level: 'error',
    kinds: ['primitive', 'container', 'widget', 'example', 'other'],
    test: (line) => /new HtmlContainer\(/.test(line),
  },
  {
    id: 'clave de port inventada',
    level: 'error',
    test: (line) => /\bport\.(?!input\b|trigger\b|relations\b)\w+/.test(line),
  },
  {
    id: 'static en widget',
    level: 'error',
    kinds: ['widget'],
    test: (line) => /^\s+static\s/.test(line),
  },
  {
    id: 'maquinaria de tipos',
    level: 'error',
    test: (line) => /\binfer\s|\bin keyof\b|type \w+<.*> = .* extends .*\?/.test(line),
  },
  {
    id: 'escape del tipado',
    level: 'error',
    test: (line) => /\bas any\b|: any\b|@ts-ignore|@ts-expect-error/.test(line),
  },
  {
    id: 'extends',
    level: 'error',
    test: (line, file) => {
      const match = line.match(/class (\w+) extends (\w+)/)
      if (!match) return false
      const [, , base] = match
      const kind = kindOf(file)
      if (kind === 'widget') return base !== 'Widget'
      if (kind === 'example') return !['Widget', 'Breakdown', ...bases].includes(base)
      if (kind === 'primitive' || kind === 'container') return !bases.has(base)
      return false
    },
  },
  {
    id: 'import de un widget hermano',
    level: 'aviso',
    kinds: ['widget', 'example'],
    test: (line, file) => {
      const own = widgetOf(file)
      if (!own) return false
      const match = line.match(/from '(?:catalog\/\w+\/widgets\/|\.\.\/)([\w-]+)/)
      return !!match && match[1] !== own
    },
  },
  {
    id: 'nodo del DOM a mano en primitiva',
    level: 'aviso',
    kinds: ['primitive'],
    test: (line) => /document\.createElement\(/.test(line),
  },
  {
    id: 'import de otra frontera',
    level: 'aviso',
    test: (line, file) => {
      const own = frontierOf(file)
      if (own === 'example') return false
      const match = line.match(/from 'catalog\/(\w+)\//)
      return !!match && match[1] !== own
    },
  },
]

const files = walk(catalog).filter((file) => !changedOnly || changed().has(file))
const found = []

for (const file of files) {
  const kind = kindOf(file)
  readFileSync(file, 'utf8').split('\n').forEach((line, index) => {
    for (const rule of rules) {
      if (rule.kinds && !rule.kinds.includes(kind)) continue
      if (rule.test(line, file)) found.push({ rule, file, line: index + 1, text: line.trim() })
    }
  })
}

const coreTouched = execSync(since ? `git diff --name-only ${base} -- src/core` : 'git status --porcelain -- src/core', { cwd: root }).toString().trim()

const byRule = new Map()
for (const item of found) byRule.set(item.rule.id, [...(byRule.get(item.rule.id) ?? []), item])

console.log(changedOnly ? `revisando ${files.length} archivos cambiados desde ${base}` : `revisando ${files.length} archivos de src/catalog`)
if (changedOnly && !files.length) console.log('nada cambió en src/catalog: este resultado no revisó nada')
for (const [id, items] of byRule) {
  console.log(`\n[${items[0].rule.level}] ${id} (${items.length})`)
  for (const { file, line, text } of items) console.log(`  ${relative(root, file)}:${line}  ${text.slice(0, 100)}`)
}
if (coreTouched) console.log(`\n[aviso] el core tiene cambios${since ? ` desde ${base}` : ' sin commit'}:\n${coreTouched}`)

const errors = found.filter((item) => item.rule.level === 'error').length
console.log(`\n${errors} errores, ${found.length - errors} avisos`)
process.exit(changedOnly && errors ? 1 : 0)
