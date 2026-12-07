import { Port, TypePart } from 'core/types'
import { Widget } from 'core/widget'
import type { Children } from 'core/mother'
import { noun } from 'core/resource'
import { actions } from 'catalog/html/core/types'
import { Button } from 'catalog/html/ui/button'
import { Display } from 'catalog/html/ui/display'
import { Input } from 'catalog/html/ui/input'
import { Label } from 'catalog/html/ui/label'
import { Link } from 'catalog/html/ui/link'
import { Slider } from 'catalog/html/ui/slider'
import { Toggle } from 'catalog/html/ui/toggle'
import { Panel } from 'catalog/html/ux/container/panel/container'
import { MasterContainer } from 'catalog/example/master/container'
import { track } from './types'

const changed = { name: actions.change.verb, type: actions.change.finished }

const content: TypePart = { name: 'div', type: [
  { name: 'class', type: 'flex flex-col gap-2 p-2 flex-1 border border-red-500' },
] }

const section = 'flex flex-col items-start gap-2 p-3 border border-amber-500'

type Declared = (new (port?: Port) => Widget) & { classes?: string[]; accepts?: string[] }

const pieces: Declared[] = [Button, Link, Input, Slider, Toggle, Display, Label]

const values = pieces.filter((P) => P.classes?.includes('value'))

const resonating = (part: TypePart) =>
  values.filter((P) => typeof part.type === 'string' && (P.accepts ?? []).includes(part.type))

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

class ByType extends Widget {
  constructor(port: Port = {}) {
    const parts = Array.isArray(track.type) ? track.type : []
    super(
      new Panel(`El control lo elige el type de cada parte de '${track.name}'`, section, port),
      parts.map((p) => ({ child: PartRow, port: { input: p } })),
      port,
    )
  }
}

export class WaitExample extends Widget {
  constructor(port: Port = {}) {
    super(new MasterContainer(content), [{ child: ByType, port: {} }], port)
  }
}
