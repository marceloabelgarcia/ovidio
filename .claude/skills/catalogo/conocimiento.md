# conocimiento: cómo se construye el catálogo de ovidio

Sale de las 10 conversaciones (del 2026-11-25 al 2026-12-16), del context.md borrado en `df698fe` y de la memoria.

**Cronología.** Cada regla lleva la fecha en que quedó dicha. Muchas cosas se probaron y se descartaron. Cuando dos reglas chocan, vale la más nueva. Lo descartado está al final de cada tema, en **Se probó y se descartó**, para no volver a proponerlo.

**Marcas:**
- ✔ dicho por el usuario;
- ◐ propuesto por Claude y aceptado ("vale", "sí, así");
- ? abierto.

---

## 1. Qué es ovidio

- ✔ (11-25) No es una web: es un core con un catálogo. Los ejemplos existen para consolidar la gramática, no para que la demo ande. Un atajo que solo hace pasar la demo es un retroceso.
- ✔ (12-02) El repo no es una app para usarse. El core es el corazón que hace funcionar todo de la misma manera. Las primitivas se declaran con su única responsabilidad. Todo lo que se construye tiene que ser compatible con lo que ya existe, y sirve para demostrar la capacidad del core.
- ✔ (12-10) Todo nace del TypePart: es el lenguaje que crece, nivel por nivel. El port es ese lenguaje en tres canales (input, relations, trigger), que cruzan las fronteras y son universales.
- ✔ (12-10) No son líneas de flujo, son niveles de trabajo. El valor se queda en su caja, los hechos suben y las órdenes bajan.
- ✔ (11-26, 12-15) El árbol de hoy es un andamio. Más adelante los niveles se van a unir por resonancia de ports, y los TypeParts van a llegar en tiempo real desde una base de embeddings. Importa la **forma** del tipo, no el dato. Cada nivel lee solo su nivel.
- ✔ (12-02) En el app, el ejemplo es el laboratorio.

## 2. El core

- ✔ (12-01, 12-11) No se toca el core ni se inventa nada en él sin un pedido claro y explícito ("nada de inventos y nada de tocar el core por nada").
- ✔ (11-26) Las primitivas son las únicas obreras: hacen una sola cosa con el recurso.
  - El jefe (Widget) cuenta hacia arriba lo que le incumbe.
  - La madre (Mother) es el lugar: contiene a los hijos y resuelve entre hermanos con su matriz.
  - Lo que pasa entre hermanos queda en la madre. Al padre solo le llega lo que su `relations` encarga.
- ✔ (11-26) Vertical (jefe ↔ obrero) es de Widget. Horizontal (entre hermanos) es de Mother.
- ✔ (11-26, 12-10) El valor vive en la primitiva y en su caja (`Boxes`). La señal lleva la referencia a la caja, nunca una copia.
- ✔ (12-10) Una orden (`execute`) baja solo a los hijos cuyo `port.trigger` la espera. El trigger nombra el verbo que se ejecuta: `changed → [set, show]`.
- ✔ (12-02) Lo que le llega al padre ya es como si el padre fuera una primitiva.
- ? (12-03, en dudas) Cuando una señal no tiene salida en `relations`, hoy sube igual ("opción a"). Pasar a la b (que se quede en su nivel) es tocar el core, y está sin decidir.
- ✔ (12-11) Mi propio aparato de tipos no va: nada de tipos condicionales ni mapeados en el core ni en el lenguaje del catálogo. Si hay que validar, se valida sobre TypeParts como dato (será trabajo de pipetree).

**Se probó y se descartó:**
- (11-30) `accepts` leído por el core: fue "lo más grave".
- (12-11) `Channels`, tipos de TS derivados de las palabras de una primitiva. Se quitó en `ec9b959`.
- (12-09) `HtmlContainer extends BreakdownMother`: "quizás fue un error". HtmlContainer extiende `Mother`.

## 3. Port y TypePart: el lenguaje

