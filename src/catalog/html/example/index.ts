import { Port, TypePart } from 'core/types'
import { Widget } from 'core/widget'
import { ViewContainer } from 'catalog/html/primitives/view'
import { changed, set } from 'catalog/html/primitives/field'
import { text } from 'catalog/html/core/type-part'
import { Button, buttonPort } from 'catalog/html/widgets/button'
import { released } from 'catalog/html/primitives/button'
import { Log, logPort } from 'catalog/html/widgets/log'
import { show } from 'catalog/html/primitives/log'
import { InnerExample } from 'catalog/html/widgets/inner/example'
import { ButtonExample, buttonExamplePort } from 'catalog/html/widgets/button/example'
import { InputExample, inputExamplePort } from 'catalog/html/widgets/input/example'
import { FieldsetExample, BreakdownExample } from 'catalog/html/widgets/fieldset/example'
import { ListExample } from 'catalog/html/widgets/list/example'

const load: TypePart = {
  name: 'load',
  type: 'load'
}

const loadWhenReleased: TypePart = {
  ...load,
  type: [released]
}

const setWhenLoad: TypePart = {
  ...set,
  type: [load]
}

const loader: TypePart = {
  name: 'loader',
  type: [{ ...text, type: 'Cargar' }]
}

const loadPort: Port = {
  ...buttonPort,
  input: loader,
  relations: { ...buttonPort.relations, type: [loadWhenReleased] }
}

const showWhenSaid: TypePart = {
  ...show,
  type: [...buttonExamplePort.relations.type, changed, load]
}

export class HtmlExamples extends Widget {
  constructor(port: Port = {}) {
    super(new ViewContainer(port), [
      { child: Button, port: loadPort },
      { child: InnerExample },
      { child: ButtonExample, port: buttonExamplePort },
      { child: InputExample, port: { ...inputExamplePort, trigger: { ...inputExamplePort.trigger, type: [setWhenLoad] } } },
      { child: FieldsetExample },
      { child: BreakdownExample },
      { child: ListExample },
      { child: Log, port: { ...logPort, trigger: { ...logPort.trigger, type: [showWhenSaid] } } },
    ], port)
  }
}
