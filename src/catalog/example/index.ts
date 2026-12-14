import { Port } from 'core/types'
import { Widget } from 'core/widget'
import { ViewContainer } from 'catalog/html/primitives/view'
import { HtmlExamples } from 'catalog/html/example'

export class Examples extends Widget {
  constructor(port: Port = {}) {
    super(new ViewContainer(port), [
      { child: HtmlExamples },
    ], port)
  }
}
