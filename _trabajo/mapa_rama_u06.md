

# U6 — Interbloqueos {#u6}

> 📖 Tanenbaum, cap. 6 (págs. 433–461) + 2.3.5 semáforos (págs. 128–130) + 11.3.1 capa del kernel de Windows (págs. 837–840) + 11.4.1 sincronización en Win32 (págs. 869–870) + resumen de la cátedra U6 (págs. 101–109: 6.1, 6.2, 6.4, 6.5, 6.6) + exámenes (`fuentes/examenes_interbloqueos.pdf`)
> 📄 Repaso U6, 23 págs. — la clase completa; mapa de la unidad en la pág. 1; cierre y lo que más se toma en las págs. 22–23

La pregunta que recorre la unidad: **¿qué pasa cuando varios procesos retienen recursos y cada uno espera uno que tiene otro, y qué puede hacer el SO al respecto?** Primero los **recursos** y cómo se piden, después la **definición** y las **4 condiciones**, y después las **4 estrategias**: ignorar (avestruz), detectar y recuperar, evitar (banquero) y prevenir. Cierra con otras formas de «no progresar» (bloqueo activo, inanición) y los casos de estudio.

- 🧠 **Esqueleto de la unidad**: recursos → definición + Coffman + grafo → avestruz → detección (grafo / matrices) → recuperación → evitación (trayectorias, estados seguros, banquero) → prevención → otras cuestiones → casos.
- 🧠 **Las 4 estrategias en una línea**: avestruz = no hago nada · detección = dejo que pase y lo arreglo · evitación = decido caso por caso antes de prestar · prevención = por diseño, una condición nunca se cumple.

## Tema 1 — Recursos y orden de adquisición {#u6-recursos}

> 📖 cap. 6.1, págs. 434–437 (figs. 6-1 y 6-2)
> 📄 Repaso U6, pág. 1 — "Tema 1 — Recursos y orden de adquisición"

- **Recurso** — cualquier cosa que se debe **adquirir, usar y liberar** con el tiempo: un dispositivo (impresora, grabador, cinta) o algo de software (un registro de BD, una entrada de una tabla, un mutex).
  - 🔢 **Secuencia de uso de un recurso**
    1. **Solicitar** el recurso (si no está disponible, el proceso espera: se bloquea o reintenta).
    2. **Usar** el recurso.
    3. **Liberar** el recurso.
