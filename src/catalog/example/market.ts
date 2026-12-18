import { Port, TypePart } from 'core/types'
import { Widget } from 'core/widget'
import { text } from 'catalog/html/core'
import { RouterContainer } from 'catalog/html/primitives'
import { greet, greeted } from 'catalog/market/primitives'
import { description, ExampleContainer, title } from 'catalog/html/containers'
import { href, Link, linkPort } from 'catalog/html/widgets'
import { BenchContainer, result, run } from 'catalog/html/widgets/examples'
import { Greet } from 'catalog/market/widgets'
import { greetExamplePort } from 'catalog/market/widgets/examples'
import { HtmlMainContainer } from 'catalog/html/example'
import { LayoutContainer } from 'catalog/html/example/layout'
import { LeftPanelContainer } from 'catalog/html/example/leftpanel'

const greetWhenRun: TypePart = {
  ...greet,
  type: [run]
}

const resultWhenGreeted: TypePart = {
  ...result,
  type: [greeted]
}

const greetBenchPort: Port = {
  ...greetExamplePort,
  trigger: { ...greetExamplePort.trigger, type: [greetWhenRun] },
  relations: { ...greetExamplePort.relations, type: [resultWhenGreeted] }
}

class MarketBench extends Widget {
  constructor(port: Port = {}) {
    super(new BenchContainer(port), [
      { child: Greet, port: greetBenchPort },
    ], port)
  }
}

export const marketPage: TypePart = {
  name: 'market',
  type: [
    { ...title, type: [{ ...text, type: 'Market' }] },
    { ...description, type: [{ ...text, type: 'Negocia con lo que cada pieza sabe de sí: lo que puede, lo que dice y con quién resuena.' }] }
  ]
}

const greetPage: TypePart = {
  name: 'greet',
  type: [
    { ...title, type: [{ ...text, type: 'Greet' }] },
    { ...description, type: [{ ...text, type: 'El hola mundo de market: Probar le pide un saludo y el display muestra lo que dice.' }] }
  ]
}

const greetDoor: TypePart = {
  name: 'greet',
  type: [{ ...href, type: '/market/greet' }, { ...text, type: 'Greet' }]
}

class MarketPanel extends Widget {
  constructor(port: Port = {}) {
    super(new LeftPanelContainer(port), [
      { child: Link, port: { ...linkPort, input: greetDoor } },
    ], port)
  }
}

class MarketIndex extends Widget {
  constructor(port: Port = {}) {
    super(new ExampleContainer(port), [
      { child: MarketPanel },
    ], port)
  }
}

class GreetExample extends Widget {
  constructor(port: Port = {}) {
    super(new ExampleContainer(port), [
      { child: MarketBench },
    ], port)
  }
}

class MarketPages extends Widget {
  constructor(port: Port = {}) {
    super(new RouterContainer(port), [
      { child: MarketIndex, port: { input: marketPage } },
      { child: GreetExample, port: { input: greetPage } },
    ], port)
  }
}

class MarketMain extends Widget {
  constructor(port: Port = {}) {
    super(new HtmlMainContainer(port), [
      { child: MarketPages, port: { input: marketPage } },
    ], port)
  }
}

export class MarketExamples extends Widget {
  constructor(port: Port = {}) {
    super(new LayoutContainer(port), [
      { child: MarketPanel },
      { child: MarketMain },
    ], port)
  }
}
