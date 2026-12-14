<script setup>
import { RouterLink } from 'vue-router'
// Gli hobby si modificano in src/data/hobby.js
import { hobby } from '../data/hobby.js'

// MODIFICA QUI: i dati della pagina. Il template li mostra da solo con v-for.
const competenze = ['C#', 'Python', 'SQL', 'JavaScript', 'Vue 3', 'HTML/CSS', 'Git']

const contatti = [
  { testo: 'alessandro.youssef77@gmail.com', link: 'mailto:alessandro.youssef77@gmail.com' },
  { testo: 'GitHub', link: 'https://github.com/Yukihira-Soma' },
  { testo: 'LinkedIn', link: 'https://www.linkedin.com/in/alessandro-starokon-1413b8362/'},
]
</script>

<template>
  <section class="pagina">
    <h1>About Me</h1>

    <h2>Chi sono</h2>
    <!-- MODIFICA QUI: i tuoi paragrafi -->
    <p>Ciao, sono Alessandro, ho 20 anni e vivo in Italia. Mi piacciono i videogiochi, gli anime e i manga, cucinare e ascoltare musica.</p>
    <p>Da piccolo sono sempre stato indeciso tra diventare cuoco e diventare programmatore: entrambe le cose mi affascinano per motivi diversi, per questo provo sempre a dedicare un po' di tempo a tutte e due.</p>
    <p>Ho anche una gran voglia di viaggiare e scoprire il mondo. La mia prossima tappa sarà di sicuro il Giappone: è sempre stato il mio sogno e spero di riuscirci presto.</p>

    <h2>Competenze</h2>
    <ul class="etichette">
      <li v-for="c in competenze" :key="c">{{ c }}</li>
    </ul>

    <h2>Hobby e interessi</h2>
    <div class="griglia">
      <!-- Ogni card è un link alla pagina dell'hobby -->
      <RouterLink v-for="h in hobby" :key="h.id" :to="`/hobby/${h.id}`" class="card">
        <h3>{{ h.titolo }}</h3>
        <p>{{ h.anteprima }}</p>
        <span class="scopri">Scopri →</span>
      </RouterLink>
    </div>

    <h2>Contatti</h2>
    <ul class="contatti">
      <li v-for="c in contatti" :key="c.link">
        <a :href="c.link" target="_blank" rel="noopener">{{ c.testo }}</a>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.pagina {
  padding: 48px 0;
  max-width: 760px;
}

h1 {
  font-size: clamp(2.2rem, 6vw, 3.2rem);
  margin: 0 0 16px;
}

h2 {
  margin: 48px 0 16px;
  font-size: 1.8rem;
}

.etichette {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  list-style: none;
  padding: 0;
}

.etichette li {
  padding: 6px 14px;
  border: 1px solid var(--bordo);
  border-radius: 999px;
  background: var(--sfondo-card);
  font-size: 0.95rem;
}

.griglia {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 16px;
}

.card {
  display: block;
  padding: 20px;
  border: 1px solid var(--bordo);
  border-radius: 12px;
  background: var(--sfondo-card);
  color: var(--testo);
  text-decoration: none;
  transition: transform 0.2s, border-color 0.2s, box-shadow 0.2s;
}

/* Effetto al passaggio del mouse: la card si alza leggermente */
.card:hover {
  transform: translateY(-4px);
  border-color: var(--accento);
  box-shadow: 0 8px 24px rgb(0 0 0 / 0.08);
}

.scopri {
  display: inline-block;
  margin-top: 12px;
  color: var(--accento);
  font-weight: 500;
  font-size: 0.9rem;
}

.card h3 {
  margin: 0 0 8px;
  font-size: 1.3rem;
}

.card p {
  margin: 0;
  color: var(--testo-secondario);
}

.contatti {
  list-style: none;
  padding: 0;
}

.contatti li {
  margin-bottom: 8px;
}
</style>
