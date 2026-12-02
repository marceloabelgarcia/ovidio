import { Breakdown } from 'core/breakdown'
import { Example, actions, route } from 'catalog/example/types'
import { Fieldset } from 'catalog/html/ui/fieldset'
import { Input } from 'catalog/html/ui/input'
import { FieldsetContainer } from 'catalog/html/ux/form/fieldset/container'
import { address } from 'catalog/services/fetch/get/example/types'

export class EditableFieldset extends Breakdown {
  static place = FieldsetContainer
  static leaf = Input
}

const sampled = { action: actions.sample, state: 'finished' } as const

export const fieldsetExample: Example = {
  route: { name: '/html/ui/fieldset', type: route },
  recipe: [
    { child: Fieldset, port: { input: address, trigger: sampled } },
    { child: EditableFieldset, port: { input: address, trigger: sampled } },
  ],
  run: sampled,
  sample: {
    address: {
      street: { name: 'Av. 18 de Julio', door: 1234 },
      city: 'Montevideo',
      state: 'Montevideo',
      zip: '11100',
    },
  },
}
