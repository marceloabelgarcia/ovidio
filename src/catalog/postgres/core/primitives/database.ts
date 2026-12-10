import pg from 'pg'
import { PostgresContainer } from 'catalog/postgres/core/postgres-container'
import { Port, TypePart } from 'core/types'

const pools = new Map<string, pg.Pool>()

const open = (source: string): pg.Pool => {
  const known = pools.get(source)
  if (known) return known
  const url = process.env[source]
  if (!url) throw new Error(`${source} is not in the environment`)
  const created = new pg.Pool({ connectionString: url, max: 10, connectionTimeoutMillis: 5_000 })
  pools.set(source, created)
  return created
}

export class DatabaseContainer extends PostgresContainer {
  readonly source: string

  constructor(place: TypePart, port: Port = {}) {
    super(port)
    this.source = place.name
  }

  get pool(): pg.Pool {
    return open(this.source)
  }
}
