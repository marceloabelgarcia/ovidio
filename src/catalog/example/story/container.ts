import { LogContainer, text } from 'catalog/html/ux/display/log/container'
import type { Heard } from 'catalog/example/types'
import { eachRelation, triggerKey } from 'core/resource'
import { Output, Trigger } from 'core/types'
import type { Mother } from 'core/mother'
import { Widget } from 'core/widget'

const name = (widget?: Widget | null): string => widget?.constructor.name ?? '-'

const causes = (widget: Widget, told: Trigger): Trigger[] => {
  const found: Trigger[] = []
  eachRelation(widget.port, (source, relation) => {
    if (triggerKey(relation.trigger) === triggerKey(told)) found.push(source)
  })
  return found
}

export class StoryContainer extends LogContainer {
  protected line(signal: Output): string {
    const { output } = signal.resource?.value as Heard
    const { trigger, target } = output.event
    const who = target instanceof Widget ? target : (target as Mother | null)?.widget
    const resource = output.resource
    const what = !resource ? '' : resource.value === undefined ? ` ${resource.type}` : ` ${resource.type} = ${text(resource.value)}`
    const told = target instanceof Widget ? causes(target, trigger) : []
    const did = (told.length ? told : [trigger]).map((t) => `${t.action.actor} ${triggerKey(t)}${what}`).join(' or ')
    return `${name(who)}: ${did}${told.length ? ` → ${triggerKey(trigger)}` : ''}`
  }
}
