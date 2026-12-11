# Sistemas Operativos — Unidad 6: Interbloqueos

Documento fuente para NotebookLM. Sigue el orden del programa de la materia (UTN FRM, Ingeniería en Sistemas de Información, 2026): recursos; introducción a los interbloqueos, condiciones de Coffman y modelado con grafos; detección; recuperación; evasión (estados seguros y algoritmo del banquero); prevención; y casos de estudio (semáforos y las interrupciones diferidas de Windows). Se agregan dos temas del libro que el programa no nombra pero que la cátedra resume: el algoritmo de la avestruz y "otras cuestiones" (bloqueo de dos fases, interbloqueos de comunicación, bloqueo activo e inanición).

Fuentes: Tanenbaum, *Sistemas Operativos Modernos*, 3.a edición, capítulo 6 (págs. 433–466), sección 2.3.5 (págs. 128–130), sección 11.3.1 (págs. 837–840) y sección 11.4.1 (págs. 869–870); resumen de la cátedra, Unidad 6; exámenes y parciales de la cátedra con ejercicios del banquero y de grafos.

---

## 1. Qué es un interbloqueo: la idea en una imagen

Los sistemas tienen recursos que solo un proceso puede usar a la vez: una impresora, una unidad de cinta, un grabador de CD, una entrada de una tabla del sistema, un registro de una base de datos. El sistema operativo le da a un proceso, en forma temporal, acceso exclusivo a esos recursos.

El problema aparece cuando un proceso necesita varios recursos a la vez. Ejemplo del libro: dos procesos quieren grabar en un CD un documento escaneado.
1. El proceso A pide el escáner y se lo dan.
2. El proceso B, programado de otra forma, pide primero el grabador de CD y también se lo dan.
3. A pide el grabador de CD: se le niega hasta que B lo libere.
4. B, en vez de liberar el grabador, pide el escáner: se le niega hasta que A lo libere.

Ahora los dos procesos están bloqueados y van a quedarse así para siempre. Esa situación es un interbloqueo (deadlock).

Analogía para el video: dos autos que llegan a la vez a un puente angosto de una sola mano, uno de cada lado. Cada uno ocupa la mitad del puente y espera que el otro retroceda. Ninguno retrocede. Nadie avanza nunca.

Los interbloqueos ocurren con recursos de hardware (dispositivos de E/S dedicados) y de software (registros de bases de datos bloqueados, entradas de tablas). También pueden darse entre máquinas, cuando los dispositivos compartidos de una red se reservan en forma remota. Pueden involucrar a dos, tres o más procesos y recursos.

Según la cátedra: un interbloqueo ocurre cuando dos o más procesos quedan bloqueados de manera permanente porque cada uno posee recursos que los otros necesitan y ninguno puede continuar.

(Tanenbaum, cap. 6, págs. 433–434) (Apunte: resumen de la cátedra, Unidad 6)

---

## 2. Recursos (programa 6.1)

### 2.1 Qué es un recurso

Un recurso es cualquier cosa que un proceso debe adquirir, usar y liberar con el paso del tiempo. Puede ser un dispositivo de hardware (una unidad de cinta) o una pieza de información (un registro bloqueado en una base de datos). De un mismo tipo de recurso puede haber varias instancias idénticas (por ejemplo, tres unidades de cinta): cuando hay varias, cualquiera de ellas sirve para satisfacer una petición de ese tipo.

La secuencia abstracta para usar un recurso tiene tres pasos:
1. Solicitar el recurso.
2. Utilizar el recurso.
3. Liberar el recurso.

Si el recurso no está disponible cuando se lo pide, el proceso tiene que esperar. En algunos sistemas el proceso se bloquea automáticamente y se lo despierta cuando el recurso se libera. En otros, la petición falla con un código de error y el proceso decide: suele quedarse en un ciclo pidiendo, durmiendo un rato y volviendo a pedir. Aunque técnicamente no está bloqueado, en la práctica es como si lo estuviera, porque no hace trabajo útil. En todo el capítulo se supone que, si se le niega un recurso, el proceso pasa a dormir.

Cómo se pide un recurso depende del sistema: puede haber una llamada al sistema request explícita, o el único recurso que conoce el sistema operativo puede ser un archivo especial que solo un proceso puede tener abierto a la vez (se pide con open; si está en uso, quien llama se bloquea hasta que el dueño lo cierra).

### 2.2 Recursos apropiativos y no apropiativos

- Recurso apropiativo: se le puede quitar al proceso que lo tiene sin efectos dañinos. El ejemplo es la memoria. Escenario del libro: 256 MB de memoria de usuario, una impresora y dos procesos de 256 MB que quieren imprimir. A obtiene la impresora y empieza a calcular; se le termina el quantum y se lo intercambia a disco. B se ejecuta e intenta, sin éxito, obtener la impresora. Hay un interbloqueo potencial (A tiene la impresora, B tiene la memoria), pero se resuelve quitándole la memoria a B (intercambiándolo) y trayendo de vuelta a A, que imprime y libera la impresora.
- Recurso no apropiativo: no se le puede quitar a su dueño sin hacer fallar el cómputo. El ejemplo es el grabador de CD: si se le saca a la mitad de la grabación, el CD queda con basura.

Los interbloqueos que importan involucran recursos no apropiativos. Los que involucran recursos apropiativos se resuelven reasignando. Por eso el resto del capítulo trata recursos no apropiativos.

### 2.3 Adquisición de recursos con semáforos

Para algunos recursos (por ejemplo, registros de una base de datos) son los propios procesos de usuario los que administran su uso. Una forma es asociar un semáforo, inicializado en 1, a cada recurso (también sirve un mutex). Los tres pasos quedan así: down en el semáforo para adquirir, usar, up para liberar.

Figura 6-1 del libro, dos fragmentos de código. (a) Un recurso: proceso_A hace down(&recurso_1), usar_recurso_1(), up(&recurso_1). (b) Dos recursos: proceso_A hace down(&recurso_1), down(&recurso_2), usar_ambos_recursos(), up(&recurso_2), up(&recurso_1). Si se necesitan más recursos, se adquieren uno después del otro.

Con un solo proceso no hay problema. El problema aparece con dos procesos y dos recursos. Figura 6-2 del libro:
- (a) Código libre de interbloqueos: los dos procesos piden los recursos en el mismo orden (primero recurso_1, después recurso_2). Uno de los dos obtiene recurso_1 primero; el otro, si intenta obtenerlo, simplemente se bloquea hasta que se libere. El primero obtiene también recurso_2, trabaja y libera.
- (b) Código con potencial de interbloqueo: proceso_A pide recurso_1 y después recurso_2; proceso_B pide recurso_2 y después recurso_1. Puede pasar que A obtenga recurso_1 y B obtenga recurso_2. Cada uno se bloquea al pedir el otro. Interbloqueo.

Lo que parece una diferencia insignificante de estilo de programación (qué recurso pedir primero) es la diferencia entre un programa que funciona y uno que falla de una forma muy difícil de detectar.

Según la cátedra: si todos los procesos solicitan los recursos en el mismo orden, no hay interbloqueo; si los solicitan en distinto orden, puede ocurrir. El orden de adquisición es crítico.

Relación con la Unidad 2: es el mismo down/up de los semáforos del productor-consumidor. En el productor-consumidor, invertir los dos down del productor (down(&mutex) antes de down(&vacias)) produce exactamente este tipo de interbloqueo: el productor duerme con el mutex tomado y el consumidor no puede entrar a vaciar el búfer.

(Tanenbaum, cap. 6.1, págs. 434–437) (Apunte: resumen de la cátedra, 6.1)

---

## 3. Introducción a los interbloqueos (programa 6.2)

### 3.1 Definición formal

Definición del libro, textual: "Un conjunto de procesos se encuentra en un interbloqueo si cada proceso en el conjunto está esperando un evento que sólo puede ser ocasionado por otro proceso en el conjunto."

Como todos esperan, ninguno produce el evento que despertaría a otro, y todos esperan para siempre. El modelo supone procesos de un solo hilo y que no hay interrupciones que puedan despertar a un proceso bloqueado (por ejemplo, una alarma que lo despierte y le permita liberar algo).

