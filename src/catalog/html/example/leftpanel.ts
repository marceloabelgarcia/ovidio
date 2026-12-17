import { Port, TypePart } from 'core/types'
import { Widget } from 'core/widget'
import { HtmlContainer } from 'catalog/html/core/html-container'
import { classList, text } from 'catalog/html/core/type-part'
import { href } from 'catalog/html/primitives/link'
import { viewContainer } from 'catalog/html/primitives/view'
import { flexCol } from 'catalog/html/containers/box'
import { Link, linkPort } from 'catalog/html/widgets/link'

const leftPanelClassList = {
  name: classList.name,
  type: [
    flexCol,
    { name: 'border', type: 'w-24 text-sm' }
  ]
} satisfies TypePart

export const leftPanelContainer = {
  name: 'left-panel-container',
  type: [...viewContainer.type, leftPanelClassList]
} satisfies TypePart

export class LeftPanelContainer extends HtmlContainer {
  constructor(port: Port = {}) {
    super(leftPanelContainer, port)
  }
}

const innerDoor: TypePart = {
  name: 'inner',
  type: [{ ...href, type: '/html/inner' }, { ...text, type: 'Inner' }]
}

const buttonDoor: TypePart = {
  name: 'button',
  type: [{ ...href, type: '/html/button' }, { ...text, type: 'Button' }]
}

const linkDoor: TypePart = {
  name: 'link',
  type: [{ ...href, type: '/html/link' }, { ...text, type: 'Link' }]
}

const inputDoor: TypePart = {
  name: 'input',
  type: [{ ...href, type: '/html/input' }, { ...text, type: 'Input' }]
}

const fieldsetDoor: TypePart = {
  name: 'fieldset',
  type: [{ ...href, type: '/html/fieldset' }, { ...text, type: 'Fieldset' }]
}

const breakdownDoor: TypePart = {
  name: 'breakdown',
  type: [{ ...href, type: '/html/breakdown' }, { ...text, type: 'Breakdown' }]
}

const listDoor: TypePart = {
  name: 'list',
  type: [{ ...href, type: '/html/list' }, { ...text, type: 'List' }]
}

const imageDoor: TypePart = {
  name: 'image',
  type: [{ ...href, type: '/html/image' }, { ...text, type: 'Image' }]
}

export class LeftPanel extends Widget {
  constructor(port: Port = {}) {
    super(new LeftPanelContainer(port), [
      { child: Link, port: { ...linkPort, input: innerDoor } },
      { child: Link, port: { ...linkPort, input: buttonDoor } },
      { child: Link, port: { ...linkPort, input: linkDoor } },
      { child: Link, port: { ...linkPort, input: inputDoor } },
      { child: Link, port: { ...linkPort, input: fieldsetDoor } },
      { child: Link, port: { ...linkPort, input: breakdownDoor } },
      { child: Link, port: { ...linkPort, input: listDoor } },
      { child: Link, port: { ...linkPort, input: imageDoor } },
    ], port)
  }
}
