import { HtmlBreakdown } from 'catalog/html/core/html-container'
import { Port, TypePart } from 'core/types'
import { noun } from 'core/resource'

/**
 * <a>: su href y su texto son el name de su sustantivo (una ruta).
 * Lee su realidad, la URL, como RouterContainer: si es la página actual lo dice en HTML
 * (`aria-current`). Cómo se ve lo decide su padre.
 */
export class LinkContainer extends HtmlBreakdown {
  constructor(port: Port = {}) {
    const part = noun(port)
    const path = location.pathname.replace(/\/$/, '') || '/'
    const current = !!part && (path === part.name || (part.name !== '/' && path.startsWith(`${part.name}/`)))
    const a: TypePart = { name: 'a', type: [
      ...(part ? [{ name: 'href', type: part.name }] : []),
      ...(part && !Array.isArray(part.type) ? [{ name: 'text', type: part.name }] : []),
      ...(current ? [{ name: 'aria-current', type: 'page' }] : []),
    ] }
    super({ name: 'element', type: [a] }, port)
  }
}
