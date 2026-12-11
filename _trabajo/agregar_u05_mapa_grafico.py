# -*- coding: utf-8 -*-
"""Agrega la U5 a visuales/mapa_grafico.html SOLO sumando entradas a NODOS,
CRUCES y una opcion del selector (regla: no cambiar nada de lo existente)."""
import io, json, os, shutil

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
P = os.path.join(RAIZ, "visuales", "mapa_grafico.html")
COPIA = os.path.join(RAIZ, "_trabajo", "mapa_grafico_antes_u05.html")

NODOS = [
    ("u5", "so", "se conforma por", "U5 — Entrada/Salida", "Controlar dispositivos lentos, distintos y con errores sin que los programas los conozcan", "u5"),
    ("u5t1", "u5", "abarca", "Hardware de E/S", "Bloque vs. carácter; controlador ≠ driver", "u5-hardware"),
    ("u5a", "u5t1", "accede con", "Puertos vs. asignación de memoria", "IN/OUT aparte, o registros como direcciones (C, protección por MMU)", "u5-mapeo"),
    ("u5b", "u5a", "ojo", "Deshabilitar la caché por página", "Si no, el driver lee la copia vieja y gira para siempre", "u5-mapeo", "error"),
    ("u5c", "u5a", "ojo", "Protege la MMU, no el fallo de página", "No se mapean esas páginas al usuario", "u5-mapeo", "error"),
    ("u5t2", "u5", "abarca", "DMA e interrupciones ★", "La CPU programa, el DMA copia, una sola interrupción", "u5-dma"),
    ("u5d", "u5t2", "cómo se hace", "Los 4 pasos del DMA", "Programar → pedir palabra → escribir en memoria → ACK (dir+1, cuenta−1)", "u5-dma"),
    ("u5e", "u5t2", "modos", "Robo de ciclo / ráfaga", "Una palabra por vez o varias seguidas con el bus tomado", "u5-dma"),
    ("u5f", "u5t2", "exige", "Interrupción precisa", "PC guardado; lo anterior completo; nada posterior; estado del PC conocido", "u5-interrupciones"),
    ("u5t3", "u5", "abarca", "Tres formas de E/S ★", "Programada → interrupciones → DMA", "u5-tres-formas"),
    ("u5g", "u5t3", "ejemplo", "Impresora: siempre 20 s", "CPU 100 % / 0,2 % / 0,0002 %", "u5-tres-formas"),
    ("u5h", "u5g", "ojo", "Impresión ≠ tiempo de CPU", "El DMA libera la CPU, no acelera el dispositivo", "u5-tres-formas", "error"),
    ("u5i", "u5t3", "conviene si", "Sondeo con esperas cortas", "Espera < costo de una interrupción (sensor de 2 µs)", "u5-programada", "trampa"),
    ("u5t4", "u5", "abarca", "Capas y drivers ★", "Usuario → independiente → drivers → manejadores → HW", "u5-capas"),
    ("u5j", "u5t4", "cómo se hace", "Los 10 pasos tras la interrupción", "Guardar 1–5 · atender 6 · elegir 7 · cargar 8–10", "u5-manejador"),
    ("u5k", "u5t4", "estructura", "Driver en 10 pasos", "Validar, traducir, encolar, comandos, bloquearse, errores, devolver", "u5-drivers"),
    ("u5l", "u5k", "compara", "Kernel vs. espacio de usuario", "Rápido y frágil contra aislado y lento (MINIX 3)", "u5-drivers"),
    ("u5t5", "u5", "abarca", "Software independiente ★★", "Interfaz uniforme, búfer, errores, dedicados, tamaño de bloque", "u5-independiente"),
    ("u5m", "u5t5", "desacopla con", "Búferes a–d", "Sin búfer · usuario · kernel+copia · doble (y circular). Costo: 5 copias en red", "u5-buferes"),
    ("u5n", "u5t5", "comparte con", "Spooling", "Demonio + directorio de spool; solo el demonio abre /dev/lp", "u5-spooling"),
    ("u5o", "u5t5", "recorre", "Recorrido de un read", "TRAP → ¿caché? → driver → BLOQUEADO → interrupción → up → copia", "u5-recorrido-read"),
    ("u5p", "u5o", "ojo", "El manejador solo hace up", "La caché y la copia son del software independiente", "u5-recorrido-read", "error"),
    ("u5t6", "u5", "abarca", "Discos y RAID ★★★", "Cilindro, pista, sector; geometría virtual; LBA", "u5-discos"),
    ("u5q", "u5t6", "agrupa en", "RAID 0–5", "0 sin redundancia · 1 espejo · 4 paridad fija · 5 distribuida", "u5-raid"),
    ("u5r", "u5q", "calcula", "Paridad XOR", "P nueva = P ⊕ viejo ⊕ nuevo → 2L + 2E", "u5-raid", "trampa"),
    ("u5s", "u5r", "ojo", "0011 era D2, no la paridad", "La paridad sigue en 0001; contar los accesos", "u5-raid", "error"),
    ("u5t", "u5q", "ojo", "RAID 0 = MTBF / N", "Sin redundancia: 20.000 h / 4 = 5.000 h", "u5-raid", "error"),
    ("u5t7", "u5", "abarca", "Formato y tiempo de acceso ★★★", "Bajo nivel → particiones (MBR) → alto nivel", "u5-formato"),
    ("u5u", "u5t7", "corre con", "Desajuste de cilindros", "Búsqueda pista a pista / tiempo de sector (40 sectores)", "u5-desajuste"),
    ("u5v", "u5t7", "fórmula", "TmLW", "Búsqueda + media vuelta + transferencia + controlador = 12,99 ms", "u5-tiempo-acceso", "trampa"),
    ("u5w", "u5v", "ojo", "Mostrar los pasos", "Media vuelta = 30.000 / RPM; domina la búsqueda", "u5-tiempo-acceso", "error"),
    ("u5t8", "u5", "abarca", "Brazo y almacenamiento estable ★★★", "Minimizar la búsqueda; escribir todo o nada", "u5-brazo"),
    ("u5x", "u5t8", "planifica con", "FCFS · SSF · elevador", "Libro: 111 · 61 · 60. Con 53: 640 · 236 · 299", "u5-brazo"),
    ("u5y", "u5x", "trampa", "SSF = SJF del disco", "Inanición de los extremos; el elevador acota a 2 × cilindros", "u5-brazo", "trampa"),
    ("u5z", "u5x", "ojo", "Escribir los tramos", "714 en vez de 640: sin tramos no hay puntaje parcial", "u5-brazo", "error"),
    ("u5aa", "u5t8", "garantiza", "Almacenamiento estable", "Disco 1 y verificar, recién después el 2: (a)(b) viejo, (c)(d)(e) nuevo", "u5-estable"),
    ("u5ab", "u5aa", "ojo", "Por qué el 1 antes que el 2", "Siempre queda una copia buena", "u5-estable", "error"),
    ("u5t9", "u5", "abarca", "Relojes ★★", "Cristal → contador → interrupción; un disparo / onda cuadrada", "u5-relojes"),
    ("u5ac", "u5t9", "tareas", "Driver del reloj", "Hora, quantum, CPU, alarm, guardianes, perfilamiento", "u5-driver-reloj"),
    ("u5ad", "u5t9", "simula con", "Lista de alarmas relativa", "4210 en 3,4,6,2,1 → 3,4,3,3,2,1 (corregir el siguiente)", "u5-alarmas", "trampa"),
    ("u5ae", "u5t9", "evita interrupciones", "Temporizadores de software", "Se revisan al salir del kernel; 37 % de CPU en Gigabit sin ellos", "u5-temp-software"),
    ("u5t10", "u5", "abarca", "Interfaces de usuario ★", "Teclado, ratón, X Window, GUI, clientes delgados", "u5-interfaces"),
    ("u5af", "u5t10", "modos", "Crudo vs. canónico", "cst←←at⏎: 8 bytes contra 4 (cat\n)", "u5-crudo-cocido"),
    ("u5ag", "u5t10", "trampa", "Servidor X en TU máquina", "Maneja pantalla, teclado y ratón; el cliente es el programa", "u5-xwindow", "trampa"),
    ("u5t11", "u5", "abarca", "Linux y Windows ★★", "Todo es archivo / todo es driver", "u5-casos"),
    ("u5ah", "u5t11", "Linux", "/dev, mayor y menor", "b/c; mayor = driver, menor = unidad; módulos; elevador con plazos", "u5-linux", "trampa"),
    ("u5ai", "u5t11", "Windows", "IRP y pila de drivers", "Filtro → función → bus; compleción al revés; KMDF / UMDF", "u5-windows"),
]

