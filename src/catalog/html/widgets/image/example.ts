import { Port, TypePart } from 'core/types'
import { Widget } from 'core/widget'
import { ExampleContainer, description, title } from 'catalog/html/containers/showcase'
import { alt, src } from 'catalog/html/primitives/image'
import { className, html } from 'catalog/html/core/type-part'
import { Inner, innerPort } from 'catalog/html/widgets/inner'
import { Image, imagePort } from './'

const landscape: TypePart = {
  name: 'landscape',
  type: [
    { name: className.name, type: 'w-80 rounded-box' },
    { ...src, type: '/images/landscape.png' },
    { ...alt, type: 'Un paisaje' }
  ]
}

const homeFile: TypePart = {
  name: 'home',
  type: [
    { name: className.name, type: 'size-8' },
    { ...src, type: '/icons/home.svg' },
    { ...alt, type: 'Inicio' }
  ]
}

const homeInline: TypePart = {
  name: 'home',
  type: [
    { name: className.name, type: 'text-primary' },
    {
      ...html,
      type: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11 12 4l9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/></svg>'
    }
  ]
}

export const imagePage: TypePart = {
  name: 'image',
  type: [
    { ...title, type: [{ ...html, type: '<h2>Image</h2>' }] },
    { ...description, type: [{ ...html, type: '<p>Una imagen, un icono como archivo y el mismo icono en línea.</p>' }] }
  ]
}

export class ImageExample extends Widget {
  constructor(port: Port = {}) {
    super(new ExampleContainer(port), [
      { child: Image, port: { ...imagePort, input: landscape } },
      { child: Image, port: { ...imagePort, input: homeFile } },
      { child: Inner, port: { ...innerPort, input: homeInline } },
    ], port)
  }
}
