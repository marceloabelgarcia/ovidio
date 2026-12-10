import { Port, TypePart } from 'core/types'
import { Widget } from 'core/widget'
import { DialogContainer } from 'catalog/html/core/primitives-legacy/dialog'
import { FormContainer } from 'catalog/html/core/primitives-legacy/form'
import { HtmlContainer } from 'catalog/html/core/html-container'
import { Button } from 'catalog/html/widgets-legacy/button'
import { Output } from 'catalog/html/widgets-legacy/output'
import { Label } from 'catalog/html/widgets-legacy/label'

/** El contenido del botón que cierra: el name como texto visible, como en los buttons de controls. */
const close: TypePart = { name: 'Cerrar', type: 'label' }

const bare: TypePart = { name: 'button', type: [] }

const box: TypePart = { name: 'div', type: [
  { name: 'class', type: 'modal-box grid gap-4 *:first:text-lg *:first:font-bold' },
] }

/**
 * El rol: un <dialog> abierto en modo modal. Con port.trigger (p. ej. fail/finished) se abre
 * solo cuando ese evento llega al nivel de su padre. El padre no necesita código.
 * Cada zona del diálogo es un nivel. Su hijo es la caja, con su mismo port: así la orden
 * baja hasta el mensaje.
 */
export class Modal extends Widget {
  constructor(port: Port = {}) {
    super(new DialogContainer(port), [{ child: Backdrop }, { child: ModalBox, port }], port)
  }
}

class Backdrop extends Widget {
  constructor(port: Port = {}) {
    super(new FormContainer('dialog', 'modal-backdrop', port), [{ child: BackdropButton }], port)
  }
}

class BackdropButton extends Widget {
  constructor(port: Port = {}) {
    super(new HtmlContainer({ name: 'element', type: [bare] }, port), [], port)
  }
}

/**
 * La caja: solo aspecto (un HtmlContainer). Sus hijos: el título (el name de su sustantivo),
 * el mensaje (el valor que llega con la orden) y las acciones. Solo el mensaje espera la orden.
 */
export class ModalBox extends Widget {
  constructor(port: Port = {}) {
    super(new HtmlContainer({ name: 'element', type: [box] }, port), [
      { child: Label, port: { input: port.input } },
      { child: Output, port },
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
