import { Port, TypePart } from 'core/types'
import { Widget } from 'core/widget'
import type { Child } from 'core/mother'
import { noun } from 'core/resource'
import { Button } from 'catalog/html/ui/button'
import { Label } from 'catalog/html/ui/label'
import { Container } from 'catalog/html/ux/container/container'
import { textType, titleType } from '../types'

// 2 · Desde el sustantivo: la card lee las partes de su sustantivo, y cada parte se vuelve
// la zona que la acepta (como las partes de Button y de Nav). Las zonas están escritas una vez;
// el contenido, y qué zonas aparecen, salen del sustantivo.

/** <h2 class="card-title">: acepta una parte de tipo título y muestra su name. */
class TitleZone extends Widget {
  static accepts = [titleType]

  constructor(port: Port = {}) {
    super(new Container('h2', 'card-title', port), [{ child: Label, port: { input: noun(port) } }], port)
  }
}

/** <p>: acepta una parte de tipo texto y muestra su name. */
class TextZone extends Widget {
  static accepts = [textType]

  constructor(port: Port = {}) {
    super(new Container('p', '', port), [{ child: Label, port: { input: noun(port) } }], port)
  }
}

/** <div class="card-actions">: una parte compuesta; cada parte suya es un Button. */
class ActionsZone extends Widget {
  constructor(port: Port = {}) {
    const part = noun(port)
    const parts = part && Array.isArray(part.type) ? part.type : []
    super(
      new Container('div', 'card-actions justify-end', port),
      parts.map((p) => ({ child: Button, port: { input: p } })),
      port,
    )
  }
}

/**
 * La zona de una parte: una hoja va a la zona que acepta su type; la compuesta, por su name,
 * porque su type es la lista de sus hijos. Una parte sin zona se descarta con un aviso.
 */
const zoneOf = (card: string, p: TypePart): Child[] => {
  if (Array.isArray(p.type)) {
    if (p.name === 'actions') return [{ child: ActionsZone, port: { input: p } }]
  } else {
    const leaf = p.type
    const Zone = [TitleZone, TextZone].find((Z) => Z.accepts.includes(leaf))
    if (Zone) return [{ child: Zone, port: { input: p } }]
  }
  console.warn(`card '${card}': ninguna zona acepta '${p.name}'`)
  return []
}

/** <div class="card-body">: una zona por cada parte de su sustantivo, en su orden. */
class ZonesBody extends Widget {
  constructor(port: Port = {}) {
    const part = noun(port)
    const parts = part && Array.isArray(part.type) ? part.type : []
    super(new Container('div', 'card-body', port), parts.flatMap((p) => zoneOf(part?.name ?? '', p)), port)
  }
}

/** <div class="card">: la misma caja; su sustantivo baja al cuerpo. */
export class NounCard extends Widget {
  constructor(port: Port = {}) {
    super(
      new Container('div', 'card bg-base-100 w-96 shadow-sm', port),
      [{ child: ZonesBody, port: { input: noun(port) } }],
      port,
    )
  }
}
