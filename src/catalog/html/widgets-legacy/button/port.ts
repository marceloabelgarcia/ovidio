import { Port } from 'core/types'
import { released } from './types'
import { press } from './type'

const identity = { name: released.type, type: [released] }

export const pressPort: Port = { input: press, relations: { name: 'relation', type: [identity] } }
