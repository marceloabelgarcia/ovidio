import { ContentContainer } from 'catalog/content/core/content-container'
import { engine } from 'catalog/content/core/engine'
import { vectorize } from 'catalog/content/core/types'

export class VectorizeContainer extends ContentContainer {
  execute(): void {
    const [sentences] = this.values()
    if (Array.isArray(sentences)) this.done(vectorize, engine.vectorize(sentences))
  }
}
