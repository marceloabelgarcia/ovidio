---
name: catalogo
description: Construir o cambiar piezas del catálogo de ovidio (src/catalog) en cualquiera de sus fronteras (html, services, math, postgres…). Cubre primitivas, containers, widgets, ejemplos, páginas, rutas, layouts y las palabras (relations, trigger). Usar siempre que se cree, mueva o corrija algo en src/catalog o en src/app, o cuando se traiga una geografía vieja.
---

# construir el catálogo de ovidio

ovidio no es una web: es un core con un catálogo. Lo que se construye tiene que fortalecer la gramática, no hacer andar una demo.

Las reglas tienen fecha porque se fueron descubriendo y muchas veces se volvió atrás. **Siempre vale la más nueva.**

## 0. Antes de tocar nada

1. Leer `conocimiento.md` entero. Es la lista cronológica de cómo tiene que ser y cómo no.
2. Leer `git status` y los archivos que se van a tocar.
   - Si el usuario está trabajando en un archivo, sus errores son adrede: no se listan.
   - Se toca solo el archivo que el usuario nombra.
3. Si el pedido trae un concepto nuevo, se nombra y se espera (ver la sección 5). Si es catálogo fiel (una primitiva o un widget con los moldes de abajo), se hace.

## 1. Qué pieza es

Se pregunta en este orden:

1. **¿Cruza una frontera?** Toca el DOM, un evento, la red, una librería o la base de datos.
   - Sí: es una **primitiva**, en `catalog/<frontera>/primitives/<p>.ts`. Hace un solo cruce:
     - almacén: el valor entra y sale de la caja; en el port es `input`;
     - trigger: un hecho de la realidad entra a la cadena; en el port es `relations`;
     - execute: una orden sale a la realidad; en el port es `trigger`.

     El sensor va en la primitiva, nunca en la base.
   - Si la frontera no existe, su base va en `catalog/<frontera>/core/`, y sus palabras en `core/type-part.ts`.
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

### A. Palabras (en la primitiva que cruza, o en `core/type-part.ts` si las comparten)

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

- Si el tag es nuevo, se suma a `html/core/type-part.ts` y a la lista de `element`.
- Si termina el árbol, lleva `append(_child: Mother): void {}`.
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

- Con un hijo que muestra su noun: `[{ child: Inner, port: { input: noun(port) } }]`.
- El port hereda contratos con spread: `{ ...innerPort, relations }`, `[href, ...innerPort.input.type]`.

### F. Ejemplo y su página

