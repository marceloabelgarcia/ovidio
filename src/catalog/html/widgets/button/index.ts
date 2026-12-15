import { ButtonContainer, released } from 'catalog/html/primitives/button'
import { Text, textPort } from 'catalog/html/widgets/inner/text'
import { Html, htmlPort } from 'catalog/html/widgets/inner/html'
import { relation } from 'catalog/html/core/type-part'
import { noun } from 'core/resource'
import { Port } from 'core/types'
import { Widget } from 'core/widget'

export const buttonPort = {
  ...textPort,
  relations: { ...relation, type: [released] }
} satisfies Port

export const htmlButtonPort = {
  ...buttonPort,
  input: htmlPort.input
} satisfies Port

export class Button extends Widget {
  constructor(port: Port = {}) {
    super(new ButtonContainer(port), [{ child: Text, port: { input: noun(port) } }], port)
  }
}

export class HtmlButton extends Widget {
  constructor(port: Port = {}) {
    super(new ButtonContainer(port), [{ child: Html, port: { input: noun(port) } }], port)
  }
}
