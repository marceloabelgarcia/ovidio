# relevamiento: lo que muestra el código

Estado al 2026-12-16 (commit `4eabca0`).

Esta hoja sale de leer el código, sin el conocimiento de las conversaciones. Describe lo que hay y los patrones que se repiten. Lo que no es parejo se marca con ⚠. Los juicios contra la filosofía van en el SKILL, no aquí.

## 1. Orden: las capas

```
src/core/                    gramática: Widget, Mother, Matrix, Boxes, Breakdown, types
src/core/type-part.ts        palabras sin frontera: string, number, relation, trigger (12-17)
src/catalog/html/core/       base de la frontera: html-container.ts (escribe las hojas del lugar: `class`, `text`, `html` y atributos), type-part.ts
src/catalog/html/primitives/ un archivo por primitiva (9): solo las que cruzan, más view (12-17)
src/catalog/html/containers/ box, showcase: contratos hechos con el de otra primitiva
src/catalog/html/widgets/<w>/index.ts    el widget y su port (9)
src/catalog/html/widgets/<w>/example.ts  su ejemplo y su página (7)
src/catalog/html/<capa>/index.ts         el index de cada capa: export * de sus piezas (12-17)
src/catalog/html/widgets/examples/       carpeta (12-18): index.ts junta los ejemplos; bench/ es la herramienta de prueba
src/catalog/market/          geografía sin DOM (12-18): core/market-container.ts, primitives/greet.ts, widgets/greet (index, example), widgets/examples/
src/catalog/services/core/index.ts       el index de la base de services (12-17)
src/catalog/html/example/    el tío de html: rutas, layout, panel, palabras que combinan
src/catalog/example/         el tío de las categorías: layout principal, header (puertas Html y Market), un router sin nombre que elige el mundo por el primer segmento, y market.ts: el lab de market con el layout de html (12-18)
src/catalog/services/        otra frontera (red), en la forma vieja y sin montar
src/app/main.ts              AppContainer + Examples
```

Cada capa importa solo hacia abajo: core ← html/core ← primitives ← containers ← widgets ← example ← catalog/example ← app. Desde afuera, por el index de la capa (`catalog/html/primitives`); adentro, directo.

- ⚠ La única flecha hacia arriba es `containers/showcase` → `widgets` (`Phrase`).

Entre carpetas hermanas de `widgets/`:
- `list` y `radio` importan `widgets/phrase`;
- `fieldset` y `radio` importan `widgets/input`;
- `radio` importa `widgets/fieldset` (`fieldsetContainer`);
- ⚠ son imports entre hermanos dentro de `widgets/`.

## 2. Qué tiene un archivo de primitiva

En casi todas, el mismo molde:

```ts
export const xElement   = { name: element.name, type: [tag] } satisfies TypePart
export const <hueco>    = { name: 'attr', type: string }      satisfies TypePart
export const xContainer = { name: 'x-container', type: [xElement, ...huecos] } satisfies TypePart
export class XContainer extends HtmlContainer {
  constructor(port: Port = {}) { super(xContainer, port) }
}
```

| primitiva | tag | huecos propios | sobrescribe | palabras que exporta |
|---|---|---|---|---|
| view | div; recibe su lugar. Son sus contratos, en sus widgets: phrase (span, h2, p, con `className`, `text`, `html`), link (a, `href`, `text`, `html`), fieldset, legend (`text`, `html`) y label | — | — | — |
| button | button | `text`, `html` | `bindRelations`, `sense` (click → released) | `released` |
| field | input | `inputClass`, `inputName`, `inputValue`, `placeholder` | `append` vacío, `sense`, `execute`, `value` | `changed`, `set`, `textType`… |
| list | ul | — | `append` (envuelve en li) | — |
| media | img (el widget Image le da su contrato, con `alt`) | `className`, `src` | `append` vacío, `bindRelations`, `sense` (load → loaded, error → failed) | `src`, `loaded`, `failed` |
| log | ol | — | `execute` | `show` |
| router | div | — | `appendChildren` (filtra por ruta) | — |
| options | (lo recibe) | (lo recibe) | `sense`, `execute` | — |
| app | div | — | constructor (cuelga en `#app`) | — |

Lo que no es parejo:
- ⚠ `field` y `options` reciben su contrato de afuera: `(place, port)`. Las demás lo fijan: `(port)`.
- ⚠ `log.ts` escribe su contrato con `: TypePart`. Las demás usan `satisfies TypePart`. `field.ts` usa `as const satisfies`.
- ⚠ `log.ts` exporta una función `text` que choca con la palabra `text` de type-part.
- ⚠ `log.ts` tiene un `console.log`.
- ⚠ `ViewContainer`, la clase, no la usa nadie: solo se usa el contrato `viewContainer`.

