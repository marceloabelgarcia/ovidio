import { Port, TypePart } from 'core/types'
import { Widget } from 'core/widget'
import { HtmlContainer } from 'catalog/html/core/html-container'
import { actions as html } from 'catalog/html/core/types'
import { actions as http } from 'catalog/services/core/types'
import { Button } from 'catalog/html/ui/button'
import { Label } from 'catalog/html/ui/label'
import { Examples } from 'catalog/example'
import { actions, narrative } from 'catalog/example/types'
import { Story } from 'catalog/example/story'
import { Wiring } from 'catalog/example/wiring'

const bench: TypePart = { name: 'div', type: [
  { name: 'class', type: 'flex flex-col gap-2 p-2 flex-1 border border-red-500' },
] }

const narratives: TypePart = { name: 'div', type: [
  { name: 'class', type: 'grid grid-cols-2 gap-x-2 gap-y-1' },
] }

const run: TypePart = { name: 'run', type: 'label' }
const story: TypePart = { name: 'story', type: 'label' }
const wiring: TypePart = { name: 'wiring', type: 'label' }

const released = { action: html.click, state: 'finished' } as const
const load = { action: http.load, state: 'verb' } as const
const narrated = { action: actions.narrate, state: 'finished' } as const

class Narratives extends Widget {
  constructor(port: Port = {}) {
    super(new HtmlContainer(narratives, port), [
      { child: Label, port: { input: story } },
      { child: Label, port: { input: wiring } },
      { child: Story, port: { input: narrative, trigger: narrated } },
      { child: Wiring, port: { input: narrative, trigger: narrated } },
    ], port)
  }
}

export class Bench extends Widget {
  constructor(port: Port = {}) {
    super(new HtmlContainer(bench, port), [
      { child: Button, port: { input: run, relations: [{ trigger: load, triggers: [released] }] } },
      { child: Narratives, port: { trigger: narrated } },
      { child: Examples, port: { trigger: load } },
    ], port)
  }
}
