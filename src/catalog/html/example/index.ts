import { Port, TypePart } from 'core/types'
import { Widget } from 'core/widget'
import { flexCol } from 'catalog/html/containers/box'
import { HtmlContainer } from 'catalog/html/core/html-container'
import { viewContainer } from 'catalog/html/primitives/view'
import { RouterContainer } from 'catalog/html/primitives/router'
import { changed, set } from 'catalog/html/primitives/field'
import { classList, html, text } from 'catalog/html/core/type-part'
import { ExampleContainer, description, title } from 'catalog/html/containers/showcase'
import { Button, buttonPort } from 'catalog/html/widgets/button'
import { released } from 'catalog/html/primitives/button'
import { Log, logPort } from 'catalog/html/widgets/log'
import { show } from 'catalog/html/primitives/log'
import { InnerExample, innerPage } from 'catalog/html/widgets/inner/example'
import { ButtonExample, buttonExamplePort, buttonPage } from 'catalog/html/widgets/button/example'
import { LinkExample, linkPage } from 'catalog/html/widgets/link/example'
import { InputExample, inputExamplePort, inputPage } from 'catalog/html/widgets/input/example'
import { FieldsetExample, BreakdownExample, fieldsetPage, breakdownPage } from 'catalog/html/widgets/fieldset/example'
import { ListExample, listPage } from 'catalog/html/widgets/list/example'
import { ImageExample, imagePage } from 'catalog/html/widgets/image/example'
import { LayoutContainer } from './layout'
import { LeftPanel } from './leftpanel'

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

class HtmlIndex extends Widget {
  constructor(port: Port = {}) {
    super(new ExampleContainer(port), [
      { child: LeftPanel },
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
      { child: ImageExample, port: { input: imagePage } },
    ], port)
  }
}

const htmlMainClassList = {
  name: classList.name,
  type: [
    flexCol,
    { name: 'html-class', type: 'w-full' }
  ]
} satisfies TypePart

const htmlMainContainer = {
  name: 'html-main-container',
  type: [...viewContainer.type, htmlMainClassList]
} satisfies TypePart

class HtmlMainContainer extends HtmlContainer {
  constructor(port: Port = {}) {
    super(htmlMainContainer, port)
  }
}

class HtmlMain extends Widget {
  constructor(port: Port = {}) {
    super(new HtmlMainContainer(port), [
      { child: Button, port: loadPort },
      { child: HtmlPages, port: { input: htmlPage, trigger: loadTrigger } },
      { child: Log, port: { ...logPort, trigger: { ...logPort.trigger, type: [showWhenSaid] } } },
    ], port)
  }
}

export class HtmlExamples extends Widget {
  constructor(port: Port = {}) {
    super(new LayoutContainer(port), [
      { child: HtmlMain },
    ], port)
  }
}
