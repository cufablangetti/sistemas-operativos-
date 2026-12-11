# -*- coding: utf-8 -*-
"""Agrega la U6 a visuales/mapa_grafico.html SOLO sumando entradas a NODOS,
CRUCES y una opcion del selector (regla: no cambiar nada de lo existente)."""
import io, json, os, shutil

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
P = os.path.join(RAIZ, "visuales", "mapa_grafico.html")
COPIA = os.path.join(RAIZ, "_trabajo", "mapa_grafico_antes_u06.html")

NODOS = [
    ("u6", "so", "se conforma por", "U6 — Interbloqueos", "Cada proceso espera un evento que solo otro del conjunto puede provocar", "u6"),
    ("u6t1", "u6", "abarca", "Recursos y orden de adquisición", "Solicitar → usar → liberar; apropiativo vs. no apropiativo", "u6-recursos"),
    ("u6a", "u6t1", "se traban", "Los no apropiativos", "La RAM se intercambia; el grabador a mitad, no", "u6-apropiativo"),
    ("u6b", "u6t1", "decide", "El orden de los down", "Mismo orden: sin interbloqueo · orden cruzado: ciclo (fig. 6-2)", "u6-orden", "trampa"),
    ("u6c", "u6b", "ojo", "Escribir el intercalado completo", "Primeros down de todos, después los segundos; C invierte sus down", "u6-recursos", "error"),
    ("u6t2", "u6", "abarca", "Definición, Coffman y grafo ★★", "Bloqueados, sin gastar CPU", "u6-definicion"),
    ("u6d", "u6t2", "exige las 4", "Ex-Con-No-Cir", "Exclusión mutua · contención y espera · no apropiativa · espera circular", "u6-coffman"),
    ("u6e", "u6t2", "se modela con", "Grafo de Holt", "Recurso → proceso = asignado; proceso → recurso = espera", "u6-grafo"),
    ("u6f", "u6e", "ojo", "Ciclo ⇒ interbloqueo: solo con 1 instancia", "Con varias, alguien fuera del ciclo puede liberar", "u6-grafo", "error"),
    ("u6g", "u6t2", "se enfrenta con", "Las 4 estrategias", "Avestruz · detectar y recuperar · evitar · prevenir", "u6-estrategias"),
    ("u6t3", "u6", "abarca", "Avestruz y detección con grafo", "Frecuencia contra costo; DFS buscando ciclo", "u6-deteccion-ciclos"),
    ("u6h", "u6t3", "se usa en", "Avestruz", "UNIX y Windows; la PC sí, el respirador no", "u6-avestruz"),
    ("u6i", "u6t3", "cómo se hace", "DFS con la lista L (6 pasos)", "Fig. 6-5: ciclo T→E→V→G→U→D → D, E y G", "u6-deteccion-ciclos"),
    ("u6j", "u6i", "ojo", "Sumar la cadena de liberaciones", "La DFS dice si hay ciclo; la cadena, por qué terminan", "u6-deteccion-ciclos", "error"),
    ("u6t4", "u6", "abarca", "Detección con matrices ★★", "E, A, C, R con R = lo que pide ahora", "u6-deteccion-matrices"),
    ("u6k", "u6t4", "cómo se hace", "R ≤ A → A += C → marcar", "Los no marcados están interbloqueados; al final A = E", "u6-deteccion-matrices"),
    ("u6l", "u6k", "ejemplo", "Fig. 6-7", "A = (2 1 0 0) → P3, P2, P1; con P3 pidiendo CD-ROM, los tres trabados", "u6-deteccion-matrices"),
    ("u6t5", "u6", "abarca", "Recuperación", "Apropiación · retroceso · matar procesos", "u6-recuperacion"),
    ("u6m", "u6t5", "retrocede con", "Checkpoints sin sobrescribir", "Volver al anterior a adquirir el recurso (t = 10)", "u6-recuperacion", "trampa"),
    ("u6n", "u6t5", "mata a", "El que se puede re-ejecutar", "Compilador sí; transferencia a mitad: debitada sin acreditar", "u6-recuperacion"),
    ("u6t6", "u6", "abarca", "Trayectorias y estados seguros ★★★", "Evitar = decidir antes de prestar", "u6-trayectorias"),
    ("u6o", "u6t6", "se ve en", "Trayectorias (fig. 6-8)", "Cuadro inseguro I1–I2 × I5–I6; en t, no darle el plotter a B", "u6-trayectorias"),
    ("u6p", "u6t6", "define", "Estado seguro", "Existe un orden en que todos terminan aunque pidan su máximo", "u6-seguro"),
    ("u6q", "u6p", "trampa", "Inseguro ≠ interbloqueo", "Inseguro no garantiza que terminen, pero tampoco que se traben", "u6-seguro", "trampa"),
    ("u6r", "u6p", "ojo", "Recalcular Necesita y decir «posterga»", "C con 3 de 9 necesita 6; libres 4 después de B", "u6-seguro", "error"),
    ("u6t7", "u6", "abarca", "Banquero, un recurso ★★★", "Solo presta si el estado sigue seguro", "u6-banquero"),
    ("u6s", "u6t7", "se toma así", "Formato cátedra", "Créditos = Máx; reserva 50 % = Σ/2; otorgar o postergar", "u6-banquero-catedra", "trampa"),
    ("u6t", "u6s", "ojo", "Reserva 7, no 8", "50 % de 14 = 7: A y B se postergan", "u6-banquero-catedra", "error"),
    ("u6u", "u6t7", "convención dudosa", "Round Robin «3-4-2»", "No está en el material: confirmar con la profe", "u6-banquero-rr"),
    ("u6t8", "u6", "abarca", "Banquero, varios recursos ★★", "R = Máx − C (peor caso)", "u6-banquero-multi"),
    ("u6v", "u6t8", "ejemplo", "Fig. 6-12", "A = (1 0 2 0) → D, A, B, C, E; E con la última impresora → posterga", "u6-banquero-multi"),
    ("u6w", "u6t8", "no confundir", "Detección vs. banquero", "Misma mecánica; R = pide ahora vs. Máx − C", "u6-banquero-multi", "trampa"),
    ("u6x", "u6v", "ojo", "Revisar fila por fila", "Después de D, A sí podía: (0 1 0 0) ≤ (1 1 2 1)", "u6-banquero-multi", "error"),
    ("u6t9", "u6", "abarca", "Prevención ★★", "Negar una condición por diseño", "u6-prevencion"),
    ("u6y", "u6t9", "ataca", "Spool · pedir todo · quitar · numerar", "Fig. 6-14: una por cada condición de Coffman", "u6-prevencion"),
    ("u6z", "u6y", "la más usada", "Numerar los recursos", "Quien tiene j solo pide k > j: no hay ciclo", "u6-numeracion", "trampa"),
    ("u6aa", "u6z", "ojo", "origen == destino", "Dos down sobre el mismo semáforo: se traba solo", "u6-prevencion", "error"),
    ("u6t10", "u6", "abarca", "Otras cuestiones ★", "Dos fases · comunicación · bloqueo activo · inanición", "u6-otras"),
    ("u6ab", "u6t10", "se rompe con", "Interbloqueo de comunicación", "Mensaje perdido: timeout y reenvío (ojo, duplicados)", "u6-comunicacion"),
    ("u6ac", "u6t10", "no confundir", "Interbloqueo / activo / inanición", "Bloqueados y CPU libre · ejecutando y CPU ocupada · los demás avanzan", "u6-livelock", "trampa"),
    ("u6ad", "u6ac", "ojo", "Livelock: nunca BLOQUEADO", "Y el planificador no «ve» el interbloqueo: hace falta detección", "u6-livelock", "error"),
    ("u6t11", "u6", "abarca", "Casos: semáforos y Windows", "Semáforos de Linux: no están en el material", "u6-casos"),
    ("u6ae", "u6t11", "Windows", "DPC vs. APC", "DPC: contexto de CPU, nivel 2 · APC: contexto del hilo, su espacio de usuario", "u6-apc"),
    ("u6af", "u6t11", "Win32", "Semáforos, mutex, secciones críticas, eventos", "PulseEvent se pierde; SetEvent se recuerda", "u6-win32"),
]