## 3. Qué tiene un archivo de widget

```ts
export const xPort = { input: { name: string, type: xContainer.type }, relations?, trigger? } satisfies Port
export class X extends Widget {
  constructor(port: Port = {}) { super(new XContainer(port), <hijos>, port) }
}
```

Tres formas de hijos:
- **Hoja, sin hijos:** Button, Link, Phrase y Legend (su contenido lo escribe la base), Image, Input, Log.
- **Hijos armados en el constructor:**
  - Fieldset: Legend + Input, con un `typeof` sobre el noun;
  - List: `items.map(...)`, un Phrase por ítem (`li > span`);
  - Radio: `options.map(...)`, y RadioOption (Input + Phrase) con `filter`.

El port del widget toma el contrato de su primitiva (`linkPort.input.type = linkContainer.type`, `buttonPort = { input: buttonContainer.type, relations }`) y hereda otros con spread: `fieldsetPort = { ...inputPort, input }`.

⚠ `Radio` no tiene ejemplo ni está montado. `options` y `label` solo los usa Radio.

## 4. Qué tiene un archivo de ejemplo

```ts
const <dato> = { name, type: [...] }                 // el sustantivo del ejemplo
const examplePort = { ...xPort, input: <dato> }      // el contrato importado, con la elección
export const xPage = { name: '<ruta>', type: [{ ...title, type: [text] }, { ...description, type: [text] }] }
export class XExample extends Widget {
  constructor(port) { super(new ExampleContainer(port), [ { child: X, port: examplePort } ], port) }
}
```

- Todos montan `ExampleContainer` y exportan su `xPage`.
- Los que el tío necesita escuchar exportan su contrato: `buttonExamplePort` (relations `submit`) e `inputExamplePort` (trigger).
- Cuando hace falta agrupar a sus protagonistas, el ejemplo arma un widget local sobre un container (`Buttons` sobre `BoxContainer` con `rowPort`).
- `fieldset/example.ts` tiene dos páginas (fieldset y breakdown). La de breakdown declara `EditableFieldset extends Breakdown`.

## 5. Containers que llevan widgets (los layouts)

Hay dos moldes:

**a) Contrato de clases propio** (6 veces: showcase, layout de html, layout principal, header, panel, main de html):

```ts
const xClassList = { name: classList.name, type: [flexCol|flexRow, { name: '<libre>', type: '<clases>' }] }
export const xContainer = { name: 'x-container', type: [...viewContainer.type, xClassList] }
export class XContainer extends HtmlContainer { constructor(port) { super(xContainer, port) } }
```

**b) Obreros fijos delante del hueco:** sobrescribe `appendChildren`:

```ts
appendChildren(children) { return super.appendChildren([ <fijos>, ...children ]) }
```

| container | fijos | dónde |
|---|---|---|
| ExampleContainer | Phrase título (`h2`), Phrase descripción (`p`) | html/containers/showcase |
| LayoutContainer | LeftPanel | html/example/layout.ts |
| MainLayoutContainer | Header | catalog/example/layout.ts |
| RouterContainer | (filtra los hijos) | html/primitives/router.ts |

Además hay containers de clases sin obreros fijos: HeaderContainer, LeftPanelContainer y HtmlMainContainer, cada uno en el archivo de su único widget.

⚠ El mismo molde de cinco líneas (lista de clases, contrato, clase) se repite seis veces, y solo cambian las clases.

## 6. Gramática: las palabras

**Forma de las palabras:**
- Un hecho (participio) es una hoja cuyo nombre y tipo coinciden: `released = { name: 'released', type: 'released' }`, `changed` igual.
- Un verbo con sus conjugaciones tiene al padre como sustantivo y a los hijos como formas:
  - `click = [press, released]` (button);
  - `change = [changing, changed]` (field).
- Una orden (infinitivo) que se ejecuta es un nombre con la lista vacía: `set = { name: 'set', type: [] }`, `show` igual. Se llena al usarla: `{ ...set, type: [load] }` quiere decir "hago set cuando llega load".
- Una frase del nivel se escribe con la misma forma: `loadWhenReleased = { ...load, type: [released] }` quiere decir "digo load cuando oigo released".
- `relation` y `trigger` son palabras vacías de `core/type-part`, y los ports las llenan: `relations: { ...relation, type: [...] }`, `trigger: { ...trigger, type: [...] }`.
- ⚠ `load` (html/example) se escribe como hecho (`{ name: 'load', type: 'load' }`), aunque es una orden.
- ⚠ En `services` quedan las palabras viejas: `Action { verb, actor, progress, finished }`, y triggers `{ name: verb, type: estado }`.

**Qué significa el `name` del noun en cada primitiva:**

