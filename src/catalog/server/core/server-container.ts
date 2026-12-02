import { createServer, IncomingMessage, Server, ServerResponse } from 'node:http'
import { Children, Mother } from 'core/mother'
import { noun } from 'core/resource'
import { Port, TypePart } from 'core/types'
import type { Widget } from 'core/widget'
import { requests, verbs } from 'catalog/server/core/request'

export class ServerContainer extends Mother {
  readonly server: Server
  private recipe: Children = []

  constructor(place: TypePart, port: Port = {}) {
    super(port)
    const number = Number(place.name)
    this.server = createServer((req, res) => this.arrive(req, res))
    this.server.listen(number, () => console.log(`http://127.0.0.1:${number}/`))
  }

  append(_child: Mother): void {}

  appendChildren(children: Children): Widget[] {
    this.recipe = children
    return []
  }

  private arrive(req: IncomingMessage, res: ServerResponse): void {
    const path = new URL(req.url ?? '/', 'http://localhost').pathname
    const route = this.recipe.find(({ port }) => noun(port)?.name === path)
    if (!route) {
      res.writeHead(404).end()
      return
    }
    if (!verbs[req.method ?? '']) {
      res.writeHead(405).end()
      return
    }
    requests.run({ req, res }, () => {
      for (const child of super.appendChildren([route])) child.parent = this.widget
    })
  }
}