CRUCES = [
    ("u2w", "u6b", "el orden de los down"),
    ("u2an", "u6z", "filósofo zurdo = numerar"),
    ("u2ao", "u6ac", "interbloqueo vs. inanición"),
    ("u2aq", "u6t2", "dormirse con el candado"),
    ("u2q", "u6d", "no confundir con Coffman"),
    ("u2t6", "u6ac", "sondeo → bloqueo activo"),
    ("u2ae", "u6ac", "SJF → inanición"),
    ("u2ah", "u6ac", "envejecimiento"),
    ("u2o", "u6y", "el spool"),
    ("u2ab", "u6ab", "mensajes que se pierden"),
    ("u2v", "u6af", "PulseEvent = wakeup perdido"),
    ("u1z", "u6t10", "dos fases no sirve en tiempo real"),
    ("u3t3", "u6a", "la RAM es apropiativa"),
    ("u4v", "u6m", "bitácora y checkpoints"),
    ("u4w", "u6n", "idempotencia"),
    ("u5n", "u6y", "spool: el problema pasa al disco"),
    ("u5ai", "u6ae", "DPC y APC del manejador"),
]


def js(t):
    return "[" + ", ".join(json.dumps(x, ensure_ascii=False) for x in t) + "],"


def main():
    s = io.open(P, encoding="utf-8", newline="").read()
    if '["u6", "so"' in s:
        print("La U6 ya estaba en el mapa: no se hace nada")
        return
    shutil.copyfile(P, COPIA)
    nl = "\r\n" if "\r\n" in s else "\n"

    def agregar(ancla, extra):
        nonlocal s
        assert s.count(ancla) == 1, ancla
        s = s.replace(ancla, ancla + extra)

    ancla_nodo = next(l for l in s.split(nl) if l.startswith('["u5ai", "u5t11"')) + nl
    agregar(ancla_nodo, nl + "// ---------------- U6 (agregado 2026-11-23)" + nl + nl.join(js(n) for n in NODOS) + nl)
    agregar('["u4t10", "u5n", "permisos sobre /dev/lp"],' + nl,
            "// cruces con la U6 (agregado 2026-11-23)" + nl + nl.join(js(c) for c in CRUCES) + nl)
    agregar('      <option value="u5">Solo la Unidad 5</option>' + nl,
            '      <option value="u6">Solo la Unidad 6</option>' + nl)
    io.open(P, "w", encoding="utf-8", newline="").write(s)
    print(len(NODOS), "nodos y", len(CRUCES), "cruces agregados; copia previa en", COPIA)


if __name__ == "__main__":
    main()
