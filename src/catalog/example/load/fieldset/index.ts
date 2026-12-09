import { Port } from 'core/types'
import { Breakdown } from 'core/breakdown'
import { Widget } from 'core/widget'
import { address, example } from 'catalog/example/types'
import { MasterContainer } from 'catalog/example/master/container'
import { actions as http } from 'catalog/services/core/types'
import { Get } from 'catalog/services/fetch/get'
import { Fieldset } from 'catalog/html/widgets-legacy/fieldset'
import { Input } from 'catalog/html/widgets-legacy/input'
import { FieldsetContainer } from 'catalog/html/core/primitives/fieldset'

export class EditableFieldset extends Breakdown {
  static place = FieldsetContainer
  static leaf = Input
}

const load = { name: http.load.verb, type: http.load.verb }
const loaded = { name: http.load.verb, type: http.load.finished }
const loadWhenLoad = { name: load.name, type: [load] }
const showWhenLoaded = { name: 'show', type: [loaded] }

export class FieldsetExample extends Widget {
  constructor(port: Port = {}) {
    super(new MasterContainer({ name: 'element', type: [example] }, port), [
      { child: Get, port: { input: address, trigger: { name: 'trigger', type: [loadWhenLoad] } } },
      { child: Fieldset, port: { input: address, trigger: { name: 'trigger', type: [showWhenLoaded] } } },
      { child: EditableFieldset, port: { input: address, trigger: { name: 'trigger', type: [showWhenLoaded] } } },
    ], port)
  }
}
