import { Port, TypePart } from 'core/types'
import { Widget } from 'core/widget'
import { DialogContainer } from 'catalog/html/ux/container/dialog/container'
import { FormContainer } from 'catalog/html/ux/form/form/container'
import { HtmlContainer } from 'catalog/html/core/html-container'
import { Button } from 'catalog/html/ui/button'
import { Display } from 'catalog/html/ui/display'
import { Label } from 'catalog/html/ui/label'

/** El contenido del botón que cierra: el name como texto visible, como en los buttons de controls. */
const close: TypePart = { name: 'Cerrar', type: 'label' }

/**
 * El rol: un <dialog> abierto en modo modal. Con port.trigger (p. ej. fail/finished) se abre
 * solo cuando ese evento llega al nivel de su padre. El padre no necesita código.
 * Cada zona del diálogo es un nivel. Su hijo es la caja, con su mismo port: así la orden
 * baja hasta el mensaje.
 */
export class Modal extends Widget {
  constructor(port: Port = {}) {
    super(new DialogContainer(port), [{ child: ModalBox, port }], port)
  }
}

/**
 * La caja: solo aspecto (un HtmlContainer). Sus hijos: el título (el name de su sustantivo),
 * el mensaje (el valor que llega con la orden) y las acciones. Solo el mensaje espera la orden.
 */
export class ModalBox extends Widget {
  constructor(port: Port = {}) {
    super(new HtmlContainer({ name: 'shape', type: [
      { name: 'element', type: 'div' },
      { name: 'class', type: 'modal-box grid gap-4 *:first:text-lg *:first:font-bold' },
    ] }, port), [
      { child: Label, port: { input: port.input } },
      { child: Display, port },
      { child: ModalActions, port: {} },
    ], port)
  }
}

/** Las acciones: un <form method="dialog">, así que Cerrar cierra el diálogo sin entrar a la cadena. */
export class ModalActions extends Widget {
  constructor(port: Port = {}) {
    super(new FormContainer('dialog', 'modal-action', port), [
      { child: Button, port: { input: close } },
    ], port)
  }
}
