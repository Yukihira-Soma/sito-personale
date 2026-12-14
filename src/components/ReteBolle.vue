<script setup>
// Menù "a rete": bolle collegate da linee, ogni bolla porta a una pagina.
// Le posizioni x e y sono in percentuale dell'area (0 = sinistra/alto, 100 = destra/basso).
import { RouterLink } from 'vue-router'
import { hobby } from '../data/hobby.js'

// MODIFICA QUI: le bolle fisse. "esterno: true" = link a un altro sito (si apre in una nuova scheda).
const bolleFisse = [
  { id: 'me', testo: 'About Me', link: '/aboutme', x: 50, y: 50, centrale: true },
  { id: 'progetti', testo: 'Progetti', link: '/progetti', x: 25, y: 28 },
  { id: 'github', testo: 'GitHub', link: 'https://github.com/Yukihira-Soma', x: 25, y: 72, esterno: true },
]

// Le bolle degli hobby si creano da sole da src/data/hobby.js, disposte ad arco sulla destra
const angoli = hobby.length === 1 ? [0] : hobby.map((_, i) => -55 + (110 * i) / (hobby.length - 1))
const bolleHobby = hobby.map((h, i) => {
  const rad = (angoli[i] * Math.PI) / 180
  return {
    id: h.id,
    testo: h.etichetta ?? h.titolo,
    link: `/hobby/${h.id}`,
    x: 50 + 32 * Math.cos(rad),
    y: 50 + 34 * Math.sin(rad),
  }
})

const bolle = [...bolleFisse, ...bolleHobby]

// MODIFICA QUI: i collegamenti [da, a]. Ogni hobby è collegato in automatico alla bolla centrale.
const collegamenti = [
  ['me', 'progetti'],
  ['me', 'github'],
  ['progetti', 'github'],
  ...hobby.map(h => ['me', h.id]),
]

// Trasforma i collegamenti in coordinate per le linee
const posizione = Object.fromEntries(bolle.map(b => [b.id, b]))
const linee = collegamenti.map(([da, a]) => ({ da: posizione[da], a: posizione[a] }))
</script>

<template>
  <nav class="rete" aria-label="Mappa del sito">
    <!-- Linee: un SVG che copre tutta l'area, con coordinate da 0 a 100 come le bolle -->
    <svg class="linee" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
      <line
        v-for="(l, i) in linee"
        :key="i"
        :x1="l.da.x" :y1="l.da.y" :x2="l.a.x" :y2="l.a.y"
      />
    </svg>

    <template v-for="(b, i) in bolle" :key="b.id">
      <a
        v-if="b.esterno"
        :href="b.link"
        target="_blank"
        rel="noopener"
        class="bolla"
        :style="{ left: `${b.x}%`, top: `${b.y}%` }"
      >
        <span class="cerchio" :style="{ animationDelay: `${-i * 0.7}s` }">{{ b.testo }}</span>
      </a>
      <RouterLink
        v-else
        :to="b.link"
        class="bolla"
        :class="{ centrale: b.centrale }"
        :style="{ left: `${b.x}%`, top: `${b.y}%` }"
      >
        <span class="cerchio" :style="{ animationDelay: `${-i * 0.7}s` }">{{ b.testo }}</span>
      </RouterLink>
    </template>
  </nav>
</template>

<style scoped>
.rete {
  position: relative;
  aspect-ratio: 1 / 1; /* quadrata quando sta di fianco al testo */
  /* le misure "cqi" sotto sono in % della larghezza della rete, non dello schermo */
  container-type: inline-size;
}

.linee {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}

.linee line {
  stroke: var(--bordo);
  stroke-width: 2;
  vector-effect: non-scaling-stroke; /* spessore uguale anche se l'SVG viene stirato */
}

/* La bolla è centrata sul suo punto x/y */
.bolla {
  position: absolute;
  transform: translate(-50%, -50%);
  text-decoration: none;
}

.cerchio {
  display: flex;
  align-items: center;
  justify-content: center;
  width: clamp(64px, 19cqi, 112px);
  aspect-ratio: 1;
  padding: 8px;
  border-radius: 50%;
  border: 2px solid var(--accento);
  background: var(--sfondo-card);
  color: var(--testo);
  font-weight: 600;
  font-size: clamp(0.68rem, 2.6cqi, 0.95rem);
  text-align: center;
  line-height: 1.2;
  animation: galleggia 6s ease-in-out infinite;
  transition: background 0.2s, color 0.2s, scale 0.2s;
}

.centrale .cerchio {
  width: clamp(84px, 25cqi, 150px);
  background: var(--accento);
  color: var(--sfondo);
  font-family: var(--font-titoli);
  font-size: clamp(0.95rem, 3.6cqi, 1.3rem);
  font-weight: 400;
}

.bolla:hover .cerchio,
.bolla:focus-visible .cerchio {
  scale: 1.08;
  background: var(--accento);
  color: var(--sfondo);
}

/* Movimento leggero su e giù */
@keyframes galleggia {
  0%, 100% { translate: 0 0; }
  50% { translate: 0 -6px; }
}

/* Chi ha chiesto meno animazioni nel sistema non le vede */
@media (prefers-reduced-motion: reduce) {
  .cerchio { animation: none; }
}

/* Tablet: la rete va sotto il testo e usa tutta la larghezza, quindi più bassa */
@media (max-width: 760px) {
  .rete {
    aspect-ratio: 16 / 10;
  }
}

/* Telefono: area più alta che larga, così le bolle non si sovrappongono */
@media (max-width: 640px) {
  .rete {
    aspect-ratio: 3 / 4;
  }

  /* testo più piccolo, così le parole lunghe ("Videogiochi") stanno nel cerchio */
  .cerchio {
    padding: 4px;
    font-size: 0.68rem;
  }
}
</style>