En la mayoría de los casos el evento que se espera es la liberación de un recurso que tiene otro miembro del conjunto. Ese caso se llama interbloqueo de recursos y es el más común. La cantidad de procesos y de recursos es irrelevante, y vale para recursos de hardware y de software.

### 3.2 Las cuatro condiciones de Coffman

Coffman y colaboradores (1971) mostraron que deben cumplirse cuatro condiciones para que haya un interbloqueo de recursos:

1. Condición de exclusión mutua: cada recurso está asignado a un solo proceso o está disponible.
2. Condición de contención y espera (retener y esperar): los procesos que ya tienen recursos pueden pedir recursos nuevos.
3. Condición no apropiativa: los recursos otorgados no se pueden quitar por la fuerza; el proceso que los tiene debe liberarlos explícitamente.
4. Condición de espera circular: tiene que haber una cadena circular de dos o más procesos, cada uno esperando un recurso que tiene el siguiente miembro de la cadena.

Las cuatro tienen que estar presentes. Si falta una, el interbloqueo de recursos es imposible. Cada condición corresponde a una política que el sistema puede tener o no: ¿se puede asignar un recurso a más de un proceso a la vez? ¿Puede un proceso tener un recurso y pedir otro? ¿Se le pueden quitar recursos a un proceso? ¿Pueden existir esperas circulares? La prevención (sección 7) consiste en negar alguna de ellas.

Regla para recordarlas (mnemotecnia): "Mi Casa No Circula": Mutua (exclusión), Contención y espera, No apropiación, Circular (espera).

Aclaración importante (problema 4 del libro): las cuatro condiciones son necesarias pero no suficientes en general. Con varias instancias de cada recurso puede haber un ciclo y aun así no haber interbloqueo, porque otro proceso fuera del ciclo puede liberar una instancia. Con una sola instancia de cada recurso, el ciclo sí alcanza.

### 3.3 Modelado con grafos de asignación de recursos

Holt (1972) mostró cómo modelar las cuatro condiciones con grafos dirigidos. Hay dos tipos de nodos:
- Procesos: círculos.
- Recursos: cuadrados.

Y dos tipos de arcos:
- Arco de recurso a proceso (cuadrado hacia círculo): el recurso fue pedido, asignado, y actualmente lo tiene ese proceso.
- Arco de proceso a recurso (círculo hacia cuadrado): el proceso está bloqueado esperando ese recurso.

Figura 6-3 del libro, tres grafos. (a) Contención de un recurso: un arco del cuadrado R al círculo A (R está asignado a A). (b) Petición de un recurso: un arco del círculo B al cuadrado S (B espera a S). (c) Interbloqueo: el proceso C espera el recurso T (arco C hacia T); T lo tiene el proceso D (arco T hacia D); D espera el recurso U (arco D hacia U); U lo tiene C (arco U hacia C). Se forma el ciclo C, T, D, U, C. Los dos esperan para siempre.

Regla: un ciclo en el grafo indica un interbloqueo que involucra a los procesos y recursos del ciclo, suponiendo que hay un solo recurso de cada tipo.

Ejemplo resuelto 1 (figura 6-4 del libro: cómo aparece el interbloqueo y cómo se puede evitar). Tres procesos y tres recursos:
- A: solicita R, solicita S, libera R, libera S.
- B: solicita S, solicita T, libera S, libera T.
- C: solicita T, solicita R, libera T, libera R.

Si el sistema ejecuta los procesos uno tras otro (A completo, después B, después C), no hay interbloqueo, pero tampoco paralelismo: mientras un proceso espera E/S, nadie usa la CPU. Con Round Robin, las peticiones pueden ocurrir en este orden:
1. A solicita R: se le da (arco R hacia A).
2. B solicita S: se le da (arco S hacia B).
3. C solicita T: se le da (arco T hacia C).
4. A solicita S: S lo tiene B, A se bloquea (arco A hacia S).
5. B solicita T: T lo tiene C, B se bloquea (arco B hacia T).
6. C solicita R: R lo tiene A, C se bloquea (arco C hacia R).
Grafo final (figura 6-4 j): A espera S, que tiene B; B espera T, que tiene C; C espera R, que tiene A. Ciclo A, S, B, T, C, R, A: interbloqueo.

Pero el sistema operativo no está obligado a ejecutar los procesos en ningún orden en especial. Si supiera que otorgar una petición lleva al interbloqueo, podría suspender al proceso sin otorgarla. Si suspende a B y ejecuta solo A y C, la secuencia es:
1. A solicita R.
2. C solicita T.
3. A solicita S (está libre, se le da).
4. C solicita R (lo tiene A: C se bloquea).
5. A libera R (ahora C puede obtenerlo).
6. A libera S.
No hay ciclo. Después se le puede dar S a B, porque A terminó y C tiene todo lo que necesita. Aunque B se bloqueara al pedir T, solo espera a que C termine: no hay interbloqueo.

Los grafos sirven para ver si una secuencia de peticiones y liberaciones lleva al interbloqueo: se aplica paso a paso y después de cada paso se busca un ciclo. Se pueden generalizar a varios recursos de cada tipo (Holt, 1972): en ese caso cada cuadrado tiene varios puntos, uno por instancia.

Según la cátedra: el sistema operativo no está obligado a conceder una solicitud inmediatamente; si al otorgarla se produciría un ciclo, puede posponerla y ejecutar otros procesos hasta que sea seguro.

### 3.4 Las cuatro estrategias frente a los interbloqueos

1. Ignorar el problema (algoritmo de la avestruz).
2. Detección y recuperación: dejar que ocurran, detectarlos y actuar.
3. Evitación dinámica: asignar los recursos con cuidado, evitando los estados inseguros.
4. Prevención: impedir estructuralmente una de las cuatro condiciones.

Diferencia que se toma en los exámenes: evitar (evasión) decide en cada petición, en tiempo de ejecución, con información del futuro (los máximos); prevenir cambia las reglas del sistema para que el interbloqueo sea imposible por diseño.

(Tanenbaum, cap. 6.2, págs. 437–441) (Apunte: resumen de la cátedra, 6.2)

---

## 4. El algoritmo de la avestruz (extra del libro)

Es el método más simple: meter la cabeza en la arena y hacer como que no hay problema. Los matemáticos lo consideran inaceptable; los ingenieros preguntan con qué frecuencia ocurre el problema, con qué frecuencia falla el sistema por otras causas y qué tan grave es. Si los interbloqueos ocurren en promedio una vez cada cinco años y el sistema se cae una vez por semana por fallas de hardware, del compilador o del sistema operativo, pocos ingenieros aceptarían una gran pérdida de rendimiento para eliminar los interbloqueos.

Ejemplo: un sistema que bloquea al proceso cuando un open sobre un dispositivo físico (CD-ROM, impresora) no se puede hacer porque el dispositivo está ocupado. Si un proceso abre el CD-ROM, otro la impresora, y después cada uno intenta abrir el otro, hay un interbloqueo. Pocos sistemas actuales lo detectan.

La mayoría de los sistemas operativos, incluyendo UNIX y Windows, ignoran el problema: suponen que los usuarios prefieren un interbloqueo ocasional antes que reglas que los restrinjan a un solo proceso, un solo archivo abierto y "una sola cosa de todo". Es un compromiso entre lo conveniente y lo correcto.

Nota del libro: la imagen no es realista; los avestruces corren a 60 km/h y tienen una patada capaz de matar a un león.

(Tanenbaum, cap. 6.3, págs. 441–442; y 6.7.3, págs. 460–461)

---

## 5. Detección de interbloqueos (programa 6.3)

En este enfoque el sistema no intenta evitar los interbloqueos: los deja ocurrir, los detecta y se recupera.

### 5.1 Detección con un recurso de cada tipo

Si hay una sola instancia de cada tipo de recurso (un escáner, un grabador, un trazador, una unidad de cinta, pero nunca dos impresoras), se arma el grafo de recursos. Si tiene uno o más ciclos, hay interbloqueo, y todo proceso que forma parte de un ciclo está interbloqueado. Si no hay ciclos, no hay interbloqueo.

