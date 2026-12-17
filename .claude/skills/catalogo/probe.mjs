import { spawn } from 'node:child_process'
import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

const url = process.argv[2] ?? 'http://localhost:5199/'
const depth = Number(process.argv[3] ?? 4)
const steps = process.argv.slice(4)
const debug = process.env.PROBE_PORT ?? '9335'
const profile = mkdtempSync(join(tmpdir().length > 40 ? '/tmp' : tmpdir(), 'ovidio-probe-'))
const chrome = spawn('google-chrome', ['--headless=new', `--remote-debugging-port=${debug}`, `--user-data-dir=${profile}`, '--no-first-run', 'about:blank'], { stdio: 'ignore' })
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

const connect = async () => {
  for (let i = 0; i < 50; i++) {
    try {
      const page = (await (await fetch(`http://127.0.0.1:${debug}/json`)).json()).find((target) => target.type === 'page')
      if (page) {
        const socket = new WebSocket(page.webSocketDebuggerUrl)
        await new Promise((resolve) => socket.addEventListener('open', resolve))
        return socket
      }
    } catch {}
    await wait(200)
  }
  throw new Error(`chrome did not answer on ${debug}`)
}
const ws = await connect()

let id = 0
const pending = new Map()
const problems = []
ws.addEventListener('message', (event) => {
  const message = JSON.parse(event.data)
  if (message.id && pending.has(message.id)) {
    pending.get(message.id)(message)
    pending.delete(message.id)
  }
  if (message.method === 'Runtime.exceptionThrown') problems.push(message.params.exceptionDetails.exception?.description ?? 'exception')
  if (message.method === 'Runtime.consoleAPICalled' && ['error', 'warning'].includes(message.params.type)) {
    problems.push(`${message.params.type}: ${message.params.args.map((arg) => arg.value ?? arg.description).join(' ')}`)
  }
})
const send = (method, params = {}) => new Promise((resolve) => {
  const n = ++id
  pending.set(n, resolve)
  ws.send(JSON.stringify({ id: n, method, params }))
})
const evaluate = async (expression) => (await send('Runtime.evaluate', { expression, returnByValue: true })).result.result.value

await send('Runtime.enable')
await send('Page.enable')
await send('Page.navigate', { url })
await wait(1500)

const act = (step) => {
  const at = step.indexOf(':')
  const verb = step.slice(0, at)
  const rest = step.slice(at + 1)
  const open = (i) => rest.slice(0, i).split('[').length - rest.slice(0, i).split(']').length
  const cut = verb === 'fill' ? [...rest].findIndex((c, i) => c === '=' && !open(i)) : rest.length
  const order = { verb, selector: rest.slice(0, cut), value: rest.slice(cut + 1) }
  return `((order) => {
    const said = order.verb + ' ' + order.selector
    if (!['fill', 'click', 'read'].includes(order.verb)) return said + ': solo fill, click y read'
    let found
    try { found = [...document.querySelectorAll(order.selector)] } catch { return said + ': selector inválido (solo CSS)' }
    if (order.verb === 'read' && !found.length) return said + ': no está'
    if (order.verb === 'read') return said + ': ' + JSON.stringify(found.map((e) => e instanceof HTMLInputElement ? e.value : e.textContent.trim()))
    const e = found[0]
    if (!e) return said + ': no está'
    if (order.verb === 'click') e.click()
    if (order.verb === 'fill') {
      e.value = order.value
      e.dispatchEvent(new Event('input', { bubbles: true }))
      e.dispatchEvent(new Event('change', { bubbles: true }))
      return said + ' = ' + JSON.stringify(order.value)
    }
    return said
  })(${JSON.stringify(order)})`
}
for (const step of steps) {
  console.log(await evaluate(act(step)))
  await wait(150)
}
if (steps.length) console.log('')

console.log(await evaluate(`(() => {
  function tree(e, d, pad) {
    const own = e.tagName.toLowerCase() + (e.className ? '.' + String(e.className).trim().split(/\\s+/).join('.') : '')
      + (e.getAttribute('href') ? ' href=' + e.getAttribute('href') : '')
      + (e.getAttribute('src') ? ' src=' + e.getAttribute('src') : '')
      + (e.getAttribute('alt') ? ' alt=' + e.getAttribute('alt') : '')
    const kids = [...e.children]
    const text = kids.length ? '' : ' "' + (e.textContent || '').trim().slice(0, 40) + '"'
    if (d >= ${depth}) return pad + own + (kids.length ? ' […' + kids.length + ']' : text)
    return [pad + own + text, ...kids.map((c) => tree(c, d + 1, pad + '  '))].join('\\n')
  }
  const app = document.querySelector('#app')
  return app ? tree(app, 0, '') : 'no #app'
})()`))

const log = await evaluate(`[...document.querySelectorAll('ol li')].map((li) => li.textContent)`)
if (log?.length) console.log('\nlog:\n  ' + log.join('\n  '))
console.log(problems.length ? '\nproblemas:\n  ' + problems.join('\n  ') : '\nsin errores en consola')

ws.close()
chrome.kill()
await wait(300)
rmSync(profile, { recursive: true, force: true })
process.exit(0)
