import { InnerContainer } from 'catalog/html/core/primitives/inner'
import { noun } from 'core/resource'
import { Port } from 'core/types'
import { Widget } from 'core/widget'
import { html } from 'catalog/html/core/type-part'

export const htmlPort = {
  input: html
} satisfies Port

export class Html extends Widget {
  constructor(port: Port = {}) {
    const part = noun(port)
    const input = part &&
    {
      name: part.name,
      type:
      [
        {
          ...html,
          type: part.type
        }
      ]
    }
    super(new InnerContainer({ ...port, input }), [], port)
  }
}
