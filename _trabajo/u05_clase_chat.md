

<<<<<< MENSAJE 0 >>>>>>

Antes de la clase armo el gráfico del tema 1 (los tres esquemas de E/S lado a lado), así lo tenés abierto mientras leés.

<<<<<< MENSAJE 1 >>>>>>

# Unidad 5: Entrada/Salida

## Mapa de la unidad

La pregunta que recorre la unidad: **¿cómo hace el SO para manejar cientos de dispositivos distintos, del teclado (10 B/s) al bus PCI (528 MB/s), con una sola interfaz?**

```
 HARDWARE                                SOFTWARE (de abajo hacia arriba)
 ────────                                ────────────────────────────────
 1. Dispositivos y controladores    ┌──► 3. Objetivos + las 3 formas de E/S
    puertos vs. asignación de mem.  │       (programada · interrupciones · DMA)
 2. DMA e interrupciones ───────────┘    4. Manejadores de interrupciones y drivers
                                         5. Independiente del dispositivo
                                            (búferes) + espacio de usuario (spooling)
                    ┌────────────────────────────┘
                    ▼
 DISPOSITIVOS REALES
 6. Discos: hardware y RAID
 7. Formato y tiempo de acceso ★
 8. Planificación del brazo: FCFS, SSF, elevador ★
 9. Errores, almacenamiento estable y relojes
10. Teclado, pantalla, X Window, GUI (y energía, de pasada)
11. Casos: Linux (shell, /dev, E/S, módulos) y Windows (IRP, WDM, KMDF/UMDF)
```

★ = lo que más se toma en los exámenes de la cátedra:
- el **tiempo medio de acceso a disco** (el ejercicio de la práctica);
- la **planificación del brazo**;
- **las tres formas de E/S** y el **DMA**;
- **bloque contra carácter** (`ls -l /dev`) y `vmstat`.

🔗 Muchas cosas ya las viste en la U1: las tres formas de E/S, el DMA y el tratamiento de una interrupción. Acá se profundizan.

⚠️ El resumen de la cátedra cubre bien los temas 1 a 5, pero de discos y relojes trae muy poco. Lo demás sale del libro.

---

## Tema 1 de 11: Dispositivos, controladores y cómo les habla la CPU

### La intuición

Un dispositivo es como un **electrodoméstico con un panel de botones y luces**. Los botones son los **registros de control** (le das órdenes) y las luces son el **registro de estado** (te dice si terminó). Algunos tienen además una **bandeja** donde dejás o retirás cosas: el **búfer de datos**.

La pregunta del tema es **cómo llega la CPU a ese panel**.

### 1) Dos tipos de dispositivos (pág. 330)

| | **De bloque** | **De carácter** |
|---|---|---|
| Transfiere | bloques fijos (de 512 a 32.768 B), **cada uno con dirección** | un **flujo** de caracteres |
| ¿Se puede leer un bloque suelto o hacer seek? | **sí** | **no** |
| Ejemplos | disco, CD-ROM, memoria USB | teclado, ratón, impresora, red |

- **No encajan:** el **reloj** (solo genera interrupciones) y la pantalla por asignación de memoria.
- Aun así, el modelo sirve para que el sistema de archivos trabaje con **dispositivos de bloque abstractos**.

🔗 **U4:** son los archivos especiales de `/dev`. En `ls -l /dev`, la línea empieza con **`b`** o **`c`**, y en lugar del tamaño aparecen el **número mayor** (qué driver) y el **menor** (qué unidad).

### 2) Controlador ≠ driver (págs. 331–332)

```
  [ dispositivo ]  ── cable ──  [ CONTROLADOR (adaptador) ]  ── bus ──  CPU / RAM
   parte mecánica               parte electrónica (hardware)       ▲
                                                                   └─ el DRIVER (software)
                                                                      le escribe en sus registros
```

- El **controlador** recibe del disco un flujo serial de bits: preámbulo, 4096 bits de datos y el **ECC**.
- Lo arma bit a bit en un **búfer interno**, verifica el ECC y recién después lo puede copiar a memoria.
- 🔗 **U1:** es el mismo par «driver ≠ controlador» que ya viste.

### 3) ¿Cómo llega la CPU a los registros? (fig. 5-2, págs. 332–336) ★

```
 (a) PUERTOS SEPARADOS          (b) ASIGNACIÓN DE MEMORIA       (c) HÍBRIDO (Pentium)
  Memoria     Puertos E/S        un solo espacio                 Memoria      Puertos
 ┌────────┐  ┌────────┐        ┌──────────────┐                ┌──────────┐ ┌───────┐
 │        │  │ 0..64K │        │ registros ◄──┼─ arriba,       │búferes   │ │regist.│
 │  RAM   │  │registros│       │──────────────│  sin RAM       │640K–1M   │ │control│
 │        │  │        │        │     RAM      │  detrás        │   RAM    │ │0..64K │
 └────────┘  └────────┘        └──────────────┘                └──────────┘ └───────┘
 IN R0,4 ≠ MOV R0,4            MOV R0,dir sirve para todo     datos en memoria,
 (dos espacios distintos)                                     control por puertos
```

En (a), **`IN R0,4`** lee el **puerto 4** y **`MOV R0,4`** lee la **palabra 4 de memoria**: son dos «4» que no tienen nada que ver. Así funcionaban la IBM 360 y casi todas las mainframes.

**Ventajas de la asignación de memoria** (que introdujo la PDP-11):
1. **Drivers escritos todo en C:** `IN` y `OUT` no existen en C, así que con puertos hace falta ensamblador.
2. **Protección por páginas:** alcanza con no mapear esa página en el espacio del usuario. Mejor todavía: con una página por dispositivo, se le puede dar a alguien un dispositivo y no los otros.
3. **Cualquier instrucción sirve.** El sondeo queda en 3 instrucciones (`TEST PUERTO_4 / BEQ LISTO / BRANCH CICLO`) en vez de 4.

**Desventajas:**
1. **La caché.** Si la caché guarda el registro, la CPU lee siempre la copia vieja, nunca se entera de que el dispositivo terminó y queda en un **ciclo infinito**. Por eso el hardware tiene que poder **deshabilitar la caché por página**.
2. **Los buses separados.** Con un bus de memoria dedicado (fig. 5-3b), los dispositivos no ven las direcciones que pasan por él. El Pentium lo resuelve **filtrando en el puente PCI** con registros de rango que se cargan al arrancar.

🔗 **U3:** la protección por páginas es la misma tabla de páginas de la unidad anterior.

### 🎛 Gráfico: [hardware_es.html](unidades/u05-entrada-salida/visuales/hardware_es.html) (ya te lo abrí)

1. **Los tres esquemas lado a lado.** Elegís la instrucción (`MOV` o `IN`) y qué querés leer, y te dice si llega o no, y por qué.
2. **El problema de la caché:** el ciclo de sondeo paso a paso, con caché y sin caché. Con caché vas a ver el ciclo infinito.
3. **Bloque contra carácter**, con `ls -l /dev`.

Ideas clave:
- 🧠 **Controlador = hardware; driver = software.**
- ⚠️ Con puertos separados, **`IN R0,4` ≠ `MOV R0,4`**.
- ⚠️ La asignación de memoria permite **C y protección por páginas**, pero tiene el problema de la **caché**.
- 🧠 El Pentium es **híbrido**: los búferes en memoria (640K–1M) y los registros de control por puertos.

📖 *Tanenbaum 5.1.1–5.1.3, págs. 329–336 · Resumen de la cátedra U5, págs. 1–4.*

---

### Preguntas rápidas

**1.** Un compañero dice: *«Con E/S por asignación de memoria no hace falta proteger nada, porque cualquier programa puede leer la memoria.»* ¿Tiene razón? ¿Cómo se evita que un proceso de usuario toque los registros del disco?

**2.** En una máquina con E/S por asignación de memoria, el driver hace `while (*estado != LISTO);` y se queda colgado para siempre, aunque el disco ya terminó. ¿Qué pasó y cómo se arregla?

<<<<<< MENSAJE 2 >>>>>>

Es más o menos como la U4: **11 temas**. Pero pesa menos, porque varios temas son descriptivos y casi no se toman.

| Temas | Qué son | Peso en examen |
|---|---|---|
| 1–5: hardware, DMA, formas de E/S, capas | conceptuales; mucho ya lo viste en la U1 | medio |
| **6–8: discos, tiempo de acceso, brazo** | **los ejercicios con cuentas** | **alto ★** |
| 9: errores, almacenamiento estable, relojes | conceptual | bajo–medio |
| 10: teclado, pantalla, X, GUI, energía | muy descriptivo | bajo |
| 11: casos Linux y Windows | `/dev`, tuberías, KMDF/UMDF | medio |

Calculo que, a nuestro ritmo, son **una o dos sesiones**, como la U4.

Para ir más rápido, propongo **comprimir el tema 10** en una sola pasada corta, porque casi no aparece en los exámenes de la cátedra. Así el tiempo queda para los temas 7 y 8, que son los ejercicios que sí te van a tomar.

Las dos preguntas del tema 1 siguen pendientes. Respondelas cuando quieras y seguimos.

<<<<<< MENSAJE 3 >>>>>>

Antes de la corrección y del tema 2, armo el simulador del DMA y las interrupciones.

<<<<<< MENSAJE 4 >>>>>>

# Corrección del tema 1

### 1) 🟡 Parcial: la conclusión está bien, pero el mecanismo no

✅ El compañero **no tiene razón**, y es cierto que la protección «viene gratis».

❌ Pero no tiene que ver con «si no está en RAM la busca en el disco». Eso es un **fallo de página** de la U3, y es otra cosa. Lo que pasa es esto:

```
 espacio virtual del USUARIO          espacio del KERNEL
 ┌────────────────────┐              ┌────────────────────┐
 │ código, datos, pila│              │ ...                │
 │                    │              │ página de registros│ ◄── el SO la mapea SOLO acá
 │ (la página de los  │              │ del disco          │
 │  registros NO está │              └────────────────────┘
 │  en su tabla)      │
 └────────────────────┘
 si el usuario usa esa dirección → la MMU no la encuentra → TRAP → el SO lo mata
```

- El SO simplemente **no pone la página de los registros en la tabla de páginas del usuario**. El proceso no tiene forma de nombrar esa dirección.
- Si quiere hacer E/S, la pide con una **llamada al sistema**. Esa parte tuya está bien: el que toca los registros es el **driver, en el kernel**.
- 🧠 **El bonus:** con cada dispositivo en su propia página, el SO puede darle a un proceso **un dispositivo y no los otros**.

Frase para el examen: *«la protección se hace con la tabla de páginas: la página de los registros de control no se mapea en el espacio virtual del usuario».*

### 2) ✅ Correcta en la causa; ajustá la solución

- **Causa ✅:** la primera lectura de `*estado` quedó en la **caché**. Las siguientes leen esa copia y **nunca le preguntan al dispositivo**, así que el ciclo es infinito.
- **Solución:** no es «sacar la caché», que sería tirar todo el rendimiento de la máquina. Es **deshabilitar la caché en forma selectiva, solo para la página de los registros del dispositivo**. El hardware tiene que permitirlo y el SO lo configura.

Probalo en la pestaña 2 de [hardware_es.html](unidades/u05-entrada-salida/visuales/hardware_es.html).

---

