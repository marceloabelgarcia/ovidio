import { Port } from 'core/types'
import { Widget } from 'core/widget'
import { example } from 'catalog/example/types'
import { MasterContainer } from 'catalog/example/master/container'
import { actions as http } from 'catalog/services/core/types'
import { Get } from 'catalog/services/fetch/get'
import { List } from 'catalog/html/widgets-legacy/list'
import { addresses } from './types'

const load = { name: http.load.verb, type: http.load.verb }
const loaded = { name: http.load.verb, type: http.load.finished }
const loadWhenLoad = { name: load.name, type: [load] }
const showWhenLoaded = { name: 'show', type: [loaded] }

export class ListExample extends Widget {
  constructor(port: Port = {}) {
    super(new MasterContainer({ name: 'element', type: [example] }, port), [
      { child: Get, port: { input: addresses, trigger: { name: 'trigger', type: [loadWhenLoad] } } },
      { child: List, port: { input: addresses, trigger: { name: 'trigger', type: [showWhenLoaded] } } },
    ], port)
  }
}
