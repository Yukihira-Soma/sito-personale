<script setup>
import PaginaHobby from '../../components/PaginaHobby.vue'

// MODIFICA QUI: i tuoi giochi preferiti
const giochi = [
  { nome: 'Nome del gioco', perche: 'Perché ti è piaciuto.' },
  { nome: 'Nome del gioco', perche: 'Perché ti è piaciuto.' },
  { nome: 'Nome del gioco', perche: 'Perché ti è piaciuto.' },
]
</script>

<template>
  <PaginaHobby titolo="Videogiochi">
    <!-- MODIFICA QUI: scrivi liberamente, questa pagina è tutta tua -->
    <p>Scrivi qui come è nata la tua passione per i videogiochi.</p>

    <h2>I miei preferiti</h2>
    <ul>
      <li v-for="(g, i) in giochi" :key="i">
        <strong>{{ g.nome }}</strong> — {{ g.perche }}
      </li>
    </ul>
  </PaginaHobby>
</template>