# Tema 2 de 11: DMA e interrupciones ★

### La intuición

**Sin DMA**, la CPU es un gerente que va **en persona** a buscar cada caja del depósito y la lleva al estante: no hace otra cosa.

**Con DMA**, el gerente le da una orden a un **cadete** («llevá 4 cajas al estante 1000») y sigue trabajando. El cadete solo vuelve a avisar **una vez**, cuando terminó.

### 1) Sin DMA (pág. 336)

```
 1. el controlador lee el bloque bit a bit a su BÚFER y verifica el ECC
 2. INTERRUPCIÓN
 3. la CPU copia, palabra por palabra:   for i: mem[i] = registro_del_controlador
                                         ↑ la CPU está ocupada todo el copiado
```

### 2) Con DMA: los 4 pasos (fig. 5-4, págs. 336–338) ★

El controlador de DMA tiene tres tipos de registros:
- **dirección de memoria**;
- **contador de bytes**;
- **control**: puerto, sentido, de a byte o palabra, tamaño de la ráfaga.

```
   CPU ──1. programa (dir, cuenta, control)──► [ DMA ]
                                                 │ 2. pide "leé la palabra"
                                                 ▼
   MEMORIA ◄──3. el disco escribe la palabra── [ CONTROLADOR DE DISCO | búfer ]
       │                                           │
       └────────── 4. reconocimiento ──────────────┘ → DMA: dirección+1, cuenta−1
                    ¿cuenta > 0? → repetir 2-3-4      ¿cuenta = 0? → UNA interrupción
```

- 🧠 El controlador de disco **no sabe ni le importa** si la lectura se la pidió la CPU o el DMA.
- 🧠 Al final el SO **no copia nada**: el bloque ya está en memoria.

**Dos modos de usar el bus:**

| **Robo de ciclo** (una palabra por vez) | **Ráfaga** (modo de bloque) |
|---|---|
| el DMA pide el bus **por cada palabra** y le «roba» un ciclo a la CPU | **una sola adquisición** para todo el bloque |
| frena un poco a la CPU, muchas veces | más eficiente, porque adquirir el bus cuesta tiempo |
| | − bloquea a la CPU y a otros dispositivos mientras dura |

**¿Por qué el controlador necesita un búfer interno?**
1. Para **verificar el ECC antes** de transferir. Si hay error, no transfiere nada.
2. Porque los bits del disco **llegan a velocidad constante** aunque el bus esté ocupado. Sin búfer, tendría que guardarlos en otro lado.

**Detalles que se toman:**
- ⚠️ El DMA usa **direcciones físicas**, así que el SO tiene que traducir la dirección virtual del búfer (🔗 U3).
- ⚠️ El DMA **no siempre conviene**: si la CPU no tiene nada mejor que hacer, el DMA lento la hace esperar. Además cuesta plata, y por eso los **sistemas embebidos** a veces no lo usan.

### 3) Repaso de las interrupciones (fig. 5-5, págs. 339–341)

```
 [Reloj][Teclado][Disco][Impresora]
    │       │       │       │      1. el dispositivo termina e impone su señal
    └───────┴───┬───┴───────┘
        [CONTROLADOR DE INTERRUPCIONES]   2. ¿hay otra en curso? elige la de MAYOR prioridad;
                │                            las otras SIGUEN pidiendo
                ▼ número en las líneas de dirección
              [CPU] ── vector[número] → PC de la rutina de servicio
                         la rutina RECONOCE al controlador → puede emitir otra
```

**Dónde se guarda el estado** (como mínimo, el PC):
- En la **pila del usuario no**: el apuntador podría ser ilegal, o causar un **fallo de página en plena interrupción**.
- En la **pila del kernel sí**, aunque cambiar de contexto de MMU puede vaciar la caché y el TLB.

**Interrupción precisa: las 4 propiedades** (fig. 5-6), muy de examen:
1. El **PC** se guarda en un lugar conocido.
2. Todas las instrucciones **anteriores** al PC están **completas**.
3. Ninguna instrucción **posterior** al PC **tuvo efecto**.
4. Se **conoce el estado** de la instrucción que apunta el PC.

Con *pipeline* y ejecución superescalar esto **no sale solo**. Una interrupción **imprecisa** obliga al SO a reconstruir el estado, y todo se vuelve lento y complicado. El **Pentium** es preciso para que funcione el software viejo, y lo paga en **área del chip**.

🔗 **U1:** el tratamiento de una interrupción y el TRAP. **U3:** la MMU, el TLB y el fallo de página.

### 🎛 Simulador: [dma_interrupciones.html](unidades/u05-entrada-salida/visuales/dma_interrupciones.html) (ya te lo abrí)

1. **Leer un bloque paso a paso** sin DMA, con robo de ciclo o en ráfaga. Ves los registros del DMA (la dirección sube y la cuenta baja), el búfer con su ECC, la memoria que se va llenando, **quién tiene el bus** en cada paso, y los contadores de interrupciones y adquisiciones del bus.
2. **El controlador de interrupciones:** marcás qué dispositivos terminan a la vez y ves cuál se atiende primero, el vector de interrupciones y el reconocimiento.
3. **Precisa contra imprecisa:** la fig. 5-6, con las 4 propiedades marcadas.

📖 *Tanenbaum 5.1.4–5.1.5, págs. 336–343 · Resumen de la cátedra, págs. 4–8.*

---

### Preguntas rápidas

**1. (Estilo final)** Se lee un bloque de **8 palabras** del disco. Completá la tabla:

| | Interrupciones a la CPU | Palabras que copia la CPU | Adquisiciones del bus por el DMA |
|---|---|---|---|
| Sin DMA | ? | ? | — |
| DMA con robo de ciclo | ? | ? | ? |
| DMA en ráfaga | ? | ? | ? |

**2.** V o F, justificá: *«Con DMA siempre conviene, porque la CPU nunca hace nada mientras se transfiere.»*

<<<<<< MENSAJE 5 >>>>>>

Antes de la corrección y del tema 3, armo el simulador de las tres formas de E/S.

<<<<<< MENSAJE 6 >>>>>>

# Corrección del tema 2

### 1) ✅ La tabla está toda bien

| | Interrupciones | Copia la CPU | Adquisiciones del bus |
|---|---|---|---|
| Sin DMA | **1** | **8** | — |
| Robo de ciclo | **1** | **0** | **8** |
| Ráfaga | **1** | **0** | **1** |

⚠️ **La trampa de esta pregunta:** sin DMA también hay **una sola interrupción**, la que avisa que el bloque está en el búfer del controlador. La diferencia es que **después la CPU copia las 8 palabras**. Muchos ponen 8 interrupciones, y lo resolviste bien.

### 2) ✅ Falso, bien justificado. Para nota completa, sumá las otras razones

La afirmación tiene **dos** errores:
1. **«Siempre conviene»:** no.
   - Si la CPU está **ociosa** (eso lo dijiste), esperar al DMA no gana nada.
   - El controlador de DMA suele ser **más lento que la CPU**, y si no aguanta la velocidad del dispositivo es peor.
   - Cuesta plata: en los **sistemas embebidos** baratos se ahorra sacándolo.
2. **«La CPU nunca hace nada mientras se transfiere»:** tampoco.
   - Con **robo de ciclo** la CPU se frena un poco en cada palabra.
   - Con **ráfaga** queda **esperando el bus** todo el bloque.

Frase para el examen: *«la mayor parte del tiempo conviene, pero no siempre»*. Es la del libro.

---

# Tema 3 de 11: Objetivos del software de E/S y las tres formas de hacerla

### La intuición

El software de E/S es un **traductor universal**: el programa dice «leé esto», y no le importa si viene de un disco, un pendrive o el teclado.

### 1) Los 6 objetivos (págs. 343–344)

| Objetivo | Qué significa | Ejemplo |
|---|---|---|
| **Independencia de dispositivos** | el programa no sabe de qué dispositivo lee | `sort <entrada >salida` funciona con disco, USB o teclado |
| **Denominación uniforme** | el nombre no depende del dispositivo | un USB montado en `/usr/ast/respaldo` → copiar a `.../lunes` lo copia al USB |
| **Manejo de errores** | **lo más cerca del hardware** posible | el controlador corrige; si no puede, el driver reintenta (el polvo es transitorio); recién si nada funciona, sube |
| **Síncrono vs. asíncrono** | la E/S real es asíncrona (interrupciones), pero **parece de bloqueo** | `read` suspende al proceso hasta que están los datos |
| **Búferes** | almacenamiento temporal | un paquete de red se guarda antes de saber a dónde va; el audio necesita búfer para no cortarse |
| **Compartidos vs. dedicados** | el disco se comparte; la cinta, no | los dedicados traen **interbloqueos** (🔗 U6) |

### 2) Las tres formas: imprimir «ABCDEFGH» (págs. 344–348) ★

**a) E/S programada:** la CPU hace todo.

```c
copiar_del_usuario(bufer, p, cuenta);
for (i = 0; i < cuenta; i++) {
    while (*reg_estado_impresora != READY) ;   // ← SONDEO = ocupado en espera
    *registro_datos_impresora = p[i];
}
regresar_al_usuario();
```

**b) Por interrupciones:** la CPU escribe el primer carácter, llama al **planificador**, y el proceso queda **BLOQUEADO**. Cada vez que la impresora termina, **interrumpe**, y la rutina manda el siguiente. Cuando la cuenta llega a 0, desbloquea al usuario.

**c) Con DMA:** la CPU programa el DMA y se va. El DMA le pasa los caracteres a la impresora. Hay **una sola interrupción** al final.

```
            ┌───────────────── tiempo de impresión (lo pone la impresora) ──────────────────┐
 Programada │████████████████████████████████████████████████████████████│  CPU girando
 Interrup.  │█░░░░░░█░░░░░░█░░░░░░█░░░░░░█░░░░░░█░░░░░░█░░░░░░█│   █ = rutina de interrupción
 DMA        │█░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░█│   ░ = CPU con otro proceso
```

| | Programada | Interrupciones | DMA |
|---|---|---|---|
| Quién mueve los datos | CPU | CPU, de a uno | controlador de DMA |
| Interrupciones | 0 | **una por carácter** | **una por búfer** |
| CPU mientras espera | **gira (sondeo)** | otro proceso | otro proceso |
| El proceso | en la llamada | **BLOQUEADO** | **BLOQUEADO** |
| Conviene si | la espera es mínima o es un sistema incrustado | el dispositivo es lento | casi siempre |

**Ejemplo resuelto:** 500 caracteres, una impresora de 100 car/s y 20 µs por interrupción.
- La impresión dura 500 / 100 = **5 s** en las tres formas.
- **Programada:** **5 s** de CPU tirados (100 %).
- **Interrupciones:** 500 × 20 µs = **10 ms** (0,2 %).
- **DMA:** 1 × 20 µs = **0,02 ms**.

⚠️ El tiempo de impresión **no cambia**: lo pone la impresora. Lo que cambia es **cuánta CPU se pierde**.

🔗 **U1:** las mismas tres formas de E/S. **U2:** el sondeo es **ocupado en espera** (Peterson, TSL), mientras que esperar la interrupción es **BLOQUEADO**, que no gasta CPU.

### 🎛 Simulador: [tres_formas_es.html](unidades/u05-entrada-salida/visuales/tres_formas_es.html) (ya te lo abrí)

