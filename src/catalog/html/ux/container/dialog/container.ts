import { HtmlContainer } from 'catalog/html/core/html-container'
import { Output, Port } from 'core/types'

/**
 * <dialog>: el lugar de Modal. El widget es el rol y el lugar se llama por su elemento,
 * como OutputContainer el de Display. Modal es el modo en que se abre: `showModal()`
 * bloquea el resto de la página. Se abre cuando su widget recibe una orden.
 * El backdrop de daisyUI es suyo: es cómo se cierra al tocar afuera. Lo de adentro son sus hijos.
 */
export class DialogContainer extends HtmlContainer {
  constructor(port: Port = {}) {
    const dialog = document.createElement('dialog')
    dialog.className = 'modal'

    // también es un <form method="dialog">, pero su <button> no tiene aspecto y ocupa todo
    // el fondo: no es un Button del catálogo (Button trae el suyo)
    const backdrop = document.createElement('form')
    backdrop.method = 'dialog'
    backdrop.className = 'modal-backdrop'
    backdrop.appendChild(document.createElement('button'))
    dialog.appendChild(backdrop)

    super(dialog, port)
  }

  execute(_output: Output): void {
    const dialog = this.element as HTMLDialogElement
    if (!dialog.open) dialog.showModal()
  }
}
