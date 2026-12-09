import { Port, TypePart } from 'core/types'
import { Widget } from 'core/widget'
import { HtmlContainer } from 'catalog/html/core/html-container'
import { actions as html } from 'catalog/html/core/types'
import { Button } from 'catalog/html/widgets-legacy/button'
import { Doors, RouterContainer, type Page } from 'catalog/html/navigation'
import { actions as http } from 'catalog/services/core/types'
import { example } from 'catalog/example/types'
import * as map from 'catalog/example/map'
import { ButtonExample } from 'catalog/html/widgets-legacy/button/example'
import { DisplayExample } from 'catalog/html/widgets-legacy/display/example'
import { TextExample } from 'catalog/html/widgets-legacy/text/example'
import { HtmlExample } from 'catalog/html/widgets-legacy/html/example'
import { LabelExample } from 'catalog/html/widgets-legacy/label/example'
import { CardDemo } from 'catalog/html/example/card'
import { TellExample } from 'catalog/html/example/tell'
import { WaitExample } from 'catalog/html/example/wait'
import { DemoWidget } from 'catalog/html/example/form'
import { GetExample } from 'catalog/services/fetch/get/example'
import { FieldsetExample } from 'catalog/example/load/fieldset'
import { ListExample } from 'catalog/example/load/list'
import { ShopExample } from 'catalog/example/load/shop'
import { SqrtExample } from 'catalog/example/load/sqrt'
import { InvoiceExample } from 'catalog/example/load/invoice'

const label: TypePart = { name: 'run', type: 'label' }

const released = { name: html.click.verb, type: html.click.finished }
const load = { name: http.load.verb, type: http.load.verb }

const loadWhenReleased = { name: load.name, type: [released] }
const loadWhenLoad = { name: load.name, type: [load] }

const run: Port = { input: label, relations: { name: 'relation', type: [loadWhenReleased] } }

class FieldsetPage extends Widget {
  constructor(port: Port = {}) {
    super(new HtmlContainer({ name: 'element', type: [example] }, port), [
      { child: Button, port: run },
      { child: FieldsetExample, port: { trigger: { name: 'trigger', type: [loadWhenLoad] } } },
    ], port)
  }
}

class ListPage extends Widget {
  constructor(port: Port = {}) {
    super(new HtmlContainer({ name: 'element', type: [example] }, port), [
      { child: Button, port: run },
      { child: ListExample, port: { trigger: { name: 'trigger', type: [loadWhenLoad] } } },
    ], port)
  }
}

class GetPage extends Widget {
  constructor(port: Port = {}) {
    super(new HtmlContainer({ name: 'element', type: [example] }, port), [
      { child: Button, port: run },
      { child: GetExample, port: { trigger: { name: 'trigger', type: [loadWhenLoad] } } },
    ], port)
  }
}

class ShopPage extends Widget {
  constructor(port: Port = {}) {
    super(new HtmlContainer({ name: 'element', type: [example] }, port), [
      { child: Button, port: run },
      { child: ShopExample, port: { trigger: { name: 'trigger', type: [loadWhenLoad] } } },
    ], port)
  }
}

class SqrtPage extends Widget {
  constructor(port: Port = {}) {
    super(new HtmlContainer({ name: 'element', type: [example] }, port), [
      { child: Button, port: run },
      { child: SqrtExample, port: { trigger: { name: 'trigger', type: [loadWhenLoad] } } },
    ], port)
  }
}

class InvoicePage extends Widget {
  constructor(port: Port = {}) {
    super(new HtmlContainer({ name: 'element', type: [example] }, port), [
      { child: Button, port: run },
      { child: InvoiceExample, port: { trigger: { name: 'trigger', type: [loadWhenLoad] } } },
    ], port)
  }
}

export class Pages extends Widget {
  constructor(port: Port = {}) {
    super(new RouterContainer(port), [
      { child: Doors, port: { input: map.html } },
      { child: Doors, port: { input: map.services } },
      { child: Doors, port: { input: map.math } },
      { child: ButtonExample, port: { input: map.buttonRoute } },
      { child: DisplayExample, port: { input: map.displayRoute } },
      { child: TextExample, port: { input: map.textRoute } },
      { child: HtmlExample, port: { input: map.htmlRoute } },
      { child: LabelExample, port: { input: map.labelRoute } },
      { child: CardDemo, port: { input: map.cardRoute } },
      { child: TellExample, port: { input: map.tellRoute } },
      { child: WaitExample, port: { input: map.waitRoute } },
      { child: DemoWidget, port: { input: map.formRoute } },
      { child: FieldsetPage, port: { input: map.fieldsetRoute } },
      { child: ListPage, port: { input: map.listRoute } },
      { child: GetPage, port: { input: map.getRoute } },
      { child: ShopPage, port: { input: map.shopRoute } },
      { child: SqrtPage, port: { input: map.sqrtRoute } },
      { child: InvoicePage, port: { input: map.invoiceRoute } },
    ] satisfies Page[], port)
  }
}
