# Cómo usar este mapa {#guia}

> Mapa conceptual ACUMULATIVO de Sistemas Operativos (UTN FRM). Unidades incluidas: 1, 2, 3, 4, 5 y 6. Última ampliación: 23 de noviembre de 2026.

Este mapa sirve para dos cosas: **estudiar** (tiene el contenido completo, no un resumen) y **ordenar el repaso** (ves de un vistazo qué entra y en qué orden). Cada rama lleva **dos referencias**: la del libro, para leer la fuente, y la del PDF de repaso, para volver a lo que ya leíste.

- **Leyenda de marcas**
  - 📖 **Referencia al Tanenbaum** — capítulo y páginas impresas del libro (la página del PDF del libro es la impresa + 30).
  - 📄 **Referencia al PDF de repaso** — página real de `repaso_u01.pdf`, `repaso_u02.pdf`, `repaso_u03.pdf`, `repaso_u04.pdf`, `repaso_u05.pdf` o `repaso_u06.pdf` y el título de la sección, para volver a lo que ya leíste.
  - 🔢 **Secuencia** — un procedimiento con pasos numerados, para recitarlo en orden.
  - 🧠 **Nota de memoria** — mnemotecnia o regla rápida.
  - ⚖️ **Par que se confunde** — dos cosas parecidas que hay que separar.
  - 📌 **Trampa de examen** — lo que la cátedra pregunta para que te equivoques.
  - ⚠️ **Error que ya cometí** — para no repetirlo.
  - 🔗 **Conexión entre unidades** — se puede hacer clic para saltar a la otra rama.
  - ❓ **Duda que tuve** — preguntas que hice (en el chat o en `googleia.md`) con la respuesta corta.
- **Cómo repasar con el mapa**
  1. Leé la rama de un tema de arriba abajo, en voz alta si podés.
  2. Recitá las secuencias 🔢 sin mirar y después verificá.
  3. Repasá todas las ⚠️ y 📌 juntas antes del examen (en la página interactiva está el filtro "Solo errores").
  4. Si una rama no te sale, andá a la página 📄 del repaso y releé esa sección.
- **Regla de mantenimiento**: el mapa no se reemplaza nunca. En cada unidad nueva se agrega su rama y se reconectan sus conceptos con los de las unidades anteriores. Si se regenera un `repaso_uNN.pdf`, se vuelve a correr `_trabajo/indice_repaso.py` y se actualizan las páginas 📄.

# La idea que une todo {#ideas}

> La misma tensión aparece en toda la materia. Si la reconocés, la mitad de las preguntas de desarrollo se contestan solas.

- 🧠 **Compartir es rápido pero peligroso; aislar es seguro pero caro.**
  - Monolítico contra microkernel [[u1-estructuras]].
  - Hilos contra procesos [[u2-hilos]].
  - Memoria compartida contra paso de mensajes [[u2-mensajes]].
- 🧠 **Un candado grande es correcto y lento; los candados chicos e independientes son correctos y rápidos.**
  - El mutex de toda la mesa de los filósofos contra el `estado[]` de Dijkstra [[u2-filosofos]].
  - SMP con un mutex global contra SMP con un mutex por subsistema [[u2-tipos-so-mp]].
  - Una cola global de listos contra una cola por CPU [[u2-planif-mp]].
- 🧠 **Cuando no podés avanzar, ¿en qué estado te quedás?** Girar = EN EJECUCIÓN (gasta CPU), ceder = LISTO, dormir = BLOQUEADO (no gasta CPU). Es la pregunta de los temas 6 y 7 de la U2 [[u2-tres-esperas]].
- 🧠 **El algoritmo óptimo siempre necesita un dato del futuro.** SJF necesita las ráfagas [[u2-lotes]], el algoritmo de retrospección necesita saber cuánto dura el candado [[u2-sinc-mp]], y en la U3 el reemplazo óptimo de páginas necesita las referencias futuras [[u3-optimo]]. En la U6, el **banquero** necesita el **máximo** que va a pedir cada proceso, y por eso casi no se usa [[u6-banquero]].
- 🧠 **Un nivel rápido y chico guarda lo más usado de uno lento y grande.** La caché guarda líneas de la RAM [[u1-jerarquia]], el TLB guarda traducciones de la tabla de páginas [[u3-tlb]] y la RAM guarda páginas del disco (memoria virtual) [[u3-paginacion]]. En la U4, la **caché de bloques** guarda bloques del disco en RAM [[u4-cache-bufer]]. En la U5, el **controlador** guarda pistas enteras en su caché, independiente de la del SO [[u5-brazo]]. Todo funciona por **localidad**, y elegir qué sacar es siempre el mismo problema [[u3-reemplazo]].
- 🧠 **Una tabla por recurso no escala; una por lo que está en uso, sí.** La tabla de páginas lineal contra la invertida [[u3-invertida]], y en la U4 la FAT (proporcional al disco) contra los nodos-i (proporcionales a los archivos abiertos) [[u4-fat-vs-nodoi]].
- 🧠 **Lo contiguo es rápido pero fragmenta afuera; los bloques fijos no, pero desperdician adentro.** Segmentación contra paginación [[u3-pag-vs-seg]], y en la U4 asignación contigua contra bloques [[u4-asignacion]] y la fragmentación interna del último bloque [[u4-frag-interna]].
- 🧠 **Sondear o dormir: depende de cuánto dura la espera.** Si la espera es más corta que el costo de bloquearse o de una interrupción, conviene girar: TSL contra sleep/wakeup [[u2-espera-ocupada]], girar o conmutar en multiprocesadores [[u2-girar-conmutar]], y en la U5 E/S programada contra interrupciones [[u5-tres-formas]] y los temporizadores de software [[u5-temp-software]].
- 🧠 **Minimizar el promedio puede dejar a alguien esperando para siempre.** SJF y la inanición de los procesos largos [[u2-sjf]], y en la U5 SSF y la inanición de los cilindros de los extremos, que el elevador y los plazos de Linux corrigen [[u5-brazo]]. En la U6, darle la impresora al **archivo más corto** deja al enorme sin imprimir nunca: **inanición**, que FCFS corrige [[u6-inanicion]].
- 🧠 **Esperar sin gastar CPU = BLOQUEADO.** El proceso que espera E/S, el que espera un semáforo [[u2-semaforos]] y el que espera que llegue su página del disco en un fallo de página [[u3-diez-pasos]] quedan BLOQUEADOS, y la CPU la usa otro. En la U6 se ve el contraste: en el **interbloqueo** todos quedan BLOQUEADOS (CPU libre, nadie progresa) y en el **bloqueo activo** siguen sondeando (CPU ocupada, nadie progresa) [[u6-livelock]].
- 🧠 **Ordenar elimina los ciclos.** Si todos piden los recursos en el mismo orden global, nadie puede tener uno alto y esperar uno bajo: el filósofo zurdo [[u2-filosofos]], los `down` en el mismo orden [[u2-semaforos]] y en la U6 la numeración de recursos, el ataque a la espera circular [[u6-numeracion]].
- 🧠 **Mecanismo contra política.** El mecanismo dice *cómo* se puede hacer algo; la política dice *quién y cuándo*. Aparece en el microkernel [[u1-estructuras]], en la planificación [[u2-politica]] y en el paginador externo de la memoria virtual [[u3-fallo]]. En la U4, el **VFS** fija la interfaz y cada sistema de archivos concreto pone su implementación [[u4-vfs]].

# U1 — Introducción, hardware y estructura de los SO {#u1}

> 📖 Tanenbaum, cap. 1 (págs. 1–72) + 2.1.7 (págs. 93–95) + 5.2 (págs. 343–348) + apuntes de la cátedra (interrupciones del 8086, comandos de Linux)
> 📄 Repaso U1, 56 págs. — la clase completa; mapa de la unidad en la pág. 1; resumen condensado de toda la unidad desde la pág. 38

La idea que atraviesa la unidad: el SO existe para **esconder un hardware incómodo** y para **repartirlo entre varios que lo quieren a la vez**. Los temas 2 a 5 son el hardware que hay que esconder, el tema 6 es la puerta por donde se pide, y los temas 7 a 9 cuentan cómo se fue organizando por dentro.

## Tema 1 — ¿Qué es un sistema operativo? {#u1-que-es}

> 📖 cap. 1.1, págs. 3–7; cap. 2.1.7, págs. 93–95
> 📄 Repaso U1, pág. 1 — "Tema 1 — ¿Qué es un sistema operativo?" (resumen condensado: pág. 38)

