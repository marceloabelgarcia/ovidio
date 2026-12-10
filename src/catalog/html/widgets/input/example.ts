import { Port, Trigger, TypePart } from 'core/types'
import { Widget } from 'core/widget'
import { MasterContainer } from 'catalog/example/master/container'
import { example } from 'catalog/example/types'
import { Log } from 'catalog/html/widgets/log'
import { Input } from './'
import { FieldPort, changed, inputType, numberType, placeholder, set } from 'catalog/html/core/primitives/field'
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

const examplePort = {
  input: {
    name: 'quantity',
    type: [
      { name: inputType.name, type: numberType.name },
      { name: placeholder.name, type: 'Cantidad' }
    ]
  },
  relations: { name: 'relation', type: [changed] },
  trigger: { name: 'trigger', type: [setWhenLoad] }
} satisfies FieldPort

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

export class InputExample extends Widget {
  constructor(port: Port = {}) {
    super(new MasterContainer({ name: 'element', type: [example] }, port), [
      { child: Button, port: buttonPort },
      { child: Input, port: examplePort },
      { child: Log, port: logPort },
    ], port)
  }
}
