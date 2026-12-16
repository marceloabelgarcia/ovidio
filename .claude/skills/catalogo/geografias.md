# geografías: qué había, qué se corrige y cómo se traería

Las otras fronteras se borraron en `df698fe` ("fix: limpieza", 2026-12-14). Se leen con `git show df698fe^:<ruta>`. `services/` sigue en el repo, en la forma vieja y sin montar.

Cada una se compara con el paralelismo que hoy tiene html (ver `relevamiento.md`):

```
<frontera>/core/<frontera>-container.ts   la base, donde vive lo físico
<frontera>/core/type-part.ts              las palabras de la frontera, como TypePart
<frontera>/primitives/<p>.ts              xElement/xLugar, xContainer, XContainer: un cruce cada una
<frontera>/containers/<c>/                solo contratos hechos con el de otra primitiva
<frontera>/widgets/<w>/index.ts           el widget y su xPort, declarativo
<frontera>/widgets/<w>/example.ts         su ejemplo y su xPage
<frontera>/example/                       el tío que junta sus ejemplos
catalog/example/                          los ejemplos que cruzan fronteras
```

## Correcciones que valen para todas

Son cosas que se supieron después de escribirlas.

1. **Las palabras.** Hoy son `Action { verb, actor, progress, finished }` y triggers `{ name: verbo, type: estado }`. Pasan a ser TypePart, como en field:
   - el verbo es el padre, con sus conjugaciones: `load = { name: 'load', type: [loading, loaded] }`;
   - el hecho es una hoja: `loaded = { name: 'loaded', type: 'loaded' }`;
   - la orden va vacía: `{ name: 'load', type: [] }`.

   Viven en el `core/type-part.ts` de su frontera, o en la primitiva que las cruza.
2. **El lugar es una const de contrato**, no un literal escrito en la llamada. Por ejemplo `numeric` pasa a `mathContainer = { name: 'mathjs', type: [domain] }`, con `satisfies TypePart`.
3. **Un cruce por primitiva, con el sensor adentro.** La base no siente nada.
4. **El widget no tiene código.** Lo que se escribe en el constructor se va, porque es invisible como dato:
   - `this.set(name, undefined)`;
   - relations armadas con spread (`identity`);
   - `Array.isArray` sobre el port.

   Las relations del widget van en su `xPort`, como dato.
5. **El ejemplo** usa `ExampleContainer`, exporta su `xPage` y su contrato, y nunca `new HtmlContainer(...)`.
6. **Nada de comentarios, `console.log` ni `console.warn`.**
7. **Nada de importar de otra frontera.**
   - `postgres` y `server` importaban `actions` de `services`.
   - Hoy todas tomarían `relation`, `trigger` y `string` de `html/core/type-part`.

   ? Falta decidir dónde viven las palabras que no son de ninguna frontera (`relation`, `trigger`, `string`, `number`). Hay tres opciones:
   - **(a)** cada frontera las repite (duplicado = indicio);
   - **(b)** `core/types` las exporta (es tocar el core);
   - **(c)** un tío de las fronteras dentro de catalog (choca con "catalog solo tiene categorías de frontera").
8. **El ejemplo de una frontera que no se ve** (math, red, base de datos) necesita html para mostrarse en el laboratorio, así que mezcla fronteras.

   ? Dos lecturas posibles:
   - **(a)** su `example.ts` exporta solo el contrato y los datos, y el tío `catalog/example` lo envuelve en `ExampleContainer` con su página;
   - **(b)** todos esos ejemplos viven en `catalog/example`.

---

## services (red, en el repo)

**Lo que hay:**

| pieza | qué es |
|---|---|
| `HttpContainer` | la base: arma un `Request` desde `{ name: url, type: [accept] }` |
| `FetchContainer` | lee un mock fijo (`/mock/catalog.json`) y entrega la entrada que nombra su noun |
| `Get` | el widget, que hace `this.set(name, undefined)` |

**Para corregir:**
- Las palabras van a TypePart: `load`, `loading`, `loaded`, `fail` y `failed`.
- La base recibe `place: Request | TypePart`, con un `instanceof`. Pasa a recibir solo un TypePart, como HtmlContainer.
- `FetchContainer` repite el `exchange` de la base. Además el mock y la entrada del catálogo son dos responsabilidades: el mock es dato del ejemplo, no de la primitiva.
- `methods: Record<…>` debería ser una palabra (`GET` como hijo del lugar).
- Los comentarios se quitan.
- `Get` se queda sin código.
- `GetExample` usaba `new HtmlContainer` y `catalog/example/types`, que ya no existe.

**Cómo quedaría:**
- `services/core/http-container.ts`: base, `place = { name: '<url>', type: [accept, method] }`.
- `services/core/type-part.ts`: `accept`, `method`, `load`, `loading`, `loaded`, `fail`, `failed`.
- `services/primitives/fetch.ts`: `fetchContainer`, `FetchContainer`. Un cruce: execute (orden `load`) → caja → `loaded` o `failed`.
- `services/widgets/get/index.ts`: `getPort = { input, trigger: load, relations: [loaded, failed] }` y `Get`.
- Ejemplo: `Get` + Button Cargar + Log, en el tío `catalog/example` porque mezcla html.

**Prioridad:** primera. Corre en el navegador y trae datos reales al laboratorio. El usuario dijo el 12-14 "no quiero complicarla con el mock". Conviene un ejemplo mínimo.

## math (borrada)

**Lo que había:**
- `MathContainer(place = numeric)`: engine mathjs y `domain` number.
  - `sense` elegía la operación por el nombre de una relation.
  - `execute` tenía dos papeles: operar o guardar.
