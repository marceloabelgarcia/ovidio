import type { Route } from 'catalog/html/navigation'

export const buttonRoute: Route = { name: '/home/html/widget/button', type: [
  { name: '🔘', type: 'icon' },
  { name: 'Button', type: 'label' },
  { name: 'A Button with a Label; the click tells released', type: 'description' },
] }

export const displayRoute: Route = { name: '/home/html/widget/display', type: [
  { name: '🖥', type: 'icon' },
  { name: 'Display', type: 'label' },
  { name: 'A View of the TypePart that arrives by port', type: 'description' },
] }

export const textRoute: Route = { name: '/home/html/widget/text', type: [
  { name: '🔤', type: 'icon' },
  { name: 'Text', type: 'label' },
  { name: 'A View of a text', type: 'description' },
] }

export const htmlRoute: Route = { name: '/home/html/widget/html', type: [
  { name: '🏷', type: 'icon' },
  { name: 'Html', type: 'label' },
  { name: 'A View of a clean html', type: 'description' },
] }

export const labelRoute: Route = { name: '/home/html/widget/label', type: [
  { name: '🔖', type: 'icon' },
  { name: 'Label', type: 'label' },
  { name: 'A View of a label', type: 'description' },
] }

export const cardRoute: Route ={ name: '/home/html/card', type: [
  { name: '🃏', type: 'icon' },
  { name: 'Card', type: 'label' },
  { name: 'A daisy card, written by hand and broken down from its TypePart', type: 'description' },
] }

export const tellRoute: Route = { name: '/home/html/tell', type: [
  { name: '🗣', type: 'icon' },
  { name: 'Tell', type: 'label' },
  { name: 'Each primitive tells its own sentence: released, changed', type: 'description' },
] }

export const waitRoute: Route = { name: '/home/html/wait', type: [
  { name: '⏳', type: 'icon' },
  { name: 'Wait', type: 'label' },
  { name: 'Siblings wait for changed; the control is chosen by the type of each part', type: 'description' },
] }

export const formRoute: Route = { name: '/home/html/form', type: [
  { name: '📝', type: 'icon' },
  { name: 'Form', type: 'label' },
  { name: 'A button and inputs that follow each other on change', type: 'description' },
] }

export const fieldsetRoute: Route = { name: '/home/html/widget/fieldset', type: [
  { name: '🗂', type: 'icon' },
  { name: 'Fieldset', type: 'label' },
  { name: 'An address loaded by Get, shown and editable', type: 'description' },
] }

export const listRoute: Route = { name: '/home/html/widget/list', type: [
  { name: '📋', type: 'icon' },
  { name: 'List', type: 'label' },
  { name: 'Addresses loaded by Get, a fieldset for each one', type: 'description' },
] }

export const getRoute: Route = { name: '/home/services/fetch/get', type: [
  { name: '📥', type: 'icon' },
  { name: 'Get', type: 'label' },
  { name: 'An address and a zip from the mock catalog; the zip is missing', type: 'description' },
] }

export const shopRoute: Route = { name: '/home/services/core', type: [
  { name: '🛒', type: 'icon' },
  { name: 'Shop', type: 'label' },
  { name: 'Products requested from the local server', type: 'description' },
] }

export const sqrtRoute: Route = { name: '/home/math/operators/sqrt', type: [
  { name: '√', type: 'icon' },
  { name: 'Sqrt', type: 'label' },
  { name: 'Square root of a number loaded by Get', type: 'description' },
] }

export const invoiceRoute: Route = { name: '/home/math/equations/invoice', type: [
  { name: '🧾', type: 'icon' },
  { name: 'Invoice', type: 'label' },
  { name: 'Tax and total of a price, both loaded by Get', type: 'description' },
] }

export const html: Route = { name: '/home/html', type: [
  { name: '🧩', type: 'icon' },
  { name: 'Html', type: 'label' },
  { name: 'Widgets that paint the DOM', type: 'description' },
  buttonRoute,
  displayRoute,
  textRoute,
  htmlRoute,
  labelRoute,
  cardRoute,
  tellRoute,
  waitRoute,
  formRoute,
  fieldsetRoute,
  listRoute,
] }

export const services: Route = { name: '/home/services', type: [
  { name: '🔌', type: 'icon' },
  { name: 'Services', type: 'label' },
  { name: 'Requests to the backend', type: 'description' },
  getRoute,
  shopRoute,
] }

export const math: Route = { name: '/home/math', type: [
  { name: '∑', type: 'icon' },
  { name: 'Math', type: 'label' },
  { name: 'Operators and equations over numbers', type: 'description' },
  sqrtRoute,
  invoiceRoute,
] }

export const home: Route = { name: '/home', type: [
  { name: '🏠', type: 'icon' },
  { name: 'Home', type: 'label' },
  { name: 'Examples of each catalog', type: 'description' },
  html,
  services,
  math,
] }

export const root: Route = { name: '/', type: [
  { name: '🧪', type: 'icon' },
  { name: 'Lab', type: 'label' },
  home,
] }
