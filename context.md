intención y objetivo
este repo no es una app para usarse, estamos construyendo algo nuevo
el core es literal el corazón que hace funcionar todo de la misma manera
las primitivas se declaran con su única responsabilidad
cada cosa que construimos tiene que ser compatible con lo que ya existe
lo que construimos sirve para demostrar que la capacidad del core es lo que es
todo nace del typepart: es el lenguaje que crece, nivel por nivel
el port es ese lenguaje en tres canales (input, relations, trigger), que cruzan las fronteras y son universales
con los types y la combinación de primitivas se construye cualquier especie
no son líneas de flujo, son niveles de trabajo: el valor se queda en su caja, los hechos suben, las órdenes bajan

reglas
no escribir ningun comentario en ninguna parte
no tocar el core, no inventar nada, solo cuando se lo pide claro y explícitamente
el código es siempre en ingles
Los TypePart siempre se definen en un nivel padre con hijos, sin nietos

orden del catálogo
html -> catalogo de niveles con responsabilidad html
html/core -> core de responsabilidad html
html/core/primitives ->
contenedores que cruzan la frontera con html, y sirven de contenedores para los widgets
html/containers: -> contenedores con un nivel de recursividad, exclusivos en responsabilidad
html/widgets: -> los widgets que se componente con un contenedor, ya sea primitive o de containers

orden de las realidades
cada realidad (dom, node server, postgres, math...) se ordena igual, por niveles:
base -> el container donde vive lo físico: el element, el http server, el pool, el engine
aloja -> donde nace el runtime de los hijos: en dom es colgar un element dentro de otro, en node es nacer dentro del runtime del padre
inner -> lo que el lugar lleva adentro, en el lenguaje de su frontera, y termina el árbol: text y html en dom, el body de una respuesta, el sql de un query
un mismo lugar no mezcla alojar con inner

la frase de una primitiva
el sustantivo es quien hace la acción (en ui es el usuario)
la primitiva ejecuta una acción, coherente con lo que significa, y la cuenta conjugada
el container es lo físico donde sucede
el port.input es lo que se carga, la caja
el sensor conecta los dos mundos: del sensor hacia afuera es lo que sucede fuera del alcance del lenguaje del nivel (mother); hacia adentro se cuenta con el lenguaje conocido

los tres cruces
almacén -> el valor de lo físico va y viene de la caja (Boxes) -> en el port es input, que nombra la caja -> en html: field
trigger -> la realidad entra a la cadena como hecho (teclado, mouse), relations lo traduce -> en el port es relations -> en html: button, un trigger de nacimiento
execute -> la cadena sale a la realidad -> en el port es trigger, lo que el lugar espera -> en html: output, log
el widget tiene los tres en su port porque es un nivel; cada primitiva tiene su cruce, uno solo
el sensor es de la primitiva, nunca de la base: los eventos suben por el dom, y las relations de un nivel que no es primitiva traducen lo que cuentan sus hijos, no lo que pasa en su elemento
un trigger de nacimiento no lleva valor: lo físico no viaja por la cadena

el contrato
el contrato de un lugar define el alcance de su port
nace en la primitiva, desde un lenguaje común del core de su frontera (html/core)
los typepart se crean como primitivas y se combinan igual que containers y widgets: cada combinación da algo nuevo que se puede volver a combinar con otro contrato
el contrato se va heredando, y cada nivel exporta su vocabulario con el tipado adecuado, para que quien lo importa tenga parte resuelta
los widgets extienden el contrato con input, trigger y relations
un widget es un nivel: el padre con sus hijos y la mother que los contiene, donde nació el runtime
el example es el inner del catálogo: donde se manifiesta el caso de uso de esa combinación

el lenguaje
un typepart no es solo el nombre de un tipo, es una relación: class -> sus clases, element -> sus elements
el core de una realidad ofrece la colección completa; cada primitiva ofrece un recorte (view: div, span; box: flex-col, flex-row)
en html el condimento principal son los elements, con su aspecto: class
cada primitiva ofrece su typepart como catálogo; los examples son las agujas: con un contrato bien hecho pasa a widget reutilizable y se cataloga
pipetree es el catalogador: organiza lo que ofrece cada pieza para que un intérprete lógico pueda tejer

el nivel
la última responsabilidad de un nivel es su out: la frase en el lenguaje del padre, su relation
lo que para los hermanos es execute, para el nivel es un dispatch hacia el nivel de afuera; los dispatch suben, los execute bajan, todo sucede en matrix
relations es transversal: con ella la primitiva enciende sus sensores (adentro) y el nivel cuenta su frase (afuera)

pipetree
pipetree vive afuera del catálogo, es el tío: lee el catálogo y nadie en el catálogo lo importa
core -> la gramática; catalog -> las realidades, sus palabras y sus piezas; pipetree -> lee lo que ofrece cada pieza; el intérprete le pregunta y teje
lo que para un nivel es un árbol entero, para el de arriba es una primitiva: solo ve su port
pipetree valida y descubre sobre typeparts, con margen por grupos: qué entra en un port y qué nivel resuena

