import { Mother } from 'core/mother'
import { eachRelation, noun } from 'core/resource'
import { Port, Trigger, TypePart } from 'core/types'

const parts = (part?: TypePart): TypePart[] => (Array.isArray(part?.type) ? part.type : [])

export const pipeContainer = { name: 'pipe-container', type: [] } satisfies TypePart

export class PipeContainer extends Mother {
  readonly name: string
  private readonly shape: TypePart[]

  constructor(place: TypePart, port: Port = {}) {
    super(port)
    const part = noun(port)
    this.name = part?.name ?? ''
    this.shape = parts(place).flatMap((slot) => parts(part).filter((choice) => choice.name === slot.name))
  }

  append(_child: Mother): void {}

  protected leaf(slot: TypePart): string | undefined {
    const part = this.shape.find((choice) => choice.name === slot.name)
    return typeof part?.type === 'string' ? part.type : undefined
  }

  protected bindRelations(): void {
    const sensed = new Set<string>()
    eachRelation(this.port, (source) => {
      if (sensed.has(source.name)) return
      sensed.add(source.name)
      this.sense(source)
    })
  }

  protected sense(_trigger: Trigger): void {}
}
