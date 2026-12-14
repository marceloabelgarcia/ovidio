import { Port, TypePart } from 'core/types'
import { Widget } from 'core/widget'
import { HtmlContainer } from 'catalog/html/core/html-container'
import { div } from 'catalog/html/core/type-part'
import { changed } from 'catalog/html/core/primitives/field'
import { Button, released } from 'catalog/html/widgets/button'
import { Log } from 'catalog/html/widgets/log'
import { TextExample } from 'catalog/html/widgets/text/example'
import { HtmlExample } from 'catalog/html/widgets/html/example'
import { ButtonExample, nothing, order } from 'catalog/html/widgets/button/example'
import { InputExample, load, setWhenLoad } from 'catalog/html/widgets/input/example'

const loadWhenReleased: TypePart = {
  name: load.name,
  type: [released]
}

const loadPort: Port = {
  input: {
    name: 'user',
    type: 'Cargar'
  },
  relations: { name: 'relation', type: [loadWhenReleased] }
}

const inputPort: Port = {
  trigger: { name: 'trigger', type: [setWhenLoad] }
}

const show: TypePart = {
  name: 'show',
  type: [order, nothing, { name: changed.name, type: changed.name }, load]
}

const logPort: Port = {
  trigger: { name: 'trigger', type: [show] }
}

export class HtmlExamples extends Widget {
  constructor(port: Port = {}) {
    super(new HtmlContainer({ name: 'element', type: [div] }, port), [
      { child: Button, port: loadPort },
      { child: TextExample },
      { child: HtmlExample },
      { child: ButtonExample },
      { child: InputExample, port: inputPort },
      { child: Log, port: logPort },
    ], port)
  }
}
