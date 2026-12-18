import { Port, TypePart } from 'core/types'
import { Widget } from 'core/widget'
import { classList, HtmlContainer, text } from 'catalog/html/core'
import { viewContainer } from 'catalog/html/primitives'
import { flexCol } from 'catalog/html/containers'
import { href, Link, linkPort } from 'catalog/html/widgets'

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

const phraseDoor: TypePart = {
  name: 'phrase',
  type: [{ ...href, type: '/html/phrase' }, { ...text, type: 'Phrase' }]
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

const cardDoor: TypePart = {
  name: 'card',
  type: [{ ...href, type: '/html/card' }, { ...text, type: 'Card' }]
}

export class LeftPanel extends Widget {
  constructor(port: Port = {}) {
    super(new LeftPanelContainer(port), [
      { child: Link, port: { ...linkPort, input: phraseDoor } },
      { child: Link, port: { ...linkPort, input: buttonDoor } },
      { child: Link, port: { ...linkPort, input: linkDoor } },
      { child: Link, port: { ...linkPort, input: inputDoor } },
      { child: Link, port: { ...linkPort, input: fieldsetDoor } },
      { child: Link, port: { ...linkPort, input: breakdownDoor } },
      { child: Link, port: { ...linkPort, input: listDoor } },
      { child: Link, port: { ...linkPort, input: imageDoor } },
      { child: Link, port: { ...linkPort, input: cardDoor } },
    ], port)
  }
}
