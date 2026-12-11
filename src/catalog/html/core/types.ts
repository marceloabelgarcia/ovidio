import { Action, Port, Trigger, TypePart } from 'core/types'

/** El vocabulario del DOM: lo que sus sensores captan. Hoy `verb` es el nombre del evento. */
export const actions = {
    input: {
        verb: 'input',
        actor: 'user',
        progress: 'inputting',
        finished: 'inputted',
    },
    click: {
        verb: 'click',
        actor: 'user',
        progress: 'press',
        finished: 'released',
    },
    change: {
        verb: 'change',
        actor: 'user',
        progress: 'changing',
        finished: 'changed',
    },
} as const satisfies { [key: string]: Action }

export const change = {
    name: actions.change.verb,
    type: actions.change.finished
} as const satisfies Trigger

export const changed = {
    name: actions.change.finished,
    type: [change]
} as const satisfies TypePart

export const set = {
    name: 'set',
    type: []
} as const satisfies TypePart

/**
 * El port con la relation identidad: enciende el sensor de `action` y lo cuenta igual (change → changed).
 * Experimento (2026-11-27): una función, no una clase; la usan Toggle y Slider.
 */
export const sensing = (port: Port, action: Action): Port => {
    const identity = { name: action.finished, type: [{ name: action.verb, type: action.finished }] }
    const relations = Array.isArray(port.relations?.type) ? port.relations.type : []
    return { ...port, relations: { name: 'relation', type: [identity, ...relations] } }
}
