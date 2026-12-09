import { Trigger, Output, Port, TypePart } from 'core/types'
import { noun } from 'core/resource'
import { HtmlContainer } from 'catalog/html/core/html-container'

const range: TypePart = { name: 'input', type: [
  { name: 'type', type: 'range' },
  { name: 'class', type: 'range range-sm w-48' },
] }

/**
 * <input type="range"> de daisyUI: capta un número en un rango. Su caja guarda un number.
 * El TypePart no dice el rango: queda el del navegador (0 a 100).
 */
export class SliderContainer extends HtmlContainer {
  readonly name: string

  constructor(port: Port = {}) {
    super({ name: 'element', type: [range] }, port)
    this.name = noun(port)?.name ?? ''
  }

  protected sense(trigger: Trigger): void {
    const el = this.element as HTMLInputElement
    el.addEventListener(trigger.name, () => {
      const widget = this.widget
      if (!widget) return
      widget.set(this.name, Number(el.value))
      this.emit(trigger, widget.ref(this.name))
    })
  }

  execute(output: Output): void {
    const ref = output.resource
    if (ref?.type !== this.name) return
    const el = this.element as HTMLInputElement
    el.value = ref.value == null ? '' : String(ref.value)
    this.widget?.set(this.name, Number(el.value))
  }
}