- ✔ (11-25) El port es siempre `input`, `trigger` y `relations`. Nunca una clave suelta (`url`, `title`).
- ✔ (11-25) Una primitiva no decide sola cuándo actuar (nada de cargar al montar). Espera un trigger, y se lo da quien tiene esa responsabilidad.
- ✔ (11-25) El TypePart es una definición de a pares: el nodo y sus hijos. `address` tiene `street`, `street` tiene `name` y `door`, y `name` es libre (un string que cualquier padre puede tener).
- ✔ (12-05) Cada const de TypePart tiene solo sus hijos directos, sin nietos. Un nivel más hondo es otra const, referida por nombre. Así se reutilizan, y tiene que ver con los ports.
- ✔ (12-04) Los TypePart se escriben de un solo nivel, así es como se van a nutrir.
- ✔ (12-02) Padre e hijo, nunca hermanos: `{ name: 'div', type: [{ name: 'class', type: 'card' }] }`. El `name` es lo que el lugar es en su frontera, y los hijos son cómo se configura.
- ✔ (12-11) Un TypePart no es solo el nombre de un tipo, es una relación: `class → sus clases`, `element → sus elements`.
- ✔ (12-03) Nuestra data, para lo que sea, es TypePart.
- ✔ (12-09) `relations` y `trigger` también son TypePart:
  - relation: `{ name: <lo que el nivel dice>, type: [<hechos que escucha>] }`, por ejemplo `load ← [released]`;
  - trigger: `{ name: <el verbo que ejecuta>, type: [<hechos que espera>] }`, por ejemplo `set ← [load]` o `show ← [changed]`.
- ✔ (12-09) Es la misma lógica para un hermano y para el padre. El hermano espera lo que pasa fuera de sí para hacer su verbo. El padre espera lo que pasa bajo su nivel, pero despacha lo suyo.
- ✔ (12-15) En la palabra de un verbo, el sustantivo es el padre y los hijos son las conjugaciones (`change → changed`).
- ✔ (12-15) Solo en la primitiva se sabe lo que cruza la barrera. Desde la primitiva hacia arriba, el contrato ya es el propio de la familia de widgets y containers.
- ✔ (12-15) `relations`: cuando se da su condición, el nivel hace su dispatch, porque su responsabilidad se resolvió.
- ✔ (12-15) Las palabras no se duplican. Lo que se repite va a un lugar simétrico y visible, y se usa uno solo (aplica la regla del tío). Algo definido en dos lugares es un indicio de agrupación.
- ✔ (12-17) Las palabras sin frontera (`string`, `number`, `relation`, `trigger`) viven en el core, en `src/core/type-part.ts`. Cada frontera importa de ahí.
- ✔ (12-14) El vocabulario de `html/core/type-part.ts` se escribe con `: TypePart`. Lo que se lee por forma (se esparce `.type`, se elige por nombre) va con `satisfies TypePart`.

**Se probó y se descartó:**
- (12-01) `{ name: 'shape', type: [element, class] }` → (12-02) padre e hijo.
- (12-01) Un mapa `tags: Record<…>` dentro del container → todo con TypePart.
- (12-07) `Trigger` / `TriggerRelation` como objetos con `state` → (12-09) TypePart.
- (11-27) `string` como input del widget → un TypePart.

## 4. Las piezas: primitiva, container, widget

- ✔ (12-01) Un container existe solo porque cruza una frontera: DOM, red, postgres, una librería de math.
  - Cada frontera tiene una base (el acceso).
  - Encima van los containers por capacidad que esa frontera ofrece.
  - Encima, los widgets.
  - Con eso se construye sin seguir creando containers.
- ✔ (12-07) Gramática de las primitivas:
  - widget = Primitiva(port), con o sin hijos, `extends Widget`;
  - container = Primitiva(Primitiva(port)): combinar primitivas sigue dando un container.