Ejemplo resuelto 2 (figura 6-5 del libro). Siete procesos, A a G, y seis recursos, R a W:
1. A tiene R y quiere S.
2. B no tiene nada y quiere T.
3. C no tiene nada y quiere S.
4. D tiene U y quiere S y T.
5. E tiene T y quiere V.
6. F tiene W y quiere S.
7. G tiene V y quiere U.

Grafo (figura 6-5 a): arcos R hacia A, A hacia S, B hacia T, C hacia S, U hacia D, D hacia S, D hacia T, T hacia E, E hacia V, W hacia F, F hacia S, V hacia G, G hacia U. Ciclo extraído (figura 6-5 b): D quiere T, T lo tiene E, E quiere V, V lo tiene G, G quiere U, U lo tiene D. Ciclo D, T, E, V, G, U, D.

Conclusión: D, E y G están interbloqueados. A, C y F no lo están: S está libre, se le puede dar a cualquiera de ellos, que termina y lo devuelve; después los otros dos lo toman por turno. B tampoco puede avanzar (quiere T, que está en el ciclo), aunque no forma parte del ciclo.

Algoritmo formal para detectar ciclos (búsqueda en profundidad). Usa una lista de nodos L y marca los arcos ya inspeccionados:
1. Para cada nodo N del grafo, hacer los cinco pasos siguientes con N como nodo inicial.
2. Inicializar L como lista vacía y desmarcar todos los arcos.
3. Agregar el nodo actual al final de L y ver si ahora aparece dos veces en L. Si aparece, el grafo tiene un ciclo (el que está listado en L) y el algoritmo termina.
4. Ver si desde el nodo actual salen arcos desmarcados. Si hay, ir al paso 5; si no, ir al paso 6.
5. Elegir al azar un arco saliente desmarcado, marcarlo, seguirlo hasta el nuevo nodo actual e ir al paso 3.
6. Si este nodo es el inicial, el grafo no contiene ciclos alcanzables desde él y termina la búsqueda para ese nodo. Si no, es un punto muerto: sacarlo de L, volver al nodo anterior, hacerlo el nodo actual e ir al paso 3.

Traza del libro sobre la figura 6-5: se recorren los nodos de izquierda a derecha y de arriba abajo (R, A, B, C, S, D, T, E, F...).
- Desde R: L = [R, A], después [R, A, S]. S no tiene arcos salientes: punto muerto, se vuelve a A, después a R. Desde R no hay ciclo.
- Desde A: se detiene enseguida, sin ciclo.
- Desde B: se siguen los arcos hasta D: L = [B, T, E, V, G, U, D]. En D hay que elegir al azar. Si se elige S, es punto muerto y se vuelve a D. Después se elige T: L = [B, T, E, V, G, U, D, T]. T aparece dos veces: hay ciclo y el algoritmo termina.

El libro aclara que este algoritmo está lejos de ser óptimo, pero demuestra que la detección es posible.

### 5.2 Detección con varios recursos de cada tipo

Con varias copias de algunos recursos el grafo no alcanza y se usa un algoritmo con matrices. Hay n procesos (P1 a Pn) y m clases de recursos. Estructuras de datos (figura 6-6 del libro):
- E, vector de recursos existentes: Ei es la cantidad total de instancias del recurso i (por ejemplo, E1 = 2 significa dos unidades de cinta).
- A, vector de recursos disponibles: Ai es la cantidad de instancias del recurso i que están libres en este momento.
- C, matriz de asignaciones actuales: la fila i dice cuántas instancias de cada clase tiene el proceso Pi; Cij es lo que Pi tiene del recurso j.
- R, matriz de peticiones: Rij es cuántas instancias del recurso j quiere Pi.

Invariante: cada recurso está asignado o disponible. Para cada recurso j, la suma de la columna j de C más Aj es igual a Ej.

Comparación de vectores: A ≤ B significa que cada elemento de A es menor o igual que el elemento correspondiente de B.

Algoritmo de detección (al principio todos los procesos están desmarcados):
1. Buscar un proceso desmarcado Pi cuya fila i de R sea menor o igual que A.
2. Si se encuentra, sumar la fila i de C a A (el proceso termina y devuelve todo), marcar el proceso y volver al paso 1.
3. Si no existe tal proceso, el algoritmo termina.
Al terminar, los procesos que quedaron desmarcados están en interbloqueo. El algoritmo supone el peor caso: los procesos retienen todo lo que tienen hasta terminar. No es determinístico (puede elegir los procesos en distinto orden), pero el resultado siempre es el mismo.

Ejemplo resuelto 3 (figura 6-7 del libro). Cuatro clases de recursos: unidades de cinta, trazadores, escáneres y unidades de CD-ROM.
- E = (4 2 3 1).
- Matriz C (asignaciones actuales): P1 = (0 0 1 0), un escáner; P2 = (2 0 0 1), dos cintas y un CD-ROM; P3 = (0 1 2 0), un trazador y dos escáneres.
- Disponibles: A = E − suma de C = (4−2, 2−1, 3−3, 1−1) = (2 1 0 0).
- Matriz R (peticiones): P1 = (2 0 0 1); P2 = (1 0 1 0); P3 = (2 1 0 0).

Paso a paso:
1. P1 pide un CD-ROM y no hay (A4 = 0): no se puede.
2. P2 pide un escáner y no hay (A3 = 0): no se puede.
3. P3 pide (2 1 0 0) ≤ (2 1 0 0): sí. P3 termina y devuelve (0 1 2 0): A = (2 2 2 0).
4. Ahora P2: (1 0 1 0) ≤ (2 2 2 0): sí. Devuelve (2 0 0 1): A = (4 2 2 1).
5. Ahora P1: (2 0 0 1) ≤ (4 2 2 1): sí.
Todos se marcan: no hay interbloqueo.

Variante: si el proceso 3 necesitara además una unidad de CD-ROM (R3 = 2 1 0 1), ninguna petición se podría satisfacer y todo el sistema estaría en interbloqueo. Nota: la traducción al español dice "el proceso 2", pero con los datos de la figura el que tiene que pedir el CD-ROM para que ninguna petición se pueda satisfacer es el proceso 3 (si lo pidiera el proceso 2, el proceso 3 todavía podría terminar).

Cuándo buscar interbloqueos:
- En cada petición de recurso: los detecta lo antes posible, pero es costoso en CPU.
- Cada k minutos.
- Cuando el uso de la CPU baja de cierto umbral: si hay muchos procesos interbloqueados, habrá pocos ejecutables y la CPU estará ociosa seguido.

Según la cátedra: cuando hay varias instancias de un recurso, el grafo ya no alcanza y se usa un método de matrices y vectores (E, A, C y R); el orden de evaluación no importa, el resultado final es el mismo.

(Tanenbaum, cap. 6.4.1–6.4.2, págs. 442–447) (Apunte: resumen de la cátedra, 6.4)

---

## 6. Recuperación de un interbloqueo (programa 6.4)

Una vez detectado el interbloqueo hay que romperlo. Ninguna forma es especialmente atractiva.

- Recuperación por apropiación: quitarle temporalmente un recurso a su dueño y dárselo a otro proceso. Muchas veces requiere intervención manual, sobre todo en mainframes por lotes. Ejemplo: para quitarle una impresora láser a su dueño, el operador junta las hojas ya impresas en una pila, suspende el proceso (lo marca como no ejecutable), le da la impresora a otro proceso y, cuando este termina, devuelve las hojas a la bandeja y reanuda el proceso original. Depende mucho de la naturaleza del recurso; muchas veces es difícil o imposible.
- Recuperación por retroceso (rollback): los procesos hacen puntos de comprobación (checkpoints) periódicos: escriben su estado en un archivo, incluyendo la imagen de memoria y los recursos que tienen asignados. Los nuevos puntos no sobrescriben a los anteriores: se acumula una secuencia. Al detectar el interbloqueo, un proceso que tiene un recurso necesario se revierte a un punto anterior a haber adquirido ese recurso. Se pierde todo el trabajo hecho desde ese punto (por ejemplo, la salida impresa desde entonces se descarta porque se volverá a imprimir). El recurso liberado se le da a uno de los procesos interbloqueados.
- Recuperación por eliminación de procesos: la forma más cruda. Se elimina uno de los procesos del ciclo; si no alcanza, se repite. O se elige como víctima un proceso que no está en el ciclo pero tiene recursos que el ciclo necesita. Ejemplo: un proceso tiene una impresora y quiere un trazador; otro tiene un trazador y quiere una impresora; un tercero tiene otra impresora idéntica y otro trazador y está ejecutándose feliz. Eliminar al tercero libera recursos y rompe el interbloqueo de los otros dos.
  - Conviene eliminar un proceso que se pueda volver a ejecutar desde el principio sin efectos dañinos: una compilación (lee el fuente y produce el objeto) se puede repetir. Un proceso que suma 1 a un campo de una base de datos, si se elimina a la mitad y se vuelve a ejecutar, puede terminar sumando 2: no es seguro repetirlo.

