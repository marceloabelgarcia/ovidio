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

const relations2: TypePart = {
  name: 'relation',
  type: [
    {
      name: 'nothing',
      type: [released]
    }
  ]
}

const examplePort: Port = {
  input: {
    name: 'user',
    type: 'Guardar'
  },
  relations: relations2
}

const submitWhenReleased: TypePart = {
  name: order.name,
  type: [released]
}



const change: TypePart = { name: 'change', type: 'verb' }
const changed: TypePart = { name: 'changed', type: 'finished' }
const changing: TypePart = { name: 'changing', type: 'progress' }


const change2: TypePart = {
  name: 'user',
  type: [
    change,
    changing,
    changed
  ]
}

 

const trigger2: TypePart = {
  name: 'trigger',
  type: [
    {
      name: 'show',
      type: [changed]
    }
  ]
}


const strongPort: Port = {
  input: {
    name: 'user',
    type: 'Hola <strong>mundo</strong>, <em>Guardar</em>'
  },
  relations: { name: 'relation', type: [submitWhenReleased] }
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
