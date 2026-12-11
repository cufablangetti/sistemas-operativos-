# Guardado del contexto en ensamblador: el cambio de un proceso a otro

## Qué problema resuelve

Un proceso P1 se está ejecutando y usa los registros de la CPU: AX, BX, CX, DX, SI, DI, BP, los registros de segmento DS, ES y SS, el puntero de pila SP, el contador de programa (CS:IP) y el registro de banderas FLAGS (la palabra de estado del programa, PSW). Llega la interrupción del reloj, el quantum de P1 se agotó y el sistema operativo decide darle la CPU a otro proceso, P2.

La CPU es una sola: P2 va a usar los mismos registros. Para que P1 pueda seguir más tarde como si nada hubiera pasado, el sistema operativo tiene que sacar una "foto" de todos sus registros antes de cargar los de P2. Esa foto es el contexto, y se guarda en la entrada de P1 en la tabla de procesos, el bloque de control de proceso (BCP).

(Tanenbaum, cap. 2.1.6, págs. 92–93, fig. 2-5)

## Los 8 pasos del libro

1. El hardware apila el contador de programa, el PSW, etcétera.
2. El hardware carga el nuevo contador de programa desde el vector de interrupciones.
3. Una rutina en lenguaje ensamblador guarda los registros.
4. La rutina en ensamblador establece la nueva pila.
5. Se ejecuta el servicio de interrupciones escrito en C.
6. El planificador decide qué proceso se va a ejecutar a continuación.
7. El procedimiento en C regresa al código en ensamblador.
8. La rutina en ensamblador inicia el nuevo proceso actual.

Los pasos 1 y 2 los hace el hardware solo. Del paso 3 en adelante es software del sistema operativo. Guardar los registros y cambiar de pila se escribe en ensamblador porque el lenguaje C no permite manejar directamente los registros ni el puntero de pila.

(Tanenbaum, cap. 2.1.6, págs. 92–93)

## Las instrucciones que se usan

- PUSH X: primero el puntero de pila SP baja 2 bytes y después el valor de X se copia en la dirección SS:SP. La pila crece hacia abajo.
- POP X: primero se lee lo que hay en SS:SP y se pone en X, después SP sube 2 bytes. Se sacan en el orden inverso al que se metieron: el último que entró es el primero en salir.
- MOV A, B: copia B en A, de derecha a izquierda. B no cambia.
- Corchetes, como en [actual] o [BX]: significan "lo que hay guardado en esa dirección de memoria", no la dirección misma.
- CALL: llama a una función escrita en C y después vuelve a la línea siguiente.
- IRET: vuelve de una interrupción sacando de la pila, juntos, IP, CS y FLAGS.

## El código completo, comentado (complemento, simplificado para el 8086)

El libro describe los pasos pero no trae el código. Este ejemplo es un complemento elaborado, con direcciones inventadas para que se lean fácil. Datos del ejemplo: P1 tiene AX = 1111h, BX = 1222h y así; su pila está en el segmento 5000h y empieza vacía con SP = 0100h. P2 fue interrumpido antes: sus registros ya están guardados en su propia pila (segmento 6000h) y su BCP dice SP = 00E8h y SS = 6000h. La variable del sistema operativo llamada actual guarda la dirección del BCP del proceso que estaba en la CPU.

Paso 0, hardware. Llega la interrupción del reloj. El hardware apila FLAGS, CS e IP de P1 en la pila de P1 (SP pasa de 0100h a 00FAh), apaga la bandera de interrupciones IF y salta al manejador indicado en el vector de interrupciones.

Paso 3, guardar los registros de P1 en su propia pila:

- PUSH AX: guarda AX de P1. El manejador lo va a usar enseguida.
- PUSH BX: guarda BX. El sistema operativo lo va a usar como puntero al BCP.
- PUSH CX, PUSH DX, PUSH SI, PUSH DI, PUSH BP: guardan el resto de los registros generales y de índice.
- PUSH DS: guarda el segmento de datos de P1, porque el sistema operativo va a cambiarlo.
- PUSH ES: guarda el segmento extra. Ahora la pila de P1 tiene 12 palabras: FLAGS, CS, IP y los 9 registros, y SP vale 00E8h.

Anotar en el BCP dónde quedó todo:

- MOV AX, SEG_KERNEL: pone en AX el número 0800h, el segmento de datos del sistema operativo. Es un paso intermedio porque en el 8086 no existe MOV DS, 0800h: un registro de segmento no acepta un número directo (es lo mismo que MOV AX, @data seguido de MOV DS, AX en los programas de la cátedra).
- MOV DS, AX: desde acá, toda dirección entre corchetes se busca en la memoria del sistema operativo.
- MOV BX, [actual]: lee la variable actual, que vale 0300h, la dirección del BCP de P1.
- MOV [BX], SP: escribe SP (00E8h) en el primer campo del BCP de P1: hasta dónde llegó su pila.
- MOV [BX+2], SS: escribe SS (5000h) dos bytes más adelante. Desde acá P1 está "congelado": sus registros en su pila y SS:SP en su BCP.

