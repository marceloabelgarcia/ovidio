import { Children } from 'core/mother'
import { Port, TypePart } from 'core/types'
import { Widget } from 'core/widget'
import { classList, HtmlContainer, text } from 'catalog/html/core'
import { released, show, viewContainer } from 'catalog/html/primitives'
import { flexCol } from 'catalog/html/containers'
import { Button, buttonPort } from 'catalog/html/widgets/button'
import { Log, logPort } from 'catalog/html/widgets/log'

export const run: TypePart = { name: 'run', type: 'run' }
export const result: TypePart = { name: 'result', type: 'result' }

const runWhenReleased: TypePart = {
  ...run,
  type: [released]
}

const showWhenResult: TypePart = {
  ...show,
  type: [result]
}

const tryLabel: TypePart = {
  name: 'try',
  type: [{ ...text, type: 'Probar' }]
}

const tryPort: Port = {
  ...buttonPort,
  input: tryLabel,
  relations: { ...buttonPort.relations, type: [runWhenReleased] }
}

const displayPort: Port = {
  ...logPort,
  trigger: { ...logPort.trigger, type: [showWhenResult] }
}

const benchClassList = {
  name: classList.name,
  type: [
    flexCol,
    { name: 'bench-class', type: 'p-3 bg-white rounded-box' }
  ]
} satisfies TypePart

export const benchContainer = {
  name: 'bench-container',
  type: [...viewContainer.type, benchClassList]
} satisfies TypePart

export class BenchContainer extends HtmlContainer {
  constructor(port: Port = {}) {
    super(benchContainer, port)
  }

  appendChildren(children: Children): Widget[] {
    return super.appendChildren([
      { child: Button, port: tryPort },
      ...children,
      { child: Log, port: displayPort },
    ])
  }
}
