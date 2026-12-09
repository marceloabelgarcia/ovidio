import { HtmlBreakdown } from 'catalog/html/core/html-container'
import { Port, TypePart } from 'core/types'

const div: TypePart = { name: 'div', type: [] }

/** El lugar fijo: el #app del documento, donde vive todo el árbol. */
export class AppContainer extends HtmlBreakdown {
  constructor(port: Port = {}) {
    super({ name: 'element', type: [div] }, port)
    const app = document.querySelector<HTMLElement>('#app')
    if (!app) throw new Error('#app no encontrado')
    app.append(this.element)
  }
}
