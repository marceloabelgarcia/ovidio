import { Mother } from 'core/mother'
import { noun } from 'core/resource'
import { Output, Port, TypePart } from 'core/types'
import { actions, error as failure } from 'catalog/services/core/types'

const methods: Record<string, string> = { load: 'GET' }

/**
 * Mother de red: su realidad no se ve, no tiene hijos que colgar.
 * Dentro de un layout HTML, HtmlContainer.append la ignora, pero el árbol
 * la conecta igual (su jefe, sus hermanos, la madre de arriba): emite y recibe execute.
 */
export class HttpContainer extends Mother {
  public readonly request: Request

  constructor(place: Request | TypePart, port: Port = {}) {
    super(port)
    if (place instanceof Request) {
      this.request = place
    } else {
      const [accept] = place.type as TypePart[]
      this.request = new Request(place.name, { headers: { accept: accept.type as string } })
    }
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
      const res = await fetch(new Request(this.request, { method: methods[action.verb] }))
      if (!res.ok) throw new Error(`${methods[action.verb]} ${res.url} → ${res.status} ${res.statusText}`)
      widget.set(name, await res.json())
      this.emit({ name: action.verb, type: action.finished }, widget.ref(name))
    } catch (error) {
      this.emit(
        { name: actions.fail.verb, type: actions.fail.finished },
        { type: failure.name, value: error instanceof Error ? error.message : String(error) },
      )
    }
  }
}
