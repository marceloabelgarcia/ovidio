import { relation, string, trigger } from 'core/type-part'
import { Port } from 'core/types'
import { Widget } from 'core/widget'
import { greet, GreetContainer, greeted } from 'catalog/market/primitives'

export const greetPort = {
  input: { name: string, type: string },
  trigger: { ...trigger, type: [greet] },
  relations: { ...relation, type: [greeted] }
} satisfies Port

export class Greet extends Widget {
  constructor(port: Port = {}) {
    super(new GreetContainer(port), [], port)
  }
}
