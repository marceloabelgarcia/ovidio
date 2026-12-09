import { Port } from 'core/types'
import { noun } from 'core/resource'
import { Widget } from 'core/widget'
import { actions } from 'catalog/html/core/types'
import { InputContainer } from 'catalog/html/core/primitives/input'

export class Input extends Widget {
  constructor(port: Port = {}) {
    const name = noun(port)?.name
    // un solo port para el jefe y su lugar: el lugar escucha 'change' y lo cuenta 'changed'; el jefe lo avisa igual
    const identity = {
      name: actions.change.finished,
      type: [
        { name: actions.change.verb, type: actions.change.finished },
        // { name: actions.input.verb, type: actions.input.finished },
      ],
    }
    const relations = Array.isArray(port.relations?.type) ? port.relations.type : []
    const own = { ...port, relations: { name: 'relation', type: [identity, ...relations] } }
    const mother = new InputContainer(own)

    super(mother, [], own)

    if (name) {
      this.set(name, mother.value)
    }
  }
}
