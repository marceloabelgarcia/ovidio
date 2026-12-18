import { Port, TypePart } from 'core/types'
import { Widget } from 'core/widget'
import { classList, className, HtmlContainer, text } from 'catalog/html/core'
import { viewContainer } from 'catalog/html/primitives'
import { flexRow } from 'catalog/html/containers'
import { href, Link, linkPort, Phrase, phrasePort } from 'catalog/html/widgets'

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

const marketDoor: TypePart = {
  name: 'market',
  type: [{ ...href, type: '/market' }, { ...text, type: 'Market' }]
}

export class Header extends Widget {
  constructor(port: Port = {}) {
    super(new HeaderContainer(port), [
      { child: Phrase, port: { ...phrasePort, input: brand } },
      { child: Link, port: { ...linkPort, input: htmlDoor } },
      { child: Link, port: { ...linkPort, input: marketDoor } },
    ], port)
  }
}
