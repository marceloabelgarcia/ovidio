import { ButtonContainer } from 'catalog/html/primitives/button'
import { Text } from 'catalog/html/widgets/text'
import { Html } from 'catalog/html/widgets/html'
import { noun } from 'core/resource'
import { Port, Trigger, Action } from 'core/types'
import { Widget } from 'core/widget'
import { string } from 'catalog/html/core/type-part'

// se puede definir mejor los contratos del botón?
// el botón podría ofrecer el released?
// el button container podría ofrecer su contrato mejor?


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


export const buttonPort = {
  input: { name: 'user', type: string }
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