- ✔ (12-10) Orden de las realidades:
  - **base**: donde vive lo físico (element, http server, pool, engine);
  - **aloja**: donde nace el runtime de los hijos (en el DOM, colgar un element en otro);
  - **inner**: lo que el lugar lleva adentro, en el lenguaje de su frontera, y termina el árbol (text y html en el DOM, el body de una respuesta, el SQL de un query).

  Un mismo lugar no mezcla alojar con inner.
- ✔ (12-10) Los tres cruces. Cada primitiva hace uno solo, y el widget tiene los tres porque es un nivel:

  | cruce | port | en html |
  |---|---|---|
  | almacén: el valor va y viene de la caja | input | field |
  | trigger: la realidad entra como hecho | relations | button, un "trigger de nacimiento" |
  | execute: la cadena sale a la realidad | trigger | log |

- ✔ (12-10) El sensor es de la primitiva, nunca de la base: los eventos del DOM suben, y el hecho se contaría dos veces. Un trigger de nacimiento no lleva valor, porque lo físico no viaja por la cadena.
- ✔ (12-17) Hay primitivas de entrada y primitivas de salida. El DOM es un traductor con el humano:
  - entrada: hace dispatch de un hecho. Los gestos del mouse y las teclas presionadas son entradas;
  - salida: necesita un `execute`. `show` es salida por pantalla; un sonido también sería salida.

  Las primitivas que hoy no tienen verbo (phrase, image, link, list) probablemente lo tengan y no está implementado.
- ? (12-17) Lo que cuenta la máquina y no el humano (una ruta resuelta al nacer, una imagen cargada) tiene pinta de infra. Y si un lugar con contenido lleva un `execute` (repintar su `text` con el valor que llega) o queda estático, construido al nacer.
- ✔ (12-17) Una primitiva es la condición que agrupa a su familia: su lenguaje y su cruce. Lo que no es un contenedor no es primitiva por sí mismo: es un contrato de su familia, como input lo es de field. La primera migración fue media: `MediaContainer` siente `load` y `error` y dice `loaded` y `failed`, e Image pasó a ser un contrato (`img`, `src`, `alt`). Se migra de a una familia, en dos subpasos: crear la primitiva, y después reemplazar y borrar lo que estaba mal. La segunda fue frase: `PhraseContainer` recibe su lugar, y Legend pasó a ser un contrato (`legend`, `text`, `html`) que vive en el widget fieldset. `span` quedó solo en Phrase, y view es solo `div`.
- ✔ (12-17) Lo que no cruza no es primitiva. Los elementos sin cruce (los que alojan y los que tienen contenido) son contratos de una sola primitiva, view, la familia lugar: `new ViewContainer(fieldsetContainer, port)`. Cada contrato vive en su widget: `phraseContainer` en Phrase, `linkContainer` y `href` en Link, `fieldsetContainer` y `legendContainer` en Fieldset, `labelContainer` en Radio. Lo que separa alojar de tener contenido se lee en el contrato: si lista `text, html`, su widget no lleva hijos. Las primitivas que quedan son las que cruzan: lugar (view), gesto (button), valor (field, options), carga (media), salida (log) y documento (app, router). El nombre `view` puede cambiar.
- ✔ (12-10) Las primitivas de html se cortan por el tipo de dato que ponen en la caja: string, number, boolean o un string elegido de una lista. La primitiva fija su tag, su `type` y su clase.
- ✔ (12-10) Elegir de una lista es escribir: radio y select funcionan como un input. La lista es estructura que encaja con el dato, no el dato.
- ✔ (12-10) Nunca un `form` dentro de un field. El form es de quien compone.
- ✔ (11-27) Todo widget extiende `Widget` directamente, sin clases base intermedias. Los containers extienden `HtmlContainer` (o la base de su frontera).
- ✔ (11-27) No inventar containers que hagan todo. Si dos tienen la misma responsabilidad, se agrupan en uno ("no me gusta hacer container por todo").
- ✔ (11-30) Un lugar que mezcla aspecto y comportamiento también "hace todo". Un elemento con realidad propia (`<form>`, `<dialog>`) es su propio lugar.
- ✔ (12-14) La primitiva o el container existen para no escribir `new HtmlContainer(...)` suelto. Se busca el container oportuno.
- ✔ (12-07) Un label nunca va dentro de un button.
- ✔ (12-07) Un widget reutilizable tiene que estar catalogado. Si un ejemplo necesitó un widget que no existía, después se muda al catálogo.
- ✔ (12-03) Agregar una primitiva fiel a como lo venimos haciendo no es inventar: es catálogo, y eso sí se puede. "No inventar" es no crear mecanismos ni conceptos nuevos.
- ✔ (12-04) Lo reutilizable es genérico, sin personalización. Lo particular (title, text, buy) va por port.
- ✔ (12-02) En math, el valor se transforma en el nivel: el operador toma su parte, calcula, deja el valor nuevo en el nivel y dice su participio. Las primitivas con nombre (Add, Sqrt) no se colapsan en una pieza genérica parametrizada por verbo. "Solve no tiene que estar."
- ✔ (12-02) Las capacidades cobran vida en la primitiva usada dentro de un widget. El container no puede declarar todas sus capacidades.
- ? (12-16) Las listas vivas. List arma sus ítems al nacer con `items.map`, y los hijos solo nacen en el constructor. Un widget declarativo no puede crear N hijos, así que "List sin map" y "List que se llena en vida" son la misma decisión. Las salidas vistas:
  - (a) la primitiva pinta: `ListContainer` tiene `execute` y escribe un `li` por orden, como Log. Cada ítem pasa a ser texto plano, sin Phrase ni clases propias;
  - (b) cada ítem es un Phrase que nace en vida: pide un mecanismo de nacimiento tardío en el core;
  - (c) ítems fijos escritos uno por uno: no se llena en vida.

  Las dos pruebas del skill (Haiku y Sonnet, 12-16) eligieron (a) por separado. Sonnet la dejó andando como provisional en la rama `catalogo/list-sonnet`.