- **Recurso apropiativo** {#u6-apropiativo} — se le puede **quitar** al proceso que lo tiene **sin efectos dañinos**. Ejemplo: la **memoria** (se intercambia a disco y se devuelve después) 🔗 [[u3-intercambio]].
- **Recurso no apropiativo** — no se le puede quitar sin que el cómputo **falle**. Ejemplo: un **grabador de CD** a mitad de una grabación (el CD queda arruinado).
  - 🧠 **Los interbloqueos involucran recursos NO apropiativos.** Con los apropiativos, el «casi interbloqueo» se deshace quitándole el recurso a uno.
  - Ejemplo del libro: A tiene la impresora y B tiene los 256 MB de RAM; A necesita la RAM para imprimir. No es interbloqueo: el SO **intercambia a B a disco**, A imprime y libera.
- **Adquirir con semáforos (fig. 6-1)** {#u6-orden} — un semáforo por recurso, inicializado en 1: `down(&recurso)` antes de usarlo, `up(&recurso)` después.
  - **Fig. 6-2 (a): mismo orden** — los dos procesos hacen `down(&r1); down(&r2)`. El que gana r1 sigue; el otro espera **sin tener nada**. Sin interbloqueo.
  - **Fig. 6-2 (b): orden distinto** — A hace `down(r1); down(r2)` y B hace `down(r2); down(r1)`. Si A toma r1 y B toma r2, cada uno espera al otro: **interbloqueo**.
  - 📌 **El orden de los `down` decide si hay interbloqueo.** Los `up` pueden ir en cualquier orden.
  - 🔗 Es el mismo error del productor-consumidor con los `down` invertidos [[u2-semaforos]] y de los filósofos que toman todos el izquierdo [[u2-filosofos]].
- **Cómo graficar un problema de orden de adquisición** (técnica de la clase)
  1. Escribir cada proceso en una columna con sus `down` en orden.
  2. Armar el **intercalado peor**: cada proceso hace su **primer** `down` y después todos intentan el segundo.
  3. Dibujar el grafo: recurso → proceso que lo tiene; proceso → recurso que espera.
  4. Si hay ciclo → interbloqueo. Para arreglarlo, hacer que **todos pidan en orden creciente**.
  - Ejemplo de 3 procesos (A: R1, R2; B: R2, R3; C: R3, R1) → ciclo A → R2 → B → R3 → C → R1 → A. Solución: **C pide R1 antes que R3**.
- ⚠️ **En el intercalado escribí la secuencia completa de pasos** (A `down(R1)`, B `down(R2)`, C `down(R3)`, después los tres segundos `down` que se bloquean), no solo el estado final.
- ⚠️ La solución se dice exacta: «**C invierte sus dos `down`**: pide R1 primero y R3 después», no «que C no tenga R3».
- **Simulador**: `unidades/u06-interbloqueos/visuales/orden_adquisicion.html` (vos sos el planificador: elegís qué proceso ejecuta la siguiente línea).

## Tema 2 — Definición, condiciones de Coffman y grafos ★★ {#u6-definicion}

> 📖 cap. 6.2, págs. 437–441 (figs. 6-3 y 6-4)
> 📄 Repaso U6, pág. 4 — "Tema 2 — Definición, condiciones de Coffman y grafos"

- **Interbloqueo (deadlock)** — «Un conjunto de procesos se encuentra en un interbloqueo si cada proceso del conjunto está esperando un evento que sólo puede ser ocasionado por otro proceso del conjunto».
  - Normalmente el evento es la **liberación de un recurso** (interbloqueo de recursos).
  - Ninguno puede ejecutarse, liberar nada ni ser despertado. Están **BLOQUEADOS** y **no gastan CPU**.
  - ❓ Deadlock = interbloqueo = bloqueo mutuo (traducciones).
- **Las 4 condiciones de Coffman (1971)** {#u6-coffman} — tienen que darse **las cuatro a la vez**; si falta una, no hay interbloqueo.
  1. **Exclusión mutua** — cada recurso está asignado a **un solo proceso** o está disponible.
  2. **Contención y espera** (retención y espera) — un proceso que **tiene** recursos puede **pedir** más.
  3. **No apropiativa** — los recursos otorgados **no se pueden quitar**; el proceso los libera explícitamente.
  4. **Espera circular** — hay una **cadena circular** de dos o más procesos, cada uno esperando un recurso del siguiente.
  - 🧠 **«Ex-Con-No-Cir»**: Exclusión, Contención, No apropiación, Circular.
  - ⚖️ **Coffman (interbloqueo) ≠ las 4 condiciones de la región crítica** (U2: exclusión mutua, sin suposiciones de velocidad, nadie fuera de su región bloquea, nadie espera para siempre) [[u2-cuatro-condiciones]].
- **Grafo de asignación de recursos (Holt, 1972)** {#u6-grafo} — procesos = **círculos**, recursos = **cuadrados**.
  - **Recurso → proceso**: el recurso está **asignado** a ese proceso.
  - **Proceso → recurso**: el proceso **espera** ese recurso (está bloqueado).
  - Un **ciclo** en el grafo es la espera circular.
  - 📌 **«Si hay un ciclo, hay interbloqueo»** → **FALSO en general.**
    - Con **una instancia** por recurso: ciclo ⇔ interbloqueo.
    - Con **varias instancias**: el ciclo es **necesario pero no suficiente**. Un proceso **fuera del ciclo** puede liberar una instancia y romperlo → hay que usar las **matrices** [[u6-deteccion-matrices]].
  - ⚠️ **Dije que todo ciclo cerrado es interbloqueo.** Con impresora de 2 instancias (una a A, otra a C, que no espera nada) hay ciclo A → Escáner → B → Impresora → A, pero C termina, libera y B y A siguen.
- **Ejemplo del libro (fig. 6-4)** — A pide R y S, B pide S y T, C pide T y R. Con el orden de pedidos del ejemplo, el round robin termina en un ciclo; si el SO **suspende a B** y deja correr primero a A y C, no hay interbloqueo. 🧠 **El orden en que el SO otorga lo cambia todo** (puerta a la evitación).
- **Las 4 estrategias (pág. 441)** {#u6-estrategias}
  1. **Ignorar** el problema (avestruz) [[u6-avestruz]].
  2. **Detección y recuperación**: dejar que ocurra, detectarlo y actuar [[u6-deteccion-ciclos]] [[u6-recuperacion]].
  3. **Evitación dinámica**: asignar con cuidado [[u6-seguro]] [[u6-banquero]].
  4. **Prevención**: negar estructuralmente una de las 4 condiciones [[u6-prevencion]].
- ⚠️ **Spooling**: no hace que «un proceso a la vez» use la impresora; hace que **ningún proceso de usuario** la tenga asignada (solo el demonio). Por eso ataca la **exclusión mutua**.
- ⚠️ **Por qué la tabla de procesos no se puede tratar igual**: porque **no se puede poner en spool** (el proceso necesita su entrada **ahora** para existir), no «porque la exclusión mutua evita condiciones de carrera».

## Tema 3 — El avestruz y la detección con un recurso de cada tipo {#u6-deteccion-ciclos}

> 📖 cap. 6.3, págs. 441–442 · cap. 6.4.1, págs. 442–444 (fig. 6-5)
> 📄 Repaso U6, pág. 5 — "Tema 3 — El avestruz y la detección con un recurso de cada tipo"

- **Algoritmo del avestruz** {#u6-avestruz} — **meter la cabeza en la arena** y hacer como que no pasa nada.
  - Criterio: **frecuencia del problema contra costo de la solución**. Si el interbloqueo ocurre cada varios años y prevenirlo impone restricciones a todos, se ignora.
  - UNIX y Windows lo usan, por ejemplo con la **tabla de procesos llena** o la **tabla de nodos-i**.
  - El matemático lo considera inaceptable; el ingeniero pregunta cada cuánto pasa.
  - Ejemplo de la clase: en una **PC**, avestruz (se reinicia); en un **respirador**, inaceptable (un solo cuelgue cuesta una vida) → evitar o prevenir.
- **Detección con un recurso de cada tipo** — se arma el grafo y se busca un **ciclo**: todos los procesos del ciclo están interbloqueados.
  - 🔢 **Algoritmo de DFS del libro (6 pasos)**, para cada nodo N del grafo:
    1. Inicializar **L** como lista vacía y desmarcar todos los arcos.
    2. Agregar el nodo actual al final de L y verificar si ya aparece **dos veces** en L. Si es así, **hay un ciclo** → terminar.
    3. Desde el nodo actual, ver si hay algún **arco saliente no marcado**. Si hay, ir al paso 4; si no, al paso 5.
    4. Elegir un arco saliente no marcado al azar, **marcarlo**, seguirlo hasta el nuevo nodo actual e ir al paso 2.
    5. Si este nodo es el inicial, **no hay ciclos** desde él → terminar. Si no, es un **punto muerto**: quitarlo de L, **volver** al nodo anterior y seguir en el paso 3.
    6. Repetir desde cada nodo del grafo.
  - Ejemplo fig. 6-5: 7 procesos (A–G) y 6 recursos (R–W). Hay ciclo **T → E → V → G → U → D → T**: **D, E y G** están interbloqueados; A, C y F no.
- 📌 En un desarrollo poné **las dos cosas**: la **DFS** dice **si** hay ciclo; la **cadena de liberaciones** dice **por qué** todos terminan.
- ⚠️ Respondí «no hay interbloqueo» con la DFS bien hecha, pero **faltó la cadena de liberaciones** (S libre → F termina → E obtiene W → E termina → D → G → los demás).
- **Simulador**: `unidades/u06-interbloqueos/visuales/deteccion_ciclos.html` (fig. 6-5 paso a paso con la lista L y los arcos marcados; escenarios ciclo de 3 y arreglado).

## Tema 4 — Detección con varios recursos de cada tipo ★★ {#u6-deteccion-matrices}

> 📖 cap. 6.4.2, págs. 444–447 (figs. 6-6 y 6-7)
> 📄 Repaso U6, pág. 7 — "Tema 4 — Detección con varios recursos de cada tipo"

- **Las 4 estructuras (fig. 6-6)**, con n procesos y m clases de recursos:
  - **E — vector de recursos existentes** — cuántos hay en total de cada clase.
  - **A — vector de recursos disponibles** — cuántos están libres ahora.
  - **C — matriz de asignaciones actuales** — fila i = lo que **tiene** Pi.
  - **R — matriz de peticiones** — fila i = lo que **pide ahora** Pi.
  - 🧠 **Invariante**: para cada recurso j, **Σ Cij + Aj = Ej** (lo asignado más lo libre es el total). Sirve para calcular A cuando el enunciado da E y C.
- 🔢 **Algoritmo de detección (3 pasos)**
  1. Buscar un proceso **no marcado** Pi cuya fila de **R sea ≤ A** (componente por componente).
  2. Si existe: **A = A + Ci** (se supone que termina y devuelve todo), **marcarlo** y volver al paso 1.
  3. Si no existe ninguno: terminar. **Los procesos no marcados están interbloqueados.**
  - ⚖️ **Por qué se suma Ci y no Ri**: Pi recibe Ri (A − Ri, Ci + Ri) y al terminar devuelve todo: (A − Ri) + (Ci + Ri) = **A + Ci**. Lo prestado se cancela.
  - 🧠 **Autoverificación**: si nadie quedó interbloqueado, al final **A = E**.
- **Ejemplo resuelto: fig. 6-7** — 4 recursos (cintas, plotters, escáneres, CD-ROM), E = (4 2 3 1), A = (2 1 0 0).
  1. P1 no puede (le falta CD-ROM); P2 no puede (le falta escáner); **P3** sí: A = (2 1 0 0) + (0 1 2 0) = **(2 2 2 0)**.
  2. **P2** sí: A = (2 2 2 0) + (2 0 0 1) = **(4 2 2 1)**.
  3. **P1** sí → todos terminan. **Sin interbloqueo**, orden P3, P2, P1.
  - **Variante**: si P3 pide además un CD-ROM, nadie puede → **los tres interbloqueados**. (Errata de la traducción: dice «proceso 2» donde es el proceso 3.)
- **¿Cuándo correr la detección? (pág. 447)**
  - En **cada petición** de recurso: detecta lo antes posible, pero consume mucha CPU.
  - **Cada k minutos**.
  - Cuando **el uso de la CPU cae** por debajo de un umbral (muchos procesos interbloqueados → pocos ejecutables).
- **Simulador**: `unidades/u06-interbloqueos/visuales/deteccion_matrices.html` (E, C y R editables, paso a paso; modo banquero para la fig. 6-12).

## Tema 5 — Recuperación de un interbloqueo {#u6-recuperacion}

> 📖 cap. 6.4.3, págs. 447–448
> 📄 Repaso U6, pág. 9 — "Tema 5 — Recuperación de un interbloqueo"

- **Recuperación por apropiación** — **quitarle** temporalmente un recurso a su propietario y dárselo a otro. Muchas veces requiere intervención **manual** (el operador retira las hojas impresas, suspende al proceso y le da la impresora a otro). Depende mucho de la naturaleza del recurso.
- **Recuperación por retroceso (rollback)** — los procesos guardan **puntos de comprobación (checkpoints)**: la imagen de memoria y el estado de los recursos.
  - Al detectar el interbloqueo, se **regresa** al proceso que tiene el recurso necesario a un checkpoint **anterior a que lo adquiriera**. Se pierde el trabajo hecho desde entonces.
  - 📌 **Los checkpoints NO se sobrescriben**: se acumulan. Si solo quedara el último (que ya tiene el recurso), volver ahí no libera nada.
  - Ejemplo de la clase: checkpoints en t = 10, 20 y 30, recurso adquirido en t = 15 → se vuelve a **t = 10**.
  - 🔗 Misma idea que la **bitácora** de los sistemas de archivos: estado guardado para rehacer o deshacer [[u4-journaling]].
- **Recuperación por eliminación de procesos** — la forma **más cruda**.
  - Matar un proceso **del ciclo** (con suerte los demás siguen), o uno **fuera del ciclo** que tenga recursos que el ciclo necesita.
  - Conviene matar un proceso que **se pueda volver a ejecutar desde el inicio sin efectos dañinos**: un **compilador** sí; una actualización de una **base de datos** no.
  - 🔗 Es la **idempotencia**: operaciones que se pueden repetir sin cambiar el resultado [[u4-idempotente]].
- ⚠️ **Matar una transferencia a mitad** deja **una cuenta debitada y la otra sin acreditar** (la plata «desaparece»), y si después se re-ejecuta, **debita dos veces**.

## Tema 6 — Trayectorias y estados seguros ★★★ {#u6-trayectorias}

> 📖 cap. 6.5.1–6.5.2, págs. 448–452 (figs. 6-8, 6-9 y 6-10)
> 📄 Repaso U6, pág. 10 — "Tema 6 — Trayectorias y estados seguros"

- **Evitación** — el SO decide, **en cada petición**, si otorgar el recurso es seguro. Necesita **información de antemano** (los máximos).
- **Trayectorias de recursos (fig. 6-8)** — eje x = instrucciones de A, eje y = instrucciones de B; el punto avanza hacia la derecha cuando corre A y hacia arriba cuando corre B.
  - A usa la impresora de I1 a I3 y el plotter de I2 a I4; B usa el plotter de I5 a I7 y la impresora de I6 a I8.
  - Las **regiones sombreadas** son imposibles (exclusión mutua: los dos con la impresora o los dos con el plotter).
  - El cuadro **I1–I2 × I5–I6** es **inseguro**: si el punto entra, A tiene la impresora y B el plotter → interbloqueo inevitable.
  - En el punto **t**, el SO tiene que **no otorgarle** el plotter a B (suspenderlo) hasta que A libere.
  - **Simulador**: `unidades/u06-interbloqueos/visuales/trayectorias.html` (mover el punto; opción «el SO evita estados inseguros»).
- **Estado seguro** {#u6-seguro} — existe **algún orden** en el que **todos los procesos pueden terminar**, aunque **todos pidan su máximo de inmediato**.
  - **Fig. 6-9** (10 recursos): A tiene 3/máx 9, B 2/4, C 2/7, libres 3 → **seguro**: B (libres 3 → 1 → 5), C (5 → 0 → 7), A (7 → 1 → 10).
  - **Fig. 6-10**: si A recibe 1 más (A 4/9, libres 2) → B termina (libres 4), pero A necesita 5 y C 5 → **inseguro**.
- 📌 **Inseguro ≠ interbloqueo.** Un estado inseguro **no garantiza** que todos terminen, pero tampoco garantiza el interbloqueo: un proceso puede liberar antes de pedir su máximo. La diferencia: desde un estado **seguro** el SO **garantiza** que todos terminan.
- ⚠️ **Después de un pedido, recalculá Necesita = Máx − Tiene con el estado nuevo** (C con 3 de 9 necesita **6**, no 5), y los libres después de cada devolución (después de B quedaban **4**).
- ⚠️ **Respondé siempre qué hace el SO**: si el estado resultante es inseguro, el banquero **no otorga y posterga** al proceso (queda esperando) y el estado sigue siendo el seguro anterior.

## Tema 7 — El algoritmo del banquero, un recurso ★★★ {#u6-banquero}

> 📖 cap. 6.5.3, págs. 452–453 (fig. 6-11)
> 📄 Repaso U6, pág. 12 — "Tema 7 — El algoritmo del banquero, un recurso"

- **Banquero (Dijkstra, 1965)** — el banquero le da crédito a varios clientes; sabe que no todos van a pedir su máximo a la vez, así que reserva menos que la suma de créditos. **Solo presta si el estado resultante sigue siendo seguro.**
  - 🔢 **Algoritmo ante cada petición**
    1. **Suponer** que se otorga: Tiene += 1, libres −= 1.
    2. Verificar si el nuevo estado es **seguro**: buscar un cliente cuya **Necesita (Máx − Tiene) ≤ libres**; suponer que termina y **devuelve todo** (libres += Tiene); repetir.
    3. Si todos pueden terminar → **otorgar**. Si no → **postergar** la petición (deshacer la suposición; el proceso espera).
- **Ejemplo del libro (fig. 6-11)** — 10 unidades, máximos A 6, B 5, C 4, D 7.
  - (b) A 1, B 1, C 2, D 4, libres 2 → **seguro** (C primero: necesita 2).
  - (c) si **B pide 1** → libres 1 y nadie puede terminar → **inseguro** → se posterga B.
  - Problema 16: en (b), **C pide 1 → se otorga**; **D pide 1 → se posterga**.
- **Formato de la cátedra (así se toma)** {#u6-banquero-catedra}
  - **Créditos** = Máx · **Tiene** = asignados · **Reserva** = total de unidades.
  - **«Reserva = 50 % de los créditos»** = **Σ créditos / 2**.
  - Se arma la tabla Tiene / Máx / Necesita, se calculan **libres = reserva − Σ tiene** y se busca el orden seguro escribiendo los libres en cada paso.
  - Pregunta típica: «¿qué pasa si A pide 1 más? ¿y si A y B piden 1 más?» → recalcular y decir **otorgar o postergar**.
  - Ejercicio del final: créditos A 4, B 6, C 4 → reserva 7 → libres 1 → seguro **C → A → B**; si A o B piden 1, libres 0 → inseguro → **se posterga cada uno**. En el parcial, con reserva 8, se otorga A y se posterga B.
- ⚠️ **Usé reserva 8 en vez de 7** para «50 % de 14» (el 8 era del parcial). El error arrastró todo: con 7, A y B se **postergan**. **Leé qué reserva usa cada enunciado.**
- **Banquero con secuencia Round Robin («3-4-2»)** {#u6-banquero-rr} — aparece en un examen, pero **la convención no está en el libro ni en el resumen**: hay que **confirmarla con la profe**.
  - Supuestos de la clase: cada letra es un turno que pide 1 unidad; el que completó su crédito devuelve todo en su siguiente turno; si el estado queda inseguro (o no hay libres) el pedido no se atiende y el proceso se bloquea; se atiende primero la secuencia y después los bloqueados.
  - Con esos supuestos (créditos A 7, B 3, C 3, D 1, reserva 7): Matriz 1 (A B C) → A1 B1 C1, libres 4, seguro D → B → C → A.
- ⚠️ **Límites del banquero (pág. 453)**: casi no se usa, porque los procesos **rara vez conocen su máximo** de antemano, el **número de procesos cambia** y los recursos pueden **desaparecer** (una unidad de cinta se rompe).
- **Simulador**: `unidades/u06-interbloqueos/visuales/banquero_un_recurso.html` (formato cátedra, botones «X pide 1», «Reserva = 50 % de los créditos» y ejemplos del parcial, final y recuperatorio).

## Tema 8 — El banquero con varios recursos ★★ {#u6-banquero-multi}

> 📖 cap. 6.5.4, págs. 453–454 (fig. 6-12)
> 📄 Repaso U6, pág. 15 — "Tema 8 — El banquero con varios recursos"

- **Estructuras** — las mismas de la detección: **E** (existentes), **P** (poseídos = Σ asignados), **A** (disponibles = E − P), **C** (asignados) y **R = recursos que todavía necesita = Máx − C**.
  - ⚖️ **Detección vs. banquero: misma mecánica, distinta pregunta.**
    - **Detección**: R = **lo que pide ahora** → «¿estamos trabados?».
    - **Banquero**: R = **Máx − C** (peor caso) → «¿puedo garantizar que nunca nos trabemos?».
- 🔢 **Algoritmo (3 pasos, igual que la detección)**
  1. Buscar una fila de R **≤ A**. Si no hay ninguna → el estado es **inseguro** (podría haber interbloqueo).
  2. Suponer que ese proceso termina: **A = A + su fila de C** y marcarlo.
  3. Repetir hasta marcar todos (**seguro**) o no poder seguir (**inseguro**).
- **Ejemplo del libro: fig. 6-12** — 5 procesos (A–E), 4 recursos (cintas, plotters, impresoras, CD-ROM).
  - E = (6 3 4 2), P = (5 3 2 2), **A = (1 0 2 0)**.
  - **D** puede (necesita (0 0 1 0)) → después A, B, C y E → **seguro** (orden D, A, B, C, E).
  - **B pide una impresora** → A = (1 0 1 0) → sigue siendo **seguro** → se otorga.
  - Después, **E pide la última impresora** → A = (1 0 0 0) → nadie puede terminar → **inseguro** → **se posterga E**.
  - Problema 19 (la pregunta de la clase): A = (0 0 2 0); A pide 1 plotter → C de A = (4 0 1 1), R de A = (0 1 0 0) → D (A = (1 1 2 1)) → **A** (5 1 3 2) → B (5 2 3 2) → C (6 3 4 2) → E → **seguro** → se otorga.
- ⚠️ **Dije «inseguro» porque después de D creí que nadie podía.** A necesitaba (0 1 0 0) ≤ (1 1 2 1). **Revisá fila por fila, componente por componente**, antes de decir «nadie puede».
- ⚠️ **«La detección no dice si hay interbloqueo» es falso**: la detección **sí** lo dice (es su trabajo). La trampa de la frase es que **R no es la misma matriz** en los dos algoritmos.
- **Simulador**: `unidades/u06-interbloqueos/visuales/deteccion_matrices.html` (botones fig. 6-12 y fig. 6-12 con pedidos; el modo banquero dice SEGURO / INSEGURO).

## Tema 9 — Prevención ★★ {#u6-prevencion}

> 📖 cap. 6.6, págs. 454–457 (figs. 6-13 y 6-14)
> 📄 Repaso U6, pág. 17 — "Tema 9 — Prevención"

- **Prevención** — diseñar el sistema para que **una de las 4 condiciones nunca se cumpla**: el interbloqueo se vuelve **estructuralmente imposible**.
- **Atacar la exclusión mutua → spooling** — solo el **demonio** de impresión usa la impresora real; los procesos escriben en el directorio de spool 🔗 [[u5-spooling]].
  - − No todo se puede poner en spool (la **tabla de procesos**).
  - − El problema **se traslada al disco**: el demonio solo imprime cuando el archivo está **completo**; si dos procesos llenan el disco de spool **a medias**, ninguno termina → interbloqueo sobre el disco.
- **Atacar la contención y espera → pedir todo al principio** — si no está todo disponible, no se asigna nada y el proceso espera.
  - Variante: para pedir algo nuevo, **liberar todo** lo que tiene y volver a pedir todo junto.
  - − Muchos procesos **no saben** qué van a necesitar hasta ejecutarse.
  - − **Desperdicio**: recursos retenidos sin usarse durante horas.
- **Atacar la no apropiación → quitar recursos** (o virtualizarlos).
  - − Sacarle la impresora a mitad de un trabajo es complicado; imposible con **registros de BD** o **entradas de tablas del SO**.
- **Atacar la espera circular → numerar los recursos** {#u6-numeracion} — orden global (fig. 6-13: 1 imagesetter, 2 escáner, 3 trazador, 4 cinta, 5 CD-ROM); **quien tiene j solo puede pedir k > j**.
  - **Por qué no hay ciclo**: si A tiene i y pide j, entonces i < j; si B tiene j y pide i, entonces j < i → contradicción. Con muchos procesos, **el que tiene el recurso de número más alto nunca espera** a uno más bajo → termina, libera y la cadena avanza.
  - Variante descartada: «un solo recurso a la vez» (no permite copiar de una cinta a la impresora).
  - − Puede ser imposible encontrar un orden que satisfaga a todos (tabla de procesos, espacio de spool, registros de BD…).
  - **Según la cátedra**: es el ataque **más usado conceptualmente**, aunque un orden válido para todo suele ser impracticable.
  - 🔗 Es el **filósofo zurdo** (romper la simetría) [[u2-filosofos]] y la solución del ciclo de 3 del tema 1 [[u6-recursos]].
  - En código: dos cuentas → hacer los `down` **por número de cuenta creciente**.
- **Resumen (fig. 6-14)** — exclusión mutua: poner todo en spool · contención y espera: solicitar todo al principio · no apropiación: quitar los recursos · espera circular: ordenar los recursos en forma numérica.
- ⚖️ **Prevenir vs. evitar**: prevenir = negar una condición **siempre**, por diseño, sin saber máximos; evitar = decidir **caso por caso** si prestar, con los máximos (banquero).
- ⚠️ **Caso borde de la transferencia ordenada**: si `origen == destino`, el código hace `down` dos veces sobre el **mismo** semáforo y el proceso **se traba solo**. Hay que tratarlo aparte.
- **Panel**: `unidades/u06-interbloqueos/visuales/prevencion.html` (4 paneles con + y −, tabla de la fig. 6-14 y práctica de 7 escenarios).

## Tema 10 — Otras cuestiones: dos fases, comunicación, bloqueo activo e inanición ★ {#u6-otras}

> 📖 cap. 6.7, págs. 457–461 (fig. 6-16) — **no está en el resumen de la cátedra**
> 📄 Repaso U6, pág. 19 — "Tema 10 — Otras cuestiones: dos fases, comunicación, bloqueo activo e inanición"

- **Bloqueo de dos fases** {#u6-dos-fases} (bases de datos)
  1. **Fase 1**: bloquear **todos** los registros necesarios, de a uno (sin trabajo real). Si uno ya está bloqueado → **liberar todo** y empezar la fase 1 de nuevo.
  2. **Fase 2**: hacer las actualizaciones y liberar los bloqueos.
  - Es parecido a **pedir todo al principio** [[u6-prevencion]]. En versiones que **no liberan y reinician**, puede haber interbloqueo.
  - − Solo sirve si el programa se puede **detener y reiniciar** en la fase 1: no en tiempo real [[u1-tiempo-real]] ni si ya mandó mensajes o actualizó archivos.
- **Interbloqueo de comunicaciones** {#u6-comunicacion} — A manda una petición y se bloquea esperando la respuesta; el mensaje **se pierde**; B se bloquea esperando una petición. **No hay recursos**, pero cumple la definición.
  - No se arregla con ordenamiento (no hay recursos) ni con evitación.
  - Se rompe con **temporizadores (timeouts)**: si vence, se reenvía.
  - − Si la respuesta solo estaba demorada, el receptor recibe el mensaje **dos veces** (un pago duplicado) → **protocolo** e idempotencia [[u4-idempotente]].
  - 🔗 Paso de mensajes [[u2-mensajes]].
- **Bloqueo activo (livelock)** {#u6-livelock} — los procesos usan **sondeo** (`entrar_region` que reintenta); A tiene r1 y B tiene r2 (fig. 6-16): **ninguno se bloquea**, gastan su quantum reintentando y **nadie progresa**.
  - Ejemplo: tabla de procesos de 100 entradas, 10 programas que crean 12 hijos cada uno → con 9 cada uno (10 + 90 = 100) la tabla se llena y los 10 quedan en el ciclo «`fork` falla → espero → reintento».
  - UNIX y Windows **lo ignoran** (avestruz) [[u6-avestruz]]: prefieren un bloqueo activo ocasional antes que restringir a todos.
  - 🔗 Espera ocupada de la U2 [[u2-espera-ocupada]].
- **Inanición (starvation)** {#u6-inanicion} — la **política** de asignación hace que un proceso **nunca** sea atendido aunque no esté en interbloqueo. Ejemplo: impresora al **archivo más corto** → el archivo enorme se posterga indefinidamente.
  - Se evita con **FCFS** (el que espera hace más tiempo pasa primero) o envejecimiento.
  - 🔗 SJF y prioridades de la U2 [[u2-sjf]] [[u2-prioridades]]; interbloqueo contra inanición en los filósofos [[u2-interbloqueo-inanicion]].
- ⚖️ **El cuadro que se toma (problema 29)**
  - **Interbloqueo**: procesos **BLOQUEADOS**, nadie del conjunto progresa, **CPU libre** · causa: espera circular de recursos o eventos.
  - **Bloqueo activo**: procesos **LISTO / EJECUCIÓN** (sondeo), nadie progresa, **CPU ocupada** · causa: reintentos que chocan · solución: esperas aleatorias, orden de adquisición.
  - **Inanición**: **los demás sí progresan**, uno no · causa: política injusta · solución: FCFS / envejecimiento.
  - 🧠 *Bloqueo activo: CPU ocupada sin progreso. Interbloqueo: CPU libre sin progreso.*
- ⚠️ **Justificá cada clasificación en una línea** (en el examen vale puntos).
- ⚠️ **En el bloqueo activo los procesos nunca están BLOQUEADOS** (están listos o ejecutando). Y el planificador **tampoco «ve» un interbloqueo**: solo ve estados BLOQUEADO en los BCP; para saber que hay ciclo hay que correr la **detección**.

## Tema 11 — Casos de estudio: semáforos y Windows {#u6-casos}

> 📖 cap. 2.3.5, págs. 128–130 · 11.3.1, págs. 837–840 · 11.4.1, págs. 869–870 — **semáforos de Linux: no están en el material**
> 📄 Repaso U6, pág. 20 — "Tema 11 — Casos de estudio: semáforos y Windows"

- **Semáforos (Dijkstra, 1965)** — entero que cuenta señales de despertar guardadas 🔗 [[u2-semaforos]].
  - **down** (P, *proberen*): si s > 0 → s−−; si s = 0 → duerme sin completar el down. **up** (V, *verhogen*): s++; si había dormidos, despierta a **uno**. Las dos son **atómicas**.
  - Atomicidad: llamadas al sistema que **deshabilitan interrupciones** un instante; con varias CPU, un candado **TSL/XCHG** por semáforo [[u2-tsl]] (espera de microsegundos, ≠ productor esperando al consumidor).
  - Productor-consumidor (fig. 2-28): **mutex** = 1 (exclusión mutua), **vacías** = N y **llenas** = 0 (sincronización) [[u2-tres-semaforos]]. Invertir `down(&vacias)` y `down(&mutex)` → interbloqueo.
  - Un semáforo en 0 por **dispositivo**: el driver hace `down` y el manejador de interrupciones hace `up` 🔗 [[u5-interrupciones]].
- **Windows: niveles de prioridad de interrupción** {#u6-dpc} — la CPU solo atiende interrupciones de nivel **mayor** al que ejecuta: **≥ 3** ISR de dispositivos · **2** DISPATCH (DPC) · **0** hilos.
  - **DPC (llamada a procedimiento diferido)** — reduce el tiempo de las ISR.
    1. La ISR hace **lo mínimo** (leer el código de la tecla, rearmar el dispositivo).
    2. Encola una **DPC** en la lista de **esa CPU**; si es la primera, pide una interrupción de nivel 2.
    3. Cuando terminan las ISR y el nivel baja de 2, se procesan las DPC.
    4. Mientras corren DPC, **ningún hilo ejecuta** (sistema lento, audio cortado). El trabajo largo va a los **hilos trabajadores** (prioridad 12, 13 o 15).
  - 🔗 Manejadores de interrupciones de la U5 [[u5-windows]].
- **APC (llamada a procedimiento asíncrona)** {#u6-apc} — difiere trabajo como la DPC, pero corre en el contexto de **un hilo determinado** (la DPC, en el de cualquier hilo que estuviera en esa CPU).
  - **Por qué**: para llegar al **espacio de direcciones de usuario** del hilo que pidió la E/S. La DPC avisa que terminó la E/S → el sistema de E/S **encola una APC** al hilo solicitante → ahí se copian los datos a su búfer.
  - La **APC de usuario** solo se entrega si el hilo está bloqueado en el kernel **y** marcado como dispuesto a aceptarlas (parecido a una **señal** de UNIX). `QueueUserAPC` permite usarlas para cualquier fin.
  - 🔗 **U6**: las APC sirven para **terminar hilos de forma segura**. Un hilo **difiere sus APC antes de tomar candados** u otros recursos, así no lo matan mientras retiene un recurso (que quedaría tomado para siempre).
- **Objetos despachador** {#u6-despachador} — objetos de kernel con un **`dispatcher_header`**: bandera **señalado / no señalado** + **cola de hilos en espera**. Semáforos, mutexes, eventos, temporizadores, archivos, procesos, hilos y puertos. Al señalarse, se despiertan los hilos que esperan.
- **Sincronización Win32** {#u6-win32} — todos bloquean **hilos, no procesos**.
  - **Semáforo**: `CreateSemaphore` (valor inicial y máximo) · down = `WaitForSingleObject` · up = `ReleaseSemaphore`. Objeto de kernel: se comparte entre procesos (duplicando el manejador o por nombre).
  - **Mutex**: `WaitForSingleObject` / `ReleaseMutex` (sin contador).
  - **Sección crítica**: `EnterCriticalSection` / `LeaveCriticalSection`. **No es objeto de kernel**: arranca en espacio de usuario, **más rápida**, solo dentro de un proceso.
  - **Evento**: *notificación* libera a **todos** (queda señalado hasta `ResetEvent`); *sincronización* libera a **uno** y se borra.
    - `SetEvent` sin nadie esperando **se recuerda**; `PulseEvent` sin nadie esperando **se pierde** → reproduce la **señal de despertar perdida** de la U2 [[u2-wakeup-perdido]].
  - `WaitForSingleObject` acepta **tiempo límite** (el timeout del interbloqueo de comunicación [[u6-comunicacion]]); `WaitForMultipleObjects` espera varios objetos.
- ⚖️ **DPC vs. APC**: DPC = contexto de **CPU**, nivel 2, termina el trabajo de la interrupción; APC = contexto de **hilo**, accede a su espacio de usuario.

## Lo que más se toma en la U6 {#u6-examen}

> 📄 Repaso U6, pág. 22 — "Cierre de la Unidad 6"

- 📌 ★★★ **Banquero de un recurso, formato cátedra**: tabla Créditos / Tiene / Necesita, reserva (50 % = Σ/2), libres, orden seguro con los libres en cada paso, y «¿qué pasa si A (o A y B) piden 1 más?» → otorgar o postergar [[u6-banquero-catedra]].
- 📌 ★★ **Grafo de procesos y recursos**: ¿hay interbloqueo?, ¿qué condición de Coffman romper?, ¿qué arista cambiar? [[u6-grafo]] [[u6-coffman]].
- 📌 ★★ **Detección o banquero multi-recurso** con E / A / C / R [[u6-deteccion-matrices]] [[u6-banquero-multi]].
- 📌 ★ **V/F**: ciclo ⇒ interbloqueo (F con varias instancias) · inseguro ⇒ interbloqueo (F) · prevenir vs. evitar · interbloqueo / bloqueo activo / inanición.
- 📌 **Banquero con Round Robin «3-4-2»**: convención no explicada en el material → confirmar con la profe [[u6-banquero-rr]].
- 🧠 **Repaso de mis ⚠️ de la U6**: ciclo ⇒ interbloqueo solo con una instancia · spool = nadie tiene la impresora · tabla de procesos no se puede poner en spool · escribir la cadena de liberaciones · recalcular Necesita y libres después del pedido · decir «se posterga» · reserva 7 (Σ/2), no 8 · revisar fila por fila · la detección sí detecta, cambia R · `origen == destino` · justificar cada clasificación · livelock nunca BLOQUEADO.
