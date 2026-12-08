import { Port, Trigger, TypePart } from 'core/types'

export const phrasing = ['span', 'strong', 'em', 'b', 'i', 'small', 'code', 'mark'] as const

export type Phrase = TypePart & { name: typeof phrasing[number] }

export type DisplayPort = { input?: Phrase, trigger?: Trigger }

export type { Port }
