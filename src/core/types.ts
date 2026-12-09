export type TypePart = {
    name: string
    type: string | TypePart[]
}

export type Verb = {
    name: string
    noun: string
    gerund: string
    participle: string
};


export type Action = {
    verb: Verb["name"];
    actor: Verb["noun"];
    progress: Verb["gerund"];
    finished: Verb["participle"];
    [key: string]: Verb["name"] | Verb["gerund"] | Verb["participle"] | undefined
};

export type Trigger = TypePart

export type sentence = {
    name: TypePart["name"]
    type: [Trigger]
}

export const dancing: Trigger = { name: 'dance', type: 'dancing' }

export const childDancing: sentence = { name: 'child', type: [dancing] }

/** El port es siempre esto: qué entra, qué espera, qué traduce. */
export type Port = {
    input?: TypePart
    relations?: TypePart
    trigger?: TypePart
}

export type Event = {
    trigger: Trigger
    time: Date
    target: unknown
}


export type Resource = {
    type: TypePart["name"]
    value?: unknown
}

export type Output =
    {
        event: Event,
        resource?: Resource
    }



