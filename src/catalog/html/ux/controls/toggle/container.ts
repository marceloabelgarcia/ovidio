import { Trigger, Output, Port } from 'core/types'
import { noun } from 'core/resource'
import { HtmlContainer } from 'catalog/html/core/html-container'

/** <input type="checkbox"> de daisyUI: capta un sí o un no. Su caja guarda un boolean. */
export class ToggleContainer extends HtmlContainer {
  readonly name: string

  constructor(port: Port = {}) {
    const el = document.createElement('input')
    el.type = 'checkbox'
    el.className = 'toggle'
    super(el, port)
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
