import { ContentContainer } from 'catalog/content/core/content-container'
import { engine } from 'catalog/content/core/engine'
import { segment } from 'catalog/content/core/types'

export class SegmentContainer extends ContentContainer {
  execute(): void {
    const [vectors] = this.values()
    if (Array.isArray(vectors)) this.done(segment, engine.segment(vectors))
  }
}
