import { Port } from 'core/types'
import { Widget } from 'core/widget'
import { LinkContainer } from 'catalog/html/ux/app/link/container'

/**
 * Experimento: control de navegación. Su sustantivo es una ruta.
 * No tiene sensor: el click lo resuelve el navegador (carga otra URL) y el Router
 * monta la página al cargar. Navegar no entra a la cadena.
 */
export class Link extends Widget {
  static classes = ['control', 'navigation']
  static accepts = ['route']

  constructor(port: Port = {}) {
    super(new LinkContainer(port), [], port)
  }
}
