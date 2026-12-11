<script setup>
// Cornice comune a tutte le pagine degli hobby: link per tornare indietro e titolo.
// Il contenuto vero lo scrive ogni pagina, e finisce al posto di <slot />.
import { RouterLink } from 'vue-router'

defineProps({
  titolo: { type: String, required: true },
})
</script>

<template>
  <section class="pagina-hobby">
    <RouterLink to="/aboutme" class="indietro">← Torna ad About Me</RouterLink>
    <h1>{{ titolo }}</h1>

    <slot />
  </section>
</template>

<style scoped>
.pagina-hobby {
  padding: 48px 0;
  /* Tutta la larghezza del sito (1000px), per avere spazio per immagini e testo affiancati */
}

.indietro {
  display: inline-block;
  margin-bottom: 16px;
  color: var(--testo-secondario);
  text-decoration: none;
  font-size: 0.95rem;
}

.indietro:hover {
  color: var(--accento);
}

h1 {
  font-size: clamp(2.2rem, 6vw, 3.2rem);
  margin: 0 0 24px;
}

/* :slotted() serve per dare stile al contenuto passato dalla pagina */
:slotted(h2) {
  margin: 40px 0 12px;
  font-size: 1.6rem;
}
</style>
