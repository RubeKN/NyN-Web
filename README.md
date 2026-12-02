# sinter · Landing

Landing page de **sinter** (desarrollo web, tiendas online y software a medida).

Es un sitio estático (HTML + CSS + JS, sin build ni backend). Todo vive en `public/`:

```
public/
├── index.html
├── css/styles.css
├── js/main.js
└── img/
```

## Desplegar en Vercel

1. En [vercel.com/new](https://vercel.com/new) importá este repositorio.
2. Dejá todo como viene (Framework Preset: **Other**). La configuración está en `vercel.json`.
3. Deploy. Cada push a la rama principal vuelve a desplegar solo.

O desde la terminal:

```bash
npm run deploy
```

## Correr en local

Necesitás Node.js instalado:

```bash
npm run dev
```

y abrí http://localhost:3000. También podés abrir `public/index.html` directo en el navegador.

## Formulario de contacto

El formulario no necesita backend: al enviarlo arma el mensaje y abre WhatsApp
(`+54 249 437-1168`) con el texto listo para mandar. El número se cambia en
`public/js/main.js` (`WHATSAPP`) y en los links `wa.me` de `public/index.html`.