- Elegís la forma, la cadena, la velocidad de la impresora y el costo de una interrupción.
- Paso a paso ves la **línea de código** que se ejecuta (figs. 5-8 a 5-10), los registros de estado y de datos, el estado del proceso y **qué hace la CPU** en cada momento.
- El botón «Ejemplo resuelto» carga la tabla de 500 caracteres.

📖 *Tanenbaum 5.2, págs. 343–348 · Resumen de la cátedra, págs. 8–11.*

---

### Preguntas rápidas

**1.** Un sistema **incrustado** controla un lavarropas: lee un sensor de temperatura que responde en **2 µs**, y la CPU no tiene ninguna otra tarea. ¿Qué forma de E/S elegís y por qué? ¿Y si fuera una PC multiusuario leyendo de un módem lento?

**2.** Una impresora imprime **50 caracteres por segundo**. Se mandan **1000 caracteres**, y cada interrupción cuesta **40 µs**. Calculá cuánto tarda la impresión y cuánta CPU se usa con E/S programada, con interrupciones y con DMA.

<<<<<< MENSAJE 7 >>>>>>

# Corrección del tema 3

### 1) ✅ Bien elegidas las dos. Te falta el argumento fuerte y hay un error en lo del DMA

**Lavarropas → E/S programada.** Que la CPU no tenga otra tarea es una razón. La razón más fuerte es otra: **el sensor responde en 2 µs, y atender una interrupción cuesta más que eso** (guardar registros, cambio de contexto, volver). Cuando la espera es más corta que el costo de interrumpir, **el sondeo sale más barato**.

**PC multiusuario con módem lento → interrupciones (o DMA).** ✅ Mientras se espera cada carácter, la CPU atiende a otros procesos.

⚠️ **Ojo con «DMA, que tal vez sea mucho más rápido».** El DMA **no acelera el módem**: el dispositivo va a su propia velocidad. Lo que hace es **liberar a la CPU**, porque pasa de una interrupción por carácter a una por búfer.

### 2) ⚠️ Las cuentas de CPU están perfectas, pero confundiste dos tiempos

| | Duración de la impresión | CPU usada | % de CPU |
|---|---|---|---|
| Programada | **20 s** | 20 s | **100 %** ✅ |
| Interrupciones | **20 s** (no 0,04 s) | 1000 × 40 µs = **40 ms** | **0,2 %** ✅ |
| DMA | **20 s** (no 0,00004 s) | 1 × 40 µs = **0,04 ms** | **0,0002 %** ✅ |

Es la trampa que te marqué con ⚠️ en el tema: **la impresión siempre tarda 20 s**, porque la velocidad la pone la impresora (1000 / 50). Los 0,04 s y los 0,00004 s **no son lo que tarda la impresión**: son la CPU que se gasta. En un final, escribir «con DMA tarda 0,00004 s» te resta puntos aunque las cuentas estén bien.

---

# Tema 4 de 11: Las capas del software de E/S, manejadores de interrupciones y drivers

### La intuición

Pensá en un restaurante:
- el **mozo** atiende al cliente y no sabe cocinar (**software independiente del dispositivo**);
- el **cocinero especialista** sabe hacer pizza o sushi (**driver**);
- el **timbre de la cocina** avisa que el plato está listo (**interrupción**).

Cada uno habla solo con el de al lado.

### El esquema de las 4 capas (fig. 5-11)

```
  ┌────────────────────────────────────────────┐
  │ Software de E/S en espacio de usuario      │  printf, spooler          ← tema 5
  ├────────────────────────────────────────────┤
  │ Software independiente del dispositivo     │  nombres, búferes,        ← tema 5
  │                                            │  errores, tamaño de bloque
  ├────────────────────────────────────────────┤
  │ Drivers de dispositivos                    │  uno por tipo de dispositivo
  ├────────────────────────────────────────────┤
  │ Manejadores de interrupciones              │  despiertan al driver
  ├════════════════════════════════════════════┤
  │ Hardware (controladores y dispositivos)    │
  └────────────────────────────────────────────┘
```

---

### 1) Manejadores de interrupciones (págs. 348–349)

La idea clave es **esconder las interrupciones** lo más abajo posible:

```
 Driver:          inicia la E/S  →  down(sem)  ─── BLOQUEADO ───┐
                                                              │
 Interrupción:    ... el hardware termina ...  →  up(sem)  ─────┘  el driver vuelve a LISTO
```

El driver se bloquea con un `down` en un semáforo, un `wait` en una variable de condición o un `receive`. Cuando llega la interrupción, el manejador hace `up`, `signal` o `send`. Es lo mismo que viste en la U2.

**Los 10 pasos de software después de la interrupción** ★ (para recitarlos):

```
  1. Guardar los registros (incluido el PSW) que el hardware no guardó
  2. Establecer el contexto del procedimiento de servicio (TLB, MMU, tabla de páginas)
  3. Establecer una pila para el procedimiento de servicio
  4. Reconocer al controlador de interrupciones (o rehabilitar las interrupciones)
  5. Copiar los registros guardados a la tabla de procesos
  6. Ejecutar el procedimiento de servicio (lee los registros del controlador)
  7. Elegir qué proceso ejecutar a continuación         ← ¡puede ser OTRO!
  8. Establecer el contexto de la MMU (y quizá el TLB) del proceso elegido
  9. Cargar los registros del nuevo proceso, incluido su PSW
 10. Empezar a ejecutar el nuevo proceso
```

🧠 **Regla para acordarte:** guardar (1–5), atender (6), elegir (7), cargar (8–10).

⚠️ **Por qué cuestan tanto las interrupciones:** son muchas instrucciones, y con memoria virtual hay que tocar tablas de páginas, la MMU (bits R y M) y el TLB. Por eso, en el tema 3, el sondeo le ganaba a las interrupciones cuando la espera era de pocos µs.

---

### 2) Drivers de dispositivos (págs. 349–353)

- **Qué es:** el código específico que maneja los registros de **un tipo** de controlador (o de una clase muy parecida).
- **Quién lo escribe:** el fabricante.
- **Dónde corre:** normalmente **en el kernel**.

| Driver en el kernel (lo habitual) | Driver en espacio de usuario (MINIX 3) |
|---|---|
| + rápido, accede directo a los registros | + aísla los errores: si el driver falla, el kernel sigue vivo |
| − un driver con errores tira abajo todo el SO | − necesita llamadas al sistema para tocar los registros, así que es más lento |

**Interfaz estándar:** el SO define una interfaz para los drivers de **bloque** y otra para los de **carácter** (leer un bloque, escribir una cadena). Así puede enchufar drivers escritos por terceros.

**Carga:** antes había que **recompilar el kernel**. Hoy se cargan **en forma dinámica** (desde MS-DOS en adelante).

**Estructura típica de un driver** ★:

```
  1. Validar los parámetros                  → si son inválidos, error
  2. Traducir lo abstracto a lo concreto     → bloque 1234 → cilindro, cabeza, sector
  3. ¿Dispositivo ocupado?                   → sí: encolar la petición
  4. Revisar el hardware                     → ¿hay que encenderlo o arrancar el motor?
  5. Escribir los comandos en los registros del controlador
  6. ¿Esperar?  → operación lenta (disco): se BLOQUEA hasta la interrupción
                → operación instantánea (desplazar la pantalla): no se bloquea
  7. Comprobar los errores
  8. Pasar los datos hacia arriba (al software independiente)
  9. Devolver el estado a quien llamó
 10. ¿Hay más peticiones en la cola? → atender la siguiente; si no, bloquearse
```

**Tres complicaciones reales** (se preguntan en el examen):
- **Reentrante:** puede llegar una interrupción que vuelva a llamar al **mismo driver** antes de que termine. Por ejemplo, llega un paquete de red mientras procesa otro.
- **Conexión en caliente (hot plug):** si sacan el USB a mitad de una lectura, el driver aborta sin romper estructuras del kernel y avisa a los que esperaban.
- **El driver no hace llamadas al sistema**, pero sí llama a procedimientos del kernel: pedir páginas fijas para búferes, y manejar la MMU, los temporizadores, el DMA y el controlador de interrupciones.

🔗 **U1:** controlador ≠ driver, y el microkernel. **U2:** el driver se bloquea con semáforos o monitores. **U3:** las páginas fijas, para que el DMA no escriba sobre una página desalojada.

📖 *Tanenbaum 5.3.1–5.3.2, págs. 348–353 · Resumen de la cátedra, U5.*

(El simulador del recorrido de un `read` por las 4 capas lo armo en el tema 5, cuando completemos las dos capas de arriba.)

---

### Preguntas rápidas

**1.** Un proceso A está ejecutando cuando llega la interrupción del disco que termina la lectura del proceso B, que tiene **más prioridad**. Recorriendo los 10 pasos, ¿qué proceso sigue ejecutando al final y en qué paso se decide? ¿En qué estado queda A?

**2.** Un driver de red **no es reentrante**: mientras procesa el paquete 1 llega el paquete 2 y se vuelve a llamar al driver. ¿Qué puede salir mal? ¿Con qué tema de la U2 lo relacionás?

<<<<<< MENSAJE 8 >>>>>>

Después del tema 4 quedan siete:

| # | Tema | Peso en el examen | Gráfico |
|---|---|---|---|
| **5** | **Las capas de arriba:** software independiente del dispositivo (interfaz uniforme, búferes, errores, dispositivos dedicados, tamaño de bloque), E/S en espacio de usuario (spooling) y el recorrido completo de un `read` | ★★ | simulador del `read` bajando y subiendo por las 4 capas |
| **6** | **Hardware de disco:** disco magnético (geometría, zonas), **RAID 0 a 5**, CD-ROM, CD-R, CD-RW y DVD | ★★ (RAID ★★★) | paneles comparando los niveles de RAID |
| **7** | **Formato y tiempo de acceso:** formato de bajo nivel, desajuste de cilindros, entrelazado, particiones, y **búsqueda + rotación + transferencia** (el ejercicio de la práctica, 12,99 ms) | ★★★ | calculadora del tiempo de acceso |
| **8** | **Planificación del brazo:** **FCFS, SSF, elevador (SCAN), C-SCAN y C-LOOK**, más el manejo de errores y el almacenamiento estable | ★★★ (es el ejercicio práctico más típico) | simulador del recorrido del cabezal |
| **9** | **Relojes:** hardware, software de reloj (quantum, contabilidad, alarmas) y temporizadores de software | ★★ | — |
| **10** | **Interfaces de usuario y energía**, comprimido: teclado (modos crudo y cocido), X Window, GUI, clientes delgados y administración de energía | ★ | — |
| **11** | **E/S en Linux y en Windows:** archivos especiales en `/dev`, número mayor y menor, módulos, IRP y la pila de drivers | ★★ | — |

Después viene el **cierre** con lo que más se toma.

🧠 Lo más importante para el final está en los temas **7 y 8**: ahí van los ejercicios numéricos (tiempo de acceso y algoritmos del brazo).

Te quedan pendientes las **2 preguntas del tema 4** (lo que pasa con el proceso de mayor prioridad y el driver que no es reentrante). Cuando me las contestes, sigo con el tema 5.

<<<<<< MENSAJE 9 >>>>>>

Simulador del tema 5 armado y verificado (28 OK). Ahora lo enlazo y te lo abro.

