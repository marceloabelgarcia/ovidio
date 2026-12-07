import { all, create } from 'mathjs'
import { Mother } from 'core/mother'
import { eachRelation, noun } from 'core/resource'
import { Action, Output, Port, Trigger, TypePart } from 'core/types'
import { actions } from './types'

type Operation = (...values: unknown[]) => unknown

const engines: Record<string, Record<string, unknown>> = {
  mathjs: create(all, { predictable: true }) as unknown as Record<string, unknown>,
}

export class MathContainer extends Mother {
  public readonly engine: Record<string, unknown>
  public readonly domain: string
  protected action?: Action
  protected operation?: Operation

  constructor(place: TypePart, port: Port = {}) {
    super(port)
    const [domain] = place.type as TypePart[]
    this.engine = engines[place.name] ?? {}
    this.domain = domain.type as string
    this.bindRelations()
  }

  append(_child: Mother): void {}

  async execute(output: Output): Promise<void> {
    const part = noun(this.port)
    const widget = this.widget
    if (!part || !widget || !Array.isArray(part.type)) return
    const { action, operation } = this
    if (!action || !operation) {
      const resource = output.resource
      if (resource && part.type.some((p) => p.name === resource.type)) widget.link(resource)
      return
    }
    const values = part.type.map((p) => widget.parent?.get(p.name))
    if (values.some((value) => typeof value !== this.domain)) {
      console.warn(`${action.verb} '${part.name}': only ${this.domain}`)
      return
    }
    this.emit({ name: action.verb, type: action.progress }, widget.ref(part.name))
    widget.set(part.name, await operation(...values))
    this.emit({ name: action.verb, type: action.finished }, widget.ref(part.name))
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
    if (this.action) return
    const operation = this.engine[trigger.name]
    const action = actions[trigger.name]
    if (typeof operation !== 'function' || !action) {
      console.warn(`engine has no '${trigger.name}'`)
      return
    }
    this.action = action
    this.operation = operation as Operation
  }
}
