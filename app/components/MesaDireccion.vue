<script setup>
// Mesa vista desde arriba. Cada puesto de la IA es un portátil; la cabecera es del cliente.
const filas = [['Analiza', 'Compara'], ['Resume', 'Calcula'], ['Redacta', 'Propone']]
const puestos = filas.flatMap(([izquierda, derecha], i) => {
  const y = 66 + i * 82
  return [
    { y, texto: izquierda, silla: 14, respaldo: 10, teclado: 84, pantalla: 110, etiqueta: 152 },
    { y, texto: derecha, silla: 334, respaldo: 378, teclado: 290, pantalla: 284, etiqueta: 248 },
  ]
})
</script>

<template>
  <svg
    class="mesa"
    viewBox="0 0 400 430"
    role="img"
    aria-label="Mesa de dirección vista desde arriba. En seis puestos la IA analiza, compara, resume, calcula, redacta y propone. En la cabecera, una persona decide."
  >
    <rect x="70" y="14" width="260" height="336" rx="44" fill="#3f0817" />
    <rect x="70" y="6" width="260" height="336" rx="44" fill="#f7c9b0" />
    <g v-for="(p, i) in puestos" :key="p.texto">
      <rect :x="p.silla" :y="p.y - 29" width="52" height="58" rx="14" fill="#8c2a40" />
      <rect :x="p.respaldo" :y="p.y - 25" width="12" height="50" rx="6" fill="#b2475c" />
      <rect :x="p.teclado" :y="p.y - 23" width="26" height="46" rx="3" fill="#5b1024" />
      <rect class="pantalla" :style="{ '--i': i }" :x="p.pantalla" :y="p.y - 23" width="6" height="46" rx="2" fill="#ff9d6c" />
      <text :x="p.etiqueta" :y="p.y + 5">{{ p.texto }}</text>
    </g>
    <rect x="158" y="284" width="84" height="46" rx="3" fill="#fff" />
    <text x="200" y="312">Decides</text>
    <rect x="138" y="362" width="124" height="90" rx="26" fill="#ff9d6c" />
    <path d="M150 402q-8-54 20-76M250 402q8-54-20-76" fill="none" stroke="#fff" stroke-width="20" stroke-linecap="round" />
    <circle cx="171" cy="325" r="10" fill="#c98662" />
    <circle cx="229" cy="325" r="10" fill="#c98662" />
    <ellipse cx="200" cy="398" rx="62" ry="28" fill="#fff" />
    <circle cx="200" cy="388" r="26" fill="#2a1210" />
  </svg>
</template>

<style scoped>
.mesa { display: block; width: 100%; max-width: 520px; margin-inline: auto; }
text { font: 700 15px 'Figtree Variable', sans-serif; text-anchor: middle; fill: #3c0715; }
@media (prefers-reduced-motion: no-preference) {
  .pantalla { animation: encender .4s calc(.3s + var(--i) * .12s) both; }
  @keyframes encender { from { opacity: 0; } }
}
</style>
