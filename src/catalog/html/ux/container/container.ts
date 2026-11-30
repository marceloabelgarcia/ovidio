import { HtmlContainer } from 'catalog/html/core/html-container'
import { Port } from 'core/types'

/**
 * El lugar genérico: el elemento que se le pida, con la clase que dice cómo se ve y cómo
 * acomoda a sus hijos. Solo aloja: sus hijos son niveles (cada uno, un widget con su lugar).
 * Experimento (2026-11-30): reemplaza a Row, Col y ContentContainer, que eran un <div> con
 * una clase fija, y a los Panel sin texto. Su aspecto lo dice quien lo usa.
 */
export class Container extends HtmlContainer {
  constructor(tag: keyof HTMLElementTagNameMap, className: string, port: Port = {}) {
    const el = document.createElement(tag)
    el.className = className
    super(el, port)
  }
}
