import { Port } from 'core/types'
import { Widget } from 'core/widget'
import { HtmlContainer } from 'catalog/html/core/html-container'
import { RouterContainer } from 'catalog/html/ux/app/router/container'
import { Doors } from 'catalog/html/ui/doors'
import { actions } from 'catalog/example/types'
import { services } from 'catalog/example/map'
import { Sidebar, Sidepanel, examples } from 'catalog/example/layout/examples'
import { getRoute } from 'catalog/services/fetch/get/example'
import { GetPage } from 'catalog/services/fetch/get/example/page'
import { shopRoute } from 'catalog/services/core/example'
import { ShopPage } from 'catalog/services/core/example/page'

const narrated = { action: actions.narrate, state: 'finished' } as const

class Pages extends Widget {
  constructor(port: Port = {}) {
    super(new RouterContainer(port), [
      { child: Doors, port: { input: services } },
      { child: GetPage, port: { input: getRoute } },
      { child: ShopPage, port: { input: shopRoute } },
    ], port)
  }
}

export class ServicesExamples extends Widget {
  constructor(port: Port = {}) {
    super(new HtmlContainer(examples, port), [
      { child: Sidebar, port: { input: services } },
      { child: Pages },
      { child: Sidepanel, port: { trigger: narrated } },
    ], port)
  }
}
