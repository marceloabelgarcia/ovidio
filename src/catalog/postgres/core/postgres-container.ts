import pg from 'pg'
import { Mother } from 'core/mother'

export class PostgresContainer extends Mother {
  host?: PostgresContainer

  get pool(): pg.Pool {
    if (!this.host) throw new Error('no database hosts this place')
    return this.host.pool
  }

  append(child: Mother): void {
    if (child instanceof PostgresContainer) child.host = this
  }
}
