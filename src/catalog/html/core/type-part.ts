import { TypePart } from 'core/types'


export const string = 'string'
export const number = 'number'

export const text: TypePart = {
    name: 'text',
    type: string
}

export const html: TypePart = {
    name: 'html',
    type: string
}

export const className: TypePart = {
    name: 'class',
    type: string
}

export const classList: TypePart = {
    name: 'classList',
    type: [className]
}

export const div: TypePart = {
    name: 'div',
    type: []
}

export const span: TypePart = {
    name: 'span',
    type: []
}


export const button: TypePart =
    { name: 'button', type: [{ name: className.name, type: 'btn btn-primary' }] }

export const input: TypePart = {
    name: 'input',
    type: []
}


export const fieldset: TypePart = {
    name: 'fieldset',
    type: [
        {
            name: className.name,
            type: 'fieldset border border-base-300 border-green-500 rounded-box p-3'
        }
    ]
}

export const label: TypePart = {
    name: 'label',
    type: [
        {
            name: className.name,
            type: 'label'
        }
    ]
}

export const legend: TypePart = {
    name: 'legend',
    type: [
        {
            name: className.name,
            type: 'fieldset-legend'
        }
    ]
}


export const ol: TypePart = {
    name: 'ol',
    type: [
        {
            name: className.name,
            type: 'font-mono text-xs flex flex-col gap-0.5 min-h-10 p-2 border border-dashed border-neutral-400'
        }
    ]
}


export const ul: TypePart = {
    name: 'ul',
    type: []
}

export const li: TypePart = {
    name: 'li',
    type: []
}

export const h2: TypePart = {
    name: 'h2',
    type: []
}

export const p: TypePart = {
    name: 'p',
    type: []
}

export const a: TypePart = {
    name: 'a',
    type: [{ name: className.name, type: 'link' }]
}

export const img: TypePart = {
    name: 'img',
    type: []
}


export const element: TypePart =
{
    name: 'element',
    type: [button, input, div, span, fieldset, label, legend, ol, ul, li, h2, p, a, img]
}


export const htmlContainer: TypePart = {
    name: 'container',
    type: [element]
}


export const relation: TypePart = {
    name: 'relation',
    type: []
}

export const trigger: TypePart = {
    name: 'trigger',
    type: []
}
