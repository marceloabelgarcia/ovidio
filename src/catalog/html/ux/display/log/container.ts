import { HtmlContainer } from 'catalog/html/core/html-container'
import { noun, triggerKey } from 'core/resource'
import { Output, Port } from 'core/types'
import type { Mother } from 'core/mother'
import { Widget } from 'core/widget'

const text = (value: unknown): string => {
  if (value instanceof Element) return `<${value.tagName.toLowerCase()}>`
  if (value !== null && typeof value === 'object') {
    const json = JSON.stringify(value)
    return json.length > 80 ? `${json.slice(0, 80)}…` : json
  }
  return String(value)
}

const who = (target: unknown): string => {
  const widget = target instanceof Widget ? target : (target as Mother | null)?.widget
  return widget?.constructor.name ?? '-'
}

export class LogContainer extends HtmlContainer {
  readonly name: string

  constructor(port: Port = {}) {
    const el = document.createElement('ol')
    el.className = 'font-mono text-xs flex flex-col gap-0.5 min-h-10 p-2 border border-dashed border-neutral-400'
    super(el, port)
    this.name = noun(port)?.name ?? ''
  }

  execute(output: Output): void {
    if (output.resource?.type !== this.name) return
    const heard = output.resource.value as Output
    const resource = heard.resource ? ` ${heard.resource.type}=${text(heard.resource.value)}` : ''
    const line = document.createElement('li')
    line.textContent = `${who(heard.event.target)} ${triggerKey(heard.event.trigger)}${resource}`
    this.element.appendChild(line)
  }
}
