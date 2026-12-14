import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import { hobby } from '../data/hobby.js'

// Elenco delle pagine: indirizzo -> componente.
// Per aggiungere una pagina: crea il file in src/views/, aggiungi una riga qui
// e un <RouterLink> nel menu in App.vue.
const routes = [
  { path: '/', name: 'home', component: HomeView },
  { path: '/aboutme', name: 'aboutme', component: () => import('../views/AboutView.vue') },
  { path: '/progetti', name: 'progetti', component: () => import('../views/ProgettiView.vue') },

  // Una pagina per ogni hobby, creata in automatico da src/data/hobby.js
  ...hobby.map(h => ({ path: `/hobby/${h.id}`, name: `hobby-${h.id}`, component: h.pagina })),

  // Qualsiasi indirizzo sconosciuto torna alla home
  { path: '/:pathMatch(.*)*', redirect: '/' },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  // A ogni cambio pagina torna in cima
  scrollBehavior: () => ({ top: 0 }),
})

export default router
