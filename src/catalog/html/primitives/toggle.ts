import { HtmlContainer } from 'catalog/html/core/html-container'
import { className, element, input } from 'catalog/html/core/type-part'
import { Mother } from 'core/mother'
import { noun } from 'core/resource'
import { Output, Port, Trigger, TypePart } from 'core/types'

export const checkbox = { name: 'checkbox', type: 'checkbox' } as const satisfies TypePart
export const toggle = { name: 'toggle', type: 'toggle' } as const satisfies TypePart

export const checkboxInput = {
  name: input.name,
  type: [{ name: 'type', type: 'checkbox' }]
} as const satisfies TypePart

export const toggleElement = {
  name: element.name,
  type: [checkboxInput]
} as const satisfies TypePart

export const toggleClass = {
  name: className.name,
  type: [checkbox, toggle]
} as const satisfies TypePart

export const toggleContainer = {
  name: 'toggle-container',
  type: [toggleElement, toggleClass]
} as const satisfies TypePart

export { change, changed, set } from 'catalog/html/core/types'

export class ToggleContainer extends HtmlContainer {
  readonly name: string

  constructor(port: Port = {}) {
    super(toggleContainer, port)
    this.name = noun(port)?.name ?? ''
  }

  append(_child: Mother): void {}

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
