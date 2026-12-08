import { HtmlContainer } from 'catalog/html/core/html-container'
import { noun } from 'core/resource'
import { Port, TypePart } from 'core/types'



const flexRow: TypePart = { name: 'flex-row', type: 'flex flex-row' };
const flexCol: TypePart = { name: 'flex-col', type: 'flex flex-col' };
const block: TypePart = { name: 'block', type: 'block' }

const flex: TypePart = {
  name: 'flex',
  type: [
    flexRow, flexCol
  ]
}

const div: TypePart = {
  name: 'div',
  type: []
}

const span: TypePart = {
  name: 'span',
  type: [
    block
  ]
}


const button: TypePart = {
  name: 'button',
  type: [
    {
      name: 'class',
      type: 'button'
    }
  ]
}

const input: TypePart = {
  name: 'input',
  type: [
    {
      name: 'class',
      type: 'input'
    }
  ]
}


const element: TypePart =
{
  name: 'element',
  type: [button, input, div, span]
}


const htmlPort: TypePart =
{
  name: 'port',
  type: [element]
}

const htmlContainer: TypePart = {
  name: 'container',
  type: [htmlPort]
}


const viewPort: TypePart = {
  name: 'port',
  type: [
    {
      name: 'element',
      type: [div, span]
    }
  ]
}

const viewContainer: TypePart = {
  name: 'view-container',
  type: [viewPort]
}



const boxPort: TypePart = {
  name: 'port',
  type: [
    {
      name: 'class',
      type: [flexCol, flexRow]
    }
  ]
}

const boxContainer: TypePart = {
  name: 'box-container',
  type: [viewContainer, boxPort]
}


export class ViewContainer extends HtmlContainer {
  constructor(port: Port = {}) {
    super(viewContainer, port)
  }
}

export class BoxContainer extends HtmlContainer {
  constructor(port: Port = {}) {
    super(boxContainer, port)
  }
}