import { HtmlContainer } from 'catalog/html/core/html-container'
import { Port } from 'core/types'
import { noun } from 'core/resource'

/**
 * <span> con el name de su sustantivo. El `type` solo cambia el aspecto: 'icon' o 'label'.
 * Experimento: el name como texto visible (la pregunta abierta del rótulo).
 */
export class LabelContainer extends HtmlContainer {
  constructor(port: Port = {}) {
    const part = noun(port)
    const el = document.createElement('span')
    el.textContent = part?.name ?? ''
    if (part?.type === 'icon') el.className = 'text-lg leading-none'
    super(el, port)
  }
}
