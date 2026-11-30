# ovidio

Gramática Widget / Mother. Catálogo semántico + app runtime.

```
src/
  core/                 # invariante: Widget, Mother, Matrix, Breakdown
  catalog/
    html/               # la realidad del DOM
      core/             #   frontera: HtmlContainer, su vocabulario (input, click, change) y sensing
      ui/               #   los widgets (index.ts)
      ux/               #   los lugares (container.ts), agrupados:
        app/            #     app, link, nav, router
        controls/       #     button, input, output, slider, toggle
        form/           #     form, fieldset, label
        container/      #     Container (la etiqueta y la clase que le pidan); adentro, dialog y panel
        display/        #     el <div> de Display cuando no tiene sustantivo
    services/           # la realidad de la red
      core/             #   frontera: HttpContainer y su vocabulario (load, fail, error)
      fetch/            #   FetchContainer; el widget Get en get/
    example/            # niveles armados con las piezas: app (la app del demo), form, controls, card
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
navegación con sus hermanos (`form`, `controls`, `card`).

Cada pieza es un par: `index.ts` (el widget) y `container.ts` (su lugar). Todo widget
extiende Widget (Fieldset y EditableFieldset extienden Breakdown: en standby); todo lugar
HTML extiende HtmlContainer y vive bajo `html/`. El widget va a `ui/` y su lugar a `ux/`,
en el grupo que le toca (2026-11-30, un intento). La clasificación de cada pieza la declara
ella misma (`classes`).

```bash
npm install
npm run dev          # http://127.0.0.1:5173/ (páginas: /, /http, /controls, /card; la navegación está en el header)
npm run dev:server   # http://127.0.0.1:8787/
```
