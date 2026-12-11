import { Port, TypePart } from 'core/types'
import { Widget } from 'core/widget'
import { MasterContainer } from 'catalog/example/master/container'
import { example } from 'catalog/example/types'
import { changed } from 'catalog/html/core/primitives/radio'
import { Log } from 'catalog/html/widgets/log'
import { Radio } from './'

const sizePort: Port = {
  input: {
    name: 'size',
    type: [
      { name: 's', type: 'S' },
      { name: 'm', type: 'M' },
      { name: 'l', type: 'L' }
    ]
  },
  relations: { name: 'relation', type: [changed] }
}

const colorPort: Port = {
  input: {
    name: 'color',
    type: [
      { name: 'red', type: 'Rojo' },
      { name: 'green', type: 'Verde' },
      { name: 'blue', type: 'Azul' }
    ]
  },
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
    super(new MasterContainer({ name: 'element', type: [example] }, port), [
      { child: Radio, port: sizePort },
      { child: Radio, port: colorPort },
      { child: Log, port: logPort },
    ], port)
  }
}
