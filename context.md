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

orden del catálogo
html -> catalogo de niveles con responsabilidad html
html/core -> core de responsabilidad html
html/core/primitives ->
contenedores que cruzan la frontera con html, y sirven de contenedores para los widgets
html/containers: -> contenedores con un nivel de recursividad, exclusivos en responsabilidad
html/widgets: -> los widgets que se componente con un contenedor, ya sea primitive o de containers