**Se probó y se descartó:**
- (11-27) `Control extends Widget`.
- (12-07) `static classes`, `static accepts`.
- (11-30) Un ModalContainer con todo adentro.
- (12-07) Display → View.
- (12-10) InputContainer → FieldContainer.
- (12-14) RadioContainer.
- (12-14) Un form dentro del radio.
- (12-11) MasterContainer: "hace ruido".
- (12-07) View limitado a div y span para poder ir dentro de un Button → (12-17) un botón escribe su contenido y no aloja hijos, y un `div` dentro de un `button` no es HTML válido. `span` es de Phrase; view es solo `div`.

## 5. El contrato

- ✔ (12-10) El contrato de un lugar define el alcance de su port. Nace en la primitiva, desde el lenguaje común del core de su frontera (`html/core/type-part`). Se hereda: `boxContainer = [...viewContainer.type, boxClass]`.
- ✔ (12-10) Desde el core, y luego por las primitivas, se exporta el vocabulario. Quien lo usa tiene parte resuelta.
- ✔ (12-11) El core de una realidad ofrece la colección completa. Cada primitiva ofrece un recorte (`viewElement`: div, span).
- ✔ (12-15) La lista de un contrato significa todo. La lista de un hueco significa elegir uno: el noun da el nombre de la opción, y si no da nada, vale la primera.
- ✔ (12-15) Un hueco hoja solo se pinta si el noun lo da.
- ✔ (12-15) `class` es una clase lista para usar (elegir una). `classList` son todas sus hijas a la vez. Así se suman clases sin particularizar html.
- ✔ (12-15) "Cada nivel exporta su widget y su contrato, también los ejemplos." Las palabras viajan dentro de los contratos, no sueltas.
- ✔ (12-15) En el ejemplo, aunque sea ejemplo, se importa el contrato y solo se reemplaza lo que se elige.
- ✔ (12-16) La data llega ya con su forma: `{ apple: [{ text: 'Manzana' }] }`. Ningún widget traduce. Quien es dueño de la palabra la envuelve: Fieldset envuelve el nombre de su legend, y Radio pasa su elección tal cual.

