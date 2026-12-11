

<<<<<< MENSAJE 0 >>>>>>

Antes de la clase armo el simulador del tema 1, así ves el interbloqueo pasar línea por línea.

<<<<<< MENSAJE 1 >>>>>>

# Unidad 6: Interbloqueos

Esta unidad es más corta que la U5 y tiene **un ejercicio que se toma siempre: el algoritmo del banquero**. Tiene 11 temas, pero varios son cortos.

## Mapa de la unidad

```
              ¿QUÉ ES?                         ¿QUÉ HACEMOS?
  ┌────────────────────────────┐   ┌──────────────────────────────────────────┐
  │ 1 Recursos y orden de      │   │ 3 Avestruz (ignorar) + detección 1 recurso│
  │   adquisición (down/up)    │──►│ 4 Detección con varios recursos (matrices)│
  │ 2 Definición, 4 condiciones│   │ 5 Recuperación                            │
  │   de Coffman y GRAFOS      │   │ 6 Evitar: trayectorias, seguro/inseguro   │
  └────────────────────────────┘   │ 7 BANQUERO 1 recurso ★★★ (formato cátedra)│
                                   │ 8 Banquero varios recursos                │
                                   │ 9 Prevenir: negar una de las 4 condiciones│
                                   └──────────────────────────────────────────┘
                  10 Otras cuestiones: 2 fases, comunicación, bloqueo activo, inanición
                  11 Casos: semáforos y Windows (DPC, APC)
```

🧠 **El hilo de toda la unidad:** hay **4 condiciones** que tienen que darse juntas, y **4 estrategias** para enfrentarlas. Hay una más que no se ve en la lista: ignorar el problema, que es lo que hacen UNIX y Windows.

---

# Tema 1 de 11: Recursos y orden de adquisición

### La intuición

Pensá en un **puente angosto de una sola mano**. Un auto entra de cada lado y los dos quedan en el medio. Cada uno espera que el otro retroceda, ninguno retrocede, y nadie avanza nunca.

Así son dos procesos con dos recursos:
```
  A tiene el ESCÁNER   y pide el GRABADOR ──┐
  B tiene el GRABADOR  y pide el ESCÁNER  ──┘  →  esperan para siempre
```

### 1) Qué es un recurso (págs. 434–435)

Un **recurso** es cualquier cosa que un proceso tiene que **solicitar → usar → liberar**. Puede ser hardware (una impresora o una unidad de cinta) o software (un registro bloqueado de una base de datos, una entrada de una tabla).

| Recurso **apropiativo** | Recurso **no apropiativo** |
|---|---|
| se le puede quitar al proceso **sin daño** | si se le quita, **el cómputo falla** |
| **la memoria**: se intercambia a disco y vuelve | **el grabador de CD** a mitad de grabación queda con un CD basura |
| el conflicto se resuelve **reasignando** | ⚠️ **acá viven los interbloqueos** |

Si el recurso está ocupado, el proceso **se bloquea** hasta que se libere. En algunos sistemas, en cambio, la petición falla y el proceso reintenta en un ciclo. Eso es casi lo mismo, porque no hace trabajo útil.

### 2) Adquirir con semáforos: el orden importa (figs. 6-1 y 6-2, págs. 435–437) ★

Cada recurso tiene un **semáforo inicializado en 1**. Pedirlo es `down` y liberarlo es `up` (🔗 U2).

```
   (a) MISMO ORDEN — libre de interbloqueos     (b) ORDEN DISTINTO — puede trabarse
   A: down(r1); down(r2); usar; up..            A: down(r1); down(r2); usar; up..
   B: down(r1); down(r2); usar; up..            B: down(r2); down(r1); usar; up..
```

**El intercalado desafortunado de (b):**

| Paso | Quién | Hace | r1 | r2 | Estado |
|---|---|---|---|---|---|
| 1 | A | `down(r1)` | **0** | 1 | A tiene r1 |
| 2 | B | `down(r2)` | 0 | **0** | B tiene r2 |
| 3 | A | `down(r2)` | 0 | 0 | **A se BLOQUEA** |
| 4 | B | `down(r1)` | 0 | 0 | **B se BLOQUEA** → 💀 interbloqueo |

En (a) eso no puede pasar: el que gana r1 **también se queda con r2**, y el otro espera en r1 sin tener nada.

⚠️ **La frase de examen:** un detalle de estilo, como qué recurso se pide primero, separa un programa que funciona de uno que se cuelga **a veces**. Por eso es tan difícil de detectar.

🔗 **U2:** es el mismo error que **invertir los dos `down` del productor**: se duerme con el mutex tomado y el consumidor no puede entrar.

### 🎛 Simulador: [orden_adquisicion.html](unidades/u06-interbloqueos/visuales/orden_adquisicion.html) (ya te lo abrí)

Lo verifiqué con un script (22 OK). Ahí **vos sos el planificador**: elegís qué proceso ejecuta la siguiente línea.
- Ves el código con la línea actual resaltada, los semáforos con su cola y el **grafo en vivo**. Verde significa «lo tiene» y rojo, «lo espera».
- El botón **«Intercalado desafortunado»** te muestra el interbloqueo en 4 pasos.
- Tiene 3 escenarios: orden distinto, mismo orden (probá todo lo que quieras, nunca se traba) y el **productor-consumidor con los `down` invertidos**.

📖 *Tanenbaum 6.1, págs. 433–437 · Resumen de la cátedra, U6, 6.1.*

---

### Preguntas rápidas

**1.** Un proceso tiene **256 MB de RAM** y otro tiene **la impresora**, y cada uno quiere lo del otro. ¿Es un interbloqueo «de verdad»? ¿Por qué el libro dice que este caso se resuelve y el del grabador de CD no?

**2.** Tres procesos usan tres recursos R1, R2 y R3 (un semáforo cada uno). A pide R1→R2, B pide R2→R3 y C pide R3→R1. ¿Puede haber interbloqueo? Si lo hay, describí un intercalado que lo produzca. ¿Qué cambio mínimo en **un solo** proceso lo hace imposible?

<<<<<< MENSAJE 2 >>>>>>

Te muestro cómo dibujarla. La técnica es la misma para cualquier ejercicio de este tipo, y es la que vamos a usar en el tema 2.

## Cómo graficar un problema de orden de adquisición

**Paso 1: dos tipos de nodos.** Los procesos van en **círculos** y los recursos en **cuadrados**.

**Paso 2: dos tipos de flechas.**
```
   [R1] ──► (A)    "A TIENE a R1"     (la flecha sale del recurso)
   (A) ──► [R2]    "A ESPERA a R2"    (la flecha sale del proceso)
```

**Paso 3: ejecutar paso a paso y dibujar en cada momento.** Hay que imaginar que **cada uno alcanza a hacer su primer `down` antes de que nadie haga el segundo**:

| Paso | Quién | Hace | Qué dibujás |
|---|---|---|---|
| 1 | A | `down(R1)` ✔ | [R1] ──► (A) |
| 2 | B | `down(R2)` ✔ | [R2] ──► (B) |
| 3 | C | `down(R3)` ✔ | [R3] ──► (C) |
| 4 | A | `down(R2)` ✖ se bloquea | (A) ──► [R2] |
| 5 | B | `down(R3)` ✖ se bloquea | (B) ──► [R3] |
| 6 | C | `down(R1)` ✖ se bloquea | (C) ──► [R1] |

**Paso 4: mirar el dibujo final.**
```
            (A)
          ▲     ╲  espera
   tiene /       ▼
       [R1]      [R2]
         ▲          ╲ tiene
  espera │           ▼
        (C)         (B)
          ▲         ╱
     tiene ╲       ▼ espera
             [R3]

   A → R2 → B → R3 → C → R1 → A      ← se cierra un CICLO
```

🧠 **La regla:** si hay un **ciclo** y cada recurso tiene **una sola** instancia, hay **interbloqueo**. Seguí las flechas desde A: después de dar toda la vuelta volvés a A. Cada proceso espera al siguiente y nadie puede soltar nada.

Esto mismo ya lo viste con 2 procesos en el simulador (A↔B). Acá la ronda tiene **3 eslabones**, como tres autos en una rotonda donde cada uno le cierra el paso al de adelante.

---

### Ahora te toca a vos (la última parte)

Con el dibujo en la mano, hacete esta pregunta: **¿qué flecha tendría que cambiar para que el ciclo no pueda cerrarse?**

Pista: mirá el orden en que cada proceso pide los recursos por su **número**:
- A: 1 → 2 (sube)
- B: 2 → 3 (sube)
- C: 3 → 1 (¿?)

Respondeme:
- ¿Qué proceso «rompe el patrón»?
- ¿Cómo le cambiarías **una sola línea** de código?
- Con ese cambio, ¿por qué ya **no se puede** cerrar el ciclo?

(Lo que vas a descubrir es una de las técnicas de **prevención** del tema 9, así que vale la pena que lo pienses vos.)

También mandame tu respuesta a la **pregunta 1**, la de la RAM y la impresora.

El simulador que te abrí funciona solo con 2 procesos. Si querés ver estos 3 en movimiento, decime **«graficalo»** y le agrego un escenario «Ciclo de 3».

<<<<<< MENSAJE 3 >>>>>>

## Corrección

**Pregunta 1: ✅ correcta.** Diste el criterio justo: la RAM es **apropiativa** y el grabador **no**.

Te faltó la parte de **cómo se resuelve**, que es lo que te van a pedir si te lo toman como desarrollo. El SO **le quita la memoria a B intercambiándola a disco** (swap), carga a A, A imprime y libera la impresora. Ningún cómputo se pierde, así que el «casi interbloqueo» se deshace solo. Con el grabador eso no se puede hacer: si se lo sacás a mitad de la grabación, el CD queda arruinado.

**Pregunta 2: 🟡 parcial.**
- ✅ Viste el ciclo y quién espera a quién.
- 🟡 Describiste solo el estado final. Un intercalado es la **secuencia de pasos**: A `down(R1)`, B `down(R2)`, C `down(R3)` y después los tres segundos `down`, que se bloquean. Escribila completa: en el examen eso es lo que suma.
- 🟡 La solución apunta bien, pero está dicha de forma vaga. La frase exacta es: **C tiene que pedir R1 primero y R3 después** (`down(R1); down(R3)`), es decir, invertir sus dos `down`.

