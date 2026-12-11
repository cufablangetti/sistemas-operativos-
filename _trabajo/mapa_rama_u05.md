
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
