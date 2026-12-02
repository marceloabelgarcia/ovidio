import { Port, TypePart } from 'core/types'
import { Widget } from 'core/widget'
import { Example, route } from 'catalog/example/types'
import { HttpContainer } from 'catalog/services/core/http-container'
import { actions } from 'catalog/services/core/types'
import { products, productsRoute } from 'catalog/server/example/types'

const shop: TypePart = { name: productsRoute.name, type: [
  { name: 'accept', type: 'application/json' },
] }

const load = { action: actions.load, state: 'verb' } as const

export class Products extends Widget {
  constructor(port: Port = {}) {
    super(new HttpContainer(shop, port), [], port)
    this.set(products.name, undefined)
  }
}

export const shopExample: Example = {
  route: { name: '/services/core', type: route },
  recipe: [{ child: Products, port: { input: products, trigger: load } }],
  run: load,
}
