import { Port, TypePart } from 'core/types'
import { Widget } from 'core/widget'
import { html, text } from 'catalog/html/core/type-part'
import { href } from 'catalog/html/primitives/link'
import { description, ExampleContainer, title } from 'catalog/html/containers/showcase'
import { Link, linkPort } from './'

const toList: TypePart = {
  name: 'list',
  type: [
    { name: href.name, type: '/html/list' },
    { ...text, type: 'List' }
  ]
}

const examplePort: Port = {
  ...linkPort,
  input: toList
}

export const linkPage: TypePart = {
  name: 'link',
  type: [
    { ...title, type: [{ ...html, type: '<h2>Link</h2>' }] },
    { ...description, type: [{ ...html, type: '<p>Un enlace con su href y su texto.</p>' }] }
  ]
}

export class LinkExample extends Widget {
  constructor(port: Port = {}) {
    super(new ExampleContainer(port), [
      { child: Link, port: examplePort },
    ], port)
  }
}
