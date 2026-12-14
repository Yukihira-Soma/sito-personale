<script setup>
// MODIFICA QUI: i tuoi progetti. Per aggiungerne uno copia un oggetto e cambia i valori.
// link: indirizzo del repository GitHub (lascia '' se non c'è)
const progetti = [
  {
    nome: 'Sito personale',
    descrizione: 'Questo sito: più pagine, menù a bolle, caroselli di immagini, pubblicato su Azure Static Web Apps.',
    tecnologie: ['Vue 3', 'Vue Router', 'Vite', 'Azure'],
    link: 'https://github.com/Yukihira-Soma/sito-personale',
  },/*
  {
    nome: 'Nome del progetto',
    descrizione: 'Scrivi qui cosa fa il progetto e cosa hai imparato facendolo.',
    tecnologie: ['C#'],
    link: '',
  },*/
]
</script>

<template>
  <section class="pagina">
    <h1>Progetti</h1>
    <!-- MODIFICA QUI: una frase di introduzione -->
    <p>Alcune delle cose che ho programmato.</p>

    <article v-for="p in progetti" :key="p.nome" class="progetto">
      <h2>{{ p.nome }}</h2>
      <p>{{ p.descrizione }}</p>
      <ul class="etichette">
        <li v-for="t in p.tecnologie" :key="t">{{ t }}</li>
      </ul>
      <a v-if="p.link" :href="p.link" target="_blank" rel="noopener">Vedi su GitHub →</a>
    </article>
  </section>
</template>

<style scoped>
.pagina {
  padding: 48px 0;
}

.progetto {
  margin-top: 24px;
  padding: 24px;
  border: 1px solid var(--bordo);
  border-radius: 12px;
  background: var(--sfondo-card);
}

.progetto h2 {
  margin: 0 0 8px;
  font-size: 1.6rem;
}

.etichette {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  padding: 0;
  margin: 12px 0;
  list-style: none;
}

.etichette li {
  padding: 2px 12px;
  border: 1px solid var(--accento);
  border-radius: 999px;
  font-size: 0.85rem;
  color: var(--accento);
}
</style>
