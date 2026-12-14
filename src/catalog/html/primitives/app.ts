import { HtmlContainer } from 'catalog/html/core/html-container'
import { div, element } from 'catalog/html/core/type-part'
import { Port, TypePart } from 'core/types'

export const appElement = {
  name: element.name,
  type: [div]
} satisfies TypePart

export const appContainer = {
  name: 'app-container',
  type: [appElement]
} satisfies TypePart

export class AppContainer extends HtmlContainer {
  constructor(port: Port = {}) {
    super(appContainer, port)
    const app = document.querySelector<HTMLElement>('#app')
    if (!app) throw new Error('#app not found')
    app.append(this.element)
  }
}