| primitiva | `name` del noun |
|---|---|
| field, options | la caja (almacén) |
| log | el filtro: qué caja muestra |
| router, páginas | el segmento de la ruta |
| phrase, view, box, button, link, media | nadie lo lee |

**Hijos del noun:** son elecciones de huecos (`{ name: hueco, type: opción }`) o contenido (`{ ...text, type: 'Hola' }`). En Radio son las opciones (`{ name: 's', type: 'S' }`).

**Noun y caja son dos cosas:**
- El noun es `port.input`, un TypePart. Se lee una sola vez, al nacer, y decide el lugar.
- La caja es un valor en vida. Vive en las `Boxes` del widget, y la señal lleva una referencia `{ type: nombre, value }`, nunca una copia.
- La forma `{ apple: [{ text: 'Manzana' }] }` de conocimiento (12-16) es la del valor que viaja en una caja, no la de un noun.

## 7. Flujos que corren hoy en el laboratorio

1. **Cargar:**
   - Button siente `click` y emite `released`, sin caja.
   - Su relation dice `load`.
   - En la madre de HtmlMain, HtmlPages espera `set ← load`. El router lo pasa a InputExample, que lo baja a Input.
   - ⚠ Ahí no pasa nada: `load` no trae caja, y `FieldContainer.execute` vuelve si la caja no es la suya. La traducción de `load` a un `set` con caja es del tío que combina (12-15) y todavía no existe. Comprobado con la sonda: el campo queda igual.
   - El Log hace `show ← load`.
2. **Editar un campo:**
   - Field siente `change`, escribe su caja y emite `changed`.
   - Sin relation que lo traduzca, sube nivel a nivel (la "opción a" del core) hasta HtmlMain, donde lo muestra el Log.
   - En el ejemplo de fieldset, otro hermano espera `set ← changed` y copia el valor.
3. **Botón de ejemplo:** `released` → relation `submit` → sube hasta el Log.

Para que una orden baje, cada nivel intermedio declara el `trigger`: HtmlPages y luego InputExample (`trigger: port.trigger`).

**Cómo viaja una caja:**
- Hoy solo emiten con caja Field (`changed`) y Options. Button emite sin caja.
- La señal sube por las madres hasta la primera que tiene una salida (la "opción a"). Ahí se vuelve orden y baja a los hijos que la declaran en su `trigger`, nivel por nivel.
- Por eso una caja llega a un hermano o a un pariente lejano, si cada nivel intermedio declara el `trigger`.
- El router monta un solo hijo por ruta: una caja no puede venir de otra página.
- Los hijos nacen una sola vez, en el constructor del widget (`appendChildren`). Un `Child` recibe solo su `port`. Nada nace en vida: de ahí sale la decisión abierta de las listas vivas.

## 8. Datos

- **Estructura:** páginas (`xPage`), clases (`flexRow`), puertas (`phraseDoor = [href, text]`) y marcas (`brand = [class, text]`).
- **Datos que fluyen:** `address → street → name, door`, `city`, `fruits → apple → text`, `sizes`.
- **Recursos en `public/`:**
  - `public/mock/catalog.json`, que lo pide el FetchContainer viejo;
  - `public/images/landscape.png`;
  - `public/icons/home.svg`.

## 9. Código dinámico dentro del catálogo

| dónde | qué |
|---|---|
| html-container (base) | `parts`, `given`, `choose`, `fill`, `tag` (`find`, `map`, `filter`) |
| router | `split`, `filter` por segmento |
| list | `items.map` |
| radio | `options.map`, `choices.filter` |
| options | `find` y `forEach` sobre los inputs |
| fieldset | `typeof part.type === 'string'` |
| varios | `noun(port)?.name ?? ''` |

## 10. Restos

- `html-container.ts`:
  - la clase `HtmlBreakdown`, marcada "no utilizar", sin uso, con comentarios;
  - comentarios en `bindRelations` y `sense`.
- `type-part.ts`: `htmlContainer`, sin uso.
- `core/types.ts`:
  - `dancing`, `childDancing` y `sentence`, sin uso;
  - `Verb`, `Action` y `Event`, que solo usa services.
- `core/mother/breakdown.ts`: `BreakdownMother`, que solo usa `HtmlBreakdown`.
- `services/`:
  - comentarios;
  - `Action`;
  - `place instanceof Request`;
  - no está montado en ningún ejemplo.
- `scripts/verify/`: importan cosas que ya no existen (`HtmlBreakdown`, `TriggerRelation`) y esperan rutas viejas (`/math`, `/services`). Hoy no sirven.
- Clases fijas en type-part: `button` lleva `btn btn-primary`. `fieldset` lleva dos colores de borde (`border-base-300 border-green-500`). `ol` lleva el estilo del log.
