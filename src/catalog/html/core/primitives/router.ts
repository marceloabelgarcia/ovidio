import { HtmlBreakdown } from 'catalog/html/core/html-container'
import type { Children } from 'core/mother'
import type { Widget } from 'core/widget'
import { Port, TypePart } from 'core/types'
import { noun } from 'core/resource'

const contents: TypePart = { name: 'div', type: [
  { name: 'class', type: 'contents' },
] }

/**
 * Realidad de la URL: lee el path y monta solo el hijo que le corresponde.
 * Cada hijo de la receta dice su ruta en su sustantivo: un TypePart de tipo 'route' cuyo name es el path.
 * Sin coincidencia no se monta nada. Navegar = cargar otra URL (no hay desmontar).
 * No es una señal: en la construcción, la realidad (la URL) decide la forma de la cadena.
 */
export class RouterContainer extends HtmlBreakdown {
  private readonly path = location.pathname.replace(/\/$/, '') || '/'

  constructor(port: Port = {}) {
    super({ name: 'element', type: [contents] }, port)
  }

  /** Filtra la receta antes de construirla: las otras páginas nunca existen. */
  appendChildren(children: Children): Widget[] {
    const fits = (name?: string) => !!name && (name === this.path || (name !== '/' && this.path.startsWith(`${name}/`)))
    const length = (child: Children[number]) => noun(child.port)?.name.length ?? 0
    const route = children.filter(({ port }) => fits(noun(port)?.name)).sort((a, b) => length(b) - length(a))[0]
    if (!route) console.warn(`router: ninguna página para '${this.path}'`)
    return super.appendChildren(route ? [route] : [])
  }
}