Paso 4, pasar a la pila del sistema operativo:

- MOV SS, AX: la pila pasa al segmento del sistema operativo.
- MOV SP, TOPE_KERNEL: SP apunta al tope de la pila del sistema operativo, vacía.

Pasos 5 y 6, el código en C:

- CALL atender: el servicio del reloj descuenta el quantum, ve que llegó a cero y pasa a P1 al estado LISTO (fin de quantum es LISTO, nunca BLOQUEADO).
- CALL planificador: elige a P2 y escribe en actual la dirección del BCP de P2 (0310h). Todavía no se tocó ningún registro de P2.

Paso 8, recuperar a P2:

- MOV BX, [actual]: ahora BX apunta al BCP de P2.
- MOV SS, [BX+2]: SS = 6000h, el segmento de la pila de P2.
- MOV SP, [BX]: SP = 00E8h. Esta es la línea clave: SS:SP apunta justo donde quedaron guardados los registros de P2. Desde acá cada POP saca un dato de P2.
- POP ES, POP DS, POP BP, POP DI, POP SI, POP DX, POP CX, POP BX, POP AX: recuperan los registros de P2 en el orden inverso al que se guardaron.
- IRET: saca IP, CS y FLAGS de la pila de P2. La CPU salta a 2000:0240h, donde P2 se había quedado, con las interrupciones habilitadas otra vez. P2 pasa a EJECUCIÓN.

La idea central: se hace PUSH en la pila de P1 y POP en la de P2. Lo único que cambió en el medio fue SS:SP. Los mismos POP, con otra pila, devolverían a P1.

## Figura descrita: cómo se ve la memoria

Tres columnas de casillas, una por pila. La pila de P1 se llena de arriba hacia abajo durante los PUSH: FLAGS, CS, IP, AX, BX, CX, DX, SI, DI, BP, DS y ES, con una flecha "SP" que baja casilla por casilla hasta 00E8h. La pila del sistema operativo está vacía y solo se usa mientras corre el código en C. La pila de P2 ya estaba llena desde la vez anterior; cuando SP pasa a apuntarla, la flecha sube casilla por casilla con cada POP hasta quedar vacía con el IRET. Debajo, dos tarjetas: el BCP de P1, que se completa con SP = 00E8h y SS = 5000h y pasa a estado LISTO, y el BCP de P2, cuyos SP y SS se leen para cargar la CPU.

## Con memoria virtual: la MMU y el TLB (x86 de 32 bits, complemento)

En una CPU con paginación, además de los registros hay que cambiar el mapa de memoria:

- PUSHAD guarda los 8 registros generales de una sola vez y POPAD los recupera.
- FXSAVE y FXRSTOR guardan y recuperan los registros de números con decimales (FPU).
- MOV CR3, EAX le indica a la MMU dónde está la tabla de páginas del proceso nuevo, que el BCP tiene guardada. La tabla de páginas no se copia: queda en memoria.
- Al cargar CR3, el TLB se vacía. El TLB no se guarda, porque tenía traducciones de P1: la página 5 de P1 y la página 5 de P2 están en marcos distintos. Por eso P2 arranca más lento, hasta que vuelve a cargar sus traducciones.

## Ejemplo resuelto paso a paso

Pregunta: después de los nueve PUSH, ¿cuánto vale SP y qué hay en la dirección 5000:00F8h?

1. SP empezaba en 0100h.
2. El hardware apiló 3 palabras de 2 bytes: 0100h − 6 = 00FAh. Quedaron FLAGS en 00FEh, CS en 00FCh e IP en 00FAh.
3. El primer PUSH AX baja SP a 00F8h y escribe ahí AX = 1111h.
4. Cada uno de los 8 PUSH restantes baja 2 bytes más: 00F8h − 16 = 00E8h.
5. Resultado: SP = 00E8h y en 5000:00F8h está AX de P1 (1111h). Ese 00E8h es justamente el valor que MOV [BX], SP guarda en el BCP de P1.

## Errores típicos

- Pensar que el contexto incluye la tabla de páginas o el TLB copiados: solo se guarda la dirección de la tabla, y el TLB se vacía.
- Terminar con RET en lugar de IRET: solo se sacaría IP, y CS y FLAGS quedarían en la pila.
- Recuperar los registros en el mismo orden en que se guardaron: tiene que ser el orden inverso.
- Creer que fin de quantum lleva a BLOQUEADO: lleva a LISTO.

(Tanenbaum, cap. 2.1.6, págs. 92–93; cap. 3.3.3 para el TLB; ensamblador del 8086 según el apunte de interrupciones de la cátedra)
