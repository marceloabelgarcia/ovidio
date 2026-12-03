import { Port } from 'core/types'
import { Widget } from 'core/widget'
import { RouterContainer } from 'catalog/html/ux/app/router/container'
import { Index } from 'catalog/example/layout/basic'
import { home, html, math, services } from 'catalog/example/map'
import { HtmlExamples } from 'catalog/html/example'
import { ServicesExamples } from 'catalog/services/example'
import { MathExamples } from 'catalog/math/example'

export class Home extends Widget {
  constructor(port: Port = {}) {
    super(new RouterContainer(port), [
      { child: Index, port: { input: home } },
      { child: HtmlExamples, port: { input: html } },
      { child: ServicesExamples, port: { input: services } },
      { child: MathExamples, port: { input: math } },
    ], port)
  }
}
