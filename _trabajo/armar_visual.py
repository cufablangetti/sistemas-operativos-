# -*- coding: utf-8 -*-
"""armar_visual.py cuerpo.html "Título" salida.html [extra.css]
Arma un HTML autocontenido con el CSS base de los gráficos (tomado de es_linux_windows.html) + CSS extra."""
import io, sys
cuerpo, titulo, salida = sys.argv[1:4]
extra = io.open(sys.argv[4], encoding='utf-8').read() if len(sys.argv) > 4 else ''
src = io.open('unidades/u05-entrada-salida/visuales/es_linux_windows.html', encoding='utf-8').read()
css = src[src.index('<style>'):src.index('</style>') + 8].replace('  [hidden]', extra + '  [hidden]')
head = ('<!doctype html>\n<html lang="es">\n<head>\n<meta charset="utf-8">\n'
        '<meta name="viewport" content="width=device-width, initial-scale=1">\n'
        f'<title>{titulo}</title>\n{css}\n</head>\n')
io.open(salida, 'w', encoding='utf-8', newline='\n').write(head + io.open(cuerpo, encoding='utf-8').read())
print('ok ->', salida)
