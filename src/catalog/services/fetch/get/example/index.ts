import { Port, TypePart } from 'core/types'
import { Widget } from 'core/widget'
import { example } from 'catalog/example/types'
import { MasterContainer } from 'catalog/example/master/container'
import { actions } from 'catalog/services/core/types'
import { Get } from 'catalog/services/fetch/get'
import { address, zip } from './types'

export const getRoute: TypePart = { name: '/home/services/fetch/get', type: [
  { name: '📥', type: 'icon' },
  { name: 'Get', type: 'label' },
  { name: 'An address and a zip from the mock catalog; the zip is missing', type: 'description' },
] }

const load = { action: actions.load, state: 'verb' } as const

export class GetExample extends Widget {
  constructor(port: Port = {}) {
    super(new MasterContainer(example, port), [
      { child: Get, port: { input: address, trigger: load } },
      { child: Get, port: { input: zip, trigger: load } },
    ], port)
  }
}
