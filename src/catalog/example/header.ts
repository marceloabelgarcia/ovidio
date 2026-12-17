import { Port, TypePart } from 'core/types'
import { Widget } from 'core/widget'
import { HtmlContainer } from 'catalog/html/core/html-container'
import { classList, className, text } from 'catalog/html/core/type-part'
import { href } from 'catalog/html/primitives/link'
import { viewContainer } from 'catalog/html/primitives/view'
import { flexRow } from 'catalog/html/containers/box'
import { Inner, innerPort } from 'catalog/html/widgets/inner'
import { Link, linkPort } from 'catalog/html/widgets/link'

const headerClassList = {
  name: classList.name,
  type: [
    flexRow,
    { name: 'class-header', type: 'bg-opacity-0 text-black relative flex justify-end h-12' }
  ]
} satisfies TypePart

export const headerContainer = {
  name: 'header-container',
  type: [...viewContainer.type, headerClassList]
} satisfies TypePart

export class HeaderContainer extends HtmlContainer {
  constructor(port: Port = {}) {
    super(headerContainer, port)
  }
}

const brand: TypePart = {
  name: 'brand',
  type: [{ name: className.name, type: 'font-bold' }, { ...text, type: 'ovidio' }]
}

const htmlDoor: TypePart = {
  name: 'html',
  type: [{ ...href, type: '/html' }, { ...text, type: 'Html' }]
}

export class Header extends Widget {
  constructor(port: Port = {}) {
    super(new HeaderContainer(port), [
      { child: Inner, port: { ...innerPort, input: brand } },
      { child: Link, port: { ...linkPort, input: htmlDoor } },
    ], port)
  }
}