**Por qué funciona:** ahora **todos piden en orden creciente** (1→2, 2→3, 1→3).
```
  A y C compiten primero por R1 → uno solo la gana, el otro espera SIN TENER NADA
  Si C gana R1 y después pide R3:  ¿quién podría tener R3? solo B, y B ya tiene R2
       → B no espera a nadie más "arriba" → termina → libera R3 → C sigue
```
🧠 **Regla:** si todos piden en **orden numérico creciente**, nadie puede tener un recurso alto y esperar uno bajo, así que la flecha que cerraba el ciclo **no puede existir**. Esto es la **numeración de recursos** del tema 9.

---

# Tema 2 de 11: Definición, condiciones de Coffman y grafos

### La definición formal (pág. 437)

> Un conjunto de procesos está **interbloqueado** si cada proceso del conjunto está esperando un evento que **solo puede ocasionar otro proceso del conjunto**.

Como todos están esperando, **ninguno** puede generar el evento que despertaría a otro. El evento casi siempre es **liberar un recurso**, y por eso se llama **interbloqueo de recursos**.

⚠️ **Fijate en «del conjunto»:** si un proceso espera algo que puede darle uno de **afuera** del grupo, no hay interbloqueo.

### Las 4 condiciones de Coffman (1971), que tienen que darse TODAS juntas (pág. 438)

| # | Condición | Qué significa | Ejemplo del puente |
|---|---|---|---|
| 1 | **Exclusión mutua** | cada recurso está asignado a un solo proceso o está libre | entra un auto a la vez |
| 2 | **Contención y espera** (*hold and wait*) | el que ya tiene recursos puede pedir más | el auto ocupa media calzada y quiere la otra mitad |
| 3 | **No apropiativa** | no se le puede quitar el recurso: tiene que soltarlo él | no lo podés sacar con una grúa |
| 4 | **Espera circular** | una cadena de 2 o más procesos donde cada uno espera un recurso del siguiente | A espera a B y B espera a A |

🧠 **Para recordarlas:** **«Ex-Con-No-Cir»** (EXclusión, CONtención, NO apropiativa, CIRcular).

⚠️ **Frase de examen:** si **falta una sola** de las cuatro, **no puede haber** interbloqueo. Esa es la base de la **prevención** (tema 9): atacás una condición y listo.

### El grafo de asignación de recursos (Holt, 1972) (págs. 438–439)

Es lo que dibujaste recién:
```
   (A)  proceso = círculo        [R]  recurso = cuadrado
   [R] ──► (A)    R está ASIGNADO a A
   (B) ──► [S]    B SOLICITA S y está bloqueado esperándolo
```
**Ciclo en el grafo = interbloqueo**, siempre que haya **una instancia de cada recurso**.

### Ejemplo del libro: el orden lo cambia todo (fig. 6-4, págs. 440–441) ★

A pide R y después S, B pide S y después T, y C pide T y después R.

**Con el orden «malo»** (el SO alterna A, B, C, como un Round Robin):
```
 1. A pide R ✔   2. B pide S ✔   3. C pide T ✔
 4. A pide S ✖   5. B pide T ✖   6. C pide R ✖
   → ciclo  A → S → B → T → C → R → A   💀
```
**Mismo pedido, otro orden** (el SO **suspende a B** porque sabe que se podría trabar):
```
 1. A pide R ✔   2. C pide T ✔   3. A pide S ✔
 4. C pide R ✖ (espera, pero A no espera a nadie)
 5. A libera R → C la obtiene   6. A libera S → B ya puede correr
   → sin ciclo ✔
```
🧠 Esta es la idea de la **evasión** (temas 6 a 8): el SO decide **a quién le da el recurso y cuándo** para no entrar nunca en el ciclo.

### Las 4 estrategias (pág. 441), que es el índice del resto de la unidad

| Estrategia | Idea | Tema |
|---|---|---|
| **Ignorar** (avestruz) | si pasa poco, no vale la pena | 3 |
| **Detectar y recuperar** | dejar que pase, encontrarlo y romperlo | 3–5 |
| **Evitar** | asignar con cuidado (banquero) | 6–8 |
| **Prevenir** | negar una de las 4 condiciones | 9 |

📖 *Tanenbaum 6.2, págs. 437–441 · Resumen de la cátedra U6, 6.2.*

---

### Preguntas rápidas

**1.** El spooler de impresión hace que ningún proceso tenga la impresora de verdad: solo el demonio la usa. ¿Cuál de las 4 condiciones elimina eso? ¿Por qué no sirve el mismo truco para la tabla de procesos del kernel?

**2.** Verdadero o falso, con justificación: *«Si en el grafo de asignación hay un ciclo, seguro hay interbloqueo»*. Pensá qué pasa si el recurso tiene **2 instancias** (por ejemplo, dos impresoras iguales).

<<<<<< MENSAJE 4 >>>>>>

Antes de corregirte armo el simulador del tema 3, la detección de ciclos paso a paso, porque responde justo tu pregunta 2.

<<<<<< MENSAJE 5 >>>>>>

Pasaron las 24 verificaciones. Ahora lo agrego al índice y al mapa gráfico, y lo abro.

<<<<<< MENSAJE 6 >>>>>>

## Corrección del tema 2

**Pregunta 1: 🟡 parcial.**
- ✅ La condición es la correcta: **exclusión mutua**.
- 🟡 Pero el razonamiento está al revés. El spooling **no** hace que «solo un proceso a la vez» use la impresora: hace que **ningún proceso de usuario** la tenga asignada. Todos escriben su archivo en el directorio de spool, y el único que toca la impresora real es el demonio. Nadie la retiene, así que nadie puede esperarla con otro recurso tomado.
- 🟡 Lo de la tabla de procesos: es cierto que la exclusión mutua evita condiciones de carrera, pero esa no es la razón que da el libro. La razón es que **la tabla de procesos no se puede poner en spool**. El spool funciona porque el trabajo se puede guardar y entregar después. Un proceso necesita su entrada en la tabla **ahora** para existir, y no hay un demonio que la use por él.
- 🧠 **Extra de examen:** el spool tampoco es mágico. Si dos procesos llenan cada uno la mitad del disco de spool y ninguno terminó su salida, se pueden interbloquear por el **espacio en disco** (pág. 453).

**Pregunta 2: ❌ incorrecta. Es FALSO.** Esta trampa se toma mucho.
- Con **una instancia por recurso**, ciclo ⇒ interbloqueo. ✔
- Con **varias instancias**, el ciclo es **necesario pero no suficiente**:
```
  Impresora con 2 instancias:  [Imp ●●]
     ● → A    A espera el Escáner
     ● → C    C no espera nada
     Escáner → B    B espera una Impresora
  Ciclo: A → Escáner → B → Impresora → A   ...pero C TERMINA,
  libera su impresora → B la obtiene → termina → libera el escáner → A sigue ✔
```
Hay ciclo pero no hay interbloqueo, porque alguien que está **fuera del ciclo** puede soltar una instancia. Por eso existe el algoritmo de matrices del tema 4.

⚠️ Esto lo anoto en tus errores para el mapa conceptual: **«ciclo ⇒ interbloqueo» solo vale con una instancia de cada recurso.**

---

# Tema 3 de 11: El avestruz y la detección con un recurso de cada tipo

### 1) El algoritmo del avestruz (6.3, págs. 441–442)

**Meter la cabeza en la tierra y hacer como que no pasa nada.**

| Matemático | Ingeniero |
|---|---|
| «inaceptable: hay que prevenirlo a cualquier costo» | «¿cada cuánto pasa? ¿cuánto cuesta evitarlo?» |

Si un interbloqueo ocurre **una vez cada 5 años**, y el sistema se cae **una vez por semana** por fallas de hardware o de compilador, no tiene sentido pagar restricciones fuertes, como perder rendimiento o limitar a los usuarios, para evitarlo.

🧠 **UNIX y Windows usan el avestruz.** La tabla de procesos, la de archivos abiertos y el swap son finitos y se podrían trabar, pero se prefiere un problema raro a imponer reglas incómodas.

⚠️ **Frase de examen:** es un **compromiso entre conveniencia y corrección**. No es descuido.

### 2) Detección y recuperación: dejar que pase y después encontrarlo (6.4.1, págs. 442–444)

El SO **no intenta evitar** nada. Cada tanto arma el **grafo** y busca un **ciclo**. Si hay ciclo y **una instancia de cada recurso**, los procesos del ciclo están interbloqueados.

**El ejemplo del libro (fig. 6-5):** 7 procesos y 6 recursos.
```
  A tiene R, quiere S        E tiene T, quiere V
  B quiere T                 F tiene W, quiere S
  C quiere S                 G tiene V, quiere U
  D tiene U, quiere S y T
```
```
  Ciclo:   D → T → E → V → G → U → D        → interbloqueados: D, E, G
  A, C, F esperan S, que está LIBRE → uno la obtiene, termina, la devuelve ✔
```

**El algoritmo formal (DFS), en 6 pasos:**
```
 1. Para cada nodo N, hacer 2–6 con N como raíz.
 2. L = [ ]; desmarcar todos los arcos.
 3. Agregar el nodo actual a L. ¿Aparece DOS VECES? → ciclo, FIN.
 4. ¿Hay arcos salientes desmarcados? sí → 5 / no → 6.
 5. Elegir uno, marcarlo, seguirlo → nuevo nodo actual → paso 3.
 6. ¿Es la raíz? → no hay ciclo desde N. Si no: PUNTO MUERTO,
    sacarlo de L y volver al anterior → paso 4.
```
**Cómo lo recorre el libro:**

| Raíz | L | Qué pasa |
|---|---|---|
| R | [R, A, S] | S no tiene salida (punto muerto) → vuelve a A → vuelve a R → sin ciclo |
| A | [A, S] | lo mismo, sin ciclo |
| B | [B, T, E, V, G, U, D] | desde D prueba **S** (punto muerto) y después **T** |
| B | [B, T, E, V, G, U, D, **T**] | **T aparece dos veces → CICLO** 💀 |

🧠 El libro aclara que este algoritmo **está lejos de ser óptimo**. Sirve para demostrar que la detección **se puede hacer**.

