import { Example, actions, route } from 'catalog/example/types'
import { List } from 'catalog/html/ui/list'
import { addresses } from './types'

const sampled = { action: actions.sample, state: 'finished' } as const

export const listExample: Example = {
  route: { name: '/html/ui/list', type: route },
  recipe: [{ child: List, port: { input: addresses, trigger: sampled } }],
  run: sampled,
  sample: {
    addresses: [
      { street: { name: 'Av. 18 de Julio', door: 1234 }, city: 'Montevideo', state: 'Montevideo', zip: '11100' },
      { street: { name: 'Rambla Williman', door: 560 }, city: 'Punta del Este', state: 'Maldonado', zip: '20100' },
      { street: { name: 'Calle de la Playa', door: 87 }, city: 'Colonia del Sacramento', state: 'Colonia', zip: '70000' },
    ],
  },
}
