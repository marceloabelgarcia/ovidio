import { HtmlContainer } from 'catalog/html/core/html-container'
import { eachRelation, noun, triggerKey } from 'core/resource'
import { Output, Port, Trigger } from 'core/types'
import type { Mother } from 'core/mother'
import { Widget } from 'core/widget'

type Heard = { call: 'receive' | 'distribute'; output: Output; from: Widget | null }

const text = (value: unknown): string => {
  if (value instanceof Element) return `<${value.tagName.toLowerCase()}>`
  if (value !== null && typeof value === 'object') {
    const json = JSON.stringify(value)
    return json.length > 80 ? `${json.slice(0, 80)}…` : json
  }
  return String(value)
}

const name = (widget?: Widget | null): string => widget?.constructor.name ?? '-'

const author = (target: unknown): Widget | null =>
  target instanceof Widget ? target : (target as Mother | null)?.widget ?? null

const causes = (widget: Widget, told: Trigger): Trigger[] => {
  const found: Trigger[] = []
  eachRelation(widget.port, (source, relation) => {
    if (triggerKey(relation.trigger) === triggerKey(told)) found.push(source)
  })
  return found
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
    const heard = output.resource.value as Heard
    const line = document.createElement('li')
    line.textContent = [this.deed(heard), ...this.course(heard)].join(' · ')
    this.element.appendChild(line)
  }

  protected deed({ output }: Heard): string {
    const { trigger, target } = output.event
    const who = author(target)
    const resource = output.resource
    const what = !resource ? '' : resource.value === undefined ? ` ${resource.type}` : ` ${resource.type} = ${text(resource.value)}`
    const told = target instanceof Widget ? causes(target, trigger) : []
    const done = told.length ? told : [trigger]
    const did = done.map((t) => `${t.action.actor} ${triggerKey(t)}${what}`).join(' or ')
    const says = told.length ? ` → ${triggerKey(trigger)}` : ''
    return `${name(who)}: ${did}${says}`
  }

  protected course({ call, output, from }: Heard): string[] {
    const level = this.widget?.parent
    if (!level) return []
    const key = triggerKey(output.event.trigger)
    const who = author(output.event.target)
    const course: string[] = []
    if (call === 'distribute') course.push('from above')
    else if (from && from !== who) course.push(`through ${name(from)}`)
    const woken = level.children.filter((child) => child !== from && triggerKey(child.port.trigger) === key)
    course.push(woken.length ? `wakes ${woken.map(name).join(', ')}` : 'nobody waits')
    if (call === 'distribute') return course
    const exits: Trigger[] = []
    eachRelation(level.port, (source, relation) => {
      if (triggerKey(source) === key) exits.push(relation.trigger)
    })
    if (exits.length) course.push(`${name(level)}: ${exits.map(triggerKey).join(', ')}`)
    else if (level.parent) course.push('up')
    return course
  }
}