Relación con la Unidad 4: es el mismo problema de las operaciones idempotentes de la bitácora. Solo se puede repetir sin daño lo que es idempotente.

(Tanenbaum, cap. 6.4.3, págs. 447–448) (Apunte: resumen de la cátedra, 6.4.3)

---

## 7. Evasión de interbloqueos: estados seguros y algoritmo del banquero (programa 6.5)

En la detección se supuso que los procesos piden todos sus recursos a la vez (la matriz R). En la mayoría de los sistemas los recursos se piden de a uno. El sistema tiene que poder decidir, en cada petición, si es seguro otorgar el recurso, y otorgarlo solo cuando lo es. ¿Existe un algoritmo que evite siempre el interbloqueo eligiendo bien? Sí, con una condición: solo si hay cierta información disponible de antemano (cuánto puede llegar a pedir cada proceso).

### 7.1 Trayectorias de los recursos

Figura 6-8 del libro: un gráfico con dos ejes. El eje horizontal es la cantidad de instrucciones ejecutadas por el proceso A; el vertical, las ejecutadas por B. A pide la impresora en I1 y el trazador en I2, y los libera en I3 y en I4. B necesita el trazador de I5 a I7 y la impresora de I6 a I8.
- Cada punto del gráfico es un estado conjunto de los dos procesos. Se arranca en p (ninguno ejecutó nada) y se termina en u (los dos terminaron).
- Con una sola CPU, la trayectoria solo puede ser horizontal (ejecuta A) o vertical (ejecuta B), nunca diagonal, y siempre hacia el norte o el este (no se puede ejecutar al revés).
- Hay dos regiones sombreadas imposibles: la región en la que los dos tendrían la impresora y la región en la que los dos tendrían el trazador (las prohíbe la exclusión mutua).
- El rectángulo limitado por I1 e I2 a los lados y por I5 e I6 arriba y abajo es inseguro: si el sistema entra ahí, tarde o temprano llega a la intersección de I2 e I6, donde A pide el trazador y B pide la impresora, y los dos ya están asignados. Interbloqueo.
- En el punto t, B pide un recurso. Si se lo otorgan, el sistema entra en la región insegura. Lo único seguro es suspender a B y ejecutar A hasta que pase I4 (que pida y libere el trazador). Después cualquier trayectoria hasta u sirve.

El método gráfico no se traduce directamente en un algoritmo, pero da la intuición: hay estados desde los que el interbloqueo es inevitable, y la evasión consiste en no entrar en ellos.

### 7.2 Estados seguros e inseguros

En cada instante hay un estado actual formado por E, A, C y R. Definición: un estado es seguro si hay algún orden de planificación en el que cada proceso se puede ejecutar hasta terminar, aun si todos pidieran de golpe su cantidad máxima de recursos.

Ejemplo resuelto 4 (figura 6-9 del libro: el estado (a) es seguro). Un solo tipo de recurso con 10 instancias en total. Tabla "Tiene / Máx.":
- (a) A tiene 3, máximo 9; B tiene 2, máximo 4; C tiene 2, máximo 7. Asignados 3 + 2 + 2 = 7, libres 3.
- Secuencia que demuestra que es seguro:
  1. Se ejecuta solo B, que pide y obtiene 2 más (llega a su máximo 4): estado (b), libres 1.
  2. B termina y devuelve sus 4: estado (c), libres 5.
  3. Se ejecuta C, que pide 5 más (llega a 7): estado (d), libres 0.
  4. C termina y devuelve 7: estado (e), libres 7.
  5. A pide los 6 que le faltan (7 libres alcanzan) y termina.
- Existe una secuencia (B, C, A) que permite terminar a todos: el estado es seguro.

Ejemplo resuelto 5 (figura 6-10 del libro: el estado (b) no es seguro). Desde el mismo estado inicial, A pide y obtiene un recurso más:
- (b) A tiene 4 (máx. 9), B tiene 2 (máx. 4), C tiene 2 (máx. 7). Libres 2.
- Se ejecuta B hasta su máximo: (c) B tiene 4, libres 0. B termina: (d) libres 4.
- Ahora A necesita 9 − 4 = 5 y C necesita 7 − 2 = 5. Solo hay 4 libres. Nadie puede tener garantía de terminar.
- Tampoco sirve empezar por A o por C. La decisión de darle el recurso a A llevó al sistema de un estado seguro a uno inseguro: en retrospectiva, no había que otorgarla.

Muy importante para el examen: un estado inseguro no es un interbloqueo. Desde (b) el sistema puede seguir funcionando un tiempo, puede terminar un proceso, y A podría liberar un recurso antes de pedir más, con lo que C terminaría y se evitaría el interbloqueo. La diferencia: desde un estado seguro el sistema puede garantizar que todos terminan; desde un estado inseguro no puede dar esa garantía.

Según la cátedra: la evitación consiste justamente en no permitir transiciones de estados seguros a estados inseguros.

### 7.3 El algoritmo del banquero para un solo recurso

Dijkstra (1965) ideó el algoritmo del banquero. Se modela como un banquero de una ciudad chica que les dio líneas de crédito a sus clientes. Los clientes son los procesos, las unidades de crédito son los recursos (por ejemplo, unidades de cinta) y el banquero es el sistema operativo. El algoritmo comprueba si otorgar una petición lleva a un estado inseguro: si es así, la rechaza (la pospone); si el estado resultante es seguro, la otorga.

Nota: el libro dice que el banquero es una extensión del algoritmo de detección "de la sección 3.4.1"; es una errata heredada de otra edición: el algoritmo de detección está en la sección 6.4 (6.4.1 y 6.4.2).

Ejemplo resuelto 6 (figura 6-11 del libro). Cuatro clientes con créditos máximos A = 6, B = 5, C = 4 y D = 7 (suman 22). El banquero sabe que no todos van a necesitar su máximo a la vez, así que reservó solo 10 unidades para atenderlos.
- (a) Nadie tiene nada; libres 10. Seguro.
- (b) A tiene 1, B tiene 1, C tiene 2, D tiene 4; libres 10 − 8 = 2. ¿Es seguro? Con 2 libres, el banquero puede posponer a todos menos a C (a C le faltan 4 − 2 = 2). C termina y devuelve 4: libres 4. Con 4 puede atender a B (le faltan 4) o a D (le faltan 3), y así sucesivamente. Seguro.
- (c) Si en (b) se le otorga a B una unidad más: A 1, B 2, C 2, D 4; libres 1. Ahora a A le faltan 5, a B 3, a C 2 y a D 3. Con 1 libre nadie puede terminar con garantía: inseguro. Si todos pidieran de golpe su máximo, el banquero no podría satisfacer a ninguno.
- Un estado inseguro no tiene por qué terminar en interbloqueo (un cliente tal vez no necesite toda su línea), pero el banquero no puede contar con eso.

Cómo verifica el banquero si un estado es seguro: ve si le alcanza para satisfacer a algún cliente. Si alcanza, supone que ese cliente devuelve el préstamo, y entonces revisa al cliente más cercano a su límite, y así sucesivamente. Si todos los préstamos se pueden devolver, el estado es seguro y la petición se otorga.

Ejemplo resuelto 7 (problema 16 del libro, verificado). En el estado (b) de la figura 6-11:
- Si D pide una unidad más: A 1, B 1, C 2, D 5; libres 1. Faltan: A 5, B 4, C 2, D 2. Con 1 libre nadie termina: inseguro, se pospone.
- Si C pide una unidad más: A 1, B 1, C 3, D 4; libres 1. A C le falta 1: termina y devuelve 3, libres 4. Después D (le faltan 3): libres 8. Después A y B. Seguro, se otorga.

