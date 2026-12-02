import { Port, TypePart } from 'core/types'
import { Widget } from 'core/widget'
import { HtmlContainer } from 'catalog/html/core/html-container'
import { actions } from 'catalog/html/core/types'
import { Button } from 'catalog/html/ui/button'
import { List } from 'catalog/html/ui/list'
import { HttpContainer } from 'catalog/services/core/http-container'
import { actions as http } from 'catalog/services/core/types'
import { products, productsRoute } from 'catalog/server/example/types'

const shop: TypePart = { name: productsRoute.name, type: [
  { name: 'accept', type: 'application/json' },
] }

const content: TypePart = { name: 'div', type: [
  { name: 'class', type: 'flex flex-col gap-2 p-2 flex-1 border border-red-500' },
] }

const load = { action: http.load, state: 'verb' } as const

export class Products extends Widget {
  constructor(port: Port = {}) {
    super(new HttpContainer(shop, port), [], port)
    this.set(products.name, undefined)
  }
}

export class ShopDemo extends Widget {
  constructor(port: Port = {}) {
    super(new HtmlContainer(content, port), [
      {
        child: Button,
        port: { relations: [{ trigger: load, triggers: [{ action: actions.click, state: 'finished' }] }] },
      },
      { child: Products, port: { input: products, trigger: load } },
      { child: List, port: { input: products, trigger: { action: http.load, state: 'finished' } } },
    ], port)
  }
}
