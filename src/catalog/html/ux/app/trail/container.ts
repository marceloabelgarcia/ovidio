import { HtmlContainer } from 'catalog/html/core/html-container'
import type { Children } from 'core/mother'
import type { Widget } from 'core/widget'
import { Port } from 'core/types'
import { noun } from 'core/resource'

export class TrailContainer extends HtmlContainer {
  private readonly path = location.pathname.replace(/\/$/, '') || '/'

  constructor(port: Port = {}) {
    super(document.createElement('ul'), port)
  }

  appendChildren(children: Children): Widget[] {
    const fits = (name?: string) => !!name && (name === '/' || name === this.path || this.path.startsWith(`${name}/`))
    return super.appendChildren(children.filter(({ port }) => fits(noun(port)?.name)))
  }
}
