# Poner la página de AG-SIE en el NAS

La landing (`index.html`) y el recorrido narrado (`recorrido/`) son archivos
estáticos: no necesitan base de datos ni programas extra, solo un servidor web.

## 1. Qué copiar

De esta carpeta `ag-sie/` copia al NAS:

```
index.html          → la página principal
img/                → fotos, pantallas y logo
recorrido/          → el recorrido con el ganadero que habla
   index.html
   img/
   voz/             → audios (solo hacen falta voces.js y las carpetas de voz)
   avatar/          → videos del avatar de IA, cuando existan (avatar.js y escena-N.mp4)
```

No hace falta copiar `mockups/`, `NAS.md`, `recorrido/voz/generar.py` ni
`recorrido/avatar/audio/`, `originales/` o los `.py`.

Para bajar los archivos: en GitHub abre el repositorio, cambia a la rama
`claude/charming-rubin-0kvbi6`, pulsa **Code → Download ZIP** y descomprime.

## 2. Activar el servidor web

**Synology (DSM 7)**
1. Centro de paquetes → instala **Web Station**.
2. Se crea la carpeta compartida `web`. Copia ahí el contenido de `ag-sie/`
   (que `index.html` quede directamente dentro de `web`).
3. Abre `http://IP-DEL-NAS/` en tu red para probar.
   El recorrido queda en `http://IP-DEL-NAS/recorrido/`.

**QNAP (QTS)**
1. Panel de control → Aplicaciones → **Servidor web** → Habilitar.
2. Copia el contenido de `ag-sie/` a la carpeta compartida `Web`.
3. Prueba con `http://IP-DEL-NAS/`.

## 3. Que tus clientes la abran desde internet

1. **Dirección fija:** activa DDNS en el NAS (Synology: Panel de control →
   Acceso externo → DDNS, por ejemplo `tuempresa.synology.me`), o apunta un
   dominio propio (por ejemplo `tudominio.com.mx`) a tu IP pública.
2. **HTTPS:** pide un certificado gratuito de Let's Encrypt
   (Synology: Panel de control → Seguridad → Certificado → Agregar).
   Sin HTTPS, Chrome marca la página como "No segura".
3. **Router:** redirige los puertos 80 y 443 hacia la IP del NAS.

**Cuidado:** abre solo los puertos 80 y 443. No abras el puerto de
administración del NAS (5000/5001 en Synology, 8080 en QNAP) a internet,
mantén el sistema del NAS actualizado y usa una contraseña fuerte con
verificación en dos pasos. Si tu proveedor de internet no da IP pública
(CGNAT), el acceso desde fuera no funcionará con este método; en ese caso
conviene un servicio tipo Cloudflare Tunnel o un hosting.

## 4. Cambiar algo después

- Número de WhatsApp: en `index.html` busca `WA_NUMBER`; en
  `recorrido/index.html` busca `const WA=`.
- Frases del recorrido: en `recorrido/index.html`, arreglo `ESCENAS`. Si
  cambias una frase hay que volver a generar su audio con
  `recorrido/voz/generar.py`.
