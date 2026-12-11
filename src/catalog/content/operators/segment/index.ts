import { Port } from 'core/types'
import { Widget } from 'core/widget'
import { SegmentContainer } from 'catalog/content/core/primitives/segment'

export class Segment extends Widget {
  constructor(port: Port = {}) {
    super(new SegmentContainer(port), [], port)
  }
}
