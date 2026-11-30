import { Port } from 'core/types'
import { noun } from 'core/resource'
import { Widget } from 'core/widget'
import { Link } from 'catalog/html/ui/link'
import { NavContainer } from 'catalog/html/ux/app/nav/container'

/**
 * Experimento: la navegación. Su sustantivo es la lista de rutas; cada parte que Link
 * acepta se vuelve un Link. Los hijos reciben solo su parte, como el contenido de Button.
 */
export class Nav extends Widget {
  constructor(port: Port = {}) {
    const part = noun(port)
    const parts = part && Array.isArray(part.type) ? part.type : []
    super(
      new NavContainer(port),
      parts
        .filter((p) => typeof p.type === 'string' && Link.accepts.includes(p.type))
        .map((p) => ({ child: Link, port: { input: p } })),
      port,
    )
  }
}
