import { Port } from 'core/types'
import { Widget } from 'core/widget'
import { noun } from 'core/resource'
import { Fieldset } from 'catalog/html/ui/fieldset'
import { Container } from 'catalog/html/ux/container/container'

// 3 · Con Fieldset: la misma caja y, adentro, el Fieldset del catálogo con el sustantivo.
// Breakdown arma un nivel por parte: un <fieldset> por cada parte compuesta, con su name de
// leyenda, y un Display por cada hoja. Display muestra el valor que le llega, no el name: sin
// un valor, las hojas quedan vacías.

/** <div class="card">: la caja, con el desglose de su sustantivo adentro. */
export class FieldsetCard extends Widget {
  constructor(port: Port = {}) {
    super(
      new Container('div', 'card bg-base-100 w-96 shadow-sm', port),
      [{ child: Fieldset, port: { input: noun(port) } }],
      port,
    )
  }
}
