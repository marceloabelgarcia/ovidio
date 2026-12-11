import { Action, Trigger, TypePart } from 'core/types'

export const actions = {
  divide: { verb: 'divide', actor: 'system', progress: 'dividing', finished: 'divided' },
  vectorize: { verb: 'vectorize', actor: 'system', progress: 'vectorizing', finished: 'vectorized' },
  segment: { verb: 'segment', actor: 'system', progress: 'segmenting', finished: 'segmented' },
  chunk: { verb: 'chunk', actor: 'system', progress: 'chunking', finished: 'chunked' },
} as const satisfies { [key: string]: Action }

export const divide = { name: actions.divide.verb, type: actions.divide.finished } as const satisfies Trigger
export const divided = { name: actions.divide.finished, type: [divide] } as const satisfies TypePart
export const vectorize = { name: actions.vectorize.verb, type: actions.vectorize.finished } as const satisfies Trigger
export const vectorized = { name: actions.vectorize.finished, type: [vectorize] } as const satisfies TypePart
export const segment = { name: actions.segment.verb, type: actions.segment.finished } as const satisfies Trigger
export const segmented = { name: actions.segment.finished, type: [segment] } as const satisfies TypePart
