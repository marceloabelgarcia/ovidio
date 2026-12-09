import { Port, TypePart } from 'core/types'
import { Widget } from 'core/widget'
import { AppContainer } from 'catalog/html/core/primitives/app'
import { HtmlContainer } from 'catalog/html/core/html-container'
import { Breadcrumb, RouterContainer, type Page } from 'catalog/html/navigation'
import { Modal } from 'catalog/html/widgets-legacy/modal'
import { actions as http, error } from 'catalog/services/core/types'
import { Index } from 'catalog/example/layout/basic'
import { home, root } from 'catalog/example/map'
import { Home } from 'catalog/example'

const lab: TypePart = { name: 'div', type: [
  { name: 'class', type: 'flex flex-col gap-2 p-2 min-h-screen' },
] }

const failed = { name: http.fail.verb, type: http.fail.finished }
const openWhenFailed = { name: 'open', type: [failed] }

class Lab extends Widget {
  constructor(port: Port = {}) {
    super(new RouterContainer(port), [
      { child: Index, port: { input: root } },
      { child: Home, port: { input: home } },
    ] satisfies Page[], port)
  }
}

class Screen extends Widget {
  constructor(port: Port = {}) {
    super(new HtmlContainer({ name: 'element', type: [lab] }, port), [
      { child: Breadcrumb, port: { input: root } },
      { child: Lab },
    ], port)
  }
}

export class LabApp extends Widget {
  constructor(port: Port = {}) {
    super(new AppContainer(port), [
      { child: Screen },
      { child: Modal, port: { input: error, trigger: { name: 'trigger', type: [openWhenFailed] } } },
    ], port)
  }
}
