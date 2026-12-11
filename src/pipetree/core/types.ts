import { Action, Trigger, TypePart } from 'core/types'

export const actions = {
  offer: { verb: 'offer', actor: 'system', progress: 'offering', finished: 'offered' },
  validate: { verb: 'validate', actor: 'system', progress: 'validating', finished: 'validated' },
} as const satisfies { [key: string]: Action }

export const offer = { name: actions.offer.verb, type: actions.offer.finished } as const satisfies Trigger
export const offered = { name: actions.offer.finished, type: [offer] } as const satisfies TypePart
export const validate = { name: actions.validate.verb, type: actions.validate.finished } as const satisfies Trigger
export const validated = { name: actions.validate.finished, type: [validate] } as const satisfies TypePart

export type Word = { piece: string; part: TypePart }
export type Piece = { piece: string; reality: string }
export type Reading = { words: Word[]; pieces: Map<unknown, Piece>; unread: { piece: string; reason: string }[] }

export type Offering = { box: string; piece: string }
export type Crossing = { box: string; type: string; asker: string; offerers: string[] }
export type Verdict = { offered: Offering[]; crossings: Crossing[]; unread: { piece: string; reason: string }[] }
