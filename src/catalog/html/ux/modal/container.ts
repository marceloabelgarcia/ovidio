import { HtmlContainer } from 'catalog/html/core/html-container'
import { Output, Port } from 'core/types'

/**
 * <dialog> de daisyUI: se abre cuando su widget recibe una orden. El backdrop es suyo:
 * es cómo se cierra el diálogo al tocar afuera. Lo de adentro son sus hijos.
 */
export class ModalContainer extends HtmlContainer {
  constructor(port: Port = {}) {
    const dialog = document.createElement('dialog')
    dialog.className = 'modal'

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

/**
 * La caja del modal: un <form method="dialog">, así que un <button> adentro cierra el diálogo
 * sin entrar a la cadena. Su clase dice cómo se ven sus hijos (el primero como título,
 * el último a la derecha), sin tocarlos.
 */
export class ModalBoxContainer extends HtmlContainer {
  constructor(port: Port = {}) {
    const form = document.createElement('form')
    form.method = 'dialog'
    form.className = 'modal-box grid gap-4 *:first:text-lg *:first:font-bold *:last:justify-self-end'
    super(form, port)
  }
}
