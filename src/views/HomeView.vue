<script setup>
import { RouterLink } from 'vue-router'
</script>

<template>
  <section class="hero">
    <p class="sopratitolo">Ciao, sono</p>
    <h1>Alessandro Starokon</h1>
    <!--<p class="sottotitolo">Junior Software Developer</p>-->

    <!-- MODIFICA QUI: la tua introduzione -->
    <p class="intro">
      Diplomato in Informatica e Telecomunicazioni, fan di videogiochi e anime, questo è il mio sito web.
    </p>

    <div class="pulsanti">
      <RouterLink to="/aboutme" class="pulsante">Scopri di più su di me</RouterLink>
      <a href="https://github.com/Yukihira-Soma" target="_blank" rel="noopener" class="pulsante secondario">
        GitHub
      </a>
    </div>
  </section>
</template>

<style scoped>
.hero {
  min-height: calc(100vh - 64px - 160px);
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 64px 0;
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

.pulsanti {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 32px;
}
</style>
