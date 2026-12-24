<script setup>
const { correo } = useRuntimeConfig().public
useSeoMeta({ title: 'Privacidad | Domingo Ugas', description: 'Qué datos recoge esta web y para qué se usan.', robots: 'noindex' })
</script>

<template>
  <div>
    <main class="texto">
      <NuxtLink to="/">Volver a la portada</NuxtLink>
      <h1>Política de privacidad</h1>
      <!-- PROVISIONAL: faltan NIF, domicilio y correo. Domingo debe revisarla antes de publicar. -->
      <p class="aviso">Borrador. Falta completar el NIF, el domicilio y el correo del responsable.</p>
      <h2>Responsable</h2>
      <p>Domingo Ugas.<template v-if="correo"> Correo: <a :href="`mailto:${correo}`">{{ correo }}</a>.</template></p>
      <h2>Qué datos se recogen y para qué</h2>
      <p>El nombre, el teléfono y el mensaje que escribes en el formulario. Se usan solo para responderte y hablar del servicio por el que preguntas. No se usan para enviarte publicidad.</p>
      <h2>Base legal</h2>
      <p>Tu consentimiento, que das al marcar la casilla del formulario. Puedes retirarlo cuando quieras.</p>
      <h2>Quién los trata</h2>
      <p>Los datos se guardan en MongoDB Atlas y la web se aloja en Vercel, que actúan como proveedores. No se venden ni se ceden a otras empresas, salvo obligación legal.</p>
      <h2>Cuánto tiempo se guardan</h2>
      <p>Hasta 12 meses después del último contacto, o antes si pides que se borren.</p>
      <h2>Tus derechos</h2>
      <p>Puedes pedir al responsable acceso, corrección, borrado, oposición, limitación o portabilidad. También puedes reclamar ante la <a href="https://www.aepd.es">Agencia Española de Protección de Datos</a>.</p>
      <h2>Cookies</h2>
      <p>Esta web no usa cookies de seguimiento ni herramientas de analítica.</p>
    </main>
    <PieWeb />
  </div>
</template>

<style scoped>
.texto { max-width: 68ch; margin-inline: auto; padding: 1rem 1.25rem 4rem; }
.texto > a { display: inline-flex; align-items: center; min-height: 44px; }
h1 { font-size: clamp(2rem, 5vw, 3rem); margin: 1rem 0; }
h2 { font-size: 1.35rem; margin: 2rem 0 .4rem; }
.aviso { padding: .9rem 1rem; background: var(--mesa); border-radius: 6px; }
</style>
