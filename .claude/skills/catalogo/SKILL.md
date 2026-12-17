---
name: catalogo
description: Construir o cambiar piezas del catálogo de ovidio (src/catalog) en cualquiera de sus fronteras (html, services, math, postgres…). Cubre primitivas, containers, widgets, ejemplos, páginas, rutas, layouts y las palabras (relations, trigger). Usar siempre que se cree, mueva o corrija algo en src/catalog o en src/app, o cuando se traiga una geografía vieja.
---

# construir el catálogo de ovidio

ovidio no es una web: es un core con un catálogo. Lo que se construye tiene que fortalecer la gramática, no hacer andar una demo.

Las reglas tienen fecha porque se fueron descubriendo y muchas veces se volvió atrás. **Siempre vale la más nueva.**

## 0. Antes de tocar nada

1. Leer `conocimiento.md` entero. Es la lista cronológica de cómo tiene que ser y cómo no.
   Después, `respaldo.md`: los cinco principios de los que salen las reglas. Con sus preguntas se decide lo que las reglas no cubren.
2. Leer `git status` y los archivos que se van a tocar.
   - Si el usuario está trabajando en un archivo, sus errores son adrede: no se listan.
   - Se toca solo el archivo que el usuario nombra.
3. Si el pedido trae un concepto nuevo, se nombra y se espera (ver la sección 5). Si es catálogo fiel (una primitiva o un widget con los moldes de abajo), se hace.
4. Comprobar la base: `git log --oneline -1` es el commit que se espera, y existen `src/catalog` y `.claude/skills/catalogo`. Si no, se para: se trabaja sobre otra cosa.
5. **Relevar lo que hay.** Se construye reutilizando, así que antes de decidir la pieza se mira el catálogo, en este orden, y se lee solo lo que cada paso pide:
   1. **Quién lo usa.** Los imports y los consumidores dicen el contrato que se espera: los nombres, los huecos y qué opción eligen.
   2. **Qué existe.** En `relevamiento.md` (el índice del código de hoy) se busca si una primitiva, un container o un widget ya hace esa parte. Si existe, se usa.
   3. **El vecino de la misma familia.** Es el que se copia (fidelidad al código, sección 2).
   4. **La base, solo si el molde no alcanza.** Por ejemplo, cómo `HtmlContainer` elige una opción o pinta una clase.

   Sale una lista mínima, en tres partes:
   - lo que se reutiliza;
   - lo que falta construir, cada pieza con su molde;
   - lo que es elección libre, porque nada de lo leído lo decide (las clases visuales, el dato de un ejemplo). Se elige lo mínimo, se marca provisional y se informa. No es falla.

   Con esa lista se sigue en la sección 1.

## 1. Qué pieza es

Se pregunta en este orden:

1. **¿Cruza una frontera?** Toca el DOM, un evento, la red, una librería o la base de datos.
   - Sí: es una **primitiva**, en `catalog/<frontera>/primitives/<p>.ts`. Hace un solo cruce:
     - almacén: el valor entra y sale de la caja; en el port es `input`;
     - trigger: un hecho de la realidad entra a la cadena; en el port es `relations`;
     - execute: una orden sale a la realidad; en el port es `trigger`.

     El sensor va en la primitiva, nunca en la base.
   - Si la frontera no existe, su base va en `catalog/<frontera>/core/`, y sus palabras en `catalog/<frontera>/core/type-part.ts`. Las palabras sin frontera (`string`, `number`, `relation`, `trigger`) viven en `src/core/type-part.ts`.
2. **¿Es un contrato hecho con el contrato de otra primitiva, sin cruce nuevo** (otras clases, otros huecos)?
   - Si se reutiliza: es un **container**, en `catalog/<frontera>/containers/<c>/index.ts`.
   - Si tiene un solo consumidor: va en el archivo de ese consumidor (por ejemplo `HeaderContainer` en `header.ts`).
3. **¿Combina primitivas o widgets con una responsabilidad propia?** Es un **widget**, en `widgets/<w>/index.ts`: `extends Widget` y nada más.
4. **¿Es un caso de uso?**
   - Es el **ejemplo**, en `widgets/<w>/example.ts`, al lado de su pieza.
   - Si combina hermanos, va al tío (`<frontera>/example/`).
   - Si combina fronteras, va a `catalog/example/`.
