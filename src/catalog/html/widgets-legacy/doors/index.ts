import { Port, TypePart } from 'core/types'
import { noun } from 'core/resource'
import { Widget } from 'core/widget'
import { HtmlContainer } from 'catalog/html/core/html-container'
import { LinkContainer } from 'catalog/html/core/primitives-legacy/link'
import { Label } from 'catalog/html/widgets-legacy/label'

const doors: TypePart = { name: 'div', type: [
  { name: 'class', type: 'flex flex-col gap-3 w-full max-w-xl p-3 *:flex *:items-center *:gap-4 *:p-4 *:rounded-box *:bg-base-100 *:shadow-sm *:hover:shadow-md [&>a>span]:text-4xl [&>a>span]:w-12 [&>a>span]:text-center' },
] }
const text: TypePart = { name: 'div', type: [
  { name: 'class', type: 'flex flex-col *:first:font-semibold *:not-first:text-sm *:not-first:opacity-70' },
] }

const parts = (part: TypePart | undefined, kinds: string[]): TypePart[] =>
  part && Array.isArray(part.type) ? part.type.filter((p) => typeof p.type === 'string' && kinds.includes(p.type)) : []

class Text extends Widget {
  constructor(port: Port = {}) {
    super(new HtmlContainer({ name: 'element', type: [text] }, port), parts(noun(port), ['label', 'description']).map((p) => ({ child: Label, port: { input: p } })), port)
  }
}

class Door extends Widget {
  constructor(port: Port = {}) {
    super(new LinkContainer(port), [
      ...parts(noun(port), ['icon']).map((p) => ({ child: Label, port: { input: p } })),
      { child: Text, port: { input: noun(port) } },
    ], port)
  }
}

export class Doors extends Widget {
  constructor(port: Port = {}) {
    const part = noun(port)
    const places = part && Array.isArray(part.type) ? part.type.filter((p) => Array.isArray(p.type)) : []
    super(new HtmlContainer({ name: 'element', type: [doors] }, port), places.map((p) => ({ child: Door, port: { input: p } })), port)
  }
}
