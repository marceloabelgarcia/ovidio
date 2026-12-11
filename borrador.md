# borrador

Lo importante del hilo del 2026-12-10, sobre el catálogo html y postgres.
Es un borrador: lo que sirva pasa a context.md y lo demás se descarta.
No repite lo que ya dicen context.md ni `src/catalog/html/core/primitives/primitives.md`.

## pipetree, visión (2026-12-11)

- **Pipelines, pero árboles de widgets.** Es lo que ya es el catálogo de html (primitives, containers, widgets), visto como un todo.
- **Los árboles no se conectan fijo.** Un árbol sale a buscar el nivel que resuene con él, por contrato y por port.
- **El port valida con margen, por grupos.** Si el port dice mascotas, entran perros y gatos.
  - El piloto `Channels` (field) ya valida la pertenencia a una lista de un solo nivel: `'number'` es una opción de `inputType`.
  - El margen sería pertenecer a un grupo de grupos (mascotas › felinos › gatos), y la validación tendría que recorrerlo hacia abajo.
- **La resonancia sería un mecanismo nuevo.** Que un nivel encuentre el suyo no existe todavía, y no se construye sin pedido explícito.
- **El piloto `Channels`.** Commit `1324516`, quitado en `ec9b959`.
  - Era un tipo de TypeScript que derivaba de las palabras de field el tipo de sus tres canales.
  - Al compilar marcaba una opción mal escrita, un hueco inexistente, un hecho que field no sensa y una orden que no ejecuta.
  - Se quitó porque era un reflejo en el editor, no el lenguaje, y porque obligaba al catálogo a depender de quien valida.
  - Quedaron las palabras literales (`as const`) y las palabras de los tres canales de field (`change`, `changed`, `set`).
  - Si algún día se quiere de vuelta en el editor, la forma está en ese commit.
- **Pendiente sobre inner.** En el relato, inner es lo que ve el user. En context.md, inner no es un cruce sino lo que el lugar lleva adentro. Falta decidir cuál de las dos lecturas queda.

## ideas que salieron, candidatas a context.md

- **Alojar es darle al hijo el runtime del padre en `append`.**
  - En el dom, el hijo cuelga su element del element del padre.
  - En postgres, la base le da al query quien lo aloja, y el query le pide el pool a ella.
  - En node, el hijo nace dentro de `requests.run`.

  La fuente se dice una sola vez, en el lugar que aloja. El que es alojado no sabe de dónde viene su runtime.
- **Las primitivas se cortan por el tipo de dato que ponen en la caja:** string, number, boolean, o un string elegido de una lista.
  - La primitiva fija su tag, su `type` y su clase.
  - Los aspectos que comparten el mismo dato (checkbox o toggle; text o password) son una elección dentro de esa primitiva.
- **Elegir de una lista es escribir.** Un radio o un select funcionan como un input. Lo que cambia es que el valor se toma de una lista, y la lista no es el dato: es estructura, que encaja con el dato. Las opciones son el inner del lugar, y el valor vive en el grupo, no en cada opción.
- **El form es del catálogo.** Un field nunca lleva un form adentro. Quien compone pone sus fields en su form, y ese form le da alcance al `name` del dom.
- **Los huecos tienen su nombre.**
  - `xElement` es el hueco que elige el tag.
  - `xContainer` es el contrato.
  - `xClass` es la elección de clase.
  - `xType` es la elección del atributo `type`.
  - `xPort` queda reservado para un `Port` de verdad (`textPort`, `buttonPort`).
- **El `name` del sustantivo es una caja solo en las primitivas de almacén.** En button es el actor (`user`). En las de estructura no lo lee nadie.
- **La caja nace con el primer hecho.** Antes de eso nadie la puede leer: `adopt` no encuentra nada al montar.

## decisiones tomadas, para no volver a discutirlas

- **El sensor no va en la base.** Los eventos del dom suben, y el hecho se contaría dos veces. Cada primitiva enciende el suyo.
- **La clase no se hace depender del `type` dentro de field.** Haría falta un mecanismo nuevo en `HtmlContainer`, y eso es inventar. Por eso es una primitiva por tipo de dato.
- **El radio no es un `type` de field.** Su físico es `checked`, no `value`. Con tres cajas `size`, dos quedaban viejas, y el `execute` de field pisaba el valor de las opciones.
- **El radio no lleva form.** Se anidarían forms en cuanto alguien lo pusiera dentro del suyo.
- **Salió `InputContainer`; `FieldContainer` lo reemplaza.**
- **Las primitivas que no siguen el contrato están en `primitives-legacy`.** Sus widgets legacy quedan rotos (TS2307), igual que los demás.
- **`type-part` guarda el vocabulario común de html.** Una palabra con un solo consumidor puede vivir al lado de él, como `label` en radio.

