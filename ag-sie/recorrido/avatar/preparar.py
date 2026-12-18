"""Prepara el presentador con avatar de IA para el recorrido.

Paso 1, antes de crear el avatar:
  python preparar.py audio d
    Junta las frases de la voz "d" (ver ../voz/) en un audio por escena:
    audio/escena-1.mp3 … escena-7.mp3, para subirlos al servicio de avatar
    (así el avatar habla con esa voz y los subtítulos quedan exactos).
    También escribe guion.md (el texto por escena) y cues.json (en qué
    segundo empieza cada frase).

Paso 2, cuando ya estén los videos:
  Copia los videos exportados a originales/escena-1.mp4 … escena-7.mp4 y corre
  python preparar.py videos
    Los comprime para web (720p, H.264), los deja como escena-N.mp4 y escribe
    avatar.js, que la página carga sola. Si el video dura lo mismo que el audio
    del paso 1, usa esos tiempos; si no, reparte los subtítulos por longitud.

Requisitos: ffmpeg y ffprobe.
"""
import json, os, re, subprocess, sys

AQUI = os.path.dirname(os.path.abspath(__file__))
VOZ = os.path.join(AQUI, '..', 'voz')
PAUSA = 0.35  # segundos de silencio entre frases


def frases_por_escena():
    html = open(os.path.join(AQUI, '..', 'index.html'), encoding='utf-8').read()
    ini = html.index('const ESCENAS=[')
    bloque = html[ini:html.index('];', ini)]
    esc = []
    for m in re.finditer(r"\{c:'([^']*)',s:\[(.*?)\]\}", bloque):
        esc.append((m.group(1), re.findall(r"'((?:[^'\\]|\\.)*)'", m.group(2))))
    return esc


def duracion(f):
    out = subprocess.run(['ffprobe', '-v', 'quiet', '-show_entries', 'format=duration', '-of', 'csv=p=0', f],
                         capture_output=True, text=True).stdout
    return float(out.strip())


def audio(vid):
    os.makedirs(os.path.join(AQUI, 'audio'), exist_ok=True)
    cues, guion = {}, ['# Guion del presentador AG-SIE', '',
                       'Un audio por escena en audio/. Si el servicio no deja subir audio, '
                       'pega el texto de cada escena y elige una voz en español de México.', '']
    for i, (cap, frases) in enumerate(frases_por_escena()):
        partes, t, ini = [], 0.0, []
        for k in range(len(frases)):
            f = os.path.join(VOZ, vid, f'{i}-{k}.mp3')
            ini.append(round(t, 2))
            partes.append(f)
            t += duracion(f) + PAUSA
        # concatena con silencios intermedios
        lista = os.path.join(AQUI, 'audio', '_lista.txt')
        sil = os.path.join(AQUI, 'audio', '_sil.mp3')
        subprocess.run(['ffmpeg', '-y', '-v', 'quiet', '-f', 'lavfi', '-i', 'anullsrc=r=24000:cl=mono', '-t', str(PAUSA),
                        '-b:a', '64k', sil], check=True)
        with open(lista, 'w') as fl:
            for n, f in enumerate(partes):
                if n:
                    fl.write(f"file '{sil}'\n")
                fl.write(f"file '{os.path.abspath(f)}'\n")
        destino = os.path.join(AQUI, 'audio', f'escena-{i + 1}.mp3')
        subprocess.run(['ffmpeg', '-y', '-v', 'quiet', '-f', 'concat', '-safe', '0', '-i', lista,
                        '-ar', '44100', '-ac', '1', '-b:a', '128k', destino], check=True)
        os.remove(lista); os.remove(sil)
        cues[i] = {'inicio': ini, 'duracion': round(duracion(destino), 2)}
        guion += [f'## Escena {i + 1} · {cap}', f'Archivo de audio: audio/escena-{i + 1}.mp3 '
                  f'({cues[i]["duracion"]:.1f} s)', '', ' '.join(frases), '']
        print(f'escena-{i + 1}.mp3', f'{cues[i]["duracion"]:.1f}s')
    json.dump({'voz': vid, 'escenas': cues}, open(os.path.join(AQUI, 'cues.json'), 'w'), indent=1)
    open(os.path.join(AQUI, 'guion.md'), 'w', encoding='utf-8').write('\n'.join(guion))


def videos():
    esc = frases_por_escena()
    cj = os.path.join(AQUI, 'cues.json')
    previos = json.load(open(cj))['escenas'] if os.path.exists(cj) else {}
    files, cues = {}, {}
    for i, (cap, frases) in enumerate(esc):
        src = os.path.join(AQUI, 'originales', f'escena-{i + 1}.mp4')
        if not os.path.exists(src):
            raise SystemExit(f'Falta {src}')
        dst = os.path.join(AQUI, f'escena-{i + 1}.mp4')
        subprocess.run(['ffmpeg', '-y', '-v', 'quiet', '-i', src, '-vf', 'scale=-2:720', '-c:v', 'libx264',
                        '-preset', 'slow', '-crf', '26', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '96k',
                        '-movflags', '+faststart', dst], check=True)
        d = duracion(dst)
        p = previos.get(str(i))
        if p and abs(p['duracion'] - d) < 1.5:
            ini = p['inicio']
        else:  # reparte por número de letras
            tot = sum(len(f) for f in frases)
            ini, t = [], 0.0
            for f in frases:
                ini.append(round(t, 2)); t += d * len(f) / tot
        files[i] = f'avatar/escena-{i + 1}.mp4'
        cues[i] = ini
        print(f'escena-{i + 1}.mp4', f'{d:.1f}s', f'{os.path.getsize(dst) / 1e6:.1f} MB')
    with open(os.path.join(AQUI, 'avatar.js'), 'w', encoding='utf-8') as f:
        f.write('// Generado por avatar/preparar.py: no editar a mano.\nwindow.AVATAR='
                + json.dumps({'files': files, 'cues': cues}) + ';\n')


if __name__ == '__main__':
    if len(sys.argv) >= 3 and sys.argv[1] == 'audio':
        audio(sys.argv[2])
    elif len(sys.argv) >= 2 and sys.argv[1] == 'videos':
        videos()
    else:
        raise SystemExit(__doc__)
