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

export const div: TypePart = {
    name: 'div',
    type: []
}

export const span: TypePart = {
    name: 'span',
    type: []
}


export const button: TypePart = {
    name: 'button',
    type: [
        {
            name: 'class',
            type: 'button'
        }
    ]
}

export const input: TypePart = {
    name: 'input',
    type: [
        {
            name: 'class',
            type: 'input'
        }
    ]
}


export const element: TypePart =
{
    name: 'element',
    type: [button, input, div, span]
}


export const htmlContainer: TypePart = {
    name: 'container',
    type: [element]
}
