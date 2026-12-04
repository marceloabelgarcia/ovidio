import { Port, TypePart } from 'core/types'
import { Widget } from 'core/widget'
import type { Children } from 'core/mother'
import { actions } from 'catalog/html/core/types'
import { Button } from 'catalog/html/ui/button'
import { Panel } from 'catalog/html/ux/container/panel/container'
import { MasterContainer } from 'catalog/example/master/container'
import { example } from 'catalog/example/types'

export const released = { action: actions.click, state: 'finished' } as const

export const press: TypePart = { name: 'Press', type: 'label' }
export const cancel: TypePart = { name: 'Cancelar', type: 'label' }
export const menu: TypePart = { name: 'menu', type: [{ name: '☰', type: 'icon' }] }
export const save: TypePart = { name: 'save', type: [{ name: '💾', type: 'icon' }, { name: 'Guardar', type: 'label' }] }
export const rated: TypePart = { name: 'rated', type: [{ name: '★', type: 'icon' }, { name: 'volume', type: 'number' }] }

export const port: Port = { input: press, relations: [{ trigger: released, triggers: [released] }] }

const row = 'flex flex-row flex-wrap items-center gap-2 p-3 border border-amber-500'

const inputs: Children = [
  { child: Button, port: {} },
  { child: Button, port: { input: cancel } },
  { child: Button, port: { input: menu } },
  { child: Button, port: { input: save } },
  { child: Button, port: { input: rated } },
]

const relations: Children = [{ child: Button, port }]

class Inputs extends Widget {
  constructor(port: Port = {}) {
    super(new Panel('input', row, port), inputs, port)
  }
}

class Relations extends Widget {
  constructor(port: Port = {}) {
    super(new Panel('relations', row, port), relations, port)
  }
}

export class ButtonExample extends Widget {
  constructor(port: Port = {}) {
    super(new MasterContainer(example, port), [
      { child: Inputs },
      { child: Relations },
    ], port)
  }
}
