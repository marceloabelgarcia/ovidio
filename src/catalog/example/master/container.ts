import { HtmlContainer } from 'catalog/html/core/html-container'
import { actions, narrative } from 'catalog/example/types'
import { Output } from 'core/types'
import type { Widget } from 'core/widget'

export class MasterContainer extends HtmlContainer {
  receive(output: Output, from: Widget | null = null): void {
    this.listen(output)
    super.receive(output, from)
  }

  distribute(output: Output, from: Widget | null): void {
    this.listen(output)
    super.distribute(output, from)
  }

  protected listen(output: Output): void {
    const widget = this.widget
    if (!widget || output.event.trigger.action === actions.narrate) return
    widget.set(narrative.name, output)
    this.emit({ action: actions.narrate, state: 'finished' }, widget.ref(narrative.name))
  }
}
