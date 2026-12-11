# -*- coding: utf-8 -*-
"""Agrega la rama U6 (_trabajo/mapa_rama_u06.md) al final de plan/mapa_conceptual.md,
actualiza el encabezado y suma las reconexiones U6 en "La idea que une todo".
No borra nada de lo existente. Copia previa: _trabajo/mapa_conceptual_antes_u06.md"""
import io, sys, shutil
P = 'plan/mapa_conceptual.md'
s = io.open(P, encoding='utf-8').read()
if '{#u6}' in s:
    sys.exit('La rama U6 ya está agregada.')
shutil.copy(P, '_trabajo/mapa_conceptual_antes_u06.md')
rama = io.open('_trabajo/mapa_rama_u06.md', encoding='utf-8').read()

def reemplazar(viejo, nuevo):
    global s
    assert s.count(viejo) == 1, viejo
    s = s.replace(viejo, nuevo)

reemplazar('Unidades incluidas: 1, 2, 3, 4 y 5. Última ampliación: 22 de noviembre de 2026.',
           'Unidades incluidas: 1, 2, 3, 4, 5 y 6. Última ampliación: 23 de noviembre de 2026.')
reemplazar('`repaso_u04.pdf` o `repaso_u05.pdf`', '`repaso_u04.pdf`, `repaso_u05.pdf` o `repaso_u06.pdf`')
o = 'y en la U3 el reemplazo óptimo de páginas necesita las referencias futuras [[u3-optimo]].'
reemplazar(o, o + ' En la U6, el **banquero** necesita el **máximo** que va a pedir cada proceso, y por eso casi no se usa [[u6-banquero]].')
m = 'que el elevador y los plazos de Linux corrigen [[u5-brazo]].'
reemplazar(m, m + ' En la U6, darle la impresora al **archivo más corto** deja al enorme sin imprimir nunca: **inanición**, que FCFS corrige [[u6-inanicion]].')
e = 'quedan BLOQUEADOS, y la CPU la usa otro.'
reemplazar(e, e + ' En la U6 se ve el contraste: en el **interbloqueo** todos quedan BLOQUEADOS (CPU libre, nadie progresa) y en el **bloqueo activo** siguen sondeando (CPU ocupada, nadie progresa) [[u6-livelock]].')
s = s.rstrip('\n') + '\n' + rama.replace('\n\n# U6', '\n# U6', 1) if False else s.rstrip('\n') + '\n' + rama
s = s.replace('- 🧠 **Mecanismo contra política.**',
  '- 🧠 **Ordenar elimina los ciclos.** Si todos piden los recursos en el mismo orden global, nadie puede tener uno alto y esperar uno bajo: el filósofo zurdo [[u2-filosofos]], los `down` en el mismo orden [[u2-semaforos]] y en la U6 la numeración de recursos, el ataque a la espera circular [[u6-numeracion]].\n- 🧠 **Mecanismo contra política.**', 1)
io.open(P, 'w', encoding='utf-8', newline='\n').write(s)
print('ok: rama U6 agregada')
