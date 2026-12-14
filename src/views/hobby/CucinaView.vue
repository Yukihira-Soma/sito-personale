<script setup>
import PaginaHobby from '../../components/PaginaHobby.vue'
import Carosello from '../../components/Carosello.vue'

const cucina = [
  {
    nome: 'Carbonara',
    descrizione: `La carbonara è, insieme al risotto, il mio piatto preferito da preparare: per riuscire a mantecarla come faccio adesso ho dovuto fallire 20 volte, con la crema che si cuoceva e diventava una frittata. Adoro le ricette che mettono alla prova la tecnica e la carbonara è il punto di partenza perfetto: non è difficile da fare, ma si può sempre migliorare, ed è per questo che la amo.`,
    immagini: [
      { src: '/immagini/cucina/carbonara.jpg', alt: 'carbonara' }
    ],
  },
]
</script>

<template>
  <PaginaHobby titolo="Cucina">
    <!-- MODIFICA QUI: scrivi liberamente, questa pagina è tutta tua -->
    <p>In questa pagina racconto quali piatti mi piace cucinare e perché. Non metterò ricette, a meno che non siano piatti inventati da me.</p>

    <article
      v-for="(g, i) in cucina"
      :key="i"
      class="cucina"
      :class="{ invertito: i % 2 === 0 }"
    >
      <!-- finestra 4/3 e immagine intera, senza tagli -->
      <Carosello :immagini="g.immagini" formato="4 / 3" intera class="immagini" />
      <div class="testo">
        <h2>{{ g.nome }}</h2>
        <p>{{ g.descrizione }}</p>
      </div>
    </article>
  </PaginaHobby>
</template>

<style>
.cucina {
  display: grid;
  grid-template-columns: 3fr 2fr;
  gap: 32px;
  align-items: center;
  margin-top: 48px;
  padding-top: 32px;
  border-top: 1px solid var(--bordo);
}

/* Zig-zag: nei blocchi invertiti il testo va nella prima colonna */
.cucina.invertito {
  grid-template-columns: 2fr 3fr;
}

.cucina.invertito .testo {
  order: -1;
}

.cucina h2 {
  margin: 0 0 8px;
  font-size: 1.8rem;
}

.immagini {
  margin: 0;
}

/* Telefono: una colonna sola, prima le immagini poi il testo */
@media (max-width: 760px) {
  .cucina,
  .cucina.invertito {
    grid-template-columns: 1fr;
    gap: 16px;
  }

  .cucina.invertito .testo {
    order: 0;
  }
}
</style>
