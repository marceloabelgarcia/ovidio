import { Port, TypePart } from 'core/types'
import { Widget } from 'core/widget'
import { HtmlContainer } from 'catalog/html/core/html-container'
import { actions as html } from 'catalog/html/core/types'
import { Input } from 'catalog/html/ui/input'
import { Display } from 'catalog/html/ui/display'
import { actions as math } from 'catalog/math/core/types'
import { Sqrt } from 'catalog/math/operators/sqrt'
import { Invoice, price, rate, tax, total } from 'catalog/math/equations/invoice'

export const x: TypePart = { name: 'x', type: 'number' }
export const root: TypePart = { name: 'root', type: [x] }

const content: TypePart = { name: 'div', type: [
  { name: 'class', type: 'flex flex-col gap-2 p-2 flex-1 border border-red-500' },
] }

const changed = { action: html.change, state: 'finished' } as const
const sqrt = { action: math.sqrt, state: 'verb' } as const
const multiply = { action: math.multiply, state: 'verb' } as const

export class MathDemo extends Widget {
  constructor(port: Port = {}) {
    super(new HtmlContainer(content, port), [
      { child: Input, port: { input: x, relations: [{ trigger: sqrt, triggers: [changed] }] } },
      { child: Sqrt, port: { input: root, trigger: sqrt } },
      { child: Display, port: { input: root, trigger: { action: math.sqrt, state: 'finished' } } },
      { child: Input, port: { input: price, relations: [{ trigger: multiply, triggers: [changed] }] } },
      { child: Input, port: { input: rate, relations: [{ trigger: multiply, triggers: [changed] }] } },
      { child: Invoice, port: { trigger: multiply } },
      { child: Display, port: { input: tax, trigger: { action: math.multiply, state: 'finished' } } },
      { child: Display, port: { input: total, trigger: { action: math.add, state: 'finished' } } },
    ], port)
  }
}
