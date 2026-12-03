import { HtmlContainer } from 'catalog/html/core/html-container'
import { Port } from 'core/types'
import { noun } from 'core/resource'

/**
 * <a>: su href y su texto son el name de su sustantivo (una ruta).
 * Lee su realidad, la URL, como RouterContainer: si es la página actual lo dice en HTML
 * (`aria-current`). Cómo se ve lo decide su padre.
 */
export class LinkContainer extends HtmlContainer {
  constructor(port: Port = {}) {
    const part = noun(port)
    const el = document.createElement('a')
    if (part) {
      el.href = part.name
      if (!Array.isArray(part.type)) el.textContent = part.name
      const path = location.pathname.replace(/\/$/, '') || '/' // la misma lectura que RouterContainer
      if (path === part.name || (part.name !== '/' && path.startsWith(`${part.name}/`))) el.setAttribute('aria-current', 'page')
    }
    super(el, port)
  }
}
