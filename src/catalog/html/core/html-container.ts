import { Mother } from 'core/mother'
import { BreakdownMother } from 'core/mother/breakdown'
import { eachRelation, noun } from 'core/resource'
import { Port, Trigger, TypePart } from 'core/types'
import { classList, className, html, text } from 'catalog/html/core/type-part'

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
  public readonly element: HTMLElement

  constructor(place: TypePart, port: Port = {}) {
    super(port)
    const shape = tag(place, parts(noun(port)))
    this.element = document.createElement(shape.name)
    parts(shape).forEach((part) => {
      if (!Array.isArray(part.type)) this.leaf(part)
    })
    this.bindRelations()
  }

  append(child: Mother): void {
    if (!(child instanceof HtmlContainer)) return
    this.element.appendChild(child.element)
  }

  protected leaf(part: TypePart): void {
    if (part.name === className.name) this.element.classList.add(...String(part.type).split(' ').filter(Boolean))
    else if (part.name === text.name) this.element.append(String(part.type))
    else if (part.name === html.name) this.element.insertAdjacentHTML('beforeend', String(part.type))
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


