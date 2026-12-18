import { Port, TypePart } from 'core/types'
import { Widget } from 'core/widget'
import { classList, HtmlContainer, text } from 'catalog/html/core'
import { changed, released, RouterContainer, set, show, viewContainer } from 'catalog/html/primitives'
import { description, ExampleContainer, flexCol, title } from 'catalog/html/containers'
import { Button, buttonPort, Log, logPort } from 'catalog/html/widgets'
import { BreakdownExample, breakdownPage, ButtonExample, buttonExamplePort, buttonPage, CardExample, cardPage, FieldsetExample, fieldsetPage, ImageExample, imagePage, InputExample, inputExamplePort, inputPage, LinkExample, linkPage, ListExample, listPage, PhraseExample, phrasePage } from 'catalog/html/widgets/examples'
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
    { ...title, type: [{ ...text, type: 'Html' }] },
    { ...description, type: [{ ...text, type: 'Widgets que pintan el DOM.' }] }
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
      { child: PhraseExample, port: { input: phrasePage } },
      { child: ButtonExample, port: { ...buttonExamplePort, input: buttonPage } },
      { child: LinkExample, port: { input: linkPage } },
      { child: InputExample, port: { input: inputPage, trigger: loadTrigger } },
      { child: FieldsetExample, port: { input: fieldsetPage } },
      { child: BreakdownExample, port: { input: breakdownPage } },
      { child: ListExample, port: { input: listPage } },
      { child: ImageExample, port: { input: imagePage } },
      { child: CardExample, port: { input: cardPage } },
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

export class HtmlMainContainer extends HtmlContainer {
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
      { child: LeftPanel },
      { child: HtmlMain },
    ], port)
  }
}