### 7.4 El banquero en el formato de la cátedra: "créditos", "reserva" y diagrama de estado

En los exámenes de la cátedra el banquero de un solo recurso aparece con este vocabulario:
- Créditos de cada proceso = su máximo (lo que declaró que puede llegar a necesitar).
- Reserva (o unidades para dar servicio) = el total de instancias que tiene el sistema.
- Recursos asignados = lo que cada proceso tiene ahora.
- Diagrama de estado = la tabla con, por proceso, lo que tiene (asignado), su máximo (crédito) y lo que le falta (crédito − asignado), más la cantidad de libres (reserva − suma de asignados).

Método paso a paso para resolverlo:
1. Armar la tabla: proceso, tiene, máximo, necesita (máximo − tiene).
2. Calcular libres = reserva − suma de lo que tienen.
3. Buscar un proceso cuyo "necesita" sea menor o igual que los libres. Suponer que termina y sumar lo que tenía a los libres.
4. Repetir hasta que terminen todos (estado seguro, con la secuencia como justificación) o hasta que ninguno pueda terminar (estado inseguro).
5. Si la consigna dice que algunos procesos piden más recursos, primero verificar que haya libres suficientes; después simular la asignación (sumar a "tiene", restar a "libres") y repetir los pasos 3 y 4 sobre el estado nuevo. Si el estado nuevo es inseguro, la petición no se otorga (el proceso espera).

Ejemplo resuelto 8 (parcial de la cátedra). Tres procesos con créditos A = 4, B = 6, C = 4; recursos asignados A = 2, B = 1, C = 3; banquero de un solo recurso con reserva de 8 unidades. Luego los procesos 1 y 2 (A y B) reclaman un recurso adicional cada uno.
- Estado inicial (diagrama de estado):
  - A: tiene 2, máximo 4, necesita 2.
  - B: tiene 1, máximo 6, necesita 5.
  - C: tiene 3, máximo 4, necesita 1.
  - Asignados 6; libres 8 − 6 = 2.
- Análisis: C necesita 1 ≤ 2: termina y devuelve 3, libres 2 + 3 = 5. A necesita 2 ≤ 5: termina, libres 5 + 2 = 7. B necesita 5 ≤ 7: termina, libres 7 + 1 = 8. Secuencia C, A, B: estado seguro.
- A y B piden uno más cada uno: hay 2 libres, alcanza para darlos. Estado nuevo: A tiene 3 (necesita 1), B tiene 2 (necesita 4), C tiene 3 (necesita 1); libres 0.
- Con 0 libres ningún proceso puede completar su máximo: estado inseguro. Según el banquero, esas peticiones no deben otorgarse; se posponen.

Ejemplo resuelto 9 (examen final práctica de la cátedra). Créditos A = 4, B = 6, C = 4. "El algoritmo reserva el 50 % de los créditos disponibles": la suma de créditos es 4 + 6 + 4 = 14, así que la reserva es 7 unidades. Asignados A = 2, B = 1, C = 3. Después los procesos 1 y 2 reclaman un recurso adicional cada uno.
- Estado inicial: asignados 6, libres 7 − 6 = 1. Necesitan: A 2, B 5, C 1.
- C necesita 1 ≤ 1: termina, libres 4. A necesita 2 ≤ 4: termina, libres 6. B necesita 5 ≤ 6: termina. Estado seguro (secuencia C, A, B).
- A y B piden uno cada uno: harían falta 2 y hay 1 libre. No se pueden otorgar las dos.
- Además, otorgar solo una tampoco es seguro: si se le da a A, quedan 0 libres (necesitan A 1, B 5, C 1) y nadie termina; lo mismo si se le da a B. Las dos peticiones se deben posponer: el estado que resultaría es inseguro.
- Según la cátedra (resolución corregida del examen): "Inseguro: no hay recursos suficientes para asignar".

Ejemplo resuelto 10 (recuperatorio de la cátedra). Créditos A = 5, B = 7, C = 6; asignados A = 3, B = 1, C = 3; reserva de 9 unidades. ¿Es posible asignar un recurso adicional a A y a C?
- Estado inicial: asignados 7, libres 2. Necesitan A 2, B 6, C 3.
- A necesita 2 ≤ 2: termina, libres 5. C necesita 3 ≤ 5: termina, libres 8. B necesita 6 ≤ 8: termina. Seguro (A, C, B).
- Dar uno a A y uno a C: A tiene 4 (necesita 1), B 1 (necesita 6), C 4 (necesita 2); libres 0. Nadie puede terminar: inseguro. Respuesta: no, porque el estado resultante sería inseguro (quedan 0 libres y ninguno puede llegar a su máximo para liberar recursos).
- Los exámenes piden el diagrama de estado "en forma de tabla, tal como se indica en la bibliografía": la tabla Tiene / Máx. con los libres abajo, para la condición inicial y para la final.

Consigna de examen más compleja (examen de la cátedra, con Round Robin): "Considere el algoritmo del banquero y 4 procesos con créditos A = 7, B = 3, C = 3, D = 1. Se reserva el 50 % de las unidades disponibles, y las peticiones y devoluciones se realizan teniendo en cuenta la secuencia de ejecución A B C | D A B C | D A | B D A D A. La selección sobre la secuencia del algoritmo Round Robin para la aplicación del banquero es 3-4-2. Desarrolle en forma completa y establezca conclusiones para cada matriz sobre: los estados seguros e inseguros, el análisis de los créditos libres, las devoluciones y las solicitudes que no pueden ser cumplidas. Nota: en la ejecución de los estados, primero deben satisfacerse la demanda establecida y luego se podrá cumplir con los procesos bloqueados." La reserva sale igual que antes: créditos 7 + 3 + 3 + 1 = 14, reserva 7. La convención exacta de cuántas unidades pide cada proceso en cada turno y cuándo devuelve no está explicada en el libro ni en el resumen de la cátedra: hay que confirmarla con la resolución de la cátedra antes de practicarla.

### 7.5 El algoritmo del banquero para varios recursos

Se generaliza con las matrices C (recursos asignados) y R (recursos que todavía necesita cada proceso), y los vectores E (existentes), P (poseídos, es decir, asignados: la suma de las columnas de C) y A (disponibles = E − P). Como en el caso de un recurso, los procesos tienen que declarar antes de ejecutarse sus necesidades totales, para que el sistema pueda calcular R en cada instante.

Algoritmo para ver si un estado es seguro:
1. Buscar una fila de R cuyas necesidades no satisfechas sean menores o iguales que A. Si no existe, el sistema entrará tarde o temprano en interbloqueo, porque ningún proceso puede ejecutarse hasta terminar (suponiendo que retienen todo hasta terminar).
2. Suponer que el proceso de esa fila pide todo lo que necesita (está garantizado que se puede) y termina. Marcarlo como terminado y sumar todos sus recursos al vector A.
3. Repetir 1 y 2 hasta que todos estén marcados (el estado inicial era seguro) o hasta que ninguno pueda satisfacerse (hay interbloqueo; el estado era inseguro).
Si en el paso 1 hay varios candidatos, no importa cuál se elija: la reserva de disponibles aumenta o, en el peor caso, queda igual.

Ejemplo resuelto 11 (figura 6-12 del libro). Recursos: unidades de cinta, trazadores, impresoras y unidades de CD-ROM. E = (6 3 4 2).
- Matriz de recursos asignados (C):
  - A: 3 0 1 1
  - B: 0 1 0 0
  - C: 1 1 1 0
  - D: 1 1 0 1
  - E: 0 0 0 0
- Matriz de recursos que aún se necesitan (R):
  - A: 1 1 0 0
  - B: 0 1 1 2
  - C: 3 1 0 0
  - D: 0 0 1 0
  - E: 2 1 1 0
- P = suma de columnas de C = (3+0+1+1+0, 0+1+1+1+0, 1+0+1+0+0, 1+0+0+1+0) = (5 3 2 2).
- A = E − P = (6−5, 3−3, 4−2, 2−2) = (1 0 2 0).

