import { TypePart } from 'core/types'
import { formRoute } from 'catalog/html/example/form'
import { controlsRoute } from 'catalog/html/example/controls'
import { cardRoute } from 'catalog/html/example/card'
import { fieldsetRoute } from 'catalog/html/ui/fieldset/example'
import { listRoute } from 'catalog/html/ui/list/example'
import { getRoute } from 'catalog/services/fetch/get/example'
import { shopRoute } from 'catalog/services/core/example'
import { sqrtRoute } from 'catalog/math/operators/sqrt/example'
import { invoiceRoute } from 'catalog/math/equations/invoice/example'

export const html: TypePart = { name: '/home/html', type: [
  { name: '🧩', type: 'icon' },
  { name: 'Html', type: 'label' },
  { name: 'Widgets that paint the DOM', type: 'description' },
  formRoute,
  controlsRoute,
  cardRoute,
  fieldsetRoute,
  listRoute,
] }

export const services: TypePart = { name: '/home/services', type: [
  { name: '🔌', type: 'icon' },
  { name: 'Services', type: 'label' },
  { name: 'Requests to the backend', type: 'description' },
  getRoute,
  shopRoute,
] }

export const math: TypePart = { name: '/home/math', type: [
  { name: '∑', type: 'icon' },
  { name: 'Math', type: 'label' },
  { name: 'Operators and equations over numbers', type: 'description' },
  sqrtRoute,
  invoiceRoute,
] }

export const home: TypePart = { name: '/home', type: [
  { name: '🏠', type: 'icon' },
  { name: 'Home', type: 'label' },
  { name: 'Examples of each catalog', type: 'description' },
  html,
  services,
  math,
] }

export const root: TypePart = { name: '/', type: [
  { name: '🧪', type: 'icon' },
  { name: 'Lab', type: 'label' },
  home,
] }
