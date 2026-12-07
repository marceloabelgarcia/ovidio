import type { IncomingMessage } from 'node:http'
import { Mother } from 'core/mother'
import { Port } from 'core/types'
import { current, verbs } from 'catalog/server/core/request'

export class RequestContainer extends Mother {
  readonly request: IncomingMessage

  constructor(port: Port = {}) {
    super(port)
    this.request = current().req
    this.request.on('end', () => this.arrived())
    this.request.resume()
  }

  append(_child: Mother): void {}

  private arrived(): void {
    const { searchParams } = new URL(this.request.url ?? '/', 'http://localhost')
    const params = Object.fromEntries([...new Set(searchParams.keys())].map((key) => [key, searchParams.getAll(key)]))
    this.widget?.set('request', params)
    const action = verbs[this.request.method ?? '']
    if (!action) return
    this.emit({ name: action.verb, type: action.verb }, this.widget?.ref('request'))
  }
}
