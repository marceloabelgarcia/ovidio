import { Port, TypePart } from 'core/types'
import { Widget } from 'core/widget'
import { ParentContainer } from 'catalog/process/core/primitives/parent'
import { ping, pong } from '~/pipetree/catalog/process/levels/process/types'
import { ServerApp } from 'catalog/server/example'

const pongWhenPing: TypePart = { name: pong.name, type: [ping] }

const port: Port = {
  relations: { name: 'relation', type: [pongWhenPing] },
}

new Widget(new ParentContainer(port), [
  { child: ServerApp },
], port)
