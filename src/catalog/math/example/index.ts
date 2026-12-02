import { Category, route } from 'catalog/example/types'
import { sqrtExample } from 'catalog/math/operators/sqrt/example'
import { invoiceExample } from 'catalog/math/equations/invoice/example'

export const math: Category = {
  route: { name: '/math', type: route },
  examples: [sqrtExample, invoiceExample],
}
