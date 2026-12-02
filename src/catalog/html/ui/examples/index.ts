import { Port, TypePart } from 'core/types'
import { Widget } from 'core/widget'
import { actions as http, error } from 'catalog/services/core/types'
import { DemoWidget, HttpDemo } from './form'
import { ControlsDemo } from './controls'
import { CardDemo } from './card'
import { ListDemo } from 'catalog/html/ui/list/example'
import { ShopDemo } from 'catalog/services/core/example'
import { MathDemo } from 'catalog/math/example'
import { AppContainer } from 'catalog/html/ux/app/app/container'
import { RouterContainer } from 'catalog/html/ux/app/router/container'
import { HtmlContainer } from 'catalog/html/core/html-container'
import { Modal } from 'catalog/html/ui/modal'
import { Nav } from 'catalog/html/ui/nav'
import { Panel } from 'catalog/html/ux/container/panel/container'
import { cardRoute, controlsRoute, demoRoute, httpRoute, listRoute, mathRoute, routes, shopRoute } from './types'

/** Cómo acomodan sus Containers: los hijos en fila o en columna (antes eran Row y Col). */
const row: TypePart = { name: 'div', type: [
  { name: 'class', type: 'flex flex-row gap-2 p-2 flex-1 border border-blue-500' },
] }
const col: TypePart = { name: 'div', type: [
  { name: 'class', type: 'flex flex-col gap-2 p-2 min-h-screen border border-black' },
] }

/** El header lleva la navegación: una pestaña por ruta del demo. */
export class Header extends Widget {
  constructor(port: Port = {}) {
    super(new HtmlContainer({ name: 'div', type: [
      { name: 'class', type: 'p-3 border border-neutral-400 bg-neutral-100' },
    ] }, port), [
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
    super(new HtmlContainer(row), [
      { child: LeftPanel, port: {} },
      { child: DemoWidget, port: {} },
      { child: RightPanel, port: {} },
    ], port)
  }
}

/** main: left | HttpDemo | right */
export class HttpMain extends Widget {
  constructor(port: Port = {}) {
    super(new HtmlContainer(row), [
      { child: LeftPanel, port: {} },
      { child: HttpDemo, port: {} },
      { child: RightPanel, port: {} },
    ], port)
  }
}

/** main: left | ControlsDemo | right */
export class ControlsMain extends Widget {
  constructor(port: Port = {}) {
    super(new HtmlContainer(row), [
      { child: LeftPanel, port: {} },
      { child: ControlsDemo, port: {} },
      { child: RightPanel, port: {} },
    ], port)
  }
}

/** main: left | CardDemo | right */
export class CardMain extends Widget {
  constructor(port: Port = {}) {
    super(new HtmlContainer(row), [
      { child: LeftPanel, port: {} },
      { child: CardDemo, port: {} },
      { child: RightPanel, port: {} },
    ], port)
  }
}

export class ListMain extends Widget {
  constructor(port: Port = {}) {
    super(new HtmlContainer(row), [
      { child: LeftPanel, port: {} },
      { child: ListDemo, port: {} },
      { child: RightPanel, port: {} },
    ], port)
  }
}

export class ShopMain extends Widget {
  constructor(port: Port = {}) {
    super(new HtmlContainer(row), [
      { child: LeftPanel, port: {} },
      { child: ShopDemo, port: {} },
      { child: RightPanel, port: {} },
    ], port)
  }
}

export class MathMain extends Widget {
  constructor(port: Port = {}) {
    super(new HtmlContainer(row), [
      { child: LeftPanel, port: {} },
      { child: MathDemo, port: {} },
      { child: RightPanel, port: {} },
    ], port)
  }
}

/** Página '/': header / DemoMain / footer. */
export class DemoPage extends Widget {
  constructor(port: Port = {}) {
    super(new HtmlContainer(col), [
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
    super(new HtmlContainer(col), [
      { child: Header, port: {} },
      { child: HttpMain, port: {} },
      { child: Footer, port: {} },
      errorModal,
    ], port)
  }
}

/** Página '/controls': header / ControlsMain / footer. Los experimentos de controls. */
export class ControlsPage extends Widget {
  constructor(port: Port = {}) {
    super(new HtmlContainer(col), [
      { child: Header, port: {} },
      { child: ControlsMain, port: {} },
      { child: Footer, port: {} },
    ], port)
  }
}

/** Página '/card': header / CardMain / footer. La card de daisyUI, armada solo con HtmlContainer. */
export class CardPage extends Widget {
  constructor(port: Port = {}) {
    super(new HtmlContainer(col), [
      { child: Header, port: {} },
      { child: CardMain, port: {} },
      { child: Footer, port: {} },
    ], port)
  }
}

export class ListPage extends Widget {
  constructor(port: Port = {}) {
    super(new HtmlContainer(col), [
      { child: Header, port: {} },
      { child: ListMain, port: {} },
      { child: Footer, port: {} },
      errorModal,
    ], port)
  }
}

export class ShopPage extends Widget {
  constructor(port: Port = {}) {
    super(new HtmlContainer(col), [
      { child: Header, port: {} },
      { child: ShopMain, port: {} },
      { child: Footer, port: {} },
      errorModal,
    ], port)
  }
}

export class MathPage extends Widget {
  constructor(port: Port = {}) {
    super(new HtmlContainer(col), [
      { child: Header, port: {} },
      { child: MathMain, port: {} },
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
      { child: CardPage, port: { input: cardRoute } },
      { child: ListPage, port: { input: listRoute } },
      { child: ShopPage, port: { input: shopRoute } },
      { child: MathPage, port: { input: mathRoute } },
    ], port)
  }
}

/** Raíz cerrada: App(#app) → Router → página. */
export class DemoApp extends Widget {
  constructor(port: Port = {}) {
    super(new AppContainer(port), [{ child: DemoRouter, port: {} }], port)
  }
}
