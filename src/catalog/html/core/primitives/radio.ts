import { HtmlContainer } from 'catalog/html/core/html-container'
import { InnerContainer } from 'catalog/html/core/primitives/inner'
import { className, element, fieldset, input, text } from 'catalog/html/core/type-part'
import { Mother } from 'core/mother'
import { noun } from 'core/resource'
import { Output, Port, Trigger, TypePart } from 'core/types'

export const radioElement = {
  name: element.name,
  type: [fieldset]
} as const satisfies TypePart

export const radioContainer = {
  name: 'radio-container',
  type: [radioElement]
} as const satisfies TypePart

export const label = {
  name: 'label',
  type: [{ name: className.name, type: 'label' }]
} as const satisfies TypePart

export const labelElement = {
  name: element.name,
  type: [label]
} as const satisfies TypePart

export { change, changed, set } from 'catalog/html/core/types'

const radio = (name: string, value: string): TypePart => ({
  name: input.name,
  type: [
    { name: 'type', type: 'radio' },
    { name: className.name, type: 'radio' },
    { name: 'name', type: name },
    { name: 'value', type: value },
  ]
})

const said = (option: TypePart): Port => ({
  input: {
    name: text.name,
    type: [{ ...text, type: String(option.type) }]
  }
})

export class RadioContainer extends HtmlContainer {
  readonly name: string
  private readonly options: HTMLInputElement[]

  constructor(port: Port = {}) {
    super(radioContainer, port)
    const part = noun(port)
    this.name = part?.name ?? ''
    this.options = (Array.isArray(part?.type) ? part.type : []).map((option) => this.option(option))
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

  private option(option: TypePart): HTMLInputElement {
    const place = new HtmlContainer(labelElement)
    const choice = new HtmlContainer({ name: element.name, type: [radio(this.name, option.name)] })
    place.append(choice)
    place.append(new InnerContainer(said(option)))
    this.element.appendChild(place.element)
    return choice.element as HTMLInputElement
  }
}
