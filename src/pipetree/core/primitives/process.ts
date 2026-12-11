import { ChildProcess, spawn } from 'node:child_process'
import { Port, Trigger, TypePart } from 'core/types'
import { PipeContainer } from '~/pipetree/core/pipe-container'

export const command = { name: 'command', type: 'string' } as const satisfies TypePart
export const processContainer = { name: 'process-container', type: [command] } as const satisfies TypePart
export { exited, spawned } from '~/pipetree/core/types'

export class ProcessContainer extends PipeContainer {
  readonly process: ChildProcess

  constructor(port: Port = {}) {
    super(processContainer, port)
    const [file, ...args] = (this.leaf(command) ?? '').split(' ').filter(Boolean)
    this.process = spawn(file, args, { stdio: 'inherit' })
    this.bindRelations()
  }

  get value(): unknown {
    return this.process.exitCode ?? this.process.pid
  }

  protected sense(trigger: Trigger): void {
    this.process.on(trigger.name, () => {
      const widget = this.widget
      if (!widget) return
      widget.set(this.name, this.value)
      this.emit(trigger, widget.ref(this.name))
    })
  }
}
