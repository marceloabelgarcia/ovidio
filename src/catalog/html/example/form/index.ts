import { Port, TypePart } from 'core/types'
import { Widget } from 'core/widget'
import { actions } from 'catalog/html/core/types'
import { Button } from 'catalog/html/widget/button'
import { Output } from 'catalog/html/widget/output'
import { Input } from 'catalog/html/widget/input'
import { MasterContainer } from 'catalog/example/master/container'
import { name, door } from 'catalog/example/types'
import { actions as form } from './triggers'

/** Cómo acomoda su HtmlContainer el contenido de la página (antes era ContentContainer). */
const content: TypePart = { name: 'div', type: [
  { name: 'class', type: 'flex flex-col gap-2 p-2 flex-1 border border-red-500' },
] }

/** Contenido del demo: button + inputs. */
export class DemoWidget extends Widget {
  constructor(port: Port = {}) {
    super(new MasterContainer({ name: 'element', type: [content] }), [
      {
        child: Button,
        port: {
          relations: [
            {
              trigger: { name: form.submit.verb, type: form.submit.finished },
              triggers: [{ name: actions.click.verb, type: actions.click.finished }],
            },
          ],
        },
      },
      {
        child: Input,
        port: {
          input: name,
          trigger: { name: actions.change.verb, type: actions.change.finished },
        }
      },
      { child: Input, port: { input: door } },
      {
        child: Input,
        port: {
          input: name,
          trigger: { name: actions.change.verb, type: actions.change.finished },
        },
      },
      {
        child: Output,
        port: {
          input: name,
          trigger: { name: actions.change.verb, type: actions.change.finished },
        },
      },
    ], {
      // el contrato que le dio su padre se respeta; su relation propia se suma
      ...port,
      relations: [
        {
          trigger: { name: form.save.verb, type: form.save.finished },
          triggers: [{ name: form.submit.verb, type: form.submit.finished }],
        },
        ...(port.relations ?? []),
      ],
    })
  }
}
