import { Port, TypePart } from 'core/types'
import { Widget } from 'core/widget'
import { example } from 'catalog/example/types'
import { MasterContainer } from 'catalog/example/master/container'
import { actions } from 'catalog/math/core/types'
import { actions as http } from 'catalog/services/core/types'
import { Get } from 'catalog/services/fetch/get'
import { Sqrt } from 'catalog/math/operators/sqrt'

export const x: TypePart = { name: 'x', type: 'number' }
export const root: TypePart = { name: 'root', type: [x] }

const load = { name: http.load.verb, type: http.load.verb }
const loaded = { name: http.load.verb, type: http.load.finished }
const sqrt = { name: actions.sqrt.verb, type: actions.sqrt.verb }
const sqrtWhenLoaded = { name: sqrt.name, type: [loaded] }

export class SqrtExample extends Widget {
  constructor(port: Port = {}) {
    super(new MasterContainer({ name: 'element', type: [example] }, port), [
      { child: Get, port: { input: x, trigger: load, relations: { name: 'relation', type: [sqrtWhenLoaded] } } },
      { child: Sqrt, port: { input: root, trigger: sqrt } },
    ], port)
  }
}
