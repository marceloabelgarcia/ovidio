import { Port, Trigger, TypePart } from 'core/types'
import { Widget } from 'core/widget'
import { HtmlContainer } from 'catalog/html/core/html-container'
import { example } from 'catalog/example/types'
import { Log } from 'catalog/html/widgets/log'
import { Input, inputType } from './'
import { Radio } from './radio'
import { changed, numberType, placeholder, set } from 'catalog/html/core/primitives/field'
import { Button, released } from 'catalog/html/widgets/button'

const load: Trigger = {
  name: 'load',
  type: 'load'
}

const loadWhenReleased: TypePart = {
  name: 'load',
  type: [released]
}

const buttonPort: Port = {
  input: {
    name: 'user',
    type: 'Cargar'
  },
  relations: { name: 'relation', type: [loadWhenReleased] }
}

const setWhenLoad = {
  name: set.name,
  type: [load]
}

const examplePort: Port = {
  input: {
    name: 'quantity',
    type: [
      { name: inputType.name, type: numberType.name },
      { name: placeholder.name, type: 'Cantidad' }
    ]
  },
  relations: { name: 'relation', type: [changed] },
  trigger: { name: 'trigger', type: [setWhenLoad] }
}

const showWhenChanged: TypePart = {
  name: 'show',
  type: [{ name: changed.name, type: changed.name }]
}
const showWhenLoad: TypePart = {
  name: 'show',
  type: [load]
}

const logPort: Port = {
  trigger: { name: 'trigger', type: [showWhenChanged, showWhenLoad] }
}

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

export class InputExample extends Widget {
  constructor(port: Port = {}) {
    super(new HtmlContainer({ name: 'element', type: [example] }, port), [
      { child: Button, port: buttonPort },
      { child: Input, port: examplePort },
      { child: Log, port: logPort },
      { child: Radio, port: sizesPort },
    ], port)
  }
}
