import { HtmlContainer } from 'catalog/html/core/html-container'
import { Port, TypePart } from 'core/types'

/**
 * El lugar genérico: el elemento que se le pida, con la clase que dice cómo se ve y cómo
 * acomoda a sus hijos. Solo aloja: sus hijos son niveles (cada uno, un widget con su lugar).
 * Experimento (2026-11-30): reemplaza a Row, Col y ContentContainer, que eran un <div> con
 * una clase fija, y a los Panel sin texto. Su aspecto lo dice quien lo usa.
 * Se construye con su shape (2026-12-01): un TypePart con dos partes, el element y la class,
 * en ese orden, y las lee por posición:
 * `{ name: 'shape', type: [{ name: 'element', type: 'div' }, { name: 'class', type: '…' }] }`.
 */
export class Container extends HtmlContainer {
  constructor(shape: TypePart, port: Port = {}) {
    const [element, className] = shape.type as TypePart[]
    const el = document.createElement(element.type as string)
    el.className = className.type as string
    super(el, port)
  }
}
