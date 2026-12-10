import { Mother } from 'core/mother'
import { noun } from 'core/resource'
import { Output, Port, TypePart } from 'core/types'
import { actions, error as failure } from 'catalog/services/core/types'
import { PostgresContainer } from 'catalog/postgres/core/postgres-container'

export class QueryContainer extends PostgresContainer {
  readonly query: string

  constructor(place: TypePart, port: Port = {}) {
    super(port)
    this.query = place.type as string
  }

  append(_child: Mother): void {}

  execute(output: Output): void {
    void this.exchange(output)
  }

  async exchange(output: Output): Promise<void> {
    const name = noun(this.port)?.name
    const widget = this.widget
    const action = actions[output.event.trigger.name]
    if (!name || !widget || !action) return

    this.emit({ name: action.verb, type: action.progress }, widget.ref(name))
    try {
      const { rows } = await this.pool.query(this.query, [JSON.stringify(output.resource?.value ?? null)])
      widget.set(name, rows)
      this.emit({ name: action.verb, type: action.finished }, widget.ref(name))
    } catch (error) {
      this.emit(
        { name: actions.fail.verb, type: actions.fail.finished },
        { type: failure.name, value: error instanceof Error ? error.message : String(error) },
      )
    }
  }
}