**Se probó y se descartó:**
- (12-04) translate para html → "siempre se va a pasar un html limpio".
- (12-16) wrap y said en showcase: "esto es un contenedor y no debería tener código extra".
- (12-15) Text y Html como contratos (`textPort`, `htmlPort`) del único widget Inner → (12-17) Inner no existe: `text` y `html` son huecos del contrato de cada lugar.

## 6. Containers que contienen widgets (layouts)

- ✔ (12-15) Un container puede llevar widgets fijos adentro y seguir siendo container (como el layout con slot de nuxt).
- ✔ (12-16) Forma elegida (opción a):
  - el container extiende `HtmlContainer` y sobrescribe `appendChildren` para poner sus obreros fijos antes de `...children`;
  - el hueco (host) es donde va `...children`;
  - para ordenar o agrupar a los hijos, quien usa el container pone un container más como único hijo.
- ✔ (12-16) Los widgets fijos se escriben estáticos, uno por uno: "si ya sabemos que son 2 widgets", nada de map.
- ✔ (12-16) Cada lugar decide sus clases en su propio contrato, con una `classList`. Si su base solo deja elegir una clase (box), el lugar tiene su propio contrato `[...viewContainer.type, xClassList]`.
- ✔ (12-17) Inner no existe. El contenido (`text`, `html`) es una hoja del lugar, como `class`: la base sabe escribirlo, y el contrato de cada lugar dice si lo admite (`[buttonElement, text, html]`). Un lugar que no lo lista (`img`, `input`) nunca lo recibe: lo que admite cada elemento en HTML (su modelo de contenido) vive en su contrato. Phrase (`span`, `h2`, `p`, con su clase) es el lugar de una frase. El contenido se escribe al nacer, antes que los hijos, y no se intercala con ellos. Sigue valiendo el 12-10: un lugar con contenido no aloja hijos, y su widget pasa `[]`.

**Se probó y se descartó:**
- (12-16) Clases a los hijos con selectores (`[&>span>h2]:card-title`) → "más limpio" pasarle la clase al Inner.
- (12-16) Inner con un hueco `class`, y con su propia etiqueta (`span`, `h2`, `p`) → (12-17) Inner es contenido sin lugar; la clase y la etiqueta van al lugar que lo aloja (Phrase).
- (12-17) Inner como contenido sin lugar: un hijo que vuelca sus nodos en quien lo aloja, con la base aceptando un hijo que no es elemento (`node`, `create`) → (12-17) el contenido es hoja del lugar y lo escribe la base.
- (12-16) `LayoutContainer` como base que otros extienden → `extends HtmlContainer` directo.
- (12-16) `words.forEach(... new InnerContainer ...)` en el container → widgets estáticos.

## 7. Código

- ✔ (12-01) Ningún comentario en ninguna parte.
- ✔ (12-01) El código siempre en inglés.
- ✔ (12-16) Widgets y containers son declarativos: nada de `find`, `map`, `filter` ni comprobaciones. Lo estático gana, y se asume que se respetan los ports ("no hace falta prevenir el error", 12-05).
- ✔ (12-05) Si se sabe qué llega por el port, no hace falta `forEach` defensivo.
- ✔ (12-16) Para mostrar algo se elige el contrato que corresponde, no se inventa una función.
- ✔ (11-25) Nada de `console.log` que quede.

## 8. Orden del catálogo (carpetas)

- ✔ (12-04) **Orden inductivo:**
  - primero lo más pequeño (primitivas, primeros types), luego lo que las combina;
  - no se pone una carpeta debajo de un hijo si adentro usa a sus hermanos ("se corta el hilo");
  - lo que combina hermanos es su **tío**, al lado de la carpeta que los agrupa;
  - hacer algo en común (ports, examples) es la señal de crear ese padre que agrupa;
  - el nombre de una agrupación es provisional hasta que sus hijos muestran qué responsabilidad nace de unirlos.
