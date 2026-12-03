import { Port } from 'core/types'
import { Widget } from 'core/widget'
import { HtmlContainer } from 'catalog/html/core/html-container'
import { RouterContainer } from 'catalog/html/ux/app/router/container'
import { Doors } from 'catalog/html/ui/doors'
import { actions } from 'catalog/example/types'
import { math } from 'catalog/example/map'
import { Sidebar, Sidepanel, examples } from 'catalog/example/layout/examples'
import { sqrtRoute } from 'catalog/math/operators/sqrt/example'
import { SqrtPage } from 'catalog/math/operators/sqrt/example/page'
import { invoiceRoute } from 'catalog/math/equations/invoice/example'
import { InvoicePage } from 'catalog/math/equations/invoice/example/page'

const narrated = { action: actions.narrate, state: 'finished' } as const

class Pages extends Widget {
  constructor(port: Port = {}) {
    super(new RouterContainer(port), [
      { child: Doors, port: { input: math } },
      { child: SqrtPage, port: { input: sqrtRoute } },
      { child: InvoicePage, port: { input: invoiceRoute } },
    ], port)
  }
}

export class MathExamples extends Widget {
  constructor(port: Port = {}) {
    super(new HtmlContainer(examples, port), [
      { child: Sidebar, port: { input: math } },
      { child: Pages },
      { child: Sidepanel, port: { trigger: narrated } },
    ], port)
  }
}
