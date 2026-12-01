import type { Plan } from './index'

/** Preguntas abiertas del core: ninguna bloquea, pero cambian cómo se lee. */
export const plan: Plan = {
  title: 'Decisiones abiertas del core',
  status: 'open',
  updated: '2026-11-30',
  why: 'El core quedó ordenado (lo vertical es del jefe, lo horizontal del lugar, una Matrix por nivel), pero quedan preguntas de gramática y de flujo.',
  agreed: [
    '"El port siempre es input, trigger, relations."',
    '"No quiero romper mi core." Los conceptos nuevos se diseñan juntos antes de escribir código.',
    '"No hay que inventar más nada de core, solo ir ajustando cosas que sean genéricas."',
    '"No es cuestión de automatizar la carga": algo automático necesita un trigger con dueño. Quizás una primitiva que haga el primer `mounted`; todavía no se inventa.',
    'Una capacidad más en el core (2026-11-27): la profundidad, `Breakdown` en `core/breakdown.ts`. Es un Widget cuyos hijos salen de la forma de su sustantivo, no de una receta escrita. Nació de Fieldset (ver catalog).',
    '"Vale, probemos, pero con cuidado de no romper la esencia del widget; no sé qué implica arreglarlo" (2026-11-30), por la card: Breakdown era el único jefe que no escribía su lugar (lo armaba con `new Self.place(port)`, solo con el port), y por eso no aceptaba un Container. Queda en `core/breakdown.ts` una sola cosa, sin tocar Widget, Mother, la matriz ni el port: la subclase puede escribir su lugar, `super(port, lugar)`; sin eso, `place` como antes. Fieldset y EditableFieldset no cambiaron (ver /http). Se probó también que Breakdown eligiera la pieza de cada parte por `accepts` (`pieces`), y se sacó el mismo día: "accepts… es lo más grave", "has hecho cosas ahí que se fueron de mi control", y "vale, hazlo así". El core no lee `accepts`.',
  ],
  proposed: [
    'El arco reflejo inclina el flujo hacia la opción b: lo local se resuelve local.',
  ],
  open: [
    'Flujo innecesario: lo que nadie relata hoy sube hasta la raíz (a). b: se queda en su nivel. c: sube solo si alguien arriba lo espera.',
    'Un widget espera un solo `trigger`. Un botón que se deshabilita y se habilita necesita dos órdenes; un layout reacciona a varios estados.',
    '`execute` recibe hechos y órdenes (el Modal reacciona a `failed`, Get a la orden `load`): ¿se lee como "actuá" o como "obedecé"?',
    'Ciclo de vida: el `mounted`, y desmontar. Hoy navegar es recargar la página. La persistencia lo necesita para restaurar (ver history).',
    '`Widget` admite nacer sin lugar (`mother: Mother | null`) y nadie lo usa. Si el lugar fuera obligatorio, se van los `?.` y el `!`.',
    '`tell(sentence, output)` solo usa `output.resource`.',
    'Del lugar escrito por la subclase (2026-11-30): el constructor de Breakdown es (port, lugar) y el de Widget (lugar, hijos, port). El port va primero porque la receta crea cada hijo solo con su port.',
  ],
  related: ['resonance', 'history', 'names', 'page'],
}
