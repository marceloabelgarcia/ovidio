import { Resource, Trigger } from 'core/types'

export type Message = { trigger: Trigger; resource?: Resource }

export const ping = { name: 'ping', type: 'ping' } as const satisfies Trigger
export const pong = { name: 'pong', type: 'pong' } as const satisfies Trigger
