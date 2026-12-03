import { Port, TypePart } from 'core/types'
import { Widget } from 'core/widget'
import { example } from 'catalog/example/types'
import { MasterContainer } from 'catalog/example/master/container'
import { actions } from 'catalog/math/core/types'
import { actions as http } from 'catalog/services/core/types'
import { Get } from 'catalog/services/fetch/get'
import { Invoice, price, rate } from 'catalog/math/equations/invoice'

export const invoiceRoute: TypePart = { name: '/home/math/equations/invoice', type: [
  { name: '🧾', type: 'icon' },
  { name: 'Invoice', type: 'label' },
  { name: 'Tax and total of a price, both loaded by Get', type: 'description' },
] }

const load = { action: http.load, state: 'verb' } as const
const loaded = { action: http.load, state: 'finished' } as const
const multiply = { action: actions.multiply, state: 'verb' } as const

export class InvoiceExample extends Widget {
  constructor(port: Port = {}) {
    super(new MasterContainer(example, port), [
      { child: Get, port: { input: price, trigger: load, relations: [{ trigger: multiply, triggers: [loaded] }] } },
      { child: Get, port: { input: rate, trigger: load, relations: [{ trigger: multiply, triggers: [loaded] }] } },
      { child: Invoice, port: { trigger: multiply } },
    ], port)
  }
}
