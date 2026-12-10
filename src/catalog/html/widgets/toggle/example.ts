import { Port, Trigger, TypePart } from 'core/types'
import { Widget } from 'core/widget'
import { MasterContainer } from 'catalog/example/master/container'
import { example } from 'catalog/example/types'
import { actions } from 'catalog/html/core/types'
import { checkbox, toggle, toggleClass } from 'catalog/html/core/primitives/toggle'
import { Log } from 'catalog/html/widgets/log'
import { Toggle } from './'

const change: Trigger = {
  name: actions.change.verb,
  type: actions.change.finished
}

const changed: TypePart = {
  name: actions.change.finished,
  type: [change]
}

const checkboxPort: Port = {
  input: {
    name: 'accepted',
    type: [{ name: toggleClass.name, type: checkbox.name }]
  },
  relations: { name: 'relation', type: [changed] }
}

const togglePort: Port = {
  input: {
    name: 'dark',
    type: [{ name: toggleClass.name, type: toggle.name }]
  },
  relations: { name: 'relation', type: [changed] }
}

const showWhenChanged: TypePart = {
  name: 'show',
  type: [{ name: actions.change.finished, type: actions.change.finished }]
}

const logPort: Port = {
  trigger: { name: 'trigger', type: [showWhenChanged] }
}

export class ToggleExample extends Widget {
  constructor(port: Port = {}) {
    super(new MasterContainer({ name: 'element', type: [example] }, port), [
      { child: Toggle, port: checkboxPort },
      { child: Toggle, port: togglePort },
      { child: Log, port: logPort },
    ], port)
  }
}
