<script setup>
import PaginaHobby from '../../components/PaginaHobby.vue'
import Carosello from '../../components/Carosello.vue'

const anime_manga = [
  {
    nome: 'Food Wars',
    descrizione: `Quando qualcuno mi chiede qual è il mio anime preferito, rispondo sempre Food Wars. Non è l'anime più bello, né quello animato meglio, e alcune saghe non sono il massimo. Però, quando cucino per qualcuno, resto in ansia finché non mi dice che quello che ho preparato è buono, e ci rimugino per ore. Non è perché voglio sentirmi dire che è buono: voglio vedere la gente felice mentre mangia, e questo anime racconta proprio questo.`,
    immagini: [
      { src: '/immagini/anime_manga/food_wars1.jpg', alt: 'Copertina di Food Wars' },
      { src: '/immagini/anime_manga/food_wars2.jpg', alt: 'Soma Yukihira' },
    ],
  },
  {
    nome: 'Chobits',
    descrizione: `Ho visto l'anime e mi era piaciuto, poi ho scoperto che il manga aveva un'edizione premium bellissima e l'ho presa. Il manga è decisamente migliore: i disegni sono stupendi e non ha alcune scene aggiunte nell'anime che c'entravano poco. È l'unico manga romantico che ho e lo consiglio, perché credo che la storia sia molto attuale, soprattutto se pensiamo alla situazione in Giappone.`,
    immagini: [
      { src: '/immagini/anime_manga/chobits1.jpg', alt: 'Copertina di Chobits' },
      { src: '/immagini/anime_manga/chobits2.jpg', alt: 'Chi' },
    ],
  },
]
</script>

<template>
  <PaginaHobby titolo="Cultura giapponese">
    <!-- MODIFICA QUI: scrivi liberamente, questa pagina è tutta tua -->
    <p>Ho iniziato a guardare anime in seconda media. In realtà già prima guardavo Doraemon e Pokémon, quindi alla fine li ho guardati per tutta la vita, ma se dovessi dire quando ho iniziato sul serio, direi in quel periodo.
      Il mio interesse per il Giappone è nato con gli anime e spero di poterci andare il prima possibile.</p>
    <article
      v-for="(g, i) in anime_manga"
      :key="i"
      class="anime_manga"
      :class="{ invertito: i % 2 === 0 }"
    >
      <!-- copertine verticali: finestra 4/3 e immagine intera, senza tagli -->
      <Carosello :immagini="g.immagini" formato="4 / 3" intera class="immagini" />
      <div class="testo">
        <h2>{{ g.nome }}</h2>
        <p>{{ g.descrizione }}</p>
      </div>
    </article>
  </PaginaHobby>
</template>

<style scoped>
/* Due colonne: immagini (più larghe) e testo */
.anime_manga {
  display: grid;
  grid-template-columns: 3fr 2fr;
  gap: 32px;
  align-items: center;
  margin-top: 48px;
  padding-top: 32px;
  border-top: 1px solid var(--bordo);
}

/* Zig-zag: nei blocchi invertiti il testo va nella prima colonna */
.anime_manga.invertito {
  grid-template-columns: 2fr 3fr;
}

.anime_manga.invertito .testo {
  order: -1;
}

.anime_manga h2 {
  margin: 0 0 8px;
  font-size: 1.8rem;
}

.immagini {
  margin: 0;
}

/* Telefono: una colonna sola, prima le immagini poi il testo */
@media (max-width: 760px) {
  .anime_manga,
  .anime_manga.invertito {
    grid-template-columns: 1fr;
    gap: 16px;
  }

  .anime_manga.invertito .testo {
    order: 0;
  }
}
</style>