import { Example, route } from 'catalog/example/types'
import { actions } from 'catalog/math/core/types'
import { Invoice } from 'catalog/math/equations/invoice'

const multiply = { action: actions.multiply, state: 'verb' } as const

export const invoiceExample: Example = {
  route: { name: '/math/equations/invoice', type: route },
  recipe: [{ child: Invoice, port: { trigger: multiply } }],
  run: multiply,
  sample: { price: 100, rate: 0.22 },
}