- ✔ (12-14) No se importa de carpetas hermanas. Sí de sobrinas.
- ✔ (12-17) Una geografía (cada primera carpeta de `catalog`, menos `example`) es un mundo cerrado: lo que está adentro importa solo de ella misma y del core. Si algo no lo cumple, se busca la alternativa. Lo controla ESLint con `eslint-plugin-boundaries`, escrito por posición: una geografía nueva nace cerrada sin tocar la configuración.
- ✔ (12-17) Cada capa de una geografía tiene su index (`export * from './x'`, una línea por pieza), y los ejemplos de los widgets se juntan en `widgets/examples` (carpeta desde el 12-18, ver abajo). Desde afuera de la capa se importa por su index; adentro, directo, porque por el index sería un ciclo. Lo controla ESLint (`no-restricted-imports`).
- ◐ (12-17) Los imports se ordenan por el orden inductivo: `core`, `<frontera>/core`, `primitives`, `containers`, `widgets`, `example`, `catalog/example`, `./`. ESLint los ordena solo (`simple-import-sort`). `src/core` queda afuera del orden: no se toca sin pedido.
- ✔ (11-30) `catalog/` tiene solo categorías de frontera. Lo que no corresponde va cerca de donde se usa, y lo que no cuadra va a `misc/`.
- ✔ (12-02) Las categorías se nombran por la frontera que cruzan, nunca por la plataforma donde corren ("no me gusta organizar por protocolo").
- ✔ (12-07, 12-14) Dentro de una frontera (html):
  - `html/core/`: la base (`html-container.ts`) y el lenguaje común (`type-part.ts`);
  - `html/primitives/`: los containers que cruzan la frontera, un archivo por primitiva;
  - `html/containers/`: los containers hechos con el contrato de otro container (box, showcase);
  - `html/widgets/<w>/index.ts`: el widget y su port;
  - `html/widgets/<w>/example.ts`: su ejemplo, al lado;
  - `html/example/`: el tío que junta los ejemplos de html;
  - `catalog/example/`: junta las categorías.
- ✔ (12-14) `containers/` es solo para containers hechos con el contrato de otro container. Uno con contrato propio, que no sale del de otro, es una primitiva. Todos extienden `HtmlContainer`: lo que los separa es de dónde sale el contrato (box: `[...viewContainer.type, boxClass]`).
- ✔ (12-11) Primero el elemento del catálogo, y al lado su ejemplo.
- ✔ (12-14) Un ejemplo que mezcla fronteras no puede vivir en ninguna de las dos: va al tío (`catalog/example`, o pipetree si junta runtimes).
- ✔ (12-14) El tío importa `XExample`, no `X`.
- ✔ (12-18) `widgets/examples/` es una carpeta. Su `index.ts` junta los ejemplos (`export * from '../x/example'`), y adentro se construye la herramienta de prueba con el catálogo de su geografía y su propio lenguaje (hoy `bench`: un botón Probar que dice `run` y un display que muestra `result`). Lo que resulte reutilizable se ordena después.
- ✔ (12-18) **market** es una geografía nueva, sin DOM: corre en Node y en el navegador. Ahí se negocia con lo que cada pieza sabe de sí: lo que puede (`can`), lo que dice cuando trabaja (su relato), sus relaciones y su cercanía semántica con el resto del catálogo. Su base es `MarketContainer` (un Mother con `append` vacío). El orquestador del catálogo vendrá después.
- ✔ (12-18) Cada geografía exporta sus ejemplos y el tío `catalog/example` los conecta en uno solo: html exporta la herramienta y market exporta el contrato y los datos (`greetExamplePort`). El tío escribe la traducción en el port (`greet ← run`, `result ← greeted`). Una frontera invisible no tiene `XExample` que montar, así que ahí el tío importa `X` y su contrato de ejemplo.
- ✔ (11-27) Siempre homogéneo: los mismos elementos en cada lugar.

