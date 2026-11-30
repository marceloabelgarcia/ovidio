import { OutputContainer } from 'catalog/html/ux/display/container'
import { Port } from 'core/types'
import { Widget } from 'core/widget'

/**
 * Primitiva de vista: la obrera hoja que trabaja con el recurso mostrándolo.
 * No crea caja: lee la que le llega. Con port.input = TypePart muestra solo ese tipo.
 */
export class Display extends Widget {
  static classes = ['display', 'primitive']
  static accepts: string[] = [] // ninguno en particular: sin noun muestra lo que llegue

  constructor(port: Port = {}) {
    super(new OutputContainer(port), [], port)
  }
}