### 🎛 Simulador: [deteccion_ciclos.html](unidades/u06-interbloqueos/visuales/deteccion_ciclos.html) (ya te lo abrí)

Lo verifiqué con un script: 24 OK, y reproduce el recorrido exacto del libro. Tiene 3 escenarios:
- **la fig. 6-5**;
- **tu ciclo de 3** (A, B, C con R1, R2, R3), donde vas a ver aparecer la vuelta completa;
- **el arreglado**, con C pidiendo R1→R3: recorre las 6 raíces y no encuentra ciclo.

Con «Siguiente paso» ves la lista L crecer y achicarse, los arcos que se marcan y la línea del algoritmo que se ejecuta.

📖 *Tanenbaum 6.3 y 6.4.1, págs. 441–444 · Resumen de la cátedra U6, 6.3–6.4.*

---

### Preguntas rápidas

**1.** En la fig. 6-5, cambiá una sola cosa: **E quiere W** en lugar de V (lo demás igual). ¿Sigue habiendo interbloqueo? Si lo hay, ¿quiénes están? Si no, ¿qué cadena de liberaciones lo desarma? Seguí las flechas desde E.

**2.** Un sistema de control de un **respirador artificial** y una **PC de oficina** con Linux. ¿En cuál usarías el avestruz y en cuál no? Justificá con el criterio del ingeniero: frecuencia contra costo.

<<<<<< MENSAJE 7 >>>>>>

Antes de corregirte armo la herramienta del tema 4, para que puedas cargar tus propias matrices.

<<<<<< MENSAJE 8 >>>>>>

No hay estilo para tablas en el CSS base, así que lo agrego.

<<<<<< MENSAJE 9 >>>>>>

## Corrección del tema 3

**Pregunta 1: 🟡 bien razonada, pero incompleta.**
- ✅ La conclusión es correcta: **no hay interbloqueo**. Además hiciste la DFS desde E (E→W→F→S, punto muerto, volver), que es justo cómo lo haría el algoritmo.
- 🟡 Te pedía también **la cadena de liberaciones**, que es lo que demuestra que todos terminan:
```
 S está libre → F la obtiene → F termina, libera W y S
 → E obtiene W → E termina, libera T
 → D obtiene S y T → D termina, libera U
 → G obtiene U → G termina, libera V
 → y A, B y C toman lo suyo cuando se libera ✔
```
🧠 La DFS te dice **si** hay ciclo. La cadena de liberaciones te dice **por qué** no hay interbloqueo. En un desarrollo ponés las dos.

**Pregunta 2: ✅ correcta.** Usaste bien el criterio: **frecuencia contra costo**. En la PC, colgarse cada varios años y reiniciar es aceptable. En el respirador, un solo cuelgue es inaceptable, así que se paga el costo de evitar o prevenir.

---

# Tema 4 de 11: Detección con varios recursos de cada tipo (6.4.2, págs. 444–447) ★★

### La intuición

Con **varias copias** de un recurso, el grafo ya no alcanza. Lo viste en el error de recién: puede haber ciclo sin interbloqueo. Necesitamos **contar**.

Pensalo como un **banco con efectivo en caja**. Mirás quién puede cobrar lo que pide con lo que hay. Ese cliente termina y **devuelve todo lo que tenía**, y con la caja más llena atendés al siguiente. Si llega un momento en que nadie puede cobrar, esos clientes están trabados.

### Las 4 estructuras (fig. 6-6)

```
  E = (E1 … Em)   recursos EXISTENTES (el total, fijo)
  A = (A1 … Am)   recursos DISPONIBLES (libres ahora)

  C (n × m)  matriz de ASIGNACIÓN ACTUAL   → fila i = lo que TIENE Pi
  R (n × m)  matriz de PETICIONES          → fila i = lo que PIDE Pi

  Invariante:  Σ columna j de C  +  Aj  =  Ej
```
**Comparar vectores:** A ≤ B significa que **cada** componente cumple Ai ≤ Bi.

### El algoritmo (3 pasos)

```
 1. Buscar un proceso Pi SIN MARCAR cuya fila Ri ≤ A.
 2. Si existe: A = A + Ci  (devuelve lo que TENÍA), marcar Pi, volver a 1.
 3. Si no existe: FIN. Los NO marcados están INTERBLOQUEADOS.
```
🧠 Hay un **supuesto optimista**: si un proceso obtiene lo que pide, termina y devuelve todo.

### Ejemplo resuelto: fig. 6-7 ★

Recursos: Cintas, Plotters, Escáneres y CD-ROM.
```
 E = (4 2 3 1)

        C (tiene)       R (pide)
  P1   0 0 1 0         2 0 0 1
  P2   2 0 0 1         1 0 1 0
  P3   0 1 2 0         2 1 0 0
       ───────
  Σ =  2 1 3 1   →   A = E − Σ = (2 1 0 0)
```
| Paso | A | ¿Quién puede? | Por qué |
|---|---|---|---|
| 1 | (2 1 0 0) | P1 ✖ | pide 1 CD-ROM y hay 0 |
| | | P2 ✖ | pide 1 escáner y hay 0 |
| | | **P3 ✔** | (2 1 0 0) ≤ (2 1 0 0) |
| 2 | (2 1 0 0) + (0 1 2 0) = **(2 2 2 0)** | **P2 ✔** | (1 0 1 0) ≤ (2 2 2 0) |
| 3 | (2 2 2 0) + (2 0 0 1) = **(4 2 2 1)** | **P1 ✔** | (2 0 0 1) ≤ (4 2 2 1) |

**Sin interbloqueo. Orden: P3, P2, P1.**

**La variante del libro:** si P3 pide **además un CD-ROM**, R3 = (2 1 0 **1**). Ahora **nadie** entra en A = (2 1 0 0), así que **los tres quedan interbloqueados**.

⚠️ **Errata de la traducción:** el libro en español dice «proceso 2», pero el que cambia es **el proceso 3**. Si te lo toman así, aclaralo.

⚠️ **Al terminar, un proceso devuelve su fila de C**, lo que **tenía**. No su fila de R. Es el error típico.

### ¿Cuándo correr el algoritmo? (pág. 447)

| Opción | + | − |
|---|---|---|
| en cada petición | lo detecta enseguida | muy caro en CPU |
| cada k minutos | barato | el interbloqueo dura hasta k minutos |
| cuando la CPU baja del 40 % | si hay procesos trabados, la CPU queda ociosa | indirecto |

### 🎛 Simulador: [deteccion_matrices.html](unidades/u06-interbloqueos/visuales/deteccion_matrices.html) (ya te lo abrí)

Lo verifiqué con un script (19 OK). **Podés editar E, C y R**, y elegir cuántos procesos y recursos hay. Con «Siguiente paso» ves crecer A, qué fila se revisa y **qué recurso le falta** a cada proceso que no puede correr. Tiene botones para cargar la fig. 6-7 y la variante.

🔗 **Adelanto:** el **banquero de varios recursos** (tema 8) es **exactamente este algoritmo**, pero aplicado **antes** de asignar, con «lo que le falta para su máximo» en lugar de R.

📖 *Tanenbaum 6.4.2, págs. 444–447 · Resumen de la cátedra U6, 6.4.*

---

### Preguntas rápidas

**1.** Resolvé a mano (y después comprobalo en el simulador):
```
 E = (3 2 2)
        C          R
  P1   1 0 1      1 1 0
  P2   1 1 0      0 0 1
  P3   0 1 0      2 0 1
```
Calculá A. ¿Hay interbloqueo? Si lo hay, ¿quiénes? Mostrá cada paso con el vector A.

**2.** Un compañero dice: *«En el paso 2 hay que sumar a A la fila de R, porque eso es lo que el proceso estaba usando»*. ¿Qué está mal? ¿Qué pasaría con el invariante «Σ C + A = E» si lo hiciera así?

<<<<<< MENSAJE 10 >>>>>>

## Corrección del tema 4

**Pregunta 1: ✅ perfecta.**
- A = (1 0 1) → P2 → (2 1 1) → P1 → (3 1 2) → P3 → (3 2 2). **Sin interbloqueo.**
- Me gustó que marcaste que **A final = E**. Es una autoverificación excelente para el examen: si al final A no da E, te equivocaste en alguna suma.

**Pregunta 2: ✅ correcta.** Explicaste bien la cuenta completa:
```
 Pi recibe lo que pide:   A − Ri     y   Ci + Ri
 Pi termina y devuelve:   (A − Ri) + (Ci + Ri)  =  A + Ci   ✔
```
El Ri **se cancela**. Si sumaras Ri sin haberlo restado antes, A podría superar a E, como si aparecieran recursos de la nada, o quedarse corto. El invariante se rompe.

🧠 Si tenés que explicarlo en una frase: **«R es lo que pide, C es lo que tiene; al terminar devuelve lo que tiene más lo que le dieron, y lo prestado se cancela»**.

---

# Tema 5 de 11: Recuperación de un interbloqueo (6.4.3, págs. 447–448)

### La intuición

Ya detectaste el nudo. ¿Cómo lo desatás? El libro es honesto: **«ninguna de ellas es en especial atractiva»**. Las tres opciones van de la más delicada a la más bruta.

### Las 3 formas

```
  APROPIACIÓN           RETROCESO (rollback)        ELIMINACIÓN
  "te lo saco un rato"  "volvé al pasado"           "te mato"
       │                      │                          │
  le quito el recurso   lo reinicio desde un          mato un proceso
  a uno, se lo doy a    PUNTO DE COMPROBACIÓN         del ciclo (o uno de
  otro y se lo devuelvo ANTERIOR a cuando             afuera que tenga lo
  sin que lo note       tomó el recurso               que se necesita)
```

**1) Apropiación.** El ejemplo del libro es la impresora láser:
- el operador junta las hojas ya impresas y lo suspende;
- le da la impresora a otro;
- cuando el otro termina, devuelve las hojas a la bandeja y lo reanuda.
- Depende de la **naturaleza del recurso**. Muchas veces es **manual**, y a menudo es difícil o imposible.

