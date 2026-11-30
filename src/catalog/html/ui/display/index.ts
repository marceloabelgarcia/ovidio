import { OutputContainer } from 'catalog/html/ux/controls/output/container'
import { DisplayContainer } from 'catalog/html/ux/display/container'
import { Port } from 'core/types'
import { noun } from 'core/resource'
import { Widget } from 'core/widget'

/**
 * Primitiva de vista: la obrera hoja que trabaja con el recurso mostrándolo.
 * No crea caja: lee la que le llega. Con port.input = TypePart muestra solo ese tipo, en un
 * <output>; sin sustantivo, muestra lo que llegue, en un <div>.
 */
export class Display extends Widget {
  static classes = ['display', 'primitive']
  static accepts: string[] = [] // ninguno en particular: sin noun muestra lo que llegue

  constructor(port: Port = {}) {
    super(noun(port) ? new OutputContainer(port) : new DisplayContainer(port), [], port)
  }
}
