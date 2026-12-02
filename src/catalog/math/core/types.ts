import { Action, TypePart } from 'core/types'

export const actions: { [key: string]: Action } = {
  add: {
    verb: 'add',
    actor: 'system',
    progress: 'adding',
    finished: 'added',
  },
  multiply: {
    verb: 'multiply',
    actor: 'system',
    progress: 'multiplying',
    finished: 'multiplied',
  },
  sqrt: {
    verb: 'sqrt',
    actor: 'system',
    progress: 'rooting',
    finished: 'rooted',
  },
  round: {
    verb: 'round',
    actor: 'system',
    progress: 'rounding',
    finished: 'rounded',
  },
}

export const numeric: TypePart = { name: 'mathjs', type: [
  { name: 'domain', type: 'number' },
] }