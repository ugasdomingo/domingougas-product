<script setup>
import { LIMITES, validarContacto } from '../../shared/contacto.js'
import { linkedin } from '../contenido.js'

const datos = reactive({ nombre: '', telefono: '', mensaje: '', consentimiento: false, web: '' })
const errores = ref({})
const estado = ref('listo') // listo | enviando | enviado | fallo
const formulario = useTemplateRef('formulario')
const gracias = useTemplateRef('gracias')

function revisar(campo) {
  if (!datos[campo]) return
  errores.value = { ...errores.value, [campo]: validarContacto(datos).errores[campo] }
}
function limpiar(campo) {
  if (errores.value[campo]) errores.value = { ...errores.value, [campo]: undefined }
}

async function enviar() {
  if (estado.value === 'enviando') return
  const revision = validarContacto(datos)
  errores.value = revision.errores
  if (!revision.valido) {
    await nextTick()
    formulario.value.querySelector('[aria-invalid="true"]')?.focus()
    return
  }
  estado.value = 'enviando'
  try {
    await $fetch('/api/contacto', { method: 'POST', body: { ...datos } })
    estado.value = 'enviado'
    await nextTick()
    gracias.value?.focus()
  } catch {
    estado.value = 'fallo'
  }
}
</script>

<template>
  <div v-if="estado === 'enviado'" ref="gracias" class="gracias" tabindex="-1">
    <h3>Recibido, {{ datos.nombre.trim() }}.</h3>
    <p>Te llamaré al {{ datos.telefono.trim() }}.</p>
  </div>

  <form v-else ref="formulario" method="post" action="/api/contacto" novalidate aria-labelledby="contacto-titulo" @submit.prevent="enviar">
    <div class="campo">
      <label for="nombre">Nombre</label>
      <input
        id="nombre" v-model="datos.nombre" name="nombre" type="text" autocomplete="name" required
        :maxlength="LIMITES.nombre" :aria-invalid="!!errores.nombre" aria-describedby="nombre-error"
        @blur="revisar('nombre')" @input="limpiar('nombre')"
      >
      <p id="nombre-error" class="error">{{ errores.nombre }}</p>
    </div>

    <div class="campo">
      <label for="telefono">Teléfono</label>
      <input
        id="telefono" v-model="datos.telefono" name="telefono" type="tel" autocomplete="tel" required
        :maxlength="LIMITES.telefono" :aria-invalid="!!errores.telefono" aria-describedby="telefono-ayuda telefono-error"
        @blur="revisar('telefono')" @input="limpiar('telefono')"
      >
      <p id="telefono-ayuda" class="ayuda">Con prefijo si no es de España.</p>
      <p id="telefono-error" class="error">{{ errores.telefono }}</p>
    </div>

    <div class="campo">
      <label for="mensaje">¿Qué decisión tienes entre manos? (opcional)</label>
      <textarea
        id="mensaje" v-model="datos.mensaje" name="mensaje" rows="3"
        :maxlength="LIMITES.mensaje" :aria-invalid="!!errores.mensaje" aria-describedby="mensaje-error"
        @input="limpiar('mensaje')"
      />
      <p id="mensaje-error" class="error">{{ errores.mensaje }}</p>
    </div>

    <div class="trampa" aria-hidden="true">
      <label for="web">No rellenes este campo</label>
      <input id="web" v-model="datos.web" name="web" type="text" tabindex="-1" autocomplete="off">
    </div>

    <div class="campo">
      <div class="casilla">
        <input
          id="consentimiento" v-model="datos.consentimiento" name="consentimiento" type="checkbox" required
          :aria-invalid="!!errores.consentimiento" aria-describedby="consentimiento-error"
          @change="limpiar('consentimiento')"
        >
        <label for="consentimiento">Acepto que Domingo Ugas use estos datos para contactarme.</label>
      </div>
      <p id="consentimiento-error" class="error">{{ errores.consentimiento }}</p>
      <p class="ayuda">Lee la <NuxtLink to="/privacidad">política de privacidad</NuxtLink>.</p>
    </div>

    <button class="boton" type="submit" :disabled="estado === 'enviando'">
      {{ estado === 'enviando' ? 'Enviando…' : 'Pedir que me llame' }}
    </button>
    <div role="status">
      <p v-if="estado === 'fallo'" class="fallo">
        No se ha podido enviar. Tus datos siguen aquí: inténtalo otra vez o <a :href="linkedin">escríbeme por LinkedIn</a>.
      </p>
    </div>
  </form>
</template>

<style scoped>
form { display: grid; gap: 1.1rem; }
.campo { display: grid; gap: .35rem; }
label { font-weight: 600; }
input:not([type='checkbox']), textarea {
  width: 100%; min-height: 52px; padding: .75rem .9rem; border: 1px solid #fff; border-radius: 6px;
  background: #fff; color: var(--tinta); font: inherit; resize: vertical;
}
[aria-invalid='true'] { box-shadow: 0 0 0 3px var(--naranja); }
.ayuda { font-size: .94rem; }
.error { color: #ffc3a3; font-weight: 600; }
.error:empty { display: none; }
.casilla { display: flex; align-items: center; gap: .4rem; }
.casilla input { flex: none; width: 24px; height: 24px; margin: 0; accent-color: var(--naranja); }
.casilla label { padding: .7rem .4rem; font-weight: 400; cursor: pointer; }
.boton { justify-self: start; }
.trampa { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
.fallo { padding: .9rem 1rem; border-radius: 6px; background: #fff; color: var(--tinta); }
.gracias { outline-offset: 8px; }
.gracias h3 { font-size: 1.9rem; margin-bottom: .5rem; }
</style>
