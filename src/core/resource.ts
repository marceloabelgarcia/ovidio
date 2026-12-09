import { Output, Port, Resource, Trigger, TypePart } from './types'

// Piezas del core. 'Resource' es solo la caja ({ type, value }): la crea la primitiva
// y todos los niveles apuntan a la misma.
// Son dos ejes: la cadena de matrices lleva los sucesos; las cajas guardan el valor.

/** Clave lógica de un trigger: la acción en ese estado (change + finished → 'changed'). */
export const triggerKey = (trigger?: Trigger): string | undefined =>
  typeof trigger?.type === 'string' ? trigger.type : undefined

/**
 * La única forma de armar la señal: el suceso (qué, cuándo, quién) más la referencia
 * a la caja, nunca una copia del valor. Viaja arriba con receive y abajo con execute.
 */
export const signal = (trigger: Trigger, target: unknown, resource?: Resource): Output => ({
  event: { trigger, time: new Date(), target },
  resource,
})

/** El sustantivo del port: su `input`, siempre un TypePart. Un port sin input no tiene sustantivo. */
export const noun = (port?: Port): TypePart | undefined => port?.input

const eachWord = (
  part: TypePart | undefined,
  fn: (source: Trigger, word: Trigger) => void,
): void => {
  const words = part?.type
  if (!Array.isArray(words)) return
  for (const word of words) {
    if (!Array.isArray(word.type)) continue
    const said = { name: word.name, type: word.name }
    for (const source of word.type) fn(source, said)
  }
}

/** Recorre port.relations: cada fuente que escucha (acción + forma), con la relation que la traduce. */
export const eachRelation = (
  port: Port,
  fn: (source: Trigger, sentence: Trigger) => void,
): void => eachWord(port.relations, fn)

export const eachTrigger = (
  port: Port,
  fn: (source: Trigger, action: Trigger) => void,
): void => eachWord(port.trigger, fn)

/**
 * Memoria de referencias por tipo (no valores): la fuente vive en la primitiva.
 * Los lugares escriben acá directamente (set) y después avisan: el valor no pasa por la matriz.
 */
export class Boxes {
  private readonly refs: Record<string, Resource> = {}

  /** Valor vivo: se lee de la caja, siempre el actual. */
  get(key: string): unknown {
    return this.refs[key]?.value
  }

  /** La caja misma (para pasarla en una señal). */
  ref(key: string): Resource | undefined {
    return this.refs[key]
  }

  /** Escribe en la caja; si no existe, la crea (este nivel es la primitiva). */
  set(key: string, value: unknown): void {
    const ref = this.refs[key]
    if (ref) ref.value = value
    else this.refs[key] = { type: key, value }
  }

  /** Apunta a una caja ajena. Asigna un puntero, no copia el valor. */
  link(ref: Resource): void {
    this.refs[ref.type] = ref
  }

  /** Toma las cajas de otro nivel que todavía no tiene. */
  adopt(other: Boxes): void {
    for (const ref of Object.values(other.refs)) {
      if (!this.refs[ref.type]) this.link(ref)
    }
  }
}
