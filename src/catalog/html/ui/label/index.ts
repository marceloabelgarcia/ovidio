import { Port } from 'core/types'
import { Widget } from 'core/widget'
import { LabelContainer } from 'catalog/html/ux/form/label/container'

/**
 * Experimento: proyección fija. Muestra el name de su sustantivo, no un valor que llega
 * (eso es Display). Es el contenido que acepta un Button.
 */
export class Label extends Widget {
  static classes = ['display', 'primitive']
  static accepts = ['icon', 'label']

  constructor(port: Port = {}) {
    super(new LabelContainer(port), [], port)
  }
}
