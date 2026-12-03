import { Port } from 'core/types'
import { Widget } from 'core/widget'
import { HtmlContainer } from 'catalog/html/core/html-container'
import { Button } from 'catalog/html/ui/button'
import { actions as http } from 'catalog/services/core/types'
import { example } from 'catalog/example/types'
import { run } from 'catalog/example/layout/examples'
import { InvoiceExample } from 'catalog/math/equations/invoice/example'

const load = { action: http.load, state: 'verb' } as const

export class InvoicePage extends Widget {
  constructor(port: Port = {}) {
    super(new HtmlContainer(example, port), [
      { child: Button, port: run },
      { child: InvoiceExample, port: { trigger: load } },
    ], port)
  }
}
