<script setup>
import PaginaHobby from '../../components/PaginaHobby.vue'
import Carosello from '../../components/Carosello.vue'

const anime_manga = [
  {
    nome: 'Food Wars',
    descrizione: `Quando qualcuno mi chiede: "Qual è il tuo anime preferito?" Io rispondo sempre Food Wars, non è l'anime più bello, nemmeno quello animato meglio e alcune saghe non sono proprio il massimo, però se io cucino per qualcuno e resto in ansia finchè non mi dicono che quello che ho preparato è buono, allora ci rimugino per ore ed ore e non perché voglio sentirmi dire che è buono, ma io voglio vedere gente felice mentre mangia e questo anime spiega proprio quello.`,
    immagini: [
      { src: '/immagini/anime_manga/food_wars1.jpg', alt: 'food_wars' },
      { src: '/immagini/anime_manga/food_wars2.jpg', alt: 'Souma' },
    ],
  },
  {
    nome: 'Chobits',
    descrizione: `Ho visto l'anime e mi era piaciuto, poi ho visto che il manga aveva un edizione premium bellissima e l'ho presa, il manga è definitivamente meglio, i disegni sono stupendi e non ci sono alcune scene aggiunte nell'anime che avevano poco luogo. È l'unico manga romantico che ho e che consiglio, perché credo che la storia sia abbastanza attuale specialmente se pensiamo alla situazione in Giappone.`,
    immagini: [
      { src: '/immagini/anime_manga/chobits1.jpg', alt: 'Chi' },
      { src: '/immagini/anime_manga/chobits2.jpg', alt: 'Chi' },
    ],
  },
]
</script>

<template>
  <PaginaHobby titolo="Cultura giapponese">
    <!-- MODIFICA QUI: scrivi liberamente, questa pagina è tutta tua -->
    <p>Ho iniziato a guardare anime in seconda media, anche se prima guardavo comunque Doraemon e Pokèmon quindi alla fine ho guardato anime per tutta la mia vita, ma se dovessi decidere quando ho iniziato sul serio direi quel periodo lì, 
      il mio interesse per il Giappone è iniziato con gli anime e spero di poterci andare il più presto possibile.</p>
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
}</style>