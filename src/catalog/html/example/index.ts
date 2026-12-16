import { Port, TypePart } from 'core/types'
import { Widget } from 'core/widget'
import { ViewContainer } from 'catalog/html/primitives/view'
import { RouterContainer } from 'catalog/html/primitives/router'
import { href } from 'catalog/html/primitives/link'
import { changed, set } from 'catalog/html/primitives/field'
import { html, text } from 'catalog/html/core/type-part'
import { ExampleContainer, description, title } from 'catalog/html/containers/showcase'
import { Button, buttonPort } from 'catalog/html/widgets/button'
import { Link, linkPort } from 'catalog/html/widgets/link'
import { released } from 'catalog/html/primitives/button'
import { Log, logPort } from 'catalog/html/widgets/log'
import { show } from 'catalog/html/primitives/log'
import { InnerExample, innerPage } from 'catalog/html/widgets/inner/example'
import { ButtonExample, buttonExamplePort, buttonPage } from 'catalog/html/widgets/button/example'
import { LinkExample, linkPage } from 'catalog/html/widgets/link/example'
import { InputExample, inputExamplePort, inputPage } from 'catalog/html/widgets/input/example'
import { FieldsetExample, BreakdownExample, fieldsetPage, breakdownPage } from 'catalog/html/widgets/fieldset/example'
import { ListExample, listPage } from 'catalog/html/widgets/list/example'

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

const loadTrigger: TypePart = {
  ...inputExamplePort.trigger,
  type: [setWhenLoad]
}

export const htmlPage = {
  name: 'html',
  type: [
    { ...title, type: [{ ...html, type: '<h2>Html</h2>' }] },
    { ...description, type: [{ ...html, type: '<p>Widgets que pintan el DOM.</p>' }] }
  ]
} satisfies TypePart

const innerDoor: TypePart = {
  name: 'inner',
  type: [{ ...href, type: '/html/inner' }, { ...text, type: 'Inner' }]
}

const buttonDoor: TypePart = {
  name: 'button',
  type: [{ ...href, type: '/html/button' }, { ...text, type: 'Button' }]
}

const linkDoor: TypePart = {
  name: 'link',
  type: [{ ...href, type: '/html/link' }, { ...text, type: 'Link' }]
}

const inputDoor: TypePart = {
  name: 'input',
  type: [{ ...href, type: '/html/input' }, { ...text, type: 'Input' }]
}

const fieldsetDoor: TypePart = {
  name: 'fieldset',
  type: [{ ...href, type: '/html/fieldset' }, { ...text, type: 'Fieldset' }]
}

const breakdownDoor: TypePart = {
  name: 'breakdown',
  type: [{ ...href, type: '/html/breakdown' }, { ...text, type: 'Breakdown' }]
}

const listDoor: TypePart = {
  name: 'list',
  type: [{ ...href, type: '/html/list' }, { ...text, type: 'List' }]
}

class HtmlIndex extends Widget {
  constructor(port: Port = {}) {
    super(new ExampleContainer(port), [
      { child: Link, port: { ...linkPort, input: innerDoor } },
      { child: Link, port: { ...linkPort, input: buttonDoor } },
      { child: Link, port: { ...linkPort, input: linkDoor } },
      { child: Link, port: { ...linkPort, input: inputDoor } },
      { child: Link, port: { ...linkPort, input: fieldsetDoor } },
      { child: Link, port: { ...linkPort, input: breakdownDoor } },
      { child: Link, port: { ...linkPort, input: listDoor } },
    ], port)
  }
}

class HtmlPages extends Widget {
  constructor(port: Port = {}) {
    super(new RouterContainer(port), [
      { child: HtmlIndex, port: { input: htmlPage } },
      { child: InnerExample, port: { input: innerPage } },
      { child: ButtonExample, port: { ...buttonExamplePort, input: buttonPage } },
      { child: LinkExample, port: { input: linkPage } },
      { child: InputExample, port: { input: inputPage, trigger: loadTrigger } },
      { child: FieldsetExample, port: { input: fieldsetPage } },
      { child: BreakdownExample, port: { input: breakdownPage } },
      { child: ListExample, port: { input: listPage } },
    ], port)
  }
}

export class HtmlExamples extends Widget {
  constructor(port: Port = {}) {
    super(new ViewContainer(port), [
      { child: Button, port: loadPort },
      { child: HtmlPages, port: { input: htmlPage, trigger: loadTrigger } },
      { child: Log, port: { ...logPort, trigger: { ...logPort.trigger, type: [showWhenSaid] } } },
    ], port)
  }
}
