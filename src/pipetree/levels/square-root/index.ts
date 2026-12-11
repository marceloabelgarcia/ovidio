import { Children } from 'core/mother'
import { Port, TypePart } from 'core/types'
import { Widget } from 'core/widget'
import { MasterContainer } from 'catalog/example/master/container'
import { example } from 'catalog/example/types'
import { Input } from 'catalog/html/widgets/input'
import { Log } from 'catalog/html/widgets/log'
import { changed, inputType, numberType, placeholder } from 'catalog/html/core/primitives/field'
import { Sqrt } from 'catalog/math/operators/sqrt'
import { actions } from 'catalog/math/core/types'

const x: TypePart = { name: 'x', type: 'number' }
const root: TypePart = { name: 'root', type: [x] }

const heard = { name: changed.name, type: changed.name }
const rooted = { name: actions.sqrt.finished, type: actions.sqrt.finished }

const sqrtWhenChanged: TypePart = { name: actions.sqrt.verb, type: [heard] }
const showWhenChanged: TypePart = { name: 'show', type: [heard] }
const showWhenRooted: TypePart = { name: 'show', type: [rooted] }

const inputPort: Port = {
  input: {
    name: x.name,
    type: [
      { name: inputType.name, type: numberType.name },
      { name: placeholder.name, type: 'Número' },
    ],
  },
  relations: { name: 'relation', type: [changed] },
}

const sqrtPort: Port = {
  input: root,
  trigger: { name: 'trigger', type: [sqrtWhenChanged] },
}

const logPort: Port = {
  trigger: { name: 'trigger', type: [showWhenChanged, showWhenRooted] },
}

export const recipe: Children = [
  { child: Input, port: inputPort },
  { child: Sqrt, port: sqrtPort },
  { child: Log, port: logPort },
]

export class SquareRoot extends Widget {
  constructor(port: Port = {}) {
    super(new MasterContainer({ name: 'element', type: [example] }, port), recipe, port)
  }
}
