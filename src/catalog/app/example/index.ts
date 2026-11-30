import { Port } from 'core/types'
import { Widget } from 'core/widget'
import { actions as http, error } from 'catalog/services/core/types'
import { DemoWidget, HttpDemo } from 'catalog/form/example'
import { ControlsDemo } from 'catalog/controls/example'
import { AppContainer } from 'catalog/html/ux/app/container'
import { RouterContainer } from 'catalog/html/ux/router/container'
import { Col } from 'catalog/html/ux/col/container'
import { Row } from 'catalog/html/ux/row/container'
import { Modal } from 'catalog/html/ui/modal'
import { Nav } from 'catalog/html/ui/nav'
import { Panel } from 'catalog/html/ux/panel/container'
import { controlsRoute, demoRoute, httpRoute, routes } from '../types'

/** El header lleva la navegación: una pestaña por ruta del demo. */
export class Header extends Widget {
  constructor(port: Port = {}) {
    super(new Panel('', 'p-3 border border-neutral-400 bg-neutral-100', port), [
      { child: Nav, port: { input: routes } },
    ], port)
  }
}

export class Footer extends Widget {
  constructor(port: Port = {}) {
    super(new Panel('footer', 'p-3 border border-neutral-400 bg-neutral-100', port), [], port)
  }
}

export class LeftPanel extends Widget {
  constructor(port: Port = {}) {
    super(new Panel('left', 'w-40 p-3 border border-emerald-500 bg-emerald-50', port), [], port)
  }
}

export class RightPanel extends Widget {
  constructor(port: Port = {}) {
    super(new Panel('right', 'w-40 p-3 border border-emerald-500 bg-emerald-50', port), [], port)
  }
}

/** La carcasa: se abre sola cuando un 'failed' llega a la página. */
const errorModal = {
  child: Modal,
  port: { input: error, trigger: { action: http.fail, state: 'finished' } },
} as const

/** main: left | DemoWidget | right */
export class DemoMain extends Widget {
  constructor(port: Port = {}) {
    super(new Row(), [
      { child: LeftPanel, port: {} },
      { child: DemoWidget, port: {} },
      { child: RightPanel, port: {} },
    ], port)
  }
}

/** main: left | HttpDemo | right */
export class HttpMain extends Widget {
  constructor(port: Port = {}) {
    super(new Row(), [
      { child: LeftPanel, port: {} },
      { child: HttpDemo, port: {} },
      { child: RightPanel, port: {} },
    ], port)
  }
}

/** main: left | ControlsDemo | right */
export class ControlsMain extends Widget {
  constructor(port: Port = {}) {
    super(new Row(), [
      { child: LeftPanel, port: {} },
      { child: ControlsDemo, port: {} },
      { child: RightPanel, port: {} },
    ], port)
  }
}

/** Página '/': header / DemoMain / footer. */
export class DemoPage extends Widget {
  constructor(port: Port = {}) {
    super(new Col(), [
      { child: Header, port: {} },
      { child: DemoMain, port: {} },
      { child: Footer, port: {} },
      errorModal,
    ], port)
  }
}

/** Página '/http': header / HttpMain / footer. */
export class HttpPage extends Widget {
  constructor(port: Port = {}) {
    super(new Col(), [
      { child: Header, port: {} },
      { child: HttpMain, port: {} },
      { child: Footer, port: {} },
      errorModal,
    ], port)
  }
}

/** Página '/controls': header / ControlsMain / footer. Los experimentos del catálogo de controls. */
export class ControlsPage extends Widget {
  constructor(port: Port = {}) {
    super(new Col(), [
      { child: Header, port: {} },
      { child: ControlsMain, port: {} },
      { child: Footer, port: {} },
    ], port)
  }
}

/** Las rutas: cada página dice la suya en su input; se monta solo la que coincide. */
export class DemoRouter extends Widget {
  constructor(port: Port = {}) {
    super(new RouterContainer(port), [
      { child: DemoPage, port: { input: demoRoute } },
      { child: HttpPage, port: { input: httpRoute } },
      { child: ControlsPage, port: { input: controlsRoute } },
    ], port)
  }
}

/** Raíz cerrada: App(#app) → Router → página. */
export class DemoApp extends Widget {
  constructor(port: Port = {}) {
    super(new AppContainer(port), [{ child: DemoRouter, port: {} }], port)
  }
}
