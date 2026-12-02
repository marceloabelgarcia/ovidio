import { Mother } from 'core/mother'
import { eachRelation } from 'core/resource'
import { Action, Port, TypePart } from 'core/types'

/**
 * Mother HTML: ella misma es el host (element + append).
 * Es también la frontera entre mundos: sus sensores capturan lo que pasa en el HTML
 * (teclado, mouse, pantalla…) y lo cuentan como gramática con `emit` (entra a la cadena
 * como hecho); sus `execute` lo proyectan de vuelta al HTML (sale como acción).
 */
export class HtmlContainer extends Mother {
  public readonly element: HTMLElement

  constructor(place: HTMLElement | TypePart, port: Port = {}) {
    super(port)
    const shape = place as TypePart
    if (Array.isArray(shape.type)) {
      const [className] = shape.type
      this.element = document.createElement(shape.name)
      this.element.className = className.type as string
    } else {
      this.element = place as HTMLElement
    }
    this.bindRelations()
  }

  append(child: Mother): void {
    if (!(child instanceof HtmlContainer)) return
    this.element.appendChild(child.element)
  }

  /**
   * Cuando la realidad ya existe: de las relations solo toma qué acciones sensar.
   * El lugar cuenta lo que pasó, conjugado ('released', 'changed'); contarlo con su frase es del jefe (su encargo, en la matriz del lugar).
   */
  protected bindRelations(): void {
    // un sensor por acción: repetido = aviso doble
    const sensed = new Set<string>()
    eachRelation(this.port, ({ action }) => {
      if (sensed.has(action.verb)) return
      sensed.add(action.verb)
      this.sense(action)
    })
  }

  /**
   * Hook sensor: capturar esa acción en el HTML y contarla con `emit`.
   * Un evento de la realidad es un hecho: sale conjugado en participio (state 'finished').
   * Hoy action.verb tiene que ser el nombre del evento del DOM ('click', 'change').
   */
  protected sense(_action: Action): void {}
}
