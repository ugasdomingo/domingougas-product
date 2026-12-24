# Web de Domingo Ugas

Web de la marca personal: asesoría y formación para dirigir un negocio con IA. Hecha con Nuxt; las páginas se generan como HTML estático y el formulario guarda los contactos en MongoDB Atlas.

## Uso

Requiere Node 22.

```sh
npm install
npm run dev      # desarrollo
npm test         # reglas del formulario
npm run build    # compilación
```

## Dónde está cada cosa

- `app/contenido.js`: textos de temas, servicios y preguntas.
- `app/pages/`: portada y política de privacidad.
- `shared/contacto.js`: validación, común al navegador y al servidor.
- `server/api/contacto.post.ts`: guarda cada contacto en `marca_personal.contactos`.

## Variables de entorno

Están en `.env.example`. Sin `NUXT_MONGODB_URI`, el formulario no guarda nada y remite a LinkedIn.

## Pendiente antes de publicar

- NIF, domicilio y correo en la política de privacidad (`app/pages/privacidad.vue`).
- Nombre definitivo de la formación.