<<<<<< MENSAJE 10 >>>>>>

# Corrección del tema 4

### 1) ✅ Correcta: corre B, se decide en el paso 7 y A queda LISTO

Para la nota completa, sumá dos detalles:
- **B pasa de BLOQUEADO a LISTO en el paso 6**: el procedimiento de servicio hace el `up` sobre el semáforo del driver. En el paso 7 el planificador **elige** a B, que ya está LISTO.
- **A queda LISTO, no BLOQUEADO**: A no pidió ninguna E/S, solo lo **expulsaron** (planificación apropiativa, U2). Sus registros quedaron guardados en la tabla de procesos (pasos 1 y 5).

### 2) ✅ Correcta: condición de carrera

Así lo desarrollaría en el final. El driver usa **variables compartidas**: el búfer del paquete, un puntero y un contador. La segunda llamada entra a mitad de la primera y **pisa esos valores**, así que el paquete 1 queda corrupto o se pierde. Es una **condición de carrera** sobre una **sección crítica** (U2). La solución es que el driver sea **reentrante**: que no guarde el estado de cada llamada en variables globales, o que proteja esas variables con exclusión mutua.

---

# Tema 5 de 11: Las capas de arriba y el recorrido de un `read`

### La intuición

El software independiente del dispositivo es el **mostrador único** de una oficina: vos hacés el trámite siempre igual, y atrás lo derivan a la ventanilla que corresponde (el driver).

### 1) Las 5 funciones del software independiente del dispositivo (fig. 5-13) ★

| Función | Qué hace | Ejemplo o detalle |
|---|---|---|
| **Interfaz uniforme** | cada driver ofrece las mismas funciones mediante una **tabla de apuntadores a funciones** | el SO no sabe si el disco es SATA, IDE o SCSI |
| ↳ **Nombres** | `/dev/disk0` → nodo-i del archivo especial | **nº mayor = qué driver**, **nº menor = qué unidad** (🔗 U4) |
| ↳ **Protección** | los dispositivos son archivos con nombre | se les aplican los permisos `rwx` de siempre |
| **Búfer** | desacopla la velocidad del dispositivo de la del proceso | los cuatro esquemas, abajo |
| **Reporte de errores** | errores de **programación** → código de error; errores de **E/S** → primero el driver | sigue en la tabla de errores |
| **Dispositivos dedicados** | `open` falla si el dispositivo está ocupado, **o** el proceso se bloquea en una cola | un grabador de CD |
| **Tamaño de bloque uniforme** | varios sectores forman un bloque lógico | arriba todos ven el mismo tamaño |

### 2) Los cuatro esquemas de búfer: leer de un módem (fig. 5-15) ★

```
 (a) sin búfer        (b) búfer en usuario   (c) kernel + copia     (d) doble búfer
 usuario [c]          usuario [■■■■□□]       usuario [      ]       usuario [      ]
    ↑ 1 car.             ↑                       ↑ copia                ↑ copia
 kernel               kernel                 kernel  [■■■■■■]       kernel [■■■■■■][■■□□]
    ↑                    ↑                       ↑                      ↑
 módem                módem                  módem                  módem
```

| | Problema |
|---|---|
| (a) | se despierta al proceso **por cada carácter** |
| (b) | ¿y si la página del búfer **está en disco**? Fijarla en memoria quita páginas disponibles |
| (c) | mientras se trae esa página, el búfer del kernel está lleno y **se pierden caracteres** |
| (d) | ✅ uno se copia mientras el otro recibe. También existe el **búfer circular**, con dos apuntadores |

Ejemplo: 1000 caracteres con búferes de 100. Con (a), **1000 activaciones** del proceso; con (b), (c) o (d), **10**.

**Búfer en la salida:** en un `write`, el kernel **copia al búfer propio y desbloquea enseguida** al proceso, que puede reutilizar su búfer.

⚠️ **El costo son las copias.** En la red (fig. 5-16) hay **5 copias**: usuario → kernel → controlador → red → kernel del receptor → usuario del receptor. El controlador tiene su propio búfer porque, una vez empezada la transmisión, **tiene que mantener la velocidad**: si el DMA le roba el bus y falta una palabra, el paquete se arruina.

### 3) Errores: de programación vs. de E/S

| De programación | De E/S real |
|---|---|
| leer de la impresora, una dirección de búfer inválida, el disco 3 cuando hay 2 | un sector dañado, una cámara apagada |
| → **código de error** al que llamó | → **el driver reintenta**; si no puede, sube: diálogo (reintentar, ignorar, terminar) o código de error |
| | si se dañó la **raíz** o la **lista de libres**, quizá el sistema termine |

### 4) Software en espacio de usuario

- **Bibliotecas:** `printf` y `scanf` **dan formato**, y después llaman a `write` o `read`. *Según la cátedra: la biblioteca hace el formato; el kernel, la transferencia.*
- **Spooling** (la forma de compartir un dispositivo dedicado):
  1. Hay un **demonio** y un **directorio de spool**.
  2. El proceso deja el archivo completo en el directorio.
  3. **Solo el demonio** puede abrir `/dev/lp`, así que nadie lo acapara.
  - También se usa en la red (USENET).
  - 🔗 U2: el directorio de spool es el ejemplo clásico de **condición de carrera**.

### 5) El recorrido de un `read` (fig. 5-17) ★★

```
 BAJA ↓                                              SUBE ↑
 1 usuario:     read → TRAP                           7 usuario: read devuelve, sigue
 2 independ.:   ¿está en la caché de búfer?           6 manejador: lee el estado, up() → despierta
 3 driver:      no → registros del controlador        5 hardware: interrupción
 4 el proceso se BLOQUEA ──────── el disco trabaja ────────┘
```

### 🎛 Simulador: [recorrido_read.html](unidades/u05-entrada-salida/visuales/recorrido_read.html) (ya te lo abrí)

- Tiene **5 escenarios**:
  - el bloque **está** en la caché (no baja al driver);
  - el bloque **no está**;
  - **polvo** (el driver reintenta y el usuario ni se entera);
  - **sector dañado** (3 intentos y el error sube);
  - **error de programación** (leer de la impresora).
- Ves la capa activa con la flecha ↓ o ↑, la línea de código, el estado del proceso, la caché, los registros y el semáforo.
- El driver traduce el bloque a cilindro, cabeza y sector: el bloque 1234 es c9 h2 s18.
- La pestaña 2 compara los **4 esquemas de búfer** con deslizadores y muestra + y − debajo de cada uno.

📖 *Tanenbaum 5.3.3–5.3.4, págs. 353–360 · Resumen de la cátedra, U5.*

---

### Preguntas rápidas

**1.** Dos procesos hacen `read` del **mismo bloque** de un archivo, uno después del otro. Recorré las capas para cada uno: ¿llegan los dos al driver? ¿Cuántas interrupciones hay en total y cuántas veces se bloquea cada proceso?

**2.** Un sistema sin spooling deja que cualquier proceso haga `open("/dev/lp0")`. ¿Qué problema concreto aparece? ¿Qué tres elementos introduce el spooling para resolverlo, y por qué la protección del archivo especial es clave?

<<<<<< MENSAJE 11 >>>>>>

# Corrección del tema 5

### 1) ✅ Correcta: P1 baja hasta el disco y P2 se corta en la caché

En total: **1 interrupción**, P1 se bloquea **1 vez** y P2 **ninguna**.

⚠️ Un detalle de capas: pusiste que **el manejador** guarda el bloque en la caché y se lo entrega al usuario. **No**: el manejador solo hace `up` y despierta al driver. Después, **el driver** revisa errores y pasa el bloque hacia arriba, y **el software independiente** lo guarda en la caché de búfer y lo copia a `buf`. Lo podés ver en el simulador: los pasos van **man → drv → ind → usr**.

### 2) ✅ Correcta y completa

La parte central es el **acaparamiento**: un proceso abre `/dev/lp0` y no lo usa durante horas. Los tres elementos (demonio, directorio de spool y permisos solo para el demonio) y el porqué de la protección están perfectos.

Lo de la **salida intercalada** está bien como idea, aunque si la impresora se maneja como **dispositivo dedicado**, el segundo `open` falla y no se mezcla nada. El libro plantea el problema como acaparamiento.

💬 **Un comentario de tutor, como en la U4:** estas respuestas tienen formato de IA (negritas, viñetas y títulos perfectos). Si las armaste con ayuda, no pasa nada, pero en el final **escribís a mano y sin ayuda**. Te conviene contestar las rápidas con tus palabras, aunque te salgan más cortas: así me muestran qué te quedó a vos, y así detectamos errores como el del manejador.

---

# Tema 6 de 11: Hardware de disco, RAID, CD y DVD

### 1) Disco magnético (págs. 361–363)

```
        eje
         │        ← todos los brazos se mueven JUNTOS
   ══════╪══════  plato 1  ─ cabeza 0 (arriba), cabeza 1 (abajo)
   ══════╪══════  plato 2  ─ cabeza 2, cabeza 3
         │
   pista  = un círculo en una superficie
   cilindro = las pistas a la misma distancia del eje en todas las superficies
   sector  = la unidad mínima de lectura/escritura (512 B)
```

- **IDE/SATA:** traen un **microcontrolador dentro de la unidad**: guarda pistas en caché y reasigna bloques defectuosos.
- **Búsquedas traslapadas:** el controlador busca en varios discos a la vez, pero hay **una sola transferencia por vez** entre el controlador y la memoria.
- **Zonas:** las pistas de afuera tienen **más sectores**. Para ocultarlo, el disco le muestra al SO una **geometría virtual** (x cilindros, y cabezas, z sectores) y el controlador traduce.
- **Límite de la PC:** 65.535 cilindros × 16 cabezas × 63 sectores × 512 B = **31,5 GB**. Para superarlo se usa **LBA**: los sectores se numeran 0, 1, 2… sin geometría.

⚠️ En los últimos 20 años la capacidad mejoró **50.000 veces**, pero la búsqueda solo **7 veces**. Las partes mecánicas son lentas, y por eso existen los temas 7 y 8.

### 2) RAID (págs. 363–367) ★★★

**Idea:** una caja de discos más un controlador RAID. **El SO lo ve como un solo disco grande (SLED)**, sin cambiar el software.

```
 RAID 0           RAID 4                      RAID 5 (paridad rotando)
 D1 D2 D3 D4      D1 D2 D3 D4 Par             D1   D2   D3    D4    D5
 0  1  2  3       0  1  2  3  P0-3            0    1    2     3     P0-3
 4  5  6  7       4  5  6  7  P4-7            4    5    6     P4-7  7
 8  9  10 11      8  9  10 11 P8-11           8    9    P8-11 10    11
```

| Nivel | Reparte | Redundancia | Tolera | + | − |
|---|---|---|---|---|---|
| **0** | bandas | **ninguna** | **0** | rápido con peticiones grandes | **no es un RAID verdadero**; falla cada T ÷ N |
| **1** | bandas | **espejo** | 1 por par | lectura ×2, recuperar = copiar | el doble de discos |
| **2** | **bits** | Hamming (4 + 3) | 1 | transferencia inmensa | discos **sincronizados**, muchos discos |
| **3** | **bits** | 1 disco de paridad | 1 | más simple que el 2 | sincronizados; pocas peticiones por segundo |
| **4** | bandas | 1 disco de paridad (**XOR**) | 1 | no hay que sincronizar | escritura chica = **2 L + 2 E**; **cuello de botella** |
| **5** | bandas | paridad **distribuida** | 1 | sin cuello de botella | reconstruir es complejo |