```ts
const dato: TypePart = { name: 'quantity', type: [{ name: inputType.name, type: numberType.name }] }
const examplePort: Port = { ...xPort, input: dato }

export const xPage: TypePart = {
  name: '<ruta>',
  type: [
    { ...title, type: [{ ...html, type: '<h2>X</h2>' }] },
    { ...description, type: [{ ...html, type: '<p>Qué muestra.</p>' }] },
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
- Montarlo en el laboratorio es otro pedido. Cuando se pide, son dos líneas:
  - en `html/example/index.ts`, `{ child: XExample, port: { input: xPage } }` dentro de `HtmlPages`;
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
  - Una const no lleva nietos: cada nivel más hondo es otra const.
  - Nunca `{ name: 'shape' }`: siempre padre e hijo.
- **Tipos y estilo:**
  - Nada de comentarios, `console.*`, `any`, `@ts-ignore`, ni tipos condicionales o mapeados.
  - El código siempre en inglés.
- **Primitivas:**
  - Nunca sienten en la base.
  - Nunca deciden solas cuándo actuar.
  - Ninguna lleva un `form` adentro.
- **Orden:**
  - No se importa de una carpeta hermana ni de otra frontera; sí de sobrinas.
  - Nada de duplicar una palabra: lo repetido va a un lugar simétrico y visible.
- **Clases:**
  - Nada de selectores para dar clases a los hijos (`[&>span]:…`): cada lugar pone sus clases.
- **Inventos.** Nada de traductores en widgets (`wrap`, `said`, `translate`) ni de helpers nuevos en `HtmlContainer`.

## 4. Anti-moldes: existen, pero no se copian

Están en el código como deuda o como borrador. Copiarlos cuela la violación.

| dónde | qué no copiar |
|---|---|
| `widgets/list/index.ts` | `items.map(...)` y `Array.isArray` en el constructor |
| `widgets/radio/index.ts` | `options.map`, `choices.filter` y `noun(port)?.name ?? ''`. Radio está por sanar |
| `widgets/fieldset/index.ts` | `typeof part.type === 'string'` |
| `primitives/options.ts` | `find` y `forEach` sobre los inputs ("options no debería tener el find") |
| `primitives/log.ts` | `console.log` y la función `text`, que choca con la palabra |
| `core/html-container.ts` | `HtmlBreakdown` y sus comentarios |
| `services/` | `Action`, palabras `{ name: verbo, type: estado }`, comentarios y `place instanceof Request` |
| `widgets/inner/example.ts` | `portExample`, un borrador del usuario |
| `scripts/verify/` | está roto. Se usan `check.mjs` y `probe.mjs` |

## 5. Parar y preguntar

Se nombra el concepto, se muestra un ejemplo mínimo de cada opción y se pregunta en prosa. Nunca un menú.

Se para cuando:
- el cambio toca `src/core`, `HtmlContainer` (sus helpers o su forma de leer el noun), o la configuración;
- aparece algo que el core o la base tendrían que leer, o una clave, un mecanismo o un nombre nuevo de concepto;
- el pedido choca con una regla de `conocimiento.md`: se cita la regla con su fecha y se pregunta si cambia;
- hay que decidir algo marcado como `?` en `conocimiento.md` o en `geografias.md`. Hoy:
  - la "opción a" del core;
  - dónde viven las palabras sin frontera;
  - dónde vive el ejemplo de una frontera invisible;
  - las listas vivas;
  - el plugin de iconos;
  - los moldes de clases repetidos (6 veces);
  - si los widgets pueden importar la carpeta de un widget hermano. Hoy lo hacen, y la regla de no importar hermanas se dijo para ejemplos.

## 6. Verificar

Todo se hace en otra carpeta y otro puerto. Nunca se toca el servidor de desarrollo del usuario (5173).

```bash
node .claude/skills/catalogo/check.mjs --changed    # reglas mecánicas sobre lo cambiado
npx tsc --noEmit -p .
npx vite build --outDir <scratchpad>/dist --emptyOutDir
(npx vite preview --outDir <scratchpad>/dist --port 5199 --strictPort >/dev/null 2>&1 &)
node .claude/skills/catalogo/probe.mjs http://localhost:5199/html/<ruta> 5   # árbol, log y errores de consola
```

Si corre más de un hilo a la vez, cada uno usa su propio puerto de preview y su `PROBE_PORT` (el puerto de depuración de Chrome; por defecto 9335).

Al final se detiene solo el preview propio, por su pid.

- `check.mjs` sin `--changed` muestra toda la deuda. Con `--changed` mira solo lo nuevo, y tiene que dar 0 errores.
- Lo que el verificador no ve se revisa a mano:
  - nietos en un TypePart;
  - un solo cruce por primitiva;
  - el lugar correcto en el orden;
  - nombres provisionales dichos como tales;
  - que el ejemplo sea fiel (sin decorado).

## 7. Cerrar

- No se hace commit: el usuario lee el diff del árbol de trabajo. Se commitea cuando lo pide, o antes de empezar la tarea siguiente, y solo lo propio.
- El informe va en castellano y lleva:
  - qué se hizo y qué se verificó;
  - qué nombres son provisionales;
  - qué quedó sin commit.
- Si el usuario decide algo nuevo, se suma a `conocimiento.md` con su fecha. Si contradice algo anterior, se mueve lo viejo a "se probó y se descartó".
- Si cambia un patrón del código, se actualiza `relevamiento.md`.
