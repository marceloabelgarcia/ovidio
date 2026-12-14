# primitivas html: relevo

Estado al 2026-12-10, después de separar `primitives-legacy`.
Revisado contra context.md: el orden de las realidades, la frase de una primitiva, los tres cruces y el contrato.

## estado

| primitiva | realidad | cruce | la usa | calidad |
|---|---|---|---|---|
| view | aloja | ninguno, es estructura | Box, solo su contrato | sana. La clase `ViewContainer` no la usa nadie |
| inner | inner | ninguno, es contenido | Text, Html, los rótulos de Radio | sana |
| button | aloja (Text o Html) | trigger de nacimiento | Button, HtmlButton | sana. Le sobran un comentario y un `console.log` |
| field | hoja: termina el árbol | almacén: string, number | Input, las opciones de Radio | sana. `execute` sin probar |
| toggle | hoja: termina el árbol | almacén: boolean | Toggle | sana. `execute` sin probar; el nombre está pendiente |
| fieldset | aloja | ninguno, es estructura | options (el lugar de Radio), legacy | sana |
| label | aloja: su input y su texto | ninguno, es estructura | las opciones de Radio | sana |
| options | aloja: las opciones que cuelga su widget | almacén: un string elegido de una lista | Radio | sana. `execute` sin probar; por ahora solo el radio |
| app | base: cuelga el árbol en `#app` | ninguno | `main.ts` | sana |
| log | hoja | execute | Log, en todos los ejemplos | vieja. Por ahora es una herramienta |

"Sana" quiere decir tres cosas:
- Tiene su contrato: `xElement` y `xContainer` con `satisfies TypePart`.
- Toma el vocabulario de `type-part`.
- Hace un solo cruce, y su sensor está en la primitiva.

Lo de cada fila está probado en un ejemplo nuevo, en Chrome, salvo lo que la tabla marca como no probado.

## la raíz de los datos

Hay dos narrativas: la estructura, que es el contrato, y el valor, que es la caja.

### la estructura: cómo nace un contrato

1. `core/types`: `TypePart { name, type: string | TypePart[] }` y `Port { input, relations, trigger }`.
2. `html/core/type-part`: las palabras de html.
   - `string`: la raíz de toda hoja libre.
   - `text` y `html`: el contenido que lleva un inner.
   - `className`: la palabra del atributo de clase.
   - Los tags: `div`, `span`, `button`, `input`, `fieldset`, `label`. Algunos traen su clase fija.
   - `element`: el hueco que elige el tag.
3. `html/core/html-container`, `tag(contrato, elecciones)`. Las elecciones son los hijos del sustantivo del port.
   - Un hueco cuyo tipo es una lista es una elección; si nadie elige, queda la primera opción.
   - Un hueco cuyo tipo es un string es una hoja libre.
   - Lo que no está en el contrato se ignora.
4. La primitiva declara sus huecos (`fieldElement`, `inputClass`, `inputName`, `inputValue`, `placeholder`) y los junta en su contrato (`fieldContainer`). Field recibe el contrato de su widget: Input le suma `inputType` (`inputContainer`).
5. Un container hereda el contrato y le suma huecos: `boxContainer = [...viewContainer.type, boxClass]`.
6. El widget le da al port su vocabulario (`textPort`, `buttonPort`, `released`). Si hace falta, traduce un sustantivo simple al contrato. Por ejemplo, Text convierte `{ name, type: 'Hola' }` en `{ name, type: [{ text: 'Hola' }] }`.
7. El ejemplo escribe el port concreto: es el inner del catálogo.

### el valor: cómo nace una caja

1. La caja nace en la primitiva, la primera vez que lo físico habla. El sensor lee lo físico (`value`, `valueAsNumber`, `checked` o la opción marcada) y hace `widget.set(nombre, valor)`. `Boxes.set` crea la caja `{ type: nombre, value }`.
2. El nombre de la caja es el `name` del sustantivo del port. Es la única caja de esa primitiva.
3. La señal lleva la referencia a la caja, nunca una copia: `emit(trigger, widget.ref(nombre))`.
4. Cada nivel que la señal atraviesa enlaza esa misma caja (`receive` → `link`).
5. Cuando el nivel se monta, `adopt` no encuentra nada en las primitivas de almacén, porque su caja todavía no nació. Antes del primer hecho, nadie puede leerlas.
6. `execute`: le llega la caja de otro. Si tiene su nombre, la primitiva escribe lo físico y su propia caja.
7. El trigger de nacimiento (button) no lleva caja, porque lo físico no viaja.

## los ports

Qué lee cada primitiva de su port. Todos los ejemplos están tomados de los ejemplos del catálogo.