**Ejemplo resuelto (XOR):** D1 = 1011, D2 = 0110, D3 = 1100, D4 = 0001.
- **Paridad:** 1011 ⊕ 0110 = 1101; ⊕ 1100 = 0001; ⊕ 0001 = **P = 0000**.
- **Falla D3:** D3 = 1011 ⊕ 0110 ⊕ 0001 ⊕ 0000 = **1100** ✓.
- **D2 pasa a 0111:** P nueva = P vieja ⊕ D2 viejo ⊕ D2 nuevo = 0000 ⊕ 0110 ⊕ 0111 = **0001**. Cuesta 2 lecturas y 2 escrituras.

**Confiabilidad de RAID 0:** 4 discos de 20.000 h fallan cada 20.000 ÷ 4 = **5000 h**. El SLED es 4 veces más confiable.

⚠️ «Nivel» **no es jerarquía**. Y un bit de paridad **corrige** un disco caído porque **se sabe cuál falló**.

### 3) CD, CD-R, CD-RW y DVD (págs. 367–376), lo justo

| | Cómo graba | Dato clave |
|---|---|---|
| **CD-ROM** | **hoyos y áreas lisas** en una **sola espiral**; 1 = transición | **velocidad lineal constante** (530 → 200 RPM); sector de 2048 B de datos + ECC; **eficiencia del 28 %**; 1x = 75 sectores/s = 150 KB/s |
| **CD-R** | el láser oscurece un **colorante** (oro en lugar de aluminio) | escritura incremental: **una VTOC por pista**, multisesión |
| **CD-RW** | aleación **cristalina ↔ amorfa**, con 3 potencias de láser | no reemplazó al CD-R: es más caro, y el CD-R no se borra por accidente |
| **DVD** | hoyos más chicos, espiral más apretada, **láser rojo** | **4,7 / 8,5 / 9,4 / 17 GB** (lados × capas) |

**Ejemplo resuelto (capacidad de un CD):** 74 min × 60 × 75 sectores × 2048 B = 681.984.000 B = **650 MB** (con MB = 2²⁰).

🔗 **U4:** ISO 9660 con archivos contiguos. **U1:** paridad y Hamming.

### 🎛 Gráfico: [raid.html](unidades/u05-entrada-salida/visuales/raid.html) (ya te lo abrí)

Tiene tres pestañas:
1. **Los 6 niveles.** Ves la distribución de la fig. 5-20, y si **hacés clic en un disco, falla**: te dice si queda degradado o si los datos se perdieron. Muestra la sobrecarga y el costo de escribir un sector, y abajo están los 6 paneles con + y −.
2. **Paridad XOR** paso a paso, con el ejemplo cargado: podés elegir qué disco falla y cambiar los bits.
3. **Calculadora de T ÷ N** para RAID 0.

📖 *Tanenbaum 5.4.1, págs. 361–376.*

---

### Preguntas rápidas (con tus palabras, cortitas 😉)

**1.** RAID 5 con 4 discos de datos y una banda de 4 bits por disco: D1 = 1001, D2 = 0011, D3 = 1110, D4 = 0101. Calculá la paridad. Si falla D2, reconstruilo. Si después de reparar D4 pasa a 1100, ¿cuál es la nueva paridad y cuántos accesos hacen falta?

**2.** Un servidor de base de datos hace **muchísimas escrituras chicas**. El administrador duda entre **RAID 4** y **RAID 5**. ¿Cuál le recomendás y por qué? ¿Y por qué no RAID 0, si es el más rápido?

<<<<<< MENSAJE 12 >>>>>>

# Corrección del tema 6

### 1) ✅ Las tres cuentas dan bien. Ojo con cómo las nombrás y te faltó una parte

```
 Paridad:   1001 ⊕ 0011 = 1010 ⊕ 1110 = 0100 ⊕ 0101 = 0001   ✓ P = 0001
 Falla D2:  D2 = 1001 ⊕ 1110 ⊕ 0101 ⊕ 0001 = 0011            ✓
 D4 → 1100: P nueva = 0001 ⊕ 0101 ⊕ 1100 = 1000              ✓
```

⚠️ Pusiste «si falla D2, **la paridad** queda en 0011». No: la paridad **sigue siendo 0001**. Lo que da 0011 es **D2 reconstruido**, que coincide con el original. En un final, esa frase te la marcan.

⚠️ **Te faltó cuántos accesos hacen falta:** **2 lecturas** (D4 viejo y P vieja) + **2 escrituras** (D4 nuevo y P nueva) = **4 accesos**.

### 2) ✅ RAID 5 está bien. ⚠️ El argumento contra RAID 0 está mal

- **RAID 5:** ✅ la paridad distribuida evita el cuello de botella del disco de paridad.
- **RAID 0:** que un disco falle **no tiene nada que ver con el tamaño de las escrituras**. La probabilidad la dan los discos: el arreglo falla cada **T ÷ N**. Los argumentos correctos son dos:
  1. **No tiene redundancia.** Si cae un disco, la base de datos pierde todo, y en una base de datos eso es inaceptable.
  2. **Con peticiones chicas, RAID 0 ni siquiera aprovecha el paralelismo.** El libro dice que rinde peor cuando se pide de a un sector. Así que su ventaja de velocidad se pierde en este caso.

🧠 **Extra para lucirte:** aun en RAID 5, cada escritura chica cuesta **2 L + 2 E**. RAID 1 escribe solo **2 veces** y sin leer, a cambio de tener el doble de discos.

---

# Tema 7 de 11: Formato del disco y tiempo de acceso ★★★

### 1) Los tres pasos para preparar un disco (págs. 375–379)

```
 FORMATO DE BAJO NIVEL         →  PARTICIONADO            →  FORMATO DE ALTO NIVEL (por partición)
 pistas y sectores:               sector 0 = MBR:             bloque de arranque, libres
 [preámbulo|datos 512|ECC 16]     código + tabla de 4         (lista o mapa de bits), raíz,
 + sectores de repuesto           particiones, 1 activa       FS vacío
```

**El sector:**
- el **preámbulo** marca el inicio y trae el nº de cilindro y de sector;
- los **datos** suelen ser 512 B;
- el **ECC**, unos 16 B.

⚠️ El formato se come **cerca del 20 %** de la capacidad.

**Desajuste de cilindros (cylinder skew):** el sector 0 de cada pista se **corre** respecto del de la anterior. Así, al terminar una pista y saltar a la siguiente, el sector 0 **todavía no pasó**.

> **Ejemplo resuelto:** 10.000 RPM → 6 ms por vuelta; 300 sectores → un sector cada **20 µs**. Si la búsqueda de pista a pista tarda 800 µs → 800 / 20 = **40 sectores** de desajuste.

**Velocidad máxima:** se lee **una pista por vuelta**. 300 × 512 = 153.600 B en 6 ms = **24,4 MB/s**, aunque la interfaz dé 160 MB/s.

**Entrelazado (interleaving):** si el controlador tiene búfer para **un solo sector**, mientras lo copia **se le pasa el siguiente** y tiene que esperar casi una vuelta. La solución es numerar con huecos:

```
 sin entrelazar:   0 1 2 3 4 5 6 7
 simple:           0 4 1 5 2 6 3 7     ← un sector de hueco para copiar
 doble:            0 3 6 1 4 7 2 5
```

Si el controlador guarda **una pista entera**, no hace falta entrelazar.

**Arranque:** BIOS → MBR → partición **activa** → su sector de arranque → cargador → kernel. 🔗 U1 y U4.

**Los gigas:** «200 GB» = 200 × 10⁹ B. Con formato quedan 170 × 10⁹ B. El SO divide por **2³⁰** y muestra **158 GB**.

### 2) Tiempo de acceso ★★★ (el ejercicio de la práctica)

```
 TmLW = BÚSQUEDA  +  RETARDO ROTACIONAL  +  TRANSFERENCIA  +  SOBRECARGA DEL CONTROLADOR
        (mover el     (MEDIA vuelta =        (tamaño /
         brazo)        30.000 / RPM ms)       velocidad)
```

**Ejemplo resuelto (práctica de la cátedra):** 512 B, 7200 RPM, búsqueda 6,8 ms, 19 MB/s, controlador 2 ms.
1. Una vuelta: 60.000 / 7200 = **8,33 ms** → media vuelta = **4,167 ms**.
2. Transferencia: 512 / 19.000.000 = **0,027 ms**.
3. TmLW = 6,8 + 4,167 + 0,027 + 2 = **12,99 ms**.

⚠️ **Las trampas del ejercicio:**
- El retardo rotacional es **media vuelta**, no una vuelta entera.
- La transferencia de un sector es **despreciable**: el 0,2 % del total. **Domina la búsqueda.** Por eso conviene leer bloques grandes (🔗 U4, tamaño de bloque) y **planificar el brazo** (que es el tema 8).

### 🎛 Calculadora: [tiempo_acceso.html](unidades/u05-entrada-salida/visuales/tiempo_acceso.html) (ya te la abrí)

Tiene cuatro pestañas:
1. **TmLW** con deslizadores y una barra apilada que muestra qué domina. Trae botones para el **ejemplo de la práctica** (12,99) y para una variante (8,08).
2. **Desajuste de cilindros** y velocidad máxima de una pista, con el ejemplo del libro (40 sectores, 24,4 MB/s).
3. **Entrelazado**, con las tres pistas dibujadas y cuántas vueltas tarda cada una según lo que demora la copia.
4. **¿Cuántos GB?**: de 200 a 158.

📖 *Tanenbaum 5.4.2–5.4.3, págs. 375–379 · Práctica de la cátedra, ej. 3.*

---

### Preguntas rápidas

**1.** Un disco de **15.000 RPM** tiene búsqueda media de **4 ms**, transfiere a **100 MB/s**, el bloque es de **8 KB** (8192 B) y el controlador agrega **0,5 ms**. Calculá el TmLW paso a paso. ¿Qué porcentaje es la transferencia?

**2.** Un disco de **7200 RPM** tiene **400 sectores por pista**, y la búsqueda de pista a pista tarda **1 ms**. ¿Cuánto desajuste de cilindros necesita? ¿Qué pasa si se formatea **sin** desajuste y se lee un archivo que ocupa dos pistas seguidas?

<<<<<< MENSAJE 13 >>>>>>

# Corrección del tema 7

### 1) ✅ Los resultados están bien: 6,58 ms y 1,2 %

En el final te piden **«paso a paso»**, y si ponés solo el resultado perdés puntos. Así lo tendrías que escribir:
```
 1 vuelta = 60.000 / 15.000 = 4 ms   →   media vuelta = 2 ms
 Transferencia = 8192 / 100.000.000 = 0,082 ms
 TmLW = 4 + 2 + 0,082 + 0,5 = 6,582 ms
 % transferencia = 0,082 / 6,582 = 1,2 %
```

### 2) ✅ Los 48 sectores están bien. Afiná el «una vuelta completa»

- 1 vuelta = 60.000 / 7200 = 8,33 ms.
- Un sector pasa cada 8333 µs / 400 = 20,83 µs.
- Durante la búsqueda pasan 1000 / 20,83 = **48 sectores**. ✓

