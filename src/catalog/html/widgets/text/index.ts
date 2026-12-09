import { ViewContainer, viewPort } from 'catalog/html/core/primitives/view'
import { noun } from 'core/resource'
import { Port } from 'core/types'
import { Widget } from 'core/widget'
import { span, text } from 'catalog/html/core/type-part'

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
          ...viewPort,
          type: span.name
        },
        {
          ...text,
          type: part.type
        }
      ] 
    }
    super(new ViewContainer({ ...port, input }), [], port)
  }
}
