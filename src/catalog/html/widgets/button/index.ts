import { ButtonContainer } from 'catalog/html/core/primitives/button'
import { Text } from 'catalog/html/widgets/text'
import { Html } from 'catalog/html/widgets/html'
import { noun } from 'core/resource'
import { Port, Trigger, TypePart, Action } from 'core/types'
import { Widget } from 'core/widget'
import { text, html } from 'catalog/html/core/type-part'

export const click: Action = {
  verb: 'click',
  actor: 'user',
  progress: 'press',
  finished: 'released',
}

export const released: Trigger = {
  name: click.verb,
  type: click.finished
}

export const clicked: TypePart = {
  name: click.finished,
  type: [released]
}

export const relations: TypePart = 
  { 
    name: 'relation', 
    type: [clicked] 
  }

export const buttonPort = {
  input: text,
  relations
} satisfies Port

export const htmlButtonPort = {
  input: html,
  relations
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
