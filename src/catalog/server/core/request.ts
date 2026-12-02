import { AsyncLocalStorage } from 'node:async_hooks'
import type { IncomingMessage, ServerResponse } from 'node:http'
import { Action } from 'core/types'
import { actions } from 'catalog/services/core/types'

export const requests = new AsyncLocalStorage<{ req: IncomingMessage, res: ServerResponse }>()

export const verbs: Record<string, Action> = { GET: actions.load }

export const current = (): { req: IncomingMessage, res: ServerResponse } => {
  const exchange = requests.getStore()
  if (!exchange) throw new Error('no request in course')
  return exchange
}
