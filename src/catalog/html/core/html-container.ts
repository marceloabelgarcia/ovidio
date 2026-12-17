import { Mother } from 'core/mother'
import { BreakdownMother } from 'core/mother/breakdown'
import { eachRelation, noun } from 'core/resource'
import { Port, Trigger, TypePart } from 'core/types'
import { classList, className } from 'catalog/html/core/type-part'

export const parts = (part?: TypePart): TypePart[] => (Array.isArray(part?.type) ? part.type : [])

const given = (slot: TypePart, choices: TypePart[]): TypePart | undefined =>
  choices.find((choice) => choice.name === slot.name)

const choose = (slot: TypePart, choices: TypePart[]): TypePart | undefined =>
  parts(slot).find((option) => option.name === given(slot, choices)?.type) ?? parts(slot)[0]

const fill = (slot: TypePart, choices: TypePart[]): TypePart[] => {
  if (slot.name === classList.name) return parts(slot).map((part) => ({ name: className.name, type: part.type }))
  const type = Array.isArray(slot.type) ? choose(slot, choices)?.type : given(slot, choices)?.type
  return type === undefined ? [] : [{ name: slot.name, type }]
}

const tag = (contract: TypePart, choices: TypePart[]): TypePart => {
  const slots = contract.name === 'element' ? [contract] : parts(contract)
  const element = slots.find((slot) => slot.name === 'element')
  const chosen = element && choose(element, choices)
  const attributes = slots
    .filter((slot) => slot !== element)
    .flatMap((slot) => fill(slot, choices))
  return { name: chosen?.name ?? '', type: [...parts(chosen), ...attributes] }
}


export class HtmlContainer extends Mother {
  public readonly node: Node

  constructor(place: TypePart, port: Port = {}) {
    super(port)
    const shape = tag(place, parts(noun(port)))
    this.node = this.create(shape.name)
    parts(shape).forEach((part) => {
      if (!Array.isArray(part.type)) this.leaf(part)
    })
    this.bindRelations()
  }

  get element(): HTMLElement {
    return this.node as HTMLElement
  }

  protected create(name: string): Node {
    return document.createElement(name)
  }

  append(child: Mother): void {
    if (!(child instanceof HtmlContainer)) return
    this.element.appendChild(child.node)
  }

  protected leaf(part: TypePart): void {
    if (part.name === className.name) this.element.classList.add(...String(part.type).split(' ').filter(Boolean))
    else this.element.setAttribute(part.name, String(part.type))
  }

  protected bindRelations(): void {
    const sensed = new Set<string>()
    eachRelation(this.port, (source) => {
      if (sensed.has(source.name)) return
      sensed.add(source.name)
      this.sense(source)
    })
  }

  protected sense(_trigger: Trigger): void {}
}







/**
 * no utilizar
 * Mother HTML: ella misma es el host (element + append).
 * Es también la frontera entre mundos: sus sensores capturan lo que pasa en el HTML
 * (teclado, mouse, pantalla…) y lo cuentan como gramática con `emit` (entra a la cadena
 * como hecho); sus `execute` lo proyectan de vuelta al HTML (sale como acción).
 */
export class HtmlBreakdown extends BreakdownMother {
  public readonly element: HTMLElement

  constructor(place: TypePart, port: Port = {}) {
    super(port)
    const shape = tag(place, parts(noun(port)))
    this.element = document.createElement(shape.name)
    this.breakdown(shape)
    this.bindRelations()
  }

  append(child: Mother): void {
    if (!(child instanceof HtmlBreakdown)) return
    this.element.appendChild(child.element)
  }

  protected branch(part: TypePart): Mother {
    return new HtmlBreakdown(part)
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