¿Es seguro?
1. D necesita (0 0 1 0) ≤ (1 0 2 0): sí. Termina y devuelve (1 1 0 1): A = (2 1 2 1).
2. A necesita (1 1 0 0) ≤ (2 1 2 1): sí. Devuelve (3 0 1 1): A = (5 1 3 2).
3. B necesita (0 1 1 2) ≤ (5 1 3 2): sí. Devuelve (0 1 0 0): A = (5 2 3 2).
4. C necesita (3 1 0 0) ≤ (5 2 3 2): sí. Devuelve (1 1 1 0): A = (6 3 4 2).
5. E necesita (2 1 1 0) ≤ (6 3 4 2): sí.
Todos terminan (secuencia D, A, B, C, E): el estado es seguro. Al final A vuelve a ser igual a E, como debe ser.

Peticiones posteriores (del libro):
- B pide una impresora. Simulación: B pasa a tener (0 1 1 0) y a necesitar (0 1 0 2); A = (1 0 1 0). D sigue pudiendo terminar (necesita una impresora y hay una), después A o E, y después el resto. Seguro: se otorga.
- Después E pide la última impresora. Simulación: A quedaría (1 0 0 0). D necesita una impresora: no hay. A necesita un trazador: no hay. Nadie puede terminar: interbloqueo potencial. La petición de E se difiere un tiempo.

Ejemplo resuelto 12 (problema 19 del libro, verificado). En la figura 6-12, A pide la última unidad de cinta: A = (0 0 2 0), A pasa a necesitar (0 1 0 0). D necesita (0 0 1 0) ≤ (0 0 2 0): termina, A = (1 1 2 1). Ahora A necesita (0 1 0 0): termina, A = (5 1 3 2). Después B, C y E. Es seguro: no conduce a un interbloqueo.

### 7.6 Crítica del algoritmo del banquero

El libro es tajante: en teoría el algoritmo es maravilloso, pero en la práctica es esencialmente inútil, porque:
1. Los procesos casi nunca saben de antemano cuántos recursos van a necesitar como máximo.
2. La cantidad de procesos no es fija: cambia a medida que los usuarios entran y salen.
3. Los recursos que se consideraban disponibles pueden desaparecer (una unidad de cinta se rompe).
Por eso pocos sistemas reales, si alguno, lo usan.

### 7.7 Una cuenta útil: cuándo es imposible el interbloqueo (complemento)

Complemento elaborado a partir de los problemas 17, 18 y 20 del libro (no está en el texto como fórmula). Si hay p procesos, cada uno necesita como máximo m instancias de un recurso y hay r instancias en total, el peor caso es que cada proceso tenga m − 1 y espere la última. Para que siempre quede una libre y alguien pueda terminar: p(m − 1) + 1 ≤ r.
- Problema 17: 2 procesos, máximo 2 cada uno, 3 recursos: 2 × 1 + 1 = 3 ≤ 3. No hay interbloqueo posible.
- Problema 20: 6 unidades de cinta y cada proceso puede necesitar 2: n × 1 + 1 ≤ 6, es decir, n ≤ 5. Con hasta 5 procesos el sistema está libre de interbloqueos.

(Tanenbaum, cap. 6.5, págs. 448–454; problemas 16–20, págs. 464) (Apunte: resumen de la cátedra, 6.5) (Exámenes de la cátedra: parcial, final práctica y recuperatorio integrador)

---

## 8. Prevención de interbloqueos (programa 6.6)

Como evitar los interbloqueos es casi imposible (requiere información del futuro), los sistemas reales vuelven a las cuatro condiciones de Coffman: si se asegura que al menos una nunca se cumpla, los interbloqueos son estructuralmente imposibles (Havender, 1968).

### 8.1 Atacar la exclusión mutua

Si ningún recurso se asignara en forma exclusiva, no habría interbloqueos. Pero dejar que dos procesos escriban a la vez en la impresora produce caos. La solución es poner la salida en una cola de impresión (spooling): varios procesos generan salida a la vez y el único que pide la impresora física es el demonio de impresión, que nunca pide otro recurso. Así se elimina el interbloqueo por la impresora.

Pero se traslada el problema: el demonio suele imprimir solo cuando el archivo de salida está completo. Si dos procesos llenan cada uno la mitad del espacio de la cola con salida incompleta y ninguno puede terminar, hay un interbloqueo en el disco. La idea que queda: evitar asignar un recurso cuando no es absolutamente necesario y hacer que la menor cantidad posible de procesos lo reclamen.

Relación con la Unidad 5: es el spooling del software de E/S en espacio de usuario (demonio y directorio de spool).

### 8.2 Atacar la contención y espera

Si los procesos que tienen recursos no pudieran esperar por más, no habría interbloqueos.
- Opción 1: que cada proceso pida todos sus recursos antes de empezar. Si todo está disponible, se le asigna y se ejecuta hasta terminar; si algo está ocupado, no se le asigna nada y espera. Problemas: muchos procesos no saben cuántos recursos necesitarán hasta que arrancan (si lo supieran, se podría usar el banquero), y los recursos se usan mal: un proceso que lee una cinta, analiza los datos durante una hora y recién después escribe en otra cinta y usa el trazador, tendría la cinta de salida y el trazador ocupados toda esa hora. Algunos sistemas por lotes de mainframes lo hacen: el usuario lista todos los recursos en la primera línea del trabajo.
- Opción 2: que un proceso que pide un recurso libere temporalmente todos los que tiene y después intente obtener todo junto.

### 8.3 Atacar la condición no apropiativa

Quitarle a la fuerza la impresora a un proceso que está a la mitad de imprimir es engañoso en el mejor caso e imposible en el peor. Algunos recursos se pueden virtualizar (poner la salida de la impresora en una cola en disco y que solo el demonio acceda a la impresora real), lo que elimina los interbloqueos por la impresora aunque crea uno potencial por el espacio en disco (muy improbable con discos grandes). Pero no todo se puede virtualizar: los registros de una base de datos o las tablas del sistema operativo se tienen que bloquear para usarlos, y ahí sigue el potencial de interbloqueo.

### 8.4 Atacar la espera circular

Es la más usada.
- Opción 1: que un proceso tenga derecho a un solo recurso a la vez; si necesita otro, debe liberar el primero. Inaceptable para, por ejemplo, copiar un archivo enorme de una cinta a una impresora.
- Opción 2: numeración global de los recursos y la regla de pedirlos siempre en orden numérico creciente. Figura 6-13 del libro: (a) una lista numerada: 1. Fotocomponedora, 2. Escáner, 3. Trazador, 4. Unidad de cinta, 5. Unidad de CD-ROM. Un proceso puede pedir primero el escáner (2) y después la unidad de cinta (4), pero no primero el trazador (3) y después el escáner (2).

Por qué funciona (figura 6-13 b, dos procesos A y B y dos recursos i y j): solo habría interbloqueo si A tiene i y pide j, y B tiene j y pide i. Si i > j, A no puede pedir j porque es menor que lo que ya tiene. Si i < j, B no puede pedir i por la misma razón. Con más procesos, en cada instante uno de los recursos asignados es el de número más alto; el proceso que lo tiene nunca va a pedir uno ya asignado (solo puede pedir números mayores, que están libres), así que termina y libera; después otro pasa a tener el más alto, y así. Con esta regla el grafo nunca puede tener ciclos.

Variante: no exigir una secuencia estrictamente creciente, sino solo que ningún proceso pida un recurso de número menor al que ya tiene. Si un proceso pidió 9 y 10 y los liberó, está empezando de nuevo y puede pedir el 1.

Problema: puede ser imposible encontrar un orden que conforme a todos cuando los recursos incluyen entradas de la tabla de procesos, espacio de la cola de impresión, registros de bases de datos y otros recursos abstractos.

Resumen (figura 6-14 del libro):

| Condición | Método para negarla |
|---|---|
| Exclusión mutua | Poner todo en la cola de impresión (spooling) |
| Contención y espera | Solicitar todos los recursos al principio |
| No apropiativa | Quitar los recursos |
| Espera circular | Ordenar los recursos en forma numérica |

Relación con la Unidad 2: la solución de los filósofos que toma siempre primero el tenedor de número menor es exactamente la numeración de recursos.