5. **¿Es un lugar con obreros fijos y un hueco para los hijos** (un layout)? Es un container que sobrescribe `appendChildren` (molde D).

Un widget reutilizable que nació en un ejemplo se muda después al catálogo.

## 2. Moldes

Se copian estos, que salen del código sano. Los nombres que ponga yo son provisionales y se dicen como tales.

**El index de la capa** (✔ 12-17). Cada pieza nueva se suma con una línea al index de su capa: `export * from './x'` en `primitives/index.ts`, `containers/index.ts` o `widgets/index.ts`. Cada ejemplo nuevo, en `widgets/examples.ts`: `export * from './x/example'`. Es parte del molde: no es motivo de parar. Si TypeScript dice que un nombre ya se exporta, es una palabra duplicada en la capa (sección 3).

**Fidelidad al código** (✔ 12-16). El molde es la forma general. Si el código vecino de la misma familia la escribe distinto (`: TypePart` o `satisfies`, un `append`, la indentación, cómo se nombra), gana el código: se copia el vecino, no el molde.

### A. Palabras (en la primitiva que cruza, o en `<frontera>/core/type-part.ts` si las comparten)

```ts
const changing: TypePart = { name: 'changing', type: 'changing' }
export const changed: TypePart = { name: 'changed', type: 'changed' }
const change: TypePart = { name: 'change', type: [changing, changed] }
export const set = { name: 'set', type: [] } as const satisfies TypePart
```

- Un hecho es una hoja con nombre igual a su tipo.
- Un verbo es un padre con sus conjugaciones.
- Una orden va vacía, y se llena al usarla.

Al usarlas:

```ts
const loadWhenReleased: TypePart = { ...load, type: [released] }
const setWhenLoad: TypePart = { ...set, type: [load] }
relations: { ...relation, type: [loadWhenReleased] }
trigger: { ...trigger, type: [setWhenLoad] }
```

- `loadWhenReleased` quiere decir "el nivel dice load cuando oye released".
- `setWhenLoad` quiere decir "ejecuto set cuando llega load".

### B. Primitiva

```ts
export const xElement = { name: element.name, type: [tag] } satisfies TypePart
export const attr = { name: 'attr', type: string } satisfies TypePart
export const xContainer = { name: 'x-container', type: [xElement, attr] } satisfies TypePart

export class XContainer extends HtmlContainer {
  constructor(port: Port = {}) {
    super(xContainer, port)
  }
}
```

- Si el tag es nuevo, se suma a `html/core/type-part.ts` y a la lista de `element`. Es parte del molde, aunque el pedido no nombre ese archivo: no es motivo de parar.
- Los nombres salen del concepto de la primitiva, que es el nombre de su archivo, no del tag: en `media.ts` va `mediaElement` y `mediaContainer`, aunque el tag sea `img`.
- Una primitiva es una familia: la condición que comparten sus elementos (su cruce y sus palabras). Un elemento que no aloja no es primitiva por sí mismo: es un contrato de su familia, que vive en el widget y se pasa como lugar. Así son `Input` (`new FieldContainer(inputContainer, port)`) e `Image` (`new MediaContainer(imageContainer, port)`).
- Lo que no cruza no es primitiva: es un contrato de view, que vive en su widget y se pasa como lugar, con el molde de arriba sin la clase: `new ViewContainer(linkContainer, port)`. Así son Phrase, Link, Legend, Fieldset y el label de Radio (12-17). Una primitiva nueva solo nace con un cruce nuevo.
- Los huecos que usa una sola primitiva o un solo contrato (`src`, `href`) se declaran y exportan en ella o en el widget del contrato. El hueco de un solo recorte va en el contrato que lo elige (`alt` en `Image`, como `inputType` en `Input`). Van a `<frontera>/core/type-part.ts` solo cuando los comparten varias.
- Si solo aloja, sin huecos ni cruce, el contrato es `[xElement]` y nada más, como `labelContainer` y `fieldsetContainer`.
- Si el elemento admite contenido (texto o html), su contrato suma `text, html` al final: `[buttonElement, text, html]`, `[linkElement, href, text, html]`. La base los escribe al nacer, como `class`. Un lugar con contenido no aloja hijos (12-17).
- `append(_child: Mother): void {}` lo llevan las primitivas que no alojan hijos por el árbol: las de un elemento que en HTML no admite hijos (`field` es un `input`; `media`, mientras su recorte sea solo `img`). Las demás no lo sobrescriben. Decide la realidad del elemento (12-17).
- Si cruza, sobrescribe solo `bindRelations`/`sense` (hecho) o `execute` (orden), como `ButtonContainer`, `FieldContainer` y `LogContainer`.

