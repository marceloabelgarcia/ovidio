import { Trigger, Output, Port, TypePart } from 'core/types'
import { noun } from 'core/resource'
import { HtmlBreakdown } from 'catalog/html/core/html-container'

const checkbox: TypePart = { name: 'input', type: [
  { name: 'type', type: 'checkbox' },
  { name: 'class', type: 'toggle' },
] }

/** <input type="checkbox"> de daisyUI: capta un sí o un no. Su caja guarda un boolean. */
export class ToggleContainer extends HtmlBreakdown {
  readonly name: string

  constructor(port: Port = {}) {
    super({ name: 'element', type: [checkbox] }, port)
    this.name = noun(port)?.name ?? ''
  }

  protected sense(trigger: Trigger): void {
    const el = this.element as HTMLInputElement
    el.addEventListener(trigger.name, () => {
      const widget = this.widget
      if (!widget) return
      widget.set(this.name, el.checked)
      this.emit(trigger, widget.ref(this.name))
    })
  }

  execute(output: Output): void {
    const ref = output.resource
    if (ref?.type !== this.name) return
    const el = this.element as HTMLInputElement
    el.checked = ref.value === true || ref.value === 'true'
    this.widget?.set(this.name, el.checked)
  }
}
