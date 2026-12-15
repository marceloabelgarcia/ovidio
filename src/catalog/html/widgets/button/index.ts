import { ButtonContainer, released } from 'catalog/html/primitives/button'
import { Text } from 'catalog/html/widgets/text'
import { Html } from 'catalog/html/widgets/html'
import { html, relation, text } from 'catalog/html/core/type-part'
import { noun } from 'core/resource'
import { Port } from 'core/types'
import { Widget } from 'core/widget'

export const buttonPort = {
  input: text,
  relations: { ...relation, type: [released] }
} satisfies Port

export const htmlButtonPort = {
  ...buttonPort,
  input: html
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
