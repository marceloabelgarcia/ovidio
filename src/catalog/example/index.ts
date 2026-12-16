import { Port } from 'core/types'
import { Widget } from 'core/widget'
import { HtmlExamples } from 'catalog/html/example'
import { MainLayoutContainer } from './layout'

export class Examples extends Widget {
  constructor(port: Port = {}) {
    super(new MainLayoutContainer(port), [
      { child: HtmlExamples },
    ], port)
  }
}
