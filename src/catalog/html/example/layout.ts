import { Port, TypePart } from 'core/types'
import { classList, HtmlContainer } from 'catalog/html/core'
import { viewContainer } from 'catalog/html/primitives'
import { flexRow } from 'catalog/html/containers'

const layoutClassList = {
  name: classList.name,
  type: [
    flexRow,
    { name: 'border', type: 'bg-white fixed top-0 left-0 pt-12 h-full rounded-r-4xl w-132 ' }
  ]
} satisfies TypePart

export const layoutContainer = {
  name: 'layout-container',
  type: [...viewContainer.type, layoutClassList]
} satisfies TypePart

export class LayoutContainer extends HtmlContainer {
  constructor(port: Port = {}) {
    super(layoutContainer, port)
  }
}
