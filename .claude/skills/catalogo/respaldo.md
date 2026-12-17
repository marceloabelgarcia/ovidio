# respaldo: por qué el catálogo es así

Las reglas del skill salen de cinco principios. Cuando quedan varias formas compatibles con las reglas, las preguntas de abajo desempatan. No inventan las partes ni el contrato de una pieza: eso sale de quien la usa, del vecino y del molde. Los principios desempatan sobre lo que ya existe: no piden crear capas, consts ni contratos nuevos. Los principios son una propuesta: los hizo Claude con Watson a partir de lo dicho, hasta que el usuario los confirme.

## Los cinco principios

### 1. La forma se lee como dato

Lo que una pieza es (su contrato, sus hijos, sus palabras) tiene que poder leerse sin ejecutarla: en su TypePart, en su port, en sus nombres. Lo que queda escondido en un cálculo no se puede comparar, reutilizar ni, más adelante, alimentar desde embeddings ni unir por resonancia de ports.

**Pregunta:** ¿esto se entiende leyendo las declaraciones, sin correr nada?

- Sí: `{ child: Phrase, port: { ...phrasePort, input: brand } }`, porque el hijo y su dato se ven.
- No: `items.map(...)` en el constructor, porque cuántos hijos hay y cuáles son solo se sabe al ejecutar. Vale aunque la lista sea fija: si se sabe cuántos son, se escriben.
- No: `typeof part.type === 'string'`, porque la forma que llega se adivina en vez de declararse.

**Reglas que salen de acá:** el port solo con sus tres canales, nada de lógica en lo declarativo, los obreros fijos escritos uno por uno, nada de tipos condicionales, ninguna const con nietos, el ejemplo fiel y sin decorado.

### 2. Cada cruce tiene un solo dueño, en el lugar más chico que lo puede nombrar

Un hecho que entra, un valor que se guarda, una orden que sale, una palabra que se envuelve: cada uno tiene un dueño, uno solo. El dueño es el nivel que ya existe, el más chico cuyo contrato puede nombrar lo que pasa. Arriba de él, la cosa ya llega resuelta. No se crea un nivel para tener dueño.

**Pregunta:** ¿quién es el dueño de esto? ¿Es el más chico que lo puede nombrar?

- Sí: el click lo siente ButtonContainer, no `HtmlContainer`. Si lo sintiera la base, el evento que sube por el DOM se contaría dos veces.
- Sí: el dueño dice su palabra propia. Una palabra heredada que también anda no la reemplaza cuando quien lo usa espera la propia.
- Sí: el dueño de una palabra la envuelve una vez (Fieldset pone el nombre de su legend como `text`). Desde ahí se pasa tal cual, sin volver a envolverla.
- No: un widget que cambia la forma de la data que le llega para que encaje en el contrato de otro (`wrap`, `translate`). Ese no es su cruce. Darle a cada hijo la parte que le toca no es traducir, y envolver la palabra de la que es dueño tampoco.
- No: una primitiva que carga sola al montarse. Cuándo actuar lo decide quien tiene esa responsabilidad, con un trigger.

**Reglas que salen de acá:** un solo cruce por primitiva (uno de los tres: almacén, trigger o execute; no quiere decir un solo evento), el sensor en la primitiva, la primitiva no decide cuándo, ningún widget traduce, las categorías van por frontera, un lugar no mezcla alojar con pintar.

### 3. El todo nace de sus partes

Primero existe lo chico, después lo que lo combina. La responsabilidad de un nivel aparece al combinar a sus hijos, y por eso su nombre llega después. Que una cosa dependa de otra tiene que leerse en el árbol de carpetas.

**Pregunta:** ¿lo que uso ya existe más abajo? ¿Esta dependencia se ve en el árbol?

- Sí: un container hecho con el contrato de otro, `[...viewContainer.type, boxClass]`.
- Sí: lo que combina a dos hermanos va en su tío.
- No: una carpeta que importa a una hermana; ahí «se corta el hilo».
- No: una clase intermedia entre `Widget` y el widget. Comparte comportamiento por herencia, y eso no se ve en el port.

