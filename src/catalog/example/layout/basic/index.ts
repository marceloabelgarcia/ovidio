import { Port, TypePart } from 'core/types'
import { noun } from 'core/resource'
import { Widget } from 'core/widget'
import { HtmlContainer } from 'catalog/html/core/html-container'
import { Label } from 'catalog/html/widgets-legacy/label'
import { Doors, Nav } from 'catalog/html/navigation'

const basic: TypePart = { name: 'div', type: [
  { name: 'class', type: 'grid grid-rows-[auto_1fr_auto] gap-2 p-2 flex-1 border border-black' },
] }
const main: TypePart = { name: 'main', type: [
  { name: 'class', type: 'flex flex-col min-w-0 gap-2 p-2 border border-blue-500' },
] }
const header: TypePart = { name: 'header', type: [
  { name: 'class', type: 'p-3 border border-neutral-400 bg-neutral-100' },
] }
const footer: TypePart = { name: 'footer', type: [
  { name: 'class', type: 'p-3 border border-neutral-400 bg-neutral-100' },
] }

const signature: TypePart = { name: 'footer', type: 'label' }

class Header extends Widget {
  constructor(port: Port = {}) {
    super(new HtmlContainer({ name: 'element', type: [header] }, port), [{ child: Nav, port: { input: noun(port) } }], port)
  }
}

class Main extends Widget {
  constructor(port: Port = {}) {
    super(new HtmlContainer({ name: 'element', type: [main] }, port), [{ child: Doors, port: { input: noun(port) } }], port)
  }
}

class Footer extends Widget {
  constructor(port: Port = {}) {
    super(new HtmlContainer({ name: 'element', type: [footer] }, port), [{ child: Label, port: { input: signature } }], port)
  }
}

export class Index extends Widget {
  constructor(port: Port = {}) {
    super(new HtmlContainer({ name: 'element', type: [basic] }, port), [
      { child: Header, port: { input: noun(port) } },
      { child: Main, port: { input: noun(port) } },
      { child: Footer },
    ], port)
  }
}
