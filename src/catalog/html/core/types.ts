import { TriggerRelation, Action, Trigger, Port } from 'core/types'

/** El vocabulario del DOM: lo que sus sensores captan. Hoy `verb` es el nombre del evento. */
export const actions: { [key: string]: Action } = {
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
}

/**
 * El port con la relation identidad: enciende el sensor de `action` y lo cuenta igual (change → changed).
 * Experimento (2026-11-27): una función, no una clase; la usan Toggle y Slider.
 */
export const sensing = (port: Port, action: Action): Port => ({
    ...port,
    relations: [
        { trigger: { action, state: 'finished' }, triggers: [{ action, state: 'finished' }] },
        ...(port.relations ?? []),
    ],
})

// Borradores, guardados como semilla del vocabulario (ver plan/catalog.ts).

export const trigger: Trigger = {
    action: {
        verb: 'change',
        actor: 'user',
        progress: 'changing',
        finished: 'changed',
    },
    state: 'finished',
}


export const relations: TriggerRelation[] =  [
        {
            trigger: { action: actions.parent, state: 'finished' },
            triggers: [{ action: actions.child, state: 'finished' }],
        },
    ]
