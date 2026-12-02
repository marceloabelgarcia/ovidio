import { Example, route } from 'catalog/example/types'
import { actions } from 'catalog/services/core/types'
import { Get } from 'catalog/services/fetch/get'
import { address, zip } from './types'

const load = { action: actions.load, state: 'verb' } as const

export const getExample: Example = {
  route: { name: '/services/fetch/get', type: route },
  recipe: [
    { child: Get, port: { input: address, trigger: load } },
    { child: Get, port: { input: zip, trigger: load } },
  ],
  run: load,
}
