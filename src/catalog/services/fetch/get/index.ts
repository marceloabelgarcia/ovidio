import { Port } from 'core/types'
import { noun } from 'core/resource'
import { Widget } from 'core/widget'
import { FetchContainer } from '../container'

/**
 * Primitiva de sistema: como Input, pero el valor llega del backend (actor 'system').
 * Crea la caja de su TypePart; FetchContainer la llena.
 * No decide cuándo cargar: espera su port.trigger (p. ej. la orden 'load' de un botón).
 */
export class Get extends Widget {
  constructor(port: Port = {}) {
    const name = noun(port)?.name

    super(new FetchContainer(port), [], port)

    if (name) this.set(name, undefined) // la caja nace acá
  }
}
