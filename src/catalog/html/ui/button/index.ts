import { ButtonContainer } from 'catalog/html/ux/controls/button/container'
import { Port } from 'core/types'
import { noun } from 'core/resource'
import type { Children } from 'core/mother'
import { Widget } from 'core/widget'
import { Label } from 'catalog/html/ui/label'

/**
 * Experimento: un solo Button; los distintos buttons salen de su sustantivo, no de clases.
 * Su noun es su contenido: una hoja (un rótulo) o partes (ícono + rótulo). Cada parte de un
 * tipo que acepta se vuelve un Label dentro del <button>; las demás se descartan con un aviso.
 * Sin noun, su lugar pone el texto de siempre.
 */
export class Button extends Widget {
  static classes = ['control', 'action', 'slot']
  static accepts = ['icon', 'label']

  constructor(port: Port = {}) {
    super(new ButtonContainer(port), content(port), port)
  }
}

/** El slot: las partes del noun que el Button acepta. Los hijos reciben solo su parte, no el port del botón. */
const content = (port: Port): Children => {
  const part = noun(port)
  if (!part) return []
  const parts = Array.isArray(part.type) ? part.type : [part]
  return parts.flatMap((p) => {
    if (typeof p.type === 'string' && Button.accepts.includes(p.type)) return [{ child: Label, port: { input: p } }]
    console.warn(`button '${part.name}': no acepta '${p.name}' (${Array.isArray(p.type) ? 'partes' : p.type})`)
    return []
  })
}