## 9. Ejemplos y laboratorio

- ✔ (12-02) El ejemplo es fiel: el protagonista y sus datos, sin decorado.
- ✔ (12-04) Si hace falta, hay ejemplos con combinación de ports, de más pequeño a más grande, así se nota cuál es la primitiva.
- ✔ (12-04) Una escalera de ejemplos: input, relations, trigger, el nivel traduce, cruzar una frontera, encadenar traducciones.
- ✔ (12-04) Un pedido de ejemplo es ese archivo, con esa primitiva. Montarlo en el lab es otro pedido.
- ✔ (12-15) Todos los ejemplos usan `ExampleContainer` (showcase).
- ✔ (12-16, 12-17) Cada ejemplo exporta su página (`xPage`): `{ name, type: [title text, description text] }`. El `name` es la ruta. El showcase pone el título en un `h2` y la descripción en un `p`; la página pasa solo el texto (12-17). Antes pasaba `<h2>…</h2>` como html, y eso pintaba un bloque dentro de un `span`.
- ✔ (12-16) Rutas:
  - `RouterContainer` lee `location.pathname` al nacer y monta el hijo cuyo noun se llama como el segmento siguiente;
  - sin segmento siguiente, monta el hijo que se llama como él mismo (el índice);
  - navegar es recargar la página.

  El ruteo viejo (map, place, breadcrumb) es un mal ejemplo.
- ✔ (12-15, 12-16) La responsabilidad del input es `set`: el `load` no es del input. El botón Cargar y su traducción son del tío que combina.
- ✔ (12-10) Log es, por ahora, una herramienta.
- ✔ (12-16) Imágenes en `public/images`, iconos en `public/icons`, y mocks en `public/mock`. Se piden por ruta como dato.
- ? (12-16) El plugin de iconos (iconify) queda para discutir.

## 10. Relato

- ✔ (11-26) Las acciones salen conjugadas: el participio (`changed`) es lo que pasó, el gerundio (`loading`) lo que pasa, y el infinitivo (`load`) una orden.
- ✔ (11-26, 12-10) La primitiva tiene un relato: sustantivo (quien hace la acción; en ui, el usuario), verbo y predicado.
- ✔ (12-02) Hay dos relatos: el mecánico (la estructura) y el de los datos que fluyen. El padre relata solo su responsabilidad.
- ? Las capacidades como chunks con embedding, y pipetree como catalogador, son futuro: no se construyen sin pedido.

## 11. Forma de trabajo con el usuario

- ✔ (11-26) Los nombres son del usuario ("me identifican"). Los que pongo yo son provisionales y se dicen como tales.
- ✔ (12-01) Nunca un menú: explicar las opciones en texto, con un ejemplo mínimo cada una, y preguntar en prosa.
- ✔ (12-01) Los borradores del usuario son adrede. No se listan sus "errores", y solo se toca el archivo que nombra.
- ✔ (11-30) Ante un "probemos", se nombra cada concepto nuevo y se espera. Se construye lo mínimo.
- ✔ (12-04) "No inventes de más."
- ✔ (12-11) No hacer commit al terminar. Se hace commit cuando el usuario lo pide, o antes de empezar la tarea siguiente: el usuario lee el diff del árbol de trabajo.
- ✔ (12-03) Si hay que romper algo para que quede coherente, mejor romperlo que conservarlo ("a veces experimentamos").
- ✔ Verificar con tsc, el build en otra carpeta y Chrome headless. Nunca tocar el servidor de desarrollo del usuario.
- ✔ (12-16) Fidelidad al código: cuando el molde del skill y el código sano de la misma familia difieren, gana el código. El skill describe lo que hay; no normaliza hacia los moldes.
- ✔ (12-16) Para construir se toma contexto de lo que ya hay en el catálogo, para reutilizar: quién lo usa, qué existe, el vecino de la misma familia y la base solo si hace falta. Sale una lista mínima: lo que se reutiliza, lo que falta y lo que es elección libre (provisional e informada).
