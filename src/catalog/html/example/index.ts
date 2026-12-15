import { Port, TypePart } from 'core/types'
import { Widget } from 'core/widget'
import { ViewContainer } from 'catalog/html/primitives/view'
import { changed } from 'catalog/html/primitives/field'
import { relation, text, trigger } from 'catalog/html/core/type-part'
import { Button, buttonPort } from 'catalog/html/widgets/button'
import { released } from 'catalog/html/primitives/button'
import { Log, logPort } from 'catalog/html/widgets/log'
import { show } from 'catalog/html/primitives/log'
import { InnerExample } from 'catalog/html/widgets/inner/example'
import { ButtonExample, nothing, order } from 'catalog/html/widgets/button/example'
import { InputExample, load, setWhenLoad } from 'catalog/html/widgets/input/example'
import { FieldsetExample, BreakdownExample } from 'catalog/html/widgets/fieldset/example'
import { ListExample } from 'catalog/html/widgets/list/example'

const loadWhenReleased: TypePart = {
  name: load.name,
  type: [released]
}

const loader: TypePart = {
  name: 'loader',
  type: [{ ...text, type: 'Cargar' }]
}

const loadPort: Port = {
  ...buttonPort,
  input: loader,
  relations: { ...relation, type: [loadWhenReleased] }
}

const inputPort: Port = {
  trigger: { ...trigger, type: [setWhenLoad] }
}

const showWhenSaid: TypePart = {
  ...show,
  type: [order, nothing, changed, load]
}

export class HtmlExamples extends Widget {
  constructor(port: Port = {}) {
    super(new ViewContainer(port), [
      { child: Button, port: loadPort },
      { child: InnerExample },
      { child: ButtonExample },
      { child: InputExample, port: inputPort },
      { child: FieldsetExample },
      { child: BreakdownExample },
      { child: ListExample },
      { child: Log, port: { ...logPort, trigger: { ...logPort.trigger, type: [showWhenSaid] } } },
    ], port)
  }
}
