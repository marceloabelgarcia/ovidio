import { InnerContainer } from 'catalog/html/core/primitives/inner'
import { noun } from 'core/resource'
import { Port } from 'core/types'
import { Widget } from 'core/widget'
import { text } from 'catalog/html/core/type-part'

export const textPort = {
  input: text
} satisfies Port

export class Text extends Widget {
  constructor(port: Port = {}) {
    const part = noun(port)
    const input = part &&
    {
      name: part.name,
      type:
      [
        {
          ...text,
          type: part.type
        }
      ]
    }
    super(new InnerContainer({ ...port, input }), [], port)
  }
}
