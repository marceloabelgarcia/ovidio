import { Port, Trigger, TypePart } from 'core/types'
import { noun } from 'core/resource'
import { Widget } from 'core/widget'
import type { Children } from 'core/mother'
import { HtmlContainer } from 'catalog/html/core/html-container'
import { actions as html } from 'catalog/html/core/types'
import { Button } from 'catalog/html/ui/button'
import { Label } from 'catalog/html/ui/label'
import { categories } from 'catalog/example'
import { actions, narrative } from 'catalog/example/types'
import { MasterContainer } from 'catalog/example/master/container'
import { Sample } from 'catalog/example/sample'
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
const sampling = { action: actions.sample, state: 'verb' } as const
const sampled = { action: actions.sample, state: 'finished' } as const
const narrated = { action: actions.narrate, state: 'finished' } as const

const find = (name?: string) => categories.flatMap((c) => c.examples).find((e) => e.route.name === name)

const runner = (order: Trigger, sample?: Record<string, unknown>): Children => {
  if (!sample) return [{ child: Button, port: { input: run, relations: [{ trigger: order, triggers: [released] }] } }]
  const values: TypePart = {
    name: 'sample',
    type: Object.entries(sample).map(([name, value]) => ({ name, type: typeof value })),
  }
  return [
    { child: Button, port: { input: run, relations: [{ trigger: sampling, triggers: [released] }] } },
    { child: Sample, port: { input: values, trigger: sampling, relations: [{ trigger: order, triggers: [sampled] }] } },
  ]
}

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
    const example = find(noun(port)?.name)
    super(new MasterContainer(bench, port), [
      ...(example?.run ? runner(example.run, example.sample) : []),
      { child: Narratives, port: { trigger: narrated } },
      ...(example?.recipe ?? []),
    ], port)
    for (const [name, value] of Object.entries(example?.sample ?? {})) this.set(name, value)
  }
}
