intención y objetivo
este repo no es una app para usarse, estamos construyendo algo nuevo
el core es literal el corazón que hace funcionar todo de la misma manera
las primitivas se declaran con su única responsabilidad
cada cosa que construimos tiene que ser compatible con lo que ya existe
lo que construimos sirve para demostrar que la capacidad del core es lo que es

reglas
no escribir ningun comentario en ninguna parte
no tocar el core, no inventar nada, solo cuando se lo pide claro y explícitamente
el código es siempre en ingles
Los TypePart siempre se definen en un nivel padre con hijos, sin nietos

orden inductivo
primero lo más pequeño: las primitivas y los primeros types, como el core; después lo que los combina
una carpeta debajo de un hijo no puede usar a los hermanos de ese hijo: se corta el hilo
lo que combina a varios hermanos no es su hermano ni su padre, es su tío: va a la par de la carpeta que los agrupa y los colecciona
si esa carpeta no existe es porque todavía no hubo clasificación
hacer algo en común (ports, examples) es la señal para crear el padre que agrupa; dentro de ese padre va la definición en común, al lado del grupo