En los exámenes de la cátedra aparece la consigna inversa: se describe un mecanismo y hay que decir cuál de las cuatro condiciones niega (por ejemplo, en el recuperatorio integrador del 20/11/2025: "se ha implementado un mecanismo para prevenir el interbloqueo, que consiste en asegurar que ningún proceso pueda tomar un recurso que ya está siendo retenido por otro proceso; ¿cuál de las cuatro condiciones se está previniendo?"). Para contestar, hay que comparar el mecanismo con la tabla de la figura 6-14 y justificar con la definición de cada condición.

Según la cátedra: atacar la espera circular "es el método más usado conceptualmente"; el problema es que en sistemas reales definir un orden válido para todos los recursos suele ser impracticable.

(Tanenbaum, cap. 6.6, págs. 454–457) (Apunte: resumen de la cátedra, 6.6)

---

## 9. Otras cuestiones (extra del libro)

### 9.1 Bloqueo de dos fases

En bases de datos es común bloquear varios registros y después actualizarlos todos. Bloqueo de dos fases:
1. Primera fase: el proceso intenta bloquear todos los registros que necesita, uno por uno. No hace trabajo real.
2. Segunda fase: si lo logró, hace las actualizaciones y libera los bloqueos.
Si en la primera fase encuentra un registro ya bloqueado, libera todos sus bloqueos y vuelve a empezar la primera fase. Se parece a pedir todo de antemano, o al menos antes de hacer algo irreversible. En algunas versiones no se libera y reinicia: ahí puede haber interbloqueo. No sirve en general: en tiempo real o control de procesos no se puede abortar a la mitad y empezar de nuevo, ni tampoco si el proceso ya mandó mensajes o actualizó archivos que no se pueden repetir con seguridad.

### 9.2 Interbloqueos de comunicación

No todo interbloqueo es de recursos. A manda un mensaje de petición a B y se bloquea esperando la respuesta. El mensaje se pierde. A espera la respuesta; B espera una petición. Interbloqueo, sin ningún recurso a la vista: cada uno espera un evento que solo el otro puede producir. No se evita ordenando recursos (no hay) ni con planificación cuidadosa. Se rompe con tiempos de espera (timeouts): al mandar un mensaje se arranca un temporizador; si vence sin respuesta, se reenvía. Riesgo: si la respuesta solo se demoró, el receptor puede recibir el mensaje dos veces (grave si es una orden de pago). Las reglas para que esto funcione son el protocolo.

En las redes también hay interbloqueos de recursos. Figura 6-15 del libro: cuatro enrutadores A, B, C y D conectados en anillo, cada uno con hosts y con ocho búferes. Si todos los paquetes de A van a B, todos los de B a C, todos los de C a D y todos los de D a A, y los búferes están llenos, ningún paquete puede avanzar porque no hay búfer libre del otro lado: interbloqueo de recursos clásico.

### 9.3 Bloqueo activo (livelock)

Cuando la exclusión mutua dura muy poco, se usa sondeo (espera ocupada) en vez de bloquear. Figura 6-16 del libro: proceso_A hace entrar_region(&recurso_1) y después entrar_region(&recurso_2); proceso_B hace entrar_region(&recurso_2) y después entrar_region(&recurso_1). entrar_region prueba el candado y, si falla, reintenta. Si A toma el recurso 1 y B el recurso 2, ninguno progresa, pero ninguno se bloquea: gastan su quantum una y otra vez. No es un interbloqueo (nadie está bloqueado), pero es funcionalmente equivalente: bloqueo activo.

Ejemplo del libro con fork: un UNIX con 100 entradas en la tabla de procesos; diez programas que necesitan crear 12 hijos cada uno. Cuando cada uno creó 9, los 10 originales más 90 hijos llenaron la tabla (10 + 90 = 100). Cada original queda en un ciclo: fork falla, espera un tiempo aleatorio, reintenta. Lo mismo puede pasar con la tabla de nodos-i (archivos abiertos) o el espacio de intercambio. Casi toda tabla del sistema es un recurso finito; la mayoría de los sistemas ignora el problema (algoritmo de la avestruz).

Relación con la Unidad 2: la espera ocupada con TSL; y con el problema de los filósofos, cuando todos toman el tenedor izquierdo, ven que el derecho está ocupado, lo sueltan y vuelven a intentar a la vez.

### 9.4 Inanición

En un sistema dinámico hace falta una política para decidir quién obtiene qué recurso y cuándo. Una política razonable puede hacer que algunos procesos nunca sean atendidos aunque no estén interbloqueados. Ejemplo: darle la impresora al proceso con el archivo más chico (maximiza los clientes satisfechos). Con un flujo constante de archivos chicos, el proceso con un archivo enorme no recibe nunca la impresora: se pospone indefinidamente, aunque no está bloqueado. Se evita con una política "primero en llegar, primero en ser atendido": el que más espera es el siguiente, y todo proceso termina siendo el más antiguo.

Diferencias para el examen:
- Interbloqueo: los procesos están bloqueados, cada uno esperando a otro del conjunto; nadie avanza nunca.
- Bloqueo activo: los procesos no están bloqueados (consumen CPU), pero no progresan.
- Inanición: el proceso podría avanzar, pero la política siempre elige a otro.

Relación con la Unidad 2 y la Unidad 5: es la inanición de SJF con los procesos largos y de SSF con los cilindros de los extremos.

(Tanenbaum, cap. 6.7, págs. 457–461; resumen 6.9, pág. 462)

---

## 10. Casos de estudio (programa 6.7)

### 10.1 Semáforos

Los semáforos son la herramienta con la que se adquieren recursos en todo el capítulo (down para adquirir, up para liberar), y la forma más directa de producir un interbloqueo si dos procesos los piden en distinto orden.

Repaso del libro (sección 2.3.5):
- down: si el valor es mayor que 0, lo decrementa y sigue; si es 0, el proceso se duerme sin completar el down. Comprobar el valor, modificarlo y posiblemente dormirse se hace como una acción atómica indivisible.
- up: incrementa el valor. Si había procesos dormidos en ese semáforo, el sistema elige uno al azar y le permite completar su down (el semáforo queda en 0 pero hay un proceso dormido menos). Ningún proceso se bloquea nunca al hacer up.
- Dijkstra los llamó P y V (del holandés Proberen, intentar, y Verhogen, elevar).
- Se implementan como llamadas al sistema: el sistema operativo deshabilita brevemente las interrupciones mientras evalúa el semáforo, lo actualiza y duerme al proceso si hace falta. Con varias CPU, cada semáforo se protege con una variable de candado y TSL o XCHG.
- Productor-consumidor (figura 2-28): tres semáforos, llenas = 0, vacias = N y mutex = 1. El productor hace down(&vacias), down(&mutex), insertar, up(&mutex), up(&llenas). El consumidor hace down(&llenas), down(&mutex), quitar, up(&mutex), up(&vacias). mutex se usa para exclusión mutua; llenas y vacias, para sincronización.

Interbloqueo con semáforos: si el productor invirtiera sus dos down (primero mutex, después vacias) y el búfer estuviera lleno, se dormiría con el mutex tomado; el consumidor haría down(&mutex) y también se dormiría. Los dos quedan bloqueados para siempre: es exactamente la figura 6-2(b).

Hueco del material: el programa pide "semáforos en Linux", pero el libro (3.a edición) no describe la implementación de semáforos en Linux; solo los trata en general (sección 2.3.5). En Linux los semáforos se usan desde el espacio de usuario mediante las interfaces POSIX y System V; esto es complemento y no está en el material.

### 10.2 Windows: interrupciones, DPC, APC y objetos despachador

La capa del kernel de Windows administra la CPU: hilos, excepciones, trampas e interrupciones, y la planificación y sincronización de hilos. Además da soporte de bajo nivel a dos clases de mecanismos de sincronización: los objetos de control y los objetos despachador.

Niveles de prioridad de interrupción: el hardware asigna una prioridad a cada interrupción y la CPU tiene un nivel de prioridad para lo que está haciendo; solo responde a interrupciones de nivel mayor.
- Nivel 0: el trabajo normal, incluido todo el modo usuario.
- Nivel 2: el nivel DISPATCH (de las DPC).
- Nivel 3 o mayor: las interrupciones de dispositivos. La rutina de servicio de interrupción (ISR) se ejecuta en el mismo nivel que su interrupción, para que no la interrumpan otras menos importantes.