| primitiva | hijos del sustantivo | relations, su sensor | trigger, su execute |
|---|---|---|---|
| view | `element`: div (por defecto) o span | — | — |
| box | además, `class`: flex-col o flex-row | — | — |
| inner | `text` o `html` | — | — |
| button | — (la etiqueta va a su hijo Text o Html) | el evento del DOM que nombra la relation | — |
| field | `class`: input o radio; `name`, `value` y `placeholder`. Input le suma `type`: text, number, password o radio | `change` | la caja con su nombre → `value` |
| toggle | `class`: checkbox o toggle | `change` | la caja con su nombre → `checked` |
| fieldset | `element`: fieldset | — | — |
| label | `element`: label | — | — |
| options | las opciones: `{ name: valor, type: rótulo }`. El lugar y las opciones los da el widget: Radio elige fieldset y arma cada opción | `change` (sube desde las opciones) | la caja con su nombre → marca la opción |
| log | el `name`, si lo tiene, filtra qué caja muestra | — | cualquier trigger que diga el port |

```ts
{ name: 'quantity', type: [{ name: inputType.name, type: numberType.name }, { name: placeholder.name, type: 'Cantidad' }] }
{ name: 'dark', type: [{ name: toggleClass.name, type: toggle.name }] }
{ name: 'size', type: [{ name: 's', type: 'S' }, { name: 'm', type: 'M' }, { name: 'l', type: 'L' }] }
{ name: 'box', type: [{ name: boxClass.name, type: flexRow.name }] }
```

Lo que no es parejo:
- **Los hijos del sustantivo significan tres cosas distintas.** En view, box, field y toggle son atributos que elige el contrato. En inner son el contenido. En options son las opciones: `size = { name: 'size', type: [s, m, l] }` es un hueco con sus opciones, como `inputType`, y el radio deja elegir una. Por eso options no puede recibir atributos por el port: se mezclarían con sus opciones. Su lugar lo da el widget, como field con Input, y sus opciones también: options solo guarda.
- **El `name` del sustantivo solo es una caja en las primitivas de almacén.** En button el `name` es el actor (`user`). En view, box e inner no lo lee nadie.
- **Todas exportan su vocabulario.**
  - Button exporta `released`, `clicked`, `relations` y `buttonPort`.
  - Field y toggle ofrecen las palabras de sus tres canales: `change`, `changed` y `set`. Las dos sensan el mismo hecho y ejecutan la misma orden, así que esas palabras viven una sola vez en `html/core/types`, junto a los verbos, y cada primitiva las re-exporta. Sus ejemplos ya no las escriben a mano.

## los datos comunes

**Quién define cada palabra:**
- `core/types`: `TypePart`, `Port`, `Action { verb, actor, progress, finished }`, `Trigger`, `Resource`.
- `html/core/type-part`: `string`, `text`, `html`, `className`, `div`, `span`, `button`, `input`, `fieldset`, `label`, `element`, y `htmlContainer`, que no se usa.
- `html/core/types`: `actions` (input, click, change, todas con actor `user`); `change`, `changed` y `set`, las palabras que comparten las primitivas de almacén; y `sensing`, que solo usa el legacy.
- `catalog/example/types`: `example`, el div flex-col que hospeda a cada ejemplo.

**Repetidas o que chocan:**
- `click` está dos veces: en `html/core/types` y en `widgets/button`, con los mismos valores. El código nuevo no usa `actions.click`.
- `text` nombra dos cosas: un TypePart en `type-part` y una función de formato en `log.ts`.
- Varios atributos del input van escritos como literales: `'type'` (en Input y toggle), `'name'` y `'value'` (en field) y `'class'` (en log y en `example`). A `type-part` le falta la palabra del atributo `type` del input.
- `element.type` es la colección de elements que ofrece el core de html, y cada primitiva toma un recorte de ella (`viewElement`: div, span). Que el código no la lea como lista está bien: es el lenguaje, no un sobrante. Lo que todavía no es una relación es `className`, que sigue siendo una hoja libre (`type: string`) y no la colección de sus clases.
- Cuatro tags traen la clase fija en `type-part`: button, input, fieldset y label. Box y toggle, en cambio, eligen su clase por el contrato. La clase de fieldset trae dos colores de borde.

## lo que no cierra con context.md

- **Comentarios:** hay en `button.ts` y `html/core/types.ts`. En `html-container.ts`, la clase legacy `HtmlBreakdown` también tiene.
- **Debug:** quedan `console.log` en `button.sense` y en `log.execute`.
- **El ejemplo es el inner del catálogo, pero su lugar viene del árbol viejo:** todos los ejemplos nuevos se montan en `MasterContainer`, de `catalog/example/master`. Ese container emite `narrated` en cada `receive` y `distribute`.
- **El contrato se hereda, la clase no:** Box hereda el contrato de view, pero extiende `HtmlContainer`. `ViewContainer` queda sin uso.

## avances

- `3dd17b1`: inner separado de view; el orden de las realidades escrito en context.md.
- `05bbd46`: huecos del contrato con nombre: `viewElement`, `innerElement`, `boxClass`.
- `cdd6dbc`:
  - el contrato tipado con `satisfies` y `className`;
  - field como cruce de almacén;
  - button como trigger de nacimiento;
  - los tres cruces escritos en context.md.
