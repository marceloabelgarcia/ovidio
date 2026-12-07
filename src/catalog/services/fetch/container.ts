import { Output, Port, TypePart } from 'core/types'
import { noun } from 'core/resource'
import { HttpContainer } from 'catalog/services/core/http-container'
import { actions, error as failure } from 'catalog/services/core/types'

/** Mock del backend, fijo: un catálogo ordenado por TypePart (raíz → sus partes). */
const catalog: TypePart = { name: '/mock/catalog.json', type: [
  { name: 'accept', type: 'application/json' },
] }

/**
 * Transporte: pide el catálogo y entrega la entrada de su TypePart.
 * Hace con la red lo que InputContainer hace con el DOM:
 * escribe en la caja del widget y emite la caja.
 */
export class FetchContainer extends HttpContainer {
  /** Entrada del catálogo que pide: el name del TypePart de port.input. */
  readonly name: string

  constructor(port: Port = {}) {
    super(catalog, port)
    this.name = noun(port)?.name ?? ''
  }

  async entries(): Promise<Record<string, unknown>> {
    const res = await fetch(this.request)
    if (!res.ok) throw new Error(`GET ${res.url} → ${res.status} ${res.statusText}`)
    return res.json()
  }

  /** Un hermano emitió el trigger que espero: cargar. */
  execute(_output: Output): void {
    void this.load()
  }

  async load(): Promise<void> {
    const widget = this.widget
    if (!widget) return

    this.emit({ name: actions.load.verb, type: actions.load.progress }, widget.ref(this.name)) // 'loading'
    try {
      const entries = await this.entries()
      if (!(this.name in entries)) throw new Error(`'${this.name}' no está en el catálogo`)
      widget.set(this.name, entries[this.name]) // muta la caja: fuente única
      this.emit({ name: actions.load.verb, type: actions.load.finished }, widget.ref(this.name)) // 'loaded'
    } catch (error) {
      // el error es un evento, no estado: viaja en un recurso propio y sube hasta quien lo espere
      this.emit(
        { name: actions.fail.verb, type: actions.fail.finished }, // 'failed'
        { type: failure.name, value: error instanceof Error ? error.message : String(error) },
      )
    }
  }
}
