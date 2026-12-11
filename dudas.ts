export const doubts = [
  {
    question: 'square-root junta html y math, y corre solo en el navegador. En b4aef9f quedó en pipetree/catalog/example. Con tu respuesta 3 (lo que usa app y server va en pipe, lo puramente html va en html), square-root no cruza runtimes. ¿Vuelve a src/catalog, por ejemplo a catalog/example, que es el tío de html y math, o se queda en pipetree/catalog/example?',
    answer: '«Squareroot es un ejemplo, su contenedor es parecido a un tester o algo así, porque ese nivel no tiene mucha razón de existir aún.» «No es tan importante máster container, son del grupo de cosas que faltan revisar»',
  },
  {
    question: 'sqrt e invoice (catalog/example/load) juntan services y math, en el navegador, y su Get pide el mock, no el server. Con tu respuesta 3 no serían de pipe. ¿Se quedan donde están, y el paso de tejerlos en pipetree deja de existir?',
    answer: '',
  },
  {
    question: 'Dijiste que el último nivel de example debería estar en el nivel app. ¿Quiere decir que app/main.ts junta los examples de cada catálogo (html, math, services…), y que esos juntadores son el paso del main del navegador que espera nombres?',
    answer: '',
  },
  {
    question: 'Tu respuesta 2 dice «que sea levels si hay algo nuevo» y también «siguen siendo widgets similar al catálogo». Hoy pipetree/catalog/process/levels tiene Process y Log, que son widgets como los de src/catalog/html/widgets, sin nada nuevo. ¿La carpeta queda levels desde ya, o se llama widgets como en src/catalog mientras no haya nada nuevo, y pasa a levels cuando aparezca lo de los levels activos esperando el flujo? No renombro nada hasta tu respuesta.',
    answer: '',
  },
  {
    question: 'Validar triggers (que cada trigger de un hijo tenga un hermano que cuente ese hecho por relations) da un ✗ falso en square-root: Log hace show cuando rooted, y nadie lo cuenta en la receta, porque Sqrt agrega su relation rooted dentro de su constructor ({ ...port, relations: [identity, ...relations] }). Lo mismo hacen add, multiply y round en math/operators, sensing() en html/core/types.ts (Toggle y Slider), y math/equations/invoice, que arma su input propio. Son 6 lugares en src/catalog. El lector no ve lo que se arma dentro de un constructor sin construir la pieza, y construir es correr: Input ni construye en node porque pide DOM. ¿Lo que una pieza agrega a su port se exporta como dato, igual que la receta de un level, o validar triggers se queda sin ver esas relations?',
    answer: '',
  },
  {
    question: 'Validar triggers da otro ✗ falso en catalog/example/load/sqrt: Get hace load cuando load, y ningún hermano lo cuenta, porque load baja de arriba. Widget.execute reparte la orden en la matrix del level con la misma clave, y esas claves son las fuentes del port.trigger del propio level. La receta (Children) no lo dice; el port del level sí, el mismo que recibe new Runtimes(port). ¿validate recibe la receta junto con el port del level? No suma ninguna palabra, pero cambia lo que trae la orden validate: hoy trae solo la receta.',
    answer: '',
  },
]
