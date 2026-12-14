import { Port, Trigger, TypePart } from 'core/types'
import { Children } from 'core/mother'
import { noun } from 'core/resource'
import { Widget } from 'core/widget'
import { HtmlContainer } from 'catalog/html/core/html-container'
import { text } from 'catalog/html/core/type-part'
import { example } from 'catalog/example/types'
import { Log } from 'catalog/html/widgets/log'
import { Text } from 'catalog/html/widgets/text'
import { Input, inputType } from './'
import { changed, inputClass, inputName, inputValue, numberType, placeholder, radioType, set } from 'catalog/html/core/primitives/field'
import { labelElement, radioElement } from 'catalog/html/core/primitives/radio'
import { Button, released } from 'catalog/html/widgets/button'

const load: Trigger = {
  name: 'load',
  type: 'load'
}

const loadWhenReleased: TypePart = {
  name: 'load',
  type: [released]
}

const buttonPort: Port = {
  input: {
    name: 'user',
    type: 'Cargar'
  },
  relations: { name: 'relation', type: [loadWhenReleased] }
}

const setWhenLoad = {
  name: set.name,
  type: [load]
}

const examplePort: Port = {
  input: {
    name: 'quantity',
    type: [
      { name: inputType.name, type: numberType.name },
      { name: placeholder.name, type: 'Cantidad' }
    ]
  },
  relations: { name: 'relation', type: [changed] },
  trigger: { name: 'trigger', type: [setWhenLoad] }
}

const showWhenChanged: TypePart = {
  name: 'show',
  type: [{ name: changed.name, type: changed.name }]
}
const showWhenLoad: TypePart = {
  name: 'show',
  type: [load]
}

const logPort: Port = {
  trigger: { name: 'trigger', type: [showWhenChanged, showWhenLoad] }
}

const commonPort: Port = {
  input: {
    name: 'common',
    type: [
      { name: 's', type: 'S' },
      { name: 'm', type: 'M' },
      { name: 'l', type: 'L' }
    ]
  },
  relations: { name: 'relation', type: [changed] }
}

const parts = (part?: TypePart): TypePart[] => (Array.isArray(part?.type) ? part.type : [])

const breakdown = (port: Port): Children =>
  parts(noun(port)).map((option) => ({
    child: RadioOption,
    port: { input: { name: noun(port)?.name ?? '', type: [option] }, relations: port.relations }
  }))

class RadioOption extends Widget {
  constructor(port: Port = {}) {
    const name = noun(port)?.name ?? ''
    const [option] = parts(noun(port))
    super(new HtmlContainer(labelElement, port), [
      {
        child: Input,
        port: {
          input: {
            name,
            type: [
              { name: inputType.name, type: radioType.name },
              { name: inputClass.name, type: radioType.name },
              { name: inputName.name, type: name },
              { name: inputValue.name, type: option?.name ?? '' }
            ]
          },
          relations: port.relations
        }
      },
      { child: Text, port: { input: { name: text.name, type: option?.type ?? '' } } }
    ], port)
  }
}

class Radio2 extends Widget {
  constructor(port: Port = {}) {
    super(new HtmlContainer(radioElement, port), breakdown(port), port)
  }
}

export class InputExample extends Widget {
  constructor(port: Port = {}) {
    super(new HtmlContainer({ name: 'element', type: [example] }, port), [
      { child: Button, port: buttonPort },
      { child: Input, port: examplePort },
      { child: Log, port: logPort },
      { child: Radio2, port: commonPort },
    ], port)
  }
}
