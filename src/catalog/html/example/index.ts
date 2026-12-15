import { Port, TypePart } from 'core/types'
import { Widget } from 'core/widget'
import { ViewContainer } from 'catalog/html/primitives/view'
import { changed } from 'catalog/html/primitives/field'
import { relation, trigger } from 'catalog/html/core/type-part'
import { Button, buttonPort } from 'catalog/html/widgets/button'
import { released } from 'catalog/html/primitives/button'
import { Log } from 'catalog/html/widgets/log'
import { TextExample } from 'catalog/html/widgets/text/example'
import { HtmlExample } from 'catalog/html/widgets/html/example'
import { ButtonExample, nothing, order } from 'catalog/html/widgets/button/example'
import { InputExample, load, setWhenLoad } from 'catalog/html/widgets/input/example'
import { FieldsetExample, BreakdownExample } from 'catalog/html/widgets/fieldset/example'

const loadWhenReleased: TypePart = {
  name: load.name,
  type: [released]
}

const loadPort: Port = {
  ...buttonPort,
  input: { ...buttonPort.input, type: 'Cargar' },
  relations: { ...relation, type: [loadWhenReleased] }
}

const inputPort: Port = {
  trigger: { ...trigger, type: [setWhenLoad] }
}

const show: TypePart = {
  name: 'show',
  type: [order, nothing, changed, load]
}

const logPort: Port = {
  trigger: { ...trigger, type: [show] }
}

export class HtmlExamples extends Widget {
  constructor(port: Port = {}) {
    super(new ViewContainer(port), [
      { child: Button, port: loadPort },
      { child: TextExample },
      { child: HtmlExample },
      { child: ButtonExample },
      { child: InputExample, port: inputPort },
      { child: FieldsetExample },
      { child: BreakdownExample },
      { child: Log, port: logPort },
    ], port)
  }
}
