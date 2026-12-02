import { TypePart } from 'core/types'

export const route = 'route'

export const productsRoute: TypePart = { name: '/api/products', type: route }

export const id: TypePart = { name: 'id', type: 'string' }
export const title: TypePart = { name: 'title', type: 'string' }
export const price: TypePart = { name: 'price', type: 'number' }

export const product: TypePart = { name: 'product', type: [id, title, price] }
export const products: TypePart = { name: 'products', type: [product] }

export const wordsRoute: TypePart = { name: '/api/words', type: route }

export const word: TypePart = { name: 'word', type: 'string' }
export const embedding: TypePart = { name: 'embedding', type: 'vector' }
export const entry: TypePart = { name: 'entry', type: [word, embedding] }
export const words: TypePart = { name: 'words', type: [entry] }