**Reglas que salen de acá:** el orden inductivo, el tío, primero la pieza y al lado su ejemplo, el widget extiende `Widget` directamente, el container se arma con el contrato de otro, el relevamiento antes de construir.

### 4. Una sola fuente para cada cosa

Un valor vive en su caja, y la señal lleva su referencia, no una copia. Una palabra se define en un lugar, y el resto la importa dentro de un contrato. Un contrato se hereda con spread, no se reescribe.

**Pregunta:** ¿esto crea una segunda fuente para algo que ya tiene una?

- No crea: el ejemplo hace `{ ...xPort, input: dato }`. Importa el contrato y solo reemplaza lo que elige.
- Crea: declarar otra vez `href` en un widget cuando la primitiva ya lo exporta. Son dos definiciones de lo mismo.
- Repetir no es lo mismo que duplicar. Escribir dos obreros fijos uno por uno repite forma y deja visible cuántos hay: no crea dos fuentes.

**Reglas que salen de acá:** el valor en su caja, las palabras sin duplicar, las palabras dentro de los contratos, el contrato heredado con spread, el ejemplo que importa el contrato.

### 5. Saber qué se sabe

Hay cuatro clases de saber:
- lo que el usuario decidió;
- lo que el código sano muestra;
- lo que el molde generaliza;
- lo que nadie decidió todavía.

Un concepto nuevo del lenguaje cambia el lenguaje, y el lenguaje es del usuario. Son conceptos nuevos una clave del port, un mecanismo, o algo que el core o la base tendrían que leer. Un nombre local para una pieza que sigue un molde no es concepto nuevo: se pone y se dice provisional.

Lo que nadie decidió se elige así: solo cuando quien lo usa, el vecino y el molde no deciden, y la elección es local y reversible, va la de menor compromiso que deje entero el contrato que se pide, provisional y dicha. No es falla. Si cambia un contrato que otros usan, se pregunta.

**Pregunta:** ¿esto lo vi, me lo dijeron o lo estoy suponiendo?

- Visto: el vecino de la misma familia escribe `: TypePart`. Se copia.
- Supuesto: el orden de las opciones de un hueco, cuando ningún consumidor elige. La primera vale por defecto, así que el orden no es neutro; cuál va primero no está decidido. Se elige, se marca provisional y se dice.
- Concepto nuevo: una clave nueva en el port, un helper en `HtmlContainer`. Se para y se pregunta en prosa.

**Reglas que salen de acá:** la fidelidad al código, los nombres del usuario, parar ante lo nuevo, vale la regla más nueva, lo descartado se guarda, la elección libre, verificar que el dato se vea.

## Qué gana cuando chocan

1. **Lo decidido por el usuario.** Son las secciones 3 y 5 del skill y `conocimiento.md`. Si dos decisiones chocan, vale la más nueva.
2. **El código sano de la misma familia.** Sano es el que no está en la tabla de anti-moldes (sección 4) y no viola las secciones 3 y 5. El que las viola es un anti-molde, no un vecino.
3. **El molde.**
4. **La elección mínima entre opciones equivalentes**, provisional e informada. Lo mínimo desempata; no reemplaza lo que pide quien usa la pieza.

Romper una pieza para que el conjunto quede coherente está permitido solo si la pieza contradice el punto 1. Si lo que se rompe es el punto 1, hay que preguntar.

## Alcances que suelen confundirse

- **Sin comentarios** vale para el código del catálogo. El skill y sus documentos sí explican.
- **Sin nietos** no impide la profundidad: un tipo hondo se arma con consts que se refieren por nombre, un nivel cada una.
- **Lo declarativo no lleva lógica** no quiere decir que el widget no tenga responsabilidad. La tiene, y la declara con qué hijos combina y qué dice su port, no con un cálculo.
- **Leer el noun propio en `appendChildren`** (molde D) está permitido. La prohibición de lógica alcanza al constructor, y en `appendChildren` se toman las partes por posición, que es el contrato de la página.
- **Verificar que el dato se vea** prueba que se pinta, no que el contrato esté bien: la señal y la caja se miran con pasos de la sonda.
