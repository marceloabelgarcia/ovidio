import { Port, Trigger, TypePart } from 'core/types'
import { Widget } from 'core/widget'
import { MasterContainer } from 'catalog/example/master/container'
import { example } from 'catalog/example/types'
import { actions } from 'catalog/html/core/types'
import { Log } from 'catalog/html/widgets/log'
import { Input } from './'
import { inputType, numberType, placeholder } from 'catalog/html/core/primitives/field'
import { Button, released } from 'catalog/html/widgets/button'

const change: Trigger = {
  name: actions.change.verb,
  type: actions.change.finished
}

const changed: TypePart = {
  name: actions.change.finished,
  type: [change]
}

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

const setWhenLoad: TypePart = {
  name: 'set',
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
  type: [{ name: actions.change.finished, type: actions.change.finished }]
}
const showWhenLoad: TypePart = {
  name: 'show',
  type: [load]
}

const logPort: Port = {
  trigger: { name: 'trigger', type: [showWhenChanged, showWhenLoad] }
}

export class InputExample extends Widget {
  constructor(port: Port = {}) {
    super(new MasterContainer({ name: 'element', type: [example] }, port), [
      { child: Button, port: buttonPort },
      { child: Input, port: examplePort },
      { child: Log, port: logPort },
    ], port)
  }
}