**2) Retroceso (rollback).**
- Los procesos hacen **puntos de comprobación** (*checkpoints*) periódicos. Guardan en un archivo **la imagen de memoria y el estado de los recursos**, es decir, qué tiene asignado.
- ⚠️ Los checkpoints nuevos **no sobrescriben** a los viejos: se acumula la secuencia completa. Así podés volver a **antes** de que tomara el recurso.
- **Costo:** se pierde todo el trabajo hecho desde ese punto. Por ejemplo, la salida impresa se descarta y se vuelve a imprimir.

**3) Eliminación de procesos**, la más cruda.
- **Opción a:** matar uno **del ciclo** y repetir hasta que se rompa.
- **Opción b:** matar uno **fuera del ciclo** que retiene lo que el ciclo necesita.
```
  P1 tiene Impresora, quiere Trazador  ┐ interbloqueados
  P2 tiene Trazador,  quiere Impresora ┘
  P3 tiene OTRA impresora y OTRO trazador, corre feliz
  → matar a P3 libera una de cada → se rompe el interbloqueo
```
🔗 Es el caso de **varias instancias** del error del tema 2: el que está afuera del ciclo puede destrabar.

### ¿A quién conviene matar? Al que se puede re-ejecutar sin daño

| Proceso | ¿Se puede matar y re-ejecutar? |
|---|---|
| **Compilación** (lee el fuente y escribe el objeto) | ✅ sí: la segunda ejecución no depende de la primera |
| **Actualizar una BD** (suma 1 a un campo) | ❌ no: lo mataste a mitad, lo re-ejecutás y suma **2** |

🧠 La palabra técnica que no está en el libro pero sirve para recordarlo es **idempotente**: hacerlo dos veces da lo mismo que hacerlo una.

⚠️ **Según la cátedra:** el resumen lo dice igual, que se prefieren procesos que **puedan reiniciarse sin efectos secundarios**, porque los que modifican datos persistentes dan resultados incorrectos si se re-ejecutan.

🔗 **U4:** el retroceso con checkpoints es pariente de la **bitácora** de los sistemas de archivos: guardar un estado consistente para poder volver.

📖 *Tanenbaum 6.4.3, págs. 447–448 · Resumen de la cátedra U6, 6.4.3.*

---

### Preguntas rápidas

**1.** Hay un interbloqueo entre P1 (un sistema de **transferencias bancarias** que ya debitó una cuenta y todavía no acreditó la otra) y P2 (un **compilador**). Tenés que eliminar uno. ¿Cuál elegís y por qué? ¿Qué problema concreto aparece si elegís mal?

**2.** ¿Por qué el retroceso exige que los puntos de comprobación **no se sobrescriban**? Armá un ejemplo corto con un proceso que hace checkpoints en t = 10, 20 y 30, y que tomó el recurso conflictivo en t = 15.

<<<<<< MENSAJE 11 >>>>>>

Este tema se entiende mucho mejor moviendo el punto, así que armo el simulador de trayectorias.

<<<<<< MENSAJE 12 >>>>>>

## Corrección del tema 5

**Pregunta 1: ✅ correcta.** Elegiste bien: el compilador **se puede re-ejecutar sin efectos**.

Precisión de examen: si matás la transferencia **a mitad**, el problema aparece **antes** de re-ejecutarla. Quedó **debitada una cuenta y no acreditada la otra**, y la plata «desapareció». Si después la re-ejecutás, **debita dos veces**. Son los dos efectos de matar un proceso que modifica **datos persistentes**.

**Pregunta 2: ✅ correcta.** Volvés a **t = 10**, el último checkpoint **anterior** a t = 15.

Para cerrar la idea: si se sobrescribieran, solo existiría el de **t = 30**, que **ya tiene el recurso**. Volver ahí no libera nada y el retroceso no sirve.

---

# Tema 6 de 11: Evitar interbloqueos: trayectorias y estados seguros (6.5.1–6.5.2, págs. 448–452) ★★

### El cambio de enfoque

Hasta acá **dejábamos** que pasara y después lo arreglábamos. Ahora el SO **decide antes de cada asignación**: «¿si te lo doy, puedo garantizar que todos terminen?».

⚠️ Se puede, pero **solo si se conoce información de antemano**: el **máximo** que va a pedir cada proceso.

### 1) Trayectorias de recursos (fig. 6-8)

Dos procesos, una **impresora** y un **trazador**:
```
  A: I1 pide impresora · I2 pide trazador · I3 libera impresora · I4 libera trazador
  B: I5 pide trazador  · I6 pide impresora · I7 libera trazador · I8 libera impresora
```
```
   B ↑                                    u (ambos terminaron)
  I8 ┤        ░░░░░░░░░
  I7 ┤        ░░ imp ░░▓▓▓▓▓
  I6 ┤      ┌───┐░░░░░▓▓▓▓▓      ░ = los dos con impresora (imposible)
  I5 ┤      │ ✖ │▓▓ traz ▓▓      ▓ = los dos con trazador (imposible)
     ┤  t●  └───┘                ✖ = cuadro INSEGURO
     ┤   │                      
   p └───┴──┬───┬───┬───┬────── A →
           I1  I2  I3  I4
```
- Cada **punto** es un estado conjunto. Con **una CPU** solo te movés **→** (corre A) o **↑** (corre B), nunca en diagonal ni para atrás.
- El cuadro **I1–I2 × I5–I6** es el estado en que A tiene la impresora (sin el trazador) y B tiene el trazador (sin la impresora). Si entrás, llegás sí o sí a la esquina **I2 × I6**: **interbloqueo**.
- **En el punto t**, B pide el trazador. Si el SO se lo da, entra al cuadro. Lo correcto es **suspender a B** hasta que A pase I4.

⚠️ El método gráfico **no escala**: con n procesos serían n dimensiones. Sirve como **intuición**.

### 🎛 Simulador: [trayectorias.html](unidades/u06-interbloqueos/visuales/trayectorias.html) (ya te lo abrí)

Lo verifiqué con un script (22 OK). Comprobé además que los únicos estados inseguros son exactamente ese cuadro.
1. Movés el punto con «Corre A» y «Corre B».
2. Con **«Ruta del libro hasta t»** quedás en t.
3. Corré B **sin** la casilla de evasión: entrás al cuadro y en dos pasos llegás al 💀.
4. Repetilo **con** la casilla «El SO evita estados inseguros»: el SO suspende a B.

### 2) Estados seguros e inseguros (fig. 6-9 y 6-10) ★★★

> Un estado es **seguro** si existe **algún orden** en el que todos los procesos pueden terminar, **aunque todos pidieran su máximo de golpe**.

**Fig. 6-9(a)**, con 10 instancias de **un** recurso:
```
       Tiene  Máx  Necesita
  A      3     9      6
  B      2     4      2      ← libres: 10 − 7 = 3
  C      2     7      5
```
| Paso | Corre | Libres antes → después |
|---|---|---|
| 1 | **B** necesita 2 ≤ 3 ✔, termina y devuelve 4 | 3 → 1 → **5** |
| 2 | **C** necesita 5 ≤ 5 ✔, termina y devuelve 7 | 5 → 0 → **7** |
| 3 | **A** necesita 6 ≤ 7 ✔ | → **10** |

**Seguro: B, C, A.** ✔

**Fig. 6-10(b):** el mismo estado, pero **A pide 1 más y se lo dan** (A tiene 4, libres 2):
```
  B necesita 2 ≤ 2 ✔ → termina → libres 4
  A necesita 5 > 4 ✖     C necesita 5 > 4 ✖     → ¡atorados!  INSEGURO
```
En retrospectiva, **la petición de A no debió otorgarse**.

### ⚠️ La frase que más se toma: inseguro ≠ interbloqueo

Desde (b) el sistema **puede seguir corriendo** un rato, e incluso B puede terminar. También puede pasar que A **libere** algo antes de pedir más, y ahí todos zafan.

La diferencia es otra:
- desde un estado **seguro**, el SO **garantiza** que todos terminan;
- desde un estado **inseguro**, **no puede garantizarlo**.

🧠 **Analogía:** inseguro es estar en la banquina con el auto patinando. Todavía no chocaste, pero ya no podés asegurar que no vas a chocar.

📖 *Tanenbaum 6.5.1–6.5.2, págs. 448–452 · Resumen de la cátedra U6, 6.5.*

---

### Preguntas rápidas

**1.** Hay **12 instancias** de un recurso:
```
       Tiene  Máx
  A      5    10
  B      2     4
  C      2     9
```
(a) ¿El estado es seguro? Si lo es, dá la secuencia con los libres en cada paso.
(b) Ahora **C pide 1 más**. Si se lo dan, ¿el estado sigue siendo seguro? ¿El SO debería otorgarlo?

**2.** Verdadero o falso, justificando: *«Si el sistema está en un estado inseguro, tarde o temprano se va a producir un interbloqueo»*.

<<<<<< MENSAJE 13 >>>>>>

Antes del tema 7 miro el examen del «banquero con Round Robin» para preguntarte bien cómo lo resuelve la cátedra.

<<<<<< MENSAJE 14 >>>>>>

Ahora armo el simulador del banquero con el formato de la cátedra, que es el ejercicio que más se toma.

<<<<<< MENSAJE 15 >>>>>>

## Corrección del tema 6

**1(a): ✅ correcta.** Seguro, con la secuencia **B → A → C** y libres 3 → 5 → 10 → 12.

Para el examen, mostrá también el **paso intermedio** de cada préstamo: «a B le presto 2 → quedan 1 → B termina y devuelve 4 → quedan 5». Ahí está el puntaje del procedimiento.

**1(b): 🟡 la conclusión es correcta, pero hay dos cuentas mal y falta una respuesta.**
```
 C pide 1 → A 5/10, B 2/4, C 3/9 → libres 2
 B necesita 2 ≤ 2 ✔ → quedan 0 → B termina y devuelve 4 → libres 4   (vos pusiste 2)
 A necesita 5 > 4 ✖      C necesita 9 − 3 = 6 > 4 ✖                (vos pusiste 5)
 → INSEGURO
```
- ⚠️ C ya tiene **3** después del pedido, así que necesita **6**, no 5. Recalculá **Necesita = Máx − Tiene** con el estado **nuevo**.
- Faltó responder: **¿el SO lo otorga? No.** El banquero **posterga** a C (queda esperando) y el estado vuelve a ser el seguro de antes.

