import { Port, TypePart } from 'core/types'
import { Widget } from 'core/widget'
import { actions } from 'catalog/html/core/types'
import { Button } from 'catalog/html/ui/button'
import { Display } from 'catalog/html/ui/display'
import { Input } from 'catalog/html/ui/input'
import { MasterContainer } from 'catalog/example/master/container'
import { name, door } from 'catalog/services/fetch/get/example/types'
import { actions as form } from './triggers'

/** Cómo acomoda su HtmlContainer el contenido de la página (antes era ContentContainer). */
const content: TypePart = { name: 'div', type: [
  { name: 'class', type: 'flex flex-col gap-2 p-2 flex-1 border border-red-500' },
] }

export const formRoute: TypePart = { name: '/home/html/form', type: [
  { name: '📝', type: 'icon' },
  { name: 'Form', type: 'label' },
  { name: 'A button and inputs that follow each other on change', type: 'description' },
] }

/** Contenido del demo: button + inputs. */
export class DemoWidget extends Widget {
  constructor(port: Port = {}) {
    super(new MasterContainer(content), [
      {
        child: Button,
        port: {
          relations: [
            {
              trigger: { action: form.submit, state: 'finished' },
              triggers: [{ action: actions.click, state: 'finished' }],
            },
          ],
        },
      },
      {
        child: Input,
        port: {
          input: name,
          trigger: { action: actions.change, state: 'finished' },
        }
      },
      { child: Input, port: { input: door } },
      {
        child: Input,
        port: {
          input: name,
          trigger: { action: actions.change, state: 'finished' },
        },
      },
      {
        child: Display,
        port: {
          input: name,
          trigger: { action: actions.change, state: 'finished' },
        },
      },
    ], {
      // el contrato que le dio su padre se respeta; su relation propia se suma
      ...port,
      relations: [
        {
          trigger: { action: form.save, state: 'finished' },
          triggers: [{ action: form.submit, state: 'finished' }],
        },
        ...(port.relations ?? []),
      ],
    })
  }
}
