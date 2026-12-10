import { HtmlContainer } from 'catalog/html/core/html-container'
import { InnerContainer } from 'catalog/html/core/primitives/inner'
import { className, element, fieldset, form, input, text } from 'catalog/html/core/type-part'
import { Mother } from 'core/mother'
import { noun } from 'core/resource'
import { Output, Port, Trigger, TypePart } from 'core/types'

export const radioElement = {
  name: element.name,
  type: [form]
} satisfies TypePart

export const radioContainer = {
  name: 'radio-container',
  type: [radioElement]
} satisfies TypePart

export const groupElement = {
  name: element.name,
  type: [fieldset]
} satisfies TypePart

export const label = {
  name: 'label',
  type: [{ name: className.name, type: 'label' }]
} satisfies TypePart

export const labelElement = {
  name: element.name,
  type: [label]
} satisfies TypePart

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

  constructor(port: Port = {}) {
    super(radioContainer, port)
    const part = noun(port)
    this.name = part?.name ?? ''
    const group = new HtmlContainer(groupElement)
    const options = Array.isArray(part?.type) ? part.type : []
    options.forEach((option) => group.append(this.option(option)))
    this.element.appendChild(group.element)
  }

  append(_child: Mother): void {}

  get value(): unknown {
    return this.radios?.value || undefined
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
    const radios = this.radios
    if (ref?.type !== this.name || !radios) return
    radios.value = ref.value == null ? '' : String(ref.value)
    this.widget?.set(this.name, this.value)
  }

  private get radios(): RadioNodeList | undefined {
    const found = (this.element as HTMLFormElement).elements.namedItem(this.name)
    return found instanceof RadioNodeList ? found : undefined
  }

  private option(option: TypePart): HtmlContainer {
    const place = new HtmlContainer(labelElement)
    place.append(new HtmlContainer({ name: element.name, type: [radio(this.name, option.name)] }))
    place.append(new InnerContainer(said(option)))
    return place
  }
}
