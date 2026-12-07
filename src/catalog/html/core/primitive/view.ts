import { HtmlContainer } from 'catalog/html/core/html-container'
import { noun } from 'core/resource'
import { Port, TypePart } from 'core/types'

export class ViewContainer extends HtmlContainer {
  constructor(port: Port = {}) {
    super(noun(port) as TypePart, port)
  }
}
