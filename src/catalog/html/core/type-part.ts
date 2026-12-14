import { TypePart } from 'core/types'


export const string = 'string'

export const text = {
    name: 'text',
    type: string
} satisfies TypePart

export const html = {
    name: 'html',
    type: string
} satisfies TypePart

export const className = {
    name: 'class',
    type: string
} satisfies TypePart

export const div = {
    name: 'div',
    type: []
} satisfies TypePart

export const span = {
    name: 'span',
    type: []
} satisfies TypePart


export const button =
    { name: 'button', type: [{ name: className.name, type: 'btn btn-primary' }] } satisfies TypePart

export const input = {
    name: 'input',
    type: [
        {
            name: className.name,
            type: 'input'
        }
    ]
} satisfies TypePart


export const fieldset = {
    name: 'fieldset',
    type: [
        {
            name: className.name,
            type: 'fieldset border border-base-300 border-green-500 rounded-box p-3'
        }
    ]
} satisfies TypePart

export const label = {
    name: 'label',
    type: [
        {
            name: className.name,
            type: 'label'
        }
    ]
} satisfies TypePart


export const element =
{
    name: 'element',
    type: [button, input, div, span, fieldset, label]
} as const satisfies TypePart


export const htmlContainer = {
    name: 'container',
    type: [element]
} satisfies TypePart
