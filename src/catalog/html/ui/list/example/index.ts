import { Port, TypePart } from 'core/types'
import { Widget } from 'core/widget'
import { HtmlContainer } from 'catalog/html/core/html-container'
import { actions } from 'catalog/html/core/types'
import { actions as http } from 'catalog/services/core/types'
import { Button } from 'catalog/html/ui/button'
import { List } from 'catalog/html/ui/list'
import { Get } from 'catalog/services/fetch/get'
import { addresses } from './types'

const content: TypePart = { name: 'shape', type: [
  { name: 'element', type: 'div' },
  { name: 'class', type: 'flex flex-col gap-2 p-2 flex-1 border border-red-500' },
] }

const load = { action: http.load, state: 'verb' } as const

export class ListDemo extends Widget {
  constructor(port: Port = {}) {
    super(new HtmlContainer(content, port), [
      {
        child: Button,
        port: { relations: [{ trigger: load, triggers: [{ action: actions.click, state: 'finished' }] }] },
      },
      { child: Get, port: { input: addresses, trigger: load } },
      { child: List, port: { input: addresses, trigger: { action: http.load, state: 'finished' } } },
    ], port)
  }
}