CRUCES = [
    ("u1t3", "u5t3", "las tres formas, a fondo"),
    ("u1j", "u5j", "la interrupción, en 10 pasos"),
    ("u1k", "u5d", "el DMA paso a paso"),
    ("u1n", "u5t7", "el MBR otra vez"),
    ("u1ad", "u5l", "drivers en espacio de usuario"),
    ("u1s", "u5o", "read entra con TRAP"),
    ("u2t6", "u5i", "espera ocupada = sondeo"),
    ("u2w", "u5j", "el manejador hace up"),
    ("u2h", "u5j", "cambio de contexto"),
    ("u2o", "u5n", "el spooler"),
    ("u2t5", "u5k", "driver reentrante"),
    ("u2ae", "u5y", "SSF es el SJF del disco"),
    ("u2ag", "u5ac", "el quantum lo cuenta el reloj"),
    ("u3p", "u5j", "por qué cuesta una interrupción"),
    ("u3ak", "u5o", "BLOQUEADO hasta la interrupción"),
    ("u4ai", "u5o", "la caché de bloques"),
    ("u4f", "u5t7", "particiones y MBR"),
    ("u4v", "u5aa", "bitácora vs. almacenamiento estable"),
    ("u4t11", "u5ah", "archivos especiales"),
    ("u4t10", "u5n", "permisos sobre /dev/lp"),
]


def js(t):
    return "[" + ", ".join(json.dumps(x, ensure_ascii=False) for x in t) + "],"


def main():
    s = io.open(P, encoding="utf-8", newline="").read()
    if '["u5", "so"' in s:
        print("La U5 ya estaba en el mapa: no se hace nada")
        return
    shutil.copyfile(P, COPIA)
    nl = "\r\n" if "\r\n" in s else "\n"

    def agregar(ancla, extra):
        nonlocal s
        assert s.count(ancla) == 1, ancla
        s = s.replace(ancla, ancla + extra)

    ancla_nodo = next(l for l in s.split(nl) if l.startswith('["u4av", "u4t11"')) + nl
    agregar(ancla_nodo, nl + "// ---------------- U5 (agregado 2026-11-22)" + nl + nl.join(js(n) for n in NODOS) + nl)
    agregar('["u4o", "u4as", "12 directos"],' + nl,
            "// cruces con la U5 (agregado 2026-11-22)" + nl + nl.join(js(c) for c in CRUCES) + nl)
    agregar('      <option value="u4">Solo la Unidad 4</option>' + nl,
            '      <option value="u5">Solo la Unidad 5</option>' + nl)
    io.open(P, "w", encoding="utf-8", newline="").write(s)
    print(len(NODOS), "nodos y", len(CRUCES), "cruces agregados; copia previa en", COPIA)


if __name__ == "__main__":
    main()
