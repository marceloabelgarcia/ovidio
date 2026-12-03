import { HtmlContainer } from 'catalog/html/core/html-container'
import { Port } from 'core/types'

/**
 * <nav> con aspecto de pestañas: su clase dice cómo se ven sus hijos, sin tocarlos.
 * La actual se marca por lo que el hijo dice en HTML (`aria-current="page"`).
 */
export class NavContainer extends HtmlContainer {
  constructor(port: Port = {}) {
    const el = document.createElement('nav')
    el.className =
      'flex gap-1 p-1 rounded-box bg-base-200 *:flex *:items-center *:gap-2 *:px-3 *:py-1 *:rounded-field *:aria-[current=page]:bg-base-100 *:aria-[current=page]:shadow-sm'
    super(el, port)
  }
}
