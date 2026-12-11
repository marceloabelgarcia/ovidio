import { Action, Trigger, TypePart } from 'core/types'

export const actions = {
  spawn: { verb: 'spawn', actor: 'system', progress: 'spawning', finished: 'spawned' },
  exit: { verb: 'exit', actor: 'system', progress: 'exiting', finished: 'exited' },
} as const satisfies { [key: string]: Action }

export const spawn = { name: actions.spawn.verb, type: actions.spawn.finished } as const satisfies Trigger
export const spawned = { name: actions.spawn.finished, type: [spawn] } as const satisfies TypePart
export const exit = { name: actions.exit.verb, type: actions.exit.finished } as const satisfies Trigger
export const exited = { name: actions.exit.finished, type: [exit] } as const satisfies TypePart
