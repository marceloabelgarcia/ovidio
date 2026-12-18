import { Port } from 'core/types'
import { Widget } from 'core/widget'
import { RouterContainer } from 'catalog/html/primitives'
import { HtmlExamples, htmlPage } from 'catalog/html/example'
import { MainLayoutContainer } from './layout'
import { MarketExamples, marketPage } from './market'

class CatalogPages extends Widget {
  constructor(port: Port = {}) {
    super(new RouterContainer(port), [
      { child: HtmlExamples, port: { input: htmlPage } },
      { child: MarketExamples, port: { input: marketPage } },
    ], port)
  }
}

export class Examples extends Widget {
  constructor(port: Port = {}) {
    super(new MainLayoutContainer(port), [
      { child: CatalogPages },
    ], port)
  }
}
