import { HtmlContainer, HtmlBreakdown } from 'catalog/html/core/html-container'
import { div, html, span, text } from 'catalog/html/core/type-part'
import { Port, TypePart } from 'core/types'



export const viewPort: TypePart = {
  name: 'element',
  type: [div, span]
}

export class ViewContainer extends HtmlBreakdown {
  constructor(port: Port = {}, ...slots: TypePart[]) {
    super({
      name: 'view-container',
      type: [viewPort, text, html, ...slots]
    }, port)
  }
}

export class ViewContainer2 extends HtmlContainer {
  constructor(port: Port = {}, ...slots: TypePart[]) {
    super({
      name: 'view-container',
      type: [viewPort, text, html, ...slots]
    }, port)
  }
}

