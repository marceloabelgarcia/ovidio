import { Port, TypePart } from 'core/types'
import { noun } from 'core/resource'
import { Widget } from 'core/widget'
import { HtmlContainer } from 'catalog/html/core/html-container'
import { actions as html } from 'catalog/html/core/types'
import { actions as http } from 'catalog/services/core/types'
import { Nav } from 'catalog/html/ui/nav'
import { actions } from 'catalog/example/types'
import { Narratives } from 'catalog/example/narratives'

export const examples: TypePart = { name: 'div', type: [
  { name: 'class', type: 'grid grid-cols-[16rem_1fr_24rem] gap-2 p-2 flex-1 items-start border border-black' },
] }
const sidebar: TypePart = { name: 'aside', type: [
  { name: 'class', type: 'col-start-1 row-start-1 self-stretch p-3 border border-emerald-500 bg-emerald-50 [&_nav]:flex-col' },
] }
const sidepanel: TypePart = { name: 'aside', type: [
  { name: 'class', type: 'col-start-3 row-start-1 sticky top-2 max-h-[calc(100vh-1rem)] overflow-auto p-2 border border-amber-500' },
] }

const label: TypePart = { name: 'run', type: 'label' }

const released = { action: html.click, state: 'finished' } as const
const load = { action: http.load, state: 'verb' } as const
const narrated = { action: actions.narrate, state: 'finished' } as const

export const run: Port = { input: label, relations: [{ trigger: load, triggers: [released] }] }

export class Sidebar extends Widget {
  constructor(port: Port = {}) {
    super(new HtmlContainer(sidebar, port), [{ child: Nav, port: { input: noun(port) } }], port)
  }
}

export class Sidepanel extends Widget {
  constructor(port: Port = {}) {
    super(new HtmlContainer(sidepanel, port), [{ child: Narratives, port: { trigger: narrated } }], port)
  }
}
