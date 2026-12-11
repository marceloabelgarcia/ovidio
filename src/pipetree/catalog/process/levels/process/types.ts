import { Trigger } from 'core/types'

export const ping = { name: 'ping', type: 'ping' } as const satisfies Trigger
export const pong = { name: 'pong', type: 'pong' } as const satisfies Trigger