Sin desajuste, la espera es **casi** una vuelta, no una completa: cuando la cabeza llega, el sector 0 pasó hace 48 sectores, así que espera las 352 posiciones que faltan, unos 7,3 ms. Ese costo se paga **en cada cambio de pista**. ⚠️ Fijate también que escribiste «si no se formatea sin desajuste», que es una doble negación: querías decir «si se formatea sin desajuste».

---

# Tema 8 de 11: Planificación del brazo, errores y almacenamiento estable ★★★

**El ejercicio práctico más típico de la unidad.**

### 1) Los algoritmos (págs. 379–382)

**La intuición:** el brazo es un **ascensor** y las peticiones son pisos. El driver guarda una **tabla por cilindro** con las peticiones pendientes y elige en qué orden atenderlas.

**Ejemplo del libro:** 40 cilindros, el brazo en **11** subiendo, y llegan peticiones para **1, 36, 16, 34, 9, 12**.

```
 cil:  0   1        9  11 12  16                 34 36   39
 FCFS      ◄────────────┤  11→1→36→16→34→9→12          = 111
 SSF       12, 9, 16, 1, 34, 36    (siempre el más cercano) =  61
 Elevador  12, 16, 34, 36 ║ gira ║ 9, 1                   =  60
```

| Algoritmo | Regla | Orden | Movimientos | **Total** |
|---|---|---|---|---|
| **FCFS** | orden de llegada | 1, 36, 16, 34, 9, 12 | 10+35+20+18+25+3 | **111** |
| **SSF/SSTF** | el **más cercano** | 12, 9, 16, 1, 34, 36 | 1+3+7+15+33+2 | **61** |
| **Elevador** | sigue en un sentido mientras haya peticiones, después **invierte el bit** | 12, 16, 34, 36, 9, 1 | 1+4+18+2+27+8 | **60** |
| SCAN* | como el elevador pero **llega al extremo** (39) | 12, 16, 34, 36, (39), 9, 1 | 1+4+18+2+3+30+8 | 66 |
| C-LOOK* | siempre hacia arriba: al final **salta** a la más baja | 12, 16, 34, 36, 1, 9 | 1+4+18+2+**35**+8 | 68 (33 sin el salto) |

\* No están en el libro: son la terminología habitual. El «elevador» del libro es en realidad **LOOK**.

⚠️ **Lo que más se pregunta:**
- **SSF = el SJF del disco** (🔗 U2): minimiza el recorrido, pero con el disco cargado el brazo se queda en el medio y los extremos sufren **inanición**. Tiempo mínimo y equidad **están en conflicto**.
- **Elevador:** usa **un solo bit** (ARRIBA/ABAJO), su movimiento está acotado a **2 × cilindros** y **no tiene inanición**. Con estos datos le gana a SSF por poco, pero **en general es peor**.
- **C-SCAN/C-LOOK** (Teory): dan **tiempos de respuesta más parejos**.
- Todo esto supone que **la geometría virtual es igual a la real**. Si no, lo planifica **el controlador** por dentro.
- **Otras ideas:** el **cambio de cabeza** dentro de un cilindro es casi gratis. El controlador **guarda pistas enteras en su caché**, y esa caché es **independiente** de la del SO.

🧠 **Cómo resolver el ejercicio en el final:** escribí el orden, después la resta de cada tramo y al final la suma. Y **aclará** si contás el salto de C-SCAN/C-LOOK.

### 2) Errores de disco (págs. 382–385)

**Sector defectuoso** (fig. 5-30, el sector 7 está malo):
```
 (a) defecto:        0 1 2 3 4 5 6 ✖ 8 9 …  29  R R
 (b) sustitución:    0 1 2 3 4 5 6 ✖ 8 9 …  29  7 R    ← un repuesto pasa a ser el 7
 (c) desplazamiento: 0 1 2 3 4 5 6 ✖ 7 8 …  28  29 R   ← todo se corre uno
```
- **(c)** rinde mejor, porque la pista se lee en una vuelta, pero hay que reescribir 23 preámbulos.
- **Durante el uso** se aplica **(b)**: los otros sectores ya tienen datos.

**Errores de búsqueda:**
- El controlador compara el cilindro del preámbulo con el que esperaba.
- Si no coinciden, el driver manda **recalibrate**: el brazo va lo más afuera posible y el cilindro interno vuelve a 0.
- Los **discos AV** nunca recalibran, porque meterían huecos en el video.

### 3) Almacenamiento estable (págs. 385–388) ★

**Objetivo:** que una escritura **se haga entera o no se haga**, sin dejar mezclas. Usa **dos discos** y tiene tres operaciones:
1. **Escritura estable:** escribir y releer la unidad 1 (con reintentos y repuestos). **Recién después**, la unidad 2.
2. **Lectura estable:** leer la 1; si el ECC falla n veces, leer la 2.
3. **Recuperación:** comparar los pares.
   - Si son **iguales**, no se hace nada.
   - Si **uno tiene ECC malo**, se pisa con el bueno.
   - Si son **distintos y los dos buenos**, se copia la **1 sobre la 2**.

**Qué pasa si se cae la CPU** (fig. 5-31):

| Momento de la caída | Disco 1 | Disco 2 | Recuperación | Queda |
|---|---|---|---|---|
| (a) antes de todo | viejo | viejo | nada | **viejo** |
| (b) escribiendo la 1 | ✖ ECC | viejo | 2 → 1 | **viejo** |
| (c) entre la 1 y la 2 | nuevo | viejo | 1 → 2 | **nuevo** ← punto sin retorno |
| (d) escribiendo la 2 | nuevo | ✖ ECC | 1 → 2 | **nuevo** |
| (e) después de las dos | nuevo | nuevo | nada | **nuevo** |

**Mejora:** anotar en **RAM no volátil (CMOS)** qué bloque se estaba escribiendo, para revisar solo ese.

🔗 **U4:** la bitácora y las operaciones idempotentes. **RAID 1:** también son dos copias, pero RAID **no** protege contra una escritura cortada a la mitad.

### 🎛 Simulador: [brazo_disco.html](unidades/u05-entrada-salida/visuales/brazo_disco.html) (ya te lo abrí)

- **Pestaña 1:** cargás peticiones, el brazo, los cilindros y la dirección, y elegís entre **6 algoritmos**. Paso a paso ves el **gráfico del recorrido** (como las figs. 5-28/29), el bit de dirección, las pendientes y el porqué de cada paso.
  - La casilla del salto te deja **contar o no** el salto de C-SCAN/C-LOOK.
  - La tabla de abajo compara los 6 con tus datos.
- **Pestaña 2:** el **almacenamiento estable**. Elegís en qué momento se cae la CPU y ves la recuperación.

📖 *Tanenbaum 5.4.3–5.4.5, págs. 379–388 · Resumen de la cátedra, U5.*

---

### Preguntas rápidas

**1.** Un disco tiene **200 cilindros** (0–199) y el brazo en **53**, subiendo. Las peticiones son **98, 183, 37, 122, 14, 124, 65, 67**. Calculá el recorrido total con **FCFS**, **SSF** y el **elevador**. (Hacelo a mano y después verificalo con el simulador.)

**2.** Durante una escritura estable se corta la luz justo después de que el disco 1 terminó y se verificó, pero antes de empezar el disco 2. Al volver, ¿qué valor queda y por qué? ¿Por qué el algoritmo exige terminar el disco 1 **antes** de tocar el disco 2?

<<<<<< MENSAJE 14 >>>>>>

Ya corregí tus respuestas: el ejercicio da FCFS 640, SSF 236 y elevador 299. Ahora estoy armando el simulador de relojes para el tema 9.

<<<<<< MENSAJE 15 >>>>>>

# Corrección del tema 8

### 1) ⚠️ SSF y elevador están bien, FCFS no

| | Tu respuesta | Correcto | Orden y tramos |
|---|---|---|---|
| **FCFS** | 714 ❌ | **640** | 53→98→183→37→122→14→124→65→67 = 45+85+146+85+108+110+59+2 |
| **SSF** | 236 ✅ | 236 | 53→65→67→37→14→98→122→124→183 = 12+2+30+23+84+24+2+59 |
| **Elevador** | 299 ✅ | 299 | 53→65→67→98→122→124→183 ‖ 37→14 = 130 + 146 + 23 |

Lo verifiqué con el motor del simulador. En FCFS seguramente se te fue una resta. Por eso, de nuevo: **escribí cada tramo**. Si ponés solo el total y está mal, te ponen 0. Si los tramos están y hay un error de suma, te dan puntaje parcial.

🧠 Fijate en lo que muestra el ejemplo: con el brazo en 53, **SSF (236) le gana al elevador (299)**. En el ejemplo del libro pasaba al revés (61 contra 60). No hay un ganador fijo: depende de los datos.

### 2) Parcial: el valor está bien, pero falta el porqué

✅ Queda el valor **nuevo**. Es el caso **(c)**: la recuperación ve que los dos bloques están bien y son distintos, y copia el **1 sobre el 2**.

❌ Te faltó contestar **por qué el disco 1 tiene que terminar antes de tocar el 2**. Si escribiera los dos a la vez y se cortara la luz, **los dos** podrían quedar a medio escribir: perderías el viejo y el nuevo. Escribiendo en orden, **siempre queda al menos una copia buena**: la vieja si la caída fue durante el 1, la nueva si fue después. Esa es la frase del examen.

---

# Tema 9 de 11: Relojes ★★

### 1) El hardware (págs. 388–390)

**Intuición:** un metrónomo. El hardware solo hace «tic» cada cierto tiempo, y todo lo demás es software.

```
 cristal ──pulsos──► [contador] ──llega a 0──► INTERRUPCIÓN
 (500 MHz)              ▲
                        └── se carga desde el [registro contenedor]
```

- **Modo de un solo disparo:** cuenta hasta 0, interrumpe y se detiene.
- **Modo de onda cuadrada:** al llegar a 0 se recarga solo desde el registro contenedor, así que genera **pulsos de reloj** periódicos.
- La frecuencia de interrupción **la elige el software**: es la ventaja del reloj programable.
- **Reloj de respaldo con pila** (🔗 U1, el CMOS): se lee al arrancar. A partir de ahí la hora se cuenta en pulsos desde una referencia: **1/1/1970 UTC** en UNIX y **1/1/1980** en Windows.

**Ejemplo:**
- Con un cristal de 500 MHz llega un pulso cada **2 ns**.
- Con un registro de 32 bits, el intervalo máximo es 2³² × 2 ns ≈ **8,6 s**.

### 2) El software: las 6 tareas del driver (págs. 390–392)

1. Mantener la **hora del día**.
2. Controlar el **quantum**: en cada pulso hace −1, y al llegar a 0 llama al planificador. 🔗 U2: el proceso pasa a **LISTO**.
3. **Contabilizar la CPU**: cada pulso se le carga al proceso que estaba ejecutando.
4. Atender la llamada **alarm** de los procesos.
5. Manejar los **temporizadores guardianes** (watchdogs) del kernel.
6. Hacer **perfilamiento**: un histograma del PC.

