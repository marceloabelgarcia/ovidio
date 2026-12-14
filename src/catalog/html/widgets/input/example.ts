import { Port, Trigger, TypePart } from 'core/types'
import { Widget } from 'core/widget'
import { HtmlContainer } from 'catalog/html/core/html-container'
import { example } from 'catalog/example/types'
import { Log } from 'catalog/html/widgets/log'
import { Input, Input2 } from './'
import { changed, inputType, numberType, placeholder, set } from 'catalog/html/core/primitives/field'
import { inputName, inputValue, radioType } from 'catalog/html/core/primitives/input'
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

const option = (value: string): Port => ({
  input: {
    name: value,
    type: [
      { name: inputType.name, type: radioType.name },
      { name: inputName.name, type: 'common' },
      { name: inputValue.name, type: value }
    ]
  }
})

export class InputExample extends Widget {
  constructor(port: Port = {}) {
    super(new HtmlContainer({ name: 'element', type: [example] }, port), [
      { child: Button, port: buttonPort },
      { child: Input, port: examplePort },
      { child: Log, port: logPort },
      { child: Input2, port: option('s') },
      { child: Input2, port: option('m') },
      { child: Input2, port: option('l') },
    ], port)
  }
}
