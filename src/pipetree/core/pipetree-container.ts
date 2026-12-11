import { readFileSync, readdirSync, statSync } from 'node:fs'
import { join, relative } from 'node:path'
import { Children, Mother } from 'core/mother'
import { noun } from 'core/resource'
import { Output, Port, Trigger, TypePart } from 'core/types'
import { Crossing, Offering, Piece, Reading, Verdict, offer, validate, validated } from '~/pipetree/core/types'

const isPart = (x: unknown): x is TypePart =>
  !!x && typeof x === 'object' && typeof (x as TypePart).name === 'string' &&
  (typeof (x as TypePart).type === 'string' || Array.isArray((x as TypePart).type))

const walk = (dir: string): string[] =>
  readdirSync(dir).flatMap((name) => {
    const path = join(dir, name)
    return statSync(path).isDirectory() ? walk(path) : path.endsWith('.ts') ? [path] : []
  })

const parts = (part?: TypePart): TypePart[] => (Array.isArray(part?.type) ? part.type : [])

const slots = (reading: Reading, piece: Piece): Set<string> => {
  const reality = `${piece.piece.split('/')[0]}/${piece.reality}/`
  return new Set(reading.words
    .filter((word) => word.piece.startsWith(reality) && word.piece.split('#')[1].endsWith('Container'))
    .flatMap((word) => parts(word.part).map((slot) => slot.name)))
}

export class PipetreeContainer extends Mother {
  readonly name: string
  private readonly routes: TypePart[]
  private readonly ready: Promise<Reading | undefined>

  constructor(port: Port = {}) {
    super(port)
    const part = noun(port)
    this.name = part?.name ?? ''
    this.routes = parts(part)
    this.ready = this.read()
  }

  append(_child: Mother): void {}

  async execute(output: Output, action?: Trigger): Promise<void> {
    if (action?.name !== validate.name) return
    const reading = await this.ready
    const widget = this.widget
    if (!reading || !widget) return
    widget.set(validated.name, this.validate(reading, output.resource?.value))
    this.emit(validate, widget.ref(validated.name))
  }

  private async read(): Promise<Reading | undefined> {
    await Promise.resolve()
    const widget = this.widget
    if (!widget) return undefined
    const reading: Reading = { words: [], pieces: new Map(), unread: [] }
    for (const route of this.routes) {
      if (typeof route.type !== 'string') continue
      for (const file of walk(route.type)) {
        const inside = relative(route.type, file).replace(/\.ts$/, '')
        const path = `${route.name}/${inside}`
        const [reality] = inside.split('/')
        try {
          const source = readFileSync(file, 'utf8')
          for (const [name, value] of Object.entries(await import(file))) {
            if (isPart(value)) {
              if (new RegExp(`\\bconst ${name}\\b`).test(source)) reading.words.push({ piece: `${path}#${name}`, part: value })
            } else if (typeof value === 'function' && source.includes(`class ${name} `))
              reading.pieces.set(value, { piece: `${path}#${name}`, reality })
          }
        } catch (error) {
          reading.unread.push({ piece: path, reason: (error as Error).message })
        }
      }
    }
    widget.set(this.name, reading)
    this.emit(offer, widget.ref(this.name))
    return reading
  }

  private validate(reading: Reading, value: unknown): Verdict {
    const children: Children = Array.isArray(value) ? value : []
    const offered: Offering[] = []
    const asked: Crossing[] = []
    const unread: { piece: string; reason: string }[] = []
    for (const { child, port } of children) {
      const piece = reading.pieces.get(child)
      if (!piece) {
        unread.push({ piece: child.name, reason: 'not in catalog' })
        continue
      }
      const part = noun(port)
      if (!part) continue
      offered.push({ box: part.name, piece: piece.piece })
      const choices = slots(reading, piece)
      for (const each of parts(part))
        if (!choices.has(each.name))
          asked.push({ box: each.name, type: typeof each.type === 'string' ? each.type : '', asker: piece.piece, offerers: [] })
    }
    const crossings = asked.map((ask) => ({
      ...ask,
      offerers: offered.filter((o) => o.box === ask.box && o.piece !== ask.asker).map((o) => o.piece),
    }))
    return { offered, crossings, unread }
  }
}
