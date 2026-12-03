import { Port, TypePart } from 'core/types'
import { Breakdown } from 'core/breakdown'
import { Widget } from 'core/widget'
import { example } from 'catalog/example/types'
import { MasterContainer } from 'catalog/example/master/container'
import { actions as http } from 'catalog/services/core/types'
import { Get } from 'catalog/services/fetch/get'
import { Fieldset } from 'catalog/html/ui/fieldset'
import { Input } from 'catalog/html/ui/input'
import { FieldsetContainer } from 'catalog/html/ux/form/fieldset/container'
import { address } from 'catalog/services/fetch/get/example/types'

export class EditableFieldset extends Breakdown {
  static place = FieldsetContainer
  static leaf = Input
}

export const fieldsetRoute: TypePart = { name: '/home/html/ui/fieldset', type: [
  { name: '🗂', type: 'icon' },
  { name: 'Fieldset', type: 'label' },
  { name: 'An address loaded by Get, shown and editable', type: 'description' },
] }

const load = { action: http.load, state: 'verb' } as const
const loaded = { action: http.load, state: 'finished' } as const

export class FieldsetExample extends Widget {
  constructor(port: Port = {}) {
    super(new MasterContainer(example, port), [
      { child: Get, port: { input: address, trigger: load } },
      { child: Fieldset, port: { input: address, trigger: loaded } },
      { child: EditableFieldset, port: { input: address, trigger: loaded } },
    ], port)
  }
}
