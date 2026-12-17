import { Port, TypePart } from 'core/types'
import { Widget } from 'core/widget'
import { text } from 'catalog/html/core'
import { href } from 'catalog/html/primitives'
import { description, ExampleContainer, title } from 'catalog/html/containers'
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
    { ...title, type: [{ ...text, type: 'Link' }] },
    { ...description, type: [{ ...text, type: 'Un enlace con su href y su texto.' }] }
  ]
}

export class LinkExample extends Widget {
  constructor(port: Port = {}) {
    super(new ExampleContainer(port), [
      { child: Link, port: examplePort },
    ], port)
  }
}
