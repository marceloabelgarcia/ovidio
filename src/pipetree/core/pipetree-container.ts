import { readFileSync, readdirSync, statSync } from 'node:fs'
import { join, relative } from 'node:path'
import { Mother } from 'core/mother'
import { noun } from 'core/resource'
import { Port, TypePart } from 'core/types'
import { Reading, offer } from '~/pipetree/core/types'

const isPart = (x: unknown): x is TypePart =>
  !!x && typeof x === 'object' && typeof (x as TypePart).name === 'string' &&
  (typeof (x as TypePart).type === 'string' || Array.isArray((x as TypePart).type))

const walk = (dir: string): string[] =>
  readdirSync(dir).flatMap((name) => {
    const path = join(dir, name)
    return statSync(path).isDirectory() ? walk(path) : path.endsWith('.ts') ? [path] : []
  })

const parts = (part?: TypePart): TypePart[] => (Array.isArray(part?.type) ? part.type : [])

export class PipetreeContainer extends Mother {
  readonly name: string
  private readonly routes: TypePart[]

  constructor(port: Port = {}) {
    super(port)
    const part = noun(port)
    this.name = part?.name ?? ''
    this.routes = parts(part)
    this.read()
  }

  append(_child: Mother): void {}

  private async read(): Promise<void> {
    await Promise.resolve()
    const widget = this.widget
    if (!widget) return
    const reading: Reading = { words: [], pieces: new Map(), unread: [] }
    for (const route of this.routes) {
      if (typeof route.type !== 'string') continue
      for (const file of walk(route.type)) {
        const inside = relative(route.type, file).replace(/\.ts$/, '')
        const path = `${route.name}/${inside}`
        const [reality] = inside.split('/')
        try {
          const source = readFileSync(file, 'utf8')
          for (const [name, value] of Object.entries(await import(file))) {
            if (isPart(value)) {
              if (!reading.words.some((word) => word.part === value)) reading.words.push({ piece: `${path}#${name}`, part: value })
            } else if (typeof value === 'function' && source.includes(`class ${name} `))
              reading.pieces.set(value, { piece: `${path}#${name}`, reality })
          }
        } catch (error) {
          reading.unread.push({ piece: path, reason: (error as Error).message })
        }
      }
    }
    widget.set(this.name, reading)
    this.emit(offer, widget.ref(this.name))
  }
}