### C. Container de clases (o contrato heredado)

```ts
const xClassList = { name: classList.name, type: [flexCol, { name: 'x-class', type: '<clases>' }] } satisfies TypePart
export const xContainer = { name: 'x-container', type: [...viewContainer.type, xClassList] } satisfies TypePart
export class XContainer extends HtmlContainer {
  constructor(port: Port = {}) { super(xContainer, port) }
}
```

- La lista de un contrato significa todo.
- La lista de un hueco significa elegir uno: elige el noun, y si no elige, vale la primera opción.
- `classList` pone todas sus clases.
- Para elegir una clase, el hueco se llama `className.name`: solo con ese nombre la base lo pinta como clase, y con otro lo pone de atributo. Sus opciones son hojas `{ name, type: '<clases>' }`, que también sirven sueltas dentro de una `classList`:

  ```ts
  export const optionA = { name: 'option-a', type: '<clases>' } satisfies TypePart
  const xClass = { name: className.name, type: [optionA, optionB] } satisfies TypePart
  export const xContainer = { name: 'x-container', type: [...viewContainer.type, xClass] } satisfies TypePart
  ```

  Quien lo usa elige por nombre: `{ name: xClass.name, type: optionB.name }`. El orden de las opciones decide qué vale si nadie elige: si el código no lo muestra, es elección libre (sección 0, paso 5).

### D. Container con obreros fijos (layout)

```ts
export class XLayoutContainer extends HtmlContainer {
  constructor(port: Port = {}) { super(xLayoutContainer, port) }

  appendChildren(children: Children): Widget[] {
    return super.appendChildren([
      { child: Fijo, port: { ...fijoPort, input: dato } },
      ...children,
    ])
  }
}
```

- Los obreros fijos se escriben uno por uno, estáticos.
- Si un obrero fijo muestra una parte del noun de quien usa el layout, el layout la toma en `appendChildren` con `parts(noun(this.port))`, por orden: el orden de las partes es el contrato de su página. Cada parte llega al obrero envuelta con su palabra, y con la etiqueta y la clase que elige el layout:

  ```ts
  appendChildren(children: Children): Widget[] {
    const [firstPart] = parts(noun(this.port))
    return super.appendChildren([
      { child: Fijo, port: { ...fijoPort, input: { name: word.name, type: [wordElement, wordClass, ...parts(firstPart)] } } },
      ...children,
    ])
  }
  ```

  Leer el noun propio en `appendChildren` es parte del molde, no código en lo declarativo (la regla de la sección 3 es para el constructor).
- El hueco es `...children`.
- Para ordenar a los hijos, quien lo usa pone otro container como único hijo.

### E. Widget

```ts
export const xPort = {
  input: { name: string, type: xContainer.type },
  relations: { ...relation, type: [hecho] },
  trigger: { ...trigger, type: [orden] },
} satisfies Port

export class X extends Widget {
  constructor(port: Port = {}) {
    super(new XContainer(port), [], port)
  }
}
```

- Un lugar con contenido (Button, Link, Legend, Phrase) no lleva hijos: el `text` o el `html` llegan en su noun y los escribe la base, porque su contrato los lista. Si una frase necesita su propia etiqueta o clase dentro de otro lugar, es un hijo Phrase (`span`, `h2`, `p`): `{ child: Phrase, port: { ...phrasePort, input: dato } }`.
- El port toma el contrato de su primitiva (`input: { name: string, type: linkContainer.type }`) y hereda otros con spread: `{ ...inputPort, input }`.

### F. Ejemplo y su página

```ts
const dato: TypePart = { name: 'quantity', type: [{ name: inputType.name, type: numberType.name }] }
const examplePort: Port = { ...xPort, input: dato }

export const xPage: TypePart = {
  name: '<ruta>',
  type: [
    { ...title, type: [{ ...text, type: 'X' }] },
    { ...description, type: [{ ...text, type: 'Qué muestra.' }] },
  ],
}

export class XExample extends Widget {
  constructor(port: Port = {}) {
    super(new ExampleContainer(port), [{ child: X, port: examplePort }], port)
  }
}
```

