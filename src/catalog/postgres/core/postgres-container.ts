import pg from 'pg'
import { Mother } from 'core/mother'
import { noun } from 'core/resource'
import { Output, Port, TypePart } from 'core/types'
import { actions, error as failure } from 'catalog/services/core/types'

const pools = new Map<string, pg.Pool>()

const pool = (source: string): pg.Pool => {
  const known = pools.get(source)
  if (known) return known
  const url = process.env[source]
  if (!url) throw new Error(`${source} is not in the environment`)
  const created = new pg.Pool({ connectionString: url, max: 10, connectionTimeoutMillis: 5_000 })
  pools.set(source, created)
  return created
}

export class PostgresContainer extends Mother {
  public readonly source: string
  public readonly query: string

  constructor(place: TypePart, port: Port = {}) {
    super(port)
    const [query] = place.type as TypePart[]
    this.source = place.name
    this.query = query.type as string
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
      const { rows } = await pool(this.source).query(this.query, [JSON.stringify(output.resource?.value ?? null)])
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
