<script setup>
import { ref } from 'vue'
import { RouterLink, RouterView } from 'vue-router'

// Voci del menu: per aggiungerne una, aggiungi un oggetto qui
// (e la rotta corrispondente in src/router/index.js)
const menu = [
  { testo: 'Home', link: '/' },
  { testo: 'About Me', link: '/aboutme' },
  { testo: 'Progetti', link: '/progetti' },
]

// Menu aperto/chiuso su telefono
const menuAperto = ref(false)
</script>

<template>
  <header class="header">
    <div class="contenitore header-riga">
      <RouterLink to="/" class="logo" @click="menuAperto = false">MintyIceCream</RouterLink>

      <button
        class="hamburger"
        :aria-expanded="menuAperto"
        aria-label="Apri il menu"
        @click="menuAperto = !menuAperto"
      >
        <span></span><span></span><span></span>
      </button>

      <nav class="nav" :class="{ aperto: menuAperto }">
        <RouterLink
          v-for="voce in menu"
          :key="voce.link"
          :to="voce.link"
          @click="menuAperto = false"
        >
          {{ voce.testo }}
        </RouterLink>
      </nav>
    </div>
  </header>

  <main class="contenitore">
    <RouterView />
  </main>

  <footer class="footer">
    <div class="contenitore">
      © {{ new Date().getFullYear() }} MintyIceCream · Fatto con Vue 3
    </div>
  </footer>
</template>

<style scoped>
.header {
  position: sticky;
  top: 0;
  z-index: 10;
  background: var(--sfondo);
  border-bottom: 1px solid var(--bordo);
}

.header-riga {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 64px;
}

.logo {
  font-family: var(--font-titoli);
  font-size: 1.4rem;
  color: var(--testo);
  text-decoration: none;
}

.nav {
  display: flex;
  gap: 28px;
}

.nav a {
  color: var(--testo-secondario);
  text-decoration: none;
  font-weight: 500;
  padding: 4px 0;
  border-bottom: 2px solid transparent;
  transition: color 0.2s, border-color 0.2s;
}

.nav a:hover {
  color: var(--testo);
}

/* Vue Router aggiunge questa classe al link della pagina attuale */
.nav a.router-link-exact-active {
  color: var(--testo);
  border-bottom-color: var(--accento);
}

.hamburger {
  display: none;
  flex-direction: column;
  gap: 5px;
  background: none;
  border: none;
  padding: 8px;
  cursor: pointer;
}

.hamburger span {
  width: 22px;
  height: 2px;
  background: var(--testo);
}

.footer {
  margin-top: 80px;
  padding: 24px 0;
  border-top: 1px solid var(--bordo);
  color: var(--testo-secondario);
  font-size: 0.9rem;
}

/* Telefono: il menu diventa a tendina */
@media (max-width: 640px) {
  .hamburger {
    display: flex;
  }

  .nav {
    display: none;
    position: absolute;
    top: 64px;
    left: 0;
    right: 0;
    flex-direction: column;
    gap: 0;
    background: var(--sfondo);
    border-bottom: 1px solid var(--bordo);
  }

  .nav.aperto {
    display: flex;
  }

  .nav a {
    padding: 14px 16px;
    border-bottom: none;
  }
}
</style>
