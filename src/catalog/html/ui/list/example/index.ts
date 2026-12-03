import { Port, TypePart } from 'core/types'
import { Widget } from 'core/widget'
import { example } from 'catalog/example/types'
import { MasterContainer } from 'catalog/example/master/container'
import { actions as http } from 'catalog/services/core/types'
import { Get } from 'catalog/services/fetch/get'
import { List } from 'catalog/html/ui/list'
import { addresses } from './types'

export const listRoute: TypePart = { name: '/home/html/ui/list', type: [
  { name: '📋', type: 'icon' },
  { name: 'List', type: 'label' },
  { name: 'Addresses loaded by Get, a fieldset for each one', type: 'description' },
] }

const load = { action: http.load, state: 'verb' } as const
const loaded = { action: http.load, state: 'finished' } as const

export class ListExample extends Widget {
  constructor(port: Port = {}) {
    super(new MasterContainer(example, port), [
      { child: Get, port: { input: addresses, trigger: load } },
      { child: List, port: { input: addresses, trigger: loaded } },
    ], port)
  }
}
