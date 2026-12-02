import { TypePart } from 'core/types'
import { Example, route } from 'catalog/example/types'
import { actions } from 'catalog/math/core/types'
import { Sqrt } from 'catalog/math/operators/sqrt'

export const x: TypePart = { name: 'x', type: 'number' }
export const root: TypePart = { name: 'root', type: [x] }

const sqrt = { action: actions.sqrt, state: 'verb' } as const

export const sqrtExample: Example = {
  route: { name: '/math/operators/sqrt', type: route },
  recipe: [{ child: Sqrt, port: { input: root, trigger: sqrt } }],
  run: sqrt,
  sample: { x: 17 },
}
