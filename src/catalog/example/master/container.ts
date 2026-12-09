import { HtmlBreakdown } from 'catalog/html/core/html-container'
import { actions, narrative } from 'catalog/example/types'
import { Output } from 'core/types'
import type { Widget } from 'core/widget'

export class MasterContainer extends HtmlBreakdown {
  receive(output: Output, from: Widget | null = null): void {
    this.listen('receive', output, from)
    super.receive(output, from)
  }

  distribute(output: Output, from: Widget | null): void {
    this.listen('distribute', output, from)
    super.distribute(output, from)
  }

  protected listen(call: 'receive' | 'distribute', output: Output, from: Widget | null): void {
    const widget = this.widget
    if (!widget || output.event.trigger.name === actions.narrate.verb) return
    widget.set(narrative.name, { call, output, from })
    this.emit({ name: actions.narrate.verb, type: actions.narrate.finished }, widget.ref(narrative.name))
  }
}
