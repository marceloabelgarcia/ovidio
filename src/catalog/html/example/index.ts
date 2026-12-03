import { Port } from 'core/types'
import { Widget } from 'core/widget'
import { HtmlContainer } from 'catalog/html/core/html-container'
import { RouterContainer } from 'catalog/html/ux/app/router/container'
import { Doors } from 'catalog/html/ui/doors'
import { actions } from 'catalog/example/types'
import { html } from 'catalog/example/map'
import { Sidebar, Sidepanel, examples } from 'catalog/example/layout/examples'
import { DemoWidget, formRoute } from './form'
import { ControlsDemo, controlsRoute } from './controls'
import { CardDemo, cardRoute } from './card'
import { fieldsetRoute } from 'catalog/html/ui/fieldset/example'
import { FieldsetPage } from 'catalog/html/ui/fieldset/example/page'
import { listRoute } from 'catalog/html/ui/list/example'
import { ListPage } from 'catalog/html/ui/list/example/page'

const narrated = { action: actions.narrate, state: 'finished' } as const

class Pages extends Widget {
  constructor(port: Port = {}) {
    super(new RouterContainer(port), [
      { child: Doors, port: { input: html } },
      { child: DemoWidget, port: { input: formRoute } },
      { child: ControlsDemo, port: { input: controlsRoute } },
      { child: CardDemo, port: { input: cardRoute } },
      { child: FieldsetPage, port: { input: fieldsetRoute } },
      { child: ListPage, port: { input: listRoute } },
    ], port)
  }
}

export class HtmlExamples extends Widget {
  constructor(port: Port = {}) {
    super(new HtmlContainer(examples, port), [
      { child: Sidebar, port: { input: html } },
      { child: Pages },
      { child: Sidepanel, port: { trigger: narrated } },
    ], port)
  }
}
