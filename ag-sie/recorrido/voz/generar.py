"""Genera la voz del recorrido: un mp3 por frase y voz.js con la curva de la boca.

Lee las frases directamente de ../index.html (arreglo ESCENAS), así el guion
vive en un solo lugar.

Uso:
  python generar.py kokoro:em_alex ID "Nombre visible"     # Kokoro-82M (Apache-2.0)
  python generar.py piper:RUTA/es_MX-ald-medium.onnx ID "Nombre"   # Piper (voz es_MX)
  python generar.py chatterbox:RUTA/referencia.wav ID "Nombre"     # Chatterbox (MIT)

Cada voz queda en voz/ID/ (un mp3 por frase y datos.json). Al final se
reescribe voz/voces.js con todas las voces que haya; la página usa la
primera de la lista ORDEN, o la que se elija en el selector.

Requisitos: ffmpeg, numpy, soundfile y el motor elegido (kokoro-onnx,
piper-tts o chatterbox-tts). Los modelos se descargan de Hugging Face.
"""
import json, os, re, subprocess, sys, tempfile
import numpy as np
import soundfile as sf

AQUI = os.path.dirname(os.path.abspath(__file__))
FPS = 30

# Cómo se pronuncian las palabras que los modelos leen mal.
PRONUNCIA = {
    'AG-SIE': 'a ge sie',
    'SINIIGA': 'siniiga',
}


def frases():
    html = open(os.path.join(AQUI, '..', 'index.html'), encoding='utf-8').read()
    bloque = html[html.index('const ESCENAS=['):html.index('];', html.index('const ESCENAS=['))]
    out = []
    for i, m in enumerate(re.finditer(r"s:\[(.*?)\]\}", bloque)):
        for k, t in enumerate(re.findall(r"'((?:[^'\\]|\\.)*)'", m.group(1))):
            out.append((f'{i}-{k}', t))
    return out


def para_voz(t):
    for a, b in PRONUNCIA.items():
        t = t.replace(a, b)
    return t


def motor(spec):
    tipo, arg = spec.split(':', 1)
    if tipo == 'kokoro':
        from kokoro_onnx import Kokoro
        k = Kokoro(os.environ.get('KOKORO_MODEL', 'models/kokoro.onnx'),
                   os.environ.get('KOKORO_VOICES', 'models/voices.bin'))
        return lambda t: k.create(t, voice=arg, speed=float(os.environ.get('VEL', '0.95')), lang='es')
    if tipo == 'piper':
        from piper import PiperVoice
        v = PiperVoice.load(arg)
        def f(t):
            a = np.concatenate([c.audio_float_array for c in v.synthesize(t)])
            return a, v.config.sample_rate
        return f
    if tipo == 'chatterbox':
        import torch
        from chatterbox.mtl_tts import ChatterboxMultilingualTTS
        torch.manual_seed(7)
        m = ChatterboxMultilingualTTS.from_pretrained(device='cpu')
        def f(t):
            w = m.generate(t, language_id='es', audio_prompt_path=arg,
                           exaggeration=float(os.environ.get('EXAG', '0.55')),
                           cfg_weight=float(os.environ.get('CFG', '0.45')))
            return w.squeeze(0).numpy(), m.sr
        return f
    raise SystemExit('motor desconocido: ' + tipo)


def recortar(a, sr):
    """Quita silencio al inicio y al final, deja 60 ms de margen."""
    env = np.abs(a)
    umbral = max(env.max() * 0.02, 1e-4)
    idx = np.where(env > umbral)[0]
    if len(idx) == 0:
        return a
    pad = int(sr * 0.06)
    return a[max(0, idx[0] - pad):idx[-1] + pad]


def curva(a, sr):
    """Volumen por cuadro (FPS), como texto de dígitos 0-9 para la boca."""
    n = sr // FPS
    rms = np.array([np.sqrt(np.mean(a[i:i + n] ** 2)) for i in range(0, len(a), n)])
    ref = np.percentile(rms, 95) or 1
    v = np.clip(rms / ref, 0, 1)
    v[v < 0.12] = 0
    return ''.join(str(int(round(x * 9))) for x in v)


def main():
    if len(sys.argv) < 4:
        raise SystemExit(__doc__)
    vid, nombre = sys.argv[2], sys.argv[3]
    carpeta = os.path.join(AQUI, vid)
    os.makedirs(carpeta, exist_ok=True)
    hablar = motor(sys.argv[1])
    files, env = {}, {}
    for clave, texto in frases():
        a, sr = hablar(para_voz(texto))
        a = recortar(np.asarray(a, dtype=np.float32), sr)
        env[clave] = curva(a, sr)
        with tempfile.NamedTemporaryFile(suffix='.wav') as tmp:
            sf.write(tmp.name, a, sr)
            subprocess.run(['ffmpeg', '-y', '-v', 'quiet', '-i', tmp.name, '-af', 'loudnorm=I=-16:TP=-1.5',
                            '-ar', '24000', '-ac', '1', '-b:a', '64k', os.path.join(carpeta, f'{clave}.mp3')], check=True)
        files[clave] = f'voz/{vid}/{clave}.mp3'
        print(clave, f'{len(a) / sr:.1f}s', texto, flush=True)
    datos = {'nombre': nombre, 'fps': FPS, 'motor': sys.argv[1].split(':')[0], 'files': files, 'env': env}
    with open(os.path.join(carpeta, 'datos.json'), 'w', encoding='utf-8') as f:
        json.dump(datos, f, ensure_ascii=False)
    juntar()


ORDEN = ['d', 'a', 'b', 'c']  # orden del selector; la primera es la voz por defecto


def juntar():
    voces = {}
    for d in sorted(os.listdir(AQUI)):
        j = os.path.join(AQUI, d, 'datos.json')
        if os.path.isfile(j):
            voces[d] = json.load(open(j, encoding='utf-8'))
    orden = [v for v in ORDEN if v in voces] + [v for v in voces if v not in ORDEN]
    with open(os.path.join(AQUI, 'voces.js'), 'w', encoding='utf-8') as f:
        f.write('// Generado por voz/generar.py: no editar a mano.\nwindow.VOCES=' + json.dumps(voces, ensure_ascii=False)
                + ';\nwindow.VOCES_ORDEN=' + json.dumps(orden) + ';\n')


if __name__ == '__main__':
    main()
