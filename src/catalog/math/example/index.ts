import { Port, TypePart } from 'core/types'
import { Widget } from 'core/widget'
import { actions as http } from 'catalog/services/core/types'
import { RouterContainer } from 'catalog/html/ux/app/router/container'
import { SqrtExample, sqrtRoute } from 'catalog/math/operators/sqrt/example'
import { InvoiceExample, invoiceRoute } from 'catalog/math/equations/invoice/example'

export const math: TypePart = { name: '/math', type: [sqrtRoute, invoiceRoute] }

const load = { action: http.load, state: 'verb' } as const

export class MathExamples extends Widget {
  constructor(port: Port = {}) {
    super(new RouterContainer(port), [
      { child: SqrtExample, port: { input: sqrtRoute, trigger: load } },
      { child: InvoiceExample, port: { input: invoiceRoute, trigger: load } },
    ], port)
  }
}
