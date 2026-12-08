import { Mother } from 'core/mother'
import { BreakdownMother } from 'core/mother/breakdown'
import { eachRelation, noun } from 'core/resource'
import { Port, Trigger, TypePart } from 'core/types'

const parts = (part?: TypePart): TypePart[] => (Array.isArray(part?.type) ? part.type : [])

const slots = (contract: TypePart): TypePart[] => {
  if (contract.name === 'element') return [contract]
  if (contract.name === 'port') return parts(contract)
  return parts(contract).flatMap(slots)
}

const choose = (slot: TypePart, choices: TypePart[]): TypePart | undefined => {
  const choice = choices.find((c) => c.name === slot.name)
  return parts(slot).find((option) => option.name === choice?.type) ?? parts(slot)[0]
}

const tag = (contract: TypePart, choices: TypePart[]): TypePart => {
  const all = slots(contract)
  const element = all.find((slot) => slot.name === 'element')
  const chosen = element && choose(element, choices)
  const attributes = all
    .filter((slot) => slot !== element)
    .map((slot) => ({ name: slot.name, type: choose(slot, choices)?.type ?? '' }))
  return { name: chosen?.name ?? '', type: [...parts(chosen), ...attributes] }
}

/**
 * Mother HTML: ella misma es el host (element + append).
 * Es también la frontera entre mundos: sus sensores capturan lo que pasa en el HTML
 * (teclado, mouse, pantalla…) y lo cuentan como gramática con `emit` (entra a la cadena
 * como hecho); sus `execute` lo proyectan de vuelta al HTML (sale como acción).
 */
export class HtmlContainer extends BreakdownMother {
  public readonly element: HTMLElement

  constructor(place: TypePart, port: Port = {}) {
    super(port)
    const shape = tag(place, parts(noun(port)))
    this.element = document.createElement(shape.name)
    this.breakdown(shape)
    this.bindRelations()
  }

  append(child: Mother): void {
    if (!(child instanceof HtmlContainer)) return
    this.element.appendChild(child.element)
  }

  protected branch(part: TypePart): Mother {
    return new HtmlContainer(part)
  }

  protected leaf(part: TypePart): void {
    const value = String(part.type)
    if (part.name === 'text') this.element.append(value)
    else if (part.name === 'html') this.element.insertAdjacentHTML('beforeend', value)
    else this.element.setAttribute(part.name, value)
  }

  /**
   * Cuando la realidad ya existe: de las relations solo toma qué acciones sensar.
   * El lugar cuenta lo que pasó, conjugado ('released', 'changed'); contarlo con su frase es del jefe (su encargo, en la matriz del lugar).
   */
  protected bindRelations(): void {
    // un sensor por acción: repetido = aviso doble
    const sensed = new Set<string>()
    eachRelation(this.port, (source) => {
      if (sensed.has(source.name)) return
      sensed.add(source.name)
      this.sense(source)
    })
  }

  /**
   * Hook sensor: capturar esa acción en el HTML y contarla con `emit`.
   * Un evento de la realidad es un hecho: sale conjugado en participio (state 'finished').
   * Hoy action.verb tiene que ser el nombre del evento del DOM ('click', 'change').
   */
  protected sense(_trigger: Trigger): void {}
}
