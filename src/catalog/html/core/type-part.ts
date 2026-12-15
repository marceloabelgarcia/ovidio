import { TypePart } from 'core/types'


export const string = 'string'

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
    type: [
        {
            name: className.name,
            type: 'input'
        }
    ]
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


export const element: TypePart =
{
    name: 'element',
    type: [button, input, div, span, fieldset, label, legend]
}


export const htmlContainer: TypePart = {
    name: 'container',
    type: [element]
}
