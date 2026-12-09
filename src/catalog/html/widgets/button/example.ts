import { Port, Action, Trigger, TypePart } from 'core/types'
import { Widget } from 'core/widget'
import { MasterContainer } from 'catalog/example/master/container'
import { example } from 'catalog/example/types'
import { Log } from 'catalog/html/widgets/log'
import { Button, HtmlButton, released } from './'


export const submit: Action = {
  verb: 'submit',
  actor: 'system',
  progress: 'submitting',
  finished: 'submitted',
}

export const order: Trigger = {
  name: submit.verb,
  type: submit.verb
}

export const nothing: Trigger = {
  name: 'nothing',
  type: 'nothing'
}

const examplePort: Port = {
  input: {
    name: 'user',
    type: 'Guardar'
  },
  relations: [
    {
      trigger: nothing,
      triggers: [released]
    }
  ]
}

const relation: TypePart = {
  name: 'relation',
  type: [
    {
      name: 'nothing',
      type: [released]
    }
  ]
}


const strongPort: Port = {
  input: {
    name: 'user',
    type: 'Hola <strong>mundo</strong>, <em>Guardar</em>'
  },
  relations: [{
    trigger: order,
    triggers: [released]
  }]
}

const target: TypePart = {
  name: 'button',
  type: 'element'
}

export class ButtonExample extends Widget {
  constructor(port: Port = {}) {
    super(new MasterContainer({ name: 'element', type: [example] }, port), [
      { child: Button, port: examplePort },
      { child: HtmlButton, port: strongPort },
      {
        child: Log, port: {
          input: target,
          trigger: order
        }
      },
      {
        child: Log, port: {
          input: target,
          trigger: nothing
        }
      },
    ], port)
  }
}
