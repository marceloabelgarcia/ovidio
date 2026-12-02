import { Port, TypePart } from 'core/types'
import { Widget } from 'core/widget'
import { HtmlContainer } from 'catalog/html/core/html-container'
import { AppContainer } from 'catalog/html/ux/app/app/container'
import { RouterContainer } from 'catalog/html/ux/app/router/container'
import { Panel } from 'catalog/html/ux/container/panel/container'
import { Modal } from 'catalog/html/ui/modal'
import { Nav } from 'catalog/html/ui/nav'
import { actions as http, error } from 'catalog/services/core/types'
import { categories } from 'catalog/example'
import { Bench } from 'catalog/example/bench'

const page: TypePart = { name: 'div', type: [
  { name: 'class', type: 'flex flex-col gap-2 p-2 min-h-screen border border-black' },
] }
const header: TypePart = { name: 'div', type: [
  { name: 'class', type: 'p-3 border border-neutral-400 bg-neutral-100' },
] }
const main: TypePart = { name: 'div', type: [
  { name: 'class', type: 'flex flex-row gap-2 p-2 flex-1 border border-blue-500' },
] }
const left: TypePart = { name: 'div', type: [
  { name: 'class', type: 'w-64 p-3 border border-emerald-500 bg-emerald-50 [&_nav]:flex-col' },
] }

const menu: TypePart = { name: 'categories', type: categories.map((c) => c.route) }

class Header extends Widget {
  constructor(port: Port = {}) {
    super(new HtmlContainer(header, port), [{ child: Nav, port: { input: menu } }], port)
  }
}

class Submenu extends Widget {
  constructor(port: Port = {}) {
    super(new RouterContainer(port), categories.map((c) => ({
      child: Nav,
      port: { input: { name: c.route.name, type: c.examples.map((e) => e.route) } },
    })), port)
  }
}

class Left extends Widget {
  constructor(port: Port = {}) {
    super(new HtmlContainer(left, port), [{ child: Submenu }], port)
  }
}

class Benches extends Widget {
  constructor(port: Port = {}) {
    super(new RouterContainer(port), categories.flatMap((c) => c.examples.map((e) => ({
      child: Bench,
      port: { input: e.route },
    }))), port)
  }
}

class Main extends Widget {
  constructor(port: Port = {}) {
    super(new HtmlContainer(main, port), [{ child: Left }, { child: Benches }], port)
  }
}

class Footer extends Widget {
  constructor(port: Port = {}) {
    super(new Panel('footer', 'p-3 border border-neutral-400 bg-neutral-100', port), [], port)
  }
}

class Page extends Widget {
  constructor(port: Port = {}) {
    super(new HtmlContainer(page, port), [
      { child: Header },
      { child: Main },
      { child: Modal, port: { input: error, trigger: { action: http.fail, state: 'finished' } } },
      { child: Footer },
    ], port)
  }
}

export class LabApp extends Widget {
  constructor(port: Port = {}) {
    super(new AppContainer(port), [{ child: Page }], port)
  }
}