- El dato llega ya con su forma: ningún widget lo traduce.
- Si el tío tiene que escuchar algo de este ejemplo, se exporta su contrato (`xExamplePort`), nunca palabras sueltas.
- Si el ejemplo dice algo propio que el tío escucha, son tres piezas:
  - la palabra es un hecho, una hoja con nombre igual a su tipo (molde A): `const said = { name: 'said', type: 'said' }`;
  - la frase que la dispara va en el port del hijo: `relations: { ...xPort.relations, type: [{ ...said, type: [hecho] }] }`;
  - el contrato que se exporta lleva la hoja: `export const xExamplePort = { relations: { ...relation, type: [said] } } satisfies Port`.

  La relation solo traduce frases (type lista) y el trigger del tío solo oye hechos (type string): la misma palabra no sirve para las dos cosas. Si el consumidor espera una palabra propia, exportar el hecho del hijo tal cual anda, pero no es fiel.
- Montarlo en el laboratorio es otro pedido. Cuando se pide, son dos líneas:
  - en `html/example/index.ts`, `{ child: XExample, port: { input: xPage } }` dentro de `HtmlPages`, importando `XExample` y `xPage` de `catalog/html/widgets/examples`;
  - en `leftpanel.ts`, una puerta `xDoor = { name, type: [{ ...href, type: '/html/x' }, { ...text, type: 'X' }] }` y su `Link`.

## 3. Nunca

- **El core.** No se toca `src/core` sin un pedido explícito.
- **El port.** No lleva claves que no sean `input`, `trigger` y `relations`.
- **Las piezas:**
  - Un widget no extiende nada que no sea `Widget`.
  - Un container no extiende otro container que no sea la base de su frontera.
  - Nada de `static` de clasificación (`classes`, `accepts`).
- **Código en lo declarativo.** Widgets, containers y ejemplos no llevan:
  - `map`, `filter`, `find` ni `forEach`;
  - `typeof`, `Array.isArray` ni `instanceof`;
  - `const` ni `this.set` dentro del constructor.

  Se asume que el port se respeta.
- **Lugares sueltos.** Nada de `new HtmlContainer(...)` fuera de `core`: se usa o se crea la primitiva o el container que corresponde.
- **TypeParts:**
  - Una const no lleva nietos: cada nivel más hondo es otra const. La excepción es la página del molde F: título y descripción llevan su `text` adentro.
  - Nunca `{ name: 'shape' }`: siempre padre e hijo.
- **Tipos y estilo:**
  - Nada de comentarios, `console.*`, `any`, `@ts-ignore`, ni tipos condicionales o mapeados.
  - El código siempre en inglés.
- **Primitivas:**
  - Nunca sienten en la base.
  - Nunca deciden solas cuándo actuar.
  - Ninguna lleva un `form` adentro.
- **Orden:**
  - Una geografía (cada primera carpeta de `catalog`, menos `example`) es un mundo cerrado: importa solo de sí misma y de `core`. El tío `catalog/example` es el único que junta geografías, y `core` no importa de `catalog`. Lo controla ESLint (`boundaries/dependencies`).
  - No se importa de una carpeta hermana; sí de sobrinas.
  - Desde afuera de una capa (`core`, `primitives`, `containers`, `widgets`) se importa por su index: `catalog/html/primitives`, nunca `catalog/html/primitives/button`. Los ejemplos de widgets, por `catalog/html/widgets/examples`. Adentro de la capa se importa directo (`catalog/html/widgets/phrase`, `./x`), nunca por su propio index: sería un ciclo. Lo controla ESLint (`no-restricted-imports`).
  - Los imports van en el orden inductivo: `core`, `<frontera>/core`, `primitives`, `containers`, `widgets`, `example`, `catalog/example` y al final `./`. Lo arregla `npx eslint src --fix`.
  - Nada de duplicar una palabra: lo repetido va a un lugar simétrico y visible.
- **Clases:**
  - Nada de selectores para dar clases a los hijos (`[&>span]:…`): cada lugar pone sus clases.
- **Inventos.** Nada de traductores en widgets (`wrap`, `said`, `translate`) ni de helpers nuevos en `HtmlContainer`.

## 4. Anti-moldes: existen, pero no se copian

