<script setup>
import { descripcion, linkedin, preguntas, servicios, temas, titulo } from '../contenido.js'

const { siteUrl } = useRuntimeConfig().public
useSeoMeta({
  title: titulo,
  description: descripcion,
  ogTitle: titulo,
  ogDescription: descripcion,
  ogType: 'website',
  ogLocale: 'es_ES',
  ogUrl: siteUrl,
  ogImage: `${siteUrl}/portada.png`,
  ogImageWidth: 1200,
  ogImageHeight: 630,
  ogImageAlt: 'La IA se sienta a la mesa. La diriges tú.',
  twitterCard: 'summary_large_image',
})
const esquema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person', '@id': `${siteUrl}/#domingo`, name: 'Domingo Ugas', url: siteUrl,
      image: `${siteUrl}/domingo-ugas.webp`, sameAs: [linkedin],
      jobTitle: 'Asesor y formador en dirección de negocios con IA',
      address: { '@type': 'PostalAddress', addressLocality: 'Madrid', addressCountry: 'ES' },
    },
    {
      '@type': 'WebSite', '@id': `${siteUrl}/#web`, url: siteUrl, name: 'Domingo Ugas',
      description: descripcion, inLanguage: 'es', publisher: { '@id': `${siteUrl}/#domingo` },
    },
    {
      '@type': 'FAQPage', '@id': `${siteUrl}/#preguntas`,
      mainEntity: preguntas.map(({ p, r }) => ({ '@type': 'Question', name: p, acceptedAnswer: { '@type': 'Answer', text: r } })),
    },
  ],
}
useHead({
  link: [{ rel: 'canonical', href: siteUrl }],
  script: [{ type: 'application/ld+json', innerHTML: JSON.stringify(esquema).replace(/</g, '\\u003c') }],
})
</script>

<template>
  <div>
    <a class="saltar" href="#contenido">Saltar al contenido</a>

    <header class="cabecera">
      <div class="ancho">
        <span class="nombre">Domingo Ugas</span>
        <nav aria-label="Principal">
          <a href="#temas">Temas</a>
          <a href="#servicios">Servicios</a>
          <a href="#sobre-mi">Sobre mí</a>
          <a class="contacto-corto" href="#contacto">Contacto</a>
        </nav>
      </div>
    </header>

    <main id="contenido" tabindex="-1">
      <div class="portada">
        <div class="ancho entrada">
          <div class="mensaje">
            <h1>La IA se sienta a la mesa. <span>La diriges tú.</span></h1>
            <p>Asesoría y formación para CEOs, directores generales y autónomos que quieren dirigir su negocio con IA sin cederle las decisiones.</p>
            <a class="boton" href="#contacto">Cuéntame tu caso</a>
          </div>
          <MesaDireccion />
        </div>
      </div>

      <section id="temas" class="temas" aria-labelledby="temas-titulo">
        <div class="orden">
          <h2 id="temas-titulo">Orden del día</h2>
          <p>Cuatro preguntas que conviene resolver antes de dejar que la IA influya en tu negocio. Las trabajamos con tus casos.</p>
          <ol>
            <li v-for="t in temas" :key="t.pregunta">
              <h3>{{ t.pregunta }}</h3>
              <p>{{ t.texto }}</p>
            </li>
          </ol>
        </div>
      </section>

      <section id="servicios" class="ancho servicios" aria-labelledby="servicios-titulo">
        <h2 id="servicios-titulo">Dos maneras de trabajar conmigo</h2>
        <div class="pareja">
          <article v-for="s in servicios" :key="s.nombre">
            <h3>{{ s.nombre }}</h3>
            <p class="para">{{ s.para }}</p>
            <p>{{ s.texto }}</p>
            <a class="boton" href="#contacto">{{ s.accion }}</a>
          </article>
        </div>
      </section>

      <section id="sobre-mi" class="sobre" aria-labelledby="sobre-titulo">
        <div class="ancho">
          <img src="/domingo-ugas.webp" width="480" height="600" loading="lazy" alt="Domingo Ugas">
          <div>
            <h2 id="sobre-titulo">Vengo del negocio y construyo con IA</h2>
            <p>Soy Domingo Ugas. Empecé en administración, marketing y auditoría. Después aprendí a programar, y hoy trabajo en productos digitales e inteligencia artificial en DigiNode.</p>
            <p>Por eso puedo sentarme a los dos lados de la mesa: entiendo lo que te preocupa como responsable de un negocio y sé lo que estas herramientas hacen bien, lo que hacen mal y lo que solo prometen.</p>
            <p><a :href="linkedin">Mi trayectoria en LinkedIn</a></p>
          </div>
        </div>
      </section>

      <section class="ancho preguntas" aria-labelledby="preguntas-titulo">
        <h2 id="preguntas-titulo">Antes de escribirme</h2>
        <div>
          <details v-for="q in preguntas" :key="q.p">
            <summary>{{ q.p }}</summary>
            <p>{{ q.r }}</p>
          </details>
        </div>
      </section>

      <section id="contacto" class="contacto" aria-labelledby="contacto-titulo">
        <div class="ancho">
          <div class="mensaje">
            <h2 id="contacto-titulo">Cuéntame qué tienes que decidir</h2>
            <p>Déjame tu teléfono y te llamo. En la primera conversación vemos si puedo ayudarte; si no, te lo digo.</p>
          </div>
          <FormularioContacto />
        </div>
      </section>
    </main>

    <PieWeb />
  </div>
</template>
