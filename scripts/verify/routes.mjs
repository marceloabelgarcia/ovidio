// Prueba en Chrome, sin ventana, de las rutas del laboratorio: /, /html/form, /services/fetch/get, /math/equations/invoice y /nada.
// Necesita el servidor de Vite corriendo (npm run dev) y google-chrome instalado.
//
// Uso, desde la raíz del repo:
//   node scripts/verify/routes.mjs | diff - scripts/verify/routes.expected.txt
// Con otra URL base: node scripts/verify/routes.mjs http://localhost:5173
//
// Qué muestra cada ruta:
//   /                        el menú de categorías, sin submenú ni banco
//   /html/form               al escribir 'Ana' en el primer input, el otro input `name` y el Display la muestran; los dos relatos lo cuentan
//   /services/fetch/get      tras run: los dos relatos de los Get y el Modal abierto con el error de 'zip'
//   /math/equations/invoice  tras run: los dos relatos de Invoice (tax 22, total 122)
//   /nada                    los avisos del router y ningún banco
//   todas                    "errores: ninguno"
// Lo que cuenta de la página (buttons, outputs) es lo de afuera del Modal: el Modal tiene su propio Button y Display.
// La captura de /services/fetch/get queda en una carpeta temporal; su ruta sale por stderr para no ensuciar el diff.
import { spawn } from 'node:child_process'
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

const base = process.argv[2] ?? 'http://localhost:5173'
try {
  await fetch(base)
} catch {
  console.error(`No responde ${base}: levantá el servidor con \`npm run dev\`.`)
  process.exit(1)
}

const dir = mkdtempSync(join(tmpdir(), 'ovidio-verify-'))
const chrome = spawn('google-chrome', ['--headless=new', '--disable-gpu', '--no-sandbox', '--remote-debugging-port=9334',
  `--user-data-dir=${join(dir, 'profile')}`, '--window-size=1280,900', 'about:blank'], { stdio: 'ignore' })
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
let list
for (let i = 0; i < 50; i++) { try { list = await (await fetch('http://127.0.0.1:9334/json/list')).json(); if (list.length) break } catch {} await sleep(200) }
if (!list?.length) {
  console.error('Chrome no abrió su puerto de depuración (9334).')
  chrome.kill()
  process.exit(1)
}
const ws = new WebSocket(list.find((t) => t.type === 'page').webSocketDebuggerUrl)
await new Promise((r) => (ws.onopen = r))
let id = 0; const pending = new Map(); let logs = []; let errors = []
ws.onmessage = ({ data }) => {
  const m = JSON.parse(data)
  if (m.id && pending.has(m.id)) { pending.get(m.id)(m.result); pending.delete(m.id) }
  if (m.method === 'Runtime.consoleAPICalled') logs.push(m.params.type + ': ' + m.params.args.map((a) => a.value ?? a.description ?? a.className).slice(0, 2).join(' '))
  if (m.method === 'Runtime.exceptionThrown') errors.push(m.params.exceptionDetails.exception?.description ?? m.params.exceptionDetails.text)
}
const send = (method, params = {}) => new Promise((r) => { const i = ++id; pending.set(i, r); ws.send(JSON.stringify({ id: i, method, params })) })
const ev = async (expr) => (await send('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true })).result.value
await send('Runtime.enable'); await send('Page.enable')

const tree = `(() => {
  const navs = [...document.querySelectorAll('nav')]
  const links = (n) => n ? [...n.querySelectorAll('a')].map(a => a.textContent + (a.getAttribute('aria-current') ? '*' : '')).join(' ') : '-'
  return {
    menu: links(navs[0]), sub: links(navs[1]),
    inputs: document.querySelectorAll('input').length, fieldsets: document.querySelectorAll('fieldset').length,
    buttons: document.querySelectorAll('button.btn-primary:not(dialog *)').length, dialogs: document.querySelectorAll('dialog').length,
  }})()`
const narrative = `[...document.querySelectorAll('ol')].map(ol => [...ol.children].map(li => li.textContent))`

for (const path of ['/', '/html/form', '/services/fetch/get', '/math/equations/invoice', '/nada']) {
  logs = []; errors = []
  await send('Page.navigate', { url: base + path })
  await sleep(2000)
  console.log(path, JSON.stringify(await ev(tree)), '| warn:', logs.filter((l) => l.startsWith('warning')).join(' ') || '-', '| errores:', errors.length ? errors : 'ninguno')
  if (path === '/html/form') {
    await ev(`(() => { const i = document.querySelectorAll('input')[0]; i.value = 'Ana'; i.dispatchEvent(new Event('change')) })()`)
    await sleep(300)
    console.log('   input1=Ana →', JSON.stringify(await ev(`({ inputs: [...document.querySelectorAll('input')].map(i => i.value), display: [...document.querySelectorAll('output:not(dialog *)')].map(o => o.textContent), relato: ${narrative} })`)))
  }
  if (path === '/services/fetch/get' || path === '/math/equations/invoice') {
    logs = []
    await ev(`document.querySelector('button.btn-primary:not(dialog *)').click()`)
    await sleep(800)
    console.log('   run →', JSON.stringify(await ev(`({ relato: ${narrative}, dialog: document.querySelector('dialog.modal')?.open, msg: document.querySelector('dialog.modal output')?.textContent })`)), '| warn:', logs.filter((l) => l.startsWith('warning')).join(' ') || '-')
    if (path === '/services/fetch/get') {
      const shot = await send('Page.captureScreenshot', { format: 'png' })
      writeFileSync(join(dir, 'get.png'), Buffer.from(shot.data, 'base64'))
    }
  }
}

ws.close(); chrome.kill()
await sleep(300)
rmSync(join(dir, 'profile'), { recursive: true, force: true })
console.error('captura de /services/fetch/get:', join(dir, 'get.png'))
