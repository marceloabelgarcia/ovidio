import { Action, Trigger, TypePart } from 'core/types'
import type { Children } from 'core/mother'

export const route = 'route'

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
