import { Port, TypePart } from 'core/types'
import { Widget } from 'core/widget'
import { HtmlContainer } from 'catalog/html/core/html-container'
import { Label } from 'catalog/html/widgets-legacy/label'
import { actions, narrative } from 'catalog/example/types'
import { Story } from 'catalog/example/story'
import { Wiring } from 'catalog/example/wiring'

const narratives: TypePart = { name: 'div', type: [
  { name: 'class', type: 'flex flex-col gap-1' },
] }

const story: TypePart = { name: 'story', type: 'label' }
const wiring: TypePart = { name: 'wiring', type: 'label' }

const narrated = { name: actions.narrate.verb, type: actions.narrate.finished }
const showWhenNarrated = { name: 'show', type: [narrated] }

export class Narratives extends Widget {
  constructor(port: Port = {}) {
    super(new HtmlContainer({ name: 'element', type: [narratives] }, port), [
      { child: Label, port: { input: story } },
      { child: Story, port: { input: narrative, trigger: { name: 'trigger', type: [showWhenNarrated] } } },
      { child: Label, port: { input: wiring } },
      { child: Wiring, port: { input: narrative, trigger: { name: 'trigger', type: [showWhenNarrated] } } },
    ], port)
  }
}
