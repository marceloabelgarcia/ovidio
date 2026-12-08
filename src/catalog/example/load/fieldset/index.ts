import { Port } from 'core/types'
import { Breakdown } from 'core/breakdown'
import { Widget } from 'core/widget'
import { address, example } from 'catalog/example/types'
import { MasterContainer } from 'catalog/example/master/container'
import { actions as http } from 'catalog/services/core/types'
import { Get } from 'catalog/services/fetch/get'
import { Fieldset } from 'catalog/html/widget/fieldset'
import { Input } from 'catalog/html/widget/input'
import { FieldsetContainer } from 'catalog/html/containers/fieldset'

export class EditableFieldset extends Breakdown {
  static place = FieldsetContainer
  static leaf = Input
}

const load = { name: http.load.verb, type: http.load.verb }
const loaded = { name: http.load.verb, type: http.load.finished }

export class FieldsetExample extends Widget {
  constructor(port: Port = {}) {
    super(new MasterContainer({ name: 'element', type: [example] }, port), [
      { child: Get, port: { input: address, trigger: load } },
      { child: Fieldset, port: { input: address, trigger: loaded } },
      { child: EditableFieldset, port: { input: address, trigger: loaded } },
    ], port)
  }
}
