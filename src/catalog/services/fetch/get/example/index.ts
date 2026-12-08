import { Port } from 'core/types'
import { Widget } from 'core/widget'
import { address, example, zip } from 'catalog/example/types'
import { MasterContainer } from 'catalog/example/master/container'
import { actions } from 'catalog/services/core/types'
import { Get } from 'catalog/services/fetch/get'

const load = { name: actions.load.verb, type: actions.load.verb }

export class GetExample extends Widget {
  constructor(port: Port = {}) {
    super(new MasterContainer({ name: 'element', type: [example] }, port), [
      { child: Get, port: { input: address, trigger: load } },
      { child: Get, port: { input: zip, trigger: load } },
    ], port)
  }
}
