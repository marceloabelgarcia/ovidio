import { Children } from 'core/mother'
import { Port, TypePart } from 'core/types'
import { Widget } from 'core/widget'
import { HtmlContainer } from 'catalog/html/core/html-container'
import { classList } from 'catalog/html/core/type-part'
import { viewContainer } from 'catalog/html/primitives/view'
import { flexCol } from 'catalog/html/containers/box'
import { Header } from './header'

const mainLayoutClassList = {
  name: classList.name,
  type: [
    flexCol,
    { name: 'border', type: 'p-3 fixed w-full bg-base-300 h-screen' }
  ]
} satisfies TypePart

export const mainLayoutContainer = {
  name: 'main-layout-container',
  type: [...viewContainer.type, mainLayoutClassList]
} satisfies TypePart

export class MainLayoutContainer extends HtmlContainer {
  constructor(port: Port = {}) {
    super(mainLayoutContainer, port)
  }

  appendChildren(children: Children): Widget[] {
    return super.appendChildren([
      { child: Header },
      ...children,
    ])
  }
}
