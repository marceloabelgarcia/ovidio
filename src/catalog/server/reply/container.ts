import type { ServerResponse } from 'node:http'
import { Mother } from 'core/mother'
import { noun } from 'core/resource'
import { Output, Port, TypePart } from 'core/types'
import { current } from 'catalog/server/core/request'

export class ReplyContainer extends Mother {
  readonly response: ServerResponse
  readonly status: number
  readonly type: string

  constructor(place: TypePart, port: Port = {}) {
    super(port)
    const [type] = place.type as TypePart[]
    this.response = current().res
    this.status = Number(place.name)
    this.type = type.type as string
  }

  append(_child: Mother): void {}

  execute(output: Output): void {
    if (output.resource?.type !== noun(this.port)?.name) return
    this.response.writeHead(this.status, { 'content-type': this.type })
    this.response.end(JSON.stringify(output.resource?.value))
  }
}
