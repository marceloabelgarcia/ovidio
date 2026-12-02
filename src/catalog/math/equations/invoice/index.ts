import { Port, TypePart } from 'core/types'
import { Widget } from 'core/widget'
import { MathContainer } from 'catalog/math/core/math-container'
import { actions, numeric } from 'catalog/math/core/types'
import { Multiply } from 'catalog/math/operators/multiply'
import { Add } from 'catalog/math/operators/add'

export const price: TypePart = { name: 'price', type: 'number' }
export const rate: TypePart = { name: 'rate', type: 'number' }
export const tax: TypePart = { name: 'tax', type: [price, rate] }
export const total: TypePart = { name: 'total', type: [price, tax] }
export const invoice: TypePart = { name: 'invoice', type: [price, rate, tax, total] }

const multiply = { action: actions.multiply, state: 'verb' } as const
const multiplied = { action: actions.multiply, state: 'finished' } as const

export class Invoice extends Widget {
  constructor(port: Port = {}) {
    const own: Port = { ...port, input: invoice }
    super(new MathContainer(numeric, own), [
      { child: Multiply, port: { input: tax, trigger: multiply } },
      { child: Add, port: { input: total, trigger: multiplied } },
    ], own)
  }
}