**2: ✅ correcta.** Es falso: inseguro **no garantiza** que todos terminen, pero tampoco garantiza el interbloqueo. Un proceso puede liberar antes de pedir su máximo.

---

# Tema 7 de 11: El algoritmo del banquero, un recurso (6.5.3, págs. 452–453) ★★★

### La intuición (Dijkstra, 1965)

Un **banquero de pueblo** les da **líneas de crédito** a sus clientes. Sabe que no todos van a pedir el máximo a la vez, así que reserva **menos plata** que la suma de los créditos.

Cada vez que un cliente pide plata, el banquero se pregunta: **«si se la doy, ¿sigo pudiendo garantizar que todos terminen?»**
- Sí → **la otorga**.
- No → **la posterga**: el cliente espera, no se lo echa.

```
  cliente = proceso · plata = unidades del recurso · línea de crédito = máximo
```

### El algoritmo

```
 Ante cada petición:
 1. SIMULAR que se otorga.
 2. Verificar si el estado resultante es SEGURO (lo del tema 6).
 3. Seguro → otorgar.   Inseguro → POSTERGAR (el proceso espera).
```

### Ejemplo del libro: fig. 6-11

Hay 10 unidades. Los máximos suman 22: el banquero reserva menos que la suma.
```
     (a)                (b)                 (c)  B pide 1 más
   Tiene Máx          Tiene Máx           Tiene Máx
 A   0    6         A   1    6          A   1    6
 B   0    5         B   1    5          B   2    5
 C   0    4         C   2    4          C   2    4
 D   0    7         D   4    7          D   4    7
 Libres 10          Libres 2            Libres 1
   SEGURO             SEGURO              INSEGURO
                   (C necesita 2 ✔)     (nadie necesita ≤ 1)
```
En (b), si B pide una más, el banquero **no se la da**: B espera.

### ★ Formato de la cátedra: así se toma en el examen

| Cátedra | Libro |
|---|---|
| **créditos** | máximo |
| **asignados** | tiene |
| **reserva** | unidades totales del recurso |
| **diagrama de estado** | la tabla Tiene / Máx / Necesita + libres |
| «se reserva el **50 % de los créditos**» | total = (Σ créditos) / 2 |

**Ejercicio del parcial, resuelto como para entregarlo:**

> Créditos A = 4, B = 6, C = 4. Asignados A = 2, B = 1, C = 3. Reserva = 8.

```
 Diagrama de estado            Libres = 8 − (2+1+3) = 2
       Tiene  Máx  Necesita
   A     2     4      2
   B     1     6      5
   C     3     4      1
```
| Paso | Proceso | ¿Necesita ≤ Libres? | Libres |
|---|---|---|---|
| 1 | **C** | 1 ≤ 2 ✔ → presto 1 (quedan 1), C termina y devuelve 4 | **5** |
| 2 | **A** | 2 ≤ 5 ✔ → presto 2 (quedan 3), A termina y devuelve 4 | **7** |
| 3 | **B** | 5 ≤ 7 ✔ → presto 5 (quedan 2), B termina y devuelve 6 | **8** ✔ = reserva |

**Conclusión: estado SEGURO, secuencia C → A → B.**

**«¿Y si A y B reclaman 1 unidad más cada uno?»**
```
       Tiene  Máx  Necesita
   A     3     4      1
   B     2     6      4        Libres = 8 − 8 = 0
   C     3     4      1        → nadie puede → INSEGURO
```
🧠 **El detalle fino:** el banquero atiende **de a una** petición.
- Si **A** pide primero, queda libres 1 y C puede terminar → seguro → **se otorga**.
- Después **B** pide → libres 0 → inseguro → **B se posterga**.
- Otorgar **las dos** lleva a inseguro, y eso es lo que el enunciado quiere que digas.

⚠️ **Errores típicos:**
- olvidar **recalcular Necesita** después de la petición (lo que te pasó recién);
- terminar sin la **secuencia** ni los **libres de cada paso**;
- decir «interbloqueo» cuando es «**inseguro**».

### 🎛 Simulador: [banquero_un_recurso.html](unidades/u06-interbloqueos/visuales/banquero_un_recurso.html) (ya te lo abrí)

Lo verifiqué con un script (29 OK), contra el libro y los **tres ejercicios de la cátedra** (parcial, final y recuperatorio).
- Arma el **diagrama de estado**, verifica paso a paso y tiene botones **«X pide 1»** que te dicen si el banquero **otorga o posterga** y por qué.
- Tiene un botón **«Reserva = 50 % de los créditos»**.
- Cargá tus propios datos para practicar.

### ⚠️ Límites del banquero (pág. 453)

Casi nadie lo usa en la práctica, porque:
- los procesos **rara vez conocen su máximo** de antemano;
- **la cantidad de procesos cambia** todo el tiempo;
- **los recursos pueden desaparecer** (por ejemplo, una cinta que se rompe).

📖 *Tanenbaum 6.5.3, págs. 452–453 · Resumen de la cátedra U6, 6.5.*

---

### Preguntas rápidas

**1. Ejercicio del final:** créditos A = 4, B = 6, C = 4, asignados 2, 1, 3, y **«se reserva el 50 % de los créditos»**.
- (a) ¿Cuánto vale la reserva?
- (b) Armá el diagrama de estado y decí si es seguro, con la secuencia y los libres.
- (c) Si **A** pide 1 unidad, ¿el banquero la otorga? ¿Y si la pide **B**?

Resolvelo a mano primero y después comprobalo en el simulador.

**2. Una consulta, no es pregunta de examen.** En una foto de examen hay un banquero con **Round Robin**:

> Créditos A = 7, B = 3, C = 3, D = 1; reserva 50 %. Secuencia de ejecución **A B C | D A B C | D A | B D A D A**. «La selección sobre la secuencia del Round Robin para la aplicación del banquero es **3-4-2**».

Mi lectura es esta:
- cada letra es **un pedido de 1 unidad** de ese proceso;
- los cortes «3-4-2» son los **momentos en que se arma una matriz** (después de 3 pedidos, de 4 más y de 2 más).

Esa convención **no está en el libro ni en el resumen**. ¿La profe la explicó así? ¿Tenés la resolución en tus apuntes o en algún parcial resuelto? Si me la confirmás, la resolvemos juntos y la agrego al simulador.

<<<<<< MENSAJE 16 >>>>>>

## Corrección de la pregunta 1

**(a): ❌ La reserva es 7, no 8.**
```
 "50 % de los créditos" = (4 + 6 + 4) / 2 = 14 / 2 = 7
```
⚠️ Ese 8 era la reserva del **parcial**, que es otro ejercicio con los mismos créditos. El error arrastra todo lo demás, porque con 7 el resultado **cambia por completo**.

**(b): con reserva 7, libres = 7 − 6 = 1.**
- 🟡 Tu secuencia A → C → B funcionaba con 8, pero **con 1 libre A no puede arrancar**, porque necesita 2.

| Paso | Proceso | Necesita ≤ Libres | Libres |
|---|---|---|---|
| 1 | **C** | 1 ≤ 1 ✔, termina y devuelve 4 | 0 + 4 = **4** |
| 2 | **A** | 2 ≤ 4 ✔, termina y devuelve 4 | 2 + 4 = **6** |
| 3 | **B** | 5 ≤ 6 ✔, termina y devuelve 6 | 1 + 6 = **7** ✔ |

Seguro: **C → A → B**.

**(c): ❌ Con reserva 7, el banquero no otorga ninguna de las dos.**
- Si A pide 1: queda A = 3, libres **0**, y las necesidades son 1, 5 y 1 → nadie puede → **inseguro → se posterga A**.
- Si B pide 1: lo mismo, libres 0 → **se posterga B**.

🧠 **La idea del ejercicio:** con la reserva **justa** (libre 1), cualquier préstamo deja al banquero sin margen. Es la diferencia entre el parcial (8: otorga A y posterga B) y el final (7: posterga los dos).

⚠️ Anotado para tu mapa: **«50 % de los créditos» = Σ créditos / 2**. Leé bien qué reserva usa cada enunciado.

---

## El banquero con Round Robin: lo resolvemos juntos

**Antes de arrancar, una advertencia honesta:** la convención «3-4-2» **no está en el libro ni en el resumen de la cátedra**, así que no puedo decirte cómo la corrige la profe. Lo que sí podemos hacer es lo que harías en el examen ante un enunciado ambiguo: **escribir los supuestos** y resolver de forma coherente con ellos. 👉 **Igual preguntale a la profe o a un compañero** cómo lo resuelven.

### El enunciado, traducido

```
 Créditos:  A = 7   B = 3   C = 3   D = 1      Σ = 14
 Reserva:   50 % → 7
 Secuencia: A B C | D A B C | D A | B D A D A
             ─────   ───────   ───   ─────────
            Matriz 1  Matriz 2  Mat 3  Matriz 4 ("implícita")
              (3)       (4)      (2)    (el resto)
```
Los cortes «|» coinciden exactamente con **3-4-2**: es **dónde se arma cada matriz** (diagrama de estado).

### Los supuestos

1. **Cada letra es un turno** del RR. En su turno, el proceso **pide 1 unidad**.
2. Si en su turno el proceso **ya completó su crédito**, en ese turno **termina y devuelve todo** («devoluciones según la secuencia»). Si aparece de nuevo después, vuelve a pedir desde cero.
3. Antes de cada préstamo, el **banquero** verifica seguridad. Si el estado quedaría inseguro (o no hay libres), la **solicitud no se cumple** y el proceso queda **bloqueado**.
4. Según la nota del enunciado, **primero se atiende la demanda de la secuencia** y después, si hay lugar, a los bloqueados.

🧠 **El supuesto 2 explica por qué D aparece 4 veces con crédito 1:** pide, devuelve, pide, devuelve.

### Matriz 1: turnos A B C (la hago yo)

| Turno | Pedido | ¿Seguro si se otorga? | Resultado |
|---|---|---|---|
| A | A pide 1 | libres 6: D(1) → B(3) → C(3) → A(6) ✔ | **otorgado** |
| B | B pide 1 | libres 5: D → B(2) → C(3) → A(6) ✔ | **otorgado** |
| C | C pide 1 | libres 4: D → B(2) → C(2) → A(6) ✔ | **otorgado** |

