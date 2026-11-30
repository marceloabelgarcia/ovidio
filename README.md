# ovidio

Gramática Widget / Mother. Catálogo semántico + app runtime.

```
src/
  core/                 # invariante: Widget, Mother, Matrix, Breakdown
  catalog/
    html/               # la realidad del DOM
      core/             #   frontera: HtmlContainer, su vocabulario (input, click, change) y sensing
      ui/               #   los widgets (index.ts); también su lugar si su elemento no admite contenido
      ux/               #   los lugares (container.ts) cuyo elemento admite contenido
    services/           # la realidad de la red
      core/             #   frontera: HttpContainer y su vocabulario (load, fail, error)
      fetch/            #   FetchContainer; el widget Get en get/
    example/            # niveles armados con las piezas: app (la app del demo), form, controls
  app/                  # runtime (enciende)
```

`catalog/` tiene solo `html/`, `services/` y `example/`. Lo demás vive cerca de donde se usa;
lo que no cuadre iría en `misc/`.

Cada example lleva al lado lo que lo nutre, en carpetas que dicen qué port nutren:

```
types/      input: los sustantivos (TypePart, de a pares)
data/       input: los valores que los llenan
triggers/   trigger: las acciones y sus formas
relations/  relations: las frases que traducen
```

`example/` es hermana de los componentes que ejemplifica (`html/` y `services/`). Cada example
es un padre y sus hijos; el de `app` es la app del demo, y arma las páginas, el router y la
navegación con sus hermanos (`form`, `controls`).

Cada pieza es un par: `index.ts` (el widget) y `container.ts` (su lugar). Todo widget
extiende Widget (Fieldset y EditableFieldset extienden Breakdown: en standby); todo lugar
HTML extiende HtmlContainer y vive bajo `html/`. El widget va a `ui/`; su lugar va a `ux/`
si su elemento puede tener contenido (`<button>algo</button>`), y si no (`<input>`), se queda
con el widget en `ui/`. La clasificación de cada pieza la declara ella misma (`classes`).

```bash
npm install
npm run dev          # http://127.0.0.1:5173/ (páginas: /, /http, /controls; la navegación está en el header)
npm run dev:server   # http://127.0.0.1:8787/
```
