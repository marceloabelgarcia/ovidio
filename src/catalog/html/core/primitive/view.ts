import { HtmlContainer } from 'catalog/html/core/html-container'
import { noun } from 'core/resource'
import { Port, TypePart } from 'core/types'

export class ViewContainer extends HtmlContainer {
  constructor(port: Port = {}) {
    super(noun(port) as TypePart, port)
  }
}


const div: TypePart = {
  name: 'div',
  type: [
    {
      name: 'class',
      type: 'flex'
    }
  ]
}

const div2: TypePart = {
  name: 'div',
  type: [
    {
      name: 'element',
      type: [div]
    }
  ]
}

const flex: TypePart = {
  name: 'element',
  type: [
    div
  ]
}



export class FlexContainer extends HtmlContainer {
  constructor(port: Port = {}) {
    super(flex, port)
  }
}