**Desbordamiento (fig. 5-33):** a 60 Hz, un contador de 32 bits dura 2³² / 60 / 86.400 ≈ **828 días ≈ 2,3 años**. Hay tres soluciones:
```
 (a) [ 64 bits: pulsos desde 1970 ]                     ← caro de actualizar
 (b) [ 32 bits: segundos ] + [ pulsos del segundo actual ]  ← 136 años
 (c) [ 32 bits: pulsos desde el arranque ] + hora de arranque en segundos
```

**Muchas alarmas con un solo reloj (fig. 5-34)** ★: la lista guarda valores **relativos al nodo anterior**.
```
 hora = 4200    siguiente señal = 3
 encabezado → [3] → [4] → [6] → [2] → [1]
 dispara en:  4203  4207  4213  4215  4216
```
- En cada pulso solo se decrementa **la cabeza**.
- **Para insertar 4210:** recorrés acumulando (4203, 4207, 4213), así que va entre 4207 y 4213.
  - Su valor relativo es 4210 − 4207 = **3**.
  - El nodo siguiente pasa de 6 a **3**.
  - La lista queda **3, 4, 3, 3, 2, 1**.

**Guardián (watchdog):** usa el mismo mecanismo que la alarma, pero es para el **kernel**. Al vencer, en vez de mandar una señal, **llama a un procedimiento**. Ejemplo: el driver del disquete espera a que el motor llegue a velocidad.

### 3) Temporizadores de software (págs. 393–394)

| | Latencia | Sobrecarga |
|---|---|---|
| **Interrupción** | casi 0 | alta (pipeline, TLB, caché) |
| **Sondeo** | **medio intervalo** en promedio | ninguna |
| **Temporizador de software** | pocos µs | casi ninguna |

**Ejemplo con Gigabit Ethernet:** llega un paquete cada 12 µs y cada interrupción cuesta 4,45 µs. Eso es 4,45 / 12 ≈ **37 % de la CPU** solo en interrupciones.

**La idea del temporizador de software:** justo **antes de volver a modo usuario**, el kernel mira el reloj. Si el temporizador venció, hace la tarea ahí mismo, sin otra interrupción.
- Avanza con cada entrada al kernel: **llamadas al sistema, fallos de TLB, fallos de página, interrupciones de E/S y CPU inactiva**. Midiendo, eso pasa cada 2–18 µs.
- Se deja como respaldo un **temporizador de hardware lento (1 ms)**.

### 🎛 Nuevo simulador: [relojes.html](unidades/u05-entrada-salida/visuales/relojes.html) (ya te lo abrí)

Lo verifiqué con un script (25 OK) y lo agregué a los índices.
- **Pestaña 1:** «Siguiente pulso» muestra las 4 cosas que hace el driver en cada interrupción: tiempo real, quantum, CPU y alarma. También podés **insertar alarmas** y ver qué nodo se corrige.
- **Pestaña 2:** calculadoras del reloj programable y del desbordamiento.
- **Pestaña 3:** compara interrupción, sondeo y temporizador de software.

📖 *Tanenbaum 5.5, págs. 388–394.*

---

### Preguntas rápidas

**1.** La hora es **5000** y la lista de alarmas es **2, 5, 3, 4**. Un proceso pide una alarma para **5009**. ¿Cómo queda la lista? Escribí los pasos y los instantes absolutos de cada alarma.

**2.** Un reloj de **100 Hz** tiene un contador de pulsos de **32 bits**. ¿En cuántos días se desborda? ¿Cuál de las tres soluciones de la fig. 5-33 aplicarías y por qué?

<<<<<< MENSAJE 16 >>>>>>

# Corrección del tema 9

### 1) ✅ Bien, aunque no escribiste la lista final

Los instantes y las restas están bien. Faltó escribir **cómo queda la lista**, que es lo que preguntaba:

```
 antes:  2 → 5 → 3 → 4          (5002, 5007, 5010, 5014)
 1) acumulo: 5002, 5007, 5010 → la nueva va entre 5007 y 5010
 2) relativo = 5009 − 5007 = 2
 3) el siguiente pasa de 3 a 3 − 2 = 1
 después: 2 → 5 → 2 → 1 → 4     (5002, 5007, 5009, 5010, 5014)
```

⚠️ En el examen, el resultado es **la lista de valores relativos**: 2, 5, 2, 1, 4. Si solo ponés los instantes absolutos, no se ve que entendiste el truco.

### 2) ✅ Correcto

La cuenta es 2³² / 100 = 42.949.673 s, y 42.949.673 s / 86.400 = **497,1 días**. La opción **(b)** está bien elegida y bien justificada: con segundos en 32 bits aguanta unos 136 años, y en cada pulso solo se actualiza el contador chico. La **(c)** también sirve: pulsos desde el arranque más la hora de arranque. Si la mencionás como alternativa, suma.

---

# Tema 10 de 11: Interfaces de usuario (versión comprimida) ★

⚠️ **Antes de empezar:** el resumen de la cátedra **no cubre** este tema. El programa lo nombra como «interfaces gráficas, terminales», así que todo sale del libro (5.6–5.7). Te doy solo lo que es preguntable.

### 1) Teclado (págs. 394–399)

- **El teclado manda un código de exploración (scan code), no ASCII.** Hay una interrupción al **oprimir** una tecla y otra al **soltarla**. El octavo bit dice cuál de las dos fue.
- El driver lleva el **estado de las teclas** (por ejemplo, si MAYÚS está apretada) y con eso decide si es «a», «A» o CTRL-A.

**Los dos modos del driver:**
```
 Usuario teclea:  d s t e ← ← ← a t e ⏎

 CRUDO (no canónico)  → el programa recibe los 11 códigos tal cual   (emacs, vi)
 COCIDO (canónico)    → el driver edita la línea y entrega "date⏎"   (shell)
```

**Más tareas del driver:**
- **Búfer:** permite escribir por adelantado (type-ahead) mientras el programa todavía no lee.
- **Eco:** muestra en pantalla lo que se escribe.
- **Equivalencia de dispositivos:** la tecla Intro se guarda como LF en UNIX y como CR+LF en Windows.

**Caracteres especiales del modo canónico (POSIX):**

| Tecla | Nombre | Qué hace |
|---|---|---|
| CTRL-H | ERASE | borra un carácter |
| CTRL-U | KILL | borra la línea |
| CTRL-V | LNEXT | toma el siguiente carácter literal |
| CTRL-S / CTRL-Q | STOP / START | frena / reanuda la salida |
| DEL o CTRL-C | INTR | manda **SIGINT** 🔗 U2 |
| CTRL-\ | QUIT | manda **SIGQUIT** (volcado de núcleo) |
| CTRL-D | EOF | una lectura de **0 bytes** = fin de archivo |

### 2) Ratón y salida de texto (págs. 399–400)

