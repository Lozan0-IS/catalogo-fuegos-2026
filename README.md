# Catálogo de fuegos artificiales 2026

Página estática (HTML + JS) con carrito y pedido por WhatsApp.

## Antes de publicar
1. Abre `config.js` y pon tu número de WhatsApp (ej. `18095551234`), el nombre y la zona.
2. Precios: edita `productos.js` (campo `precio`).

## Publicar en GitHub Pages
1. Crea un repositorio nuevo y sube todo el contenido de esta carpeta.
2. Settings → Pages → Source: *Deploy from a branch* → `main` / `(root)`.
3. En 1–2 minutos queda en `https://TU-USUARIO.github.io/NOMBRE-REPO/`.

Este repositorio NO incluye costos de compra.

## Contar visitas (Cloudflare Web Analytics)
1. Crea una cuenta gratis en https://dash.cloudflare.com y entra a **Analytics & Logs → Web Analytics → Add a site**.
2. Escribe el dominio del sitio (`lozan0-is.github.io`) y elige instalar con el fragmento de JavaScript (sin cambiar DNS).
3. Copia el `token` que aparece en el fragmento y pégalo en `config.js` → `cloudflareToken`.
4. Sube el cambio. Tu dashboard en Cloudflare muestra visitas, páginas, países, dispositivos y velocidad.
Con el token vacío no se cuenta nada y no se carga ningún script externo.
