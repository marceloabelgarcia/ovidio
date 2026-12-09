import { Port } from 'core/types'
import { Widget } from 'core/widget'
import { example } from 'catalog/example/types'
import { MasterContainer } from 'catalog/example/master/container'
import { actions } from 'catalog/math/core/types'
import { actions as http } from 'catalog/services/core/types'
import { Get } from 'catalog/services/fetch/get'
import { Invoice, price, rate } from 'catalog/math/equations/invoice'

const load = { name: http.load.verb, type: http.load.verb }
const loaded = { name: http.load.verb, type: http.load.finished }
const multiply = { name: actions.multiply.verb, type: actions.multiply.verb }
const multiplyWhenLoaded = { name: multiply.name, type: [loaded] }
const loadWhenLoad = { name: load.name, type: [load] }
const multiplyWhenMultiply = { name: multiply.name, type: [multiply] }

export class InvoiceExample extends Widget {
  constructor(port: Port = {}) {
    super(new MasterContainer({ name: 'element', type: [example] }, port), [
      { child: Get, port: { input: price, trigger: { name: 'trigger', type: [loadWhenLoad] }, relations: { name: 'relation', type: [multiplyWhenLoaded] } } },
      { child: Get, port: { input: rate, trigger: { name: 'trigger', type: [loadWhenLoad] }, relations: { name: 'relation', type: [multiplyWhenLoaded] } } },
      { child: Invoice, port: { trigger: { name: 'trigger', type: [multiplyWhenMultiply] } } },
    ], port)
  }
}
