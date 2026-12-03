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
export const sqrtRoute: TypePart = { name: '/home/math/operators/sqrt', type: [
  { name: '√', type: 'icon' },
  { name: 'Sqrt', type: 'label' },
  { name: 'Square root of a number loaded by Get', type: 'description' },
] }

const load = { action: http.load, state: 'verb' } as const
const loaded = { action: http.load, state: 'finished' } as const
const sqrt = { action: actions.sqrt, state: 'verb' } as const

export class SqrtExample extends Widget {
  constructor(port: Port = {}) {
    super(new MasterContainer(example, port), [
      { child: Get, port: { input: x, trigger: load, relations: [{ trigger: sqrt, triggers: [loaded] }] } },
      { child: Sqrt, port: { input: root, trigger: sqrt } },
    ], port)
  }
}
