# -*- coding: utf-8 -*-
"""Verifica los ejemplos numericos de notebooklm_u06.md (Tanenbaum cap. 6 + ejercicios de la catedra)."""
ok = mal = 0
def t(nombre, cond):
    global ok, mal
    ok, mal = ok + bool(cond), mal + (not cond)
    print(("OK   " if cond else "FALLA"), nombre)

# ---------- banquero de un solo recurso ----------
def seguro1(tiene, maximo, total):
    libres = total - sum(tiene.values())
    pend = {p: maximo[p] - tiene[p] for p in tiene}
    orden = []
    while pend:
        cand = [p for p in pend if pend[p] <= libres]
        if not cand:
            return False, orden, libres
        p = min(cand, key=lambda x: pend[x])   # el mas cercano a su limite
        libres += tiene[p]; orden.append(p); del pend[p]
    return True, orden, libres

# fig 6-9 / 6-10: total 10
s, o, _ = seguro1({'A': 3, 'B': 2, 'C': 2}, {'A': 9, 'B': 4, 'C': 7}, 10)
t('fig 6-9 (a) seguro, orden B, C, A', s and o == ['B', 'C', 'A'])
s, o, _ = seguro1({'A': 4, 'B': 2, 'C': 2}, {'A': 9, 'B': 4, 'C': 7}, 10)
t('fig 6-10 (b) inseguro (tras B quedan 4 libres y A, C necesitan 5)', not s and o == ['B'])
# fig 6-11: reserva 10, maximos 6 5 4 7
M = {'A': 6, 'B': 5, 'C': 4, 'D': 7}
t('fig 6-11 (a) seguro', seguro1({'A': 0, 'B': 0, 'C': 0, 'D': 0}, M, 10)[0])
s, o, _ = seguro1({'A': 1, 'B': 1, 'C': 2, 'D': 4}, M, 10)
t('fig 6-11 (b) seguro, empieza por C', s and o[0] == 'C')
t('fig 6-11 (c) inseguro (B con 2, libres 1)', not seguro1({'A': 1, 'B': 2, 'C': 2, 'D': 4}, M, 10)[0])
# problema 16: en (b), D pide una mas -> seguro? C pide una mas -> seguro?
t('problema 16: D pide 1 en (b) -> inseguro', not seguro1({'A': 1, 'B': 1, 'C': 2, 'D': 5}, M, 10)[0])
t('problema 16: C pide 1 en (b) -> seguro', seguro1({'A': 1, 'B': 1, 'C': 3, 'D': 4}, M, 10)[0])

# ---------- ejercicios de la catedra (un recurso, "creditos") ----------
# Parcial: creditos A4 B6 C4, asignados 2 1 3, reserva 8
C = {'A': 4, 'B': 6, 'C': 4}
s, o, _ = seguro1({'A': 2, 'B': 1, 'C': 3}, C, 8)
t('parcial: estado inicial seguro, orden C, A, B (libres 2 -> 5 -> 7 -> 8)', s and o == ['C', 'A', 'B'])
s, o, _ = seguro1({'A': 3, 'B': 2, 'C': 3}, C, 8)
t('parcial: A y B piden 1 -> libres 0, necesitan 1, 4, 1 -> inseguro', not s and o == [])
# Final: mismos creditos, reserva = 50 % de 14 = 7
s, o, _ = seguro1({'A': 2, 'B': 1, 'C': 3}, C, 7)
t('final: reserva 7, libres 1, seguro con orden C, A, B', s and o == ['C', 'A', 'B'])
t('final: dar 1 a A deja libres 0 -> inseguro', not seguro1({'A': 3, 'B': 1, 'C': 3}, C, 7)[0])
t('final: dar 1 a B deja libres 0 -> inseguro', not seguro1({'A': 2, 'B': 2, 'C': 3}, C, 7)[0])
t('final: las dos peticiones juntas (8) superan la reserva (7)', 3 + 2 + 3 > 7)
# Recuperatorio: creditos A5 B7 C6, asignados 3 1 3, reserva 9
C2 = {'A': 5, 'B': 7, 'C': 6}
s, o, _ = seguro1({'A': 3, 'B': 1, 'C': 3}, C2, 9)
t('recuperatorio: inicial seguro (libres 2: A, C, B)', s and o == ['A', 'C', 'B'])
t('recuperatorio: A y C piden 1 -> libres 0 -> inseguro', not seguro1({'A': 4, 'B': 1, 'C': 4}, C2, 9)[0])

# ---------- banquero / deteccion con varios recursos ----------
def seguro_n(C, R, A):
    A = list(A); hechos = []; resto = list(range(len(C)))
    while resto:
        i = next((i for i in resto if all(r <= a for r, a in zip(R[i], A))), None)
        if i is None:
            return False, hechos, A
        A = [a + c for a, c in zip(A, C[i])]; hechos.append(i); resto.remove(i)
    return True, hechos, A

