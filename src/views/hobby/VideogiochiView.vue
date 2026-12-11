<script setup>
import PaginaHobby from '../../components/PaginaHobby.vue'
import Carosello from '../../components/Carosello.vue'

// MODIFICA QUI: i tuoi giochi preferiti.
// Le immagini vanno in public/immagini/videogiochi/ e si scrivono partendo da /immagini/...
const giochi = [
  {
    nome: 'Nier_Automata',
    descrizione: `È stato il primo gioco che scaricai appena finito di montare il PC, amo tutto di questo gioco, i personaggi, 
    l'ost, il combattimento e l'ambientazione. Ho provato a platinarlo e mi mancherebbe solo il boss segreto, ma richiede così tanta preparazione ed è così fastidioso che preferisco fare altro.
    La storia è bella e alcuni momenti sono molto toccanti.`,
    immagini: [
      { src: '/immagini/videogiochi/nier_automata_screen1.jpg', alt: '2b_di_spalle' },
      { src: '/immagini/videogiochi/nier_automata_screen2.jpg', alt: '2b_9s' },
    ],
  },
  {
    nome: 'Kingdom Hearts',
    descrizione: `Questo gioco è meraviglioso, l'ho sempre voluto giocare da piccolo e quando invece l'ho giocato non ne sono rimasto affatto deluso, la storia è estremamente complicata per nessun motivo per questo è meglio giocarci 
    pensando ad essa in modo superficiale (ovviamente se non vuoi effettivamente sapere cosa sta succedendo), pensandoci bene questo gioco e Nier Automata sono molto simili nello stile di gioco, però sono due esperienze completamente diverse.`,
    immagini: [
      { src: '/immagini/videogiochi/kingdom_hearts1.jpg', alt: 'Sora_piange' },
      { src: '/immagini/videogiochi/kingdom_hearts2.jpg', alt: 'Sora_Winnie_Pooh' },
    ],
  },
  {
    nome: 'League Of Legends',
    descrizione: `È il gioco a cui gioco di più in assoluto, ho iniziato nel 2018 giusto perché vedevo molte pubblicità su 
    YouTube e da allora ci avrò giocato quasi ogni giorno apparte per certi periodi, se dovessi dare la colpa a qualcosa per aver peggiorato i miei voti a scuola, darei la colpa a questo gioco.`,
    immagini: [
      { src: '/immagini/videogiochi/league_of_legends.jpg', alt: 'Descrizione della prima immagine' },
      { src: '/immagini/videogiochi/Kata_Penta.jpg', alt: 'Descrizione della seconda immagine' },
    ],
  },
]
</script>

<template>
  <PaginaHobby titolo="Videogiochi">
    <!-- MODIFICA QUI: scrivi liberamente, questa pagina è tutta tua -->
    <p>Ho iniziato a giocare ai videogiochi fin da piccolo, non ricordo precisamente l'età, 
      ma ho ricordi precisi di come andavo dal mio vicino nerd e giocavamo insieme a giochi retrò.
    Credo che la mia passione sia nata lì, in un garage con vari Lego e console vecchie. 
    A 9 anni i miei genitori mi regalarono un Nintendo 3ds (che ho ancora) e non smisi più di giocare.</p>

    <!-- Un blocco per ogni gioco: carosello da una parte, testo dall'altra.
    I giochi in posizione dispari (i % 2 === 1) hanno il testo a sinistra: effetto zig-zag -->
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
