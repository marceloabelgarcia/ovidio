import { Port, TypePart } from 'core/types'
import { Widget } from 'core/widget'
import { route } from 'catalog/example/types'
import { actions as http } from 'catalog/services/core/types'
import { RouterContainer } from 'catalog/html/ux/app/router/container'
import { Nav } from 'catalog/html/ui/nav'
import { MathExamples, math } from 'catalog/math/example'

export const lab: TypePart = { name: 'lab', type: [
  { name: math.name, type: route },
] }

const load = { action: http.load, state: 'verb' } as const

export class Submenu extends Widget {
  constructor(port: Port = {}) {
    super(new RouterContainer(port), [
      { child: Nav, port: { input: math } },
    ], port)
  }
}

export class Examples extends Widget {
  constructor(port: Port = {}) {
    super(new RouterContainer(port), [
      { child: MathExamples, port: { input: math, trigger: load } },
    ], port)
  }
}
