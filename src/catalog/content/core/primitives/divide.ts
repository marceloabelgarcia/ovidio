import { ContentContainer } from 'catalog/content/core/content-container'
import { engine } from 'catalog/content/core/engine'
import { divide } from 'catalog/content/core/types'

export class DivideContainer extends ContentContainer {
  execute(): void {
    const [text] = this.values()
    if (typeof text === 'string') this.done(divide, engine.divide(text))
  }
}
