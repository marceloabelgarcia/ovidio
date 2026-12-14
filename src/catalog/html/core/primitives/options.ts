import { HtmlContainer } from 'catalog/html/core/html-container'
import { element, fieldset } from 'catalog/html/core/type-part'
import { noun } from 'core/resource'
import { Output, Port, Trigger, TypePart } from 'core/types'

export const optionsElement = {
  name: element.name,
  type: [fieldset]
} satisfies TypePart

export const optionsContainer = {
  name: 'options-container',
  type: [optionsElement]
} satisfies TypePart

export { change, changed, set } from 'catalog/html/core/types'

export class OptionsContainer extends HtmlContainer {
  readonly name: string

  constructor(place: TypePart, port: Port = {}) {
    super(place, port)
    this.name = noun(port)?.name ?? ''
  }

  private get options(): HTMLInputElement[] {
    return Array.from((this.element as HTMLFieldSetElement).elements) as HTMLInputElement[]
  }

  get value(): unknown {
    return this.options.find((option) => option.checked)?.value
  }

  protected sense(trigger: Trigger): void {
    this.element.addEventListener(trigger.name, () => {
      const widget = this.widget
      if (!widget) return
      widget.set(this.name, this.value)
      this.emit(trigger, widget.ref(this.name))
    })
  }

  execute(output: Output): void {
    const ref = output.resource
    if (ref?.type !== this.name) return
    const value = ref.value == null ? undefined : String(ref.value)
    this.options.forEach((option) => {
      option.checked = option.value === value
    })
    this.widget?.set(this.name, this.value)
  }
}
