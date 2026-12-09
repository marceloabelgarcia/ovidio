import { Port, TypePart } from 'core/types'
import { noun } from 'core/resource'
import { Widget } from 'core/widget'
import { HtmlBreakdown } from 'catalog/html/core/html-container'
import { Nav } from 'catalog/html/navigation'
import { actions } from 'catalog/example/types'
import { Narratives } from 'catalog/example/narratives'
import { Pages } from './pages'

export const examples: TypePart = { name: 'div', type: [
  { name: 'class', type: 'grid grid-cols-[16rem_1fr_24rem] gap-2 p-2 flex-1 items-start border border-black' },
] }
const sidebar: TypePart = { name: 'aside', type: [
  { name: 'class', type: 'col-start-1 row-start-1 self-stretch p-3 border border-emerald-500 bg-emerald-50 [&_nav]:flex-col' },
] }
const sidepanel: TypePart = { name: 'aside', type: [
  { name: 'class', type: 'col-start-3 row-start-1 sticky top-2 max-h-[calc(100vh-1rem)] overflow-auto p-2 border border-amber-500' },
] }

const narrated = { name: actions.narrate.verb, type: actions.narrate.finished }
const showWhenNarrated = { name: 'show', type: [narrated] }

export class Sidebar extends Widget {
  constructor(port: Port = {}) {
    super(new HtmlContainer({ name: 'element', type: [sidebar] }, port), [{ child: Nav, port: { input: noun(port) } }], port)
  }
}

export class Sidepanel extends Widget {
  constructor(port: Port = {}) {
    super(new HtmlContainer({ name: 'element', type: [sidepanel] }, port), [{ child: Narratives, port: { trigger: { name: 'trigger', type: [showWhenNarrated] } } }], port)
  }
}

export class Examples extends Widget {
  constructor(port: Port = {}) {
    super(new HtmlContainer({ name: 'element', type: [examples] }, port), [
      { child: Sidebar, port: { input: noun(port) } },
      { child: Pages },
      { child: Sidepanel, port: { trigger: { name: 'trigger', type: [showWhenNarrated] } } },
    ], port)
  }
}