```
 Diagrama de estado — Matriz 1
        Tiene  Créd  Necesita
   A      1     7       6
   B      1     3       2
   C      1     3       2         Libres = 7 − 3 = 4
   D      0     1       1
 Verificación: D(1≤4) → 4 · B(2≤4) → 5 · C(2≤5) → 6 · A(6≤6) → 7 ✔
 Conclusión: SEGURO (D → B → C → A). Sin solicitudes rechazadas ni devoluciones.
```
Lo verifiqué con el motor del simulador.

---

### Ahora vos: Matriz 2 (turnos **D A B C**) y Matriz 3 (turnos **D A**)

Partí del estado de la Matriz 1 y, turno por turno:
1. ¿Qué pide o devuelve cada uno?
2. ¿El banquero lo otorga? Justificá con la verificación (libres y orden).
3. Al final de cada matriz, el **diagrama de estado**, si es **seguro o inseguro**, las **devoluciones** y las **solicitudes no cumplidas**.

💡 **Pista para la Matriz 3:** en el turno de D, fijate si D **ya completó su crédito** (supuesto 2). Y en el turno de A, mirá bien cuántos libres quedan. Ahí aparece lo interesante del ejercicio.

Podés ir comprobando cada pedido en el [simulador del banquero](unidades/u06-interbloqueos/visuales/banquero_un_recurso.html):
- cargá 4 procesos, créditos 7, 3, 3, 1 y reserva 7;
- usá los botones «X pide 1».

Las devoluciones todavía no las hace solo. Si los supuestos te cierran, después le agrego un modo «secuencia Round Robin» que arme las 4 matrices automáticamente.

<<<<<< MENSAJE 17 >>>>>>

Pasamos al tema 8. Primero le sumo a la calculadora de matrices los ejemplos del banquero, porque es el mismo algoritmo.

<<<<<< MENSAJE 18 >>>>>>

Un detalle: en los ejemplos del banquero, la calculadora decía «INTERBLOQUEO» cuando lo correcto es «INSEGURO», justo la confusión que queremos evitar. Lo corrijo.

<<<<<< MENSAJE 19 >>>>>>

Dale, seguimos. Te dejo los supuestos del Round Robin anotados para preguntarle a la profe. Si después aparece la resolución oficial, la cargamos.

---

# Tema 8 de 11: El banquero con varios recursos (6.5.4, págs. 453–454) ★★

### La intuición

Es **el algoritmo de detección del tema 4**, pero usado **antes** de prestar y con «lo que le **falta** para su máximo» en lugar de «lo que pide ahora».

```
  DETECCIÓN (tema 4)                 BANQUERO (tema 8)
  ¿ya estamos trabados?              ¿si presto esto, puedo garantizar que todos terminan?
  R = petición actual                R = Máx − C  (lo que todavía puede pedir)
  no marcados = INTERBLOQUEADOS      no marcados → estado INSEGURO → NO PRESTAR
```

### Las estructuras (fig. 6-12)

```
  E = existentes      P = poseídos (Σ columnas de C)      A = disponibles = E − P
  C = asignados (matriz de la izquierda)
  R = recursos que todavía NECESITA cada proceso (matriz de la derecha)
```

### El algoritmo (3 pasos, igual que en la detección)

```
 1. Buscar una fila de R ≤ A. Si no hay ninguna → el estado es INSEGURO
    (algún proceso podría no terminar nunca).
 2. Suponer que ese proceso pide todo, termina y devuelve: A = A + su fila de C.
    Marcarlo.
 3. Repetir hasta que todos estén marcados (SEGURO) o nadie pueda avanzar (INSEGURO).
```

### Ejemplo del libro: fig. 6-12 ★

Recursos: Cintas, Plotters, Impresoras y CD-ROM.
```
 E = (6 3 4 2)    P = (5 3 2 2)    A = (1 0 2 0)

         C (asignados)        R (necesita)
   A      3 0 1 1               1 1 0 0
   B      0 1 0 0               0 1 1 2
   C      1 1 1 0               3 1 0 0
   D      1 1 0 1               0 0 1 0
   E      0 0 0 0               2 1 1 0
```
| Paso | A disponible | ¿Quién? | A después |
|---|---|---|---|
| 1 | (1 0 2 0) | **D**: (0 0 1 0) ≤ ✔ | + (1 1 0 1) = **(2 1 2 1)** |
| 2 | (2 1 2 1) | **A**: (1 1 0 0) ≤ ✔ | + (3 0 1 1) = **(5 1 3 2)** |
| 3 | (5 1 3 2) | **B**: (0 1 1 2) ≤ ✔ | + (0 1 0 0) = **(5 2 3 2)** |
| 4 | (5 2 3 2) | **C**: (3 1 0 0) ≤ ✔ | + (1 1 1 0) = **(6 3 4 2)** |
| 5 | (6 3 4 2) | **E**: (2 1 1 0) ≤ ✔ | **(6 3 4 2)** = E ✔ |

**Seguro.** Fijate que al final A = E, la misma autoverificación del tema 4.

**Ahora llegan dos peticiones:**

**1) B pide una impresora.**
```
 C_B = (0 1 1 0)   R_B = (0 1 0 2)   A = (1 0 1 0)
 D: (0 0 1 0) ≤ (1 0 1 0) ✔ → A = (2 1 1 1) → A ✔ → … → SEGURO → se OTORGA ✔
```
**2) Después, E pide la última impresora.**
```
 A = (1 0 0 0)
 A: necesita un plotter ✖ · B: plotter ✖ · C: plotter ✖ · D: impresora ✖ · E: plotter ✖
 → nadie puede → INSEGURO → se POSTERGA a E ✖
```
⚠️ El banquero **no le da** la impresora a E y E **espera**. No es un interbloqueo: es una petición postergada.

### 🎛 Simulador: [deteccion_matrices.html](unidades/u06-interbloqueos/visuales/deteccion_matrices.html) (ya te lo abrí)

Le agregué al de matrices:
- dos botones nuevos: **«Banquero fig. 6-12»** y **«Fig. 6-12 tras B y E pedir impresora»**;
- un **modo banquero**, que dice «seguro / inseguro» en lugar de «interbloqueo».

Verificado: 24 OK. Podés editar C y R para probar otras peticiones.

### ⚠️ Por qué casi no se usa (pág. 454)

El libro dice que es **«maravilloso en teoría» pero «inútil en la práctica»**:
1. los procesos rara vez saben su **máximo** de antemano;
2. **la cantidad de procesos cambia** todo el tiempo;
3. **los recursos pueden desaparecer**: un disco que falla.

Por eso los sistemas reales usan el **avestruz** o la **prevención**.

📖 *Tanenbaum 6.5.4, págs. 453–454 · Resumen de la cátedra U6, 6.5.*

---

### Preguntas rápidas

**1.** Sobre el estado **original** de la fig. 6-12, **A pide la última cinta** que queda libre.
- ¿Cuánto queda A después del préstamo?
- ¿Cómo quedan la fila de C y la fila de R del proceso A?
- ¿El estado resultante es seguro? Mostrá la secuencia con el vector A en cada paso.

Pista: es el problema 19 del libro, y podés comprobarlo editando las matrices en el simulador.

**2.** Verdadero o falso, justificando: *«Detección y banquero son el mismo algoritmo, así que si la detección dice "no hay interbloqueo", el banquero diría "estado seguro" con las mismas matrices»*. ¿Qué tiene de engañosa la frase?

<<<<<< MENSAJE 20 >>>>>>

Para la prevención armo un panel comparativo de las 4 condiciones, con una práctica de «¿qué condición ataca?».

<<<<<< MENSAJE 21 >>>>>>

## Corrección del tema 8

**1(a) y 1(b): ✅ correctas.** A = (0 0 2 0), la fila de C de A = (4 0 1 1) y su fila de R = (0 1 0 0).

**1(c): ❌ Es SEGURO.** Calculaste bien el primer paso, pero te frenaste antes de tiempo:
```
 A = (0 0 2 0)
 D: (0 0 1 0) ≤ ✔ → A = (0 0 2 0) + (1 1 0 1) = (1 1 2 1)   ← hasta acá llegaste ✔
 A: (0 1 0 0) ≤ (1 1 2 1) ✔ → + (4 0 1 1) = (5 1 3 2)      ← ¡A sí puede!
 B: (0 1 1 2) ≤ ✔ → (5 2 3 2)
 C: (3 1 0 0) ≤ ✔ → (6 3 4 2)
 E: (2 1 1 0) ≤ ✔ → (6 3 4 2) = E ✔
```
⚠️ **Cuando creas que nadie puede, revisá fila por fila**, componente por componente. Justo el proceso que acaba de pedir quedó con un R chico: solo le falta 1 plotter, y después de D hay 1.

**2: ❌ Es falso, pero la razón no es esa.** La **detección sí dice** si hay interbloqueo: ese es su trabajo. Lo engañoso de la frase es otra cosa:
- **Detección** usa R = **lo que piden ahora**.
- **Banquero** usa R = **Máx − C**, el **peor caso**: lo que todavía **podrían** llegar a pedir.

Las matrices **no son las mismas**. Un estado puede no tener interbloqueo hoy (detección OK) y aun así ser **inseguro**, si mañana todos piden su máximo.

🧠 Misma mecánica, **distinta pregunta**: «¿estamos trabados?» contra «¿puedo garantizar que nunca nos trabemos?».

---

# Tema 9 de 11: Prevención (6.6, págs. 454–457) ★★

### La intuición

El banquero es casi impráctico, porque necesita los máximos de antemano. La alternativa: **diseñar el sistema para que una de las 4 condiciones nunca se cumpla**. Así el interbloqueo es **estructuralmente imposible**.

🧠 Volvé a **«Ex-Con-No-Cir»**: un ataque por cada condición.