DPC (Deferred Procedure Call, llamada a procedimiento diferido): si una ISR tarda demasiado, demora a las interrupciones de menor prioridad y se pueden perder datos. Por eso la ISR hace solo lo crítico (capturar el resultado de la E/S y reinicializar el dispositivo) y el resto se difiere.
1. La ISR le pide a la capa del kernel que encole un objeto DPC en la lista de DPC de ese procesador.
2. Si es la primera DPC de la lista, el kernel le pide al hardware una interrupción de software de prioridad 2.
3. Cuando terminan todas las ISR en curso y el nivel baja de 2, se procesa esa interrupción y se ejecutan todas las DPC encoladas.
Ejemplo: el teclado. La ISR lee el código de la tecla, vuelve a habilitar la interrupción del teclado y encola una DPC para procesar la tecla cuando no haya interrupciones de dispositivo pendientes. UNIX hacía algo parecido desde los años 70 con las terminales serie. Las DPC corren en nivel 2: no impiden las ISR, pero sí que se ejecute cualquier hilo hasta que terminen. Por eso no deben tardar (el sistema parece lento, la música se corta). Otro uso: rutinas en respuesta al temporizador; si el trabajo es largo, se encola para los hilos trabajadores del kernel (prioridad 12, 13 o 15).

APC (Asynchronous Procedure Call, llamada a procedimiento asíncrona): también difiere una rutina, pero, a diferencia de la DPC (que corre en el contexto de cualquier CPU y cualquier hilo), la APC se ejecuta en el contexto de un hilo determinado. Al terminar una E/S, la DPC avisa al sistema de E/S, y este encola una APC para el hilo que pidió la E/S, que así puede acceder a su espacio de direcciones de usuario y copiar los datos. Se parece a un manejador de señales de UNIX. Hay APC en modo kernel y en modo usuario (estas últimas solo se entregan cuando el hilo está bloqueado en el kernel y marcado como dispuesto a recibirlas; QueueUserAPC permite usarlas para cualquier fin). También se usan para terminar hilos de forma segura: un hilo que entra en una región crítica difiere la entrega de APC hasta salir, para no terminar mientras retiene un recurso.

Objetos despachador: objetos del kernel que tienen una estructura dispatcher_header (figura 11-15 del libro: dentro del objeto ejecutivo, después del encabezado del objeto, el DISPATCHER_HEADER con la bandera de notificación o sincronización, el estado señalado y el encabezado de la lista de hilos en espera; después, los datos específicos del objeto). Son semáforos, mutexes, eventos, temporizadores, archivos abiertos, procesos, hilos y puertos. Cuando el objeto se señala (vence el temporizador, termina la E/S, termina el hilo), se despiertan los hilos que lo esperaban. Es un mecanismo único de sincronización.

Sincronización en la API Win32 (sección 11.4.1): funciona con hilos, no con procesos (si un hilo se bloquea en un semáforo, los otros hilos del proceso siguen).
- Semáforos: CreateSemaphore (con valor inicial y máximo); down = WaitForSingleObject; up = ReleaseSemaphore. Son objetos del kernel, con manejadores y descriptores de seguridad; se pueden compartir entre procesos duplicando el manejador o por nombre. WaitForSingleObject admite un tiempo límite.
- Mutexes: sin contador; WaitForSingleObject para bloquear y ReleaseMutex para liberar.
- Secciones críticas: como mutexes pero locales al proceso; no son objetos del kernel; EnterCriticalSection y LeaveCriticalSection; mucho más rápidas, porque solo llaman al kernel cuando hay contención (combinan espera activa en multiprocesadores).
- Eventos: señalado o no señalado; SetEvent, ResetEvent y PulseEvent. Evento de notificación: libera a todos los que esperan. Evento de sincronización: libera a uno solo y se borra.
- WaitForMultipleObjects permite esperar varios objetos a la vez.

Relación con los interbloqueos: las primitivas de Windows no impiden el interbloqueo. Dos hilos que hacen WaitForSingleObject sobre dos mutexes en distinto orden reproducen la figura 6-2(b). El tiempo límite de WaitForSingleObject es una forma de romper la espera (como los timeouts de los interbloqueos de comunicación), aunque el libro advierte que los temporizadores reintroducen condiciones de competencia.

(Tanenbaum, cap. 2.3.5, págs. 128–130; cap. 11.3.1, págs. 837–840; cap. 11.4.1, págs. 869–870)

---

## 11. Lo que más se toma y repaso final

Según los exámenes de la cátedra (final práctica, parciales y recuperatorio integrador):
1. Algoritmo del banquero de un solo recurso con "créditos" y "reserva": armar el diagrama de estado (tabla tiene / máximo / necesita y libres), decir si el estado es seguro o inseguro y justificarlo con la secuencia, y analizar qué pasa si uno o dos procesos reclaman un recurso más. Cuidado con "reserva el 50 % de los créditos": es la mitad de la suma de los créditos.
2. Grafo de asignación de recursos: contar los ciclos, decir si hay interbloqueo y qué procesos están bloqueados; justificar con la cadena del ciclo (proceso espera recurso, recurso asignado a proceso...). Con varias instancias por recurso, un ciclo no alcanza: hay que ver si algún proceso puede terminar y liberar.
3. Las cuatro condiciones de Coffman y cuál se ataca con cada mecanismo de prevención.
4. Diferencia entre prevenir y evitar; entre estado inseguro e interbloqueo; entre interbloqueo, bloqueo activo e inanición.

Ideas clave para recitar:
- Interbloqueo: un conjunto de procesos en el que cada uno espera un evento que solo otro del conjunto puede producir.
- Recursos apropiativos (memoria) y no apropiativos (grabador de CD); los interbloqueos importantes son con no apropiativos.
- Cuatro condiciones (Coffman): exclusión mutua, contención y espera, no apropiación y espera circular. Hacen falta las cuatro.
- Grafo de Holt: círculos procesos, cuadrados recursos; recurso a proceso = asignado; proceso a recurso = esperando. Con una instancia de cada recurso, ciclo = interbloqueo.
- Cuatro estrategias: avestruz, detección y recuperación, evasión, prevención.
- Detección con varios recursos: E, A, C, R; buscar una fila de R ≤ A, devolver su fila de C, repetir; los que quedan sin marcar están interbloqueados.
- Recuperación: apropiación, retroceso con puntos de comprobación, eliminación de procesos (mejor los que se pueden repetir).
- Estado seguro: existe una secuencia en la que todos terminan aunque pidan su máximo. Inseguro no es interbloqueo: es falta de garantía.
- Banquero: antes de otorgar, simula; si el estado resultante es seguro, otorga; si no, pospone. Necesita los máximos de antemano: en la práctica casi no se usa.
- Prevención: spooling (exclusión mutua), pedir todo al principio (contención y espera), quitar recursos (no apropiación), ordenar los recursos (espera circular).
- Otras cuestiones: bloqueo de dos fases, interbloqueo de comunicación (timeouts), bloqueo activo, inanición (FCFS la evita).
- Windows: DPC (nivel 2, difiere el trabajo de la ISR, contexto de cualquier hilo) y APC (contexto del hilo que pidió la E/S); objetos despachador; WaitForSingleObject y ReleaseSemaphore.

Conexiones con otras unidades:
- Unidad 2: semáforos y el orden de los down; filósofos comensales (todos toman el izquierdo = espera circular; numerar los tenedores = prevención); inanición de SJF; espera ocupada y bloqueo activo; interbloqueo frente a inanición.
- Unidad 3: la memoria como recurso apropiativo (intercambio); la tabla de procesos y el espacio de intercambio como recursos finitos.
- Unidad 4: idempotencia y bitácora (qué se puede repetir al eliminar un proceso); bloqueo de registros y archivos.
- Unidad 5: los dispositivos dedicados (impresora, grabador, cinta) son los recursos no apropiativos típicos; el spooling elimina la exclusión mutua sobre la impresora; la inanición de SSF; la E/S con prioridad crítica de Windows reservada para evitar interbloqueos con presión de memoria; las DPC y las APC en el procesamiento de interrupciones.

(Tanenbaum, cap. 6.9, resumen del capítulo) (Apunte: resumen de la cátedra, Unidad 6) (Exámenes de la cátedra)
