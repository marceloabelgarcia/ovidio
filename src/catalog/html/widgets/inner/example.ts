import { Port } from 'core/types'
import { Widget } from 'core/widget'
import { ViewContainer } from 'catalog/html/primitives/view'
import { TextExample } from 'catalog/html/widgets/inner/text/example'
import { HtmlExample } from 'catalog/html/widgets/inner/html/example'

export class InnerExample extends Widget {
  constructor(port: Port = {}) {
    super(new ViewContainer(port), [
      { child: TextExample },
      { child: HtmlExample },
    ], port)
  }
}