Están en el código como deuda o como borrador. Copiarlos cuela la violación. Cuando todavía no hay molde sano, no se inventa uno: se para (sección 5).

| dónde | qué no copiar | en su lugar |
|---|---|---|
| `widgets/list/index.ts` | `items.map(...)` y `Array.isArray` en el constructor | sin molde: son las listas vivas (sección 5) |
| `widgets/radio/index.ts` | `options.map`, `choices.filter` y `noun(port)?.name ?? ''` | sin molde: Radio está por sanar |
| `widgets/fieldset/index.ts` | `typeof part.type === 'string'` | el port se respeta: se lee una sola forma |
| `primitives/options.ts` | `find` y `forEach` sobre los inputs ("options no debería tener el find") | sin molde todavía |
| `primitives/log.ts` | `console.log` y la función `text`, que choca con la palabra | sin console; para pintar, el molde B con `execute` |
| `core/html-container.ts` | `HtmlBreakdown` y sus comentarios | nada: es un resto |
| `services/` | `Action`, palabras `{ name: verbo, type: estado }`, comentarios y `place instanceof Request` | palabras con el molde A; un cruce por primitiva |
| `scripts/verify/` | está roto | `check.mjs` y `probe.mjs` |

## 5. Parar y preguntar

Se nombra el concepto, se muestra un ejemplo mínimo de cada opción y se pregunta en prosa. Nunca un menú.

Se para cuando:
- el cambio toca `src/core`, `HtmlContainer` (sus helpers o su forma de leer el noun), o la configuración;
- aparece algo que el core o la base tendrían que leer, o una clave, un mecanismo o un nombre nuevo de concepto;
- el pedido choca con una regla de `conocimiento.md`: se cita la regla con su fecha y se pregunta si cambia;
- hay que decidir algo marcado como `?` en `conocimiento.md` o en `geografias.md`. Hoy:
  - la "opción a" del core;
  - dónde vive el ejemplo de una frontera invisible;
  - las listas vivas: List sin `map` y List que se llena en vida son la misma decisión, porque los hijos solo nacen en el constructor. Las salidas y su estado están en `conocimiento.md`, tema 4;
  - si una primitiva puede pintar nodos sin contrato propio (`document.createElement('li')`, como Log);
  - el plugin de iconos;
  - los moldes de clases repetidos (6 veces);
  - si los widgets pueden importar la carpeta de un widget hermano. Hoy lo hacen (`list` y `radio` importan `phrase`; `fieldset` y `radio`, `input`; `radio`, `fieldset`), y la regla de no importar hermanas se dijo para ejemplos. Un ejemplo que necesita otro widget del catálogo no lo duplica en un widget local: lo combina el tío, o se pregunta.
  - cuántos casos muestra un ejemplo: Link muestra uno y Button dos (texto y html). Mientras no se decida, se copia al vecino más cercano y se dice.
  - cómo se nombra el contrato cuando el archivo y la clase que fijan los consumidores no coinciden (`showcase/` y `ExampleContainer`). Hoy el contrato lleva el nombre del archivo (`showcaseContainer`).
  - que un container importe un widget (showcase importa `Phrase`) o una carpeta hermana (`flexCol` de `containers/box`). Hoy lo hacen. Con los index, el día que un widget importe un container se arma un ciclo `containers` → `widgets` → `containers`.
- el pedido obliga a tocar un archivo que no nombra (por ejemplo, mover una palabra compartida a `<frontera>/core/type-part.ts`). Sumar el tag nuevo de la primitiva que se construye no cuenta: es el molde B;
- el ejemplo necesita una fuente de datos que no existe (nadie emite la caja que hace falta).

## 6. Verificar

Todo se hace en otra carpeta y otro puerto. Nunca se toca el servidor de desarrollo del usuario (5173).

```bash
node .claude/skills/catalogo/check.mjs --changed          # reglas mecánicas sobre lo que no tiene commit
node .claude/skills/catalogo/check.mjs --since <hash>     # lo cambiado desde un commit (su hash, no su mensaje), con commits incluidos
npx eslint src                                            # fronteras y orden de imports; --fix ordena
npx tsc --noEmit -p .
npx vite build --outDir <scratchpad>/dist --emptyOutDir
node_modules/.bin/vite preview --outDir <scratchpad>/dist --port 5199 --strictPort >/dev/null 2>&1 & echo $! > <scratchpad>/preview.pid
node .claude/skills/catalogo/probe.mjs http://localhost:5199/html/<ruta> 5
kill $(cat <scratchpad>/preview.pid)
```