- `03c703d`: toggle, el boolean con su contrato (checkbox o toggle); password en field.
- `e911cff` y `872a21e`: radio. El grupo guarda el valor, las opciones son estructura, y el form queda para quien lo use.
- `cb0dcbd`: sale `InputContainer`; lo reemplaza `FieldContainer`.
- `1bc7d53`: `primitives-legacy`, con dialog, form, link, nav, output, panel, router, slider y trail.
- `9060108`: app al contrato (`appElement`, `appContainer`); field y toggle cierran `append`, porque un input termina el árbol.
- `e784541`: sale `FieldContainer`; `InputContainer` suma `name`, `value` y `radio`, y se queda con el almacén de field.
- `a06a23c`: radio con breakdown en el ejemplo de input; el input elige su clase (input o radio).
- `80d7a1a`: `InputContainer` vuelve a llamarse `FieldContainer`, con el element input. El `type` pasa al widget Input, que le da a field su contrato.
- `992b497`: el radio con breakdown sale del ejemplo y pasa a `widgets/input/radio.ts` (`Radio2`), con su contrato: `radioContainer` (fieldset) y `labelElement` (label).
- `52de4d1`: sale el radio viejo: `RadioContainer`, el widget de `widgets/radio` y su ejemplo. `Radio2` pasa a llamarse `Radio`.
- `4849470`: la colección `sizes` (`{ name: 'value', type: 'S' }` por ítem) arma el radio del ejemplo de input.
- `e4553f7`: `Radio` extiende `Breakdown`: su lugar es el fieldset (`radioContainer`) y su hoja es `RadioOption`. Antes de desglosar, nombra cada ítem con el grupo (`{ name: 'sizes', type: 'S' }`), porque cada hoja recibe solo su parte.
- El radio sigue la línea de view, box, inner, text y html. `label` es palabra de `type-part`, y `label.ts` es su primitiva (`labelElement`, `labelContainer`, `LabelContainer`). `Radio` pasa a `widgets/radio` (index y example, con `sizes`): su lugar es `FieldsetContainer` (`static place`) y su hoja `RadioOption`, sobre `LabelContainer`.
- `ec21218`: lo anterior, con el map del grupo quitado.
- `Radio` respeta lo que hace un input: es un label con su `Input` radio y su texto, y su sustantivo es el campo (`{ name: 'size', type: [{ value: 'S' }] }`). Los hijos del sustantivo pasan al `Input` como elecciones. Sale `Breakdown`: las opciones llegarán por otro canal, y por ahora el ejemplo escribe tres radios estáticos.
- `fe085e9`: lo anterior. Se probó desglosar `sizes` con `Breakdown` y se descartó: por ahora ningún breakdown.
- `4d5afdb`: los tres radios salen del ejemplo a un widget propio, `Sizes`, que los aloja en un `FieldsetContainer`. RadioExample monta `Sizes` y el Log.
- El radio recibe el hueco entero: `size = { name: 'size', type: [s, m, l] }`, con `s = { name: 's', type: 'S' }` (value y rótulo). `OptionsContainer(place, port)` es la primitiva del string elegido de una lista: guarda la caja `size`, siente el `change` que sube de sus opciones y `set` marca la opción. Cada opción es label, un input con el contrato de field y `type` radio (`radioInput`) e inner. El lugar lo da el widget: `Radio` le pasa `radioContainer` (fieldset). Select sería la otra rama: lugar `select` y cada opción un `<option>`.
- `2512ec5`: lo anterior.
- Guardar y armar se separan. `OptionsContainer` solo guarda: lee el radio marcado entre sus controles (`fieldset.elements`), siente el `change` que sube y `set` marca. El widget `Radio` arma las opciones como hijos: `RadioOption` es un label con un `Input` (el contrato de Input, con type radio) y su `Text`. Cada opción recibe `{ name: 'size', type: [{ value: 's' }, { text: 'S' }] }`: el Input toma sus elecciones y el Text su rótulo.

## pendientes

En el orden que propongo:

1. **Decidir qué son los hijos del sustantivo cuando hay una lista.** Esto también lo necesita select.
2. **El lugar de los ejemplos:** que salga del catálogo nuevo (por ejemplo, un Box flex-col) en vez de `MasterContainer`.
3. **Probar `execute`** con un ejemplo donde un hermano escriba la caja. Por ejemplo, que Cargar lleve un valor.
4. **Limpiar:** los comentarios, los `console.log`, el `click` repetido, el `text` que choca y la palabra del atributo `type`.
5. **fieldset y label:** ya los prueba RadioExample. Queda decidir si son elecciones de view, porque son estructura sin comportamiento.
6. **select,** el siguiente del almacén.
7. **log:** cuando deje de ser herramienta.
