import { Mother } from 'core/mother'
import { eachRelation, triggerKey } from 'core/resource'
import { Output, Port, Trigger } from 'core/types'
import type { Widget } from 'core/widget'
import { Message } from 'catalog/process/core/types'

export class ParentContainer extends Mother {
  constructor(port: Port = {}) {
    super(port)
    this.bindRelations()
  }

  append(_child: Mother): void {}

  receive(output: Output, from: Widget | null = null): void {
    super.receive(output, from)
    if (this.widget?.parent) return
    const key = triggerKey(output.event.trigger)
    eachRelation(this.port, (source, sentence) => {
      if (triggerKey(source) !== key) return
      const message: Message = { trigger: sentence, resource: output.resource }
      process.send?.(message)
    })
  }

  protected bindRelations(): void {
    const sensed = new Set<string>()
    eachRelation(this.port, (source) => {
      if (sensed.has(source.name)) return
      sensed.add(source.name)
      this.sense(source)
    })
  }

  protected sense(trigger: Trigger): void {
    process.on('message', (message: Message) => {
      const widget = this.widget
      if (!widget || message.trigger.name !== trigger.name) return
      if (!message.resource) {
        this.emit(trigger)
        return
      }
      widget.set(message.resource.type, message.resource.value)
      this.emit(trigger, widget.ref(message.resource.type))
    })
  }
}
