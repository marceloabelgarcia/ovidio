import { Action, Output, TypePart } from 'core/types'
import type { Widget } from 'core/widget'

export const example: TypePart = { name: 'div', type: [
  { name: 'class', type: 'flex flex-col gap-2' },
] }

export const actions: { [key: string]: Action } = {
  narrate: {
    verb: 'narrate',
    actor: 'system',
    progress: 'narrating',
    finished: 'narrated',
  },
}

export const narrative: TypePart = { name: 'narrative', type: 'signal' }

export type Heard = { call: 'receive' | 'distribute'; output: Output; from: Widget | null }
