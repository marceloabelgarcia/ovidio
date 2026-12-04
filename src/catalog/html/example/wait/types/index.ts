import { TypePart } from 'core/types'

const string = 'string'
const number = 'number'
const boolean = 'boolean'

export const title: TypePart = { name: 'title', type: string }
export const volume: TypePart = { name: 'volume', type: number }
export const muted: TypePart = { name: 'muted', type: boolean }

export const track: TypePart = { name: 'track', type: [title, volume, muted] }
