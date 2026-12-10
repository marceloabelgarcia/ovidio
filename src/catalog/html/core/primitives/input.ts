import { Port, Trigger, Output, TypePart } from 'core/types'
import { noun } from 'core/resource'
import { HtmlContainer } from 'catalog/html/core/html-container'

export class InputContainer extends HtmlContainer {
  readonly name: string

  constructor(port: Port = {}) {
    const part = noun(port)
    const input: TypePart = { name: 'input', type: [
      { name: 'class', type: 'input' },
      ...(typeof part?.type === 'string' ? [{ name: 'type', type: part.type }] : []),
    ] }
    super({ name: 'element', type: [input] }, port)
    this.name = part?.name ?? ''
  }

  get value(): unknown {
    const el = this.element as HTMLInputElement
    if (el.type !== 'number') return el.value
    return el.value === '' ? undefined : el.valueAsNumber
  }

  /** Escucha la acción del DOM y la cuenta conjugada: el valor cambió → 'changed'. El jefe la traduce. */
  protected sense(trigger: Trigger): void {
    const el = this.element as HTMLInputElement
    el.addEventListener(trigger.name, () => {
      const widget = this.widget
      if (!widget) return
      widget.set(this.name, this.value) // muta la caja: la fuente única
      // siempre la misma caja, nunca un objeto nuevo
      this.emit(trigger, widget.ref(this.name))
    })
  }

  /**
   * Un hermano emitió el trigger que espero. Este input también es primitiva
   * (tiene su propia caja), así que copia el valor: al DOM y a su caja.
   */
  execute(output: Output): void {
    const ref = output.resource
    if (ref?.type !== this.name) return
    const el = this.element as HTMLInputElement
    el.value = ref.value == null ? '' : String(ref.value)
    this.widget?.set(this.name, this.value)
  }
}

export class InputContainer2 extends HtmlContainer {
  readonly name: string

  constructor(contract: TypePart, port: Port = {}) {
    super(contract, port)
    this.name = noun(port)?.name ?? ''
  }

  get value(): unknown {
    const el = this.element as HTMLInputElement
    if (el.type !== 'number') return el.value
    return el.value === '' ? undefined : el.valueAsNumber
  }

  protected sense(trigger: Trigger): void {
    const el = this.element as HTMLInputElement
    el.addEventListener(trigger.name, () => {
      const widget = this.widget
      if (!widget) return
      widget.set(this.name, this.value)
      this.emit(trigger, widget.ref(this.name))
    })
  }

  execute(output: Output): void {
    const ref = output.resource
    if (ref?.type !== this.name) return
    const el = this.element as HTMLInputElement
    el.value = ref.value == null ? '' : String(ref.value)
    this.widget?.set(this.name, this.value)
  }
}
