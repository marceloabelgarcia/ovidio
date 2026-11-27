import { Action, TypePart } from 'core/types'

export const actions: { [key: string]: Action } = {
  /** verb 'load' = la orden · 'loading' = en curso · 'loaded' = terminado */
  load: {
    verb: 'load',
    actor: 'system',
    progress: 'loading',
    finished: 'loaded',
  },
  fail: {
    verb: 'fail',
    actor: 'system',
    progress: 'failing',
    finished: 'failed',
  },
}

/** El sustantivo de un fallo: el mensaje que viaja con 'failed'. */
export const error: TypePart = { name: 'error', type: 'string' }
