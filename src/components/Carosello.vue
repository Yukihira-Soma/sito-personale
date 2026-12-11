<script setup>
// Carosello di immagini riutilizzabile.
// Uso:  <Carosello :immagini="[{ src: '/immagini/a.jpg', alt: 'Descrizione' }, ...]" />
// Per immagini verticali o di forme diverse:  <Carosello :immagini="..." formato="4 / 3" intera />
import { ref } from 'vue'

const props = defineProps({
  // Ogni immagine è un oggetto { src, alt }
  immagini: { type: Array, required: true },
  // Proporzione della finestra, es. '16 / 9', '4 / 3', '1 / 1'
  formato: { type: String, default: '16 / 9' },
  // true = mostra l'immagine intera (con bordi vuoti) invece di tagliarla per riempire
  intera: { type: Boolean, default: false },
})

// Posizione dell'immagine mostrata (0 = la prima)
const indice = ref(0)

function avanti() {
  // % fa ripartire dalla prima dopo l'ultima
  indice.value = (indice.value + 1) % props.immagini.length
}

function indietro() {
  // + length evita i numeri negativi: dalla prima torna all'ultima
  indice.value = (indice.value - 1 + props.immagini.length) % props.immagini.length
}
</script>

<template>
  <div class="carosello">
    <div class="finestra" :class="{ intera }" :style="{ aspectRatio: formato }">
      <!-- Tutte le immagini stanno in fila; la striscia scorre a sinistra di 100% per ogni immagine -->
      <div class="striscia" :style="{ transform: `translateX(-${indice * 100}%)` }">
        <img
          v-for="img in immagini"
          :key="img.src"
          :src="img.src"
          :alt="img.alt"
          loading="lazy"
        />
      </div>

      <!-- Frecce: solo se c'è più di un'immagine -->
      <template v-if="immagini.length > 1">
        <button class="freccia sinistra" aria-label="Immagine precedente" @click="indietro">‹</button>
        <button class="freccia destra" aria-label="Immagine successiva" @click="avanti">›</button>
      </template>
    </div>

    <!-- Pallini: uno per immagine, quello attivo è pieno -->
    <div v-if="immagini.length > 1" class="pallini">
      <button
        v-for="(img, i) in immagini"
        :key="img.src"
        :class="{ attivo: i === indice }"
        :aria-label="`Vai all'immagine ${i + 1}`"
        @click="indice = i"
      ></button>
    </div>
  </div>
</template>

<style scoped>
.carosello {
  margin: 16px 0;
}

.finestra {
  position: relative;
  overflow: hidden; /* nasconde le immagini fuori dalla finestra */
  border-radius: 12px;
  border: 1px solid var(--bordo);
  /* la proporzione arriva dalla prop "formato" */
  background: var(--sfondo-card);
}

.striscia {
  display: flex;
  height: 100%;
  transition: transform 0.4s ease;
}

.striscia img {
  flex: 0 0 100%;
  width: 100%;
  height: 100%;
  object-fit: cover; /* riempie la finestra tagliando i bordi */
}

/* Con la prop "intera": l'immagine si vede tutta, lo spazio avanzato resta colorato */
.finestra.intera .striscia img {
  object-fit: contain;
}

.freccia {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 40px;
  height: 40px;
  border: none;
  border-radius: 50%;
  background: rgb(0 0 0 / 0.45);
  color: #fff;
  font-size: 1.6rem;
  line-height: 1;
  cursor: pointer;
  transition: background 0.2s;
}

.freccia:hover {
  background: rgb(0 0 0 / 0.7);
}

.sinistra {
  left: 12px;
}

.destra {
  right: 12px;
}

.pallini {
  display: flex;
  justify-content: center;
  gap: 8px;
  margin-top: 10px;
}

.pallini button {
  width: 10px;
  height: 10px;
  padding: 0;
  border: 1px solid var(--accento);
  border-radius: 50%;
  background: transparent;
  cursor: pointer;
}

.pallini button.attivo {
  background: var(--accento);
}
</style>
