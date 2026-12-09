import { Port, TypePart } from 'core/types'
import { Widget } from 'core/widget'
import { example } from 'catalog/example/types'
import { MasterContainer } from 'catalog/example/master/container'
import { HttpContainer } from 'catalog/services/core/http-container'
import { actions } from 'catalog/services/core/types'
import { products, productsRoute } from 'catalog/server/example/types'

const shop: TypePart = { name: productsRoute.name, type: [
  { name: 'accept', type: 'application/json' },
] }

const load = { name: actions.load.verb, type: actions.load.verb }
const loadWhenLoad = { name: load.name, type: [load] }

export class Products extends Widget {
  constructor(port: Port = {}) {
    super(new HttpContainer(shop, port), [], port)
    this.set(products.name, undefined)
  }
}

export class ShopExample extends Widget {
  constructor(port: Port = {}) {
    super(new MasterContainer({ name: 'element', type: [example] }, port), [
      { child: Products, port: { input: products, trigger: { name: 'trigger', type: [loadWhenLoad] } } },
    ], port)
  }
}
