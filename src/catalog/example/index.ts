import { Port } from 'core/types'
import { Widget } from 'core/widget'
import { RouterContainer, type Page } from 'catalog/html/navigation'
import { Index } from 'catalog/example/layout/basic'
import { Examples } from 'catalog/example/layout/examples'
import { home, html, math, services } from 'catalog/example/map'

export class Home extends Widget {
  constructor(port: Port = {}) {
    super(new RouterContainer(port), [
      { child: Index, port: { input: home } },
      { child: Examples, port: { input: html } },
      { child: Examples, port: { input: services } },
      { child: Examples, port: { input: math } },
    ] satisfies Page[], port)
  }
}
