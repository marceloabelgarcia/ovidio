import { Port, TypePart } from 'core/types'
import { Widget } from 'core/widget'
import { HtmlContainer } from 'catalog/html/core/html-container'
import { example } from 'catalog/example/types'
import { changed } from 'catalog/html/core/primitives/options'
import { Log } from 'catalog/html/widgets/log'
import { Radio } from './'

const s: TypePart = { name: 's', type: 'S' }
const m: TypePart = { name: 'm', type: 'M' }
const l: TypePart = { name: 'l', type: 'L' }

const size: TypePart = {
  name: 'size',
  type: [s, m, l]
}

const sizePort: Port = {
  input: size,
  relations: { name: 'relation', type: [changed] }
}

const showWhenChanged: TypePart = {
  name: 'show',
  type: [{ name: changed.name, type: changed.name }]
}

const logPort: Port = {
  trigger: { name: 'trigger', type: [showWhenChanged] }
}

export class RadioExample extends Widget {
  constructor(port: Port = {}) {
    super(new HtmlContainer({ name: 'element', type: [example] }, port), [
      { child: Radio, port: sizePort },
      { child: Log, port: logPort },
    ], port)
  }
}