Antes de levantar el preview, mirar que el puerto esté libre (`ss -ltn | grep :5199`). Con `--strictPort`, si está ocupado vite sale callado y la sonda lee el build de otro hilo.

**La sonda** imprime el árbol de `#app` hasta la profundidad pedida, el log (`ol li`) y los errores de consola. Después de la profundidad acepta pasos, que hace en orden antes de imprimir:
- `fill:<selector>=<texto>`: escribe en el primero que encuentra y dispara `input` y `change`;
- `click:<selector>`: hace clic en el primero;
- `read:<selector>`: lee todos (el valor si es un campo; si no, el texto).

```bash
node .claude/skills/catalogo/probe.mjs http://localhost:5199/html/input 0 'fill:input=7' 'click:button' 'read:input' 'read:ol li'
```

Un comportamiento en vida se verifica con pasos, no solo con el árbol.

Lo que trae el dato tiene que verse: con `read:` se busca en la página un texto del noun o de la página (`read:h2` da el título). Un lugar que no pinta su dato compila y no da errores, y solo así se nota. Para ver un ejemplo entero alcanza una profundidad de 12.

Si corre más de un hilo a la vez, cada uno usa su propio puerto de preview y su `PROBE_PORT` (el puerto de depuración de Chrome; por defecto 9335).

**El verificador:**
- Mira solo `src/catalog`. Si dice "nada cambió en src/catalog", su 0 no revisó nada.
- Sin `--changed` muestra toda la deuda. Con `--changed` o `--since` tiene que dar 0 errores. Los avisos se leen: algunos son decisiones abiertas (sección 5).
- No ve imports que no resuelven: eso lo dice `tsc`.
- Lo que no ve se revisa a mano:
  - nietos en un TypePart;
  - un solo cruce por primitiva;
  - un lugar que mezcla alojar hijos con pintar contenido;
  - el lugar correcto en el orden;
  - nombres provisionales dichos como tales;
  - que el ejemplo sea fiel (sin decorado).

## 7. Cerrar

- Con el usuario delante no se hace commit: él lee el diff del árbol de trabajo. Un hilo sigue la sección 8. Se commitea cuando lo pide, o antes de empezar la tarea siguiente, y solo lo propio.
- El informe va en castellano y lleva:
  - qué se hizo y qué se verificó;
  - qué nombres son provisionales;
  - qué quedó sin commit.
- Si el usuario decide algo nuevo, se suma a `conocimiento.md` con su fecha. Si contradice algo anterior, se mueve lo viejo a "se probó y se descartó".
- Si cambia un patrón del código, se actualizan `relevamiento.md` y la tabla de anti-moldes (sección 4).

## 8. Trabajar como hilo

Un hilo es un agente que trabaja sin el usuario delante, con un encargo escrito.

- **Qué manda.** El encargo manda en la forma de trabajar: rama, commits, puertos e informe. El skill manda en las reglas: las secciones 3 y 5 no las levanta ningún encargo.
- **Rama.** Una propia, creada desde la base que nombra el encargo, después de comprobarla (sección 0, paso 4). Nada de push, merge ni rebase.
- **Commits.** Uno por paso, en castellano. Lo provisional se dice en el mensaje. Con la identidad de git que ya tiene el repo: no se cambia.
- **Dudas.** Van en `dudas.ts`, en la raíz, con un commit propio:

  ```ts
  export const doubts = [
    { question: 'el concepto, las opciones con un ejemplo mínimo y cuál prefiero', answer: '' }
  ]
  ```

  Después de escribirla, el hilo para. Solo sigue con la opción más chica si el encargo lo dice, y la marca provisional.
- **Verificar** con `check.mjs --since <base>`, porque `--changed` no ve lo que ya tiene commit. Con su propio puerto de preview y su `PROBE_PORT`.
- **Informe:**
  - rama y `git log --oneline <base>..`;
  - qué se hizo, con la salida de la verificación;
  - las dudas;
  - las fricciones con el skill: dónde hubo que adivinar, qué regla no se entendía, qué molde no encajaba;
  - lo que sospecha que viola el skill.