- **Definición difícil** — "el software que se ejecuta en modo kernel", y ni siquiera eso es siempre cierto. El problema es que cumple **dos funciones que no tienen relación entre sí**.
- **Función 1 — Máquina extendida** {#u1-maquina-extendida} — el hardware a nivel de lenguaje máquina es **primitivo y complejo de programar**; el SO ofrece **abstracciones** limpias.
  - **Abstracción** — la clave para manejar la complejidad. La que todo el mundo entiende es el **archivo**.
  - Ejemplo: leer un archivo sin SO son 7 pasos de hardware (encender el motor, esperar velocidad, mover el brazo, esperar el sector, leer bits, verificar errores, apagar); con SO es un solo `read(fd, buf, nbytes)`.
  - Cita: *"El trabajo del sistema operativo es crear buenas abstracciones para después implementar y administrar los objetos abstractos entonces creados."*
  - ❓ **"Primitiva" no quiere decir antigua**: quiere decir que tiene el mínimo nivel de abstracción (mover, sumar, comparar, saltar). No sabe qué es un texto ni una pantalla.
- **Función 2 — Administrador de recursos** {#u1-admin-recursos} — **asignación ordenada y controlada** de procesadores, memorias y dispositivos de E/S entre los programas que compiten por ellos.
  - **Multiplexaje en el TIEMPO** — los recursos se turnan (CPU, impresora). Genera el problema de *¿quién va primero?* → 🔗 planificación [[u2-planificacion]].
  - **Multiplexaje en el ESPACIO** — cada uno recibe una parte (memoria principal, disco). Genera el problema de *¿y si uno pisa al otro?* → protección: base y límite y espacio de direcciones (U3) [[u3-espacio]].
  - ⚠️ **El disco tiene dos recursos adentro**: la superficie se reparte en el **espacio**, pero el **brazo**, que es uno solo, se reparte en el **tiempo** (de ahí sale la planificación de disco de la U5). En el cuestionario me faltó identificar qué se multiplexa de cada forma (parte B-a, 1,5/2).
- **Modelo de la multiprogramación** {#u1-multiprog-modelo} — si un proceso espera E/S una fracción **p** del tiempo y hay **n** procesos independientes en memoria, la probabilidad de que todos esperen a la vez es pⁿ.
  - 🧠 **Uso de la CPU = 1 − pⁿ.** A n se le llama **grado de multiprogramación**.
  - Ejemplo con p = 0,8: n=1 → 20 %; n=2 → 36 %; n=3 → 48,8 %; n=4 → 59,04 %; n=5 → 67,23 %; n=10 → 89,26 %.
  - El rendimiento marginal **decrece**: cada proceso extra aporta menos y además consume memoria.
  - 📌 El modelo ingenuo ("si calcula el 20 %, con 5 procesos la CPU está al 100 %") es **demasiado optimista** porque supone que los 5 nunca esperan E/S al mismo tiempo.
  - 🔗 Es la justificación numérica de por qué existe la multiprogramación [[u1-historia]] y por qué el planificador elige entre los LISTOS [[u2-estados]].

## Tema 2 — Repaso del hardware {#u1-hardware}

> 📖 cap. 1.3, págs. 19–33
> 📄 Repaso U1, pág. 3 — "Tema 2 — Repaso del hardware" (resumen condensado: pág. 39)

- **La CPU y sus registros** {#u1-cpu}
  - 🔢 **Ciclo básico de toda CPU**
    1. **Obtener** la instrucción de memoria (en la dirección que indica el PC).
    2. **Decodificarla** para saber su tipo y sus operandos.
    3. **Ejecutarla**.
    4. Volver al paso 1.
  - **Contador de programa (PC)** — dirección de la **siguiente** instrucción a obtener. Al SO le importa porque es lo que hay que guardar para suspender y reanudar un proceso.
  - **Apuntador de pila (SP)** — tope de la pila: marcos de los procedimientos llamados y todavía no retornados. Cada proceso (y cada hilo) tiene su propia pila.
  - **PSW (palabra de estado del programa)** — bits de código de condición (resultado de la última comparación) **y el bit de modo** (kernel/usuario). Ahí vive la protección.
  - ❓ **CPU, procesador y núcleo**: la CPU es el procesador (el chip que ejecuta instrucciones). Un **núcleo** es una CPU completa dentro del chip; un chip multinúcleo tiene varias.
  - ❓ **Ciclo de reloj** — el "tic" que marca el ritmo de la CPU; a 3 GHz dura unos 0,33 ns. "La L2 cuesta 1 o 2 ciclos" quiere decir 1 o 2 de esos tics (complemento elaborado).
  - ❓ **De dónde saca la instrucción**: de la **memoria principal (RAM)**, en la dirección que indica el PC. Si la línea está en caché, sale de la caché, que es más rápida.
  - ⚖️ **PSW contra campo "estado" del BCP**: el PSW es un **registro del hardware** (bits de condición y modo). El estado del BCP es un **dato del SO** (en ejecución, listo o bloqueado). Son cosas distintas que comparten la palabra "estado" [[u2-bcp]].
- **Modo kernel y modo usuario** {#u1-modos} — el cimiento de toda la materia.
  - **Modo usuario** — solo un **subconjunto** de instrucciones y de hardware. No puede deshabilitar interrupciones, tocar los registros de E/S ni acceder a memoria ajena.
  - **Modo kernel** — **cualquier** instrucción y **todo** el hardware. Ahí corre el SO.
  - **TRAP** — la única puerta legal para pasar de usuario a kernel [[u1-llamadas]].
  - 📌 **Instrucción privilegiada ejecutada en modo usuario**: el **hardware** mira el bit de modo del PSW y la **rechaza antes de ejecutarla**, generando un trap. Recién ahí el SO toma el control y, normalmente, mata al proceso. **La protección la impone el hardware; el SO la configura.**
  - ⚠️ Error de la clase: decir que "el SO se cuelga y después reacciona". No: el hardware la frena antes.
  - 🔗 Sin estos dos modos no habría multiprogramación segura [[u1-historia]] ni estructuras de SO [[u1-estructuras]].
- **Jerarquía de memoria** {#u1-jerarquia}
  - De arriba abajo: **registros** (igual que la CPU, < 1 KB) → **caché L1/L2** (1 a 2 ciclos, KB a MB) → **RAM** (decenas de ns, GB) → **disco** (milisegundos, TB, no volátil) → **cinta** (segundos). Hacia arriba: más rápido, más caro y menos capacidad.
  - **Volátil** — se borra sin energía (registros, caché, RAM). El disco y la cinta no son volátiles.
  - **Línea de caché** — la memoria se divide en líneas; las más usadas se guardan en la caché, dentro o muy cerca de la CPU.
  - **Acierto de caché** — la línea está en la caché y no se va al bus. **Fallo de caché** — no está, y se paga el acceso completo.
  - **Localidad de referencia** — los programas tienden a usar direcciones cercanas a las que acaban de usar. Por eso la caché funciona.
  - ❓ Mi reformulación ("la localidad es lo que se guarda en caché para no ir a la RAM") mezcla dos cosas: la **localidad** es una *propiedad del programa*; la **caché** es el *hardware* que la aprovecha.
  - 🔢 **Tiempo medio de acceso con caché** (L1 = 1 ns, RAM = 10 ns, 95 % de aciertos)
    1. 95 % de las veces está en la caché → 1 ns.
    2. 5 % de las veces es un fallo → 1 ns (mirar) + 10 ns (RAM) = 11 ns.
    3. Promedio: Tm = 0,95 × 1 + 0,05 × 11 = 1,50 ns.
    4. Sin caché serían 10 ns → la caché es 6,67 veces más rápida.
    5. Con mala localidad (50 % de aciertos): Tm = 6,00 ns → solo 1,67 veces más rápida. **La caché vale lo que vale la localidad del programa.**
  - 🔗 La TLB de la U3 es una caché de traducciones: misma idea, mismo cálculo de tiempo medio [[u3-tlb]]. Y la caché vuelve en los multiprocesadores, con la coherencia [[u2-hw-mp]].
- **Memorias no volátiles** — **ROM** (de fábrica, no se modifica); **EEPROM y flash** (se reescriben); **CMOS** (volátil, con batería: fecha, hora y configuración del BIOS, incluida la lista de dispositivos de arranque).
  - ❓ **El BIOS no está en la RAM ni en el disco**: está en un chip ROM/flash de la placa madre. Por eso puede arrancar sin disco [[u1-arranque]].
  - ❓ **Disco contra RAM**: la RAM es rápida y volátil (trabajo); el disco es lento y permanente (almacenamiento).
- **Disco** — platos que giran a 5400, 7200 o 10800 rpm. **Pista** = anillo que lee una cabeza; **cilindro** = todas las pistas bajo una misma posición del brazo; **sector** = la unidad mínima de lectura.
- **MMU (unidad de administración de memoria)** — la parte de la CPU que traduce la dirección del programa a la dirección física. Es el hardware de la memoria virtual (U3) [[u3-terminos]].
- **Dispositivos de E/S** — siempre dos partes: el **dispositivo** y su **controlador** (un chip). El software que le habla al controlador es el **driver**, y corre en modo kernel.
  - ⚖️ **Driver contra controlador**: el **controlador** es *hardware* (el chip del dispositivo); el **driver** es *software* (el programa del SO que le habla a ese chip). En castellano a veces al driver le dicen "controlador": por eso se confunden.
- **Buses** — ISA (viejo) → PCI; USB para dispositivos lentos; SCSI para dispositivos veloces.
- **Plug and play** — el sistema recolecta solo la información de los dispositivos y asigna de forma centralizada los niveles de interrupción y las direcciones de E/S.

## Tema 3 — Las tres formas de hacer E/S {#u1-es}

> 📖 cap. 1.3.5, págs. 27–30; cap. 5.2, págs. 343–348
> 📄 Repaso U1, pág. 6 — "Tema 3 — Las tres formas de hacer E/S" (resumen condensado: pág. 41)

- 🧠 **Lo más importante**: los tres métodos transfieren los mismos datos y **tardan lo mismo**, porque la duración la impone el dispositivo. Lo que cambia es **cuánta CPU se gasta**.
- 📌 **"¿Cuál es más rápido?"** — ninguno. Es la trampa del tema.
- 🧠 **La pava** (4 minutos para que hierva): 1 te quedás mirándola sin hacer nada (**programada**); 2 la pava silba cuando hierve y mientras tanto hacés otra cosa, pero si silbara cada 5 segundos no servirías para nada (**interrupciones**); 3 la pava eléctrica se apaga sola y avisa una sola vez al final (**DMA**).
- **1. E/S programada (espera ocupada, polling)** {#u1-es-programada} — el driver inicia la operación y entra en un ciclo cerrado **sondeando** continuamente al dispositivo para ver si terminó. La CPU queda ocupada el 100 % del tiempo.
  - **Sondear** — preguntar una y otra vez "¿terminaste?".
  - ❓ Para el SO, el **disco rígido, un pendrive, el teclado o la impresora son todos dispositivos de E/S**: cada uno con su controlador y su driver.
  - 🔗 **Es la misma espera ocupada de la U2**: gastar CPU girando hasta que pase algo [[u2-espera-ocupada]].
- **2. E/S por interrupciones** {#u1-es-interrupciones} — el driver inicia el dispositivo, le pide que **genere una interrupción** cuando termine, y retorna. El SO bloquea al proceso llamador si hace falta y busca otro trabajo. Se paga **una interrupción por unidad de datos**.
  - 🔢 **Tratamiento de una interrupción por hardware** (fig. 1-11) {#u1-seq-interrupcion}
    1. El driver le dice al **controlador** del dispositivo qué hacer, escribiendo en sus registros de dispositivo. El controlador arranca el dispositivo.
    2. Al terminar, el controlador avisa al **chip controlador de interrupciones** usando ciertas líneas del bus.
    3. Si el controlador de interrupciones puede aceptarla (puede no hacerlo si está ocupado con una de mayor prioridad), activa un **pin del chip de la CPU**.
    4. El controlador de interrupciones pone el **número del dispositivo** en el bus, para que la CPU sepa cuál terminó.
    5. La CPU **apila el PC y el PSW** y pasa a **modo kernel**.
    6. Usa el número del dispositivo como índice en el **vector de interrupciones** para encontrar la dirección del **manejador**.
    7. El manejador (parte del driver) corre, consulta el estado del dispositivo y, al terminar, se **retorna a la primera instrucción que no se había ejecutado**.
  - **Vector de interrupciones** — una tabla en memoria con la dirección del manejador de cada dispositivo.
  - ⚖️ **Vector de interrupciones contra PC**: el PC es un **registro** con la dirección de la próxima instrucción; el vector es una **tabla en memoria** de donde se *carga* el nuevo PC cuando llega una interrupción.
  - **Deshabilitar interrupciones** — la CPU puede postergarlas; el dispositivo sigue señalizando, pero la CPU no se interrumpe hasta que se rehabilitan. 🔗 En la U2 es el primer intento de exclusión mutua [[u2-espera-ocupada]].
  - 🔗 La versión de la U2 de esta secuencia, con el BCP y el planificador, son los 8 pasos de la fig. 2-5 [[u2-seq-interrupcion-so]].
- **3. E/S con DMA (acceso directo a memoria)** {#u1-dma} — un chip especial mueve los datos entre la memoria y el controlador **sin intervención constante de la CPU**. La CPU lo configura (cuántos bytes, qué direcciones, qué operación) y al terminar recibe **una sola interrupción**.
  - ⚖️ **DMA no reemplaza a las interrupciones**: reduce su cantidad a **una por transferencia completa**.
- **Canales de datos** — en las mainframes, procesadores de E/S especializados con su propio repertorio de instrucciones, que ejecutan programas de canal completos.
- **Comparación** — CPU libre: programada **no**, interrupciones **sí**, DMA **sí**. Interrupciones: 0 / una por byte o bloque / 1. Hardware extra: ninguno / controlador de interrupciones / chip DMA. Uso típico: dispositivos simples y arranque / teclado y mouse / disco, red y video.
- 🔢 **Ejemplo que se toma** (1000 bytes, un byte cada 100 µs, atender una interrupción cuesta 5 µs)
  1. Duración total = 1000 × 100 µs = 100 ms, **igual en los tres**.
  2. Programada → la CPU está ocupada 100 ms → **100 %**.
  3. Interrupciones → 1000 × 5 µs = 5 ms → **5 %**.
  4. DMA → 1 × 5 µs = 0,005 ms → **0,005 %**.
- 🧠 **Teclado con interrupciones, disco con DMA**: 10 teclas/s × 5 µs = 50 µs de CPU por segundo (nada); un disco a 100 MB/s con una interrupción por byte pediría 500 s de CPU por cada segundo (imposible).

## Tema 4 — El arranque y el sector de booteo {#u1-arranque}

> 📖 cap. 1.3.7, pág. 33 (el reparto interno de los 512 bytes es complemento elaborado)
> 📄 Repaso U1, pág. 8 — "Tema 4 — El arranque y el sector de booteo" (resumen condensado: pág. 42)

- **El problema del huevo y la gallina** — el SO está en el disco, pero para leer el disco hace falta el SO. La solución es una **cadena de cargadores**, cada uno más grande y capaz que el anterior, y cada uno existe solo para cargar al siguiente.
- **Partición** — una porción del disco con su propia organización interna. Las "paredes" no existen físicamente: son datos anotados en el primer sector.
- 🔢 **Los siete pasos del arranque** {#u1-seq-arranque}
  1. Se enciende la máquina. La CPU ejecuta el **BIOS**, que está en ROM/flash en la placa madre (no depende del disco).
  2. El BIOS se autoexamina: cuenta la RAM, verifica el teclado, explora los buses ISA y PCI y registra los dispositivos heredados y plug and play.
  3. Determina el **dispositivo de arranque** consultando la lista guardada en la **CMOS**.
  4. Lee el **primer sector** de ese dispositivo (el **sector de booteo**, MBR), lo carga en memoria y lo ejecuta.
  5. El sector de booteo examina su **tabla de particiones**, busca la partición **activa** y lee de ahí el **cargador secundario**.
  6. El cargador secundario lee el **sistema operativo** y lo inicia.
  7. El SO consulta al BIOS la configuración, carga los drivers en el kernel, inicializa sus tablas, crea los procesos de segundo plano y arranca el login o la GUI.
  - 🧠 **BIOS → MBR → partición activa → cargador secundario → SO.**
  - 📌 **¿Por qué hacen falta dos cargadores?** El código del MBR tiene 446 bytes; un cargador secundario como **GRUB** ocupa **cientos de kilobytes** (unas mil veces más). En 446 bytes solo entra "buscar la partición activa y leer su primer sector".
  - 📌 **El MBR no lee ext4**: solo salta al primer sector de la partición activa. El que entiende el sistema de archivos es el **cargador secundario**.
  - **Si se corrompe el código del MBR**: los archivos quedan intactos pero la máquina no arranca. Se repara **reinstalando el código de arranque del MBR** (`bootrec /fixmbr` en Windows; reinstalar GRUB en Linux).
- **MBR (sector de booteo maestro)** — un sector de **512 bytes**: **446** de código de arranque + **64** de tabla de particiones + **2** de firma **55 AA**.
  - 🔢 **La cuenta**: firma = 2 bytes; tabla = 4 particiones primarias × 16 bytes = 64; código = 512 − 64 − 2 = 446; verificación 446 + 64 + 2 = 512.
  - **Renglón de 16 bytes** — 1 byte "¿es la activa?", 1 byte tipo (NTFS, ext4, FAT32), 4 bytes sector de inicio, 4 bytes cantidad de sectores, 6 bytes otros datos.
  - 🧠 **Los 446 son un programa (instrucciones); los 64 son datos (cuatro renglones).** No se comparan.
  - ⚠️ **La tabla no contiene las particiones: las describe.** Una partición de 50 MB o de 2 TB ocupa igual 16 bytes. (Error que cometí: pensar que los 64 bytes "eran" las particiones.)
  - **Firma 55 AA** — sin ella el BIOS considera que el disco no es arrancable; 2 bytes corruptos dejan la máquina sin bootear aunque los archivos estén intactos.
  - **Límite de 2 TB del MBR** — el campo de tamaño tiene 4 bytes: (2³² − 1) × 512 bytes ≈ 2 TB. Para superarlo se inventó **GPT**, con campos de 8 bytes.
- ⚖️ **CMOS contra sector 0**: la **CMOS** guarda la *lista de dispositivos de arranque* (y la fecha y la hora). El **sector 0** guarda el *código de arranque de 446 bytes* y la tabla de particiones.
  - ⚠️ Los confundí en el cuestionario (parte B-d, 1,5/2).
- 🧠 **¿Cómo lee el BIOS el sector 0 si no sabe leer archivos?** "Dame el sector 0" es una orden al hardware, que la controladora entiende sola. "Dame el archivo /boot/vmlinuz" exige conocer el sistema de archivos. El BIOS sabe abrir el libro en la página 237, pero no buscar un capítulo por el índice.
- ❓ **¿El BIOS ocupa RAM?** No: el BIOS vive en la ROM/flash de la placa. Lo que se carga en RAM son el MBR, el cargador secundario y el SO.

## Tema 5 — Ensamblador e interrupciones del 8086 {#u1-int8086}

> 📖 No está en el Tanenbaum: es material de la cátedra — Apunte Interrupciones (1).pdf y Tp5 - Tabla Interrupciones.pdf
> 📄 Repaso U1, pág. 13 — "Tema 5 — Ensamblador e interrupciones del 8086" (resumen condensado: pág. 44)

- **El problema** — en ensamblador no hay una instrucción para "mostrar texto": solo mover, sumar, restar, comparar y saltar. Las rutinas ya las escribieron el BIOS y el DOS, y están en memoria desde el arranque.
- 🧠 **Regla de oro: INT elige la FAMILIA, AH elige la FUNCIÓN y los demás registros llevan los datos.**
  - 📌 Trampa de la cátedra: *"No todo va en AH"*. Los datos pueden ir en AL, DL, DX, BX, CX, DS:DX, etc.
- **Registros** — AX, BX, CX y DX son de 16 bits y se parten en dos mitades de 8 (AH/AL, BH/BL, CH/CL, DH/DL); H es la mitad alta y L la baja. DS y ES son **registros de segmento**. SI, DI, BP y SP son de índice y punteros.
  - **DS:DX** — una sola dirección partida en dos: **segmento** (en qué bloque) : **desplazamiento** (a cuántos bytes del inicio). En un .COM con `ORG 100h` DS ya viene cargado; en un .EXE hay que cargarlo pasando por AX (`MOV AX, @data` / `MOV DS, AX`), porque un registro de segmento no admite un valor inmediato.
- **INT 21h (DOS), la más importante** {#u1-int21}
  - **01h** — lee un carácter CON eco → AL.
  - **02h** — muestra UN carácter → el carácter en **DL**.
  - **07h** — lee sin eco → AL. **08h** — lee sin eco y controla Ctrl-Break → AL.
  - **09h** — muestra una CADENA → dirección en **DS:DX**, terminada en **$**.
  - **0Ah** — lee una cadena a un buffer → DS:DX (byte 0 = capacidad, byte 1 = leídos, desde el byte 2 los caracteres).
  - **0Bh** — ¿hay entrada? → AL = FFh sí, 00h no.
  - **2Ah / 2Ch** — fecha (CX año, DH mes, DL día) / hora (CH:CL:DH).
  - **3Ch–42h** — archivos: crear, abrir, cerrar, leer, escribir, borrar, seek (BX handle, CX cantidad, DS:DX buffer).
  - **4Ch** — termina el proceso → AL = código de retorno (o `MOV AX, 4C00h`).
- **INT 10h (video)** — **02h** posiciona el cursor (DH fila, DL columna, BH página); **09h** carácter con atributo (AL, BL, CX), no avanza el cursor; **0Ah** carácter sin atributo nuevo, no avanza; **0Eh** carácter y **avanza**; **13h** cadena completa (ES:BP, CX, DH/DL, BL).
  - 📌 La cartilla marca que 09h, 0Ah, 0Eh y 13h son las más fáciles de confundir.
- **INT 16h (teclado del BIOS)** — **00h** lee una tecla y **espera** (AL = ASCII, AH = scan code); **01h** consulta si hay tecla **sin bloquear** (ZF = 0 hay, ZF = 1 no hay); **02h** estado de Shift, Ctrl, Alt, Caps Lock y Num Lock en AL.
  - 🔗 00h **bloquea**; 01h **sondea** (polling): es el mismo par interrupción/espera ocupada del tema 3 [[u1-es]].
- **INT 17h (impresora)** — 00h imprime un carácter (AL, DX = 0 para LPT1, 1 para LPT2); 01h inicializa; 02h devuelve el estado en AH.
- 🔢 **Mostrar una cadena** (el ejercicio del final práctica)
  1. Es una CADENA, no un carácter → INT 21h, AH = 09h.
  2. La 09h pide la dirección en DS:DX y la cadena terminada en `$`.
  3. `MOV DX, MSG` carga el desplazamiento.
  4. `MOV AH, 09h` elige la función.
  5. `INT 21h` ejecuta: DOS recorre desde DS:DX hasta el `$`.
  6. `RET` vuelve a DOS (en un .EXE: `MOV AX, 4C00h` + `INT 21h`).
- 📌 **Los 4 errores típicos que marca la cátedra**: usar **DL** en lugar de DX (DL es para un carácter, función 02h); olvidar el **$** (DOS muestra basura hasta encontrar un $ por casualidad); **no cargar DS**; usar **AH = 02h** para una cadena (muestra un solo carácter).
- 🧠 **INT se parece a un CALL**: apila la dirección de retorno y el PSW, salta a la rutina y la rutina termina con **IRET**, que desapila todo. Es un CALL con control de seguridad. 🔗 Es el antecedente de TRAP [[u1-llamadas]].
- El código se ejecuta **de arriba abajo**. Se explica empezando por el INT porque ésa es la acción; las líneas de arriba son la preparación.

## Tema 6 — Llamadas al sistema {#u1-llamadas}

> 📖 cap. 1.6, págs. 49–62; apunte Comandos_Linux-SO (1).pdf
> 📄 Repaso U1, pág. 21 — "Tema 6 — Llamadas al sistema" (resumen condensado: pág. 46)

- **Llamada al sistema** — la interfaz que permite a los programas de usuario pedir servicios al SO. Es la **frontera exacta** entre modo usuario y modo kernel.
- **TRAP** {#u1-trap} — instrucción que cambia a modo kernel y salta a una dirección fija del núcleo.
  - ⚖️ **TRAP contra CALL**: los dos guardan la dirección de retorno. El CALL salta a **cualquier** dirección y **no** cambia el modo; el TRAP salta a una dirección **FIJA** y **pasa a modo kernel**. Esas dos diferencias son toda la seguridad.
  - 🧠 Un CALL te mueve dentro de tu casa; un TRAP te lleva a la oficina del gobierno, y solo por la puerta principal.
- **CALL, RET y la pila** — el procedimiento no sabe quién lo llamó: el CALL **apila** la dirección de la línea siguiente y salta; el RET **desapila** esa dirección y vuelve. Las llamadas anidadas se desapilan en orden inverso (LIFO). 🔗 Por eso cada hilo necesita su propia pila [[u2-pila]].
- 🔢 **Los once pasos de `read(fd, bufer, nbytes)`** {#u1-seq-read}
  1. a 3. El programa apila los parámetros en **orden inverso** (nbytes, &bufer, fd). El primero y el tercero van por **valor**; el segundo por **referencia** (la dirección del buffer).
  4. Llama al **procedimiento de biblioteca** `read` (un CALL común).
  5. El procedimiento de biblioteca (en ensamblador) pone el **número de la llamada al sistema** en el registro donde el SO lo espera.
  6. Ejecuta **TRAP**: pasa a modo kernel y salta a una dirección fija.
  7. El kernel usa el número como índice en una **tabla de apuntadores a manejadores**.
  8. Se ejecuta el **manejador** de la llamada, que hace la lectura real.
  9. El control vuelve al procedimiento de biblioteca, a la instrucción siguiente al TRAP.
  10. El procedimiento de biblioteca retorna al programa.
  11. El programa **limpia la pila** (incrementa el SP para sacar los tres parámetros).
  - 📌 **La llamada puede bloquear al proceso**: si se lee del teclado y no hay nada, el proceso se bloquea, el SO corre otro, y los pasos 9 a 11 se completan cuando llega la entrada. 🔗 Transición ① del diagrama de estados [[u2-estados]].
  - **Valor de retorno** — la cantidad de bytes leídos (puede ser menor que nbytes si se llegó al fin del archivo). Si falla devuelve **−1** y el código de error queda en la variable global **errno**.
- **Llamadas POSIX principales**
  - **Procesos** — `fork` (crea un hijo idéntico) 🔗 [[u2-proceso]]; `execve` (reemplaza la imagen); `exit` (termina); `waitpid` (espera a un hijo); `kill` (envía una señal).
  - **Archivos** — `open`, `read`, `write`, `close`, `lseek` (mueve el puntero), `stat` (información del archivo).
  - **Directorios y varias** — `mkdir`/`rmdir`, `link`/`unlink`, `mount`/`umount`, `chdir`, `chmod`, `time` (segundos desde el 1/1/1970).
  - ❓ **Buffer** — una zona de memoria donde se copian los datos que se leen o se van a escribir.
  - ❓ **`close(fd)`** — libera el descriptor: el número deja de servir. 🔗 Con hilos, lo pierden todos los hilos del proceso [[u2-hilos]].
- **POSIX contra Win32** — en POSIX la biblioteca y las llamadas al sistema van casi uno a uno. La **API Win32** tiene miles de funciones desacopladas a propósito de las llamadas reales, para que Microsoft pueda cambiar el kernel sin romper los programas.
- **strace** {#u1-strace} — muestra las llamadas al sistema que hace un programa.
  - 📌 Sintaxis exacta que piden: **`strace -o salida.txt ls -la`**. Distractores habituales: `>`, `|`, `-s`.
  - Qué aparece: `openat()` (abre archivos o el directorio "."), `read()`, `getdents64()` (lee las entradas de un directorio), `newfstatat()`/`statx()` (permisos, tamaño, dueño, fechas), `write()` (escribe la salida en la terminal), `close()`.
- 🔢 **Por qué conviene un buffer grande** (archivo de 8 KB)
  1. 8 KB = 8192 bytes.
  2. Con buffer de 512 bytes: 8192 / 512 = **16** llamadas a `read()`.
  3. Con buffer de 4096 bytes: 8192 / 4096 = **2** llamadas.
  4. Se leen **los mismos datos**, pero se cruza la frontera usuario → kernel 16 veces contra 2.
  - ⚠️ **Un buffer más grande NO reduce la lectura de disco: reduce las llamadas al sistema.** (Error del cuestionario, parte B-e, 0/2.)

## Tema 7 — Historia por generaciones {#u1-historia}

> 📖 cap. 1.2, págs. 7–19
> 📄 Repaso U1, pág. 25 — "Tema 7 — Historia por generaciones" (resumen condensado: pág. 48)

- 🧠 **Las fechas no importan; se toma por qué apareció cada invento.** La historia es una cadena de **agujeros de tiempo muerto** que se van tapando, porque las máquinas eran carísimas.
- **Agujero 1 (1945–1955, tubos al vacío): la máquina espera al humano** — se programaba cableando tableros; no había lenguajes ni SO. A principios de los 50, tarjetas perforadas. Antecedente: Babbage y su máquina analítica; Ada Lovelace, primera programadora.
- **Agujero 2 (1955–1965, transistores): la máquina espera al operador** — solución: **procesamiento por lotes**. Se juntan trabajos en una cinta (la 1401, barata, lee tarjetas) y la 7094 (cara) los ejecuta uno atrás del otro; después la 1401 imprime.
  - **Tarjetas de control** — `$JOB`, `$FORTRAN`, `$LOAD`, `$RUN`, `$END`: las precursoras de los shells. SO típicos: **FMS** e **IBSYS**.
- **Agujero 3 (1965–1980, circuitos integrados): la CPU espera al disco** — en datos comerciales la CPU esperaba E/S el 80 a 90 % del tiempo. Solución: **multiprogramación** (varios trabajos en memoria a la vez; cuando uno espera el disco, la CPU pasa a otro). 🔗 El modelo 1 − pⁿ [[u1-multiprog-modelo]].
  - ⚖️ **Lotes contra multiprogramación**: lotes = **uno** en memoria por vez, en fila, y tapa el agujero **entre** trabajos; multiprogramación = **varios** en memoria a la vez, y tapa el agujero **dentro** de un trabajo. No se reemplazan: se suman.
  - 📌 **La multiprogramación exige hardware de protección** (si no, un trabajo pisa la memoria de otro). Recién lo trajo la tercera generación (IBM 360). 🔗 [[u1-modos]].
  - **IBM System/360** — primera familia compatible en software. Su OS/360 era tan enorme que corregir errores introducía otros.
  - **Spooling** — leer los trabajos al disco apenas llegan, para cargar otro apenas se libera una partición.
  - **Tiempo compartido** — cada usuario con su terminal; si de 20 conectados 17 están pensando, la CPU atiende por turnos a los 3 que piden. Primer sistema: **CTSS** (MIT). 🔗 Es el origen de Round Robin y de la planificación interactiva [[u2-rr]].
  - **MULTICS** — "poder de cómputo como el servicio eléctrico". Primer sistema con memoria virtual y ligado dinámico.
  - **UNIX** — Ken Thompson, en una PDP-7. Se partió en System V y BSD → el IEEE creó **POSIX**. Después **MINIX** (Tanenbaum) y **Linux** (Torvalds).
- **Agujero 4: el usuario espera el resultado** — con lotes, el resultado llega horas después. Solución: tiempo compartido.
- **Agujero 5 (1980 a hoy, PC): ya no hay agujero** — la máquina es barata y el objetivo pasa a ser la comodidad de la persona. **CP/M** (Kildall), **MS-DOS** (Gates compra DOS por unos 75.000 dólares y lo vende incluido con el hardware), la **GUI** (Engelbart → Xerox PARC → Jobs: Lisa fracasa, Macintosh triunfa), **Windows** (entorno sobre DOS hasta Windows 95; NT es una reescritura de cero en 32 bits).
- 🧠 **"La ontogenia recapitula la filogenia"** — ideas descartadas que vuelven en otro contexto: ensamblador, monoprogramación y directorios de un solo nivel reaparecen en los sistemas embebidos y las tarjetas inteligentes.
- **Cuadro**: 1 máquina espera al programador → operadores; 2 espera al operador → lotes; 3 CPU espera al disco → multiprogramación + spooling; 4 usuario espera el resultado → tiempo compartido; 5 la máquina es barata → PC y GUI.

## Tema 8 — Tipos de sistemas operativos {#u1-tipos}

> 📖 cap. 1.4, págs. 33–37
> 📄 Repaso U1, pág. 30 — "Tema 8 — Tipos de sistemas operativos" (resumen condensado: pág. 51)

- **Los nueve tipos, del más grande al más chico**
  - **De mainframe** — lo que los distingue es la **capacidad de E/S**. Tres servicios: lotes, **procesamiento de transacciones** (muchos pedidos chicos) y tiempo compartido. Ej.: OS/390.
  - **De servidores** — varios usuarios por red, compartiendo hardware y software. Ej.: Solaris, FreeBSD, Linux, Windows Server.
  - **De multiprocesadores** — varias CPU en un sistema. 🔗 Desarrollado en la U2, tema 10 [[u2-multiprocesadores]].
  - **De computadoras personales** — buen soporte a un solo usuario.
  - **De bolsillo** — celulares y PDA (Symbian, Palm OS).
  - **Integrados** — controlan dispositivos que no se consideran computadoras; todo el software en ROM (QNX, VxWorks).
  - **De nodos sensores** — minúsculos, a batería, por radio (TinyOS).
  - **De tiempo real** — el tiempo es el parámetro clave.
  - **De tarjetas inteligentes** — un chip en una tarjeta, a veces con una sola función.
- **Tiempo real duro contra suave** {#u1-tiempo-real} — 📌 se toma.
  - **Duro** — la acción **debe** ocurrir en el instante exacto, sin excepción; garantías absolutas. Ej.: robot soldador, aeronáutica, control de procesos, aplicaciones militares.
  - **Suave** — es aceptable fallar muy ocasionalmente. Ej.: audio digital, multimedia, teléfonos digitales.
  - 🔗 En la U2 aparece la condición de planificabilidad Σ Cᵢ/Pᵢ ≤ 1 [[u2-tiempo-real]].
  - ❓ Sí: el "tiempo real duro" de la U1 es el mismo concepto que el "duro" de la planificación de tiempo real de la U2.
- ⚖️ **Integrado contra de bolsillo**: en el de bolsillo instalás apps de terceros → puede correr software no confiable → necesita protección. En el integrado todo está en ROM → **certeza de que nunca correrá software no confiable** → no necesita protección y el diseño se simplifica.

## Tema 9 — Estructuras de los sistemas operativos {#u1-estructuras}

> 📖 cap. 1.7, págs. 62–72
> 📄 Repaso U1, pág. 32 — "Tema 9 — Estructuras de los sistemas operativos" (resumen condensado: pág. 52)

- 🧠 **Las cinco estructuras responden a una sola pregunta: ¿quién corre en modo kernel?** Más cosas en el kernel = más rápido y más frágil; menos cosas = más seguro y más lento. Es el intercambio **rendimiento contra confiabilidad**.
- **1. Monolítica** — un solo binario enorme en modo kernel; cualquier procedimiento llama a cualquier otro. Por dentro: programa principal → procedimientos de servicio → procedimientos utilitarios. Rapidísima; un error en cualquier módulo tira todo. Es la más común (Linux).
  - **Módulos cargables** — Linux "hace trampa": pedazos de código (típicamente drivers) que se insertan y se quitan del kernel en caliente.
- **2. Por capas** — el sistema **THE** (6 capas: 0 asignación del procesador y multiprogramación, 1 memoria, 2 comunicación operador-proceso, 3 E/S, 4 programas de usuario, 5 el operador). **MULTICS** lo generalizó con **anillos** concéntricos.
  - ⚠️ **Las capas NO dan tolerancia a fallas**: todo sigue en modo kernel, y un driver que falla tumba el sistema igual que en la monolítica. Lo que mejora es la **claridad para depurar**. (Error de la clase y del cuestionario, parte B-b, 0/2.)
  - 🧠 **Estar ordenado no es estar protegido.** Frase para memorizar: *en capas todo sigue en modo kernel.* La tolerancia a fallas la da el microkernel, que saca los drivers afuera.
- **3. Microkernel** — solo el microkernel corre en modo kernel; los drivers y servidores son procesos de usuario. Un driver con errores no tumba el sistema: el SO lo detecta, lo mata y lo reinicia (**MINIX 3**).
  - Los drivers son la causa más frecuente de caídas (código de terceros).
  - **Mecanismo en el kernel, política en el espacio de usuario** {#u1-mecanismo-politica}. 🔗 La misma regla en planificación [[u2-politica]].
  - Costo: lo que en el monolítico es un CALL, acá es un **mensaje** entre procesos.
  - Un driver en modo usuario toca el hardware **pidiéndoselo al microkernel** por una llamada al sistema, y solo para los puertos de su dispositivo.
- **4. Cliente-servidor** — variación del microkernel: servidores y clientes comunicados por **paso de mensajes**; el cliente no sabe si el servidor está en la misma máquina o en la red. Base de los sistemas distribuidos (U8). 🔗 [[u2-mensajes]].
  - ⚠️ **No confundir la estructura del SO con la arquitectura de una aplicación** (tu app que le manda SQL a un motor). Y no elegir cliente-servidor para algo sensible a la latencia: es el más lento.
- **5. Máquinas virtuales** — el monitor separa multiprogramación y máquina extendida: ofrece **copias exactas del hardware**, con modo kernel, modo usuario e interrupciones (VM/370 de IBM).
  - **Hipervisor tipo 1** — corre **directamente sobre el hardware** (VM/370).
  - **Hipervisor tipo 2** — corre como **programa de usuario sobre un SO anfitrión** (VirtualBox sobre Windows).
  - ❓ **El SO de una PC común no es "tipo 1"**: no es un hipervisor. Tipo 1 y tipo 2 clasifican **hipervisores**, no sistemas operativos.
  - **JVM** — una arquitectura definida por software, con un intérprete de **código byte**: por eso un `.class` corre en cualquier máquina con JVM.
  - ❓ **La JVM no es como un `venv` de Python**: el venv solo aísla paquetes; la JVM ejecuta un código máquina propio (el código byte).
  - **Exokernel** — lo opuesto: en vez de copiar la máquina, le da a cada usuario un **subconjunto de los recursos reales**, y se ahorra la capa de traducción.
- **Comparación final** — monolítica: todo el SO en kernel, rendimiento, un error tumba todo (Linux). Capas: todo en kernel ordenado, claridad (THE, MULTICS). Microkernel: solo el microkernel, confiabilidad, lento (MINIX 3, QNX). Cliente-servidor: microkernel + mensajes, se extiende a la red, latencia. Máquinas virtuales: el hipervisor, aislamiento total, sobrecarga.
- 🧠 **Para elegir: ¿qué me duele más perder?** Rendimiento → monolítica; confiabilidad → microkernel. En tiempo real duro casi siempre microkernel (QNX en aviónica, medicina y autos).
- 🔗 **Es el mismo intercambio que hilos contra procesos**: Chrome eligió "procesos" como quien elige microkernel [[u2-hilos]].

## Lo que más se toma de la U1 {#u1-examen}

> 📄 Repaso U1, pág. 37 — "Cierre de la Unidad 1 › Lo que más se toma de esta unidad" (resumen condensado: pág. 55)

- **Casi seguro que cae**
  - `strace -o salida.txt ls -la` [[u1-strace]].
  - Comandos de las cartillas: `ls -l /dev | grep '^c'` (dispositivos de carácter; `^b` de bloque), `pgrep firefox` o `ps -ef | grep firefox` (PID), `vmstat` (columna `id` = % de CPU inactiva), `free -h` o `cat /proc/meminfo` (RAM), `lsblk -f` (dispositivos de bloque y espacio), `cat /etc/fstab` (tamaño de bloque de una partición ext4), `kill -STOP PID` / `kill -CONT PID` (suspender y reanudar), `iostat` (E/S).
  - INT 21h: completar el código para mostrar una cadena (AH = 09h, cadena con $, DS:DX) [[u1-int21]].
- **Aparece seguido** — las tres formas de E/S y cuál conviene; modo kernel contra usuario y la instrucción privilegiada; lotes contra multiprogramación (V/F justificado); tiempo real duro contra suave.
- **Suele ser desarrollo** — las cinco estructuras y su intercambio; la historia y por qué aparece cada invento.

# U2 — Procesos, hilos, concurrencia y planificación {#u2}

> 📖 Tanenbaum, cap. 2 completo (págs. 83–168) + cap. 8.1 (págs. 526–548) + apunte de la cátedra
> 📄 Repaso U2, 168 págs. — mapa de la unidad en la pág. 1; cierre en la pág. 167

La unidad es una sola historia en tres actos. **Acto 1 — ¿qué ejecuta el sistema?**: proceso → estados y BCP → hilos → implementación de hilos. **Acto 2 — ¿cómo evitamos que se pisen?**: condiciones de carrera → exclusión mutua con espera ocupada → sin espera ocupada (semáforos, mutexes, monitores, mensajes). **Acto 3 — ¿a quién le toca?**: planificación → problemas clásicos → multiprocesadores.

## Tema 1 — Qué es un proceso {#u2-proceso}

> 📖 cap. 2.1.1 a 2.1.4, págs. 84–90
> 📄 Repaso U2, pág. 1 — "Tema 1 — Qué es un proceso"

- **Proceso** — *"una instancia de un programa en ejecución, incluyendo los valores actuales del contador de programa, los registros y las variables"*.
  - 🧠 **La torta del libro**: la receta es el **programa**, los ingredientes son los **datos**, el informático cocinando es el **proceso** y él mismo es la **CPU**. Si el hijo se corta, anota en qué paso estaba (el **estado**), sigue otra receta (primeros auxilios) y después vuelve a la torta donde la dejó.
  - ⚖️ **Programa contra proceso**: el programa es **pasivo** (un archivo en el disco, no cambia); el proceso es **activo** (tiene estado y el estado cambia). **Varios procesos pueden correr el mismo programa.**
  - ❓ Sí: lo que ocupa RAM es el **proceso**; el **programa** está en el disco.
  - 📌 Tres ventanas del mismo editor = **1 programa y 3 procesos**. Comparten el **código**; cada uno tiene su PID, su espacio de direcciones, sus variables, su PC, su pila, sus registros y sus archivos abiertos.
- **Pseudoparalelismo** {#u2-pseudoparalelismo} — *"en cualquier instante la CPU está ejecutando sólo un proceso"*; conmuta cada décimas o centésimas de milisegundo y eso da la **ilusión** de paralelismo.
  - ⚖️ **Pseudoparalelismo contra paralelismo real**: la ilusión producida por conmutación rápida sobre **una** CPU, contra dos o más CPU ejecutando **en el mismo instante**.
  - 📌 50 procesos en un solo núcleo es un sistema **concurrente**, no **paralelo**. 🔗 El paralelismo real es el tema 10 [[u2-multiprocesadores]].
- **Los 4 eventos que crean procesos**
  1. El arranque del sistema.
  2. Una llamada al sistema de creación hecha por otro proceso (la más común).
  3. Una petición del usuario (un comando, un doble clic).
  4. El inicio de un trabajo por lotes.
  - **Demonio** — proceso de segundo plano que arranca con el sistema (correo, web, impresión).
  - ❓ El evento 2 quiere decir que un proceso que ya está corriendo ejecuta `fork` (que es una llamada al sistema, o sea un TRAP) 🔗 [[u1-trap]].
- **fork y execve** {#u2-fork}
  - **`fork()`** — **duplica** el proceso: el hijo es un clon con la **misma imagen de memoria, las mismas cadenas de entorno y los mismos archivos abiertos**.
  - **`execve()`** — **reemplaza** la imagen del proceso por otro programa.
  - ⚖️ **UNIX contra Windows**: en UNIX son **dos llamadas separadas** (fork + execve); en Windows, `CreateProcess` hace las dos cosas en **una sola llamada** con más de 10 parámetros.
  - 🧠 **El valor de retorno de fork**: al **padre** le devuelve el **PID del hijo** (> 0); al **hijo** le devuelve **0**; si falla devuelve **−1**. El código es idéntico en los dos: lo único que los distingue es ese número.
  - 🔢 **fork + execve, y la redirección del shell** (`ls -la > salida.txt`)
    1. El shell hace `fork()` y se crea el hijo.
    2. En el hijo: `close(1)` cierra la salida estándar.
    3. `open("salida.txt")` → el SO le asigna el descriptor libre más bajo, que es el **1**.
    4. `execve("ls")` → `ls` escribe en el fd 1 como siempre, pero el fd 1 ahora es el archivo.
    - Por eso fork y exec están separados: entre los dos, el hijo puede acomodar sus descriptores.
  - ❓ **Después de fork, ¿son espacios de memoria distintos?** Sí: el hijo tiene **su propio** espacio de direcciones, que empieza como copia del padre. Lo que escribe uno no lo ve el otro (en la práctica se comparte el código de solo lectura o se copia recién al escribir).
  - 🧠 **n fork seguidos sin `if` = 2ⁿ procesos.** Cada fork **duplica todo lo que hay**, porque el hijo arranca justo después del fork que lo creó y también ejecuta los siguientes.
    - ⚠️ **Contesté 4 para tres fork; son 8** (7 hijos + el original). El fork no suma uno: multiplica por dos.
    - 📌 Con un `if (fork() == 0) { fork(); }` ya no es 2ⁿ: hay que seguir el árbol rama por rama.
- **Las 4 razones de terminación**
  - **Voluntarias** — 1 salida normal (`exit`, `ExitProcess`); 2 salida por error (por ejemplo, compilar un archivo que no existe).
  - **Involuntarias** — 3 error fatal (instrucción ilegal, división por cero, memoria inexistente); 4 eliminado por otro (`kill`, `TerminateProcess`).
- **Jerarquía de procesos** — en **UNIX** hay un **árbol** real con **init** como raíz (init hace un fork por cada terminal; un proceso no puede desheredar a sus hijos; `pstree` lo dibuja). En **Windows no hay jerarquía**: el padre recibe un **token** para controlar al hijo, pero puede pasárselo a otro.

## Tema 2 — Estados del proceso y el BCP {#u2-estados}

> 📖 cap. 2.1.5 y 2.1.6, págs. 90–93 (fig. 2-2 y fig. 2-5)
> 📄 Repaso U2, pág. 5 — "Tema 2 — Estados del proceso y el BCP"

- **Los tres estados**
  - **En ejecución** — está usando la CPU en este instante.
  - **Listo** (preparado) — es ejecutable; solo le falta la CPU.
  - **Bloqueado** — no puede continuar hasta que ocurra un evento externo, **aunque la CPU esté libre**.
  - 🧠 **La guardia del hospital**: en el consultorio (ejecución), en la sala de espera (listo), en el laboratorio esperando un análisis (bloqueado): aunque el médico esté libre, no lo pueden atender.
  - ⚖️ **Listo contra bloqueado**: listo = *podría*, solo le falta el turno; bloqueado = *no puede* por lógica, le falta un dato.
- **Las 4 transiciones y quién provoca cada una** {#u2-transiciones}
  1. **Ejecución → Bloqueado** — la provoca **el propio proceso**: pidió algo que no está.
  2. **Ejecución → Listo** — la provoca **el planificador**: se acabó el quantum o llegó alguien mejor.
  3. **Listo → Ejecución** — la provoca **el planificador**: le toca.
  4. **Bloqueado → Listo** — la provoca **un evento externo**: llegó el dato (una interrupción).
  - 📌 **No existe Bloqueado → Ejecución.** Cuando llega el dato, el proceso pasa a LISTO y espera su turno: **④ y después ③, nunca una sola transición.**
  - 📌 **Tampoco existe Listo → Bloqueado**: para bloquearse hay que *pedir* algo, y para pedir hay que estar ejecutándose.
  - 🧠 **Transición** = **un** solo cambio de estado (una flecha). En una secuencia hay **una transición menos** que estados visitados.
  - 🧠 El que se bloquea **actúa** (①); el que se desbloquea **es actuado** (④).
  - ⚠️ **Dije que "el proceso bloqueado hace una interrupción"**. No: un proceso bloqueado no puede hacer nada. La interrupción la genera **el controlador del dispositivo** (hardware) [[u1-seq-interrupcion]].
  - ⚠️ **Fin de quantum → LISTO, nunca BLOQUEADO.** Lo decide el planificador. Pasar a BLOQUEADO lo decide el proceso, pidiendo algo que no tiene. (Error que repetí en la U2 dos veces: en la inversión de prioridades y en la respuesta del 10.4.)
  - 📌 Un proceso de más prioridad que se desbloquea **no salta** directo a ejecución: el planificador aplica ② al actual y ③ al desbloqueado (dos transiciones), y en un sistema **no apropiativo** ni siquiera eso.
  - ❓ **¿Para qué se genera la interrupción si hay 6 procesos listos antes?** La interrupción no es para que lo atiendan ya: es para que el manejador lo pase de BLOQUEADO a LISTO (④). Después decide el planificador.
- 🔢 **Seguir un proceso que lee del disco**
  1. P está EN EJECUCIÓN.
  2. P hace `read()`; los datos hay que ir a buscarlos al disco.
  3. ① El SO lo pasa a BLOQUEADO y le pide al driver que inicie la operación.
  4. ③ El planificador elige a Q (que estaba LISTO). La CPU no queda ociosa: **eso es la multiprogramación** 🔗 [[u1-historia]].
  5. El disco termina y genera una **interrupción**: ④ el manejador pasa a P a LISTO. **P todavía no se ejecuta.**
  6. ③ Cuando el planificador lo decide, P vuelve a EJECUCIÓN y sigue después del `read()`.
  - Desde adentro, P cree que el `read()` tardó todo eso; pero una parte fue **espera de disco** (bloqueado) y otra **espera de CPU** (listo).
- **BCP (bloque de control de proceso)** {#u2-bcp} — cada entrada de la **tabla de procesos** (un arreglo con una entrada por proceso). Guarda todo lo necesario para reanudar al proceso como si nunca se hubiera detenido.
  - **Administración de procesos** — registros, contador de programa, PSW, apuntador de pila, **estado**, prioridad, PID, PPID, tiempo de CPU usado, señales.
  - **Administración de memoria** — apuntadores a los segmentos de texto, datos y pila.
  - **Administración de archivos** — directorio raíz, directorio de trabajo, **descriptores de archivos**, UID y GID.
  - 🔗 Los tres primeros campos (registros, PC, PSW) son los de la U1: el SO tiene que conocerlos **para guardarlos y restaurarlos** [[u1-cpu]].
  - ⚖️ **PSW contra campo estado**: el PSW es un registro del hardware que se *guarda* en el BCP; el estado (ejecución/listo/bloqueado) es un dato del SO.
  - ❓ **El BCP es del proceso**; cada hilo tiene además su propia entrada en una tabla de hilos con su PC, registros, pila y estado. El diagrama de estados vale igual para los hilos [[u2-hilos]].
  - **Descriptor de archivo (fd)** — un número, índice en la tabla de descriptores del proceso (el ticket del guardarropa). Los **0, 1 y 2** (entrada, salida y error estándar) están siempre abiertos. `ls -la /proc/PID/fd` lista esa tabla.
- 🔢 **Manejo de una interrupción y cambio de contexto** (fig. 2-5) {#u2-seq-interrupcion-so}
  1. El **hardware** apila el contador de programa, el PSW, etc.
  2. El **hardware** carga el nuevo contador de programa desde el **vector de interrupciones**.
  3. Una rutina en **ensamblador** guarda los registros (en el BCP del proceso actual).
  4. La rutina en ensamblador establece la nueva pila.
  5. Se ejecuta el servicio de interrupciones en **C** (por lo general lee y guarda la entrada en un búfer).
  6. El **planificador** decide qué proceso se ejecuta a continuación.
  7. El procedimiento en C regresa al código en ensamblador.
  8. La rutina en ensamblador **inicia el nuevo proceso actual** (carga sus registros y su mapa de memoria).
  - 🧠 **"Esto es todo lo que hace el hardware"**: los pasos 1 y 2. Del 3 en adelante es software.
  - 📌 Guardar los registros y cambiar la pila **no se puede escribir en C**: por eso esa parte es ensamblador.
  - **El cambio de contexto no es gratis**: pasar a modo kernel, guardar y restaurar registros, cambiar el mapa de memoria y muchas veces **invalidar la caché**. 🔗 Es lo que hace que el tamaño del quantum sea un problema real [[u2-rr]].
  - ❓ ⚖️ **Planificador contra manejador de interrupciones**: el manejador *atiende el evento* (pasa a alguien a LISTO); el planificador *decide quién usa la CPU* después. Son partes distintas del SO, y los dos corren en modo kernel.
  - ❓ ⚖️ **SO, CPU y planificador son cosas distintas**: la CPU es el hardware que ejecuta; el SO es el software que administra; el planificador es **una parte del SO** que elige el próximo proceso.
- **Comandos de la cátedra** — `ps -ef` (UID, PID, PPID, C, STIME, TTY, TIME, CMD); `pstree`; `top`/`htop` (columna S = estado); `pgrep firefox`; `cat /proc/PID/status` (nombre, estado, PID, PPID, memoria, cantidad de hilos: es **asomarse al BCP**); `ls -la /proc/PID/fd`; `kill -STOP PID` (suspende) y `kill -CONT PID` (reanuda).

## Tema 3 — Hilos: el modelo clásico {#u2-hilos}

> 📖 cap. 2.2.1 y 2.2.2, págs. 95–104
> 📄 Repaso U2, pág. 9 — "Tema 3 — Hilos: el modelo clásico"

- 🧠 **El restaurante**: una cocina (ingredientes, ollas, heladera) con tres cocineros adentro. Comparten la cocina entera, sin paredes, a propósito.
- 🧠 **El proceso AGRUPA recursos; el hilo EJECUTA.** Al hilo también se lo llama **proceso ligero**.
- **La tabla que más se toma** {#u2-tabla-hilos}
  - **Por proceso (compartido por todos sus hilos)** — espacio de direcciones, variables globales, archivos abiertos, procesos hijos, alarmas pendientes, señales y manejadores de señales, información contable.
  - **Por hilo (propio de cada uno)** — **contador de programa, registros, pila y estado**. Solo 4 cosas.
  - 🧠 Lo propio del hilo es **"dónde voy en la ejecución"**; lo del proceso es **"con qué trabajo"**.
- **La pila** {#u2-pila} — zona de memoria **LIFO** (el último que entra es el primero que sale). Por cada procedimiento activo guarda un **marco de pila**: la **dirección de retorno**, los **parámetros** y las **variables locales**. El registro SP apunta al tope [[u1-cpu]].
  - Organización de la memoria de un proceso, de arriba abajo: **pila** (crece hacia abajo), espacio libre, **heap** (crece hacia arriba: malloc, new), **datos** (variables globales), **texto** (el código).
  - 📌 **Por qué cada hilo necesita su propia pila**: cada uno tiene un historial de llamadas distinto. Con una pila compartida, el `return` de un hilo desapilaría el marco del otro. 🔗 Es la pila del CALL/RET de la U1 [[u1-llamadas]].
- **No hay protección entre hilos** — un hilo puede leer, escribir o borrar la pila de otro, y es **intencional**: son del mismo usuario y cooperan. El precio: si uno corrompe memoria, **cae todo el proceso**.
  - 📌 `close(fd)` en un hilo: el descriptor es del proceso, así que **desaparece para todos**; si otro hilo estaba leyendo, su `read()` falla. Con procesos separados, cada uno tiene su tabla de descriptores.
  - 🧠 **Compartir ≠ coordinarse**: compartir lo hace el sistema gratis; coordinarse lo escribe el programador. Compartir sin coordinarse produce **condiciones de carrera** [[u2-carreras]].
- **Las 4 razones para usar hilos**
  1. Varias actividades a la vez y algunas se bloquean: hilos secuenciales simplifican la programación.
  2. Comparten el espacio de direcciones y los datos.
  3. Son más ligeros: se crean de 10 a 100 veces más rápido.
  4. Permiten traslapar cálculo y E/S, y con varias CPU dan paralelismo real.
- **Ejemplo del procesador de palabras** — un hilo interactúa con el usuario, otro reformatea en segundo plano, otro respalda a disco. Con procesos no compartirían el documento; con un solo hilo tendrías que esperar el reformateo.
- **Ejemplo del servidor web** — un **despachador** recibe pedidos y los pasa a **hilos trabajadores**, que comparten la caché de páginas.
  - **Las tres formas de construirlo** — **hilos**: paralelismo + llamadas con bloqueo (programación simple y buen rendimiento); **un solo hilo**: sin paralelismo + llamadas con bloqueo (simple pero lento); **máquina de estados finitos**: paralelismo + llamadas **sin** bloqueo (rápido pero muy difícil de programar).
  - 🧠 *Los hilos combinan paralelismo con llamadas al sistema con bloqueo.*
- **Llamadas de hilos** — `thread_create`, `thread_exit`, `thread_join` (espera a que otro termine), `thread_yield` (cede la CPU a otro hilo). Los hilos tienen los mismos estados que los procesos.
  - 🧠 **`thread_yield` existe porque dentro de un proceso no hay interrupciones de reloj**: los hilos de usuario tienen que cederse la CPU voluntariamente [[u2-impl-hilos]].
- **Complicaciones** — `fork` en un proceso multihilo (¿el hijo hereda todos los hilos?); variables globales como `errno` que dos hilos pisan; bibliotecas no reentrantes; las **señales** van a procesos, no a hilos; varias pilas que el kernel no administra si no sabe que hay hilos.
- ⚖️ **Por qué Chrome usa un proceso por pestaña** — ① **aislamiento de fallas** (una pestaña que crashea no tira el navegador); ② **protección de memoria** (una pestaña maliciosa no puede leer la del homebanking). Paga más memoria a propósito.
  - 🔗 **Es el mismo intercambio que monolítico contra microkernel** [[u1-estructuras]], y vuelve con memoria compartida contra paso de mensajes [[u2-mensajes]].

## Tema 4 — Implementación de hilos {#u2-impl-hilos}

> 📖 cap. 2.2.4 a 2.2.8, págs. 106–114
> 📄 Repaso U2, pág. 17 — "Tema 4 — Implementación de hilos"

- 🧠 **La pregunta que define todo: ¿el kernel sabe que existen los hilos?**
- **A. Hilos en el espacio de usuario** {#u2-hilos-usuario} — el kernel no sabe nada; cada proceso tiene su **tabla de hilos** y un **sistema en tiempo de ejecución** (una biblioteca) que los administra.
  - **Ventajas** — funcionan en un SO que no tiene hilos; conmutar es **rapidísimo** (sin TRAP, sin cambio de contexto, sin vaciar la caché); cada proceso puede tener **su propio algoritmo de planificación**; escalan mejor.
  - **Desventajas**
    - **Una llamada al sistema bloqueante bloquea a TODO el proceso**: el kernel solo bloquea lo que conoce, y conoce el proceso. Parche: **envolturas** que preguntan antes con `select`.
    - Un **fallo de página** también bloquea al proceso entero.
    - **No hay interrupciones de reloj dentro del proceso**: un hilo que no llama a `thread_yield` no cede nunca.
    - 📌 **La paradoja**: los programadores quieren hilos justamente en las aplicaciones que hacen muchas llamadas bloqueantes, que es donde los hilos de usuario funcionan peor.
  - ❓ **Sí tienen planificador**: es el del sistema en tiempo de ejecución, dentro del proceso. Lo que no tienen es **reloj** que lo dispare.
  - ⚠️ **Atribuí a "otro espacio de memoria" que un hilo egoísta no afecte a otros procesos.** La razón correcta: **el kernel sí tiene interrupciones de reloj** (para los procesos).
- **B. Hilos en el kernel** {#u2-hilos-kernel} — el kernel tiene una **tabla de hilos** global y los conoce uno por uno.
  - Si un hilo se bloquea, el kernel corre **otro hilo** (del mismo proceso o de otro). Un fallo de página tampoco detiene al resto.
  - ❓ **No hacen falta llamadas sin bloqueo ni envolturas**: como el kernel ve cada hilo, una llamada bloqueante bloquea solo a ese hilo.
  - Costo: crear, destruir y conmutar son **llamadas al sistema** (más caras). Mitigación: **reciclar hilos**.
  - Problemas que no resuelve: qué hacer con los hilos en un `fork` y quién atiende una **señal**.
- **Comparación (la tabla que cae)** — usuario: el kernel no los ve, conmutación rapidísima, una llamada bloqueante bloquea todo, sin reloj interno, planificación propia. Kernel: el kernel los ve, conmutación cara, solo se bloquea ese hilo, el kernel los reparte.
- **C. Implementación híbrida (M:N)** {#u2-hibrida} — varios hilos de usuario multiplexados sobre algunos hilos de kernel.
  - ⚠️ **Mi objeción, correcta**: con 1 hilo de kernel es igual a hilos de usuario puros (**N:1**), y con tantos hilos de kernel como de usuario es igual a hilos de kernel puros (**1:1**). Esos son los **extremos**; la híbrida es **M:N**, el punto intermedio.
  - 🧠 **Hilos de usuario = cuántas tareas lógicas querés (miles); hilos de kernel = cuánto paralelismo real podés tener (≈ cantidad de núcleos).** Ejemplo: 1000 hilos de usuario sobre 4 de kernel.
  - 🧠 **Lo que se bloquea no es un grupo de hilos: es un ASIENTO.** Si un hilo de usuario se bloquea en una llamada, se pierde **un hilo de kernel de N** (capacidad de ejecución); ningún otro hilo de usuario queda atrapado. Los asientos se asignan dinámicamente.
  - El hilo de kernel no "encapsula" hilos de usuario: es un **vehículo** en el que se montan de a uno.
- **Activaciones del planificador** (Anderson) — imitan a los hilos de kernel con el rendimiento de los de usuario: el kernel asigna **procesadores virtuales** a cada proceso y, cuando un hilo se bloquea, avisa al sistema en tiempo de ejecución con una **llamada ascendente (upcall)**. Objeción: **viola el modelo de capas** (una capa inferior llama a una superior).
- **Hilos emergentes** — la llegada de un **mensaje** (por ejemplo, un pedido por la red) crea un hilo nuevo para atenderlo. Como no tienen historia que restaurar, se crean rapidísimo. Si corren en el kernel son más rápidos, pero un error es más peligroso.
  - ❓ Un pedido HTTP con un JSON a un endpoint es un buen ejemplo del "mensaje" que dispara un hilo emergente.
- 🔗 **La planificación de estos dos tipos de hilos** es el tema 8.6 [[u2-planif-hilos]].

## Tema 5 — Condiciones de carrera y regiones críticas {#u2-carreras}

> 📖 cap. 2.3.1 y 2.3.2, págs. 117–120 (figs. 2-21 y 2-22)
> 📄 Repaso U2, pág. 25 — "Tema 5 — Condiciones de carrera y regiones críticas"

- **Las 3 cuestiones de la comunicación entre procesos (IPC)** — 1 cómo pasarse información; 2 que no se interpongan (que dos no tomen lo mismo a la vez); 3 el orden correcto cuando hay dependencias. Las dos últimas valen igual para los hilos.
- **Condición de carrera** — dos o más procesos leen o escriben datos compartidos y **el resultado final depende del orden** en que se ejecutaron.
  - Son difíciles de depurar porque **casi siempre funciona**: el error aparece solo con una intercalación precisa.
  - 🔢 **Los dos cajeros** (la intuición de la clase) — una cuenta conjunta con $1000; dos personas sacan $600 al mismo tiempo en cajeros distintos.
    1. El cajero A lee el saldo: 1000.
    2. El cajero B lee el saldo: 1000.
    3. Los dos verifican "¿alcanza para 600?" → sí.
    4. A entrega 600 y escribe saldo 400; B entrega 600 y escribe saldo 400.
    - **Se entregaron $1200 de una cuenta que tenía $1000**, y el saldo final (400) es coherente con una sola de las dos operaciones. Nadie detectó un error.
  - 🧠 **El patrón de toda condición de carrera: leer → modificar → escribir, interrumpido en el medio.**
- 🔢 **El spooler de impresión** (el ejemplo del libro) {#u2-spooler}
  1. El directorio de spooler tiene ranuras numeradas; la variable compartida `in` indica la próxima libre (vale 7).
  2. A lee `in` = 7 y lo guarda en su variable local.
  3. **Interrupción de reloj**: el planificador pasa a B.
  4. B lee `in` = 7, pone su archivo en la ranura 7 y deja `in` = 8.
  5. Vuelve A: tiene guardado 7, pone su archivo en la ranura 7 (**pisa el de B**) y deja `in` = 8.
  6. El directorio quedó consistente, así que **nadie se entera**: el archivo de B no se imprime nunca.
- **Región crítica (sección crítica)** — la parte del programa donde un proceso accede a memoria compartida, archivos compartidos o cualquier recurso que pueda producir una condición de carrera.
- **Exclusión mutua** — la regla de que si uno está usando el recurso compartido, los demás no pueden usarlo a la vez.
  - ❓ ⚖️ **"¿La región crítica es la habitación y la exclusión mutua el candado?"** Casi. La región crítica es el **código** que usa el recurso (estar adentro del baño); la exclusión mutua es la **propiedad** de que haya uno por vez; el **candado** es el **mecanismo** que la implementa (temas 6 y 7).
  - ❓ **Recursos compartidos** — una variable global, un buffer, un archivo, una tabla del kernel, una impresora, una base de datos.
- **Las 4 condiciones de una buena solución** {#u2-cuatro-condiciones} (textuales, se toman)
  1. No puede haber **dos procesos a la vez** dentro de sus regiones críticas.
  2. No pueden hacerse **suposiciones sobre las velocidades ni sobre la cantidad de CPU**.
  3. Ningún proceso que se ejecute **fuera** de su región crítica puede **bloquear** a otros procesos.
  4. Ningún proceso tiene que **esperar para siempre** para entrar a su región crítica.
  - 🧠 **Para saber cuál viola un intento** (truco para el 6): preguntate quién bloquea a quién y si el que bloquea estaba usando la región crítica. **Si no la estaba usando, es la condición 3.**
  - ❓ **Si al que está en la región crítica se le acaba el quantum**: pasa a LISTO **sin salir** de la región; los que quieren entrar siguen sin poder (esperan o se bloquean), y los que no necesitan el recurso se ejecutan normalmente. **Perder la CPU no es salir de la región crítica.** 🔗 Es la semilla de la inversión de prioridades [[u2-inversion]].

## Tema 6 — Exclusión mutua con espera ocupada {#u2-espera-ocupada}

> 📖 cap. 2.3.3, págs. 120–125 (figs. 2-23, 2-24, 2-25 y 2-26)
> 📄 Repaso U2, pág. 29 — "Tema 6 — Exclusión mutua con espera ocupada"

- **Espera ocupada** — probar una variable en un ciclo continuo hasta que tenga cierto valor. **Gasta CPU sin avanzar.** Al candado que usa espera ocupada se lo llama **candado de giro (spin lock)**.
  - 🔗 Es la misma idea de la E/S programada de la U1: sondear sin parar [[u1-es-programada]].
- **✗ Solución 1 — Deshabilitar interrupciones** — cada proceso las deshabilita al entrar y las rehabilita al salir: sin interrupciones de reloj no hay conmutación.
  - Falla 1: es imprudente darle ese poder a un proceso de usuario (si nunca las rehabilita, se termina el sistema).
  - Falla 2: en un **multiprocesador** solo afecta a **la CPU que las deshabilitó**; las otras siguen entrando. Viola la **condición 2** (suposiciones sobre la cantidad de CPU).
  - Sí es útil **dentro del kernel**, por unas pocas instrucciones.
  - 🧠 **El reloj late siempre**: deshabilitar interrupciones no lo detiene, solo hace que la CPU no lo escuche. Así es como el SO le saca la CPU a un proceso (la interrupción de reloj llama al planificador).
  - 🧠 **El quantum es un contador que se descuenta en cada tic.** Con un reloj de 1 ms y un quantum de 50 ms hay 50 interrupciones de reloj, y **49 no cambian nada**: solo la última dispara la transición ②. Interrupción de reloj ≠ fin de quantum.
- **✗ Solución 2 — Variables de candado** — una variable compartida en 0 (libre) o 1 (ocupado). Falla porque **leer y escribir son dos pasos**: dos procesos pueden leer 0 antes de que alguno escriba 1. Es el mismo error del spooler. Viola la **condición 1**.
- **✗ Solución 3 — Alternancia estricta** — la variable `turno` dice a quién le toca; cada uno espera su turno y al salir se lo pasa al otro.
  - Falla: si un proceso es mucho más lento, el rápido queda esperando **aunque el lento esté fuera de su región crítica**. Viola la **condición 3**.
  - ⚠️ **Dije que violaba la condición 2; viola la 3.** El que bloquea no estaba usando la región crítica.
- **✅ Solución 4 — Peterson** (1981; reemplazó a la solución más compleja de **Dekker**) {#u2-peterson}
  - Código: `otro = 1 − proceso; interesado[proceso] = TRUE; turno = proceso; while (turno == proceso && interesado[otro] == TRUE) /* nada */;` y al salir `interesado[proceso] = FALSE;`.
  - **Dos variables**: `interesado[]` (quién quiere entrar) y `turno` (quién escribió último).
  - 🧠 **El último que escribe `turno` cede.** Como `turno` es **una sola variable**, no pueden estar esperando los dos.
  - 🧠 **Tabla de verdad de la condición de espera `(turno == yo Y interesado[otro])`**: de las 4 combinaciones, **solo una hace esperar** (las dos verdaderas).
  - 📌 **Lo que libera al que gira no es un cambio de `turno`**: es que el otro ponga `interesado[otro] = FALSE` al salir.
  - Sin competencia (el otro no está interesado), entra directo.
  - 🔗 **Peterson se inventó para sincronizar completamente por software**; TSL necesita un bus que se pueda bloquear [[u2-sinc-mp]].
- **✅ Solución 5 — La instrucción TSL** (hardware) {#u2-tsl}
  - **`TSL REGISTRO, CANDADO`** (Test and Set Lock) — lee el candado y lo copia al registro, y guarda un valor distinto de cero en el candado, **en una sola operación indivisible**.
  - Código: `entrar_region: TSL REGISTRO,CANDADO / CMP REGISTRO,#0 / JNE entrar_region / RET` y `salir_region: MOVE CANDADO,#0 / RET`.
  - 🧠 **Cómo se lee**: una etiqueta con `:` no es una instrucción; `CMP` compara y anota el resultado; `JNE` lee ese resultado y salta si no era igual. **`CMP` + `JNE` juntos son un `if`.**
  - 🧠 **Las dos rarezas**: TSL **escribe 1 siempre** (inofensivo si ya era 1), y lo que te dice si ganaste es el **valor VIEJO** que quedó en el registro. **El registro es "tu mano": privado de cada proceso.**
  - 🧠 Mi reformulación, correcta: *"es lo mismo que la variable candado, solo que esa se hacía en dos pasos y había un hueco; TSL usa el hardware para hacer los dos pasos en uno"*.
  - 📌 **TSL bloquea el BUS DE MEMORIA**, no "a las otras CPU": ninguna CPU puede acceder a la memoria hasta que termine. Deshabilitar interrupciones bloquea **una sola CPU**.
  - **XCHG** — alternativa de los Intel x86: intercambia atómicamente un registro con una posición de memoria.
  - ❓ **"El TSL siempre pone el mutex en 1, sin importar si ya estaba en 1"** — correcto; y si ya era 1, no cambia nada.
- **Peterson y TSL son correctos, pero las dos usan espera ocupada**: gastan CPU y producen el problema de fondo ↓.
- **Inversión de prioridades** {#u2-inversion}
  - **Escenario**: H (alta prioridad) y L (baja); el planificador ejecuta a H siempre que esté listo. L está en su región crítica y H pasa a LISTO (por ejemplo, termina su E/S). El planificador pasa a H a ejecución, y H empieza a girar esperando el candado. **L nunca vuelve a recibir la CPU, así que nunca sale de su región crítica: H gira para siempre.**
  - 🧠 **Los 3 ingredientes**: prioridades estrictas + espera ocupada + el de baja prioridad tiene el recurso que necesita el de alta.
  - 🧠 **La oficina con UNA SOLA silla** (la CPU) y una llave (el candado): *"para hacer cualquier cosa —incluso devolver la llave— hay que estar sentado"*.
  - 🧠 **La frase que lo cierra**: *"para liberar el candado, L tiene que EJECUTAR `candado = 0`, y para ejecutar cualquier instrucción necesita la CPU"*.
  - 🧠 **Separar dos columnas: quién tiene la CPU / quién tiene el candado.** La fila clave: **L está en LISTO pero con el candado agarrado.**
  - ⚠️ **Creía que "el de mayor prioridad nunca llega a ejecutarse".** Es al revés: **H consigue la CPU siempre; lo que no consigue es el candado.** La prioridad no falla: se respeta de más.
  - ⚠️ **Creía que al acabarse el quantum H "pasa a bloqueado".** No: fin de quantum → **LISTO**, y como H es el más prioritario el planificador **lo vuelve a elegir**. Con espera ocupada **ninguna de las 4 instrucciones de TSL es una llamada al sistema**, así que **H no tiene con qué bloquearse**.
  - ⚠️ **Tendí a culpar a TSL.** TSL garantiza exclusión mutua perfecta: **el culpable es la espera ocupada**, que le pasa igual a Peterson, a XCHG y a la variable candado.
  - 📌 **"Girar 1000 veces y después dormir un rato"** no lo resuelve del todo: no hay cómo elegir cuánto dormir sin suponer velocidades; se pierde la garantía de prioridad; se gastan igual 1000 vueltas; y con un tercer proceso M de prioridad media se vuelve a colgar (**dormir garantiza que H suelte la CPU, no que L la reciba**). 🧠 **Dormir por tiempo ≠ dormir por evento**; lo segundo es el semáforo [[u2-semaforos]].
  - **Herencia de prioridades** (complemento elaborado, no está en el libro) — el que tiene el candado hereda la prioridad del que lo espera. Caso real: el **Mars Pathfinder** (1997).
  - 🔗 **La misma anomalía vuelve en los multiprocesadores** (el spin lock al vencer el quantum) y se resuelve con la planificación inteligente [[u2-planif-mp]].
- **Apropiativa contra no apropiativa** (adelanto del tema 8) — **no apropiativa**: el proceso suelta la CPU solo cuando se bloquea o termina; **apropiativa**: el sistema se la puede sacar (por ejemplo, con la interrupción de reloj). 🔗 [[u2-planif-conceptos]].
- 🔗 **Regla general que sale de acá**: *nunca te quedes inactivo —ni girando ni dormido— con un recurso tomado que otro necesita para desbloquearte* [[u2-regla-candado]].

## Tema 7.1 — Dormir y despertar {#u2-sleep-wakeup}

> 📖 cap. 2.3.4, págs. 125–128 (fig. 2-27)
> 📄 Repaso U2, pág. 60 — "Tema 7.1 — Dormir y despertar (sleep y wakeup)"

- **`sleep()` y `wakeup(proceso)`** — **llamadas al sistema**: `sleep` bloquea a quien la llama hasta que otro lo despierte; `wakeup` despierta a un proceso. A diferencia de la espera ocupada, el que espera **no gasta CPU**.
- **Productor-consumidor (búfer limitado)** {#u2-prod-cons} — un búfer de N ranuras compartido; el productor pone elementos y el consumidor los saca. La variable compartida `cuenta` lleva cuántos hay. Si el búfer está lleno, el productor duerme; si está vacío, duerme el consumidor.
  - Código: el productor hace `if (cuenta == N) sleep(); insertar; cuenta++; if (cuenta == 1) wakeup(consumidor);` y el consumidor `if (cuenta == 0) sleep(); quitar; cuenta--; if (cuenta == N−1) wakeup(productor);`.
  - 🧠 `if (cuenta == 1) wakeup(consumidor)` se lee: *"si después de meter el mío hay 1, antes había 0, así que el consumidor debe estar dormido"*.
  - 🧠 **La panadería**: el panadero (productor) pone panes en la vitrina de 100 bandejas (el búfer); el vendedor (consumidor) los saca.
- 🔢 **La señal de despertar perdida** {#u2-wakeup-perdido}
  1. `cuenta` = 0 (búfer vacío).
  2. El consumidor lee `cuenta` = 0 y decide dormirse… pero **lo interrumpen antes de dormirse**. Está en LISTO.
  3. El productor inserta un elemento, `cuenta` = 1, y como vale 1 hace `wakeup(consumidor)`.
  4. **El consumidor no está dormido**: la señal se pierde (no se guarda en ningún lado).
  5. El consumidor vuelve, tiene guardado el 0 que leyó, y **se duerme**.
  6. El productor llena el búfer y también se duerme. **Los dos duermen para siempre.**
  - 🧠 **Las dos causas, separadas**: `cuenta` no está protegida (leer y dormirse son dos pasos, otra vez el hueco) **y** `wakeup` no tiene memoria.
  - **El parche: el bit de espera de despertar** (la "alcancía") — guarda un wakeup enviado a alguien que no estaba dormido. No escala: **un bit recuerda "pasó algo", no "pasaron 5 cosas"**. De ahí sale el semáforo.
  - ❓ **"Hilos" o "procesos" da igual acá**: el problema es el mismo para los dos.

## Tema 7.2 — Semáforos {#u2-semaforos}

> 📖 cap. 2.3.5, págs. 128–130 (fig. 2-28)
> 📄 Repaso U2, pág. 64 — "Tema 7.2 — Semáforos"

- **Semáforo** (Dijkstra, 1965) — una variable entera que **cuenta los despertares guardados**, con una cola de procesos bloqueados. Es la "alcancía con contador".
  - 🧠 **La lata de fichas**: `down` pide una ficha (si no hay, te dormís en la cola); `up` deja una ficha (y si hay alguien en la cola, lo despierta para que **complete su `down`**).
  - **`down(s)`** — si s > 0, la decrementa y sigue; si s = 0, el proceso se **bloquea** sin completar el down.
  - **`up(s)`** — incrementa s; si había procesos dormidos en ese semáforo, el sistema elige uno y lo despierta. **`up` nunca bloquea.**
  - 🧠 **`down` = pido una unidad del recurso y PUEDE bloquear; `up` = entrego una unidad y NUNCA bloquea.**
  - ⚠️ **Pensaba `up` y `down` como "sumar" y "restar"**, en vez de "entregar" y "pedir". **No hay forma de esperar con un `up`**, así que un `up` nunca puede servir para pedir lugar. **`vacias` y `llenas` cuentan recursos, no eventos.**
  - 🧠 **Un `up` sin destinatario SE GUARDA; un `wakeup` sin destinatario SE PIERDE.** {#u2-up-se-guarda}
  - ⚠️ Vocabulario: dije *"las llamadas perdidas acumuladas"*. Si se acumulan **no están perdidas**: están **guardadas**.
- **Atomicidad de `down` y `up`** — son **llamadas al sistema** y el SO **deshabilita las interrupciones** un instante mientras prueba y actualiza el semáforo; en un multiprocesador además protege el semáforo con **TSL o XCHG**.
  - 📌 **Eso no es espera ocupada**: la operación del semáforo dura microsegundos; la región crítica dura lo que dure.
  - ❓ ⚠️ **"Los semáforos usan TSL para bloquear el bus y que no haya interrupciones"** mezcla dos cosas: **deshabilitar interrupciones** protege en **una** CPU; **TSL** bloquea el **bus** para las **otras** CPU. Se usan las dos, cada una para lo suyo.
- **Productor-consumidor con tres semáforos** {#u2-tres-semaforos}
  - **`mutex = 1`** — exclusión mutua sobre el búfer (uso: **exclusión mutua**).
  - **`vacias = N`** — ranuras vacías (uso: **sincronización**).
  - **`llenas = 0`** — ranuras llenas (uso: **sincronización**).
  - **Productor**: producir; `down(&vacias)`; `down(&mutex)`; insertar; `up(&mutex)`; `up(&llenas)`.
  - **Consumidor**: `down(&llenas)`; `down(&mutex)`; quitar; `up(&mutex)`; `up(&vacias)`; consumir.
  - 🧠 **Invariante: `vacias + llenas = N`.** Cada uno consume de un semáforo y repone en el otro.
  - **Semáforo binario** — inicializado en 1 y usado por dos o más procesos para que uno solo entre a la región crítica.
  - 📌 **El orden de los `down` NO es decorativo**: si el productor hace `down(&mutex)` antes que `down(&vacias)` con el búfer lleno, **se duerme con el mutex puesto** y el consumidor nunca puede entrar a sacar: **interbloqueo**.
  - 🧠 **Regla: primero el `down` de sincronización, después el de exclusión mutua.**
  - 🔗 Es el primer caso de la regla del candado [[u2-regla-candado]].
  - ⚠️ El interbloqueo lo expliqué bien, pero dije que los dos quedaban "ocupando tiempo de CPU". **Bloqueado = fuera de la cola de listos: no consume ni un ciclo.**
  - ⚖️ **Espera ocupada contra interbloqueo**: espera ocupada = no avanza **y gasta CPU**; interbloqueo = no avanza **y NO gasta CPU**.
  - ❓ **Deadlock e interbloqueo son lo mismo** (la traducción). Se desarrolla en la U6.

## Tema 7.3 — Mutexes {#u2-mutex}

> 📖 cap. 2.3.6, págs. 130–134 (figs. 2-29 y 2-30)
> 📄 Repaso U2, pág. 69 — "Tema 7.3 — Mutexes"

- **Mutex** — versión simplificada del semáforo, **sin contador**: solo dos estados. Sirve para exclusión mutua.
  - 🧠 **El mutex es un semáforo al que le sacaron el contador** (no al revés: el semáforo no es "mutex + contador").
  - ⚖️ **Los números, al revés**: en el **mutex**, **0 = abierto** y distinto de 0 = cerrado; en el **semáforo**, 1 = **hay una ficha disponible**. (Mi observación del 29/10, correcta.)
  - **`mutex_lock`** — si está abierto, lo cierra y sigue; si está cerrado, el hilo espera. **`mutex_unlock`** — lo abre y, si había hilos esperando, uno puede entrar.
- **Implementación** (fig. 2-29) — `mutex_lock: TSL REGISTRO,MUTEX / CMP REGISTRO,#0 / JZE ok / CALL thread_yield / JMP mutex_lock / ok: RET` y `mutex_unlock: MOVE MUTEX,#0 / RET`.
  - 🧠 **Es igual a `enter_region` hasta la tercera instrucción**: cambia el `JNE` (girar) por **`CALL thread_yield`** (ceder). Con ese solo cambio **se cae la inversión de prioridades**.
  - ❓ **¿Quién ejecuta `thread_yield`?** **El hilo que quiere entrar y encuentra el mutex cerrado**: cede la CPU para que otro (quizás el que tiene el mutex) avance.
  - 🧠 **`thread_yield` no es una llamada al sistema**: es el planificador de hilos en espacio de usuario, sin TRAP ni modo kernel. Por eso el caso sin conflicto son 3 instrucciones y los mutexes de usuario son **baratos**.
  - ❓ **¿El bucle `JMP mutex_lock` es espera ocupada?** No: en cada vuelta **cede la CPU** (queda LISTO), en vez de quemar el quantum.
- **Los tres niveles de espera** {#u2-tres-esperas}
  - `enter_region` con TSL → **gira sin ceder** → el hilo queda **EN EJECUCIÓN** quemando quantum.
  - `mutex_lock` de usuario → **gira cediendo** → el hilo queda **LISTO** y vuelve a intentar.
  - Mutex con bloqueo real → **no gira, se encola** → el hilo queda **BLOQUEADO**.
  - 🧠 Son tres estados distintos del diagrama del tema 2. **Toda la unidad es la misma pregunta: cuando no podés avanzar, ¿en qué estado te quedás?** [[u2-estados]]
- **`mutex_trylock`** — intenta tomar el mutex y, si no puede, **devuelve un código de falla en vez de bloquear**.
- **Pthreads** — `pthread_mutex_init`, `_destroy`, `_lock`, `_trylock`, `_unlock`.
  - **Variables de condición** — `pthread_cond_wait` (bloquea hasta una señal), `pthread_cond_signal` (despierta a uno), `pthread_cond_broadcast` (despierta a todos).
  - 📌 **Las variables de condición NO tienen memoria**: una señal sin nadie esperando **se pierde** (como el `wakeup`). Por eso van siempre con un mutex.
  - 🧠 **`cond_wait` suelta el mutex atómicamente al dormirse**: si no, quedaría un hueco entre soltar y dormirse en el que se perdería la señal.
- 🧠 **Atomicidad no es "terminar antes de que llegue la interrupción": es que nadie pueda observar el estado intermedio.** Dos formas: **TSL/XCHG** (bloquea el bus: leer + escribir el candado) y **llamada al sistema** (el kernel deshabilita interrupciones: soltar + dormirse, `down`, `up`).
- **Agujeros del "no hay reloj entre hilos de usuario"** — en un **multiprocesador** el hilo hermano corre en paralelo, de verdad; y **Pthreads en Linux es 1:1** (hilos de kernel, con quantum propio), así que en la práctica te pueden desalojar en cualquier instrucción.
- **Mutex contra semáforo binario** — el mutex solo hace exclusión mutua; el semáforo además puede **contar** (un mutex no puede valer "quedan 3 ranuras").
  - **Complemento elaborado (no está en el libro)**: el mutex real tiene **dueño** (solo lo abre quien lo cerró) y eso habilita la herencia de prioridades. Linux implementa los mutexes con **futex** (gira un poco en usuario y baja al kernel solo si hay conflicto).

## Tema 7.4a — Monitores {#u2-monitores}

> 📖 cap. 2.3.7, págs. 134–140 (figs. 2-33, 2-34 y 2-35)
> 📄 Repaso U2, pág. 76 — "Tema 7.4a — Monitores"

- **Monitor** (Hoare 1974, Brinch Hansen 1975) — una colección de procedimientos, variables y estructuras de datos agrupados en un módulo. Los procesos pueden llamar a sus procedimientos, pero no tocar sus datos internos desde afuera.
  - 📌 **Es una construcción DEL LENGUAJE**: lo garantiza **el compilador**. *"Sólo puede haber un proceso activo en un monitor en cualquier instante."* (C no tiene monitores; el libro usa Pidgin Pascal.)
  - 🧠 **Niveles**: TSL → hardware; `down`/`up` → SO; monitor → compilador.
- **Variables de condición del monitor** — `wait(c)` bloquea al proceso **y lo saca del monitor** (deja entrar a otro); `signal(c)` despierta a uno que estaba esperando en `c`.
- **¿Qué pasa después del `signal`?**
  - **Hoare** — corre el **despertado** y el que señaló se suspende.
  - **Brinch Hansen** — el que hace `signal` **sale del monitor de inmediato**: `signal` tiene que ser la **última instrucción** del procedimiento.
  - **Tercera solución** — el que señala sigue, y el despertado compite cuando el otro sale.
  - 📌 **El libro adopta Brinch Hansen**, *"debido a que, en concepto, es más simple y también más fácil de implementar"*: con esa regla, **`signal` tiene que ser la última instrucción** del procedimiento de monitor.
  - Si hay varios esperando en la misma variable, `signal` revive a **uno solo**, el *"que determine el planificador del sistema"*.
  - Complemento elaborado: con **varios consumidores**, el `if cuenta = 1` de la fig. 2-34 se queda corto (pueden quedar dos dormidos y se señaliza a uno); ahí sería más correcto un `signal` incondicional.
- 📌 **Las variables de condición no son contadores**: la señal sin oyente **se pierde**, así que `wait` tiene que ir **antes** que `signal`.
- 🧠 **¿No es sleep/wakeup otra vez? No**: la exclusión mutua automática garantiza que el `wait` se complete antes de que el otro pueda hacer `signal` — *"al consumidor ni siquiera se le va a permitir entrar al monitor"*. **Tercera forma de atomicidad**: hardware / kernel / **el compilador impide que otro entre**.
- **Productor-consumidor con monitor** (fig. 2-34) — `insertar` hace `if cuenta = N then wait(lleno)` … `if cuenta = 1 then signal(vacio)`; `eliminar` hace `if cuenta = 0 then wait(vacio)` … `if cuenta = N−1 then signal(lleno)`.
  - 🔑 **La asimetría central del tema 7** {#u2-asimetria-signal}: el `signal` del monitor **se pierde** si no hay oyente → conviene condicionarlo (`if cuenta = 1`); el `up` del semáforo **se guarda** → va **siempre, sin condición** (condicionarlo rompe `vacias + llenas = N`).
  - ⚠️ **Invertí esa asimetría**: dije que con semáforos también habría que condicionar el `up`. Es al revés. Después la reformulé bien: *"el monitor se fija si hay alguien dormido; en el semáforo depende de los números"*.
  - ⚠️ **Creí que una señal perdida es siempre un error.** No: **señal perdida con alguien esperándola = desastre** (el wakeup perdido); **sin nadie esperando = trabajo al vacío**. El `if cuenta = 1` es una **optimización**, no una condición de correctitud.
  - 🧠 El `signal` le habla a **personas** (si no hay nadie dormido, no le habla a nadie); el `up` cuenta **cosas** (la ficha queda guardada).
- **Java** — `synchronized` en los métodos (exclusión mutua) y `wait`/`notify` como variables de condición.
- **Lo que el monitor no resuelve** — necesita un lenguaje que lo tenga, y como todo lo anterior **requiere memoria compartida**: no sirve entre máquinas.
- ❓ Mi reformulación del monitor ("ejecuta de manera automática y no deja entrar a otro") es correcta: la exclusión mutua la pone el compilador, no el programador.

## Tema 7.4b — Paso de mensajes y barreras {#u2-mensajes}

> 📖 cap. 2.3.8 y 2.3.9, págs. 140–145 (figs. 2-36 y 2-37)
> 📄 Repaso U2, pág. 85 — "Tema 7.4b — Paso de mensajes y barreras"

- **`send(destino, &mensaje)` y `receive(origen, &mensaje)`** — **llamadas al sistema** (como los semáforos; no son construcciones del lenguaje como los monitores). `receive` puede bloquear hasta que llegue un mensaje.
  - 📌 **No requieren memoria compartida**: es el único mecanismo que sirve entre máquinas distintas.
  - ⚠️ **Creí que exige procesos separados** y que no se puede usar entre hilos ni en una sola máquina. Al revés: **no NECESITA memoria compartida, pero funciona igual si la hay**; es el mecanismo **más general**. Si no se usa con memoria compartida es por el **costo de copiar**.
- **Problemas de diseño que los otros no tenían**
  - Mensajes perdidos → **acuse de recibo**.
  - Acuse perdido → mensaje duplicado → **números de secuencia**.
  - **Nomenclatura** de procesos y **autenticación** (¿con quién hablo de verdad?).
  - **Rendimiento**: *"copiar mensajes es siempre más lento que una operación con un semáforo o entrar a un monitor"*.
- **Productor-consumidor con N mensajes** (fig. 2-36) — el consumidor arranca mandando **N mensajes vacíos**; el productor toma un vacío, lo llena y lo devuelve.
  - 🧠 **El total de mensajes es constante = N**: el vacío es la ficha de `vacias` y el lleno la de `llenas`. Hacen **control de flujo** y dan **memoria acotada** (si no, el productor podría mandar 10.000 mensajes y el SO tendría que guardarlos todos).
  - Mi imagen de la "caja de transporte" era buena; me faltó la función (control de flujo).
- **Direccionamiento** — a **procesos** o a **buzones** (un lugar con capacidad para cierta cantidad de mensajes). El extremo sin búfer es el **rendezvous** (el `send` espera al `receive`). **MPI** es el estándar en cómputo paralelo.
- **Barreras** {#u2-barreras} — para **grupos** de procesos que avanzan por fases: el que llega a la barrera se bloquea hasta que **llega el último**.
  - 🔗 **El grupo avanza al ritmo del más lento**: la misma lógica del `make` paralelo y de las pandillas [[u2-planif-mp]].
- **El cuadro de las primitivas del tema 7** (las tres preguntas que lo resumen)
  - **¿Gira o se bloquea?** — giran: variable candado, alternancia estricta, Peterson, TSL/XCHG (deshabilitar interrupciones no gira, pero frena a todos los demás). Se bloquean: sleep/wakeup, semáforos, mutex (cede o se bloquea), monitores, mensajes, barreras.
  - **¿La señal se guarda o se pierde?** — se guarda: semáforo (`up`), mensajes (en el buzón). Se pierde: `wakeup`, `signal` del monitor, variable de condición de Pthreads.
  - **¿Necesita memoria compartida?** — todos sí, **menos el paso de mensajes**.
- ⚖️ **Memoria compartida contra paso de mensajes** — compartir es rápido pero peligroso; aislar es seguro pero caro. 🔗 [[u2-hilos]], [[u1-estructuras]] y los multiprocesadores basados en directorios, que internamente pasan mensajes [[u2-hw-mp]].

## Tema 8 — Planificación de la CPU ★ {#u2-planificacion}

> 📖 cap. 2.4, págs. 145–163 (figs. 2-38 a 2-43) + apunte de la cátedra (le dice **SJN** al SJF y **SRTN** al SRTF)
> 📄 Repaso U2, pág. 91 — "Tema 8.1 — Planificación: conceptos y métricas"

El tema que más puntos vale en los prácticos. Mapa del tema: 8.1 conceptos y métricas → 8.2 algoritmos por lotes → 8.3 interactivos → 8.4 tiempo real → 8.5 política contra mecanismo → 8.6 planificación de hilos.

### 8.1 — Conceptos y métricas {#u2-planif-conceptos}

> 📖 cap. 2.4.1, págs. 145–152 (figs. 2-38 y 2-39)
> 📄 Repaso U2, pág. 91 — "Tema 8.1 — Planificación: conceptos y métricas"

- **Planificador** — la parte del SO que elige qué proceso se ejecuta; usa un **algoritmo de planificación**. **Solo elige entre los LISTOS** [[u2-estados]].
  - Importa poco en una PC (casi siempre hay un solo proceso activo) y mucho en un servidor o una mainframe.
- **Conmutar no es gratis** — pasar a modo kernel, guardar el estado en el BCP, cambiar el mapa de memoria e **invalidar la caché** [[u2-seq-interrupcion-so]]. Por eso no se puede conmutar todo el tiempo.
- **Ráfagas** {#u2-rafagas} — un proceso alterna **ráfagas de CPU** (calcula) con **esperas de E/S**.
  - ❓ **Ráfaga** = el tramo de tiempo que el proceso usa la CPU sin parar, hasta que pide E/S (o hasta que lo sacan).
  - **Limitado a cálculos (CPU-bound)** — ráfagas de CPU **largas** y esperas de E/S poco frecuentes. Ej.: comprimir un video, multiplicar matrices.
  - **Limitado a E/S (I/O-bound)** — ráfagas de CPU **cortas** y esperas de E/S frecuentes. Ej.: un editor que espera teclas.
  - 📌 **El factor clave es la longitud de la ráfaga de CPU, NO la de la E/S.** *"Están limitados a la E/S debido a que no realizan muchos cálculos entre una petición de E/S y otra, no debido a que tengan peticiones de E/S en especial largas."*
  - ⚠️ **Cuando clasifiqué A (2 ms de CPU + 50 ms de disco) usé la E/S para justificar.** La columna de E/S no se mira nunca: es el distractor.
  - Copiar a la RAM de video **cuenta como cálculo**, no como E/S.
  - Con CPUs cada vez más rápidas, los procesos tienden a ser más **limitados a E/S**.
- **Cuándo hay que planificar**
  1. Al **crear** un proceso (¿corre el padre o el hijo?).
  2. Al **terminar** un proceso.
  3. Cuando un proceso se **bloquea** (E/S, semáforo, etc.).
  4. Cuando llega una **interrupción de E/S** (alguien pasó a LISTO).
  - Y, en los sistemas apropiativos, en cada **interrupción de reloj**.
  - ❓ Sí: cuando se acaba el quantum, la interrupción de reloj llama al planificador, que elige quién sigue.
- **Apropiativa contra no apropiativa** {#u2-apropiativa}
  - **No apropiativa** — el proceso corre hasta que se **bloquea** o **libera la CPU** voluntariamente. Sin reloj es la única opción.
  - **Apropiativa** — el proceso corre a lo sumo un tiempo fijo; al terminar ese tiempo, el planificador lo **suspende** (→ LISTO) y elige otro. Necesita una **interrupción de reloj**.
- **Las tres categorías de entornos** — **lotes** (sin usuarios esperando; se aceptan no apropiativos o con períodos largos), **interactivos** (hace falta apropiación), **tiempo real** (a veces no hace falta apropiación, porque los procesos saben que no pueden correr mucho).
- **Metas** (fig. 2-39)
  - **Todos los sistemas** — **equidad** (a cada uno su parte justa), **aplicación de políticas**, **balance** (todas las partes ocupadas).
  - **Lotes** — **rendimiento** (trabajos por hora), **tiempo de retorno** (minimizarlo), **utilización de la CPU** (mantenerla ocupada).
  - **Interactivos** — **tiempo de respuesta** (responder rápido), **proporcionalidad** (cumplir las expectativas del usuario).
  - **Tiempo real** — **cumplir los plazos**, **predictibilidad**.
- **Las métricas** {#u2-metricas} — lo que te hacen calcular.
  - **Tiempo de retorno = fin − llegada.** (La cátedra: "desde el envío hasta la terminación".)
  - **Tiempo de espera = retorno − ráfaga.** Sirve **siempre**, con o sin apropiación.
  - **Tiempo de respuesta = primer arranque − llegada.**
  - 📌 `inicio − llegada` como espera **solo sirve sin apropiación**.
  - 🧠 **Retorno = espera + ráfaga** (se suman, no compiten). **Respuesta ≤ espera ≤ retorno, siempre.**
  - 🧠 **La respuesta mide solo el primer tramo de espera; la espera mide todos los tramos.** Sin apropiación hay un solo tramo y coinciden; con RR o SRTF la respuesta es chica pero la espera crece.
  - ⚠️ El compañero que decía "la espera no puede ser 10 si esperó 12 como máximo" confundía retorno con espera: P3 llegó en 2, no en 0.
- 🔢 **Ejemplo resuelto de FCFS** — P1 (llega 0, ráfaga 8), P2 (1, 4), P3 (2, 2)
  1. Gantt: `P1[0-8] P2[8-12] P3[12-14]`.
  2. Retornos: P1 = 8 − 0 = 8; P2 = 12 − 1 = 11; P3 = 14 − 2 = 12 → **promedio 31/3 = 10,33**.
  3. Esperas (retorno − ráfaga): 0; 7; 10 → **promedio 17/3 = 5,67**.
  4. Respuestas: 0; 7; 10 (en FCFS coinciden con las esperas).
  - 🧠 **P3 necesitaba 2 de CPU y tardó 12 en salir**: ése es el defecto de FCFS y el motivo de todos los demás algoritmos.

### 8.2 — Algoritmos por lotes: FCFS, SJF y SRTF {#u2-lotes}

> 📖 cap. 2.4.2, págs. 152–154 (figs. 2-40 y 2-41)
> 📄 Repaso U2, pág. 97 — "Tema 8.2 — Algoritmos por lotes: FCFS, SJF y SRTF"

- **FCFS (primero en llegar, primero en ser atendido)** {#u2-fcfs} — **no apropiativo**, una sola cola de listos. Un proceso que se bloquea va **al final** de la cola cuando vuelve.
  - ❓ **FCFS = First Come, First Served.**
  - Ventaja: fácil de entender y programar (una lista ligada).
  - Desventaja (ejemplo del libro): un proceso limitado a cálculos que corre 1 s cada vez y muchos limitados a E/S que hacen 1000 lecturas de disco cada uno → cada uno de esos tarda **1000 s** en vez de 10 s con apropiación cada 10 ms. **El largo frena a los cortos** (efecto convoy).
- **SJF (el trabajo más corto primero)** {#u2-sjf} — **no apropiativo**; elige el de **ráfaga más corta**. La cátedra lo llama **SJN**.
  - 🔢 **Ejemplo del libro** (A=8, B=4, C=4, D=4, todos en t=0)
    1. En orden A, B, C, D: retornos 8, 12, 16, 20 → promedio **14**.
    2. SJF (B, C, D, A): retornos 4, 8, 12, 20 → promedio **11**.
  - 🧠 **"El primero pesa 4 veces"**: con 4 trabajos de duraciones a, b, c, d en ese orden, el retorno promedio es **(4a + 3b + 2c + d) / 4**. El primero lo esperan los cuatro (él incluido), por eso cuenta 4 veces; el último solo se cuenta a sí mismo. Para minimizar, el más corto va primero.
  - 📌 **SJF es óptimo SOLO cuando todos los trabajos están disponibles al mismo tiempo.** Contraejemplo del libro: A–E con 2, 4, 1, 1, 1 que llegan en 0, 0, 3, 3, 3. SJF hace A, B, C, D, E → promedio 4,6; hacer B, C, D, E, A da 4,4.
  - **Desventajas** — necesita conocer las ráfagas **de antemano** (un dato del futuro) y puede producir **inanición** del largo. 🔗 [[u2-spn]].
  - 🔢 **SJF con el juego de la clase** — P1 (0, 8), P2 (1, 4), P3 (2, 2): `P1[0-8] P3[8-10] P2[10-14]` → retorno promedio **9,67**, espera **5,00**. P3 bajó su retorno de 12 a 8, pero poco: **P1 llegó solo, ocupó los primeros 8 instantes y SJF no puede sacarlo.**
  - 🔢 **Ejemplo de la condición de SJF** — cuando no llegan juntos, SRTF le gana: `SJF: P1[0-5] P2[5-6]` → retorno 5,00 contra `SRTF: P1[0-1] P2[1-2] P1[2-6]` → **3,50**.
- **SRTF (menor tiempo restante a continuación)** {#u2-srtf} — versión **apropiativa** de SJF: si llega uno cuyo tiempo total es menor que **lo que le queda** al actual, lo desaloja. La cátedra lo llama **SRTN**.
  - 🔢 **SRTF con el juego de la clase** (verificado con el simulador)
    1. t = 0: solo P1 (le faltan 8) → corre P1.
    2. t = 1: llega P2 con 4; a P1 le faltan 7 → **P2 desaloja a P1**.
    3. t = 2: llega P3 con 2; a P2 le faltan 3 → **P3 desaloja a P2**.
    4. t = 4: P3 termina; quedan P2 (3) y P1 (7) → corre P2.
    5. t = 7: P2 termina → corre P1 hasta 14.
    - Gantt `P1[0-1] P2[1-2] P3[2-4] P2[4-7] P1[7-14]` → retorno promedio **7,33**, espera **2,67**, respuesta **0**.
    - **Comparación del mismo juego**: FCFS 10,33 / 5,67 · SJF 9,67 / 5,00 · SRTF 7,33 / 2,67 · RR q = 2 9,00 / 4,33 (retorno / espera).
  - En SRTF un proceso puede tener **respuesta 0 y espera mayor**: lo desalojan después de arrancar.
- **Desempate de la cátedra** — *entre un proceso que llega y otro que sale de ejecución, entra primero el que llega* a la cola.
- 🧠 **Ráfagas iguales y llegada simultánea** (A(0,3) y B(0,3)) → **FCFS, SJF, SRTF y RR con q = 3 dan lo mismo**: `A[0-3] B[3-6]`, respuesta de B = 3. Si un ejercicio da todas las ráfagas iguales, probablemente la respuesta es "dan lo mismo".
  - A en t = 3 **termina**, no se desaloja: no hay fin de quantum, hay fin de proceso.

### 8.3 — Round Robin {#u2-rr}

> 📖 cap. 2.4.3, págs. 154–155 (fig. 2-42)
> 📄 Repaso U2, pág. 100 — "Tema 8.3 — Round Robin"

- **Round Robin (turno circular)** — a cada proceso se le asigna un **quantum**; si al terminarlo sigue ejecutándose, se lo desaloja y va **al final** de la cola de listos; si se bloquea o termina antes, se conmuta en ese momento.
  - 🔗 Es el heredero del **tiempo compartido** de la tercera generación [[u1-historia]].
- 🔢 **Cómo resolver un RR en el examen**
  1. Ordenar por llegada y poner en la cola a los que llegan en t = 0.
  2. Ejecutar al primero de la cola durante min(quantum, lo que le queda).
  3. En el instante en que termina ese tramo, **primero** encolar a los que llegaron hasta ese instante y **después** al que sale (si no terminó) — desempate de la cátedra.
  4. Repetir hasta vaciar la cola; anotar fin, retorno, espera y respuesta de cada uno.
  5. Si te piden "la cola en el instante t", escribila **después** de aplicar el paso 3 en ese instante.
- 🔢 **Ejemplo con P1(0,8) P2(1,4) P3(2,2) y q = 2**
  1. `P1[0-2] P2[2-4] P3[4-6] P1[6-8] P2[8-10] P1[10-14]`.
  2. Retorno promedio **9,00**; espera promedio **4,33**; respuesta promedio **1,00**.
  - Con q = 1: retorno 9,33 y respuesta 0,33. Con q = 3: retorno 10,33 y respuesta 2,00. Con q = 4: retorno 9,67 y respuesta 3,00. **Con q = 8 queda `P1[0-8] P2[8-12] P3[12-14]`: idéntico a FCFS** (retorno 10,33, espera 5,67).
- **El problema del quantum** {#u2-quantum}
  - **Muy corto** → demasiadas conmutaciones y se **desperdicia CPU**. Ej.: quantum de 4 ms con conmutación de 1 ms → 1 / (4 + 1) = **20 %** de CPU perdida.
  - **Muy largo** → mala **respuesta** a las peticiones interactivas. Con quantum enorme, RR **degenera en FCFS**.
  - 🧠 Un quantum de **20 a 50 ms** suele ser un compromiso razonable.
  - 🧠 **(n − 1) · q** (complemento): con n procesos en la cola, el último espera como mucho (n − 1) quantums antes de tocar la CPU (sin contar las conmutaciones).
  - Mi respuesta, correcta: con 500 ms empeora el **tiempo de respuesta** (tirones); con 1 ms se **desperdicia CPU** en conmutaciones.

### 8.3b — Planificación por prioridades y múltiples colas {#u2-prioridades}

> 📖 cap. 2.4.3, págs. 155–158
> 📄 Repaso U2, pág. 104 — "Tema 8.3b — Planificación por prioridades"

- **Por prioridad** — a cada proceso se le asigna una prioridad y corre el **listo de mayor prioridad**.
  - **Estáticas** (las fija alguien de afuera: decanos, profesores, alumnos; o `nice` en UNIX) contra **dinámicas** (las ajusta el sistema).
  - **No apropiativa** contra **apropiativa** (el que llega con más prioridad desaloja al actual).
  - 🔢 **Ejemplo verificado**: L (llega 0, ráfaga 6, prioridad 3), M (2, 4, p2), H (4, 3, p1), con 1 = más prioritario.
    1. No apropiativa: `L[0-6] H[6-9] M[9-13]` → retorno 7,33, espera 3,00, respuesta 3,00.
    2. Apropiativa: `L[0-2] M[2-4] H[4-7] M[7-9] L[9-13]` → retorno 7,67, espera 3,33, respuesta 0.
- **El problema: inanición** — los de baja prioridad pueden no correr nunca.
  - **Soluciones** — bajar la prioridad del proceso en ejecución en cada pulso de reloj; darle un **quantum máximo**; subir la prioridad de los que esperan mucho (**envejecimiento de prioridad**).
  - 🔗 **Inanición + candado = inversión de prioridades** [[u2-inversion]]. Si el de prioridad 9 tiene el candado X y el de prioridad 1 lo pide, el más importante queda frenado por el menos importante. **En el parcial, nombrá las dos**: "inversión de prioridades causada por la inanición del proceso de prioridad baja".
- **Prioridad dinámica `1/f`** — f = fracción del último quantum que usó el proceso. Favorece a los limitados a E/S.
  - Ejemplo: usó 1 ms de un quantum de 50 → f = 1/50 → prioridad **50**; usó 25 ms → **2**; usó todo → **1**.
  - Ejemplo de la clase: un interactivo que usa 2 ms de 50 (f = 0,04) → **25**; uno de cálculo puro (f = 1) → **1**.
  - ❓ **"Cálculo puro"** = un proceso que solo calcula y nunca pide E/S: usa el quantum completo y siempre lo tienen que echar.
  - ⚠️ **Convención**: con `1/f`, **el número más grande es el más prioritario**, al revés de la cátedra (**1 = más prioritario**). **Declarar siempre la convención en la respuesta.** Lo que no cambia nunca: *poca CPU → favorecer; mucha CPU → castigar.*
  - ⚠️ El ejemplo de prioridades dinámicas del otro chat usa "número mayor = más prioridad" y una regla de ±1 por tic que **no está en el libro**.
- **Clases de prioridad** — se agrupan los procesos en clases; entre clases se usa prioridad y dentro de cada clase, Round Robin.
- **Múltiples colas** (CTSS) {#u2-multiples-colas} — conmutar era caro (había que pasar el proceso a disco), así que se convino dar quantums más largos a los procesos de cálculo: la clase más alta corre **1 quantum**, la siguiente **2**, la siguiente **4**, luego 8…; el que agota su cuota baja una clase.
  - 🔢 Un proceso que necesita 100 quantums corre 1, 2, 4, 8, 16, 32 y 64 → **7 intercambios** en vez de 100.
  - Se abusó: al apretar Enter en la terminal el proceso subía a la clase más alta, y un usuario descubrió que apretar Enter al azar cada pocos segundos aceleraba sus trabajos.

### 8.3c — Proceso más corto a continuación, garantizada, lotería y partes equitativas {#u2-otros-interactivos}

> 📖 cap. 2.4.3, págs. 158–160
> 📄 Repaso U2, pág. 110 — "Tema 8.3c — Más corto a continuación, garantizada, lotería y partes equitativas"

- **El proceso más corto a continuación (SPN)** {#u2-spn} — SJF para interactivos: como no se conoce la próxima ráfaga, se **estima** con las anteriores.
  - 🧠 **Estimación = a · T₀ + (1 − a) · T₁** (T₀ = estimación anterior, T₁ = última ráfaga medida). A esta técnica se la llama **envejecimiento**.
  - Con a = ½, los pesos de las ráfagas pasadas son ½, ¼, ⅛, 1/16…: lo viejo se va olvidando.
  - 🔢 **Ejemplo verificado** — desde 10, con ráfagas 6, 4, 14 y 6 → estimaciones **8, 6, 10, 8**. Desde 20 con ráfagas de 8, 8, 8 → **14, 11, 9,5**, y luego 8,75, 8,375… (se acerca a 8 sin llegar). Una ráfaga de 40 en ese punto → ½ · 8,09 + ½ · 40 ≈ **24**.
  - **El parámetro a** controla cuánto se recuerda: a cerca de 1 olvida lento; a cerca de 0 olvida rápido.
  - ⚖️ **Los dos "envejecimientos"**: en prioridades, envejecer = **subir la prioridad** de quien espera mucho (contra la inanición); en SPN, envejecimiento = **la fórmula de promedio** que estima la ráfaga. Mismo nombre, cosas distintas.
  - 🔗 El umbral dinámico de espera activa de Karlin (1991) es esta misma idea aplicada a candados [[u2-sinc-mp]].
- **Planificación garantizada** — con n procesos, a cada uno le corresponde **1/n** de la CPU. Se calcula **razón = CPU consumida / CPU que le correspondía**, y corre el de **menor razón**.
  - 🔢 **Ejemplo verificado** — 5 procesos en 100 ms → 20 ms cada uno; consumieron A 10, B 30, C 20, D 25, E 15 → razones **0,50, 1,50, 1,00, 1,25, 0,75** → **corre A**.
  - ❓ **El 20 %** con 5 procesos sale de 1/n = 1/5.
- **Planificación por lotería** ★ {#u2-loteria} — se reparten **boletos**; en cada decisión se sortea uno y gana quien lo tiene. Un proceso con una fracción f de los boletos recibe **alrededor de f de la CPU**.
  - Más prioridad = más boletos. Responde de inmediato: un proceso nuevo con boletos ya participa en el próximo sorteo.
  - **Procesos cooperativos** pueden **intercambiar boletos** (el cliente le presta sus boletos al servidor mientras espera).
  - Resuelve problemas difíciles: un servidor de video con flujos de 10, 20 y 25 cuadros/s recibe 10, 20 y 25 boletos.
  - 🔢 **Ejemplo verificado** — A 5, B 15, C 30 boletos (total 50) → **10 %, 30 %, 60 %**. Si C le regala 20 a A: A 25, B 15, C 10 → **50 %, 30 %, 20 %** (el total sigue en 50).
  - ⚠️ **Leí los boletos como porcentajes sin dividir por el total.** Siempre: porcentaje = boletos / total.
  - 📌 **¿Por qué no se puede hacer con prioridades?** Porque una prioridad es un **puesto (ordinal)**, no una **cantidad** divisible y transferible ("sos 3º", no "tenés 15"); y **la prioridad la fija el sistema**, no el proceso. Los boletos son tuyos y los regalás.
  - ⚠️ La explicación del otro chat ("B con prioridad media 15 se metería en el medio") confunde boletos con números de prioridad.
- **Partes equitativas (fair-share)** — se reparte la CPU **por usuario**, no por proceso. Ej.: el usuario 1 tiene A, B, C y D, y el usuario 2 tiene E; con 50 % cada uno: A E B E C E D E…
- **Dos y tres niveles** — figuran en el programa pero **no están desarrollados en el Tanenbaum** de la cátedra (no hay que inventarlos). 🔗 En multiprocesadores sí aparece la *planificación de dos niveles* [[u2-planif-mp]].
- **📋 Cuadro de los algoritmos** — FCFS: lotes, no apropiativo, convoy. SJF/SJN: lotes, no apropiativo, óptimo con llegada simultánea, necesita el futuro. SRTF/SRTN: lotes, apropiativo. RR: interactivo, apropiativo, el quantum es el problema. Prioridades: interactivo, puede ser las dos cosas, inanición. Múltiples colas: interactivo, quantums crecientes. SPN: interactivo, estima con envejecimiento. Garantizada: razón consumido/correspondiente. Lotería: boletos, proporcional y transferible. Partes equitativas: por usuario.

### 8.4 — Planificación de tiempo real {#u2-tiempo-real}

> 📖 cap. 2.4.4, págs. 160–161
> 📄 Repaso U2, pág. 118 — "Tema 8.4 — Planificación de tiempo real"

- **Tiempo real duro** (plazos absolutos) contra **suave** (perder un plazo ocasional es tolerable) 🔗 [[u1-tiempo-real]].
- **Eventos periódicos** (ocurren a intervalos regulares) contra **aperiódicos** (impredecibles).
  - ❓ **Evento** = algo externo al que el sistema tiene que responder (llega un dato del sensor, hay que producir un cuadro de video).
- **Condición de planificabilidad** {#u2-planificabilidad} — con m eventos periódicos, el evento i con período **Pᵢ** y **Cᵢ** segundos de CPU: **Σ Cᵢ / Pᵢ ≤ 1**.
  - 🔢 **Ejemplo del libro** — períodos 100, 200 y 500 ms con 50, 30 y 100 ms de CPU: 0,5 + 0,15 + 0,2 = **0,85 ≤ 1 → planificable** (15 % libre). Un cuarto evento de período 1 s admite hasta **150 ms** de CPU.
  - 🔢 **Ejercicio de la clase** — A(50, 15), B(100, 20), C(200, 40) → 0,3 + 0,2 + 0,2 = **0,7**, libre 30 %; un evento D cada 500 ms admite hasta 0,3 × 500 = **150 ms**.
  - 🧠 **Cuanto más seguido ocurre un evento, menos puede trabajar cada vez.**
  - 📌 **Trampa 1 — cuál va arriba**: es **Cᵢ / Pᵢ** (CPU que necesita / cada cuánto ocurre). Cada término tiene que dar menos que 1; si uno da más, lo invertiste (o ese evento solo ya es imposible).
  - 📌 **Trampa 2 — unidades**: si los períodos están en segundos y la CPU en milisegundos, la cuenta sale 1000 veces mal. Pasar todo a la misma unidad antes de dividir.
  - Variantes del ejemplo del libro que se hicieron en clase: sumas de **1,250**, **1,050** y **1,210** → las tres **no planificables**.
  - 📌 **Los aperiódicos no están en la suma**: si llega una emergencia, come del margen libre.
  - 📌 **Los Cᵢ tienen que ser del PEOR caso**, no del promedio.
  - 📌 **La condición es NECESARIA pero NO SUFICIENTE.** Ejemplo: A (cada 100 ms, 50 ms) y B (cada 10 ms, 2 ms) suman 0,70, pero con un planificador **no apropiativo** que arranca A, B termina en t = 52 y pierde su plazo. Hace falta capacidad **y** un algoritmo que la use bien (apropiativo, con prioridad al plazo más cercano).
- **Estáticos** (deciden antes de ejecutar; necesitan conocer todo de antemano) contra **dinámicos** (deciden en tiempo de ejecución). Los algoritmos concretos (RMS, EDF) el libro los da en el capítulo de multimedia, no acá.

### 8.5 — Política contra mecanismo {#u2-politica}

> 📖 cap. 2.4.5, págs. 161–162
> 📄 Repaso U2, pág. 122 — "Tema 8.5 — Política contra mecanismo"

- **El problema** — el planificador no sabe cuál de los procesos de una aplicación es el más importante; el proceso padre sí lo sabe (por ejemplo, un sistema de base de datos con varios hijos).
- **La solución** — separar el **mecanismo** de planificación de la **política**: el kernel implementa un algoritmo parametrizado (por ejemplo, prioridades) y ofrece una **llamada al sistema** para que el proceso padre fije las prioridades de sus hijos. **El mecanismo queda en el kernel; la política la pone un proceso de usuario.**
- 🔗 **Es la misma regla del microkernel** [[u1-mecanismo-politica]] y vuelve en el servidor central de Tucker y Gupta en multiprocesadores [[u2-planif-mp]].

### 8.6 — Planificación de hilos {#u2-planif-hilos}

> 📖 cap. 2.4.6, págs. 162–163 (fig. 2-43)
> 📄 Repaso U2, pág. 123 — "Tema 8.6 — Planificación de hilos"

- **Hilos a nivel de usuario — el kernel elige PROCESO** — el kernel le da el quantum al proceso A, y el planificador de hilos de A elige A1. *"Como no hay interrupciones de reloj para multiprogramar hilos, este hilo puede continuar ejecutándose todo el tiempo que quiera"* (dentro del quantum de A).
  - Fig. 2-43, quantum 50 ms, ráfagas de 5 ms: secuencia posible **A1, A2, A3, A1, A2, A3**; **imposible A1, B1, A2, B2** (no aparece un B hasta que A agota su quantum).
- **Hilos a nivel de kernel — el kernel elige HILO** — puede intercalar hilos de procesos distintos: **A1, B1, A2, B2, A3, B3** es posible. El proceso "tiene un pequeño papel o ninguno".
- **⭐ El cuadro comparativo**
  - **Costo de conmutar** — usuario: unas pocas instrucciones; kernel: conmutación de contexto **completa** (mapa de memoria, caché) → órdenes de magnitud más lento.
  - **Si un hilo se bloquea por E/S** — usuario: se suspende **todo el proceso**; kernel: solo ese hilo.
  - **Planificador** — usuario: puede ser específico de la aplicación (en el servidor web, preferir al despachador); kernel: no conoce la aplicación, pero puede preferir un hilo **del mismo proceso** porque es más barato (afinidad). 🔗 [[u2-planif-mp]].
- 🧠 **Regla de decisión: ¿qué hace esta aplicación MUCHAS veces? Si se bloquea mucho → hilos de kernel. Si conmuta mucho → hilos de usuario.**
  - ⚠️ Justifiqué la elección de hilos de usuario con "puede ceder fácilmente"; lo que decide es **el precio de cada conmutación**.
  - 🧠 Dato que delata hilos de kernel: **se intercalan hilos de procesos distintos** (`A2, B1, A3`).

## Tema 9 — Problemas clásicos de comunicación entre procesos {#u2-clasicos}

> 📖 cap. 2.5, págs. 163–168 (figs. 2-44 a 2-47)
> 📄 Repaso U2, pág. 126 — "Tema 9.1 — Los filósofos comelones"

- **Barbero dormilón** — figura en el programa pero **NO está en el Tanenbaum 3ª ed.** Si hace falta, se da como complemento elaborado y marcado.

### 9.1 — Los filósofos comelones {#u2-filosofos}

> 📖 cap. 2.5.1, págs. 164–167 (figs. 2-44, 2-45 y 2-46)
> 📄 Repaso U2, pág. 126 — "Tema 9.1 — Los filósofos comelones"

- **Planteo** (Dijkstra, 1965) — cinco filósofos en una mesa redonda, cinco platos y **un tenedor entre cada par de platos**. Para comer hacen falta **los dos tenedores** de los costados. Alternan entre **pensar** y **comer**.
  - Modela procesos que compiten por **acceso exclusivo a un número limitado de recursos**, como los dispositivos de E/S.
- **Intento 1 — tomar el izquierdo y después el derecho** (fig. 2-45) — si los cinco toman su izquierdo **a la vez**, ninguno consigue el derecho: **interbloqueo**.
- **Intento 2 — si el derecho no está, devolver el izquierdo, esperar y reintentar** — si todos arrancan juntos, toman, ven ocupado, sueltan y reintentan al mismo ritmo para siempre: **inanición** (todos los programas siguen ejecutándose, pero ninguno progresa).
- ⚖️ **Interbloqueo contra inanición** {#u2-interbloqueo-inanicion} (la comparación que se toma) — **interbloqueo**: todos **bloqueados** esperando algo que nunca va a llegar, **sin gastar CPU**; **inanición**: los procesos **siguen corriendo** (o esperando turno) pero alguno **nunca progresa**.
- **Intento 3 — esperar un tiempo aleatorio** — casi siempre funciona (como Ethernet), pero no sirve donde no se tolera ni una falla muy improbable (control de una planta nuclear).
- **Intento 4 — un mutex para toda la mesa** — es **correcto** (nunca hay interbloqueo), pero **come un solo filósofo por vez**, cuando con cinco tenedores pueden comer dos.
- **Variante del filósofo zurdo** — uno toma primero el derecho; rompe el ciclo de espera y **sí funciona** (no hay interbloqueo). Se lo conoce como **romper la simetría**: no agrega ni un semáforo, solo cambia el orden de dos líneas.
  - 🔗 Es la técnica de prevención más usada: **ordenar los recursos** para que no pueda haber **espera circular**, una de las cuatro condiciones del interbloqueo de la **U6**.
  - ⚠️ **Contesté que no funcionaba**, porque confundí cuál es el tenedor derecho de F4: es el **tenedor 0** = (4 + 1) % 5, no el 4. F0 y F4 pelean por el 0, el tenedor 4 queda libre y F3 puede comer. Sí funciona: verificado con búsqueda exhaustiva de todos los estados.
- **La solución buena (fig. 2-46)** {#u2-dijkstra-filosofos}
  - **Las tres piezas** — el arreglo **`estado[N]`** (PENSANDO, HAMBRIENTO o COMIENDO), un **`mutex`** = 1 que protege `estado[]`, y un **semáforo por filósofo `s[i]`** = 0, donde se bloquea el que no puede comer.
  - **Vecinos** — `IZQUIERDO = (i + N − 1) % N` y `DERECHO = (i + 1) % N`.
    - ❓ El `% N` hace que la mesa sea redonda: el vecino derecho del filósofo 4 es el 0.
  - 🔢 **`tomar_tenedores(i)`**
    1. `down(&mutex)` — entra a la región crítica.
    2. `estado[i] = HAMBRIENTO`.
    3. `probar(i)` — intenta tomar los dos tenedores.
    4. `up(&mutex)` — sale de la región crítica.
    5. `down(&s[i])` — se bloquea si no consiguió los tenedores.
  - 🔢 **`poner_tenedores(i)`**
    1. `down(&mutex)`.
    2. `estado[i] = PENSANDO`.
    3. `probar(IZQUIERDO)` — ¿el vecino izquierdo puede comer ahora?
    4. `probar(DERECHO)` — ¿y el derecho?
    5. `up(&mutex)`.
  - **`probar(i)`** — `if (estado[i] == HAMBRIENTO && estado[IZQUIERDO] != COMIENDO && estado[DERECHO] != COMIENDO) { estado[i] = COMIENDO; up(&s[i]); }`.
  - 🧠 **El `down(&s[i])` va FUERA del mutex**: si el filósofo se durmiera con el mutex tomado, nadie podría entrar a `probar()` para despertarlo. 🔗 [[u2-regla-candado]].
  - 🧠 **El `up(&s[i])` de `probar(i)` se guarda** si el filósofo todavía no hizo su `down`: por eso no se pierde el aviso [[u2-up-se-guarda]].
  - 🔢 **Pares que pueden comer juntos**: F0+F2, F0+F3, F1+F3, F1+F4, F2+F4 (**5 pares**); **tríos: 0** → el máximo paralelismo es **2**.
  - 🔗 **Mutex de mesa contra `estado[]`** es el mismo movimiento que hace el SMP: partir un candado grande en candados chicos [[u2-tipos-so-mp]].
- **Simulador**: `unidades/u02-procesos/visuales/filosofos_comelones.html` (los cuatro esquemas, con el botón para forzar el interbloqueo del libro y ver que nadie consume CPU).

### 9.2 — Lectores y escritores {#u2-lectores}

> 📖 cap. 2.5.2, págs. 167–168 (fig. 2-47)
> 📄 Repaso U2, pág. 136 — "Tema 9.2 — Lectores y escritores"

- **Planteo** (Courtois y colaboradores, 1971) — una base de datos (una reserva de vuelos). **Varios pueden leer a la vez**, pero si uno **escribe**, nadie más puede acceder, ni siquiera para leer.
  - ⚠️ **Lo que lo diferencia de todo lo anterior**: no todos los accesos son iguales. Exclusión mutua solo **entre escritores** y **entre un escritor y los lectores**.
- **La solución (fig. 2-47)** — `mutex = 1` (protege `cl`), `bd = 1` (protege la base de datos), `cl = 0` (cantidad de lectores leyendo).
  - 🔢 **Lector**
    1. `down(&mutex)`; `cl = cl + 1`; `if (cl == 1) down(&bd)` — **el primer lector cierra la base** para los escritores; `up(&mutex)`.
    2. Lee la base de datos.
    3. `down(&mutex)`; `cl = cl − 1`; `if (cl == 0) up(&bd)` — **el último lector la abre**; `up(&mutex)`.
  - 🔢 **Escritor** — `down(&bd)`; escribe; `up(&bd)`.
  - 🔑 **El mecanismo en una frase**: los lectores actúan como **un solo bloque**: el primero que entra cierra `bd` y el último que sale la abre. Los del medio pasan gratis: es el patrón del **molinete** (*turnstile*).
  - 🧠 **Separaron "contar" de "bloquear"**: `bd` nunca se usa como contador (vale 0 o 1); el contador es `cl`, una variable común protegida por `mutex`. **`cl` es lo que permite que N lectores compartan UN solo `down`.**
  - 📌 **La "simplificación" de que cada lector haga `down(&bd)` sin `cl`** es correcta (nadie corrompe nada) pero **serializa a los lectores**: entran de a uno, y se pierde la razón de ser del problema. Es el mismo error del mutex de toda la mesa: un candado demasiado grande.
- **La decisión oculta: favorece a los lectores** — mientras haya **al menos un lector** leyendo, los lectores nuevos entran directo y el escritor espera. Si siguen llegando lectores, **el escritor sufre inanición**.
  - 🔢 **Regla verificada**: llega un lector cada **I** segundos y cada lectura dura **D** → **el escritor sufre inanición si I ≤ D** (los lectores se superponen y `cl` nunca llega a 0). En 200 s: I = 2, 4 o 5 con D = 5 → 0 huecos; I = 6 → 33 huecos (el primero en t = 5); I = 10 → 20.
  - **El parche** — cuando llega un escritor, los lectores nuevos esperan detrás de él. Evita la inanición pero **reduce la concurrencia** (y el rendimiento).
- 🧠 **La regla precisa sobre dormirse con un candado tomado** {#u2-regla-candado}: *dormirse con un candado tomado es un interbloqueo **SÓLO SI** el que te tiene que despertar necesita **ese mismo** candado.*
  - El lector hace `down(&bd)` **adentro** del mutex y puede dormirse con el mutex tomado: **es seguro**, porque el escritor que lo despierta (`up(&bd)`) **nunca toca `mutex`**.
  - En los filósofos sí sería interbloqueo: F0 y F2 necesitan el mutex para llamar a `probar(1)` [[u2-dijkstra-filosofos]].
  - En productor-consumidor con los `down` invertidos también: el consumidor necesita el mutex que tiene el productor dormido [[u2-tres-semaforos]].
  - ⚠️ **Llegué a la conclusión correcta (no es un bug) pero con el razonamiento equivocado.** Lo que lo salva es esta regla, no que "funciona igual".
  - 🔗 Es la puerta a los **interbloqueos de la U6** (espera circular por recursos).

## Tema 10 — Sistemas de múltiples procesadores {#u2-multiprocesadores}

> 📖 cap. 8.1, págs. 526–548 (figs. 8-1 a 8-15)
> 📄 Repaso U2, pág. 142 — "Tema 10.1 — Hardware de multiprocesador"

- 🧠 **Todo este tema reusa lo que ya sabés con varias CPUs**: la caché y los buses de la U1, TSL y regiones críticas del tema 6 y 7, y la planificación del tema 8.
  - ❓ Mi frase, correcta: *"este tema es lo mismo que toda la exclusión mutua para procesos, pero desde el punto de vista de la CPU"*.

### 10.1 — Hardware de multiprocesador {#u2-hw-mp}

> 📖 cap. 8.1.1, págs. 526–534 (figs. 8-2 a 8-6)
> 📄 Repaso U2, pág. 142 — "Tema 10.1 — Hardware de multiprocesador"

- **Multiprocesador con memoria compartida** — dos o más CPUs que **comparten todo el acceso a una RAM común**.
  - La única propiedad rara: una CPU escribe una palabra, la vuelve a leer y **puede obtener otro valor** porque otra CPU la cambió. **No es un defecto: es el canal de comunicación.**
  - 🔗 Es la **condición de carrera elevada a hardware**: en un uniprocesador la causaba el reloj; acá, otra CPU que escribe al mismo tiempo [[u2-carreras]].
- **UMA (acceso uniforme a la memoria)** {#u2-uma-numa} — cada palabra se lee a la **misma velocidad**, esté donde esté.
- **NUMA (acceso no uniforme)** — la memoria **local** es más rápida que la **remota**.
  - 🔢 **Las tres características de NUMA** (el libro las numera)
    1. Hay **un solo espacio de direcciones** visible para todas las CPUs.
    2. El acceso a la memoria remota es con instrucciones **`LOAD` y `STORE`** (no con mensajes).
    3. El acceso a la memoria remota es **más lento** que a la local.
  - ❓ **"Remoto"** = la memoria que está pegada a **otro** nodo; se llega por la red de interconexión, por eso tarda más.
  - 🧠 *"Todos los programas UMA se ejecutarán sin cambios en las máquinas NUMA, pero el rendimiento será peor."* **NUMA no te obliga a reescribir: te castiga si ubicaste mal los datos.**
  - **NC-NUMA** (sin caché: el costo remoto se ve siempre) contra **CC-NUMA** (con cachés coherentes: se disimula).
  - **Multiprocesadores basados en directorios** — una base de datos en hardware que dice dónde está cada línea de caché y en qué estado. *"Hasta un multiprocesador con memoria compartida realiza muchas operaciones de paso de mensajes de manera interna."* 🔗 [[u2-mensajes]].
  - ⚖️ **NUMA contra multicomputadora**: comparten solo la característica 3. En NUMA hay un espacio común y `LOAD`/`STORE` (ubicar mal un dato es un problema de **rendimiento**); en la multicomputadora cada nodo tiene memoria privada y hay que usar **`send`/`receive` explícitos** (si no, el programa **no funciona**). 🧠 *NUMA = misma casa, habitación lejana; multicomputadora = otra casa, hay que mandar una carta.*
- **UMA con un solo bus** (fig. 8-2)
  - **(a) Sin caché** — todas pelean por el bus: con 32 o 64 CPUs es imposible, *"la mayoría de las CPUs estarán inactivas la mayor parte del tiempo"*.
  - **(b) Con una caché por CPU** — muchas lecturas se sirven localmente: soporta más CPUs, pero aparece la **coherencia**.
  - **(c) Caché + memoria privada local** — el **compilador** pone ahí el código, las constantes, la pila y las variables locales; la memoria compartida queda solo para lo compartido. Exige cooperación del compilador.
  - 📌 *"Aun con la mejor caché, el uso de un solo bus limita el tamaño de un multiprocesador UMA a 16 o 32 CPUs."* El límite es del **bus único**: con barras cruzadas UMA escala más.
- **Protocolo de coherencia de cachés** {#u2-coherencia} — la caché trae **líneas de 32 o 64 bytes**. Un bloque **sólo lectura** puede estar en varias cachés; uno **lectura-escritura** no puede estar en otras. Cuando una CPU escribe, el hardware del bus avisa a las demás cachés:
  - Copia **limpia** → **se DESCARTA** (no se actualiza).
  - Copia **sucia** → **se escribe de vuelta** a memoria o se transfiere directo a la CPU que escribe.
  - ⚠️ **Dije que la copia de la otra CPU "se actualiza".** No: **se invalida**. Actualizar haría difundir cada escritura por el bus (se saturaría); invalidar paga solo si el otro vuelve a necesitar el dato. Y además, para escribir hace falta el bloque en modo lectura-escritura, que **exige** que no esté en otras cachés.
  - 🔗 La línea de caché es la unidad que produce el *thrashing* de TSL [[u2-sinc-mp]]; y es la misma caché de la U1 [[u1-jerarquia]].
- **Conmutador de barras cruzadas** — una matriz de n CPUs × k memorias con un **punto de cruce** en cada intersección (viene de la telefonía). Defecto: **n × k puntos de cruce**, crece al cuadrado.

### 10.2 — Los tres tipos de SO multiprocesador {#u2-tipos-so-mp}

> 📖 cap. 8.1.2, págs. 534–538 (figs. 8-7, 8-8 y 8-9)
> 📄 Repaso U2, pág. 147 — "Tema 10.2 — Los tres tipos de SO multiprocesador"

- 🧠 **La pregunta que resuelven: ¿quién ejecuta el código del SO?** Los tres *"se pueden aplicar de igual forma a los sistemas multinúcleo"*.
- **① Cada CPU con su propio SO** — n copias del SO, la memoria dividida **estáticamente**; *"las n CPUs operan como n computadoras independientes"*.
  - 🔢 **Los cuatro problemas**
    1. Cada llamada al sistema se atrapa y se maneja **en su propia CPU**.
    2. **No se comparten procesos**: si un usuario se conecta a la CPU 1, todos sus procesos corren en la CPU 1, aunque las otras estén libres.
    3. **No se comparten páginas**: una CPU puede quedarse sin memoria mientras otra tiene de sobra.
    4. **Cada SO tiene su propia caché de búfer de bloques de disco**: el mismo bloque sucio puede estar en varias cachés → **resultados inconsistentes**. La única salida es eliminar las cachés de búfer, *"lo cual daña el rendimiento en forma considerable"*.
  - 🧠 **El 2º y el 3º son desperdicio; el 4º es CORRUPCIÓN.** Pasa porque la memoria está dividida pero **el disco es compartido**.
  - ⚠️ Nombré el síntoma ("se leen cosas desactualizadas") sin el mecanismo: el 4º problema y el disco compartido.
- **② Maestro-esclavo** — una sola copia del SO, en la **CPU maestra**; todas las llamadas al sistema se redirigen a ella. Resuelve los cuatro problemas con **una sola estructura de datos** (una lista de listos, una reserva de páginas).
  - 📌 **Cuello de botella** — *"si el 10 % del tiempo está manejando llamadas al sistema, con 10 CPUs el maestro casi se saturará y con 20 estará completamente sobrecargado"*.
  - 🔢 **Cuenta**: n.º de CPUs × fracción en llamadas ≤ 1. Ejemplo verificado: 8 CPUs al 15 % → 8 × 0,15 = **1,20 → saturado**; máximo n ≤ 1 / 0,15 = 6,67 → **6 CPUs** (6 → 90 %; 7 → 105 %).
  - 🔗 **Tiene la misma forma que Σ Cᵢ/Pᵢ ≤ 1** de tiempo real [[u2-planificabilidad]].
- **③ SMP (multiprocesador simétrico)** ★ — **una copia del SO en memoria**, y **cualquier CPU la ejecuta**: la CPU que hace la llamada la atiende ella misma.
  - El problema: dos CPUs podrían elegir el mismo proceso o reclamar la misma página. **Deshabilitar interrupciones no sirve** con paralelismo real.
  - **Un mutex único para todo el SO** — correcto, pero *"casi tan mal como el modelo maestro-esclavo"*.
  - **La solución buena** — dividir el SO en **regiones críticas independientes**, cada una con su propio mutex (planificador, sistema de archivos, tabla de páginas…). Hay que cuidar el orden en que se toman para no caer en interbloqueos.
  - 📌 **"SMP resuelve el cuello de botella del maestro-esclavo" es FALSO si el SO tiene un solo candado global.** Lo que lo resuelve es la **granularidad de los candados**.
  - ⚠️ Dije que con SMP y un mutex global "la saturación no existe pero deberían esperar su turno": si esperan su turno, la saturación es la misma.
  - 🧠 **Candado grande = correcto y lento; candados chicos e independientes = correcto y rápido.** 🔗 Es el `estado[]` de Dijkstra [[u2-dijkstra-filosofos]].
- **📋 Cuadro** — cada CPU su SO: n copias, nada compartido, inconsistencia de cachés de disco. Maestro-esclavo: 1 copia en una CPU, cuello de botella en el maestro. SMP: 1 copia que corren todas, necesita candados finos.

### 10.3 — Sincronización de multiprocesadores {#u2-sinc-mp}

> 📖 cap. 8.1.3, págs. 538–542 (figs. 8-10 y 8-11)
> 📄 Repaso U2, pág. 152 — "Tema 10.3 — Sincronización de multiprocesadores"

- **Deshabilitar interrupciones "sólo afecta a esa CPU"** — las otras siguen.
- 🔢 **TSL también falla si el bus no se bloquea** (fig. 8-10)
  1. La CPU 1 lee el candado y ve 0.
  2. Antes de que escriba el 1, la CPU 2 también lee el candado y ve 0.
  3. La CPU 1 escribe 1 y entra.
  4. La CPU 2 escribe 1 y también entra: **dos en la región crítica**.
  - 🧠 **La indivisibilidad tiene que ser del BUS, no de la instrucción.** La solución: la CPU **bloquea el bus** activando una línea especial mientras hace el TSL.
  - 🔗 **Por eso se inventó Peterson (1981)**: para sincronizar **solo con software**, sin depender de un bus bloqueable [[u2-peterson]].
- **El thrashing de caché (compartición falsa)** — TSL **escribe**, así que exige el bloque en modo exclusivo: invalida la copia del dueño del candado; el dueño toca una palabra vecina **del mismo bloque** y lo reclama; el bloque viaja de caché en caché (**ping-pong**) y genera **más tráfico que leer la palabra suelta**.
- **Los tres arreglos, en orden de calidad**
  1. **Lectura pura antes del TSL** — `while (candado != 0) ;` y recién cuando ve 0, `if (TSL(&candado) == 0) break;`. Mientras lee, todas comparten el bloque **sólo lectura** y no hay tráfico.
     - 📌 **Si dos ven libre a la vez no es una condición de carrera**: *"la verdadera adquisición la realiza la instrucción TSL, y esta instrucción es atómica"*; *"el éxito en la lectura pura es tan sólo una sugerencia"*.
  2. **Backoff exponencial binario de Ethernet** (Anderson, 1990) — entre intentos se espera 1, 2, 4, 8… instrucciones, hasta un máximo. Máximo bajo → más tráfico; máximo alto → el candado queda libre sin que nadie lo tome.
  3. **Candado privado por CPU** (Mellor-Crummey y Scott, 1991; fig. 8-11) — cada CPU que espera gira sobre **su propia variable**, en un bloque de caché no usado, y se encola en una **lista FIFO**; al liberar, el dueño le pasa el candado al primero de la lista. **Cero tráfico de bus** y **libre de inanición**.
  - 🔗 La lista FIFO del MCS es la **cola de bloqueados del semáforo**, pero girando [[u2-semaforos]].
- **Espera activa contra conmutación** {#u2-girar-conmutar} — la CPU quiere un mutex tomado: ¿**gira** o **conmuta** a otro hilo?
  - 📌 **A veces no hay opción**: el candado de la **lista de procesos listos** obliga a girar, *"ya que para ello tendría que leer la lista de procesos listos"*. **No se puede conmutar para poder conmutar.**
  - La pregunta **no existe en un uniprocesador** (ahí girar nunca sirve: el que tiene el candado no puede avanzar mientras vos girás).
  - **Costo de conmutar** = dos cambios de contexto **+ la caché y la TLB frías**.
  - 🔢 **Ejemplo del libro** — mutex de **50 µs** con conmutación de 1 ms + 1 ms → **girar**; mutex de **10 ms** → **conmutar**.
  - 🔢 **Ejemplo verificado** — conmutar cuesta 1,5 + 1,5 = 3000 µs; candado de 400 µs → **girar**; candado de 20 ms → la cuenta dice conmutar, pero **no se puede** si es la lista de listos.
  - **Tres diseños** — girar siempre / conmutar siempre / decidir cada vez.
  - **Algoritmo de retrospección** — saber de antemano cuánto va a durar el candado: es el punto de referencia **irrealizable** (el mismo papel que SJF y el reemplazo óptimo). 🔗 [[u2-sjf]].
  - **Umbral dinámico** (Karlin y colaboradores, 1991) — se decide con la **historia observada**: si las 3 esperas previas fueron de ~200 µs, girar hasta 2 ms; si las 3 llegaron a los 2 ms, **conmutar de inmediato**. 🔗 **Es el promedio exponencial del SPN aplicado a candados** [[u2-spn]].

### 10.4 — Planificación de multiprocesadores {#u2-planif-mp}

> 📖 cap. 8.1.4, págs. 542–548 (figs. 8-12 a 8-15)
> 📄 Repaso U2, pág. 159 — "Tema 10.4 — Planificación de multiprocesadores"

- 📌 **Ahora hay DOS dimensiones**: *qué hilo ejecutar* **y** *en cuál CPU*. En un uniprocesador había una sola. Es la respuesta de una línea a "¿qué cambia en la planificación?".
- **¿Procesos o hilos?** — con hilos de usuario se planifica por proceso; con hilos de kernel, el kernel elige el hilo y el proceso *"sólo tiene un pequeño papel (o tal vez ninguno)"* 🔗 [[u2-planif-hilos]].
- **Hilos no relacionados** (usuarios independientes, tiempo compartido) contra **relacionados** (trabajan juntos y se comunican).
  - 🧠 **El `make` paralelo**: *"si se necesitan 10 compilaciones, no tiene caso programar 9 de ellas de inmediato y dejar la última para mucho después"*. Cuando el resultado depende del **último** hilo, hay que optimizar el **máximo**, no el promedio. 🔗 Misma lógica que la **barrera** [[u2-barreras]].
- **A) Tiempo compartido — una sola cola global** (fig. 8-12: 16 CPUs, 14 hilos en listas de prioridad 7, 5, 4, 2, 1, 0)
  - 🔢 La CPU 4 queda libre → **bloquea las colas** → toma el de mayor prioridad (A). Después la CPU 12 queda libre → toma B.
  - Ventajas: reparto como en un uniprocesador y **balance automático de carga** (*"no puede haber una CPU inactiva mientras otras están sobrecargadas"*).
  - 🔢 **Las dos desventajas**: 1 la **contención** por la estructura de datos al crecer las CPUs; 2 la **sobrecarga del cambio de contexto** cuando un hilo se bloquea.
  - 🔗 La cola global es la región crítica de la **lista de listos**, la que obliga a girar [[u2-girar-conmutar]].
- **La anomalía del spin lock** — un hilo con un candado de espera activa **pierde la CPU por fin de quantum**: las otras CPUs giran en vano hasta que se lo vuelva a planificar.
  - **Planificación inteligente** (Zahorjan y colaboradores, 1991) — el hilo que toma un spin lock pone una **bandera a nivel de proceso** (y la borra al soltarlo); el planificador **no lo detiene**, *"le da un poco más de tiempo para que complete su región crítica"*.
  - 🔗 **Es la inversión de prioridades con varias CPU** [[u2-inversion]]: la bandera es justo la información que en el tema 8 el planificador "no tenía". Primo barato de la herencia de prioridades.
- **Afinidad de caché** (Vaswani y Zahorjan, 1991) — *"ciertas CPUs son más iguales que otras"*: si A corrió mucho en la CPU k, la caché (y la TLB) de k está llena de A → conviene volver a correrlo en k.
- **Planificación de dos niveles** {#u2-dos-niveles}
  - **Nivel superior** — al **crear** el hilo se lo asigna a una CPU (por ejemplo, la de menor carga); cada CPU tiene su propia colección.
  - **Nivel inferior** — cada CPU planifica **sus** hilos por separado.
  - Si una CPU se queda sin hilos, **toma uno de otra CPU** en vez de quedar inactiva (robo de trabajo). El hilo robado llega con la caché fría, pero una CPU ociosa pierde más.
  - 🔢 **Los tres beneficios**
    1. Distribuye la carga casi uniformemente.
    2. Aprovecha la **afinidad de caché**.
    3. **Minimiza la contención** por las listas de listos (cada CPU tiene la suya).
  - 🔗 El 3º es otra vez partir un candado grande en candados chicos [[u2-tipos-so-mp]].
- **B) Espacio compartido** (fig. 8-13: 32 CPUs en particiones de 4, 6, 8 y 12, con 2 libres) — al crear un grupo de N hilos relacionados, si hay N CPUs libres cada uno recibe **su CPU dedicada, sin multiprogramación**; si no, **ninguno arranca**.
  - Ventaja: **sin sobrecarga** de cambio de contexto. Defecto: **un hilo bloqueado retiene su CPU, que queda inactiva**.
  - El análogo de SJF es minimizar **cuenta de CPUs × tiempo de ejecución**, pero el dato rara vez está disponible: *"es difícil vencer al algoritmo primero en llegar, primero en ser atendido"* (Krueger y colaboradores, 1994).
  - **Servidor central** (Tucker y Gupta, 1989) — cada aplicación sondea cuántas CPUs puede usar y ajusta su número de hilos (el servidor web que baja de 10 a 5). 🔗 Política contra mecanismo [[u2-politica]].
- **C) Planificación por pandillas** ★ (Ousterhout, 1982; sale de la **co-planificación**) {#u2-pandillas}
  - **El problema (fig. 8-14)** — A0 y B0 comparten la CPU 0, A1 y B1 la CPU 1, y A0 con A1 se comunican: están **fuera de fase**, así que hay **una secuencia solicitud-respuesta cada 200 ms**. Las CPU están ocupadas con **trabajo útil de B**: el problema es la **latencia** de A, no la utilización.
  - 🔢 **Las tres partes**
    1. Los grupos de hilos relacionados se planifican **como una unidad (pandilla)**.
    2. Todos los miembros de la pandilla se ejecutan **simultáneamente** en distintas CPUs de tiempo compartido.
    3. Todos los miembros **inician y terminan sus intervalos en conjunto**.
  - **El truco** — el tiempo se divide en **quantums discretos**; al inicio de cada uno **todas las CPUs se reprograman a la vez** (la edición en castellano dice "asíncrona", pero el mecanismo es sincrónico); dentro del quantum no se planifica nada; **si un hilo se bloquea, su CPU queda inactiva hasta el fin del quantum**.
  - 🔢 **Fig. 8-15** (6 CPUs, 5 procesos, 24 hilos) — ranura 0: A0–A5; ranura 1: B0, B1, B2, C0, C1, C2; ranura 2: D0–D4 y E0; ranura 3: E1–E6; la ranura 4 repite la 0.
  - **Costo** — los huecos: una CPU inactiva hasta el fin del quantum cuando un hilo se bloquea. **No conviene con hilos no relacionados** (no ganan nada y pagan los huecos) ni con aplicaciones muy limitadas a E/S.
  - ⚠️ **En la respuesta del 10.4 escribí que al terminar el quantum el hilo "se va a dormir"** (va a LISTO) y que las CPU estaban al 100 % "por cambios de contexto inútiles" (hacen trabajo útil de otros hilos).
- **📋 Los tres enfoques** — tiempo compartido: hilos no relacionados, reparte en el tiempo, la CPU de un hilo bloqueado se le da a otro, problema: la contención. Espacio compartido: relacionados, reparte en el espacio, sin multiprogramación, la CPU queda inactiva. Pandillas: relacionados, tiempo y espacio, multiprogramación sincronizada, inactiva hasta el fin del quantum.
  - 🧠 *Tiempo compartido = cada uno por su lado; espacio compartido = cada grupo su cancha; pandillas = todos a la vez, al mismo paso.*

## Cierre de la U2 y lo que más se toma {#u2-examen}

> 📄 Repaso U2, pág. 167 — "Cierre de la Unidad 2"

- **Los 8 puntos**
  1. **Proceso ≠ hilo**: el proceso agrupa, el hilo ejecuta; `fork` duplica, `execve` reemplaza; n fork = 2ⁿ [[u2-proceso]].
  2. **Tres estados y cuatro transiciones**; fin de quantum → LISTO; no existe BLOQUEADO → EJECUCIÓN [[u2-transiciones]].
  3. **Las 4 condiciones** y cuál viola cada intento: interrupciones → 2, candado → 1, alternancia → 3, Peterson y TSL funcionan [[u2-cuatro-condiciones]].
  4. **Espera ocupada contra bloqueo**; la inversión de prioridades es culpa de la espera ocupada [[u2-inversion]].
  5. **Semáforos**: un `up` sin destinatario se guarda; `wakeup` y `signal` se pierden; productor-consumidor con tres semáforos y el orden de los `down` [[u2-tres-semaforos]].
  6. ★ **Planificación**: retorno, espera y respuesta; los algoritmos; Σ Cᵢ/Pᵢ ≤ 1 [[u2-metricas]].
  7. **Problemas clásicos**: Dijkstra deja comer a 2 como máximo; escritor con inanición si I ≤ D; la regla de dormirse con el candado [[u2-regla-candado]].
  8. **Multiprocesadores**: candado grande contra candados chicos; dos dimensiones; pandillas [[u2-planif-mp]].
- **Lo que más se toma** (fotos del Integrador 22/11/2024 y el Final 17/12/2025)
  - **Round Robin con quantum 1 y 2**: Gantt, métricas y **la cola de preparados en un instante t**, con el desempate de la cátedra [[u2-rr]].
  - **SJN y SRTF/SRTN** [[u2-lotes]].
  - Comandos: `ps -ef`, `pgrep`, `kill -STOP` / `kill -CONT`, `strace` [[u1-strace]].
  - Formato típico: 5 a 7 consignas, 60 minutos, se aprueba con 60 puntos.
- **Simuladores de la unidad** — `planificacion_cpu.html` (Gantt con la cola de preparados y los ejercicios de la cátedra), `filosofos_comelones.html`, `productor_consumidor.html`, `condicion_de_carrera.html`, `estados_de_proceso.html` (todos en `unidades/u02-procesos/visuales/`).

# U3 — Administración de memoria {#u3}

> 📖 Tanenbaum, cap. 3 completo (págs. 175–247) + 1.3.2 (págs. 23–26) + 10.4.2–10.4.3 (págs. 761–767) + 11.5 (págs. 879–894) + apuntes de la cátedra (resumen U3, comandos de memoria, práctica de traducción y segunda oportunidad)
> 📄 Repaso U3, 47 págs. — la clase completa; mapa de la unidad en la pág. 1; cierre y lo que más se toma en las págs. 46–47

La pregunta que recorre la unidad: **¿cómo conviven varios programas que juntos no entran en la RAM, sin pisarse?** Es una escalera: cada tema resuelve el problema que dejó el anterior. Sin abstracción se pisan → **base y límite** → no entran todos → **intercambio** → los procesos enteros son lentos de mover → **paginación** → la tabla es lenta y enorme → **TLB y multinivel/invertida** → no hay marcos libres → **reemplazo** → el sistema colapsa → **diseño (control de carga)** → varios espacios lógicos → **segmentación**.

## Tema 1 — Jerarquía de memoria y administrador de memoria {#u3-jerarquia}

> 📖 cap. 1.3.2, págs. 23–26; introducción del cap. 3, págs. 175–176
> 📄 Repaso U3, pág. 1 — "Tema 1 — La jerarquía de memoria y el administrador de memoria"

- **Jerarquía** — registros (< 1 KB, ~1 ns) → caché (~4 MB, ~2 ns) → RAM (~GB, ~10 ns) → disco (~TB, ~10 ms) → cinta. Hacia abajo: más lenta, más barata por bit, más grande. La memoria ideal (infinita, rápida, no volátil, barata) **no existe**.
  - **Volátiles**: registros, caché, RAM. **No volátiles**: ROM, flash, disco (la CMOS es volátil pero tiene pila).
  - 🔗 Es la jerarquía de la U1 [[u1-jerarquia]]; acá vuelve porque **el SO administra la RAM**.
- **Administrador de memoria** — la parte del SO que (1) lleva el registro de qué partes están en uso, (2) asigna memoria cuando la piden y (3) la libera cuando terminan.
  - ⚖️ **Caché vs. RAM**: la caché la administra el **hardware**, sola, en nanosegundos; la RAM la administra el **SO**. Por eso la unidad estudia la RAM.
  - ⚠️ Dije que la caché era "más temporal" que la RAM: las dos son volátiles; la diferencia es **quién la administra**.
- **Localidad** — lo que se usó hace poco y lo que está al lado se va a volver a usar. Es lo que hace que la caché acierte.
  - Ejemplo: caché 1 ns, RAM 10 ns. Con 95 % de aciertos → 0,95·1 + 0,05·11 = **1,50 ns**; con 50 % → **6,00 ns**.
  - 📌 Frase de examen: *«La caché vale lo que vale la localidad del programa.»* ⚠️ Me faltó la palabra **localidad** al responder.
- 🧠 **La idea que se repite en toda la unidad** {#u3-idea-cache} — un nivel rápido y chico guarda lo más usado de uno lento y grande: la **RAM es caché del disco** (memoria virtual), el **TLB es caché de la tabla de páginas** [[u3-tlb]], y elegir qué página sacar es el mismo problema que elegir qué línea de caché sacar [[u3-reemplazo]].

## Tema 2 — Sin abstracción y el espacio de direcciones {#u3-espacio}

> 📖 cap. 3.1 y 3.2.1, págs. 176–181 (figs. 3-1 a 3-3)
> 📄 Repaso U3, pág. 3 — "Tema 2 — Sin abstracción de memoria y el espacio de direcciones"

- **Sin abstracción** — el programa ve la memoria **física** (`MOV REG, 1000` lee la celda 1000). No puede haber dos programas en memoria: se pisan.
- **IBM 360** — memoria en bloques de 2 KB con una **llave de protección** de 4 bits; la llave del proceso está en el **PSW**; si no coinciden → trap.
  - 🔗 La llave vive en el PSW, el mismo registro del bit de modo [[u1-modos]]: la protección la **impone el hardware** y la **configura el SO**.
- **Problema de la reubicación** (fig. 3-2) — el `JMP 28` del programa 2, cargado en 16384, salta a la física 28, dentro del programa 1.
  - **Reubicación estática** — sumar 16384 a todas las direcciones al cargar. Lenta, no general, y el cargador tiene que distinguir direcciones (`JMP 28`) de constantes (`MOV REG, 28`).
- **Espacio de direcciones** {#u3-espacio-dir} — el conjunto de direcciones que puede usar un proceso; cada proceso tiene el suyo. 🧠 **El proceso es una CPU abstracta y el espacio de direcciones es una memoria abstracta** [[u2-proceso]].
  - Resuelve **protección** (no tocar lo ajeno) y **reubicación** (funcionar en cualquier lugar).
- **Registros base y límite** {#u3-base-limite} — base = dónde empieza en la física; límite = cuánto mide. Reubicación **dinámica**: el programa no se modifica.
  - 🔢 **En cada acceso a memoria**
    1. El proceso genera la dirección d.
    2. ¿d ≥ límite? → **trap** (se sale de su espacio).
    3. Si no: física = d + base → al bus de memoria.
  - Desventaja: una **suma y una comparación en cada acceso** (la suma es lenta por el acarreo).
  - 📌 Solo el SO puede cambiar base y límite (instrucción privilegiada) [[u1-modos]].
  - ⚠️ Con base 40000 y límite 8000, la dirección **8000 es trap**, no 48000: las válidas van de 0 a **7999**. La condición es **≥**, no >.
  - ⚠️ El problema de distinguir `JMP 28` de `MOV REG, 28` desaparece porque **solo se reubica lo que efectivamente accede a memoria**, en el momento del acceso; no por la protección.
- 📌 **Particiones fijas** — el programa las nombra, pero esta edición del libro **no las desarrolla**; lo más cercano son las llaves de la IBM 360 y base/límite.

## Tema 3 — Intercambio y administración de la memoria libre {#u3-intercambio}

> 📖 cap. 3.2.2–3.2.3, págs. 181–187 (figs. 3-4 a 3-7); algoritmo de colegas: 10.4.3, págs. 765–767
> 📄 Repaso U3, pág. 5 — "Tema 3 — Intercambio y administración de la memoria libre"

- **Intercambio (swapping)** — traer cada proceso **completo**, ejecutarlo un rato y devolverlo al disco. Al volver puede quedar en **otro lugar** → hace falta base y límite [[u3-base-limite]].
  - **Huecos** → **compactación**: mover todo para juntarlos. Carísima (1 GB copiando 4 B cada 20 ns ≈ **5 s**).
  - **Los procesos crecen**: heap hacia arriba, pila hacia abajo; se deja **espacio para crecer** entre los dos.
- **Mapa de bits** — un bit por unidad de asignación (0 libre, 1 ocupado).
  - + simple; el tamaño depende solo de la memoria y la unidad (32 MB en unidades de 4 KB → 8192 bits = **1 KB**).
  - − para k unidades hay que **buscar k ceros seguidos**: lento.
- **Lista ligada** — nodos P (proceso) / H (hueco) con inicio y tamaño, ordenada por dirección.
  - 🔢 **Fusión al liberar X** (fig. 3-7)
    1. A X B → A · B (X se vuelve hueco).
    2. A X · → A ··· (se une con el de la derecha).
    3. · X B → ··· B (se une con el de la izquierda).
    4. · X · → ····· (los tres en uno; la lista pierde 2 nodos).
- **Algoritmos de asignación** {#u3-ajustes}
  - **Primer ajuste** — el primer hueco que alcance. **Rápido**.
  - **Siguiente ajuste** — igual, pero **retoma desde donde quedó**. Un poco peor que el primero.
  - **Mejor ajuste** — el hueco más chico que alcance. 📌 **Desperdicia MÁS**: deja sobras diminutas inútiles; y es lento (recorre toda la lista).
  - **Peor ajuste** — el más grande. Tampoco funciona bien.
  - **Ajuste rápido** — listas separadas por tamaño. Rapidísimo, pero fusionar vecinos es caro.
  - Ejemplo: huecos 10, 4, 20, 18, 7, 9, 12, 15; pedidos 12, 10, 9 → primer 20/10/18; mejor 12/10/9; peor 20/18/15; siguiente 20/18/9.
  - ⚠️ En el siguiente ajuste salté al hueco de 9 cuando lo correcto era el **sobrante del hueco recién usado** (6 KB del de 14): la búsqueda arranca **donde quedó**, incluido ese hueco.
- **Sistema de colegas (buddy)** {#u3-colegas} — "sistema compañero" en el programa; en el libro está en Linux. Todo en **potencias de 2**: se parte a la mitad hasta el tamaño pedido; dos **colegas** libres se vuelven a unir.
  - + encontrar y fusionar es rapidísimo. − **fragmentación interna** enorme (pedís 65 páginas, te dan 128).
  - 🔗 Linux lo usa para los marcos y encima pone el **asignador de losas** [[u3-linux]].

## Tema 4 — Memoria virtual y paginación ★ {#u3-paginacion}

> 📖 cap. 3.3 y 3.3.1, págs. 188–193 (figs. 3-8 a 3-10)
> 📄 Repaso U3, pág. 7 — "Tema 4 — Memoria virtual y paginación"

- **Por qué** — intercambiar procesos enteros es lento (1 GB a 100 MB/s = 10 s). Antes: **sobrepuestos (overlays)** hechos a mano por el programador.
- **Memoria virtual** (Fotheringham, 1961) — cada programa tiene su espacio dividido en **páginas**; **no todas tienen que estar en RAM**. Según la cátedra: nace porque los programas son más grandes que la memoria.
- **Términos** {#u3-terminos}
  - **Dirección virtual** — la que genera el programa.
  - **Página** — pedazo de tamaño fijo del espacio **virtual**.
  - **Marco de página** — pedazo del mismo tamaño de la memoria **física**.
  - **MMU** — hardware que traduce en cada acceso [[u1-cpu]]. Las transferencias RAM↔disco son de **páginas completas**.
  - **Fallo de página** — la página no está presente → **trap** al SO.
- **Fig. 3-9** — 16 bits (64 KB virtuales), 32 KB de RAM, páginas de 4 KB → **16 páginas, 8 marcos**.
- **Traducción** {#u3-traduccion}
  - 🧠 **Regla de oro**: se **reemplaza el número de página por el número de marco**; el desplazamiento **no se toca**.
  - 🧠 Bits de desplazamiento = log₂(página): **1 KB → 10 · 2 KB → 11 · 4 KB → 12**.
  - 🔢 **Traducir a mano (método de la cátedra)**
    1. Pasar la dirección a binario (cada dígito hexa = 4 bits).
    2. Cortar los n bits bajos = desplazamiento (n según el tamaño de página).
    3. Los bits altos = número de página → buscar en la tabla.
    4. ¿P = 0? → fallo de página.
    5. Reemplazar la página por el **marco** y pegar el desplazamiento.
    6. Pasar a hexa y controlar en decimal: marco × tamaño + desplazamiento.
  - Ejemplos: 8196 → pág. 2, desp 4, marco 6 → **24580**; 0x2C3A con 1 KB → pág. 11, desp 58, marco 5 → **0x143A**; 0x1D7B con 2 KB → pág. 3, marco 9 → **0x4D7B**.
  - 📌 **¿Por qué potencia de 2?** Porque así la MMU **no divide ni multiplica**: corta bits y reemplaza. ⚠️ Respondí "para adivinar la página": no sirve en el examen.
  - ⚠️ Con 2 KB el desplazamiento tiene **11 bits**, no 12: en el examen separá con una barra exactamente donde cortás.
- 🔗 Mientras se trae la página del disco, el proceso queda **BLOQUEADO** y la CPU pasa a otro [[u2-transiciones]]: la memoria virtual encaja con la multiprogramación.

## Tema 5 — La tabla de páginas por dentro y el TLB ★ {#u3-tabla}

> 📖 cap. 3.3.2–3.3.3, págs. 193–198 (figs. 3-11 y 3-12)
> 📄 Repaso U3, pág. 9 — "Tema 5 — La tabla de páginas por dentro y el TLB"

- **Entrada de la tabla** (fig. 3-11) {#u3-entrada} — caché deshabilitada · referenciada · modificada · protección · presente/ausente · **número de marco** (el campo más importante).
  - **P (presente/ausente)** — lo pone el SO; 0 → fallo de página.
  - **Protección** — R/W/X; violarla → fallo de protección.
  - **M (modificada, "sucia")** — la pone el **hardware** al escribir; al desalojar, si M = 1 se **escribe al disco**, si no se descarta.
  - **R (referenciada)** — la pone el **hardware** al leer o escribir; la usan los algoritmos de reemplazo [[u3-reemplazo]].
  - **Caché deshabilitada** — para páginas mapeadas a registros de dispositivos. 🔗 Existe por la **E/S mapeada a memoria** [[u1-es]].
  - 📌 **La dirección en disco NO está en la tabla de páginas**: la tabla tiene solo lo que el hardware necesita para traducir; el SO guarda la ubicación en disco en sus propias tablas. ⚠️ Respondí que sí estaba (V/F del tema 5, incorrecto).
- **Los dos problemas** — (1) la traducción debe ser **rápida** (cada referencia) → TLB; (2) la tabla puede ser **enorme** (32 bits y 4 KB → 2²⁰ entradas por proceso) → tema 6.
- **TLB** {#u3-tlb} — búfer de traducción adelantada o memoria asociativa: hardware **dentro de la MMU**, chico (8 a 64 entradas), busca en **todas las entradas en paralelo**. Funciona por **localidad**.
  - Entrada: válida · **página virtual** · modificada · protección · marco. ⚖️ A diferencia de la tabla, el TLB **sí guarda la página virtual** porque no está indexado por página.
  - 🔢 **Traducción con TLB**
    1. ¿La página está en el TLB? Sí → ¿protección ok? → marco → física (**acierto**). Si viola la protección → fallo de protección.
    2. No → buscar en la tabla de páginas (en RAM).
    3. P = 1 → cargar la entrada en el TLB (desalojando una, cuyo **M vuelve a la tabla**) y traducir: **fallo suave**.
    4. P = 0 → **fallo de página** → disco: **fallo duro**.
  - **TLB por software** (SPARC, MIPS, HP PA) — ante un fallo de TLB, trap y **el SO** carga la entrada; MMU más simple.
  - 🔗 Es una caché de traducciones: misma idea y mismo cálculo de tiempo medio que la caché de la U1 [[u1-jerarquia]] [[u3-idea-cache]].
- ⚖️ **Fallo suave vs. fallo duro (del TLB)** {#u3-suave-duro} — suave: la página está en RAM pero no en el TLB, se actualiza el TLB, **nanosegundos**; duro: no está en RAM, hay que ir al **disco**, **milisegundos** (≈ un millón de veces más lento).
  - ⚠️ **Cuando una entrada sale del TLB, su bit M va a la tabla de páginas, NO al disco.** Al disco se escribe recién cuando la **página sale de la RAM** con M = 1. Lo respondí mal.
  - 🔗 Windows usa "suave/duro" para los fallos de página con el mismo sentido: encontrado en memoria vs. leído del disco [[u3-windows]].

## Tema 6 — Tablas de páginas para memorias grandes {#u3-multinivel}

> 📖 cap. 3.3.4, págs. 198–201 (figs. 3-13 y 3-14); resumen de la cátedra, págs. 12–15
> 📄 Repaso U3, pág. 11 — "Tema 6 — Tablas de páginas para memorias grandes"

- **El problema** — 32 bits y 4 KB → 2²⁰ entradas = **4 MB por proceso**, aunque use 12 MB.
- **Tabla multinivel** (fig. 3-13) — la dirección de 32 bits se corta **TP1 (10) | TP2 (10) | desplazamiento (12)**. La tabla superior tiene 1024 entradas, cada una cubre **4 MB**; las de 2º nivel, 1024 páginas de 4 KB.
  - Ejemplo del libro: proceso de 12 MB (texto abajo, datos, pila arriba) → **4 tablas** (1 superior + 3) = **16 KB** contra 4 MB. Los trozos del **hueco** no tienen tabla de 2º nivel (P = 0 en la superior).
  - 🔢 **Dividir 0x00403004** → `0000000001 | 0000000011 | 000000000100` → **TP1 = 1, TP2 = 3, desp = 4**. ⚠️ **Errata**: el libro en español dice TP2 = 2; los bits dan 3 (4M + 3·4096 + 4 = 4.206.596).
  - 🧠 Con 10|10|12, los **3 últimos dígitos hexa** son el desplazamiento; TP1 y TP2 sí van en binario (10 bits no coinciden con dígitos hexa).
  - Más de 3 niveles rara vez conviene: sin TLB, cada nivel suma un acceso a memoria.
  - Ejemplo de clase: 0x01C0A2F0 → TP1 = 7, TP2 = 10, desp = 0x2F0 → trozo de 28 a 32 MB.
  - 🔗 Es lo mismo que el **directorio de páginas + tabla de páginas** del Pentium (Dir 10 | Pág 10 | Desp 12) [[u3-pentium]]; Linux usa **cuatro niveles** [[u3-linux]].
- **Tabla invertida** (fig. 3-14) {#u3-invertida} — con **64 bits** ni el multinivel alcanza (2⁵² entradas). Una entrada **por marco físico** (no por página virtual), con el par **(proceso, página virtual)**; **una sola para todo el sistema**.
  - − traducir requiere **buscar** (n, p) en toda la tabla en cada acceso → se usa el **TLB** y, cuando falla, una **tabla hash** sobre la página virtual, recorrida **por software**; con tantas ranuras como marcos, la cadena promedio tiene **una** entrada.
  - ❓ **¿Qué función de hash?** El libro no lo dice; solo que las páginas con el mismo hash quedan **encadenadas** y que se compara el **par completo** (por las colisiones).
  - 🧠 Según la cátedra: **32 bits → multinivel; 64 bits → invertida + TLB.**
  - 📌 V/F: "la invertida tiene una entrada por página virtual de cada proceso y cada proceso tiene la suya" → **falso**.

## Tema 7A — Reemplazo de páginas: óptimo, NRU, FIFO, segunda oportunidad, reloj ★ {#u3-reemplazo}

> 📖 cap. 3.4–3.4.5, págs. 201–206 (figs. 3-15 y 3-16)
> 📄 Repaso U3, pág. 14 — "Tema 7A — Algoritmos de reemplazo de páginas"

- **El problema** — hay un fallo de página y no hay marcos libres: hay que elegir una **víctima**. Si tiene **M = 1** se escribe primero al disco; si está limpia, se descarta.
- **Óptimo** {#u3-optimo} — saca la que se va a usar **más tarde**. **No se puede implementar** (requiere el futuro); sirve de **referencia** (cota inferior de fallos).
  - 🔗 Igual que SJF, necesita un dato del futuro [[u2-sjf]] [[ideas]].
- **NRU (no usada recientemente)** {#u3-nru} — usa R y M; **el SO borra R en cada interrupción de reloj**, nunca M.
  - Clases: **0** (R0 M0) → **1** (R0 M1) → **2** (R1 M0) → **3** (R1 M1). Saca **una al azar de la clase más baja no vacía**.
  - 🧠 La clase 1 parece imposible, pero aparece cuando el reloj borra R de una página de clase 3.
  - 📌 NRU prefiere sacar una **modificada no usada** (clase 1) antes que una **limpia muy usada** (clase 2).
- **FIFO** — saca la que **llegó primero** (el supermercado que tira la harina). Casi no se usa puro.
- **Segunda oportunidad** ★ {#u3-segunda} — FIFO mirando el bit R de la más vieja.
  - 🔢 **Algoritmo (como lo toma la cátedra)**
    1. Ordenar las páginas **presentes** por llegada, de la más vieja a la más nueva.
    2. Mirar la más vieja: si **R = 1** → R = 0, **llegada = instante actual**, va al final de la cola.
    3. Repetir hasta encontrar una con **R = 0** → esa es la **víctima**.
    4. Si la víctima tiene M = 1 → se escribe al disco.
    5. La nueva página entra en el **marco que liberó** la víctima: P = 1, R = 1, M = 0 si es lectura (1 si es escritura), llegada = ahora.
    6. Traducir la dirección con ese marco.
    7. Escribir la **cola final**: según la cátedra, **de la más nueva (izquierda) a la más vieja (derecha)**, con el R de cada una.
  - Si todas tienen R = 1, da la vuelta completa y saca la primera: **degenera en FIFO pero siempre termina**. 📌 V/F "entra en un ciclo infinito" → falso.
  - Ejemplo de clase: 2 KB, instante 200, lectura de 0x4B3A → pág. **9** (fallo); se salvan la 11 y la 5; víctima la **2** (sucia → disco); entra en el **marco 6** → física **0x333A**; cola final **9(1) → 5(0) → 11(0) → 14(1)**.
  - ⚠️ **Me dio 0x3CEE en vez de 0x333A** y no sabía qué era la "cola final". Es ★★★: repetir ejercicios. El marco **reemplaza** los 5 bits de página; el desplazamiento (11 bits) se copia igual.
  - ⚠️ Mostrar los pasos de las páginas salvadas: el examen pide **cómo se llega** a la víctima, no solo cuál es.
- **Reloj** {#u3-reloj} — segunda oportunidad **sin mover páginas**: lista **circular** y una **manecilla**. R = 1 → R = 0 y avanza; R = 0 → víctima, la nueva toma su lugar y la manecilla avanza. Mismas víctimas que la segunda oportunidad, más eficiente.
- Cadena 7 0 1 2 0 3 0 4 2 3 0 3 2 con 3 marcos: **óptimo 7, FIFO 10, segunda oportunidad 9, reloj 9, LRU 9**.

## Tema 7B — LRU, envejecimiento, conjunto de trabajo y WSClock ★ {#u3-lru}

> 📖 cap. 3.4.6–3.4.10, págs. 205–215 (figs. 3-17 a 3-22)
> 📄 Repaso U3, pág. 16 — "Tema 7B — LRU y sus aproximaciones; conjunto de trabajo y WSClock"

- 🧠 **En una línea**: LRU es el mejor algoritmo **realizable**, pero caro; todo lo demás son formas baratas de imitarlo.
- **LRU (menos usada recientemente)** — saca la que hace **más tiempo** que no se usa. Exacto: lista ordenada actualizada en **cada** referencia (carísimo) o hardware.
  - **Contador de 64 bits** por instrucción, copiado en la entrada al referenciar; sale la de menor contador.
  - **Matriz n × n** (fig. 3-17) — al referenciar la página k: **fila k en 1, columna k en 0**; sale la de **fila más chica** (en binario). 🧠 Para recitar: *«fila en 1, columna en 0; la fila más chica sale».*
- **NFU** — un contador por página; en cada pulso se le **suma R**. ⚠️ **Nunca olvida**: lo muy usado en el pasado le gana a lo que se usa ahora.
- **Envejecimiento** {#u3-envejecimiento} — en cada pulso: **desplazar a la derecha** y meter **R por la izquierda**; sale el **menor valor**.
  - Ejemplo de clase: contadores 80, 48, 160, 144 → sale la página **1**; con NFU las cuatro valen 2 (empate).
  - 🧠 NFU mide **frecuencia**; envejecimiento mide **recencia**, que es lo que aproxima a LRU. ⚠️ Me faltó esa conclusión.
  - 📌 Dos diferencias con LRU verdadero: (1) no distingue el orden **dentro de un mismo pulso** (empates); (2) tiene **horizonte finito** (8 bits: más allá de 8 pulsos no distingue).
  - ⚠️ **Errata** fig. 3-18, página 2: debe decir **00010000** y **10001000**.
  - ❓ **Las columnas de la fig. 3-18 son las páginas**; cada fila es un pulso. ❓ El contador **no cuenta unos**: es el número binario que se forma.
- **Conjunto de trabajo** {#u3-conjunto-trabajo} — las páginas que el proceso usa **en este momento**. **w(k, t)** = páginas usadas en las k referencias más recientes.
  - **Paginación bajo demanda** — arrancar sin páginas e ir fallando. **Prepaginación** — cargar el conjunto de trabajo antes de reanudar (modelo del conjunto de trabajo).
  - **Localidad de referencia** — en cada fase el proceso usa pocas páginas. Si el conjunto no entra → **sobrepaginación** [[u3-sobrepaginacion]].
  - Aproximación práctica: lo usado en los últimos **τ de tiempo virtual**. ⚠️ **Tiempo virtual** = CPU del **propio** proceso, no el tiempo real.
  - 🔢 **Algoritmo en el fallo (fig. 3-20)** — para cada página: edad = tiempo virtual actual − último uso.
    1. R = 1 → último uso = actual (está en el conjunto, no sale).
    2. R = 0 y edad > τ → **víctima** (fuera del conjunto); el recorrido sigue para actualizar.
    3. R = 0 y edad ≤ τ → se reserva; se anota la más vieja.
    4. Ninguna fuera → sale la **más vieja con R = 0**; si todas tienen R = 1 → una al azar, mejor limpia.
- **WSClock** ★ {#u3-wsclock} — el conjunto de trabajo **montado sobre el reloj**: anillo con manecilla.
  - 🔢 **Paso de la manecilla**
    1. R = 1 → R = 0 y avanza.
    2. R = 0, edad > τ y **limpia** → **víctima**; la nueva entra ahí.
    3. R = 0, edad > τ y **sucia** → se **planifica su escritura** y **avanza** (no sale todavía).
    4. R = 0, edad ≤ τ → avanza.
    5. Si da la vuelta entera: si hubo escrituras, sigue hasta que una quede limpia; si no hubo ninguna, sale cualquier limpia, y si no, la actual.
  - ⚠️ **Lo más preguntado**: la vieja **sucia no sale** ni se copia en ese momento; se **planifica la escritura** y la manecilla sigue, para no frenar el fallo esperando el disco. Lo respondí mal (dije que se copiaba y quedaba con M = 0).
- **Resumen (fig. 3-22)** — los dos mejores en la práctica: **envejecimiento** (basado en LRU) y **WSClock** (basado en el conjunto de trabajo).

## Tema 8A — Diseño: sobrepaginación, local/global, PFF, tamaño de página ★ {#u3-diseno}

> 📖 cap. 3.4.8 (pág. 209) y 3.5.1–3.5.3, págs. 216–220 (figs. 3-23 y 3-24)
> 📄 Repaso U3, pág. 21 — "Tema 8A — Cuestiones de diseño: sobrepaginación, local/global, tamaño de página"

- **Sobrepaginación (thrashing / hiperpaginación)** {#u3-sobrepaginacion} — el proceso pasa más tiempo **paginando** que ejecutando: falla cada pocas instrucciones porque su conjunto de trabajo no entra.
  - 🧠 **No es culpa del algoritmo de reemplazo**: si la **suma de los conjuntos de trabajo** supera la RAM, aparece igual.
  - ⚠️ En el escenario de la clase no la nombré ni di la causa ni la solución. Respuesta completa: **sobrepaginación → control de carga (swapping de un proceso entero)**.
  - 🔗 En `vmstat`: **si/so altos sostenidos y wa alto** [[u3-linux]].
- **Reemplazo local vs. global** (fig. 3-23) {#u3-local-global} — local: la víctima sale del **mismo proceso** (tamaño fijo); global: de **cualquier** proceso (tamaño variable). En la fig. 3-23, local saca **A5**, global saca **B3**.
  - En general **global funciona mejor**, sobre todo si el conjunto de trabajo varía.
  - 📌 FIFO y LRU sirven con las dos; **conjunto de trabajo y WSClock solo como locales**.
- **Asignación de marcos** — **equitativa** (iguales para todos) o **proporcional** al tamaño, con un **mínimo**. Ejemplo de clase: 12416 marcos / 10 procesos = 1241 cada uno y sobran 6.
- **PFF (frecuencia de fallos de página)** (fig. 3-24) {#u3-pff} — por encima de la línea **A** → darle más marcos; por debajo de **B** → sacarle marcos. Media móvil: (m + x) / 2.
  - ⚠️ **PFF decide CUÁNTOS marcos tiene cada proceso, NO CUÁL página sale.**
- **Control de carga** ★ {#u3-control-carga} — si todos están por encima de A y ninguno por debajo de B → **sacar procesos enteros al disco** (swapping) y repartir sus marcos.
  - 📌 *«PFF indica que algunos necesitan más memoria y ninguno necesita menos → la única solución real es reducir la cantidad de procesos en memoria.»*
  - 🧠 Por eso **el intercambio sigue existiendo aunque haya paginación**: no para conseguir páginas, sino para **bajar el grado de multiprogramación** [[u1-multiprog-modelo]]. Se parece a la **planificación de dos niveles** [[u2-dos-niveles]].
  - Tampoco hay que bajar demasiado la multiprogramación: la CPU queda ociosa.
- **Tamaño de página** ★ {#u3-tamano} — chica: menos **fragmentación interna** (½ página por segmento) pero tabla más grande; grande: al revés.
  - 🧠 **Sobrecarga = s·e/p + p/2** (s = tamaño promedio del proceso, e = bytes por entrada). **Óptimo: p = √(2se)**. En el óptimo **los dos términos son iguales**.
  - Ejemplos: s = 1 MB, e = 8 B → p = 4 KB; ejercicio de clase → 8 KB. ⚠️ No entendí que cada término valía 4 KB: es la marca del óptimo.

## Tema 8B — Compartir memoria: páginas compartidas, copia en escritura, DLL ★ {#u3-compartir}

> 📖 cap. 3.5.4–3.5.9, págs. 221–227 (figs. 3-25 a 3-27)
> 📄 Repaso U3, pág. 24 — "Tema 8B — Compartir memoria: páginas y bibliotecas compartidas, copia en escritura"

- **Espacios I y D separados** (fig. 3-25) — un espacio para instrucciones y otro para datos; duplica el espacio disponible. El enlazador debe saberlo (los datos arrancan en la virtual 0).
- **Páginas compartidas** (fig. 3-26) — varios procesos con el **mismo programa** comparten las páginas de **texto** (solo lectura): dos tablas de páginas apuntan a los mismos marcos.
  - ⚠️ Si se saca a A con todas sus páginas, **B empieza a fallar**; si A termina, las páginas **siguen en uso**: hacen falta estructuras que lleven la cuenta.
- **Copia en escritura (copy-on-write)** ★ {#u3-cow} — tras `fork`, padre e hijo comparten **todas** las páginas marcadas **solo lectura**; al escribir → **trap** → se copia **esa sola página** y las dos copias quedan L/E.
  - 🔢 **Escritura en una página compartida con COW**
    1. El proceso escribe en una página marcada de solo lectura.
    2. La MMU genera un **trap** (violación de protección).
    3. El SO ve que la página es copia en escritura (no un error real).
    4. Copia la página en un marco nuevo y actualiza la tabla de ese proceso.
    5. Marca las dos copias como lectura/escritura.
    6. Reinicia la instrucción, que ahora tiene éxito.
  - 🔗 En `fork` + `execve` el hijo descarta su espacio enseguida: sin COW, el fork habría copiado todo para tirarlo [[u2-fork]].
  - 📌 *«El texto se comparte siempre porque es de solo lectura; COW solo cambia qué pasa con los datos y la pila.»* Ejemplo de clase: 12 compartidas y 4 copiadas.
  - ⚠️ El mismo trap puede ser COW o un **error real** (escribir en el código) → en ese caso, **señal** al proceso.
- **Bibliotecas compartidas (DLL)** {#u3-dll} — una sola copia en RAM para todos; se **pagina bajo demanda**; se actualiza sin recompilar.
  - **Problema de la reubicación** (fig. 3-27): cada proceso la mapea en otra dirección virtual y **hay una sola copia física**, así que no se pueden reubicar las direcciones absolutas para cada uno.
  - Solución: **código independiente de la posición** (solo desplazamientos relativos). ⚠️ Me faltaron el porqué (una sola copia) y el término.
  - 🔗 Windows comparte EXE y DLL igual y marca COW las páginas escribibles de las imágenes [[u3-windows]].
- **Archivos asociados a memoria** — mapear un archivo en el espacio virtual y leerlo como memoria; las DLL son un caso particular. 🔗 `mmap` en Linux [[u3-linux]], `MapViewOfFile` en Windows.
- **Política de limpieza: demonio de paginación** {#u3-limpieza} — proceso en segundo plano que mantiene **marcos libres** y **escribe las páginas sucias** antes de que hagan falta. Funciona como un **reloj de dos manecillas** (la de adelante limpia, la de atrás reclama).
  - 🔗 Es el **escritor de páginas modificadas** de Windows [[u3-windows]].
- **Interfaz de memoria virtual** — dar al programador control sobre su mapa (memoria compartida distribuida, mensajes sin copiar).

## Tema 9 — Implementación: el fallo de página paso a paso ★ {#u3-fallo}

> 📖 cap. 3.6.1–3.6.6, págs. 227–234 (figs. 3-28 a 3-30)
> 📄 Repaso U3, pág. 28 — "Tema 9 — Cuestiones de implementación: el fallo de página paso a paso"

- **Los 4 momentos en que el SO trabaja con la paginación**
  - **Crear** un proceso — tamaño inicial, **crear e inicializar la tabla de páginas**, reservar el **área de intercambio** en disco, anotar en la tabla de procesos.
  - **Ejecutar** — **reiniciar la MMU**, **vaciar el TLB** (tiene restos del anterior), cargar la tabla del nuevo; opcionalmente prepaginar.
  - **Fallo de página** — los 10 pasos.
  - **Terminar** — liberar tabla, páginas y espacio en disco; las **compartidas** cuando termina el **último** que las usa.
- 🔢 **Manejo de un fallo de página: los 10 pasos** ★ {#u3-diez-pasos}
  1. **Hardware**: trap al kernel; se guarda el **PC** en la pila (y a veces el estado de la instrucción).
  2. **Rutina en ensamblador**: guarda los registros y llama al SO.
  3. **SO**: averigua qué **página virtual** se necesita (registro de hardware o analizando la instrucción).
  4. **SO**: ¿dirección válida y **protección** ok? Si no → **señal** o se elimina el proceso. Si sí, busca un **marco libre**; si no hay, corre el **algoritmo de reemplazo**.
  5. Si la víctima está **sucia**: se planifica su escritura al disco, **cambio de contexto** (el proceso queda **BLOQUEADO**) y el marco se marca **ocupado**.
  6. Cuando el marco está limpio: busca la **dirección en disco** de la página y planifica la lectura (el proceso sigue suspendido).
  7. **Interrupción de disco**: se actualiza la **tabla de páginas** (marco, P = 1) y el marco queda normal; el proceso pasa a **LISTO**.
  8. Se **respalda la instrucción**: el PC vuelve al inicio de la instrucción que falló.
  9. Se **planifica** el proceso y se vuelve a la rutina en ensamblador.
  10. La rutina **recarga los registros** y vuelve a modo usuario; la instrucción se reejecuta.
  - 🧠 **1–2 y 9–10 son espejo**: es el esquema del **tratamiento de una interrupción** [[u1-seq-interrupcion]] y del **cambio de contexto** [[u2-seq-interrupcion-so]].
  - 🧠 El fallo de página es un **trap** (sincrónico, lo causa la instrucción); la **interrupción** de dispositivo aparece recién en el paso 7.
  - ⚠️ El proceso pasa a **LISTO en el paso 7**, no en el 9; el paso 9 dice que se **planifica** [[u2-transiciones]].
  - ⚠️ La dirección en disco del paso 6 **no está en la tabla de páginas** [[u3-entrada]].
  - ⚠️ **Errata** del paso 4: el libro dice "no ha ocurrido un fallo de página"; tiene que decir "no hubo **violación de protección**".
  - ⚠️ Matiz de mi respuesta: con dirección inválida, el proceso recibe una **señal** o se elimina; y el marco se marca **ocupado** durante la E/S.
- **Respaldo de instrucción** (fig. 3-28) — al fallar, el PC puede valer 1000, 1002 o 1004 según qué operando falló, y puede haber **autoincrementos** a medio hacer. Algunas CPU guardan el PC de inicio en un **registro oculto**; si no, el SO lo deduce.
- **Bloqueo de páginas (pinning)** {#u3-pinning} — un proceso espera E/S con DMA a un búfer; otro proceso falla y el algoritmo elige justo ese marco → la E/S escribe sobre la página nueva y **corrompe las dos**.
  - Solución: **fijar** (pin) la página mientras dura la E/S, o hacer la E/S a **búferes del kernel** y copiar después.
  - 🔗 El **DMA** trabaja con **direcciones físicas** y no se entera de que el SO cambió el dueño del marco [[u1-dma]]. En Windows, `VirtualLock` [[u3-windows]].
- **Almacén de respaldo** (fig. 3-29) — (a) **área de intercambio estática**: cada proceso tiene su área y la página va en origen + número de página (cálculo trivial; − los datos y la pila crecen); (b) **dinámica**: lugar solo cuando se saca, con un **mapa de disco** por proceso.
  - 🔗 Windows usa la idea dinámica: archivo de paginación **justo a tiempo** [[u3-windows]].
- **Separación de política y mecanismo** (fig. 3-30, viene de Mach) — tres partes: **manejador de la MMU** (dependiente de la máquina), **manejador de fallos** (en el kernel) y **paginador externo** (en espacio de usuario). ⚠️ El libro dice "dos partes" y lista tres.
  - El algoritmo de reemplazo suele quedar en el kernel: el paginador externo **no ve los bits R y M**.
  - 🔗 Mecanismo contra política [[u1-mecanismo-politica]] [[u2-politica]].

## Tema 10A — Segmentación ★ {#u3-segmentacion}

> 📖 cap. 3.7 y 3.7.1, págs. 234–238 (figs. 3-31 a 3-34)
> 📄 Repaso U3, pág. 31 — "Tema 10A — Segmentación"

- **El problema** (fig. 3-31) — un compilador con 5 tablas que crecen (texto fuente, símbolos, constantes, árbol sintáctico, pila) en un espacio **unidimensional**: chocan aunque haya lugar en otra. Salidas malas: abortar o hacer de **Robin Hood**.
- **Segmento** {#u3-segmento} — espacio de direcciones **independiente**, de 0 a un máximo, de **longitud variable** que puede cambiar durante la ejecución. Es una **entidad lógica** que el programador conoce (procedimiento, arreglo, pila); en general no mezcla tipos.
  - **Dirección bidimensional**: (número de segmento, dirección dentro del segmento).
- **Ventajas** — (1) crecimiento independiente; (2) **vinculación más simple**: cada procedimiento en (n, 0), recompilar uno no cambia los demás; (3) **compartición** (una biblioteca gráfica en un segmento; con paginación solo se **simula**); (4) **protección por tipo** (procedimiento solo ejecución; arreglo L/E no ejecutable).
  - 🧠 La protección tiene sentido en segmentación porque **cada segmento tiene un solo tipo**; el contenido de una página es **accidental**.
- **Paginación vs. segmentación (fig. 3-33)** ★ {#u3-pag-vs-seg}
  - ¿El programador tiene que saber? Paginación **No** / segmentación **Sí**.
  - ¿Cuántos espacios lineales? **1** / **muchos**.
  - ¿Puede superar la memoria física? **Sí** / **Sí**. 📌 Es la única fila igual: no es una diferencia.
  - ¿Proteger procedimientos y datos por separado? No / Sí. ¿Tablas que cambian de tamaño? No / Sí. ¿Compartir procedimientos? No / Sí.
  - ¿Para qué se inventó? Paginación: un espacio lineal **grande** sin comprar RAM. Segmentación: espacios **lógicamente independientes** para **compartir y proteger**.
  - 🧠 La paginación es para **el tamaño**; la segmentación es para **la organización**.
- **Segmentación pura y tablero de ajedrez** (fig. 3-34) {#u3-tablero} — las páginas son de tamaño fijo y los segmentos no → con el tiempo quedan **segmentos y huecos alternados**: **efecto tablero de ajedrez** o **fragmentación externa**. Se arregla con **compactación** (según la cátedra, costosa).
  - ⚖️ **Paginación → fragmentación interna; segmentación pura → fragmentación externa.** 🔗 Mismo problema de huecos que el intercambio [[u3-intercambio]].
- **Traducción (s, d)** (complemento: el libro no da una cuenta) — tabla de segmentos[s] = {base, límite, protección}: ¿existe s? ¿d < límite? ¿la protección permite? → física = **base + d**.
  - ⚖️ Acá se **SUMA** la base; en paginación se **PEGAN** marco y desplazamiento [[u3-traduccion]]. 🔗 Es base/límite [[u3-base-limite]] con un par por segmento.
  - Ejemplo de clase: (1, 1300) escribir con base 5000, límite 1400, RW → **6300**; (0, 700) con límite 600 → trap (fuera del segmento); (2, 50) escribir en R → trap (protección). Los dos traps son distintos y los dos terminan en **SIGSEGV**.

## Tema 10B — Segmentación con paginación: MULTICS y Pentium ★ {#u3-seg-pag}

> 📖 cap. 3.7.2–3.7.3, págs. 238–247 (figs. 3-35 a 3-43)
> 📄 Repaso U3, pág. 34 — "Tema 10B — Segmentación con paginación: MULTICS y Pentium"

- **Idea** — **paginar cada segmento**: de la paginación, tamaño uniforme y no hace falta el segmento entero en RAM (se acaba el tablero de ajedrez); de la segmentación, modularidad, protección y compartición.
- **MULTICS** {#u3-multics} — hasta **2¹⁸ segmentos** de hasta **65.536 palabras** de 36 bits; páginas de **1024 palabras**.
  - **Dirección de 34 bits**: segmento **(18)** | página **(6)** | desplazamiento **(10)**.
  - **Tabla de segmentos** con un **descriptor** por segmento; es tan grande que **es un segmento y se pagina**.
  - **Descriptor** — si está en memoria; **puntero de 18 bits** a la tabla de páginas (físicas de 24 bits, alineadas a 64 bytes); longitud en páginas; protección.
  - 📌 **La dirección en disco NO está en el descriptor**: está en otra tabla, la del **manejador de fallos de segmento**. ⚠️ Me faltó decirlo así y hablé de "marcos en el disco" (los marcos son de la RAM).
  - 🔢 **Referencia a memoria en MULTICS**
    1. El número de segmento indexa el segmento de descriptores → descriptor.
    2. ¿La tabla de páginas del segmento está en memoria? No → **fallo de segmento**. ¿Violación de protección? → trap.
    3. Se examina la entrada de la página: no está → **fallo de página**; está → origen del marco.
    4. Origen del marco + desplazamiento = dirección física.
    5. Se hace la lectura o escritura.
  - ⚖️ **Fallo de segmento** (falta la **tabla de páginas** del segmento) vs. **fallo de página** (la tabla está; falta la **página**). Después de un fallo de segmento puede venir un fallo de página.
  - **TLB de 16 entradas**, compara (segmento, página) en paralelo; tiene protección y un campo **edad** para sacar la de uso menos reciente.
- **Intel Pentium** {#u3-pentium} — **16K segmentos** de hasta mil millones de palabras de 32 bits.
  - **LDT** (una **por programa**: código, datos, pila) y **GDT** (**una sola**: segmentos del sistema y del SO).
  - **Selector** de 16 bits en un registro de segmento (**CS** código, **DS** datos): **índice (13) | TI (1: 0 = GDT, 1 = LDT) | nivel de privilegio (2)** → 8K descriptores por tabla. El **descriptor 0 está prohibido**.
  - Truco: se ponen en 0 los 3 bits bajos del selector y se suma la dirección de la tabla (cada descriptor ocupa **8 bytes**). Ejemplo del libro: **selector 72** → índice 9, GDT, en **GDT + 72**.
  - 🔢 **Traducción (selector, desplazamiento)**
    1. Del selector se obtiene el **descriptor** (base 32 bits, límite 20 bits, G, P, DPL, tipo).
    2. ¿Selector 0 o **P = 0**? → trap.
    3. ¿Desplazamiento más allá del **Límite**? → trap. **G = 0**: límite en **bytes** (hasta 1 MB); **G = 1**: en **páginas de 4 KB** (hasta 2³² bytes).
    4. **Dirección lineal = Base + desplazamiento** (se **suma**).
    5. Paginación deshabilitada → física = lineal (**segmentación pura**).
    6. Habilitada → la lineal es virtual: **Dir (10) | Página (10) | Desp (12)** → directorio de páginas → tabla de páginas → marco + Desp. Antes se consulta el **TLB** de (Dir, Página).
  - Dos niveles porque un segmento podría tener 1 millón de páginas; cada tabla cubre **4 MB**, y un segmento chico paga solo **dos páginas**.
  - 🧠 **Paginación deshabilitada → segmentación pura. Todos los segmentos con Base 0 y Límite máximo → paginación pura**: así funcionan todos los SO actuales en el Pentium (solo OS/2 usó todo). Según la cátedra, "usan paginación y simulan segmentación mínima".
  - 🧠 Método para el ejercicio: selector **en binario** (13 | 1 | 2); límite **en decimal** (× 4096 si G = 1); lineal **sumando en hexa**; Desp = **3 últimos dígitos hexa**; Dir y Página: los 5 primeros hexa **en binario** cortados 10 | 10; física = **pegar** marco y Desp. Dar el resultado en hexa.
  - Ejemplo de clase: selector 0x002F → índice 5, LDT, nivel 3; base 0x00300000, límite 8 páginas (32 KB), desp 0x2345 → lineal **0x00302345** → Dir 0, Pág 0x302, Desp 0x345 → marco 0x0A1B0 → **0x0A1B0345**.
- **Anillos de protección** (fig. 3-43) {#u3-anillos} — 4 niveles: **0 kernel · 1 llamadas al sistema · 2 bibliotecas compartidas · 3 usuario**. El nivel actual está en **2 bits del PSW**.
  - Se puede acceder a **datos de un nivel más alto** (menos privilegiado); a uno inferior → trap.
  - Llamar a otro nivel: el CALL lleva un selector de **compuerta de llamada**, que da un **punto de entrada oficial**. Vienen de los anillos de MULTICS.
  - 🔗 Los anillos 0 y 3 son el **modo kernel y el modo usuario** [[u1-modos]]; la compuerta es la forma controlada del **TRAP** de una llamada al sistema [[u1-trap]].

## Tema 11 — Casos de estudio: caché, Linux y Windows {#u3-casos}

> 📖 cap. 1.3.2, págs. 23–25; 10.4.2–10.4.3, págs. 761–767; 11.5, págs. 879–894; apunte de comandos de memoria
> 📄 Repaso U3, pág. 39 — "Tema 11 — Casos de estudio: caché y Linux"; pág. 42 — "Tema 11C — El administrador de memoria de Windows"

- **Caché** {#u3-cache} — la RAM se divide en **líneas de 64 bytes**; **acierto** ≈ 2 ciclos; **fallo** → a la RAM con castigo de tiempo. La controla el **hardware** de manera parcial.
  - 🔢 **Las 4 preguntas de cualquier caché**
    1. **Cuándo** se pone un elemento nuevo.
    2. **En qué línea** se pone.
    3. **Qué elemento se saca** cuando falta lugar.
    4. **Dónde se escribe** el desalojado en la memoria más grande.
  - Ejemplo del libro: **4096 líneas de 64 B** → bits **6 a 17** = línea, bits **0 a 5** = byte. Ejemplo de clase: 0x0000A1C5 → línea **647 (0x287)**, byte **5**.
  - **L1** dentro de la CPU (16 KB; una de instrucciones y otra de datos); **L2** de varios MB (1–2 ciclos más). L2 **compartida** (Intel, controlador más complejo) o **por núcleo** (AMD, más difícil la consistencia) [[u2-coherencia]].
  - 🧠 El SO cachea también bloques de archivos, traducciones de rutas y URL → IP.
- **Linux** {#u3-linux}
  - **`malloc`** es un procedimiento de **biblioteca de ANSI C**, no una llamada al sistema; **POSIX no especifica** llamadas de memoria ("pasar la cubeta").
  - `brk(direc)` — cambia el tamaño del **segmento de datos**. `mmap(direc, lon, prot, banderas, fd, despl)` — **mapea un archivo** (direc y lon múltiplos de página; el archivo tiene que estar abierto). `munmap(direc, lon)` — desmapea.
  - 📌 **`free`, `calloc` y `realloc` no están en el material** (solo `malloc`). Lo estándar de C, como complemento: free devuelve, calloc pide e inicializa en cero, realloc cambia el tamaño.
  - 3 GB de usuario + 1 GB de kernel (32 bits); tablas de **cuatro niveles**; **algoritmo de colegas** [[u3-colegas]] + **asignador de losas** + **vmalloc**.
  - **Comandos de la cátedra**:
    - `free -h` — mirar **available**, no free: Linux usa la RAM libre como **buff/cache**.
    - `smem -r -k` — **USS** = exclusiva; **PSS** = privada + parte proporcional de la compartida (la mejor para comparar); **RSS** = cuenta la compartida entera (**exagera**). 🔗 RSS vs. PSS es la compartición de páginas [[u3-compartir]].
    - `vmstat 1` — `r` alto: esperan CPU; `b`/`wa` altos: esperan E/S; **`si`/`so` altos: swap intenso** (sobrepaginación) [[u3-sobrepaginacion]]; `cs`: cambios de contexto.
    - `cat /proc/meminfo` — MemAvailable, **Dirty** (= bit M), Active/Inactive, **PageTables**.
  - ⚠️ En vmstat, **`id` bajo NO es "CPU ociosa"**: en la sobrepaginación el tiempo se va a **wa** (espera de disco) y **sy** (kernel atendiendo fallos), y casi nada a **us**.
- **Windows** {#u3-windows}
  - **Espacio** (x86): 4 GB = **2 GB usuario + 2 GB kernel** (3/1 opcional en servidores); los **64 KB de abajo y de arriba son inválidos** (atrapan punteros nulos); el kernel está en el espacio de cada proceso para que la **llamada al sistema no cambie el mapa**. Páginas de 4 KB (y de 4 MB para el TLB). **No usa segmentación** [[u3-pentium]].
  - **Estados de una página virtual**: **inválida** (referencia → violación de acceso), **reservada** (no se usa para otra cosa; ej.: la pila, páginas de guardia) y **confirmada** (tiene código o datos).
  - **Archivo de paginación "justo a tiempo"**: el lugar se asigna recién al **sacar** la página; permite **agrupar** escrituras contiguas; si todo entra en RAM, no hace falta. Hasta 16 archivos. El código (EXE, DLL) se relee del archivo del programa.
  - **API Win32**: VirtualAlloc/Free/Protect/Query, **VirtualLock** (= pinning [[u3-pinning]]), CreateFileMapping/MapViewOfFile (= mmap). Regiones en límites de **64 KB**. **VAD** por región, en un **árbol balanceado**.
  - **Fallos de página: 5 categorías** — (1) no confirmada → violación de acceso; (2) violó permisos → violación de acceso; (3) **copia en escritura** → copia privada y reintenta [[u3-cow]]; (4) **crece la pila** → página en ceros; (5) confirmada pero no asignada → fallo normal.
  - 📌 (2) y (3) tienen el **mismo síntoma** (escribir en solo lectura), pero la 3 no es un error.
  - ⚖️ **Fallo suave** (la página se encuentra en memoria: lista en espera o de modificadas, compartida, página en ceros) vs. **fallo duro** (hay que leer del disco). **SuperFetch** prepagina a la lista en espera y convierte duros en suaves.
  - **PTE x86**: 20 bits de marco + P, R/W, U/S, **A** (= R), **D** (= M), G, PCD, PWT, AVL. A y D los pone el hardware → aproximación de LRU [[u3-envejecimiento]].
  - **Reemplazo**: conjunto de trabajo **por proceso** con **mínimo** (20–50) y **máximo** (45–345), no son límites duros; actúa solo si escasea la memoria, cada 1 s, en **3 niveles**: mucha memoria → envejece con el bit A; empieza a escasear → reemplaza las más viejas; escasa → recorta por debajo del máximo. 🔗 Local con tamaño variable + envejecimiento + conjunto de trabajo [[u3-local-global]] [[u3-conjunto-trabajo]].
  - **Las 5 listas** (base de datos **PFN**): **modificadas**, **en espera**, **libres**, **en ceros**, **defectuosas**.
  - 🔢 **Transiciones de la fig. 11-36**
    1. Desalojo del conjunto de trabajo → **modificadas** (sucia) o **en espera** (limpia). No se escribe al disco en ese momento.
    2. **Fallo suave**: de modificadas o en espera vuelve al conjunto de trabajo, sin E/S.
    3. Termina el proceso → **libres** (sus páginas sucias **no** se escriben).
    4. **Escritor de páginas modificadas** → escribe al disco y pasa a **en espera** [[u3-limpieza]].
    5. Desasignación → **libres** (salvo compartidas).
    6. Página referenciada que hay que leer del disco (**fallo duro**) → toma un marco **libre** (se sobrescribe entero).
    7. Hilo **ZeroPage** (prioridad **mínima**) → **en ceros**, por **seguridad**.
    8. Se necesita una página cero (crece la pila, página nueva) → del conjunto **en ceros**.
  - ⚠️ Para copiar una página COW alcanza una **libre**: se sobrescribe entera; las páginas **en ceros** son para cuando el contenido no se sobrescribe.

## Cierre de la U3 y lo que más se toma {#u3-examen}

> 📄 Repaso U3, pág. 46 — "Cierre de la Unidad 3"

- **Los 8 puntos**
  1. **Abstraer la memoria**: base y límite, intercambio, huecos, mapa de bits y listas, primer/siguiente/mejor/peor ajuste [[u3-espacio]] [[u3-ajustes]].
  2. **Paginación**: página | desplazamiento, MMU, tabla (P, R, M, protección, marco), se **pega** el marco [[u3-traduccion]].
  3. **Rápida y chica**: TLB, fallo suave/duro, multinivel e invertida [[u3-tlb]] [[u3-multinivel]].
  4. **Reemplazo**: óptimo, NRU, FIFO (Belady), segunda oportunidad, reloj, LRU, envejecimiento, conjunto de trabajo, WSClock [[u3-reemplazo]] [[u3-lru]].
  5. **Diseño**: local/global, PFF, sobrepaginación y control de carga, p = √(2se), compartición y COW, limpieza [[u3-diseno]] [[u3-compartir]].
  6. **Fallo de página en 10 pasos**, respaldo de instrucción, pinning [[u3-diez-pasos]].
  7. **Segmentación**: fig. 3-33, fragmentación externa; MULTICS y Pentium [[u3-pag-vs-seg]] [[u3-seg-pag]].
  8. **Casos reales**: caché, Linux (brk/mmap, comandos), Windows (suave/duro, 5 listas) [[u3-casos]].
- **Lo que más se toma** (parciales, prácticos y exámenes del material)
  - ★★★ **Traducción de dirección virtual a física** en binario o hexa, con páginas de 1 KB y 4 KB [[u3-traduccion]].
  - ★★★ **Segunda oportunidad con la tabla de páginas** (R, M, P, marco): víctima, justificación, tabla modificada y **cola final** [[u3-segunda]].
  - ★★ **Contar fallos** con N marcos en FIFO, LRU y óptimo [[u3-reemplazo]].
  - ★★ Teoría: los **10 pasos**, la **sobrepaginación** y su solución, **paginación vs. segmentación** [[u3-diez-pasos]] [[u3-sobrepaginacion]] [[u3-pag-vs-seg]].
- **Simuladores de la unidad** (en `unidades/u03-memoria/visuales/`) — `asignacion_memoria.html`, `traduccion_direcciones.html`, `tlb.html`, `tablas_paginas.html`, `reemplazo_paginas.html` (con la pestaña 📝 Examen), `lru_aproximaciones.html`, `diseno_paginacion.html`, `copia_en_escritura.html`, `fallo_de_pagina.html`, `segmentacion.html`, `segmentacion_paginada.html`, `listas_paginas_windows.html`.

# U4 — Sistemas de archivos {#u4}

> 📖 Tanenbaum, cap. 4 completo (págs. 255–324) + 9.3 protección (págs. 622–641) + 10.6 Linux (págs. 779–803) + 11.8 NTFS (págs. 906–915) + 8.4.4 (págs. 591–596) + apuntes de la cátedra (resumen U4, práctica de FAT, nodos-i y FAT32, comandos de sistemas de archivos)
> 📄 Repaso U4, 35 págs. — la clase completa; mapa de la unidad en la pág. 1; cierre y lo que más se toma en las págs. 33–34

La pregunta que recorre la unidad: **¿cómo guardamos información que sobreviva al proceso, en un disco que solo sabe «leer el bloque k» y «escribir el bloque k»?** Primero se mira desde el **usuario** (archivos, directorios), después desde el **implementador** (asignación, nodos-i, directorios por dentro, bitácora, espacio libre, consistencia), después casos reales (CD-ROM, FAT, V7, NTFS, NFS, Linux) y la **protección**.

## Tema 1 — Archivos {#u4-archivos}

> 📖 cap. 4.1, págs. 255–268 (figs. 4-1 a 4-5)
> 📄 Repaso U4, pág. 1 — "Tema 1 — Archivos"

- **Por qué no alcanza la memoria** — guardar los datos en el espacio de direcciones falla por 3 razones: **no entra**, **se pierde** cuando el proceso termina, **no se comparte**. De ahí los 3 requisitos: mucha capacidad, **persistencia**, **acceso concurrente**.
- **Archivo** — unidad lógica de información creada por los procesos, **independiente de ellos** y **persistente**. **Sistema de archivos** = la parte del SO que los estructura, nombra, accede, usa, protege e implementa.
  - 🧠 **Tercera abstracción del SO**: proceso (CPU) [[u2-proceso]], espacio de direcciones (RAM) [[u3-espacio-dir]], archivo (disco).
- **Nombres** — hasta 255 caracteres. La extensión es **convención en UNIX** (`prog.java.gz`); en **Windows tiene significado** (asocia un programa).
- **Estructura** — (a) **secuencia de bytes** (UNIX y Windows: el SO no interpreta nada); (b) registros fijos; (c) **árbol de registros con llave** (mainframes).
- **Tipos** — regulares (ASCII o binarios), directorios, especiales de **caracteres** (terminal, impresora) y de **bloques** (discos).
  - **Ejecutable de UNIX (fig. 4-3)** — encabezado con **número mágico**, tamaños y dirección de inicio; texto, datos, reubicación, tabla de símbolos. El SO **exige** ese formato.
- **Acceso** — **secuencial** (cinta) o **aleatorio** (disco); UNIX y Windows: **seek + read**.
- **Atributos (metadatos)** — protección, propietario, banderas (solo lectura, oculto, archivo, temporal), fechas, tamaño.
- **Operaciones** {#u4-operaciones}
  - 🔢 **Ciclo de vida de un archivo**
    1. `create`.
    2. `open` → trae a RAM los **atributos y las direcciones de disco** (por eso lo que sigue es rápido).
    3. `read` / `write` / `append` / `seek` (write en el medio sobrescribe; al final, crece).
    4. `get/set attributes`, `rename`.
    5. `close` → libera tablas y **fuerza la escritura del último bloque**.
    6. `delete`.
  - **`copyfile` (fig. 4-5)** — `while ((n = read(ent, buf, 4096)) > 0) write(sal, buf, n);` — se escribe **n**, no 4096: el último read trae lo que queda; con 4096 la copia quedaría más grande y con basura al final.
  - 🔗 Son llamadas al sistema (TRAP → modo kernel) [[u1-llamadas]], y el **descriptor** que devuelve `open` es lo que hereda el hijo en un `fork` [[u2-fork]].
- 📌 «Cambiarle la extensión a `.txt` a un ejecutable en UNIX impide ejecutarlo» → **falso**: deciden el **bit x** y el **número mágico**. En Windows, doble clic lo abre con el Bloc de notas.
  - ⚠️ Respondí bien pero sin nombrar el **bit x** ni el **número mágico**, que es lo que da el puntaje completo.

## Tema 2 — Directorios {#u4-directorios}

> 📖 cap. 4.2, págs. 268–273 (figs. 4-6 a 4-8)
> 📄 Repaso U4, pág. 3 — "Tema 2 — Directorios"

- **Un solo nivel** (fig. 4-6) — simple y rápido, pero los nombres de distintos usuarios **chocan**. Hoy: cámaras y reproductores.
- **Jerárquico** (fig. 4-7) — un árbol; cada usuario se organiza; casi todos los SO.
- **Rutas** {#u4-rutas}
  - **Absoluta** — desde la raíz; **empieza con el separador** (`/` UNIX, `\` Windows, `>` MULTICS); única.
  - **Relativa** — desde el **directorio de trabajo**. Cada proceso tiene el suyo.
  - **`.`** = actual, **`..`** = padre; en la raíz, `..` apunta a la raíz.
  - Ejemplo (fig. 4-8): en `/usr/ast`, `cp ../lib/dictionary .` = `cp /usr/lib/dictionary dictionary`.
  - ⚠️ Escribí `/luis/notas.txt` en un paso intermedio: **toda ruta que empieza con `/` es absoluta**, aunque venga después de los `..`.
- **Operaciones de directorios (UNIX)** — create (ya trae `.` y `..`), delete (**solo vacío**), opendir/readdir/closedir (formato estándar), rename, **link** (sube el contador del nodo-i), **unlink** (si era la última entrada, el archivo desaparece; **borrar en UNIX es unlink**).
  - 📌 **«Vacío» = solo `.` y `..`**: `rmdir` lo borra. Cualquier otra entrada, aunque sea `.bashrc`, da *Directory not empty* (pág. 272).
- 🔗 El directorio de trabajo es parte del estado del proceso: el hijo lo hereda en el `fork` y si hace `cd` el padre no se entera; por eso **`cd` es un comando interno del shell** [[u2-fork]].

## Tema 3 — Distribución del disco y asignación ★ {#u4-asignacion}

> 📖 cap. 4.3.1–4.3.2, págs. 273–279 (figs. 4-9 a 4-12)
> 📄 Repaso U4, pág. 5 — "Tema 3 — Implementación: distribución del disco y asignación (contigua, enlazada, FAT)"

- **Distribución del disco (fig. 4-9)** — sector 0 = **MBR** (código de arranque + **tabla de particiones**, una **activa**). Cada partición: bloque de arranque · **superbloque** · espacio libre · nodos-i · directorio raíz · archivos.
  - 🔢 **Arranque desde el disco**
    1. El BIOS lee y ejecuta el MBR.
    2. El MBR busca la partición activa.
    3. Lee su bloque de arranque y lo ejecuta.
    4. Ese bloque carga el SO.
  - **Superbloque** — **número mágico** (tipo de FS), cantidad de bloques, datos administrativos; se lee a RAM al montar.
  - 🔗 Es el sector de booteo de la U1 [[u1-arranque]]; lo nuevo es el interior de la partición.
- **Contigua** — el directorio guarda inicio + cantidad; bloque k en **inicio + k**.
  - (+) simple, **una sola búsqueda** para leer todo. (−) **fragmentación externa**, hay que saber el tamaño final. Hoy: **CD-ROM y DVD** (UDF: archivos de 1 GB, película en 3–4 fragmentos).
  - 🔗 Es el problema de la **segmentación** y el tablero de ajedrez [[u3-tablero]].
- **Lista enlazada** — la primera palabra de cada bloque apunta al siguiente; el directorio guarda el primero.
  - (+) sin fragmentación externa. (−) **acceso aleatorio lentísimo** (leer del disco los n−1 anteriores); el dato ya **no es potencia de 2**.
- **FAT** {#u4-fat} — los punteros pasan a una **tabla en RAM** con una entrada por bloque: **FAT[c] = el bloque que sigue a c**.
  - (+) el bloque entero para datos; la cadena se recorre **en RAM**. (−) **toda la tabla en RAM siempre**: 200 GB con bloques de 1 KB → 600–800 MB. **No escala.**
  - 🔗 Es el drama de la **tabla de páginas grande** [[u3-multinivel]]; el nodo-i lo resuelve como la tabla invertida [[u3-invertida]].
  - 🔢 **Seguir una cadena FAT (ejercicio de final)**
    1. Del directorio, el cluster inicial c.
    2. Leer FAT[c]: si es FIN (FF / −1), c es el último.
    3. Si no, c = FAT[c] y anotar.
    4. Clusters = cantidad de nodos de la cadena (**no de flechas**).
    5. Espacio = clusters × tamaño de cluster; frag. interna = espacio − tamaño real.
    6. Control: ⌈tamaño / cluster⌉ tiene que dar la misma cantidad.
  - **Final de la cátedra** — FAT32, clusters de 256 B, empieza en 4, tabla 5×5 numerada fila por fila: 4 → 9 → 24 → 14 → 16 → 10 → 21 → 7 (FF). Termina en el **cluster 7**; **8 × 256 = 2048 B**.
  - 📌 «¿En qué cluster termina?» se responde con el **número de entrada que tiene FF**, no con «FF». Y son **8 clusters con 7 flechas**. Los valores fuera de la cadena son ruido.
  - ⚠️ En el control respondí bien (cluster 2, 3072 B, 172 B) pero **sin escribir la cadena**: en el final la parte b vale 15 p y sin desarrollo queda parcial.
  - ⚖️ **FAT vs. lista enlazada para el byte 1.000.000**: las dos recorren la cadena desde el principio, pero la FAT lo hace **en RAM** (~980 consultas + 1 lectura) y la lista **en el disco** (~980 lecturas). Nanosegundos contra milisegundos [[u1-jerarquia]].

## Tema 4 — Nodos-i ★ {#u4-nodoi}

> 📖 cap. 4.3.2, págs. 279–280; 4.5.3, págs. 321–322 (figs. 4-13, 4-34)
> 📄 Repaso U4, pág. 8 — "Tema 4 — Nodos-i"

- **Nodo-i** — una estructura por archivo con los **atributos** (tamaño, dueño, grupo, permisos, 3 tiempos, **contador de vínculos**) y las **direcciones**: D directos (V7: 10, ext2: 12) + indirecto **simple**, **doble** y **triple**. **P = tamaño de bloque / tamaño de puntero.**
  - ⚖️ **FAT vs. nodos-i** {#u4-fat-vs-nodoi} — 🧠 *«la FAT es proporcional al disco; los nodos-i, a los archivos abiertos»* (k abiertos × n bytes). Disco de 2 TB con bloques de 1 KB: FAT ≈ 8 GB de RAM; 1000 nodos-i de 128 B ≈ 128 KB.
  - ⚠️ Dije que la FAT «copia todos los índices»: es **una entrada por cada bloque del disco**; y del lado del nodo-i va a RAM **el nodo-i**, no el archivo.
- **Tamaño máximo** — **(D + P + P² + P³) · B**.
  - Práctica: 10 directos, 4 KB, punteros de 4 B → P = 1024 → 1.074.791.434 bloques × 4096 = **4.402.345.713.664 B ≈ 4 TiB**. 🧠 Atajo: P³·B = 2³⁰·2¹² = 2⁴².
  - 📌 **Errata de la práctica**: dice «4,27 TB»; es **4,00 TiB** (4,40 TB en base 10).
- **Bloques índice de un archivo** — se van llenando niveles: en el doble se cuenta **el bloque doble + cada sencillo** que cuelga de él.
  - Práctica: 12 directos, 2 KB, 4 B, 5,5 MB → 2816 datos: simple 1 + doble (1 + ⌈2292/512⌉ = 5) = **7 índices**.
  - Control: 10 directos, 1 KB, 300 KB → 300 datos + **3 índices** (1 simple + 1 doble + 1 sencillo) = 303 bloques.
- **¿Dónde está un byte?** {#u4-ubicar-byte}
  - 🔢 **Ubicar un byte en el nodo-i**
    1. n = byte div B; desplazamiento = byte mod B.
    2. Si n < D → directo n.
    3. Si no, n −= D; si n < P → simple, entrada n.
    4. Si no, n −= P; si n < P² → doble, entrada n div P, y en el sencillo n mod P.
    5. Si no, n −= P² → triple.
    6. Lecturas con el nodo-i en RAM: directo 1, simple 2, doble 3, triple 4 (**+1 si el nodo-i no está en RAM**).
  - ext2 (12, 1 KB, P = 256), byte 300.000 → bloque 292 → doble, entrada 0, sencillo 24 → **3 lecturas**.
  - Control: 10 directos, 1 KB, byte 270.000 → bloque 263 → simple, **entrada 253**, **2 lecturas**.

## Tema 5 — Implementación de directorios y vínculos ★ {#u4-vinculos}

> 📖 cap. 4.3.3–4.3.4, págs. 280–285 (figs. 4-14 a 4-17); 4.5.3, págs. 321–323 (figs. 4-33, 4-35)
> 📄 Repaso U4, pág. 10 — "Tema 5 — Implementación de directorios y vínculos"

- **Qué guarda la entrada** — traduce un nombre a lo necesario para hallar los datos: contigua → dirección de todo; enlazada/FAT → **primer bloque**; nodos-i → **número de nodo-i**.
  - ⚖️ **Atributos en la entrada (MS-DOS) vs. en el nodo-i (UNIX)** (fig. 4-14). **V7**: entrada = nombre (14 B) + nº de nodo-i (2 B) → **máximo 64 K archivos**.
- **Nombres largos (fig. 4-15)** — **en línea** (longitud + atributos + nombre con relleno; hueco variable al borrar, puede cruzar páginas → fallo de página) o **en un heap** (entradas fijas con puntero; el próximo archivo siempre entra).
- **Búsqueda rápida** — **tabla hash** por directorio (colisiones encadenadas; para directorios de cientos o miles) o **caché de búsquedas**.
- **Buscar `/usr/ast/mbox` (fig. 4-35)** {#u4-ruta-mbox}
  - 🔢 **Resolución de una ruta en V7**
    1. Nodo-i de la raíz, en **lugar fijo**.
    2. Bloque 1 (raíz): `usr` → nodo-i 6.
    3. Nodo-i 6 → el directorio está en el bloque 132.
    4. Bloque 132: `ast` → nodo-i 26.
    5. Nodo-i 26 → bloque 406.
    6. Bloque 406: `mbox` → nodo-i 60.
    7. El nodo-i 60 se lee a RAM y queda hasta el `close`. **7 lecturas sin caché.**
  - Una ruta relativa empieza en el directorio de trabajo; `..` es una entrada más con el nodo-i del padre.
- **Archivos compartidos** — con vínculos el árbol pasa a ser un **DAG**. Las direcciones tienen que vivir en el **nodo-i** y no en el directorio; si no, lo que agrega uno no lo ve el otro.
- **Vínculo duro** {#u4-duro} — otra entrada al **mismo nodo-i**; **sube el contador**; el **dueño no cambia**.
  - 🔢 **Fig. 4-17, contador del nodo-i**
    1. C crea `datos` → 1.
    2. B hace `ln` → **2** (el dueño sigue siendo C).
    3. C hace `rm` → **1**: se borra solo la entrada de C; el archivo **sigue vivo** para B.
    4. B hace `rm` → **0**: recién ahí se liberan nodo-i y bloques.
  - Por qué no se libera antes: B quedaría apuntando a un nodo-i que podría reasignarse, y **el nodo-i no sabe qué directorios lo apuntan**.
  - 📌 **El dueño sigue pagando la cuota** de un archivo que «borró» hasta que el otro borre su vínculo [[u4-espacio]].
  - **No cruza particiones**: la entrada es (nombre, nº de nodo-i) y el número es **local** a cada FS.
- **Vínculo simbólico** {#u4-simbolico} — un **archivo nuevo tipo LINK** que contiene una **ruta**; el contador del original **no cambia**. Si el dueño borra, queda **colgado** («No such file or directory»). Más lento (recorre la ruta) y cuesta un nodo-i. **Cruza discos y hasta máquinas.**
  - 🧠 *«El duro cuenta, el simbólico apunta.»* Analogía: duro = **copia de la llave** (la casa se demuele cuando no queda ninguna); simbólico = **papelito con la dirección** (si demuelen la casa, encontrás un terreno vacío).
  - ⚠️ En el control (Ana crea, Luis `ln`, Luis `ln -s`, Ana `rm`): contador **1, 2, 2, 1**. Me olvidé de que el `rm` **ya había pasado** al responder el `cat`, y dije que el **simbólico** mantenía vivo el archivo y que pagaba Luis. Lo correcto: `cat inf` funciona, `cat atajo` falla (colgado), **paga Ana**, y lo mantiene vivo **el duro**.
- 📌 **Problema de los dos** — el archivo tiene varias rutas: un respaldo puede copiarlo **dos veces** [[u4-respaldos]].

## Tema 6 — LFS, bitácora y VFS {#u4-bitacora}

> 📖 cap. 4.3.5–4.3.7, págs. 285–291 (fig. 4-18)
> 📄 Repaso U4, pág. 13 — "Tema 6 — LFS, bitácora y VFS"

- 📌 El resumen de la cátedra solo trae LFS; bitácora y VFS salen del libro (el programa nombra «actualización atómica, transacciones» y «VFS»).
- **LFS (sistema estructurado por registro)** — el disco no mejora la búsqueda y lo que llega son **escrituras chicas** (< 1 % de eficiencia). Idea: juntar las escrituras en RAM y escribir **un segmento grande (~1 MB) al final de un registro circular**.
  - Cada segmento tiene un **resumen**; los nodos-i ya no tienen lugar fijo → **mapa de nodos-i**; un **hilo limpiador** rescata lo vivo de los segmentos viejos.
  - (+) un orden de magnitud más rápido en escrituras chicas. (−) incompatible → **casi no se usa**.
  - 🔗 El limpiador es la **compactación** y el registro circular es la idea del **reloj** [[u3-reloj]].
- **Bitácora (journaling)** ★ {#u4-journaling}
  - **El problema**: borrar = (A) quitar la entrada del directorio, (B) liberar el nodo-i, (C) devolver los bloques. Si se corta la luz en el medio, **ningún orden es seguro**: limbo, bloques perdidos, **nodo-i reasignado** (B primero) o **bloques compartidos** (C primero).
  - 🔢 **Operación con bitácora**
    1. Escribir en el disco la **entrada de bitácora** con las acciones (y releerla).
    2. Hacer A, B, C.
    3. Si todo salió bien, **borrar la entrada**.
    4. Si se cae: al re-arrancar, **rehacer** todo lo pendiente, las veces que haga falta.
  - **Idempotente** {#u4-idempotente} — hacerla 2 veces deja lo mismo que 1 vez. Hace falta porque se rehace **sin saber** qué se alcanzó a hacer.
    - 🧠 *Fijar / poner en X / borrar si existe / agregar si no está* → **sí**. *Sumar / incrementar / agregar al final / alternar* → **no**. Ascensor (piso 5) vs. interruptor que alterna.
    - ⚠️ Confundí «idempotente» con «es la operación correcta». «Poner en 1 el bit 500» **sí** es idempotente; «incrementar el contador» **no**.
  - **Transacción atómica** — `begin … end transaction`: **todas o ninguna**.
  - Usan bitácora: **NTFS** [[u4-ntfs]], ReiserFS y **ext3** (compatible con ext2) [[u4-linux]].
  - ⚠️ En el escenario «libero el nodo-i y después borro la entrada», me faltó el problema concreto: **el nodo-i liberado se reasigna** al archivo nuevo y la entrada vieja **abre el archivo nuevo**. Y la bitácora no «empieza de cero»: **rehace** lo pendiente.
- **VFS (sistema de archivos virtual)** {#u4-vfs}
  - Windows usa letras de unidad; UNIX **monta** todo en un árbol. El VFS es la capa común: interfaz **superior POSIX** hacia los procesos e **interfaz VFS inferior** hacia cada FS concreto.
  - 🔢 **`open("/usr/include/unistd.h")` con VFS**
    1. Al montarse, cada FS se **registra** con su vector de funciones.
    2. El VFS ve que en `/usr` hay un FS montado y busca su **superbloque**.
    3. Busca `include/unistd.h` desde la raíz de ese FS.
    4. Crea un **nodo-v** en RAM con los datos del nodo-i y el puntero a las funciones del FS.
    5. Agrega una entrada en la **tabla de descriptores** y devuelve el descriptor.
    6. Cada `read`: descriptor → nodo-v → la función `read` del FS concreto.
  - Motivación original de Sun: **NFS** [[u4-nfs]].
  - 🔗 Es la **capa independiente del dispositivo** de la E/S: interfaz común arriba, «controladores» abajo [[u1-es]].

## Tema 7 — Administración del espacio en disco ★ {#u4-espacio}

> 📖 cap. 4.4.1, págs. 292–298 (figs. 4-20 a 4-24)
> 📄 Repaso U4, pág. 16 — "Tema 7 — Administración del espacio en disco"

- **Bloques fijos, no contiguos** — porque mover un archivo que crece es carísimo. 🔗 Es la decisión segmentación vs. paginación [[u3-pag-vs-seg]].
- **Tamaño de bloque (fig. 4-21)** — tiempo = búsqueda (5 ms) + media rotación (4,165 ms) + transferencia (k/1 MB × 8,33 ms): **~9,2 ms casi fijos** por acceso.
  - Bloque grande → **más rápido** (más bytes por acceso) pero **más desperdicio**; las curvas se cruzan cerca de 64 KB. **No hay tamaño ideal.** Históricamente 1–4 KB.
  - Mediciones (VU 2005): el 59 % de los archivos ≤ 4 KB, pero el 93 % de los bloques los usa el 10 % de los archivos más grandes.
  - 🔗 Es el compromiso del tamaño de página p = √(2se) [[u3-tamano]].
- **Fragmentación interna** {#u4-frag-interna}
  - 🔢 **Cuenta de fragmentación interna**
    1. n_llenos = tamaño div bloque.
    2. resto = tamaño − n_llenos × bloque.
    3. bloques = n_llenos + 1 (si resto > 0).
    4. disco = bloques × bloque.
    5. frag = bloque − resto (**contra el bloque/cluster, nunca contra el sector**).
  - **Práctica FAT32** — bloque 4 KB, sector 512 B, 3.712.518 B: **8 sectores por bloque**; BPB bytes por sector 512 = 0x0200 → **0x0B = 00, 0x0C = 02** (little-endian); 906 llenos, resto 1542 → **907 bloques = 3.715.072 B**, frag **2554 B**.
  - 📌 **Errata de la práctica**: «2580,48 B» sale de usar 0,37 × 4096 (decimal redondeado). Siempre el **resto exacto**.
  - ⚠️ En el control (cluster 8 KB, 1.000.000 B): sumé el resto encima de los 123 clusters (1.008.192 en vez de **1.007.616**) y medí la fragmentación **contra el sector** (448 en vez de **7616**). El FS asigna **clusters enteros**.
- **Registro de bloques libres (figs. 4-22, 4-23)** {#u4-libres}
  - **Lista enlazada** — bloques llenos de números de bloques libres (1 KB con números de 32 bits → **255 libres + 1 puntero**). Sus bloques **son bloques libres** (no cuestan).
  - **Mapa de bits** — **1 bit por bloque del disco**; tamaño **fijo**. Asignando desde un pedazo del mapa, los bloques quedan **cerca** (menos brazo).
  - ⚖️ 500 GB, bloques de 1 KB (488 M): lista ≈ **1,9 M bloques**, mapa ≈ **60.000**. La lista solo gana con el disco **casi lleno** (< ~3 % libre). Con 1 TB al 2 % libre: lista ≈ 84.200, mapa 131.072.
  - **Variante de series** — primer bloque + cantidad; buena con el disco poco fragmentado.
  - **Fig. 4-23** — tener en RAM un bloque de punteros **por la mitad**, para absorber altas y bajas de archivos temporales sin E/S.
- **Cuotas (fig. 4-24)** — cada bloque nuevo se le carga al **dueño**. Límite **suave** (se puede pasar en la sesión; advertencias al iniciar sesión; si se acaban, no entra) y **duro** (nunca; error). Límites también para la **cantidad de archivos**. 🔗 Por eso el duro sigue cobrando al dueño [[u4-duro]].

## Tema 8 — Respaldos, consistencia (fsck) y rendimiento {#u4-confiabilidad}

> 📖 cap. 4.4.2–4.4.5, págs. 298–312 (figs. 4-25 a 4-29)
> 📄 Repaso U4, pág. 19 — "Tema 8 — Respaldos, consistencia (fsck) y rendimiento"

- **Respaldos** {#u4-respaldos} — para el **desastre** y la **estupidez** (Papelera).
  - Qué decidir: no respaldar binarios reinstalables, temporales ni **`/dev`** (peligroso: se colgaría leyendo un dispositivo); **incrementales** (completo semanal + diario de lo cambiado; restaurar = completo + incrementales **en orden**); compresión (un error arruina todo); **sistema activo → instantáneas**; cintas **fuera del sitio**.
  - ⚖️ **Vaciado físico** (bloques 0…n: simple y rápido; no saltea directorios, no es incremental, no restaura un archivo suelto) vs. **lógico** (recorre el árbol desde una fecha base; incremental; restaura un archivo).
  - 🔢 **Vaciado lógico de UNIX (fig. 4-25)**, con un mapa de bits por nodo-i
    1. Marcar los archivos modificados y **todos** los directorios.
    2. Desmarcar los directorios sin nada modificado debajo.
    3. Vaciar los directorios marcados (con atributos).
    4. Vaciar los archivos marcados.
  - 📌 Se vacían directorios **no modificados** si están en el camino a algo modificado (para restaurar en un disco nuevo o un archivo suelto).
  - 📌 Al restaurar: la lista de libres **no se respalda** (se reconstruye), un archivo con varios vínculos se restaura **una vez**, los **huecos** no se restauran como ceros (core), los archivos especiales no se vacían [[u4-vinculos]].
- **Consistencia: fsck** {#u4-fsck} — `fsck` (UNIX) / `scandisk` (Windows), usando la **redundancia** del FS; cada partición por separado.
  - 🔢 **Consistencia de bloques**
    1. Tabla «en uso»: leer todos los nodos-i (dispositivo crudo) y sumar 1 por cada bloque que listan.
    2. Tabla «libres»: sumar 1 por cada aparición en la lista o el mapa.
    3. Para cada bloque, **uso + libres = 1**.
    4. Reparar y avisar.
  - Los casos (fig. 4-27): **0+0 faltante** → agregar a libres (solo desperdicio) · **0+2 duplicado en libres** → reconstruir la lista (**imposible con mapa de bits**) · **2 en uso, duplicado de datos** (el peor) → **copiar el contenido** a un bloque libre, dar la copia a uno de los archivos y **avisar** (uno tendrá basura) · **1 en uso + 1 libre** → **sacarlo de la lista de libres, nunca del archivo**.
    - 🧠 Reconstruir la lista como **complemento** de los bloques que usan los nodos-i arregla de un saque faltantes, duplicados en libres y «en uso y libre».
    - ⚠️ En el control: en el duplicado de datos me faltó **copiar el contenido y avisar**; en «en uso y libre» dije «ver cuál fue el paso reciente» (fsck **no tiene historial**). Y el mapa de bits evita **solo** el duplicado en libres.
  - **Consistencia de directorios** — un contador **por nodo-i**: cuántos directorios lo contienen (los duros suman, los simbólicos no) vs. la **cuenta de vínculos** del nodo-i.
    - Cuenta **>** entradas → nunca llega a 0, desperdicio. Cuenta **<** entradas → **catastrófico**: al borrar un nombre se libera y el otro queda apuntando a un nodo-i que se reasigna [[u4-journaling]]. Arreglo: **cuenta = entradas reales**.
    - También avisa: nodo-i fuera de rango, modos raros (0007), archivos de root con **SETUID** en directorios de usuarios [[u4-proteccion]].
- **Rendimiento** {#u4-cache-bufer}
  - **Caché de bloques (fig. 4-28)** — hash por dirección + lista doble en orden LRU. 🔗 Es reemplazo de páginas [[u3-reemplazo]]; el bit de modificado es el bit M [[u3-entrada]].
    - 📌 **LRU exacto acá sí se puede** (pocas referencias) **pero no conviene**: un bloque de nodos-i modificado quedaría mucho sin escribirse. **LRU modificado**: los bloques **esenciales para la consistencia** (todo menos datos) se escriben **apenas se modifican**; los que no se reusarán pronto van **al frente**.
    - ⚖️ **UNIX `sync` cada 30 s** (programa *update*; junta escrituras; se pierden hasta 30 s) vs. **write-through** (Windows histórico; cada bloque al disco ya; más E/S; sacar el disquete no rompe nada). Hoy `FlushFileBuffers` y NTFS con bitácora.
    - 🧠 Sacar un pendrive sin expulsar: los datos estaban **solo en la caché** y los metadatos pueden quedar **a medias**. **Expulsar = sync + desmontar.**
  - **Lectura adelantada** — traer k+1 al pedir k; **un bit por archivo abierto** (secuencial/aleatorio), cada `seek` lo apaga.
  - **Menos movimiento del brazo** — bloques cercanos (fácil con mapa de bits [[u4-libres]]); nodos-i **en el medio del disco** o **grupos de cilindros** (fig. 4-29) [[u4-ext2]].
  - **Desfragmentar** — `defrag`; no se mueven el archivo de paginación, el de hibernación ni la bitácora; ext2/ext3 casi no lo necesitan.
  - 🔗 La caché de búfer es otra instancia de la jerarquía y la localidad [[u3-idea-cache]].

## Tema 9 — Ejemplos: ISO 9660, MS-DOS, UNIX V7, NTFS y NFS {#u4-ejemplos}

> 📖 cap. 4.5, págs. 312–324 (figs. 4-30 a 4-35); 11.8, págs. 906–915; 10.6.4, págs. 796–803; 8.4.4, págs. 591–596
> 📄 Repaso U4, pág. 23 — "Tema 9 — Ejemplos: ISO 9660, MS-DOS, UNIX V7, NTFS y NFS"

- 📌 El resumen de la cátedra no cubre este tema; sale del libro.
- 🧠 **Dónde están los bloques / los libres**: ISO 9660 → **contiguo** / no se registran · MS-DOS → **FAT** / la misma FAT · V7 → **nodo-i** / lista libre · NTFS → **tiradas** en la MFT / mapa de bits.
- **ISO 9660 (CD-ROM)** — una sola escritura: **sin registro de libres**. Números binarios **dos veces** (little y big endian). Espiral, bloques de 2352 B con **2048 útiles**. 16 bloques libres + descriptor de volumen primario + raíz. Archivos **contiguos** (inicio + tamaño). Nombres 8+3;versión, mayúsculas. Máximo **8 niveles**; año 2156.
  - Niveles 1 (8+3, contiguo), 2 (31 caracteres), 3 (secciones). **Rock Ridge** (UNIX: PX permisos, PN, SL, NM, CL/PL/RE, TF) y **Joliet** (Microsoft: 64 Unicode, más de 8 niveles), en el campo «uso del sistema».
  - 📌 **Errata del libro**: dice «1998»; es **1988**.
- **MS-DOS / FAT** {#u4-msdos} — entrada fija de **32 B**: nombre 8 · ext 3 · atributos 1 · reservado 10 · hora 2 · fecha 2 · primer bloque 2 · tamaño 4. Atributos: solo lectura, **archivado** (lo usan los respaldos), oculto, sistema.
  - **Hora** = horas 5 · minutos 6 · **segundos/2** 5 → **±2 s**. **Fecha** = año−1980 7 · mes 4 · día 5 → último año **2107**.
  - Libres en **la misma FAT** (código especial) [[u4-fat]].
  - ⚖️ **FAT-12 / 16 / 32**: 12 bits (2–16 MB, disquetes) · 16 bits (hasta **2 GB** = 64K × 32 KB) · **28 bits** (1 TB con 4 KB; **tope 2 TB** = 2⁹ × 2³² por el tamaño de partición en sectores).
  - 📌 **FAT-32 tiene 28 bits, no 32.** Ejemplo 2 GB: FAT-16 obliga a 32 KB (archivos de 8 KB desperdician 3/4); FAT-32 usa 4 KB pero la FAT ocupa **2 MB** de RAM.
  - Control: 1 GB con FAT-16 → bloque mínimo **16 KB** (al límite), archivos de 2 KB → 87,5 %; FAT-32 con 4 KB → 256K × 4 B = **1 MB**, 50 %.
- **UNIX V7** — entrada **16 B** (nº de nodo-i 2 + nombre 14) → 64 K archivos por FS; nombres con cualquier ASCII salvo `/` y NUL; 10 directos + indirectos; búsqueda de `/usr/ast/mbox` [[u4-ruta-mbox]].
- **NTFS** {#u4-ntfs} — direcciones de **64 bits**, 255 Unicode, clusters de 512 B a 64 KB (casi siempre 4 KB). Un archivo es un **conjunto de atributos (flujos)**; los flujos extra se pierden al copiar.
  - **MFT** — registros de **1 KB**, pares (encabezado, valor). Valor corto **adentro** (archivo inmediato), largo **no residente**. La MFT **es un archivo**.
  - Bloques en **tiradas**: pares (dirección, longitud), p. ej. (20,4)(64,2)(80,3) = 9 bloques. Huecos → archivos dispersos.
  - Primeros 16 registros: 0 `$Mft`, 1 espejo, 2 **`$LogFile` (bitácora)** [[u4-journaling]], 5 raíz, 6 **`$Bitmap`**, 8 defectuosos, 9 `$Secure`.
- **NFS** {#u4-nfs} — el servidor **exporta** (`/etc/exports`), el cliente **monta** donde quiere: el mismo archivo puede llamarse distinto en cada cliente; el servidor no conoce el punto de montaje.
  - Dos protocolos: **montaje** (devuelve un **manejador**) y **acceso** (lookup, read, write).
  - ⚖️ **NFSv3 sin estado** (no hay open/close en el servidor; si cae y rearranca no se pierde nada; los bloqueos necesitan otro mecanismo) vs. **NFSv4 con estado** (admite open; el servidor guarda los archivos abiertos).
  - **nodo-v → nodo-i** (local) o **nodo-r** (remoto, el cliente NFS manda el mensaje) [[u4-vfs]]. Cachés con temporizadores (3 s datos, 30 s directorios).
  - **Semántica de sesión** — los demás ven los cambios **al cerrar**; gana el que cierra último (modelo de envío/descarga).
  - ⚖️ **Transparencia de localización** (la ruta no dice dónde está) ≠ **independencia de ubicación** (moverlo sin cambiar el nombre). El montaje remoto no tiene la segunda.
  - 📌 El «período de gracia» de NFSv4 es real pero **no está en el libro**.

## Tema 10 — Protección {#u4-proteccion}

> 📖 cap. 9.3, págs. 622–641 (figs. 9-4 a 9-15)
> 📄 Repaso U4, pág. 26 — "Tema 10 — Protección"

- 📌 El resumen de la cátedra no cubre este tema; sale del libro.
- **Dominio** — conjunto de pares **(objeto, derechos)**. **POLA**: cada dominio con lo mínimo necesario.
  - Fig. 9-4: Archivo1 en D1 (R) y D2 (RW), mismo objeto con derechos distintos; Impresora1 en D2 y D3 con los mismos.
  - **UNIX: dominio = (UID, GID).** Cambio de dominio: una **llamada al sistema** (usuario → kernel) [[u1-modos]] o un `exec` con **SETUID/SETGID**.
- **Matriz de protección** — filas = dominios, columnas = objetos. Cambio de dominio = dominios como objetos con el derecho **enter** (fig. 9-6). Es enorme y **casi vacía**: se guarda por columnas o por filas.
- **ACL (por columnas)** {#u4-acl} — cada **objeto** con su lista ordenada. Fig. 9-7: F1 = A: RW; B: R · F2 = A: R; B: RW; C: R · F3 = B: RWX; C: RX.
  - Grupos (roles): Tana escribe el archivo de contraseñas solo como **sysadm**. Comodín `tana, *: RW`.
  - 📌 **Gana la primera entrada que coincide, no la más específica**: `virgil, *: (nada); *, *: RW` deja afuera solo a Virgil; `*, alumnos: R; juan, *: RW` **no deja escribir a Juan**.
  - Revocar: editar la ACL. 📌 Si se revisa solo en `open`, un archivo **ya abierto conserva** los derechos.
- **Capacidades (por filas)** {#u4-capacidades} — cada **proceso** con su **lista-C** (objeto + mapa de bits de derechos).
  - Protegerlas: (1) **arquitectura etiquetada** (AS/400); (2) lista-C **en el SO**, usada por posición (como los **descriptores de archivo**; Hydra); (3) **cifradas** en espacio de usuario (Amoeba): (servidor, objeto, derechos, f(objeto, derechos, comprobación)), con f de una vía.
  - Derechos genéricos: copiar capacidad, copiar objeto, eliminar capacidad, destruir objeto.
- ⚖️ **ACL vs. capacidades** {#u4-acl-vs-cap}
  - Verificar: la ACL puede buscar mucho · la capacidad es inmediata.
  - Revocar: ACL **fácil y selectivo** · capacidades **difícil**; en Amoeba, cambiar la comprobación **invalida a todos** (hay que re-entregar a los que siguen).
  - Encapsular un proceso: fácil con capacidades. Objeto borrado: la ACL se va con él; las capacidades quedan colgadas.
  - 🧠 *«La ACL cuelga del archivo; la capacidad la lleva el proceso, como una llave.»*
  - Control: en una ACL **no se escribe** a quien no entra (solo celdas no vacías).
- **Sistemas confiables** — **TCB** = hardware y software mínimos que hacen cumplir la seguridad; **monitor de referencia** = todas las llamadas de seguridad pasan por él. 🧠 *Las características son enemigas de la seguridad.*
- **Modelos formales** — 6 primitivas de Harrison (create/delete object, create/delete domain, insert/remove right). Para un sistema arbitrario **no se puede probar** que nunca llegue a un estado no autorizado.
  - ⚖️ **Discrecional** (decide el dueño) vs. **obligatorio** (decide la organización).
- **Bell-La Padula (secreto)** {#u4-blp} — **no leer hacia arriba** (seguridad simple) · **no escribir hacia abajo** (propiedad *). La información solo sube.
  - ⚠️ Justifiqué «no escribir hacia abajo» con «me puedo equivocar». Es **fuga de información hacia abajo**: el modelo supone un proceso que puede ser malicioso (troyano).
- **Biba (integridad)** — al revés: **no escribir hacia arriba** · **no leer hacia abajo**. ⚖️ Los dos están **en conflicto directo**: un proceso Secreto escribiendo en Confidencial → BLP no, Biba sí.
- **Canales encubiertos** {#u4-canales} — modelo de Lampson (cliente, servidor, colaborador); **confinamiento**. Modular la CPU (con **Hamming**), la tasa de **paginación** [[u3-reemplazo]], el **bloqueo de un archivo** (fig. 9-15, 11010100), recursos, la factura.
  - 📌 **Ninguna matriz los puede evitar.** El programa dice «canales de **conversión**»: son los canales **encubiertos** (*covert channels*).
  - **Esteganografía** — Shakespeare en los bits bajos de una foto de cebras (1024 × 768 × 3 bits = 294.912 B); marcas de agua.

## Tema 11 — Linux: llamadas, VFS, ext2, ext3, /proc y comandos ★ {#u4-linux}

> 📖 cap. 10.6.1–10.6.3, págs. 779–796 (figs. 10-24 a 10-34) · Cartilla de comandos de la cátedra
> 📄 Repaso U4, pág. 30 — "Tema 11 — El sistema de archivos de Linux y los comandos de la cátedra"

- **Conceptos** — secuencia de bytes; 255 caracteres; extensiones = convención. Especiales de caracteres (`/dev/tty`) y de bloques (`/dev/hd1`, partición cruda: la usan `mkfs` y **fsck** [[u4-fsck]]). **Montaje** en un solo árbol.
  - **Bloqueo POSIX** — de un byte al archivo entero; **compartido** o **exclusivo**; elegir bloquearse o volver con error. Fig. 10-26: un exclusivo del byte 9 espera a **B y C**.
- **Llamadas** — `open` devuelve el **descriptor libre más chico**; `creat` trunca; read/write avanzan la posición; `stat` (dispositivo, nº de nodo-i, modo, vínculos, dueño, grupo, tamaño, 3 tiempos); `pipe`; `fcntl`; directorios: mkdir, rmdir (vacío), **link**, **unlink**, chdir, opendir/readdir.
  - 📌 **`lseek` nunca mueve el brazo**: solo cambia un número en memoria.
  - Descriptores 0, 1, 2 ya abiertos; el shell redirige antes de arrancar el programa. 🔗 Los pasos de `read` de la U1 [[u1-seq-read]].
- **VFS de Linux** — 4 objetos: **superbloque**, **nodo-i**, **dentry** (componente de ruta, en la *dentry_cache*), **file** (archivo abierto) [[u4-vfs]].
- **ext2** {#u4-ext2} — bloque 0 de arranque + **grupos de bloques**: superbloque · descriptor de grupo · **mapa de bits de bloques** · **mapa de bits de nodos-i** · nodos-i · datos [[u4-libres]].
  - Política: archivo en el **grupo de su directorio**, datos en el grupo de su nodo-i; **preasigna 8 bloques**. 🔗 Grupos de cilindros [[u4-cache-bufer]].
  - Nodo-i de 128 B; **raíz = nodo-i 2** (el 1, bloques defectuosos); **12 directos** + simple, doble, triple; **número de generación**.
  - Directorio (fig. 10-32): (nº de nodo-i, `rec_len`, tipo, longitud, nombre), sin ordenar; al borrar, el `rec_len` de la anterior **se agranda** y tapa la entrada.
  - Byte 300.000 → doble, entradas 0 y 24, 3 lecturas [[u4-ubicar-byte]]. Control: byte 20.000 → bloque 19, **simple, entrada 7, 2 lecturas**.
  - 📌 **Errata del libro**: «10 + 2¹⁶ bloques» mezcla los 10 directos de V7 con los 12 de Linux.
- **Las tres tablas (fig. 10-34)** ★★ {#u4-tres-tablas}
  - 🔢 **De un `read(fd, …)` al dato**
    1. **Tabla de descriptores** del proceso: fd → entrada de la tabla intermedia.
    2. **Tabla de descripción de archivos abiertos**: la **posición** y el modo.
    3. **Tabla de nodos-i**: un nodo-i por archivo abierto → los bloques.
  - Por qué la tabla del medio: con la posición **en el nodo-i**, procesos **no relacionados** la compartirían; con la posición **en el descriptor**, en `(p1; p2) > x` p2 heredaría una **copia** (0) y **pisaría** a p1.
  - 🧠 **`fork` comparte la posición; `open` no.** Dos `open` del mismo archivo, aunque sea en un proceso, dan dos posiciones.
  - Control: P abre y lee 100, `fork`, H lee 50, Q abre aparte y lee 10 → H desde **100**, Q desde **0**, P después desde **150**; tablas: **3 descriptores, 2 descripciones, 1 nodo-i**.
  - 🔗 Es lo que hereda el hijo en el `fork` de la U2 [[u2-fork]].
- **ext3** — ext2 + **bitácora** [[u4-journaling]]; compatible con ext2; registro como **búfer circular**; el **JBD** con registro del diario, **operación atómica** (todos los cambios de una llamada) y transacción. Registrar todo o **solo metadatos** (más rápido, no protege los datos).
- **/proc** — un directorio por PID; los archivos **no existen en el disco**, se generan al leerlos. 🔗 `/proc/PID/status` y `/proc/meminfo` [[u3-linux]].
- **Comandos de la cátedra** {#u4-comandos}
  - `cat /proc/mounts`, `mount`, `findmnt` → lo montado **ahora**.
  - **`/etc/fstab`** — 6 columnas: **dispositivo/UUID · punto de montaje · tipo · opciones · dump · pass** (orden de fsck: 1 raíz, 2 el resto, 0 no se revisa).
    - 📌 **fstab dice qué se monta al arrancar, no qué está montado ahora.** `noauto` → no se monta al arrancar (se monta con `mount /punto`).
    - Ejemplo de la cátedra: `UUID=xxxx-xxxx /home ext4 defaults 0 2`.
  - `lsblk -f` — NAME, FSTYPE, FSVER, LABEL, UUID, FSAVAIL, FSUSE%, MOUNTPOINTS.
  - 🔢 **La práctica de la imagen de disco**
    1. `dd if=/dev/zero of=mi_imagen.img bs=1M count=100` (100 MB de ceros, todavía no es un FS).
    2. `mkfs.ext4 mi_imagen.img`.
    3. `sudo mkdir /mnt/mi_imagen` y `sudo mount -o loop mi_imagen.img /mnt/mi_imagen` (**loop**: un archivo como dispositivo de bloques).
    4. `df -h | grep mi_imagen`.
    5. `sudo umount /mnt/mi_imagen` (hace sync [[u4-cache-bufer]]).
    6. Copia `sudo cp /etc/fstab /etc/fstab.bak` y agregar la línea con `… | sudo tee -a /etc/fstab`.
    7. `sudo mount -a` para probar.
  - `ln orig duro` · `ln -s orig simb` [[u4-vinculos]].
  - 📌 **Fuera del material**: ext4, xfs, btrfs y zfs por dentro, y el comando para ver el tamaño de bloque (complemento: `sudo tune2fs -l /dev/sdXN` o `stat -f /punto`).

## Cierre de la U4 y lo que más se toma {#u4-examen}

> 📄 Repaso U4, pág. 33 — "Cierre de la Unidad 4"

- **Los 8 puntos**
  1. **Archivo** como abstracción del disco; rutas absolutas y relativas [[u4-archivos]] [[u4-rutas]].
  2. **Asignación**: contigua, enlazada, FAT (contar clusters, no saltos) [[u4-asignacion]] [[u4-fat]].
  3. **Nodos-i**: (D + P + P² + P³)·B y las lecturas por nivel [[u4-nodoi]] [[u4-ubicar-byte]].
  4. **Vínculos**: el duro cuenta, el simbólico apunta [[u4-duro]] [[u4-simbolico]].
  5. **Consistencia**: bitácora + idempotencia; fsck de bloques y directorios [[u4-journaling]] [[u4-fsck]].
  6. **Espacio**: frag = bloque − resto; mapa de bits vs. lista [[u4-frag-interna]] [[u4-libres]].
  7. **Protección**: ACL vs. capacidades, primera entrada que coincide, Bell-La Padula vs. Biba, canales encubiertos [[u4-acl-vs-cap]] [[u4-blp]] [[u4-canales]].
  8. **Linux**: ext2, las 3 tablas, ext3, fstab [[u4-ext2]] [[u4-tres-tablas]] [[u4-comandos]].
- **Lo que más se toma**
  - ★★★ **Cadena FAT**: clusters, espacio y desperdicio [[u4-fat]].
  - ★★★ **Nodo-i**: tamaño máximo, bloques índice y en qué nivel cae un byte [[u4-nodoi]].
  - ★★ **Fragmentación interna en FAT32** (sectores por bloque, BPB, resto exacto) [[u4-frag-interna]].
  - ★★ **Tablas de fsck** [[u4-fsck]] · **duro vs. simbólico** [[u4-vinculos]] · **3 tablas** con `fork` y `open` [[u4-tres-tablas]].
  - ★ ACL vs. capacidades y Bell-La Padula vs. Biba [[u4-proteccion]] · una línea de **fstab** [[u4-comandos]].
- **Simuladores de la unidad** (en `unidades/u04-archivos/visuales/`) — `fat.html`, `inodos.html`, `vinculos_rutas.html`, `bitacora.html`, `espacio_disco.html`, `fsck.html`, `ejemplos_fs.html`, `proteccion.html`, `tres_tablas.html`.

# U5 — Entrada/Salida {#u5}

> 📖 Tanenbaum, cap. 5 (págs. 327–417) + 10.2.2–10.2.3 shell (págs. 731–734) + 10.5 E/S en Linux (págs. 771–779) + 11.7 E/S en Windows (págs. 896–906) + apuntes de la cátedra (resumen U5, práctica ej. 3, comandos)
> 📄 Repaso U5, 23 págs. — la clase completa; mapa de la unidad en la pág. 1; cierre y lo que más se toma en las págs. 22–23

La pregunta que recorre la unidad: **¿cómo controla el SO una variedad enorme de dispositivos lentos, distintos y propensos a errores, sin que cada programa tenga que conocerlos?** Primero el **hardware** (controladores, registros, DMA, interrupciones), después el **software en capas** (de los manejadores de interrupciones al usuario), después los **discos** (RAID, formato, tiempo de acceso, brazo, almacenamiento estable), los **relojes**, las **interfaces de usuario** y los casos **Linux** y **Windows**.

- 🧠 **Esqueleto de la unidad**: hardware → tres formas de hacer E/S → 4 capas de software → discos → relojes → terminales y GUI → Linux / Windows.

## Tema 1 — Dispositivos, controladores y acceso a los registros {#u5-hardware}

> 📖 cap. 5.1.1–5.1.3, págs. 329–336 (figs. 5-1 a 5-3)
> 📄 Repaso U5, pág. 1 — "Tema 1 — Dispositivos, controladores y cómo les habla la CPU"

- **Dispositivos de bloque** {#u5-bloque-caracter} — guardan información en **bloques de tamaño fijo con dirección propia**; se puede leer o escribir cada bloque independientemente (discos, CD-ROM, USB).
- **Dispositivos de carácter** — envían o aceptan un **flujo de caracteres** sin estructura de bloques; **no son direccionables** ni tienen búsqueda (teclado, ratón, impresora, red).
  - **No encajan**: el **reloj** (solo genera interrupciones) y la pantalla asignada en memoria.
  - 🔗 En la U4 eran los archivos especiales de bloques y de caracteres [[u4-archivos]]; en Linux se ven con `ls -l /dev` [[u5-linux]].
- **Controlador (adaptador)** {#u5-controlador} — la **parte electrónica** del dispositivo, en una tarjeta o en la placa madre. Convierte el **flujo de bits en serie** en bloques: lo arma bit a bit en un **búfer interno**, verifica el **ECC** y recién después lo copia a memoria.
  - ⚖️ **Controlador ≠ driver**: el controlador es **hardware**; el **driver** es **software**, lo escribe el fabricante y corre en el kernel [[u5-drivers]].
  - Interfaces estándar (SATA, SCSI, USB): un controlador SATA sirve para discos de cualquier fabricante.
- **Registros de control y búfer de datos** — el SO escribe comandos en los registros y lee el estado; algunos dispositivos tienen además un búfer (la RAM de video).
- **Cómo llega la CPU a los registros (fig. 5-2)** {#u5-mapeo}
  - **(a) Puertos de E/S separados** — espacio aparte con instrucciones especiales `IN R0,4` / `OUT`. `IN R0,4` (puerto 4) ≠ `MOV R0,4` (palabra 4 de memoria). IBM 360 y las mainframes.
  - **(b) E/S por asignación de memoria** — los registros son **direcciones de memoria** (PDP-11).
    - + El driver se escribe **en C**, sin ensamblador.
    - + **Protección con la MMU**: no se mapean esas páginas a los procesos de usuario; con cada dispositivo en su página, se le puede dar a un proceso **un dispositivo y no otro**.
    - + Cualquier instrucción que referencia memoria sirve para probar un registro (`TEST`).
    - − **La caché**: si guarda el registro, el driver lee siempre la copia vieja y queda en un **ciclo infinito**. El hardware tiene que poder **deshabilitar la caché por página**.
    - − **Buses separados** (fig. 5-3b): los dispositivos no ven las direcciones que pasan por el bus de memoria. El Pentium filtra en el **puente PCI** con registros de rango.
  - **(c) Híbrido (Pentium)** — búferes de datos en memoria (640K–1M) y registros de control por puertos.
- 📌 «Con E/S asignada en memoria no hace falta proteger nada» → **falso**: se protege **no mapeando** esas páginas en el espacio del usuario (MMU).
  - ⚠️ Lo confundí con **fallos de página**: la protección es por **páginas no mapeadas** (MMU), no por fallos de página.
  - ⚠️ La solución al ciclo infinito es **deshabilitar la caché en esas páginas**, no «sacar la caché».

## Tema 2 — DMA e interrupciones ★ {#u5-dma}

> 📖 cap. 5.1.4–5.1.5, págs. 336–343 (figs. 5-4 y 5-5)
> 📄 Repaso U5, pág. 3 — "Tema 2 — DMA e interrupciones"

- **Sin DMA** — el controlador lee el bloque a su búfer, verifica, **interrumpe**, y la **CPU copia** el bloque palabra por palabra a memoria.
- **DMA (acceso directo a memoria)** — un controlador de DMA con registros de **dirección de memoria**, **cuenta de bytes** y **control** (puerto, dirección de la transferencia, unidad).
  - 🔢 **Los 4 pasos del DMA (fig. 5-4)**
    1. La CPU **programa** el controlador de DMA (dirección, cuenta, dirección de la transferencia) y le ordena al controlador de disco leer el bloque a su búfer y verificar el ECC.
    2. El DMA pide **una palabra** al controlador de disco (una lectura por el bus a la dirección de memoria).
    3. El controlador de disco **escribe la palabra en memoria**.
    4. El disco manda un **reconocimiento** al DMA; este **incrementa la dirección y decrementa la cuenta**. Se repiten 2–4 hasta que la cuenta llega a 0 → **una sola interrupción** a la CPU.
  - 🧠 Al final **el SO no copia nada**: el bloque ya está en memoria.
  - **Robo de ciclo** — el DMA toma el bus **una palabra por vez**, intercalándose con la CPU.
  - **Modo ráfaga (burst)** — toma el bus para **varias palabras** seguidas: más eficiente, pero bloquea a la CPU más tiempo.
  - **Por qué el búfer interno del controlador** — para **verificar el ECC antes** de transferir y porque, una vez que la lectura empezó, los bits llegan a **velocidad constante** aunque el bus esté ocupado.
  - Algunas máquinas no usan DMA: si la CPU es mucho más rápida que el DMA, conviene que copie ella.
  - ⚖️ **Sin DMA también hay una sola interrupción** (bloque listo en el búfer); la diferencia es que después **la CPU copia todas las palabras**.
- **Interrupciones (fig. 5-5)** {#u5-interrupciones} — el dispositivo avisa al **controlador de interrupciones** por una línea del bus; este pone un número en las líneas de dirección (índice del **vector de interrupciones**) y la CPU salta al procedimiento de servicio. El servicio **reconoce** al controlador de interrupciones para que pueda emitir otra.
  - 🔗 Es el mismo mecanismo de la U1 [[u1-es-interrupciones]] [[u1-seq-interrupcion]].
  - **Dónde se guardan los registros** — en la **pila del kernel**, no en la del usuario (podría no ser válida o estar en una página ausente).
  - **Interrupción precisa** — deja la máquina en un estado bien definido. 🔢 **Las 4 propiedades**
    1. El **PC** se guarda en un lugar conocido.
    2. Todas las instrucciones **anteriores** al PC se completaron.
    3. **Ninguna posterior** se ejecutó.
    4. Se conoce el estado de la instrucción a la que apunta el PC.
  - **Imprecisa** — con pipeline y superescalares hay instrucciones a medio ejecutar; hay que volcar mucho estado y el SO tiene que descifrarlo. Cuesta más.

## Tema 3 — Objetivos del software de E/S y las tres formas de hacerla ★ {#u5-tres-formas}

> 📖 cap. 5.2, págs. 343–348 (figs. 5-6 a 5-10)
> 📄 Repaso U5, pág. 5 — "Tema 3 — Objetivos del software de E/S y las tres formas de hacerla"

- **Los 6 objetivos del software de E/S** {#u5-objetivos}
  1. **Independencia de dispositivos** — el programa no sabe de qué dispositivo lee (`sort <entrada >salida` funciona con disco, USB o teclado).
  2. **Denominación uniforme** — el nombre no depende del dispositivo (un USB montado en `/usr/ast/respaldo`).
  3. **Manejo de errores lo más cerca del hardware** — primero el controlador, después el driver; solo si no se puede, sube.
  4. **Síncrono (bloqueante) vs. asíncrono (por interrupciones)** — el hardware es asíncrono; el SO hace que para el programa parezca bloqueante.
  5. **Uso de búferes** — los datos no pueden ir directo a su destino (un paquete de red hay que mirarlo antes).
  6. **Dispositivos compartidos vs. dedicados** — un disco se comparte; una impresora o un grabador no → puede haber interbloqueos (U6).
- **E/S programada** {#u5-programada} — la CPU hace todo el trabajo: copia el carácter al registro de datos y **sondea** el registro de estado hasta que el dispositivo esté listo (**ocupado en espera**).
  - + Simple. **Conviene cuando la espera es muy corta** (más corta que el costo de una interrupción) o la CPU no tiene otra cosa que hacer.
  - − La CPU queda 100 % ocupada esperando.
  - 🔗 Es la **espera ocupada** de la U2 [[u2-espera-ocupada]] y la E/S programada de la U1 [[u1-es-programada]].
- **E/S por interrupciones** — el proceso se **bloquea**; cada vez que el dispositivo está listo para el siguiente carácter, **interrumpe** y el servicio manda el siguiente. **Una interrupción por carácter.**
- **E/S con DMA** — el DMA hace la E/S programada en lugar de la CPU: **una interrupción por búfer**.
  - − El DMA suele ser **más lento** que la CPU; si la CPU no tiene nada que hacer, no conviene.
- 📌 **Ejemplo de la impresora** (1000 caracteres a 50 car/s, 40 µs por interrupción):

  | Forma | Duración de la impresión | CPU usada | % CPU |
  |---|---|---|---|
  | Programada | **20 s** | 20 s | 100 % |
  | Interrupciones | **20 s** | 1000 × 40 µs = 40 ms | 0,2 % |
  | DMA | **20 s** | 1 × 40 µs = 0,04 ms | 0,0002 % |

  - ⚠️ Confundí el **tiempo de impresión** con el **tiempo de CPU** (escribí «tarda 0,04 s»). **La impresión siempre tarda 20 s**: la velocidad la pone el dispositivo.
  - ⚠️ Dije «DMA, que tal vez sea mucho más rápido». El DMA **no acelera el dispositivo**: **libera a la CPU** (de una interrupción por carácter a una por búfer).
  - ⚠️ En el lavarropas (sensor de 2 µs) me faltó el argumento fuerte: **la espera es más corta que el costo de atender una interrupción**, por eso gana el sondeo.

## Tema 4 — Capas del software, manejadores de interrupciones y drivers ★ {#u5-capas}

> 📖 cap. 5.3.1–5.3.2, págs. 348–353 (figs. 5-11 y 5-12)
> 📄 Repaso U5, pág. 7 — "Tema 4 — Capas del software de E/S, manejadores de interrupciones y drivers"

- **Las 4 capas (fig. 5-11)**, de arriba abajo
  1. **Software de E/S en espacio de usuario** — bibliotecas (`printf`), spooling.
  2. **Software independiente del dispositivo** — nombres, protección, búferes, errores, asignación, tamaño de bloque.
  3. **Drivers de dispositivos** — uno por tipo de dispositivo.
  4. **Manejadores de interrupciones** — despiertan al driver.
  - Debajo: el **hardware**. 🧠 Analogía: mozo (independiente) — cocinero especialista (driver) — timbre de la cocina (interrupción).
- **Manejadores de interrupciones** {#u5-manejador} — la idea es **esconder las interrupciones** lo más abajo posible: el driver se bloquea con `down` (o `wait`, `receive`) y el manejador lo despierta con `up` (o `signal`, `send`).
  - 🔗 Es exactamente semáforos / monitores / mensajes de la U2 [[u2-semaforos]] [[u2-monitores]] [[u2-mensajes]].
  - 🔢 **Los 10 pasos de software después de una interrupción**
    1. Guardar los registros (incluido el PSW) que el hardware no guardó.
    2. Establecer el contexto del procedimiento de servicio (TLB, MMU, tabla de páginas).
    3. Establecer una pila para el procedimiento de servicio.
    4. Reconocer al controlador de interrupciones (o rehabilitar las interrupciones).
    5. Copiar los registros guardados a la tabla de procesos.
    6. Ejecutar el procedimiento de servicio (lee los registros del controlador; desbloquea al driver).
    7. **Elegir qué proceso ejecutar** a continuación (puede ser **otro**).
    8. Establecer el contexto de la MMU (y quizá el TLB) del proceso elegido.
    9. Cargar los registros del nuevo proceso, incluido su PSW.
    10. Empezar a ejecutar el nuevo proceso.
  - 🧠 **Guardar (1–5), atender (6), elegir (7), cargar (8–10).**
  - 🔗 Es el cambio de contexto de la U2 [[u2-seq-interrupcion-so]] [[u2-bcp]].
  - ⚖️ En el paso 6 el proceso desbloqueado pasa a **LISTO**; si en el 7 se elige otro, el que se estaba ejecutando queda **expulsado → LISTO**, no bloqueado.
  - ⚠️ **Por qué cuestan tanto** — muchas instrucciones, y con memoria virtual hay que tocar MMU, tablas de páginas y TLB [[u3-tlb]]. Por eso el sondeo puede ganar cuando la espera es de pocos µs.
- **Drivers** {#u5-drivers} — código específico para **un tipo** de controlador; lo escribe el **fabricante**; normalmente corre **en el kernel**.
  - ⚖️ **Driver en el kernel vs. en espacio de usuario (MINIX 3)**: en el kernel es rápido pero un error **tira todo el SO**; en espacio de usuario **aísla los errores** pero necesita llamadas al sistema para tocar los registros (más lento). 🔗 [[u1-estructuras]] (microkernel).
  - **Interfaz estándar** — una para drivers de **bloque** y otra para los de **carácter**; así el SO enchufa drivers de terceros.
  - **Carga dinámica** — antes había que recompilar el kernel; hoy se cargan en ejecución [[u5-linux]].
  - 🔢 **Estructura típica de un driver**
    1. Validar los parámetros.
    2. Traducir lo abstracto a lo concreto (bloque 1234 → cilindro, cabeza, sector).
    3. Si el dispositivo está ocupado, **encolar** la petición.
    4. Revisar el hardware (¿encender, arrancar el motor?).
    5. Escribir los comandos en los registros del controlador.
    6. ¿Esperar? Operación lenta → se **bloquea** hasta la interrupción; instantánea → no.
    7. Comprobar los errores.
    8. Pasar los datos hacia arriba.
    9. Devolver el estado a quien llamó.
    10. Si hay más peticiones en la cola, atender la siguiente; si no, bloquearse.
  - **Tres complicaciones** — **reentrante** (una interrupción vuelve a llamar al mismo driver antes de que termine); **conexión en caliente** (sacan el USB a mitad de una lectura: abortar sin romper el kernel); el driver **no hace llamadas al sistema**, pero sí llama a procedimientos del kernel (páginas fijas, MMU, temporizadores, DMA).
  - 📌 Dos interrupciones que entran al mismo driver sin protección → **se pisan los valores**: es una **condición de carrera** [[u2-carreras]].

## Tema 5 — Software independiente, búferes, spooling y el recorrido de un read ★★ {#u5-independiente}

> 📖 cap. 5.3.3–5.3.4, págs. 353–360 (figs. 5-13 a 5-17)
> 📄 Repaso U5, pág. 9 — "Tema 5 — Software independiente del dispositivo, búferes, spooling y el recorrido de un read"

- **Las 5 funciones del software independiente del dispositivo (fig. 5-13)**
  1. **Interfaz uniforme** — cada driver ofrece las mismas funciones mediante una **tabla de apuntadores a funciones**.
     - **Nombres** — `/dev/disk0` → nodo-i del archivo especial: **número mayor = qué driver**, **número menor = qué unidad** [[u4-archivos]] [[u5-linux]].
     - **Protección** — los dispositivos tienen nombre de archivo → se les aplican los permisos `rwx` [[u4-proteccion]].
  2. **Uso de búfer** — desacopla la velocidad del dispositivo de la del proceso.
  3. **Reporte de errores**.
  4. **Asignación y liberación de dispositivos dedicados** — `open` falla si está ocupado, o el proceso se bloquea en una cola.
  5. **Tamaño de bloque independiente** — varios sectores forman un bloque lógico.
- **Esquemas de búfer (fig. 5-15)** {#u5-buferes} — leer de un módem:
  - **(a) Sin búfer** — se despierta al proceso **por cada carácter**.
  - **(b) Búfer en el espacio de usuario** — ¿y si la página del búfer está en disco? Fijarla en memoria quita páginas [[u3-pinning]].
  - **(c) Búfer en el kernel + copia** — mientras se trae la página del usuario, el búfer del kernel está lleno y **se pierden caracteres**.
  - **(d) Doble búfer** — uno se copia mientras el otro recibe. ✅
  - **Búfer circular** — una región con dos apuntadores (dónde se escribe y dónde se lee).
  - 📌 1000 caracteres con búferes de 100 → (a) **1000 activaciones**, (b)(c)(d) **10**.
  - **Búfer en la salida** — en un `write` el kernel copia al búfer propio y **desbloquea enseguida** al proceso.
  - ⚠️ **El costo son las copias** — en la red (fig. 5-16) hay **5 copias** (usuario → kernel → controlador → red → kernel receptor → usuario receptor). El controlador tiene su búfer porque, empezada la transmisión, **tiene que mantener la velocidad**.
- **Errores** — de **programación** (leer de la impresora, dirección inválida, el disco 3 cuando hay 2) → **código de error**; de **E/S real** (sector dañado) → **el driver reintenta**; si no puede, sube (diálogo o código). Si se daña la raíz o la lista de libres, quizá el sistema termine.
- **Software en espacio de usuario** — `printf`/`scanf` **dan formato** y llaman a `write`/`read`. *Según la cátedra: la biblioteca hace el formato; el kernel, la transferencia.*
- **Spooling** {#u5-spooling} — la forma de **compartir un dispositivo dedicado**.
  - 🔢 **Cómo funciona**
    1. Hay un **demonio** y un **directorio de spool**.
    2. El proceso deja el archivo completo en el directorio.
    3. **Solo el demonio** tiene permiso sobre `/dev/lp`, así que nadie lo acapara ni se mezclan salidas.
  - También en la red (USENET). 🔗 El directorio de spool es el ejemplo clásico de condición de carrera [[u2-spooler]]; los dispositivos dedicados llevan a los interbloqueos (U6, interbloqueos).
- **El recorrido de un read (fig. 5-17)** {#u5-recorrido-read}
  - 🔢 **Baja y sube**
    1. Usuario: `read` → TRAP [[u1-trap]].
    2. Software independiente: ¿está el bloque en la **caché de búfer**? Si está, se copia y listo (**no baja al driver**) [[u4-cache-bufer]].
    3. Driver: no está → traduce el bloque y escribe los registros del controlador.
    4. El proceso se **BLOQUEA** mientras el disco trabaja.
    5. Hardware: termina → interrupción.
    6. Manejador: lee el estado y hace `up()` → despierta al driver.
    7. El driver pasa los datos arriba; el software independiente los guarda en la caché y **copia** al usuario; `read` devuelve.
  - ⚠️ Dije que **el manejador guarda el bloque en la caché**: falso. El manejador **solo hace `up`**; la caché y la copia son del **software independiente**.

## Tema 6 — Hardware de disco, RAID, CD y DVD ★★★ {#u5-discos}

> 📖 cap. 5.4.1, págs. 361–376 (figs. 5-18 a 5-26)
> 📄 Repaso U5, pág. 10 — "Tema 6 — Hardware de disco, RAID, CD y DVD"

- **Disco magnético** — platos, **pistas**, **sectores**; las pistas a la misma distancia del eje forman un **cilindro**. Tiempo = **búsqueda** + **rotación** + transferencia [[u5-tiempo-acceso]].
  - **IDE / SATA** — el controlador está **en la unidad**: el disco tiene un microcontrolador y caché propios.
  - **Búsquedas traslapadas** — un controlador mueve los brazos de varios discos a la vez (no puede transferir de dos a la vez).
  - **Zonas** — las pistas exteriores tienen **más sectores** que las interiores.
  - **Geometría virtual** — el disco muestra al SO una geometría ficticia (x cilindros, y cabezas, z sectores) y la traduce por dentro. Límite BIOS: 65.535 × 16 × 63 sectores ≈ **31,5 GB**.
  - **LBA (direccionamiento lógico de bloques)** — los sectores se numeran 0, 1, 2… sin geometría.
- **RAID (arreglo redundante de discos independientes)** {#u5-raid} — muchos discos que el SO ve como **uno solo** (SLED vs. RAID); los datos se reparten en **bandas** (strips).

  | Nivel | Cómo reparte | Tolera | Costo / rendimiento |
  |---|---|---|---|
  | **0** | bandas round-robin, **sin redundancia** | **ninguna** falla | máximo rendimiento con peticiones grandes; MTBF / N |
  | **1** | bandas + **copia completa** (espejo) | un disco de cada par | 100 % extra; lecturas el doble de rápido |
  | **2** | a nivel de **palabra/bit** + **Hamming** (4 datos + 3 de Hamming) | 1 disco | discos **sincronizados**, muchos discos |
  | **3** | a nivel de bit + **1 disco de paridad** | 1 disco | sincronizados; una sola petición por vez |
  | **4** | bandas + **disco de paridad fijo** | 1 disco | escrituras chicas: **cuello de botella** en el disco de paridad |
  | **5** | bandas + paridad **distribuida** round-robin | 1 disco | sin cuello de botella; reconstruir es complejo |

  - **Paridad XOR** — P = D1 ⊕ D2 ⊕ D3 ⊕ D4; un disco caído se **reconstruye** con el XOR de los demás + P.
    - 📌 Ejemplo: D = 1011, 0110, 1100, 0001 → **P = 0000**; D3 = 1011 ⊕ 0110 ⊕ 0001 ⊕ 0000 = **1100**.
    - 🔢 **Actualizar un bloque (escritura chica)**
      1. Leer el dato viejo.
      2. Leer la paridad vieja.
      3. P nueva = P vieja ⊕ dato viejo ⊕ dato nuevo (0000 ⊕ 0110 ⊕ 0111 = **0001**).
      4. Escribir el dato nuevo y la paridad nueva → **2 lecturas + 2 escrituras**.
  - 📌 RAID 0 con 4 discos de MTBF 20.000 h → **5.000 h** (falla 4 veces más seguido).
  - ⚠️ Escribí «la paridad queda en 0011» cuando **0011 es D2 reconstruido**; la paridad sigue en 0001. Y omití contar los accesos (**2L + 2E**).
  - ⚠️ Contra RAID 0 argumenté «falla por escrituras chicas». Lo correcto: **ninguna redundancia** (si falla uno, se pierde todo) y **MTBF / N**; además, con peticiones chicas no hay paralelismo.
  - ⚖️ **RAID 1 vs. almacenamiento estable**: los dos tienen dos copias, pero RAID **no protege contra una escritura cortada a la mitad** [[u5-estable]].
- **CD-ROM / CD-R / CD-RW / DVD** — espiral continua, **hoyos y planos** (la transición = 1), velocidad lineal constante; 1x = 75 sectores/s; ECC en varios niveles (≈ 650 MB de datos). CD-R: tinte que el láser quema (una sola escritura, sesiones). CD-RW: aleación de dos estados (láser de 3 potencias). DVD: hoyos más chicos, espiral más apretada, láser rojo (4,7 GB por capa y lado). Sistema de archivos **ISO 9660** [[u4-ejemplos]].

## Tema 7 — Formato del disco y tiempo de acceso ★★★ {#u5-formato}

> 📖 cap. 5.4.2–5.4.3, págs. 375–379 (figs. 5-24 a 5-27) · Práctica de la cátedra, ej. 3
> 📄 Repaso U5, pág. 12 — "Tema 7 — Formato del disco y tiempo de acceso"

- 🔢 **Los tres pasos para preparar un disco**
  1. **Formato de bajo nivel** — cada sector = **preámbulo** (patrón de bits, número de cilindro y sector) + **datos** (512 B) + **ECC**. Se pierde ≈ **20 %** de la capacidad.
  2. **Particionado** — el **sector 0** tiene el **MBR**: código de arranque + **tabla de particiones** (una **activa**) [[u4-asignacion]] [[u1-arranque]].
  3. **Formato de alto nivel** de cada partición — bloque de arranque, administración del espacio libre, directorio raíz, sistema de archivos vacío.
  - 🔢 **Arranque** — el BIOS lee el MBR → busca la partición activa → lee su bloque de arranque → carga el SO.
- **Desajuste de cilindros (cylinder skew)** {#u5-desajuste} — el sector 0 de cada pista está **corrido** respecto de la anterior, para que al terminar una pista y moverse a la siguiente la cabeza llegue **justo** al sector 0.
  - 📌 Fórmula: **sectores de desajuste = búsqueda pista a pista ÷ tiempo de un sector**. Libro: 10.000 RPM, 300 sectores, 800 µs → 6 ms / 300 = 20 µs → **40 sectores**.
  - 📌 **Velocidad máxima de una pista**: 300 × 512 B en 6 ms ≈ **24,4 MB/s** (la limita el formato, no la interfaz).
  - ⚠️ Sin desajuste, la cabeza espera **casi** una vuelta (no «una vuelta completa») en cada cambio de pista.
- **Entrelazado (interleaving)** — si el controlador tarda en copiar su búfer, el sector siguiente ya pasó → se numeran los sectores salteados.
  - Simple: **0 4 1 5 2 6 3 7**. Doble: **0 3 6 1 4 7 2 5**. Si el controlador guarda una pista entera, no hace falta.
- **Capacidad informada** — «200 GB» = 200 × 10⁹ B; el formato se come ≈ 15 % → 170 × 10⁹ B; el SO divide por 2³⁰ → **≈ 158 GB**.
- **Tiempo medio de lectura/escritura** {#u5-tiempo-acceso}
  - 🧠 **TmLW = búsqueda + media vuelta + transferencia (+ sobrecarga del controlador)**.
  - 🔢 **Cálculo**
    1. Una vuelta = 60.000 / RPM ms → retardo rotacional medio = **media vuelta = 30.000 / RPM** ms.
    2. Transferencia = tamaño / velocidad (MB = 10⁶).
    3. Sumar búsqueda + rotación + transferencia + controlador.
  - 📌 Práctica de la cátedra: 7200 RPM, búsqueda 6,8 ms, 19 MB/s, 512 B, controlador 2 ms → 4,17 + 0,027 + 6,8 + 2 = **12,99 ms**.
  - 📌 Ejemplo de clase: 15.000 RPM, 4 ms, 8 KB a 100 MB/s, 0,5 ms → 4 + 2 + 0,082 + 0,5 = **6,58 ms**; la transferencia es solo el **1,2 %**.
  - 🧠 **Domina la búsqueda**; la transferencia es casi nada → conviene leer bloques grandes [[u4-espacio]] y **planificar el brazo** [[u5-brazo]].
  - ⚠️ Di los resultados (6,581 ms y 1,2 %) sin los pasos: **en el final, siempre mostrar el desarrollo**.

## Tema 8 — Planificación del brazo, errores y almacenamiento estable ★★★ {#u5-brazo}

> 📖 cap. 5.4.3–5.4.5, págs. 379–388 (figs. 5-28 a 5-31)
> 📄 Repaso U5, pág. 14 — "Tema 8 — Planificación del brazo, errores y almacenamiento estable"

- **La idea** — el driver guarda una **tabla de peticiones pendientes indexada por cilindro** y elige el orden para **minimizar la búsqueda**. 🧠 El brazo es un **ascensor**.
- **Algoritmos** (ejemplo del libro: 40 cilindros, brazo en 11 subiendo, peticiones 1, 36, 16, 34, 9, 12)

  | Algoritmo | Regla | Orden | Total |
  |---|---|---|---|
  | **FCFS** | orden de llegada | 1, 36, 16, 34, 9, 12 | **111** |
  | **SSF / SSTF** | el **más cercano** | 12, 9, 16, 1, 34, 36 | **61** |
  | **Elevador (LOOK)** | sigue en un sentido mientras haya peticiones; después invierte el **bit** | 12, 16, 34, 36, 9, 1 | **60** |
  | SCAN* | como el elevador pero **llega al extremo** | 12, 16, 34, 36, (39), 9, 1 | 66 |
  | C-LOOK* | siempre hacia arriba; al final **salta** a la más baja | 12, 16, 34, 36, 1, 9 | 68 (33 sin el salto) |

  \* Terminología habitual, no está en el libro.
  - ⚖️ **SSF = el SJF del disco** [[u2-sjf]]: minimiza el recorrido pero con carga el brazo se queda en el medio → **inanición** de los extremos. Tiempo mínimo y equidad están en conflicto.
  - 🧠 **Elevador**: **un solo bit** (ARRIBA/ABAJO), movimiento acotado a **2 × cilindros**, **sin inanición**. En general es peor que SSF en recorrido.
  - **C-SCAN / C-LOOK** — tiempos de respuesta más parejos.
  - 📌 **No hay ganador fijo**: con el brazo en 53 (200 cilindros; 98, 183, 37, 122, 14, 124, 65, 67) → FCFS **640**, SSF **236**, elevador **299**: acá SSF le gana al elevador.
  - 🔢 **Resolver en el examen** — 1) escribir el orden; 2) la resta de cada tramo; 3) la suma; 4) aclarar si se cuenta el salto de C-SCAN/C-LOOK.
  - ⚠️ En FCFS sumé **714** en vez de **640** y no escribí los tramos: con los tramos hay puntaje parcial, sin ellos no.
  - Supone que la **geometría virtual = real**; si no, lo planifica el **controlador**. El **cambio de cabeza** es casi gratis; la **caché de pista del controlador** es independiente de la del SO.
  - 🔗 El brazo es un recurso multiplexado **en el tiempo** [[u1-admin-recursos]]; Linux usa un **elevador con plazos** [[u5-linux]].
- **Errores de disco** — **sectores defectuosos** (fig. 5-30): **sustitución** (un repuesto pasa a ser el sector malo) o **desplazamiento** (todos se corren uno: la pista se lee en una vuelta, pero hay que reescribir preámbulos). **Durante el uso → sustitución.** El SO también puede esconder los malos en un archivo. **Errores de búsqueda** → `recalibrate` (brazo al extremo, cilindro 0). Los **discos AV** no recalibran (meterían huecos en el video).
- **Almacenamiento estable** {#u5-estable} — que una escritura **se haga entera o no se haga**. Usa **dos discos**.
  - 🔢 **Las tres operaciones**
    1. **Escritura estable** — escribir y verificar la unidad 1 (reintentos, repuestos); **recién después**, la unidad 2.
    2. **Lectura estable** — leer la 1; si el ECC falla n veces, leer la 2.
    3. **Recuperación** — comparar los pares: iguales → nada; uno con ECC malo → se pisa con el bueno; distintos y buenos → **se copia el 1 sobre el 2**.
  - **Caídas de la CPU (fig. 5-31)** — (a) antes → **viejo**; (b) escribiendo la 1 → 2 → 1, **viejo**; (c) entre la 1 y la 2 → 1 → 2, **nuevo** (punto sin retorno); (d) escribiendo la 2 → **nuevo**; (e) después → **nuevo**.
  - 🧠 **Por qué el orden**: si se escribieran los dos a la vez y se cortara la luz, **los dos** podrían quedar a medio escribir. En orden, **siempre queda al menos una copia buena**.
  - ⚠️ Respondí el valor (nuevo) pero **no expliqué por qué el 1 antes que el 2**.
  - Mejora: anotar en **RAM no volátil** qué bloque se estaba escribiendo.
  - 🔗 Bitácora y operaciones idempotentes [[u4-bitacora]] [[u4-idempotente]].

## Tema 9 — Relojes ★★ {#u5-relojes}

> 📖 cap. 5.5, págs. 388–394 (figs. 5-32 a 5-34)
> 📄 Repaso U5, pág. 16 — "Tema 9 — Relojes"

- **Hardware de reloj** — los simples interrumpen en cada ciclo de la red (50/60 Hz). El **reloj programable**: **cristal** → pulsos → **contador** que se decrementa → al llegar a 0, **interrupción**; se recarga desde el **registro contenedor**.
  - **Modo de un solo disparo** — llega a 0, interrumpe y se detiene.
  - **Modo de onda cuadrada** — se recarga solo → **pulsos de reloj** (clock ticks) periódicos.
  - 📌 500 MHz → un pulso cada **2 ns**; con 32 bits, intervalo máximo 2³² × 2 ns ≈ **8,6 s**.
  - **Reloj de respaldo con pila** — se lee al arrancar [[u1-hardware]]. Referencia: **1/1/1970 UTC** en UNIX, **1/1/1980** en Windows.
- 🧠 **El reloj no es de bloque ni de carácter, pero su software es un driver.**
- **Las 6 tareas del driver del reloj** {#u5-driver-reloj}
  1. Mantener la **hora del día**.
  2. Controlar el **quantum**: −1 por pulso; al llegar a 0 llama al planificador → el proceso pasa a **LISTO** [[u2-quantum]] [[u2-rr]].
  3. **Contabilizar la CPU** — cada pulso se le carga al proceso que ejecutaba.
  4. Manejar la llamada **alarm** (señales a los procesos).
  5. **Temporizadores guardianes (watchdogs)** para el propio kernel.
  6. **Perfilamiento** — histograma del PC.
- **Desbordamiento (fig. 5-33)** — 60 Hz y 32 bits → 2³² / 60 / 86.400 ≈ **828 días ≈ 2,3 años**. A 100 Hz → **497 días**.
  - (a) contador de **64 bits** en pulsos (caro de actualizar); (b) **segundos** en 32 bits + contador subsidiario de pulsos del segundo (**136 años**); (c) pulsos **desde el arranque** + hora de arranque en segundos.
- **Muchas alarmas con un solo reloj (fig. 5-34)** {#u5-alarmas} — lista enlazada con valores **relativos al nodo anterior**; en cada pulso solo se decrementa **la cabeza**.
  - 📌 Hora 4200, lista 3, 4, 6, 2, 1 → disparan en 4203, 4207, 4213, 4215, 4216.
  - 🔢 **Insertar una alarma**
    1. Recorrer **acumulando** hasta pasarse del instante pedido.
    2. Valor relativo = instante − acumulado anterior.
    3. **Corregir el nodo siguiente**: restarle el valor del nuevo.
  - 📌 Alarma en 4210 → **3, 4, 3, 3, 2, 1**. Alarma en 5009 sobre 2, 5, 3, 4 (hora 5000) → **2, 5, 2, 1, 4**.
  - ⚠️ En la 5009 di los instantes absolutos pero **no escribí la lista final de relativos**, que es lo que se pide.
  - **Guardián** — mismo mecanismo, pero al vencer **llama a un procedimiento** en vez de mandar una señal (ej.: motor del disquete).
- **Temporizadores de software** {#u5-temp-software}

  | | Latencia | Sobrecarga |
  |---|---|---|
  | Interrupción | casi 0 | alta (pipeline, TLB, caché) |
  | Sondeo | **medio intervalo** en promedio | ninguna |
  | Temporizador de software | pocos µs | casi ninguna |

  - Justo **antes de volver a modo usuario**, el kernel mira el reloj; si venció, hace la tarea sin otra interrupción. Avanza con cada entrada al kernel: **llamadas al sistema, fallos de TLB, fallos de página, interrupciones de E/S, CPU inactiva** (cada 2–18 µs medido). Respaldo: un temporizador de hardware lento (1 ms).
  - 📌 Gigabit Ethernet: paquete cada 12 µs, interrupción de 4,45 µs → **≈ 37 % de la CPU**.
  - 🔗 Interrupciones vs. sondeo, otra vez [[u5-tres-formas]].

## Tema 10 — Interfaces de usuario: teclado, X Window, GUI y clientes delgados ★ {#u5-interfaces}

> 📖 cap. 5.6–5.7, págs. 394–417 (figs. 5-35 a 5-44) — el resumen de la cátedra no lo cubre
> 📄 Repaso U5, pág. 18 — "Tema 10 — Interfaces de usuario: teclado, X Window, GUI y clientes delgados"

- **Teclado** — manda un **código de exploración** (scan code), **no ASCII**: interrupción al **oprimir** y al **soltar** (8.º bit). El driver lleva el **estado de las teclas** (MAYÚS, CTRL).
  - ⚖️ **Modo crudo (no canónico) vs. cocido (canónico)** {#u5-crudo-cocido} — crudo: el programa recibe cada tecla tal cual (emacs, vi); cocido: el **driver edita la línea** (ERASE, KILL) y la entrega con el ⏎ (shell).
    - 📌 `cst ← ← at ⏎` → canónico: `cat\n` = **4 bytes**; crudo: **8 bytes**.
    - ⚠️ No es solo «se guarda en un búfer» (los dos usan búfer): la diferencia es que **en canónico el driver interpreta la edición**.
  - Búfer (**escritura adelantada**), **eco**, equivalencia de dispositivos (Intro = LF en UNIX, CR+LF en Windows).
  - **Caracteres especiales POSIX** — ERASE (CTRL-H), KILL (CTRL-U), LNEXT (CTRL-V), STOP/START (CTRL-S/Q), **INTR** (DEL/CTRL-C → **SIGINT**), **QUIT** (CTRL-\ → **SIGQUIT**, volcado de núcleo), **EOF** (CTRL-D → lectura de 0 bytes) [[u2-proceso]].
- **Ratón** — manda **(Δx, Δy, botones)** ≈ 3 bytes: cambios, **no posición absoluta**. El doble clic lo decide el software (cerca en espacio y tiempo).
- **Salida de texto** — **secuencias de escape** ANSI (`ESC [ n A`…); **termcap** traduce según la terminal.
- **X Window** {#u5-xwindow} — todo en **espacio de usuario**, cliente/servidor sobre **TCP** (protocolo X).
  - 📌 **El servidor X está en TU máquina** (maneja pantalla, teclado y ratón, que están físicamente ahí); el **cliente X es el programa**, que puede estar lejos.
  - ⚠️ Justifiqué con «administra los recursos»: hay que decir **pantalla, teclado y ratón**, que están en la máquina del usuario.
  - Capas: **Xlib** → **Intrinsics** (widgets) → **Motif / GTK / Qt**; el **administrador de ventanas** es un proceso aparte (portabilidad).
  - ⚖️ **Windows**: sistema de ventanas y GUI mezclados en la **GDI, dentro del kernel**. Los dos están **orientados a eventos/mensajes** (`XNextEvent` / `GetMessage` → `DispatchMessage` → `WndProc` con WM_CREATE, **WM_PAINT**, WM_DESTROY).
- **GUI** — **WIMP** (Windows, Icons, Menus, Pointing device). Gráficos **vectoriales** (GDI, .wmf, **TrueType**) **escalan**; **mapas de bits** (BitBlt, .bmp) **no**.
  - 📌 RAM de video: 1920 × 1200 × 3 B ≈ **6,5 MB**; a 75 Hz ≈ **489 MB/s**.
- **Clientes delgados (THINC)** — el cliente es **solo una pantalla**; todo se calcula en el servidor. 5 comandos: **Raw** (el único imprescindible), Copy, Sfill, Pfill, Bitmap. 🔗 La vuelta del tiempo compartido [[u1-historia]].
- **Administración de energía (5.8)** — no está en el programa ni en el resumen de la cátedra.

## Tema 11 — E/S en Linux y en Windows ★★ {#u5-casos}

> 📖 cap. 10.2.2–10.2.3 (págs. 731–734), 10.5 (págs. 771–779) y 11.7 (págs. 896–906) · Apunte de comandos de la cátedra
> 📄 Repaso U5, pág. 20 — "Tema 11 — E/S en Linux y en Windows"

- **Linux: todo es un archivo** {#u5-linux} — `cp archivo /dev/lp` imprime y `cp` ni se entera.
  - **Archivos especiales en /dev** — **b** = de bloques (acceso por número de bloque: discos); **c** = de caracteres (flujo: teclado, impresora, ratón).
  - **Número mayor = qué driver**; **número menor = qué unidad** de ese driver [[u4-linux]].
  - 📌 `ls -l /dev`: `brw-rw---- 1 root disk 8, 1 … sda1` → bloques, mayor 8, menor 1. **Donde iría el tamaño van «mayor, menor».** `crw-rw---- … 6, 0 … lp0` → caracteres; una segunda impresora igual = **mismo mayor 6, menor 1** (lp1).
  - 🔢 **Cómo llega un read al driver**
    1. El sistema de archivos lee del nodo-i el tipo (b/c), el mayor y el menor.
    2. El **mayor** indexa una de **dos tablas hash** (caracteres o bloques).
    3. La entrada tiene apuntadores a abrir, leer, escribir, ioctl.
    4. El **menor** se pasa al driver como parámetro.
  - Fig. 10-21: escribir en el teclado o leer de la impresora → **error** (errores de programación).
  - **Mitad superior** (contexto de quien llama) y **mitad inferior** (contexto del kernel, habla con el hardware).
  - **Bloques** — **caché unificada**; las escrituras bajan con **pdflush** y todo lo sucio cada **30 s** [[u4-cache-bufer]]; **elevador de Linus con plazos** (lecturas 0,5 s, escrituras 5 s) para evitar la **inanición** [[u5-brazo]].
  - **Caracteres** — la **disciplina de línea** = modo cocido; sin ella, crudo [[u5-crudo-cocido]].
  - **Red** — **sockets** (se usan como descriptores): TCP = flujo de bytes confiable; UDP = paquetes no confiables.
  - **Módulos cargables** — drivers sin recompilar ni reiniciar. 🔢 **Al cargarse**: 1) se reubica; 2) reserva recursos (IRQ); 3) instala los vectores de interrupción; 4) actualiza la tabla del número mayor; 5) inicializa el dispositivo.
  - **Shell (apunte de la cátedra)** — `<` / `>` redirigen entrada y salida; `>>` agrega al final; `|` tubería (sin archivo temporal); `&` segundo plano [[u2-fork]].
  - 📌 **`vmstat`**: columna **id** = % de CPU **inactiva**; **wa** = % esperando E/S; bi/bo = bloques leídos/escritos. `iostat` muestra transferencias por dispositivo.
- **Windows: todo es un driver** {#u5-windows} — incluso sistemas de archivos y antivirus. E/S **asíncrona** por diseño.
  - **4 partes** — plug-and-play (buses enumerables), administrador de energía, administrador de E/S (IRP), drivers.
  - **IRP (paquete de petición de E/S)** — el **código de operación** (READ, WRITE…) indexa la **tabla de despacho** del driver.
  - 🔢 **Recorrido de un IRP**
    1. El hilo llama a `NtReadFile`/`NtWriteFile`; el administrador de E/S arma el IRP.
    2. `IoCallDriver` lo entrega al objeto de dispositivo de arriba de la pila.
    3. Baja: **filtro** (cifrar, comprimir, antivirus) → **función** (el dispositivo) → **bus** (PCI, USB).
    4. Cada driver: lo **pasa** al siguiente, lo **completa** o lo deja **pendiente** (así queda asíncrono).
    5. Al terminar, la **compleción sube al revés**: bus → función → filtro → hilo.
    6. El hilo se entera por un **evento**, una **cola de compleción**, un **callback** o **sondeando** memoria.
  - 📌 Un antivirus se mete como **driver de filtro** arriba del driver de función: recibe el **mismo IRP estándar** y lo pasa hacia abajo → ni la aplicación ni el driver del disco se enteran.
  - **Modelos de drivers** — **WDM** es la base; **WDF** lo simplifica: **KMDF** (modo kernel) y **UMDF** (**modo usuario**: si falla, no tira el kernel) [[u5-drivers]].
  - 🧠 Por qué WDF: la mayoría de las caídas de Windows vienen de **drivers en modo kernel**.

## Lo que más se toma en la U5 {#u5-examen}

> 📄 Repaso U5, pág. 22 — "Cierre de la Unidad 5"

- 📌 **TmLW** con pasos (media vuelta = 30.000 / RPM) [[u5-tiempo-acceso]].
- 📌 **Planificación del brazo**: FCFS, SSF, elevador, C-SCAN/C-LOOK con los **tramos** escritos [[u5-brazo]].
- 📌 **Las tres formas de E/S** y el **DMA paso a paso** [[u5-tres-formas]] [[u5-dma]].
- 📌 **Bloque vs. carácter** y `ls -l /dev` (b/c, mayor, menor) [[u5-linux]].
- 📌 **Las capas** y los **10 pasos** del manejador de interrupciones [[u5-capas]].
- 📌 **RAID** y paridad **XOR** (2L + 2E al actualizar) [[u5-raid]].
- 📌 `vmstat`: la columna **id** = % de CPU inactiva.
- 🧠 **Repaso de mis ⚠️ de la U5**: tiempo de impresión ≠ tiempo de CPU · DMA libera la CPU, no acelera · el manejador no toca la caché · paridad 0001 vs. D2 = 0011 · RAID 0 = sin redundancia y MTBF/N · escribir los tramos (640, no 714) · por qué el disco 1 antes que el 2 · «casi» una vuelta · escribir la lista final de relativos.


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