# fig 6-7: deteccion
E = [4, 2, 3, 1]
C67 = [[0, 0, 1, 0], [2, 0, 0, 1], [0, 1, 2, 0]]
R67 = [[2, 0, 0, 1], [1, 0, 1, 0], [2, 1, 0, 0]]
A67 = [e - sum(c[j] for c in C67) for j, e in enumerate(E)]
t('fig 6-7: A = (2 1 0 0)', A67 == [2, 1, 0, 0])
s, h, _ = seguro_n(C67, R67, A67)
t('fig 6-7: sin interbloqueo, orden P3, P2, P1', s and h == [2, 1, 0])
t('fig 6-7: tras P3, A = (2 2 2 0); tras P2, A = (4 2 2 1)',
  [a + c for a, c in zip(A67, C67[2])] == [2, 2, 2, 0] and [2 + 2, 2, 2, 0 + 1] == [4, 2, 2, 1])
# variacion del libro (en ingles: el proceso 3 pide ademas un CD-ROM; la traduccion dice 'proceso 2')
R67v = [[2, 0, 0, 1], [1, 0, 1, 0], [2, 1, 0, 1]]
t('fig 6-7 variante: P3 pide (2 1 0 1) -> ninguna peticion satisfacible, interbloqueo total',
  not seguro_n(C67, R67v, A67)[0] and seguro_n(C67, R67v, A67)[1] == [])
# fig 6-12: banquero varios recursos
C612 = [[3, 0, 1, 1], [0, 1, 0, 0], [1, 1, 1, 0], [1, 1, 0, 1], [0, 0, 0, 0]]
R612 = [[1, 1, 0, 0], [0, 1, 1, 2], [3, 1, 0, 0], [0, 0, 1, 0], [2, 1, 1, 0]]
E612 = [6, 3, 4, 2]
P612 = [sum(c[j] for c in C612) for j in range(4)]
A612 = [e - p for e, p in zip(E612, P612)]
t('fig 6-12: P = (5 3 2 2), A = (1 0 2 0)', P612 == [5, 3, 2, 2] and A612 == [1, 0, 2, 0])
s, h, _ = seguro_n(C612, R612, A612)
t('fig 6-12: estado seguro, empieza por D', s and h[0] == 3)
# B pide una impresora
C2_ = [r[:] for r in C612]; R2_ = [r[:] for r in R612]; A2_ = A612[:]
C2_[1][2] += 1; R2_[1][2] -= 1; A2_[2] -= 1
s2, h2, _ = seguro_n(C2_, R2_, A2_)
t('fig 6-12: B pide impresora -> sigue seguro (D, despues A o E)', s2 and h2[0] == 3)
C3_ = [r[:] for r in C2_]; R3_ = [r[:] for r in R2_]; A3_ = A2_[:]
C3_[4][2] += 1; R3_[4][2] -= 1; A3_[2] -= 1
t('fig 6-12: E pide la ultima impresora -> A = (1 0 0 0) e inseguro', A3_ == [1, 0, 0, 0] and not seguro_n(C3_, R3_, A3_)[0])
# problema 19: A pide la ultima unidad de cinta
C4_ = [r[:] for r in C612]; R4_ = [r[:] for r in R612]; A4_ = A612[:]
C4_[0][0] += 1; R4_[0][0] -= 1; A4_[0] -= 1
t('problema 19: A pide la ultima cinta -> seguro (no hay interbloqueo)', seguro_n(C4_, R4_, A4_)[0])

# ---------- condicion sin interbloqueo: p(m-1) + 1 <= r ----------
t('problema 17: 2 procesos, max 2, 3 recursos -> 2*(2-1)+1 = 3 <= 3, sin interbloqueo', 2 * (2 - 1) + 1 <= 3)
t('problema 20: 6 cintas, cada proceso 2 -> n*(2-1)+1 <= 6 -> n <= 5', max(n for n in range(1, 20) if n * 1 + 1 <= 6) == 5)

# ---------- deteccion con un recurso de cada tipo (fig 6-5) ----------
arcos = {'A': ['S'], 'R': ['A'], 'B': ['T'], 'C': ['S'], 'D': ['S', 'T'], 'U': ['D'], 'E': ['V'], 'T': ['E'],
         'F': ['S'], 'W': ['F'], 'G': ['U'], 'V': ['G']}
def ciclo(g):
    vis, pila = set(), []
    def dfs(n):
        if n in pila:
            return pila[pila.index(n):]
        if n in vis:
            return None
        vis.add(n); pila.append(n)
        for m in g.get(n, []):
            c = dfs(m)
            if c:
                return c
        pila.pop(); return None
    for n in list(g):
        c = dfs(n)
        if c:
            return c
    return None
cyc = ciclo(arcos)
t('fig 6-5: hay ciclo y los procesos en interbloqueo son D, E, G',
  cyc is not None and sorted(x for x in cyc if x in 'ABCDEFG') == ['D', 'E', 'G'])

# fig 6-4: secuencia 1..6 produce ciclo A-S-B-T-C-R-A
g = {'R': ['A'], 'S': ['B'], 'T': ['C'], 'A': ['S'], 'B': ['T'], 'C': ['R']}
t('fig 6-4 (j): ciclo con los tres procesos', sorted(x for x in ciclo(g) if x in 'ABC') == ['A', 'B', 'C'])

# bloqueo activo: 100 entradas, 10 programas x 12 hijos -> se traban tras 9 hijos cada uno
t('livelock fork: 10 + 10*9 = 100 entradas llenas', 10 + 10 * 9 == 100)

print(f"\n{ok} OK, {mal} fallos")
