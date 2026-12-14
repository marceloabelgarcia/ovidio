import { Port, TypePart } from 'core/types'
import { Widget } from 'core/widget'
import { HtmlContainer } from 'catalog/html/core/html-container'
import { example } from 'catalog/example/types'
import { changed } from 'catalog/html/core/primitives/field'
import { Log } from 'catalog/html/widgets/log'
import { Radio } from './'

const sizes: TypePart = {
  name: 'sizes',
  type: [
    { name: 'value', type: 'S' },
    { name: 'value', type: 'M' },
    { name: 'value', type: 'L' }
  ]
}

const sizesPort: Port = {
  input: sizes,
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
      { child: Radio, port: sizesPort },
      { child: Log, port: logPort },
    ], port)
  }
}
