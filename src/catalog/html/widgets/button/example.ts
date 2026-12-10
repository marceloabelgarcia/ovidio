import { Port, Action, Trigger, TypePart } from 'core/types'
import { Widget } from 'core/widget'
import { MasterContainer } from 'catalog/example/master/container'
import { example } from 'catalog/example/types'
import { Log } from 'catalog/html/widgets/log'
import { Button, HtmlButton, released } from './'
import { BoxContainer } from 'catalog/html/containers/box'

 const submit: Action = {
  verb: 'submit',
  actor: 'system',
  progress: 'submitting',
  finished: 'submitted',
}

 const order: Trigger = {
  name: submit.verb,
  type: submit.verb
}

 const nothing: Trigger = {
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
  name: 'submit',
  type: [released]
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

const showWhenSubmit: TypePart = {
  name: 'show',
  type: [order]
}

const showWhenNothing: TypePart = {
  name: 'show',
  type: [nothing]
}

const row: TypePart = {
  name: 'class',
  type: 'flex-row'
}

const rowPort: Port = {
  input: { name: 'box', type: [row] }
}

class Buttons extends Widget {
  constructor(port: Port = {}) {
    super(new BoxContainer(port), [
      { child: Button, port: examplePort },
      { child: HtmlButton, port: strongPort },
    ], port)
  }
}

const logsPort: Port = {
  trigger: { name: 'trigger', type: [showWhenSubmit, showWhenNothing] }
}

class Logs extends Widget {
  constructor(port: Port = {}) {
    super(new BoxContainer(port), [
      {
        child: Log, port: {
          input: target,
          trigger: { name: 'trigger', type: [showWhenSubmit, showWhenNothing] }
        }
      },
      {
        child: Log, port: {
          input: target,
          trigger: { name: 'trigger', type: [showWhenNothing] }
        }
      },
    ], port)
  }
}


export class ButtonExample extends Widget {
  constructor(port: Port = {}) {
    super(new MasterContainer({ name: 'element', type: [example] }, port), [
      { child: Buttons, port: rowPort },
      { child: Logs, port: logsPort },
    ], port)
  }
}
