import { Port } from 'core/types'
import { Widget } from 'core/widget'
import { StoryContainer } from 'catalog/example/story/container'

export class Story extends Widget {
  constructor(port: Port = {}) {
    super(new StoryContainer(port), [], port)
  }
}
