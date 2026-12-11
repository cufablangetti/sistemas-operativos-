# -*- coding: utf-8 -*-
"""Agrega la rama U5 (_trabajo/mapa_rama_u05.md) al final de plan/mapa_conceptual.md,
actualiza el encabezado y suma las reconexiones U5 en "La idea que une todo".
No borra nada de lo existente. Copia previa: _trabajo/mapa_conceptual_antes_u05.md"""
import io, sys
P = 'plan/mapa_conceptual.md'
s = io.open(P, encoding='utf-8').read()
if '{#u5}' in s:
    sys.exit('La rama U5 ya está agregada.')
rama = io.open('_trabajo/mapa_rama_u05.md', encoding='utf-8').read()

def reemplazar(viejo, nuevo):
    global s
    assert s.count(viejo) == 1, viejo
    s = s.replace(viejo, nuevo)

reemplazar('Unidades incluidas: 1, 2, 3 y 4. Última ampliación: 18 de noviembre de 2026.',
           'Unidades incluidas: 1, 2, 3, 4 y 5. Última ampliación: 22 de noviembre de 2026.')
reemplazar('`repaso_u02.pdf`, `repaso_u03.pdf` o `repaso_u04.pdf`', '`repaso_u02.pdf`, `repaso_u03.pdf`, `repaso_u04.pdf` o `repaso_u05.pdf`')
c = 'En la U4, la **caché de bloques** guarda bloques del disco en RAM [[u4-cache-bufer]].'
reemplazar(c, c + ' En la U5, el **controlador** guarda pistas enteras en su caché, independiente de la del SO [[u5-brazo]].')
e = '- 🧠 **Esperar sin gastar CPU = BLOQUEADO.** El proceso que espera E/S'
reemplazar(e, '- 🧠 **Sondear o dormir: depende de cuánto dura la espera.** Si la espera es más corta que el costo de bloquearse o de una interrupción, conviene girar: TSL contra sleep/wakeup [[u2-espera-ocupada]], girar o conmutar en multiprocesadores [[u2-girar-conmutar]], y en la U5 E/S programada contra interrupciones [[u5-tres-formas]] y los temporizadores de software [[u5-temp-software]].\n'
              '- 🧠 **Minimizar el promedio puede dejar a alguien esperando para siempre.** SJF y la inanición de los procesos largos [[u2-sjf]], y en la U5 SSF y la inanición de los cilindros de los extremos, que el elevador y los plazos de Linux corrigen [[u5-brazo]].\n' + e)
s = s.rstrip('\n') + '\n' + rama
io.open(P, 'w', encoding='utf-8', newline='\n').write(s)
print('ok: rama U5 agregada')
