import { ChildProcess, spawn } from 'node:child_process'
import { Output, Port, Resource, Trigger, TypePart } from 'core/types'
import { Message } from 'catalog/process/core/types'
import { PipeContainer } from '~/pipetree/catalog/process/core/pipe-container'
import { actions } from '~/pipetree/catalog/process/core/types'

export const command = { name: 'command', type: 'string' } as const satisfies TypePart
export const processContainer = { name: 'process-container', type: [command] } as const satisfies TypePart
export { exited, spawned } from '~/pipetree/catalog/process/core/types'

export class ProcessContainer extends PipeContainer {
  readonly process: ChildProcess

  constructor(port: Port = {}) {
    super(processContainer, port)
    const [file, ...args] = (this.leaf(command) ?? '').split(' ').filter(Boolean)
    this.process = spawn(file, args, { stdio: ['inherit', 'inherit', 'inherit', 'ipc'] })
    this.bindRelations()
  }

  get value(): unknown {
    return this.process.exitCode ?? this.process.pid
  }

  execute(output: Output, action?: Trigger): void {
    if (!this.process.connected) return
    const message: Message = { trigger: action ?? output.event.trigger, resource: output.resource }
    this.process.send(message)
  }

  protected sense(trigger: Trigger): void {
    if (trigger.name in actions) {
      this.process.on(trigger.name, () => this.happen(trigger, { type: this.name, value: this.value }))
      return
    }
    this.process.on('message', (message: Message) => {
      if (message.trigger.name === trigger.name) this.happen(trigger, message.resource)
    })
  }

  private happen(trigger: Trigger, resource?: Resource): void {
    const widget = this.widget
    if (!widget) return
    if (!resource) {
      this.emit(trigger)
      return
    }
    widget.set(resource.type, resource.value)
    this.emit(trigger, widget.ref(resource.type))
  }
}