| # | Condición | Se ataca con… | + | − |
|---|---|---|---|---|
| 1 | **Exclusión mutua** | **spooling**: solo el demonio usa la impresora | nadie compite por la impresora real | no todo es spooleable (tabla de procesos); el problema **se traslada** al disco de spool |
| 2 | **Contención y espera** | **pedir todo al principio** (o soltar todo antes de pedir algo nuevo) | nadie espera reteniendo | no saben qué van a necesitar; **desperdicio** de recursos |
| 3 | **No apropiativa** | **quitar recursos** a la fuerza (o virtualizarlos) | sirve con recursos apropiativos | imposible con **registros de BD** o **tablas del SO** |
| 4 | **Espera circular** ★ | **numerar los recursos**, pedir en orden **creciente** | **el grafo nunca tiene ciclos** | difícil encontrar un orden que le sirva a todos |

### La numeración en detalle (fig. 6-13), lo más preguntado

```
  1 imagesetter   2 escáner   3 trazador   4 unidad de cinta   5 CD-ROM

  Regla: si tenés el recurso j, solo podés pedir k > j.

  ¿Por qué no hay ciclo?   A tiene i y pide j;  B tiene j y pide i.
     A pidió j  ⇒  i < j
     B pidió i  ⇒  j < i       ⇒  CONTRADICCIÓN → no puede pasar
  Con muchos procesos: el que tiene el recurso de número MÁS ALTO
  nunca espera a nadie "más bajo" → termina → libera → avanza la cadena.
```
🔗 **Es lo que hiciste en el tema 1** con el ciclo de 3: que C pida R1 antes que R3 es exactamente esta regla.

⚠️ **Variante descartada:** «solo un recurso por vez». No sirve, porque no podrías copiar de una cinta a la impresora.

⚠️ **Según la cátedra:** el ataque a la espera circular es **«el más usado conceptualmente»**, pero definir un orden válido para todos los recursos **suele ser impracticable**.

### Prevenir contra evitar: no las confundas

```
  PREVENIR (tema 9)                       EVITAR (temas 6–8)
  negar una condición SIEMPRE,            decidir CASO POR CASO
  por diseño                              si prestar o no
  no necesita saber máximos               necesita los máximos (banquero)
```

### 🎛 Panel: [prevencion.html](unidades/u06-interbloqueos/visuales/prevencion.html) (ya te lo abrí)

Tiene los 4 paneles lado a lado con mecanismo, + y −, la tabla resumen (fig. 6-14) y una **práctica de 7 escenarios** de «¿qué condición ataca?». Verificado: 11 OK.

📖 *Tanenbaum 6.6, págs. 454–457 · Resumen de la cátedra U6, 6.6.*

---

### Preguntas rápidas

**1.** Un programa transfiere plata con `down(cuenta_origen); down(cuenta_destino);`. Si Ana le transfiere a Beto y **al mismo tiempo** Beto le transfiere a Ana, se pueden trabar.
- ¿Qué condición de Coffman conviene atacar?
- ¿Cómo cambiarías el código usando el **número de cuenta**?

**2.** Un compañero dice: *«El spooling ataca la no apropiación, porque el SO le saca la impresora al proceso»*. ¿Qué está mal? ¿En qué caso el spooling **igual** puede terminar en interbloqueo?

<<<<<< MENSAJE 22 >>>>>>

## Corrección del tema 9

**1: ✅ Correcta.** Atacar la espera circular con un orden global es justo lo que corresponde, y el código está bien. Dos detalles de examen:
- ⚠️ **El caso borde:** si `origen == destino` (alguien se transfiere a sí mismo), tu `else` hace `down` dos veces sobre el **mismo** semáforo y el proceso **se traba solo**. Hay que tratarlo aparte: un solo `down`, o no transferir.
- 🧠 El orden en que hacés los `up` **no importa**. Lo único que rompe el ciclo es el orden de los `down`.

**2: ✅ Correcta.** Te sumo el detalle exacto del libro. El demonio **no empieza a imprimir hasta que el archivo está completo**. Si A y B llenan el disco de spool **a medias**, ninguno puede terminar de escribir y el demonio no imprime ninguno de los dos. Hay interbloqueo **sobre el disco**: el problema se trasladó, no desapareció.

---

# Tema 10 de 11: Otras cuestiones (6.7, págs. 457–461) ★

⚠️ **Este tema no está en el resumen de la cátedra**, que llega hasta 6.6. Lo que sigue sale **solo del Tanenbaum**. Igual conviene saberlo, sobre todo la diferencia entre **interbloqueo, bloqueo activo e inanición**: es el problema 29 del libro, un clásico de pregunta teórica.

### 10.1 Bloqueo de dos fases (bases de datos)
```
  FASE 1: bloquear TODOS los registros, de a uno     (no se hace trabajo real)
          └─ si uno ya está bloqueado → LIBERAR TODO y empezar de nuevo la fase 1
  FASE 2: hacer las actualizaciones y liberar los bloqueos
```
- 🔗 Es pariente de **«pedir todo al principio»** (tema 9, contención y espera).
- ⚠️ Si la versión **no libera ni reinicia** al encontrar un registro bloqueado, **puede haber interbloqueo**.
- − Solo sirve si el programa puede **cortarse y reiniciarse** sin daño. No sirve si ya mandó mensajes por la red, actualizó archivos o es un sistema de tiempo real.

### 10.2 Interbloqueo de comunicaciones
```
  A ──petición──X (se pierde)       B
  A: bloqueado esperando respuesta  B: bloqueado esperando petición
```
- **No hay recursos a la vista**, pero cumple la definición: cada uno espera un evento que solo el otro puede provocar.
- ❌ No se arregla con ordenamiento de recursos, porque no hay recursos.
- ✅ Se rompe con **temporizadores** (*timeouts*): si vence el tiempo, se reenvía el mensaje.
- ⚠️ El costo: si la respuesta solo venía **demorada**, el receptor puede recibir el mensaje **dos veces**. Por ejemplo, un pago duplicado. 🔗 Es la **idempotencia** del tema 5.

### 10.3 Bloqueo activo (*livelock*)
```c
  proceso_A: entrar_region(&r1); entrar_region(&r2); ...
  proceso_B: entrar_region(&r2); entrar_region(&r1); ...
  // entrar_region SONDEA: si falla, reintenta (ocupado en espera)
```
A tiene r1 y B tiene r2. Los dos **siguen ejecutando** y gastan su quantum reintentando, pero **ninguno progresa**.
- 🧠 **No es interbloqueo**, porque nadie está **bloqueado**. Es *funcionalmente equivalente*.
- 🔗 Usa la **espera ocupada** de U2.
- **Ejemplo sorpresa del libro:** la tabla de procesos tiene 100 entradas y corren 10 programas que necesitan 12 hijos cada uno. Cuando cada uno creó 9, hay 10 + 90 = 100 y la tabla está llena. Los 10 quedan para siempre en el ciclo «`fork` falla → espero → reintento».
- UNIX y Windows **lo ignoran** (**avestruz**, 🔗 tema 3): prefieren un bloqueo activo ocasional antes que restringir a todos.

### 10.4 Inanición (*starvation*)
- La impresora se le da siempre al **archivo más corto**. Si llegan trabajos cortos sin parar, el archivo enorme **nunca** la obtiene.
- **No hay interbloqueo**: los demás sí avanzan, el problema es la **política**.
- ✅ Se evita con **FCFS**: el que espera hace más tiempo pasa primero, y con el tiempo todo proceso llega a ser el más antiguo.
- 🔗 Es lo mismo que **SJF/SRTF** en planificación de CPU (U2).

### 🧠 El cuadro que te van a pedir

| | ¿Los procesos están bloqueados? | ¿Alguien progresa? | ¿Por qué pasa? | Solución típica |
|---|---|---|---|---|
| **Interbloqueo** | **Sí**, todos los del conjunto | No (nadie del conjunto) | espera circular de recursos o eventos | prevenir, evitar, detectar, avestruz |
| **Bloqueo activo** | **No**, ejecutan (sondeo) | No | reintentos que chocan entre sí | esperas aleatorias, orden de adquisición |
| **Inanición** | Puede estar listo o esperando | **Sí, los demás** | política de asignación injusta | FCFS / envejecimiento |

📖 *Tanenbaum 6.7.1–6.7.4, págs. 457–461; fig. 6-16. No figura en el resumen de la cátedra.*

---

### Preguntas rápidas

**1.** Clasificá cada caso como **interbloqueo, bloqueo activo o inanición**, y justificá en una línea:
- (a) Dos personas se cruzan en un pasillo angosto. Las dos se corren a la izquierda, después las dos a la derecha, y así sin parar.
- (b) Con prioridades estáticas, un proceso de prioridad baja no llega a ejecutar nunca porque siempre hay procesos de prioridad alta listos.
- (c) Un cliente manda un pedido, el servidor nunca lo recibe y los dos quedan esperando sin timeout.

**2.** V o F, justificado: *«En el bloqueo activo, el planificador ve a los procesos en estado BLOQUEADO, igual que en el interbloqueo.»*

<<<<<< MENSAJE 23 >>>>>>

## Corrección del tema 10

**1(a) ✅ Bloqueo activo.** Te faltó la línea de justificación, que en el examen vale puntos: *los dos siguen moviéndose, o sea que ninguno está bloqueado, pero ninguno progresa porque los reintentos chocan entre sí*. La solución típica es esperar un tiempo **aleatorio** antes de reintentar.

**1(b) ✅ Inanición.** *Los procesos de prioridad alta sí avanzan. El de prioridad baja no está trabado: la política lo posterga indefinidamente.* Se arregla con **envejecimiento**: subirle la prioridad a medida que espera (🔗 U2).

**1(c) ✅ Interbloqueo**, y más exactamente un **interbloqueo de comunicación**: no hay recursos retenidos, cada uno espera un evento que solo el otro puede provocar. Se rompe con un **timeout**.

**2: 🟡 La F está bien, pero la razón no.** Estás mezclando dos cosas:
- En el **bloqueo activo**, los procesos **nunca** están BLOQUEADOS. Están **LISTO / EJECUCIÓN**, gastando quantum en el sondeo. Por eso la frase es falsa.
- En el **interbloqueo** sí están BLOQUEADOS. Pero el planificador tampoco «ve» el interbloqueo: solo ve estados BLOQUEADO en los BCP, y para saber que hay un ciclo hace falta correr la **detección** (tema 4).

🧠 *Bloqueo activo: CPU ocupada sin progreso. Interbloqueo: CPU libre sin progreso.*

