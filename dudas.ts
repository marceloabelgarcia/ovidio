export const doubts = [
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
    question: 'Validar triggers (que cada trigger de un hijo tenga un hermano que cuente ese hecho por relations) da un ✗ falso en square-root: Log hace show cuando rooted, y nadie lo cuenta en la receta, porque Sqrt agrega su relation rooted dentro de su constructor ({ ...port, relations: [identity, ...relations] }). Lo mismo hacen add, multiply y round en math/operators, sensing() en html/core/types.ts (Toggle y Slider), math/equations/invoice, que arma su input propio, y html/widgets/text y html/widgets/html, que le arman un input propio al InnerContainer (super(new InnerContainer({ ...port, input }), [], port)). Son 8 lugares en src/catalog. El lector no ve lo que se arma dentro de un constructor sin construir la pieza, y construir es correr: Input ni construye en node porque pide DOM. ¿Lo que una pieza agrega a su port se exporta como dato, igual que la receta de un level, o validar triggers se queda sin ver esas relations?',
    answer: '',
  },
  {
    question: 'Validar triggers da otro ✗ falso en catalog/example/load/sqrt: Get hace load cuando load, y ningún hermano lo cuenta, porque load baja de arriba. Widget.execute reparte la orden en la matrix del level con la misma clave, y esas claves son las fuentes del port.trigger del propio level. La receta (Children) no lo dice; el port del level sí, el mismo que recibe new Runtimes(port). ¿validate recibe la receta junto con el port del level? No suma ninguna palabra, pero cambia lo que trae la orden validate: hoy trae solo la receta.',
    answer: '',
  },
  {
    question: 'En los chunks por tema, ¿quién fija el verbo de cada pieza de content? En math, MathContainer elige su operación por la relation que lee de su port, y por eso Sqrt arma su relation identity dentro del constructor: así la clase fija su verbo (es el caso de la duda de las relations propias). Si las relations se declaran en la receta, el verbo pasa a vivir en la receta: { child: Divide, port: { relations: [divided] } } divide, pero { child: Segment, port: { relations: [divided] } } también dividiría, y Divide, Vectorize y Segment serían tres clases iguales. Caminos: (a) tres clases iguales, el nombre solo documenta; (b) una sola clase, y el verbo lo dice la receta; (c) cada clase le pasa su acción al container, new ContentContainer(contentContainer, port, actions.divide), y la receta declara solo lo que cuenta: el container ya no elige por relations, distinto de math; (d) la operación es un hueco del contrato, como command en processContainer: sentences = [{ name: operation, type: divide }, text], y la regla del hueco la lee como elección. ¿Cuál?',
    answer: 'El verbo nace en la primitiva, sube de nivel cuando se trabajo y en relations debe decir cuando sube. Si tienes una responsabilidad mayor, con el desglose sabíamos todas las acciones relacionadas, eso no lo tenemos en Ovidio, pero tú lo deberías saber, que hay un orden que forma cada nivel y va cumpliendo cada responsabilidad con la de sus hijos, eso es ovidio',
  },
  {
    question: 'En los chunks por tema, el texto de varios párrafos tiene que entrar por html. Input solo puede ser <input>, porque fieldElement tiene una sola opción. Medido en Chrome headless: si el valor de un <input> se pone por código (lo hace execute de FieldContainer, el.value = …), los saltos de línea se borran sin dejar espacio, la última oración de un párrafo se pega a la primera del siguiente, y el cuento da 44 oraciones y 7 chunks en lugar de 47 y 9; si entra por edición (insertText), los saltos pasan a espacios y da 47 y 9; un pegado real no está medido. Un <textarea> guarda los saltos y da 47 y 9. Sumarlo sería agregar textarea a type-part.ts, como input, y a las opciones de fieldElement: el sustantivo lo elige con { name: element, type: textarea }. FieldContainer ya lee el valor como string (el.type de un textarea es textarea), y el atributo type=text que pone inputType por defecto no lo cambia. ¿Se suma textarea como elección de fieldElement, o el texto entra por Input?',
    answer: '',
  },
  {
    question: 'En los chunks por tema, la salida, en dos preguntas. Hoy ninguna pieza muestra los chunks: Log pinta un li por hecho y corta el JSON en 80 caracteres ("[0,1,1,2,…"); Text y Html escriben su texto una vez, en el constructor, porque InnerContainer no tiene execute; Radio arma sus opciones al construirse. Y la caja chunks guarda un número de chunk por oración (el motor da 9 chunks para las 47 oraciones del cuento), no los textos. (1) ¿segment etiqueta, un número de chunk por oración como hoy en el motor, y un verbo aparte junta las oraciones por chunk (unas 6 líneas en el motor y una acción más), o segment ya devuelve los grupos? (2) ¿El ejemplo necesita una lista estructurada de chunks, que es el pendiente 1 de primitives.md, «Decidir qué son los hijos del sustantivo cuando hay una lista. Esto también lo necesita select», junto con «Falta decidir por dónde viaja una lista», o alcanza con un texto vivo: InnerContainer recibe execute y reemplaza su texto cuando llega la caja de su sustantivo (unas 6 líneas; hoy la tabla de ports de primitives.md dice que inner no tiene execute)?',
    answer: '',
  },
]
