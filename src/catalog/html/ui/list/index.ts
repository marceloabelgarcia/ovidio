import { Output, Port, TypePart } from 'core/types'
import { noun } from 'core/resource'
import { Widget } from 'core/widget'
import { HtmlContainer } from 'catalog/html/core/html-container'
import { Fieldset } from 'catalog/html/ui/fieldset'

const column: TypePart = { name: 'shape', type: [
  { name: 'element', type: 'div' },
  { name: 'class', type: 'flex flex-col gap-2' },
] }

export class List extends Widget {
  constructor(port: Port = {}) {
    super(new HtmlContainer(column, port), [], port)
  }

  execute(output: Output): void {
    const part = noun(this.port)
    const values = output.resource?.value
    if (!part || !Array.isArray(part.type) || output.resource?.type !== part.name || !Array.isArray(values)) return
    const [item] = part.type
    for (const value of values) {
      const [child] = this.mother.appendChildren([{ child: Fieldset, port: { input: item } }])
      child.parent = this
      this.children.push(child)
      child.execute({ ...output, resource: { type: item.name, value } })
    }
  }
}
