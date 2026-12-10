import { Port, TypePart } from 'core/types'
import { noun } from 'core/resource'
import { Widget } from 'core/widget'
import { HtmlContainer } from 'catalog/html/core/html-container'
import { TrailContainer } from 'catalog/html/core/primitives-legacy/trail'
import { Link } from 'catalog/html/widgets-legacy/link'

const breadcrumbs: TypePart = { name: 'div', type: [
  { name: 'class', type: 'breadcrumbs text-sm' },
] }
const crumb: TypePart = { name: 'li', type: [
  { name: 'class', type: '' },
] }

const places = (part?: TypePart): TypePart[] =>
  part && Array.isArray(part.type) ? [part, ...part.type.flatMap(places)] : []

const named = (part?: TypePart): TypePart | undefined =>
  part && { name: part.name, type: Array.isArray(part.type) ? part.type.filter((p) => p.type === 'label') : part.type }

class Crumb extends Widget {
  constructor(port: Port = {}) {
    super(new HtmlContainer({ name: 'element', type: [crumb] }, port), [{ child: Link, port: { input: named(noun(port)) } }], port)
  }
}

class Trail extends Widget {
  constructor(port: Port = {}) {
    super(new TrailContainer(port), places(noun(port)).map((p) => ({ child: Crumb, port: { input: p } })), port)
  }
}

export class Breadcrumb extends Widget {
  constructor(port: Port = {}) {
    super(new HtmlContainer({ name: 'element', type: [breadcrumbs] }, port), [{ child: Trail, port: { input: noun(port) } }], port)
  }
}
