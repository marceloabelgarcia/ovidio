import { Category, route } from 'catalog/example/types'
import { getExample } from 'catalog/services/fetch/get/example'
import { shopExample } from 'catalog/services/core/example'

export const services: Category = {
  route: { name: '/services', type: route },
  examples: [getExample, shopExample],
}