---

# Tema 11 de 11: Casos de estudio (semáforos y Windows) ★

⚠️ **Antes de empezar.** El programa pide «semáforos en Linux», pero **el material no trae nada específico de Linux**. El libro trata los semáforos en general (2.3.5), y eso es lo que te doy. Lo de Windows sí está: cap. 11.3.1 y 11.4.1. El resumen de la cátedra no cubre ninguno de los dos.

### 11.1 Semáforos (2.3.5, págs. 128–130): el repaso con ojos de interbloqueo
```
  down(s):  si s > 0 → s--  y sigue
            si s = 0 → DUERME (sin completar el down)      ┐ todo junto,
  up(s):    s++ ; si había dormidos → despierta a UNO      ┘ ATÓMICO
```
- **Cómo se logra la atomicidad:** son llamadas al sistema que **deshabilitan interrupciones** un instante. Con varias CPU, cada semáforo se protege con un candado **TSL/XCHG**.
- ⚠️ Esa espera ocupada **dura microsegundos**. No es lo mismo que un productor esperando a un consumidor.
- 🔗 **U6:** en productor-consumidor (fig. 2-28), si invertís `down(&vacias)` y `down(&mutex)`, el productor se duerme **con el mutex tomado** y el consumidor nunca puede entrar. Es interbloqueo: es el orden de los `down` del tema 1.
- 🔗 **U5:** cada dispositivo tiene un semáforo en 0. El driver hace `down` y se bloquea, y el **manejador de interrupciones** hace `up`.

### 11.2 Windows: niveles de prioridad de interrupción (11.3.1, págs. 837–839)

La CPU solo atiende interrupciones de **nivel mayor** al que está ejecutando:
```
  nivel ≥ 3 │ ISR de dispositivos   ← lo mínimo: leer el dato, rearmar el dispositivo
  nivel 2   │ DISPATCH: DPCs        ← el resto del trabajo, "diferido"
  nivel 0   │ hilos (usuario y kernel normal)
```

**DPC (*Deferred Procedure Call*, llamada a procedimiento diferido):**
1. Llega la interrupción del teclado y la ISR **solo lee el código de la tecla** y rehabilita la interrupción.
2. La ISR **encola una DPC** en la lista de **esa CPU**.
3. Cuando terminan todas las ISR y el nivel baja de 2, se ejecutan las DPC.
4. ⚠️ Mientras corren DPC, **ningún hilo ejecuta**. Una DPC larga hace que el sistema parezca lento o que se corte el audio. El trabajo largo se manda a **hilos trabajadores** (prioridades 12, 13 o 15).

**APC (*Asynchronous Procedure Call*, llamada a procedimiento asíncrona):**
- Igual que la DPC, difiere trabajo. La diferencia: la DPC corre en el contexto de **una CPU** (de cualquier hilo que estuviera corriendo), y la APC corre en el contexto de **un hilo determinado**.
- **¿Para qué?** Para llegar al **espacio de usuario del hilo que pidió la E/S**. La DPC avisa «terminó la E/S», el sistema de E/S **encola una APC** a ese hilo y ahí se copian los datos a su búfer.
- La **APC de usuario** solo se entrega si el hilo está bloqueado en el kernel **y** marcado como dispuesto a aceptarlas. 🔗 Se parece a una **señal** de UNIX.
- 🔗 **U6, lo importante para esta unidad:** las APC sirven para **terminar hilos de forma segura**. Un hilo que entra en una región crítica **difiere sus APC antes de tomar candados u otros recursos**, así no lo matan **mientras retiene un recurso**. Ese recurso quedaría tomado para siempre y los demás se trabarían esperándolo.

### 11.3 Windows: objetos despachador y sincronización Win32 (págs. 839–840, 869–870)

Todo objeto «esperable» lleva un **`dispatcher_header`**, con dos campos:
- la bandera **señalado / no señalado**;
- la **cola de hilos en espera**.

Lo llevan los semáforos, mutexes, eventos, temporizadores y también los archivos, procesos, hilos y puertos.

| Mecanismo | Crear / usar | Notas |
|---|---|---|
| **Semáforo** | `CreateSemaphore` · down = `WaitForSingleObject` · up = `ReleaseSemaphore` | objeto de kernel, se comparte entre procesos (por manejador o por nombre) |
| **Mutex** | `WaitForSingleObject` / `ReleaseMutex` | semáforo sin contador |
| **Sección crítica** | `EnterCriticalSection` / `LeaveCriticalSection` | **no** es objeto de kernel: arranca en espacio de usuario, **más rápida**, solo dentro de un proceso |
| **Evento** | `SetEvent`, `ResetEvent`, `PulseEvent` | *notificación* libera a **todos**; *sincronización* libera a **uno** |

- 🔗 **U6 (tema 10):** `WaitForSingleObject` acepta un **tiempo límite**. Es el timeout que rompe esperas eternas. El libro avisa que reintroduce condiciones de carrera.
- 🔗 **U2:** `SetEvent` sin nadie esperando **se recuerda**: el evento queda señalado. `PulseEvent` sin nadie esperando **se pierde**.
- Todos estos mecanismos bloquean **hilos, no procesos**: los otros hilos del proceso siguen.

📖 *Tanenbaum 2.3.5, págs. 128–130 · 11.3.1, págs. 837–840 · 11.4.1, págs. 869–870.*

---

### Preguntas rápidas

**1.** Después de una lectura de disco, ¿por qué Windows no copia los datos al búfer del usuario directamente desde la **DPC**? ¿Qué mecanismo usa y por qué ese sí puede?

**2.** `PulseEvent` y `SetEvent`: ¿cuál de los dos reproduce el problema de la **señal de despertar perdida** de U2 (productor-consumidor con `sleep`/`wakeup`)? Explicá el escenario en dos líneas.

Después de estas te hago el **cierre de la unidad** y armamos el repaso.

<<<<<< MENSAJE 24 >>>>>>

## Corrección del tema 11

**1: ✅ Correcta.** Diste justo la razón técnica: el **espacio de direcciones** mapeado durante la DPC es el de cualquier hilo que estaba corriendo, y la APC se ejecuta en el contexto del hilo que pidió la lectura.

**2: ✅ Correcta.** El escenario está bien armado: el corte entre «vi el búfer vacío» y «me duermo» es exactamente la ventana del `sleep`/`wakeup` de U2.

Ahora armo el cierre y el material de repaso.

<<<<<< MENSAJE 25 >>>>>>

## Cierre de la Unidad 6: Interbloqueos

### Los 8 puntos que tenés que llevarte

1. **Definición:** un conjunto de procesos está en interbloqueo si **cada uno espera un evento que solo otro del conjunto puede provocar**. Casi siempre ese evento es la liberación de un recurso **no apropiativo**. Con recursos apropiativos, como la memoria o la CPU, se le quita el recurso a uno y listo.
2. **Coffman, «Ex-Con-No-Cir»:** exclusión mutua, contención y espera, no apropiación y espera circular. Son **necesarias las cuatro**: si falta una, no hay interbloqueo.
3. **Grafo de Holt:** con **una instancia** por recurso, **ciclo ⇔ interbloqueo**. ⚠️ Con **varias instancias**, el ciclo es **necesario pero no suficiente**: hay que usar matrices.
4. **Las 4 estrategias:**

   | Estrategia | Cuándo actúa |
   |---|---|
   | **Avestruz** | nunca: ignora el problema |
   | **Detección y recuperación** | deja que pase y después lo arregla con apropiación, rollback o matando procesos |
   | **Evitación** | antes de cada asignación (banquero) |
   | **Prevención** | por diseño: niega una condición |

5. **Detección con matrices:** hay que conocer **E, A, C y R**, donde **R = lo que pide ahora**.
   1. Buscar un proceso cuyo R ≤ A.
   2. A += su fila de C, y marcarlo como terminado.
   3. Repetir.
   4. Los que no se pudieron marcar están **interbloqueados**.
6. **Banquero:** es el mismo algoritmo pero con **R = Máx − C**, el peor caso. Si todos pueden terminar, el estado es **seguro**. Si no, es **inseguro**, y el pedido se **posterga**. ⚠️ **Inseguro ≠ interbloqueo.**
   - Después de cada pedido, **recalculá Necesita y libres**.
   - Probá **fila por fila** antes de decir «nadie puede».
7. **Prevención:**

   | Condición | Ataque | Costo |
   |---|---|---|
   | Exclusión mutua | spool | traslada el problema al disco |
   | Contención y espera | pedir todo al principio | desperdicio, no se sabe qué se necesita |
   | No apropiación | quitar recursos | imposible con registros de BD o tablas |
   | **Espera circular** | **numerar los recursos** | difícil encontrar un orden para todos |

   La numeración es la más usada. En código: **todos hacen los `down` en el mismo orden**.
8. **No confundir:**
   - **Interbloqueo:** bloqueados y sin progreso.
   - **Bloqueo activo:** ejecutando y sin progreso.
   - **Inanición:** los otros avanzan y uno no, por una política injusta. Se arregla con FCFS o envejecimiento.

### Lo que más se toma (exámenes de la cátedra)
- ★★★ **Banquero de un recurso** en formato cátedra: Créditos (Máx), Tiene y reserva («50 % de los créditos» = Σ/2).
  1. Armar la tabla y decir si el estado es seguro, con el **orden**.
  2. «¿Qué pasa si A, o A y B, piden 1 más?»: recalcular y decidir **otorgar o postergar**.
- ★★ **Grafo de procesos y recursos:** decir si hay interbloqueo, qué condición de Coffman romper y cómo cambiar una arista.
- ★★ **Detección o banquero multi-recurso** con E/A/C/R.
- ★ V/F teóricos: ciclo ⇒ interbloqueo, inseguro ⇒ interbloqueo, prevención vs. evitación.
- ⚠️ **Banquero con secuencia Round Robin «3-4-2»:** la convención **no está en el material**. Confirmala con el profe.

📖 *Tanenbaum cap. 6, págs. 433–461 (+ 2.3.5 y 11.3.1/11.4.1) · Resumen de la cátedra U6, págs. 101–109.*

Ahora genero el **PDF de repaso**, amplío el **mapa conceptual** y el **mapa gráfico**, y actualizo el progreso.