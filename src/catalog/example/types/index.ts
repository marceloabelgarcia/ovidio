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

const string = 'string'
const number = 'number'

export const name: TypePart = {
    name: 'name',
    type: string,
}

export const door: TypePart = {
    name: 'door',
    type: number,
}

export const street: TypePart = {
    name: 'street',
    type: [name, door],
}

export const city: TypePart = {
    name: 'city',
    type: string,
}

export const state: TypePart = {
    name: 'state',
    type: string,
}

export const zip: TypePart = {
    name: 'zip',
    type: string,
}

export const address: TypePart = {
    name: 'address',
    type: [street, city, state, zip],
}
