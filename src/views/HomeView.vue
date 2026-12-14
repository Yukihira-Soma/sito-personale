<script setup>
import ReteBolle from '../components/ReteBolle.vue'
</script>

<template>
  <!-- PC: testo a sinistra e bolle a destra. Telefono: le bolle vanno sotto il testo -->
  <div class="home">
    <section class="hero">
      <p class="sopratitolo">Ciao, sono</p>
      <h1>Alessandro</h1>
      <!--<p class="sottotitolo">Junior Software Developer</p>-->

      <p class="intro">
        Diplomato in Informatica e Telecomunicazioni. Fan di videogiochi e anime: questo è il mio sito web.
      </p>
    </section>

    <!-- Menù a bolle: si modifica in src/components/ReteBolle.vue -->
    <ReteBolle />
  </div>
</template>

<style scoped>
.home {
  display: grid;
  grid-template-columns: 2fr 3fr; /* testo 2 parti, bolle 3 parti */
  gap: 32px;
  align-items: center;
  min-height: calc(100vh - 64px - 90px); /* altezza schermo meno header e footer */
  padding: 32px 0;
}

@media (max-width: 760px) {
  .home {
    grid-template-columns: 1fr;
    min-height: 0;
  }
}

.sopratitolo {
  color: var(--accento);
  font-weight: 600;
  margin: 0;
}

h1 {
  font-size: clamp(2.5rem, 8vw, 4.5rem);
  margin: 8px 0;
}

.sottotitolo {
  font-size: 1.3rem;
  color: var(--testo-secondario);
  margin: 0 0 24px;
}

.intro {
  max-width: 560px;
  font-size: 1.1rem;
}

</style>
