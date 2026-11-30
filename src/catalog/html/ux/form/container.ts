import { HtmlContainer } from 'catalog/html/core/html-container'
import { Port } from 'core/types'

/**
 * <form>: cuando un <button> de adentro lo envía, el navegador lo manda adonde dice su `method`.
 * 'dialog': a su diálogo, que se cierra (no entra a la cadena). 'get' y 'post': a la red, y navega.
 * Su clase dice cómo se ven sus hijos, sin tocarlos.
 */
export class FormContainer extends HtmlContainer {
  constructor(method: 'dialog' | 'get' | 'post', className: string, port: Port = {}) {
    const form = document.createElement('form')
    form.method = method
    form.className = className
    super(form, port)
  }
}
