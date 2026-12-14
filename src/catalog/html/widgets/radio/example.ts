import { Port, TypePart } from 'core/types'
import { Widget } from 'core/widget'
import { HtmlContainer } from 'catalog/html/core/html-container'
import { example } from 'catalog/example/types'
import { changed, inputValue } from 'catalog/html/core/primitives/field'
import { FieldsetContainer } from 'catalog/html/core/primitives/fieldset'
import { Log } from 'catalog/html/widgets/log'
import { Radio } from './'

const sizeS: Port = {
  input: {
    name: 'size',
    type: [{ name: inputValue.name, type: 'S' }]
  },
  relations: { name: 'relation', type: [changed] }
}

const sizeM: Port = {
  input: {
    name: 'size',
    type: [{ name: inputValue.name, type: 'M' }]
  },
  relations: { name: 'relation', type: [changed] }
}

const sizeL: Port = {
  input: {
    name: 'size',
    type: [{ name: inputValue.name, type: 'L' }]
  },
  relations: { name: 'relation', type: [changed] }
}

const showWhenChanged: TypePart = {
  name: 'show',
  type: [{ name: changed.name, type: changed.name }]
}

const logPort: Port = {
  trigger: { name: 'trigger', type: [showWhenChanged] }
}

class Sizes extends Widget {
  constructor(port: Port = {}) {
    super(new FieldsetContainer(port), [
      { child: Radio, port: sizeS },
      { child: Radio, port: sizeM },
      { child: Radio, port: sizeL },
    ], port)
  }
}

export class RadioExample extends Widget {
  constructor(port: Port = {}) {
    super(new HtmlContainer({ name: 'element', type: [example] }, port), [
      { child: Sizes },
      { child: Log, port: logPort },
    ], port)
  }
}
