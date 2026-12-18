import { Port, TypePart } from 'core/types'
import { greetPort } from './'

const world: TypePart = {
  name: 'greeting',
  type: 'hola mundo'
}

export const greetExamplePort = {
  ...greetPort,
  input: world
} satisfies Port
