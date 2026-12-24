<script setup>
import { linkedin } from '../contenido.js'

const { correo } = useRuntimeConfig().public
</script>

<template>
  <footer>
    <div class="ancho">
      <p>Domingo Ugas, Madrid</p>
      <nav aria-label="Enlaces del pie">
        <a v-if="correo" :href="`mailto:${correo}`">{{ correo }}</a>
        <a :href="linkedin">LinkedIn</a>
        <NuxtLink to="/privacidad">Privacidad</NuxtLink>
      </nav>
    </div>
  </footer>
</template>

<style scoped>
footer { background: var(--noche); color: var(--crema); padding-block: 1.6rem; }
.ancho { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: .4rem 2rem; }
nav { display: flex; flex-wrap: wrap; column-gap: 1.6rem; }
a { display: inline-flex; align-items: center; min-height: 44px; }
</style>
