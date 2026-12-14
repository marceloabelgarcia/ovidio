import { HtmlContainer } from 'catalog/html/core/html-container'
import { fieldContainer, inputClass, inputName, inputValue, radioType } from 'catalog/html/core/primitives/field'
import { InnerContainer } from 'catalog/html/core/primitives/inner'
import { LabelContainer } from 'catalog/html/core/primitives/label'
import { element, fieldset, text } from 'catalog/html/core/type-part'
import { Mother } from 'core/mother'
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

export const radioInputType = {
  name: 'type',
  type: [radioType]
} as const satisfies TypePart

export const radioInput = {
  name: 'radio-input',
  type: [...fieldContainer.type, radioInputType]
} satisfies TypePart

export { change, changed, set } from 'catalog/html/core/types'

export class OptionsContainer extends HtmlContainer {
  readonly name: string
  private readonly options: HTMLInputElement[]

  constructor(place: TypePart, port: Port = {}) {
    super(place, port)
    const field = noun(port)
    this.name = field?.name ?? ''
    const options = Array.isArray(field?.type) ? field.type : []
    this.options = options.map((option) => {
      const place = new LabelContainer()
      const choice = new HtmlContainer(radioInput, {
        input: {
          name: this.name,
          type: [
            { name: inputClass.name, type: radioType.name },
            { name: inputName.name, type: this.name },
            { name: inputValue.name, type: option.name }
          ]
        }
      })
      place.append(choice)
      place.append(new InnerContainer({ input: { name: text.name, type: [{ ...text, type: option.type }] } }))
      this.element.appendChild(place.element)
      return choice.element as HTMLInputElement
    })
  }

  append(_child: Mother): void {}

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
