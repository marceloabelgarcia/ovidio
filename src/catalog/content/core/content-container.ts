import { Mother } from 'core/mother'
import { noun } from 'core/resource'
import { Port, Trigger, TypePart } from 'core/types'

const parts = (part?: TypePart): TypePart[] => (Array.isArray(part?.type) ? part.type : [])

export class ContentContainer extends Mother {
  readonly name: string

  constructor(port: Port = {}) {
    super(port)
    this.name = noun(port)?.name ?? ''
  }

  append(_child: Mother): void {}

  protected values(): unknown[] {
    return parts(noun(this.port)).map((part) => this.widget?.parent?.get(part.name))
  }

  protected done(fact: Trigger, value: unknown): void {
    const widget = this.widget
    if (!widget) return
    widget.set(this.name, value)
    this.emit(fact, widget.ref(this.name))
  }
}
