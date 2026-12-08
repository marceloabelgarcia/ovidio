import { Port } from 'core/types'
import { released } from './types'
import { press } from './type'

export const pressPort: Port = { input: press, relations: [{ trigger: released, triggers: [released] }] }
