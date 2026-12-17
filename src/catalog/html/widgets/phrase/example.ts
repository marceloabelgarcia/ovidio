import { Port, TypePart } from 'core/types'
import { Widget } from 'core/widget'
import { html, p, text } from 'catalog/html/core'
import { phraseElement } from 'catalog/html/primitives'
import { description, ExampleContainer, title } from 'catalog/html/containers'
import { Phrase, phrasePort } from './'

const plain: TypePart = {
  name: 'plain',
  type: [{ ...text, type: 'Una frase con texto.' }]
}

const paragraph: TypePart = {
  name: phraseElement.name,
  type: p.name
}

const marked: TypePart = {
  name: 'marked',
  type: [paragraph, { ...html, type: 'Una frase con <strong>html</strong> adentro.' }]
}

export const phrasePage: TypePart = {
  name: 'phrase',
  type: [
    { ...title, type: [{ ...text, type: 'Phrase' }] },
    { ...description, type: [{ ...text, type: 'Una frase con texto y otra con html.' }] }
  ]
}

export class PhraseExample extends Widget {
  constructor(port: Port = {}) {
    super(new ExampleContainer(port), [
      { child: Phrase, port: { ...phrasePort, input: plain } },
      { child: Phrase, port: { ...phrasePort, input: marked } },
    ], port)
  }
}
