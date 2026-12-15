import { HtmlContainer } from 'catalog/html/core/html-container'
import { element, ol } from 'catalog/html/core/type-part'
import { noun } from 'core/resource'
import { Output, Port, TypePart } from 'core/types'

export const text = (value: unknown): string => {
  if (value instanceof Element) return `<${value.tagName.toLowerCase()}>`
  if (value !== null && typeof value === 'object') {
    const json = JSON.stringify(value)
    return json.length > 80 ? `${json.slice(0, 80)}…` : json
  }
  return String(value)
}

export const logElement: TypePart = {
  name: element.name,
  type: [ol]
}

export const logContainer: TypePart = {
  name: 'log-container',
  type: [logElement]
}

export const show = {
  name: 'show',
  type: []
} as const satisfies TypePart

export class LogContainer extends HtmlContainer {
  readonly name: string

  constructor(port: Port = {}) {
    super(logContainer, port)
    this.name = noun(port)?.name ?? ''
  }

  execute(output: Output): void {
    console.log(output)
    if (this.name && output.resource?.type !== this.name) return
    const line = document.createElement('li')
    line.className = 'break-words'
    line.textContent = this.line(output)
    this.element.appendChild(line)
  }

  protected line(output: Output): string {
    const said = output.event.trigger.name
    const resource = output.resource
    return resource ? `${said} · ${resource.type}: ${text(resource.value)}` : said
  }
}
