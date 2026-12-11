import { Action, Trigger, TypePart } from 'core/types'

export const actions = {
  offer: { verb: 'offer', actor: 'system', progress: 'offering', finished: 'offered' },
} as const satisfies { [key: string]: Action }

export const offer = { name: actions.offer.verb, type: actions.offer.finished } as const satisfies Trigger
export const offered = { name: actions.offer.finished, type: [offer] } as const satisfies TypePart

export type Word = { piece: string; part: TypePart }
export type Piece = { piece: string; reality: string }
export type Reading = { words: Word[]; pieces: Map<unknown, Piece>; unread: { piece: string; reason: string }[] }
