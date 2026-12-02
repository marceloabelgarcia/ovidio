import { Category, Example, route } from 'catalog/example/types'
import { fieldsetExample } from 'catalog/html/ui/fieldset/example'
import { listExample } from 'catalog/html/ui/list/example'
import { DemoWidget } from './form'
import { ControlsDemo } from './controls'
import { CardDemo } from './card'

const form: Example = { route: { name: '/html/form', type: route }, recipe: [{ child: DemoWidget }] }
const controls: Example = { route: { name: '/html/controls', type: route }, recipe: [{ child: ControlsDemo }] }
const card: Example = { route: { name: '/html/card', type: route }, recipe: [{ child: CardDemo }] }

export const html: Category = {
  route: { name: '/html', type: route },
  examples: [form, controls, card, fieldsetExample, listExample],
}
