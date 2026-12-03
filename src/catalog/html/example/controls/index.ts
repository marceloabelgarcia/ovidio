import { Port, TypePart } from 'core/types'
import { Widget } from 'core/widget'
import type { Child, Children } from 'core/mother'
import { noun } from 'core/resource'
import { actions } from 'catalog/html/core/types'
import { Button } from 'catalog/html/ui/button'
import { Display } from 'catalog/html/ui/display'
import { Input } from 'catalog/html/ui/input'
import { Label } from 'catalog/html/ui/label'
import { Link } from 'catalog/html/ui/link'
import { Slider } from 'catalog/html/ui/slider'
import { Toggle } from 'catalog/html/ui/toggle'
import { HtmlContainer } from 'catalog/html/core/html-container'
import { Panel } from 'catalog/html/ux/container/panel/container'
import { MasterContainer } from 'catalog/example/master/container'
import { cancel, label, menu, next, play, previous, rated, save, track } from './types'

// Experimentos de controls (2026-11-27). Cada sección prueba una posibilidad;
// lo que no sirva se borra. Todos los nombres son provisorios.
// Regla: todo widget extiende Widget; los lugares son los que ya existen (Panel, HtmlContainer):
// ninguno nuevo, ninguno que haga todo.

const changed = { action: actions.change, state: 'finished' } as const

/** Cómo acomodan sus Containers (antes eran Row y ContentContainer): en fila, y el contenido de la página. */
const row: TypePart = { name: 'div', type: [
  { name: 'class', type: 'flex flex-row gap-2 p-2 flex-1 border border-blue-500' },
] }
const content: TypePart = { name: 'div', type: [
  { name: 'class', type: 'flex flex-col gap-2 p-2 flex-1 border border-red-500' },
] }

export const controlsRoute: TypePart = { name: '/home/html/controls', type: [
  { name: '🎛', type: 'icon' },
  { name: 'Controls', type: 'label' },
  { name: 'One Button, controls chosen by type, classes and groups', type: 'description' },
] }

/** Una pieza con sus declaraciones: qué clasificaciones tiene y qué `type` acepta. */
type Declared = (new (port?: Port) => Widget) & { classes?: string[]; accepts?: string[] }

/** Las piezas que muestra este example. Viven en html/; acá solo se nombran. */
const pieces: Declared[] = [Button, Link, Input, Slider, Toggle, Display, Label]

/** Los controls que captan un valor: no es una lista aparte, sale de lo que cada pieza declara. */
const values = pieces.filter((P) => P.classes?.includes('value'))

/** El aspecto de una sección: el título (el label del Panel) arriba y sus hijos debajo. */
const section = 'flex flex-col items-start gap-2 p-3 border border-amber-500'

/** Un texto fijo: un Label cuyo sustantivo es ese texto (experimento: el name como texto visible). */
const text = (name: string): Child => ({ child: Label, port: { input: { name, type: label } } })

// 1 · Un solo Button: los distintos buttons salen de su sustantivo, no de clases.

class ButtonsRow extends Widget {
  constructor(port: Port = {}) {
    super(new HtmlContainer(row, port), [
      { child: Button, port: {} }, //               sin noun: el texto de siempre
      { child: Button, port: { input: cancel } }, // una hoja: un rótulo
      { child: Button, port: { input: menu } }, //   una parte: un ícono
      { child: Button, port: { input: save } }, //   dos partes: ícono + rótulo
      { child: Button, port: { input: rated } }, //  una parte que no acepta (un número): avisa y no la pinta
    ], port)
  }
}

export class Buttons extends Widget {
  constructor(port: Port = {}) {
    super(new Panel('1 · Un solo Button: el contenido sale de su sustantivo', section, port), [
      { child: ButtonsRow, port: {} },
    ], port)
  }
}

// 2 · El control lo elige el type de cada parte (accepts): resonancia exacta.

/** Los controls que aceptan el type de una parte. Puede haber más de uno: el orden de `pieces` decide cuál va primero. */
const resonating = (part: TypePart) =>
  values.filter((P) => typeof part.type === 'string' && (P.accepts ?? []).includes(part.type))

/** Un nivel por parte: todos los controls que la aceptan y un Display. Son hermanos: se sincronizan por 'changed'. */
class PartRow extends Widget {
  constructor(port: Port = {}) {
    const part = noun(port)
    const children: Children = part
      ? [
          ...resonating(part).map((P) => ({ child: P, port: { input: part, trigger: changed } })),
          { child: Display, port: { input: part, trigger: changed } },
        ]
      : []
    super(new Panel(`${part?.name} (${part?.type})`, 'flex flex-row items-center gap-3', port), children, port)
  }
}

export class ByType extends Widget {
  constructor(port: Port = {}) {
    const parts = Array.isArray(track.type) ? track.type : []
    super(
      new Panel(`2 · El control lo elige el type de cada parte de '${track.name}'`, section, port),
      parts.map((p) => ({ child: PartRow, port: { input: p } })),
      port,
    )
  }
}

// 3 · Clasificar: la clase (extends) y el array (classes).

/** De qué clase extiende: el padre directo de su prototipo. */
const parentOf = (P: Declared): string => Object.getPrototypeOf(P).name

/** Una grilla de Labels: cuatro columnas, primero los títulos y después una fila por pieza. */
class Pieces extends Widget {
  constructor(port: Port = {}) {
    const head = ['pieza', 'extends', 'classes', 'accepts']
    const rows = pieces.flatMap((P) => [
      P.name,
      parentOf(P),
      (P.classes ?? []).join(', '),
      (P.accepts ?? []).join(', ') || '—',
    ])
    super(new HtmlContainer({ name: 'div', type: [
      { name: 'class', type: 'grid grid-cols-4 gap-x-6 gap-y-1 text-sm' },
    ] }, port), [...head, ...rows].map(text), port)
  }
}

export class Classification extends Widget {
  constructor(port: Port = {}) {
    super(new Panel('3 · Clasificar: la clase y el array', section, port), [{ child: Pieces, port: {} }], port)
  }
}

// 4 · ¿Un contenedor de controls? Los mismos tres buttons en una fila y en un grupo: dos HtmlContainer con otra clase.

const player: Children = [
  { child: Button, port: { input: previous } },
  { child: Button, port: { input: play } },
  { child: Button, port: { input: next } },
]

class PlayerInRow extends Widget {
  constructor(port: Port = {}) {
    super(new HtmlContainer(row, port), player, port)
  }
}

/** El grupo es solo aspecto: el HtmlContainer dice cómo se ven sus hijos con su propia clase, sin tocarlos. */
class PlayerInGroup extends Widget {
  constructor(port: Port = {}) {
    super(new HtmlContainer({ name: 'div', type: [
      { name: 'class', type: 'join *:join-item' },
    ] }, port), player, port)
  }
}

export class Grouping extends Widget {
  constructor(port: Port = {}) {
    super(new Panel('4 · ¿Un contenedor de controls? En una fila y en un grupo', section, port), [
      { child: PlayerInRow, port: {} },
      { child: PlayerInGroup, port: {} },
    ], port)
  }
}

/** El contenido de la página /controls: una sección por experimento. */
export class ControlsDemo extends Widget {
  constructor(port: Port = {}) {
    super(new MasterContainer(content), [
      { child: Buttons, port: {} },
      { child: ByType, port: {} },
      { child: Classification, port: {} },
      { child: Grouping, port: {} },
    ], port)
  }
}
