# sinter · Landing

Landing page de **sinter** (desarrollo web, tiendas online y software a medida).

Es un sitio estático: todo vive en `static/` (`index.html`, `css/`, `js/`, `img/`).

## Desplegar en Vercel

El repo ya incluye `vercel.json`, así que no hace falta configurar nada:

1. En [vercel.com/new](https://vercel.com/new) importá este repositorio.
2. Dejá todo como viene (Framework Preset: **Other**). Vercel toma la carpeta `static/` como salida.
3. Deploy. Cada push a la rama principal vuelve a desplegar solo.

O desde la terminal, con la CLI de Vercel:

```bash
npx vercel --prod
```

## Correr en local

Con Go (sirve `static/` en http://localhost:8080):

```bash
go run .
```

O con cualquier servidor estático, por ejemplo:

```bash
npx serve static
```

## Formulario de contacto

El formulario no necesita backend: al enviarlo arma el mensaje y abre WhatsApp
(`+54 249 437-1168`) con el texto listo para mandar. El número se cambia en
`static/js/main.js` (`WHATSAPP`) y en los links `wa.me` de `static/index.html`.