## hechos de html, probados en Chrome

- `form.elements.namedItem(name)` devuelve un `RadioNodeList`.
  - Su `value` lee el radio marcado.
  - Si le escribo un valor, marca la opción que coincide.
  - Si el valor no coincide con ninguna opción, no cambia nada.
- `fieldset.elements` es un `HTMLCollection`. Su `namedItem` devuelve el primer radio, y escribirle `value` pisa el valor de esa opción.
- Sin form, los radios con el mismo `name` forman un solo grupo en toda la página. Dos forms los separan.
- Un Enter sobre un radio dentro de un form no envía el form. Con un input de texto sí lo envía.
- `select.value` con un valor que no está en sus opciones queda `''`, con `selectedIndex` -1.
- El `value` de un checkbox es `'on'` por defecto. Su estado está en `checked`.
- `change` sube por el dom, así que el sensor de un grupo lo escucha en su propio element.
- daisyUI 5 da cada aspecto por clase: `input`, `checkbox`, `toggle`, `radio`, `range`, `select`, `fieldset`, `label`.

## postgres y server

- **`PostgresContainer`, la base:**
  - tiene `host`;
  - su `pool` se lo pide a quien lo aloja;
  - su `append` le da al hijo su `host`.
- **`DatabaseContainer`, que aloja:** abre el pool desde la variable de entorno que nombra su `place.name`. El mapa de pools es del proceso, porque un pool dura más que un pedido.
- **`QueryContainer`, el inner:**
  - el SQL viaja en `place.type`;
  - `append` está vacío, porque no aloja;
  - el intercambio cuenta `loading`, después `loaded`, o `failed` si algo falla.
- **En el server,** los hijos de una ruta nacen por pedido, dentro de `requests.run`.
- **Abierto: una transacción por pedido.** La base tomaría un cliente propio, y sus queries lo compartirían. Falta un momento que diga que el pedido terminó, para liberar ese cliente.

## lo que conviene recordar del core al diseñar

- **Un nivel sin relations igual deja subir los hechos de sus hijos.** Si la señal no tiene salida, igual sube a la madre de arriba (la "opción a" del `receive`).
- **Cómo se mueven las cajas:**
  - `Boxes.set` crea la caja.
  - `link` apunta a una caja ajena.
  - `adopt` toma solo las cajas que ya existen.
- **La señal lleva la referencia a la caja, nunca una copia.**
- **Una orden baja solo a los hijos que la esperan:** el `execute` llega a los hijos cuyo `port.trigger` espera esa clave.
- **Cada primitiva de almacén tiene su propia caja.** En `execute`, copia el valor a lo físico y a su caja.

## preguntas abiertas

- ¿Qué son los hijos del sustantivo cuando hay una lista: atributos u opciones? Hay que decidirlo antes de select.
- El nombre de la primitiva boolean: hoy se llama `ToggleContainer`, y toggle es solo uno de sus aspectos.
- "Cargar" no carga: el botón no lleva valor, y ningún hermano guarda `quantity`. ¿Quién escribe esa caja? Con eso se probaría `execute`.
- El título de un grupo (legend): ¿de dónde sale?
- ¿fieldset es su propia primitiva, o una elección de view?
- ¿Quién es el actor en cada realidad: `user` en html, `system` en servicios; y en el server, el cliente? Tocaría el core.
- Hay nombres que son míos y siguen provisionales:
  - postgres: `DatabaseContainer`, `QueryContainer`, `Faktori`, `wordsQuery`;
  - field: `FieldContainer`, `passwordType`;
  - toggle: `checkbox`, `toggle`, `checkboxInput`, `toggleElement`, `toggleClass`, `toggleContainer`, `Toggle`;
  - radio: `RadioContainer`, `radioElement`, `radioContainer`, `label`, `labelElement`, `Radio`;
  - app: `appElement`, `appContainer`.

## forma de trabajo que funcionó

- **Un hilo por zona.** Dos hilos sobre los mismos archivos mezclaron cambios: el otro hilo metió los suyos en el set de revisión y borró `input.ts`.
- **Verificar:**
  - `tsc` contra la misma base de errores: hoy son 16, todos en `widgets-legacy` y `catalog/example`.
  - El build en una carpeta aparte, `vite preview` en otro puerto y pruebas en Chrome headless.
  - En el server, comparar la respuesta de `curl` antes y después.
  - Nunca tocar los servidores de desarrollo que están corriendo.
- **Commits:**
  - El trabajo nuevo se commitea a medida que se hace.
  - Un set en revisión va en su propio commit, para poder leerlo con `git show`.
