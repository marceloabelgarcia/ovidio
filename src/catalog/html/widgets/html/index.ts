import { ViewContainer, viewPort } from 'catalog/html/core/primitives/view'
import { noun } from 'core/resource'
import { Port } from 'core/types'
import { Widget } from 'core/widget'
import { html, span } from 'catalog/html/core/type-part'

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
          ...viewPort,
          type: span.name
        },
        {
          ...html,
          type: part.type
        }
      ]
    }
    super(new ViewContainer({ ...port, input }), [], port)
  }
}