- **El ratón** manda **(Δx, Δy, botones)** en unos 3 bytes. Son cambios, **no la posición absoluta**.
- **El doble clic** lo decide el software: dos clics cercanos en **espacio** y en **tiempo**.
- **La salida de texto** se controla con **secuencias de escape** ANSI (ESC [ … ). Las tablas **termcap** las traducen según la terminal real.

### 3) X Window (págs. 400–404) ★ la trampa clásica

```
  HOST REMOTO (cliente X)               TU COMPUTADORA (servidor X)
 ┌──────────────────────┐   protocolo X  ┌──────────────────┐
 │ aplicación  adm. vent│◄── TCP/red ───►│   servidor X     │──► pantalla
 │ Motif/GTK/Qt         │                │ (teclado, ratón) │◄── teclado/ratón
 │ Intrinsics (widgets) │                └──────────────────┘
 │ Xlib                 │
 └──────────────────────┘
```

⚠️ **Al revés de lo que uno espera:** el **servidor X está en TU máquina**, porque es el que maneja la pantalla y el teclado. El **cliente** es el programa, que puede estar lejos.

- **Todo X corre en espacio de usuario.** El administrador de ventanas es un proceso aparte, a propósito, y eso lo hace portátil.
- **Windows** es distinto: el sistema de ventanas y la GUI están mezclados en la **GDI, dentro del kernel**.
- **Los dos están orientados a eventos/mensajes.**
  - En X: `XNextEvent` dentro de un `switch`.
  - En Windows: `GetMessage` → `DispatchMessage` → `WndProc` (WM_CREATE, **WM_PAINT**, WM_DESTROY).
  - En cambio, UNIX clásico está orientado a procedimientos que hacen llamadas al sistema.

### 4) GUI y clientes delgados (págs. 404–417)

- **WIMP:** Windows, Icons, Menus, Pointing device.
- **Gráficos vectoriales** (GDI, .wmf, TrueType) **escalan**. Los **mapas de bits** (BitBlt, .bmp) **no** escalan.
- **Cuenta típica de RAM de video:** 1920 × 1200 × 3 B ≈ **6,5 MB** por imagen. Refrescada 75 veces por segundo da unos **489 MB/s**.
- **Clientes delgados (THINC):**
  - El cliente es solo una pantalla y **todo se calcula en el servidor**.
  - Usa 5 comandos: **Raw** (el único imprescindible), Copy, Sfill, Pfill y Bitmap.
  - 🔗 U1: es la vuelta del **tiempo compartido** con terminales.

> **Administración de energía (5.8):** no está en el programa ni en el resumen de la cátedra. Lo salteo, salvo que me digas que lo vieron en clase.

📖 *Tanenbaum 5.6–5.7, págs. 394–417.*

---

### Preguntas rápidas

**1.** En el shell (modo **canónico**) escribís `cst` ← ← `at` ⏎. ¿Qué bytes recibe el `read` del shell? ¿Y qué recibiría `vi`, que trabaja en modo **crudo**?

**2.** Desde tu notebook te conectás por red a un servidor de la facultad y abrís ahí un editor gráfico con X. ¿Dónde corre el **cliente X** y dónde el **servidor X**? ¿Por qué tiene sentido que sea así?

<<<<<< MENSAJE 17 >>>>>>

Corregido. Ahora armo el último tema (E/S en Linux y Windows) con su gráfico.

<<<<<< MENSAJE 18 >>>>>>

# Corrección del tema 10

### 1) ✅ Bien: 4 bytes y 8 bytes

- **Shell (modo canónico):** recibe `c a t \n`, es decir, **4 bytes**. El driver aplicó los dos ERASE y te entregó la línea ya corregida al apretar ⏎.
- **vi (modo crudo):** recibe `c s t ← ← a t ⏎`, es decir, **8 bytes**.

Afiná el porqué: no es solo que «se guarda en un búfer». Los dos modos usan búfer. La diferencia es que **en modo canónico el driver interpreta la edición** (ERASE, KILL) y entrega la línea **recién con el ⏎**. En modo crudo no interpreta nada: pasa cada tecla tal cual.

### 2) ✅ Correcto, pero «administra los recursos» queda vago

El servidor X corre en tu notebook y el cliente X es el editor, en la facultad. ✓

En el examen, la justificación tiene que ser concreta: el servidor X está en tu notebook porque su trabajo es **manejar la pantalla, el teclado y el ratón**, y esos dispositivos están **físicamente ahí**. El programa, que es el cliente, puede estar en cualquier lado y le habla por el **protocolo X sobre TCP**.

---

# Tema 11 de 11: E/S en Linux y en Windows ★★

### 1) Linux (págs. 771–779)

**Intuición:** en Linux **todo es un archivo**. Un ejemplo: `cp archivo /dev/lp` imprime, y `cp` ni se entera de que está imprimiendo.

**Archivos especiales en /dev:**
- **b = de bloques:** acceso por número de bloque (discos).
- **c = de caracteres:** un flujo de bytes (teclado, impresora, ratón).
- **Número mayor** = qué **driver** lo maneja. **Número menor** = qué **unidad** de ese driver.

```
$ ls -l /dev
brw-rw---- 1 root disk 8, 1 ... sda1      ← b, mayor 8 (driver sd), menor 1 (partición 1)
crw--w---- 1 root tty  4, 0 ... tty0      ← c, mayor 4, menor 0
                       ↑ donde iría el TAMAÑO van «mayor, menor»
```

**Cómo llega un read al driver:**
1. El sistema de archivos lee del nodo-i el tipo (b o c), el mayor y el menor. 🔗 U4
2. El **mayor** indexa una de **dos tablas hash**, la de caracteres o la de bloques.
3. La entrada tiene apuntadores a las funciones abrir, leer, escribir e ioctl.
4. El **menor** se le pasa al driver como parámetro.

**Las funciones de cada driver (fig. 10-21):**

| Dispositivo | Leer | Escribir |
|---|---|---|
| Null | null | null |
| Teclado | k_read | **error** |
| Impresora | **error** | lp_write |

Esos «error» son los errores de programación del tema 5.

**Otras piezas:**
- **Mitad superior y mitad inferior del driver:** la superior corre en el contexto de quien llama; la inferior, en el del kernel, y es la que habla con el hardware.
- **Dispositivos de bloques:** pasan por una **caché unificada**.
  - Las escrituras se bajan al disco con **pdflush**, y todo lo modificado se escribe cada **30 s**.
  - Debajo hay un **elevador con plazos**: lecturas 0,5 s y escrituras 5 s, para evitar la inanición. 🔗 tema 8
- **Dispositivos de caracteres:** la **disciplina de línea** es el modo cocido. Sin ella, el dispositivo queda en modo crudo. 🔗 tema 10
- **Red:** la interfaz es el **socket**, que se usa como un descriptor de archivo.
  - TCP = flujo de bytes confiable.
  - UDP = paquetes no confiables.
- **Módulos cargables:** permiten meter drivers **sin recompilar el kernel ni reiniciar**. Al cargarse:
  1. se reubica el código;
  2. se reservan los recursos que necesita (por ejemplo, las IRQ);
  3. se instalan los vectores de interrupción;
  4. se actualiza la tabla del número mayor;
  5. se inicializa el dispositivo.

**Shell, del apunte de la cátedra:**
- `<` y `>` redirigen la entrada y la salida; `>>` agrega al final en vez de reemplazar.
- `|` es una tubería: la salida de un comando entra al siguiente sin archivo temporal.
- `&` corre el comando en segundo plano.
- En `vmstat`, la columna **id** es el % de CPU inactiva y **wa** es el % esperando E/S. Se toma en los exámenes.

### 2) Windows (págs. 896–906)

⚠️ El resumen de la cátedra no lo cubre. El programa nombra «componentes de E/S de Windows, KMDF/UMDF».

**Intuición:** en Windows **todo es un driver**, incluso los sistemas de archivos y los antivirus. Y la E/S es **asíncrona**: el hilo lanza la operación y sigue trabajando.

**Las 4 partes del sistema de E/S:**
1. **Plug-and-play:** pregunta a los buses enumerables (USB, PCI) qué hay conectado y carga los drivers.
2. **Administrador de energía.**
3. **Administrador de E/S:** maneja los IRP.
4. **Drivers.**

**El IRP y la pila de drivers:**
```
 Hilo ─NtWriteFile─► Adm. de E/S arma el IRP ─IoCallDriver─►
   ┌─────────────────────┐
   │ driver de FILTRO     │  cifra / comprime / antivirus   ↓ baja
   │ driver de FUNCIÓN    │  el dispositivo en sí           ↓
   │ driver de BUS        │  PCI, USB (estándar)            ↓  → PENDIENTE
   └─────────────────────┘
   compleción: bus → función → filtro → hilo                 ↑ sube al revés
```

- Con el **código de operación** del IRP (READ, WRITE…), IoCallDriver indexa la **tabla de despacho** del driver.
- Cada driver tiene 3 opciones con el IRP:
  1. pasarlo al nivel siguiente;
  2. completarlo;
  3. dejarlo **pendiente**, y así la E/S queda asíncrona.
- **El hilo se entera del final** de una de 4 formas: un evento, una cola de compleción, un callback o sondeando una posición de memoria.

**Los modelos de drivers:**
- **WDM** es la base.
- **WDF** lo simplifica y tiene dos marcos:
  - **KMDF**, para drivers en modo kernel;
  - **UMDF**, para drivers en **modo usuario**: si el driver falla, no tira el kernel. 🔗 tema 4, MINIX 3.
- **El porqué:** la mayoría de las caídas de Windows vienen de drivers en modo kernel.

### 🎛 Nuevo gráfico: [es_linux_windows.html](unidades/u05-entrada-salida/visuales/es_linux_windows.html) (ya te lo abrí)

Lo verifiqué con un script (23 OK) y lo agregué a los índices.
- **Pestaña 1:** las dos arquitecturas **lado a lado**, con sus ventajas (+) y desventajas (−).
- **Pestaña 2:** paso a paso, un **read en Linux** y un **IRP en Windows** bajando y subiendo por la pila.
- **Pestaña 3:** pegás una línea de `ls -l /dev` y te dice el tipo, el mayor, el menor y el driver.

📖 *Tanenbaum 10.2–10.5 (págs. 731–734 y 771–779) y 11.7 (págs. 896–906) · Apunte de comandos de la cátedra.*

---

### Preguntas rápidas (las últimas de la unidad)

**1.** Interpretá esta línea: `crw-rw---- 1 root lp 6, 0 nov 22 10:00 lp0`. ¿Qué tipo de dispositivo es? ¿Qué indican el 6 y el 0? Si conectás una segunda impresora del mismo tipo, ¿qué número cambia y cuál no?

**2.** En Windows instalás un antivirus que revisa todo lo que se escribe en disco. ¿En qué lugar de la pila de drivers se mete y por qué ni la aplicación ni el driver del disco se enteran?

Después de esto viene el **cierre de la unidad** con los puntos clave, y paso a armar el PDF de repaso y el mapa conceptual.

<<<<<< MENSAJE 19 >>>>>>

# Corrección del tema 11

**✅ Las dos están perfectas.**
- **En la 1** usaste bien la terminología: el mayor identifica el driver y el menor la unidad, y lp0 pasa a lp1.
- **En la 2** está la idea clave: el filtro recibe el **mismo IRP estándar** y lo pasa hacia abajo con la misma interfaz. Por eso es invisible para la aplicación y para el driver de función.

Un comentario chico: el formato vuelve a parecer armado por otra IA. Está bien usarla para repasar, pero en el final escribís a mano y en poco tiempo, así que practicá redactar con tus palabras. 😉

---

# Cierre de la Unidad 5: Entrada/Salida

```
 HARDWARE ─► TRES FORMAS ─► CAPAS DEL SOFTWARE ─► DISCOS ─► RELOJES ─► INTERFACES ─► LINUX / WINDOWS
 controlador  programada     usuario               RAID       pulsos     teclado        /dev, mayor/menor
 driver       interrupciones independiente         formato    quantum    X Window       IRP, pila de drivers
 DMA          DMA            drivers               TmLW       alarmas    GUI            KMDF / UMDF
                             manejador de int.     brazo      temp. sw
                                                   estable
```

### Los 8 puntos más importantes

1. **Controlador vs. driver.**
   - El **controlador** es hardware: tiene registros y un búfer, y calcula el ECC. El **driver** es software: lo escribe el fabricante y corre en el kernel.
   - Hay dos formas de acceder a los registros: **puertos de E/S** (IN/OUT) o **E/S asignada en memoria**. Con la segunda hay que **desactivar la caché** en esas páginas.
2. **Las tres formas de E/S.**
   - **Programada:** espera ocupada y CPU al 100 %.
   - **Por interrupciones:** una interrupción por carácter.
   - **DMA:** una interrupción por bloque.
   - ⚠️ El DMA **libera la CPU**, pero no acelera el dispositivo: la impresión sigue tardando 20 s.
3. **Las 4 capas** (usuario → independiente → drivers → manejadores de interrupciones → hardware).
   - Hay que saber **qué hace cada una**.
   - ⚠️ La **caché y las copias** son del software independiente, **no** del manejador de interrupciones.
   - Spooling: un **demonio** y un **directorio de spool** para los dispositivos dedicados.
4. **Tiempo de acceso: TmLW = búsqueda + media vuelta + transferencia (+ controlador).**
   - Domina la búsqueda y la transferencia es casi nada.
   - **Siempre mostrá los pasos.**
5. **Planificación del brazo.** Hay que calcular FCFS, SSF, elevador y C-SCAN/C-LOOK.
   - SSF es el SJF del disco: tiene **inanición**.
   - El elevador usa un bit de dirección, está acotado a 2 × cilindros y no tiene inanición.
   - **Escribí los tramos, no solo el total.**
6. **RAID 0–5.**
   - Hay que saber qué tolera cada nivel y cuánto cuesta.
   - **Paridad XOR:** al actualizar un bloque, P nueva = P vieja ⊕ dato viejo ⊕ dato nuevo, con **2 lecturas + 2 escrituras**.
   - RAID 0 tiene MTBF/N y **ninguna redundancia**.
7. **Almacenamiento estable.**
   - Primero el disco 1 y después el 2, verificando cada uno.
   - Si se cae en (a) o (b) queda el valor **viejo**; en (c), (d) o (e), el **nuevo**.
   - **Siempre queda una copia buena.**
8. **Relojes y casos de estudio.**
   - El driver del reloj maneja la hora, el quantum, la contabilidad, las **alarmas con lista relativa** y los guardianes.
   - **Linux:** archivos especiales b/c con **mayor y menor**, módulos cargables, caché + pdflush.
   - **Windows:** **IRP**, pila **filtro → función → bus**, KMDF/UMDF.

### Lo que más se toma en los exámenes de la cátedra

TmLW, planificación del brazo, las tres formas de E/S con el DMA paso a paso, bloque vs. carácter con `ls -l /dev`, las capas y los pasos del manejador de interrupciones, RAID con XOR, y `vmstat` (la columna **id** es el % de CPU inactiva).

### Tus ⚠️ de esta unidad (van al mapa conceptual)

- Confundiste el **tiempo de impresión** (20 s) con el **tiempo de CPU**.
- Dijiste que el **DMA es más rápido**: en realidad libera la CPU.
- Dijiste que **el manejador guarda en la caché**: lo hace el software independiente.
- En RAID 5 dijiste que «la paridad queda en 0011», pero eso es **D2 reconstruido**. Y faltó contar los **2L + 2E**.
- Contra RAID 0 argumentaste «falla por escrituras chicas»: el argumento correcto es **MTBF/N y sin redundancia**.
- Te equivocaste en la suma de **FCFS** (714 en vez de 640) y no escribiste los tramos.
- En almacenamiento estable faltó **por qué el orden es primero el 1 y después el 2**.
- Sin desajuste de cilindros, la espera es **casi** una vuelta, no una completa.

Ahora armo el **PDF de repaso**, el **mapa conceptual** con la rama de la U5 y los nodos del mapa gráfico.