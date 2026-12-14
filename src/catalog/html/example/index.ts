import { Port } from 'core/types'
import { Widget } from 'core/widget'
import { HtmlContainer } from 'catalog/html/core/html-container'
import { div } from 'catalog/html/core/type-part'
import { TextExample } from 'catalog/html/widgets/text/example'
import { HtmlExample } from 'catalog/html/widgets/html/example'
import { ButtonExample } from 'catalog/html/widgets/button/example'
import { InputExample } from 'catalog/html/widgets/input/example'

export class HtmlExamples extends Widget {
  constructor(port: Port = {}) {
    super(new HtmlContainer({ name: 'element', type: [div] }, port), [
      { child: TextExample },
      { child: HtmlExample },
      { child: ButtonExample },
      { child: InputExample },
    ], port)
  }
}
