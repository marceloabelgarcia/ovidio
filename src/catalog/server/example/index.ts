import { Port, TypePart } from 'core/types'
import { Widget } from 'core/widget'
import { actions, error } from 'catalog/services/core/types'
import { DatabaseContainer } from 'catalog/postgres/core/primitives/database'
import { QueryContainer } from 'catalog/postgres/core/primitives/query'
import { ServerContainer } from 'catalog/server/core/server-container'
import { RequestContainer } from 'catalog/server/request/container'
import { MemoryContainer } from './memory/container'
import { ReplyContainer } from 'catalog/server/reply/container'
import { Reply } from 'catalog/server/reply'
import { products, productsRoute, words, wordsRoute } from './types'

const server: TypePart = { name: '8787', type: [] }

const stock = [
  { id: 'p1', title: 'Mate de calabaza', price: 900 },
  { id: 'p2', title: 'Bombilla de alpaca', price: 650 },
  { id: 'p3', title: 'Yerba 1 kg', price: 320 },
]

const faktori: TypePart = { name: 'FAKTORI_PG_URL', type: [] }

const wordsQuery: TypePart = { name: 'query', type: `select word, embedding from words
    where model = 'text-embedding-3-small'
      and word = any(select lower(trim(w)) from jsonb_array_elements_text(coalesce($1::jsonb -> 'word', '[]')) w)` }

const broken: TypePart = { name: '500', type: [
  { name: 'type', type: 'application/json' },
] }

const load = { name: actions.load.verb, type: actions.load.verb }
const loaded = { name: actions.load.verb, type: actions.load.finished }
const failed = { name: actions.fail.verb, type: actions.fail.finished }
const loadWhenLoad = { name: load.name, type: [load] }
const replyWhenLoaded = { name: 'reply', type: [loaded] }
const replyWhenFailed = { name: 'reply', type: [failed] }

export class Products extends Widget {
  constructor(port: Port = {}) {
    super(new MemoryContainer(port), [], port)
    this.set(products.name, stock)
  }
}

export class ProductsRoute extends Widget {
  constructor(port: Port = {}) {
    super(new RequestContainer(port), [
      { child: Products, port: { input: products, trigger: { name: 'trigger', type: [loadWhenLoad] } } },
      { child: Reply, port: { input: products, trigger: { name: 'trigger', type: [replyWhenLoaded] } } },
    ], port)
  }
}

export class Words extends Widget {
  constructor(port: Port = {}) {
    super(new QueryContainer(wordsQuery, port), [], port)
    this.set(words.name, undefined)
  }
}

export class Faktori extends Widget {
  constructor(port: Port = {}) {
    super(new DatabaseContainer(faktori, port), [
      { child: Words, port: { input: words, trigger: { name: 'trigger', type: [loadWhenLoad] } } },
    ], port)
  }
}

export class Broken extends Widget {
  constructor(port: Port = {}) {
    super(new ReplyContainer(broken, port), [], port)
  }
}

export class WordsRoute extends Widget {
  constructor(port: Port = {}) {
    super(new RequestContainer(port), [
      { child: Faktori, port: { trigger: { name: 'trigger', type: [loadWhenLoad] } } },
      { child: Reply, port: { input: words, trigger: { name: 'trigger', type: [replyWhenLoaded] } } },
      { child: Broken, port: { input: error, trigger: { name: 'trigger', type: [replyWhenFailed] } } },
    ], port)
  }
}

export class ServerApp extends Widget {
  constructor(port: Port = {}) {
    super(new ServerContainer(server, port), [
      { child: ProductsRoute, port: { input: productsRoute } },
      { child: WordsRoute, port: { input: wordsRoute } },
    ], port)
  }
}