- Operadores `Add`, `Multiply`, `Round`, `Sqrt`: widgets con código (`identity`, `this.set`).
- `Invoice`, una ecuación: `tax = [price, rate]`, `total = [price, tax]`.
- `SqrtExample`, con Input + Sqrt + Log.

**Para corregir:**
- **La operación no sale de las relations.** Es la identidad fija de la primitiva, como `click` en ButtonContainer: `SqrtContainer` fija `sqrt` y sus conjugaciones (`rooting`, `rooted`). Las primitivas con nombre no se colapsan (12-02).
- **Los dos papeles de `execute` se separan.** La base guarda (lugar del nivel) y cada primitiva opera. Esto lo marcó la memoria y está abierto.
- **La lectura de las partes desde el nivel** (`widget.parent?.get`) es la regla de math ("toma su parte del nivel"). Se queda, pero en la base, no en el widget.
- Se van `console.warn` y `Record<string, …>`.

**Cómo quedaría:**
- `math/core/math-container.ts`: base, `mathContainer = { name: 'mathjs', type: [domain] }`.
- `math/primitives/sqrt.ts`, `add.ts`, `multiply.ts`, `round.ts`: un verbo cada una.
- `math/widgets/<op>/index.ts`: `Sqrt` + `sqrtPort`, sin código.
- `math/widgets/invoice/`: la ecuación, como widget hecho de widgets. Su lugar es la base de math, que guarda.
- Ejemplos: datos estáticos (`price`, `rate`) y, en el tío, Input + operador + Log.

? Abiertos desde 12-02:
- el BigNumber exacto;
- quién elige el `domain`;
- si NaN es un `failed`.

**Prioridad:** segunda. Es pura y corre en el navegador.

## content (borrada)

**Lo que había:**
- `ContentContainer`: base que lee partes del nivel y hace `done(fact, value)`.
- `engine.ts`: divide, vectorize y segment, el algoritmo.
- Tres primitivas, cada una con un `execute`.
- La ecuación `Topics`: divide → vectorize → segment → chunked.

**Para corregir:**
- Las palabras (`as const satisfies Action`) pasan a TypePart.
- `relations: { name: 'relation' … }` literal pasa a la palabra.
- La receta exportada como `Children` suelta pasa a `topicsPort` + widget.
- `engine.ts` está bien como "librería de la frontera", pero dentro de `core/`.

**Lo que pedía y hoy cambia:**
- La salida: una lista de chunks. `List` ya existe, pero se arma al nacer. Una lista que llega en vida necesita que List (o Inner) tenga `execute`. Ese es el pendiente "las listas son estáticas".
- La entrada multipárrafo pedía `textarea`, como elección de `fieldElement`. Esto estaba en dudas.

**Prioridad:** tercera, después de resolver las listas vivas.

## postgres (borrada)

**Lo que había:** el orden de las realidades bien hecho.
- `PostgresContainer`: base, `host` y `pool`.
- `DatabaseContainer`: aloja, abre el pool desde la variable de entorno de `place.name`.
- `QueryContainer`: inner, el SQL en `place.type`.

**Para corregir:**
- Las palabras eran importadas de services y pasan a ser propias.
- El SQL estaba escrito en el ejemplo del server (`wordsQuery`). Ya entonces se dijo que el lenguaje de la frontera vive en containers o primitivas. Una query con nombre sería un contrato en `postgres/primitives/`, o un widget por query.
- `Words` y `Faktori` eran widgets con `this.set`.

**Prioridad:** espera al server. Solo corre en node.

## server (borrada; el usuario la sacó el 12-14: "no lo necesitamos por ahora")

**Lo que había:**
- `ServerContainer`: guardaba la receta y, por pedido, buscaba la ruta con `find` y la montaba dentro de `requests.run`.
- `RequestContainer`: sentía el fin del pedido y emitía `load`.
- `ReplyContainer`: `place = { name: '200', type: [content-type] }`, y `execute` escribía la respuesta.
- `MemoryContainer`: un mock.

**Para corregir:**
- `ServerContainer` es el `RouterContainer` del lado server: elige el hijo por el nombre del noun igual a la ruta. Se escribiría en paralelo, con el mismo `appendChildren`, sin `find` aparte.
- Las palabras, el `console.log` del listen y los widgets de un solo uso (`Broken`, `Products`).

**Prioridad:** a pedido.

## process / pipetree (borradas)

**Lo que había:**
- `ParentContainer`, `ProcessContainer` y `PipeContainer`: procesos hijos por IPC.
- `PipetreeContainer`: leía los archivos del catálogo para validar.
- El ejemplo ping/pong entre app y server.

**Para corregir:** las palabras, y que pipetree no se construye sin pedido explícito (memoria). El ejemplo app + server vive en pipetree, porque junta runtimes.

**Prioridad:** última.

## html: piezas viejas que se borraron y pueden volver

| pieza vieja | cómo sería hoy |
|---|---|
| toggle (boolean, `checked`) | primitiva por tipo de dato, como field, con clase checkbox o toggle. Salió el 12-14 por no usarse |
| slider (`range`, number) | igual que toggle: una elección de field, o su propia primitiva por la forma de leer el valor |
| dialog / modal | primitiva con el cruce execute (`showModal`) |
| form | primitiva que aloja, para quien compone fields (el radio la necesita para el `name`) |
| nav, breadcrumb, trail, map | eran del ruteo viejo, que es un mal ejemplo. Hoy, Link + LeftPanel + RouterContainer |
| output, display | los reemplazó Inner |
| narratives, story, wiring, master | instrumentos del relato. Si vuelven, como un Log (primitiva execute), no como cable |

## Orden propuesto

1. services
2. math
3. listas vivas, y después content
4. server + postgres
5. pipetree

Antes del primero hay que decidir los dos ? comunes: dónde viven las palabras sin frontera y dónde vive el ejemplo de una frontera invisible.
