import { Output, Port, TypePart } from 'core/types'
import { PipeContainer } from '~/pipetree/catalog/process/core/pipe-container'

export const logContainer = { name: 'log-container', type: [] } satisfies TypePart

export class LogContainer extends PipeContainer {
  constructor(port: Port = {}) {
    super(logContainer, port)
  }

  execute(output: Output): void {
    const said = output.event.trigger.name
    const resource = output.resource
    console.log(resource ? `${said} · ${resource.type}: ${String(resource.value)}` : said)
  }
}
