import { HtmlContainer } from 'catalog/html/core/html-container'
import { element, input, string } from 'catalog/html/core/type-part'
import { Mother } from 'core/mother'
import { noun } from 'core/resource'
import { Output, Port, Trigger, TypePart } from 'core/types'

export const textType = { name: 'text', type: 'text' } as const satisfies TypePart
export const numberType = { name: 'number', type: 'number' } as const satisfies TypePart
export const passwordType = { name: 'password', type: 'password' } as const satisfies TypePart

export const fieldElement = {
  name: element.name,
  type: [input]
} as const satisfies TypePart

export const inputType = {
  name: 'type',
  type: [textType, numberType, passwordType]
} as const satisfies TypePart

export const placeholder = {
  name: 'placeholder',
  type: string
} as const satisfies TypePart

export const fieldContainer = {
  name: 'field-container',
  type: [fieldElement, inputType, placeholder]
} as const satisfies TypePart

export { change, changed, set } from 'catalog/html/core/types'

export class FieldContainer extends HtmlContainer {
  readonly name: string

  constructor(port: Port = {}) {
    super(fieldContainer, port)
    this.name = noun(port)?.name ?? ''
  }

  append(_child: Mother): void {}

  get value(): unknown {
    const el = this.element as HTMLInputElement
    if (el.type !== numberType.type) return el.value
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
