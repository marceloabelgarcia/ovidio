import { Port } from 'core/types'
import { noun } from 'core/resource'
import type { Children } from 'core/mother'
import { Widget } from 'core/widget'
import { Label } from 'catalog/html/widgets-legacy/label'
import { LinkContainer } from 'catalog/html/core/primitives-legacy/link'

/**
 * Experimento: control de navegación. Su sustantivo es una ruta.
 * No tiene sensor: el click lo resuelve el navegador (carga otra URL) y el Router
 * monta la página al cargar. Navegar no entra a la cadena.
 */
export class Link extends Widget {
  constructor(port: Port = {}) {
    super(new LinkContainer(port), content(port), port)
  }
}

const accepts = ['icon', 'label']

const content = (port: Port): Children => {
  const part = noun(port)
  const parts = part && Array.isArray(part.type) ? part.type : []
  return parts
    .filter((p) => typeof p.type === 'string' && accepts.includes(p.type))
    .map((p) => ({ child: Label, port: { input: p } }))
}
