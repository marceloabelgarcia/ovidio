import { Port, TypePart } from 'core/types'
import { Widget } from 'core/widget'
import { ReplyContainer } from './container'

const ok: TypePart = { name: '200', type: [
  { name: 'type', type: 'application/json' },
] }

export class Reply extends Widget {
  constructor(port: Port = {}) {
    super(new ReplyContainer(ok, port), [], port)
  }
}
