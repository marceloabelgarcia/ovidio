import { Port, TypePart } from 'core/types'
import { Widget } from 'core/widget'
import { ModalBoxContainer, ModalContainer } from 'catalog/html/ux/modal/container'
import { Button } from 'catalog/html/ui/button'
import { Display } from 'catalog/html/ui/display'
import { Label } from 'catalog/html/ui/label'

/** El contenido del botón que cierra: el name como texto visible, como en los buttons de controls. */
const close: TypePart = { name: 'Cerrar', type: 'label' }

/**
 * Vista de la carcasa: con port.trigger (p. ej. fail/finished) se abre sola
 * cuando ese evento llega al nivel de su padre. El padre no necesita código.
 * Su hijo es la caja, con su mismo port: así la orden baja hasta el mensaje.
 */
export class Modal extends Widget {
  constructor(port: Port = {}) {
    super(new ModalContainer(port), [{ child: ModalBox, port }], port)
  }
}

/**
 * Experimento: la caja del modal es un nivel, porque es una zona del <dialog>.
 * Sus hijos son piezas del catálogo: el título (el name de su sustantivo), el mensaje
 * (el valor que llega con la orden) y el botón que cierra. Solo el mensaje espera la orden.
 */
export class ModalBox extends Widget {
  constructor(port: Port = {}) {
    super(new ModalBoxContainer(port), [
      { child: Label, port: { input: port.input } },
      { child: Display, port },
      { child: Button, port: { input: close } },
    ], port)
  }
}
