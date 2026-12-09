import { LogContainer } from 'catalog/html/core/primitives/log'
import type { Heard } from 'catalog/example/types'
import { eachRelation, eachTrigger, triggerKey } from 'core/resource'
import { Output, Trigger } from 'core/types'
import type { Mother } from 'core/mother'
import type { Widget } from 'core/widget'

const name = (widget?: Widget | null): string => widget?.constructor.name ?? '-'

export class WiringContainer extends LogContainer {
  protected line(signal: Output): string {
    const { call, output, from } = signal.resource?.value as Heard
    const level = (signal.event.target as Mother | null)?.widget
    const key = triggerKey(output.event.trigger)
    const subject = call === 'distribute' ? 'above' : name(from ?? level)
    const verb = call === 'distribute' ? 'orders' : !from ? 'emits' : from === output.event.target ? 'tells' : 'passes'
    const course = [`${subject} ${verb} ${key}`]
    if (!level) return course.join(' · ')
    const woken = level.children.filter((child) => {
      const keys: (string | undefined)[] = []
      eachTrigger(child.port, (source) => keys.push(triggerKey(source)))
      return child !== from && keys.includes(key)
    })
    course.push(woken.length ? `wakes ${woken.map(name).join(', ')}` : 'nobody waits')
    if (call === 'receive') {
      const exits: Trigger[] = []
      eachRelation(level.port, (source, sentence) => {
        if (triggerKey(source) === key) exits.push(sentence)
      })
      if (exits.length) course.push(`${name(level)} tells ${exits.map(triggerKey).join(', ')}`)
      else if (level.parent) course.push('up')
    }
    return course.join(' · ')
  }
}
