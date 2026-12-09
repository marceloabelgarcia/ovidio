import { HtmlBreakdown } from 'catalog/html/core/html-container'
import { Output, Port, TypePart } from 'core/types'

const dialog: TypePart = { name: 'dialog', type: [
  { name: 'class', type: 'modal' },
] }

/**
 * <dialog>: el lugar de Modal. El widget es el rol y el lugar se llama por su elemento,
 * como OutputContainer el de Display. Modal es el modo en que se abre: `showModal()`
 * bloquea el resto de la página. Se abre cuando su widget recibe una orden.
 * El backdrop de daisyUI es suyo: es cómo se cierra al tocar afuera. Lo de adentro son sus hijos.
 */
export class DialogContainer extends HtmlBreakdown {
  constructor(port: Port = {}) {
    super({ name: 'element', type: [dialog] }, port)
  }

  execute(_output: Output): void {
    const dialog = this.element as HTMLDialogElement
    if (!dialog.open) dialog.showModal()
  }
}
