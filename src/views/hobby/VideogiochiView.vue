<script setup>
import PaginaHobby from '../../components/PaginaHobby.vue'
import Carosello from '../../components/Carosello.vue'

// MODIFICA QUI: i tuoi giochi preferiti.
// Le immagini vanno in public/immagini/videogiochi/ e si scrivono partendo da /immagini/...
const giochi = [
  {
    nome: 'NieR: Automata',
    descrizione: `È stato il primo gioco che ho scaricato appena finito di montare il PC. Amo tutto di questo gioco: i personaggi, l'OST, il combattimento e l'ambientazione. Ho provato a platinarlo e mi manca solo il boss segreto, ma richiede così tanta preparazione ed è così fastidioso che preferisco fare altro. La storia è bella e alcuni momenti sono molto toccanti.`,
    immagini: [
      { src: '/immagini/videogiochi/nier_automata_screen1.jpg', alt: '2B di spalle' },
      { src: '/immagini/videogiochi/nier_automata_screen2.jpg', alt: '2B e 9S' },
    ],
  },
  {
    nome: 'Kingdom Hearts',
    descrizione: `Questo gioco è meraviglioso. Ci ho sempre voluto giocare fin da piccolo e, quando finalmente l'ho fatto, non sono rimasto affatto deluso. La storia è complicatissima senza un vero motivo, per questo è meglio seguirla in modo superficiale (a meno che tu non voglia davvero capire cosa sta succedendo). Pensandoci bene, questo gioco e NieR: Automata sono molto simili nello stile di gioco, però sono due esperienze completamente diverse.`,
    immagini: [
      { src: '/immagini/videogiochi/kingdom_hearts1.jpg', alt: 'Sora che piange' },
      { src: '/immagini/videogiochi/kingdom_hearts2.jpg', alt: 'Sora con Winnie the Pooh' },
    ],
  },
  {
    nome: 'League of Legends',
    descrizione: `È il gioco a cui gioco di più in assoluto. Ho iniziato nel 2018 solo perché vedevo molte pubblicità su YouTube e da allora ci avrò giocato quasi ogni giorno, a parte alcuni periodi. Se dovessi dare la colpa a qualcosa per i miei voti peggiorati a scuola, la darei a questo gioco.`,
    immagini: [
      { src: '/immagini/videogiochi/league_of_legends.jpg', alt: 'Schermata di League of Legends' },
      { src: '/immagini/videogiochi/Kata_Penta.jpg', alt: 'Pentakill con Katarina' },
    ],
  },
]
</script>

<template>
  <PaginaHobby titolo="Videogiochi">
    <!-- MODIFICA QUI: scrivi liberamente, questa pagina è tutta tua -->
    <p>Ho iniziato a giocare ai videogiochi fin da piccolo. Non ricordo l'età esatta, ma ricordo bene quando andavo dal mio vicino nerd e giocavamo insieme a giochi retrò.
      Credo che la mia passione sia nata lì, in un garage pieno di Lego e console vecchie.
      A 9 anni i miei genitori mi regalarono un Nintendo 3DS (che ho ancora) e da allora non ho più smesso di giocare.</p>

    <!-- Un blocco per ogni gioco: carosello da una parte, testo dall'altra.
    I giochi in posizione pari (i % 2 === 0, cioè il 1°, il 3°...) hanno il testo a sinistra: effetto zig-zag -->
    <article
      v-for="(g, i) in giochi"
      :key="i"
      class="gioco"
      :class="{ invertito: i % 2 === 0 }"
    >
      <Carosello :immagini="g.immagini" class="immagini" />
      <div class="testo">
        <h2>{{ g.nome }}</h2>
        <p>{{ g.descrizione }}</p>
      </div>
    </article>
  </PaginaHobby>
</template>

<style scoped>
/* Due colonne: immagini (più larghe) e testo */
.gioco {
  display: grid;
  grid-template-columns: 3fr 2fr;
  gap: 32px;
  align-items: center;
  margin-top: 48px;
  padding-top: 32px;
  border-top: 1px solid var(--bordo);
}

/* Zig-zag: nei blocchi invertiti il testo va nella prima colonna */
.gioco.invertito {
  grid-template-columns: 2fr 3fr;
}

.gioco.invertito .testo {
  order: -1;
}

.gioco h2 {
  margin: 0 0 8px;
  font-size: 1.8rem;
}

.immagini {
  margin: 0;
}

/* Telefono: una colonna sola, prima le immagini poi il testo */
@media (max-width: 760px) {
  .gioco,
  .gioco.invertito {
    grid-template-columns: 1fr;
    gap: 16px;
  }

  .gioco.invertito .testo {
    order: 0;
  }
}
</style>
