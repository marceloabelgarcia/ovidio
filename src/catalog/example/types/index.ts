import { Action, Output, Trigger, TypePart } from 'core/types'
import type { Children } from 'core/mother'
import type { Widget } from 'core/widget'

export const route = 'route'

export const example: TypePart = { name: 'div', type: [
  { name: 'class', type: 'flex flex-col gap-2' },
] }

export const actions: { [key: string]: Action } = {
  sample: {
    verb: 'sample',
    actor: 'system',
    progress: 'sampling',
    finished: 'sampled',
  },
  narrate: {
    verb: 'narrate',
    actor: 'system',
    progress: 'narrating',
    finished: 'narrated',
  },
}

export const narrative: TypePart = { name: 'narrative', type: 'signal' }

export type Heard = { call: 'receive' | 'distribute'; output: Output; from: Widget | null }

export type Example = {
  route: TypePart
  recipe: Children
  run?: Trigger
  sample?: Record<string, unknown>
}

export type Category = {
  route: TypePart
  examples: Example[]
}
