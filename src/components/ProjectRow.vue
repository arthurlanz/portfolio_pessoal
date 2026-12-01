<script setup>
import { computed } from 'vue'
import { formatNumber } from '../utils/format'

const props = defineProps({
  project: { type: Object, required: true },
  // Resposta de /github/projects/, para mostrar quantos commits são meus.
  stats: { type: Array, default: () => [] },
})

const repoUrl = (name) => `https://github.com/${name}`

const myCommits = computed(() => {
  const repos = props.project.repos ?? []
  if (!repos.length) return null
  const counts = repos.map(({ name }) => props.stats.find((item) => item.repo.toLowerCase() === name.toLowerCase())?.my_commits)
  return counts.every((count) => typeof count === 'number') ? counts.reduce((sum, count) => sum + count, 0) : null
})
</script>

<template>
  <article class="row" :class="{ 'row--image': project.image }" data-reveal>
    <div class="row__meta">
      <p class="row__year">{{ project.year }}</p>
      <p class="row__kind">{{ project.kind }}</p>
      <p v-if="myCommits !== null" class="row__commits">{{ formatNumber(myCommits) }} commits meus</p>
    </div>

    <div class="row__main">
      <h3 class="row__name">{{ project.name }}</h3>
      <p class="row__summary">{{ project.summary }}</p>
      <p class="row__role"><strong>O que eu fiz:</strong> {{ project.role }}</p>
      <ul v-if="project.highlights?.length" class="row__list">
        <li v-for="item in project.highlights" :key="item">{{ item }}</li>
      </ul>
      <p class="row__stack">{{ project.stack.join(', ') }}</p>
      <p class="row__links">
        <a v-if="project.live" :href="project.live" target="_blank" rel="noopener noreferrer">
          Ver online<span class="visually-hidden"> {{ project.name }} (abre em nova aba)</span>
        </a>
        <a v-for="repo in project.repos ?? []" :key="repo.name" :href="repoUrl(repo.name)" target="_blank" rel="noopener noreferrer">
          {{ repo.label }}<span class="visually-hidden"> de {{ project.name }} no GitHub (abre em nova aba)</span>
        </a>
        <a v-if="project.docs" :href="project.docs" target="_blank" rel="noopener noreferrer">
          Documentação<span class="visually-hidden"> de {{ project.name }} (abre em nova aba)</span>
        </a>
      </p>
    </div>

    <a v-if="project.image && project.live" class="row__shot" :href="project.live" target="_blank" rel="noopener noreferrer" tabindex="-1" aria-hidden="true">
      <img :src="project.image.src" alt="" width="1200" height="675" loading="lazy" data-inner />
    </a>
    <div v-else-if="project.image" class="row__shot">
      <img :src="project.image.src" :alt="project.image.alt" width="1200" height="675" loading="lazy" data-inner />
    </div>
  </article>
</template>

<style scoped>
.row {
  display: grid;
  gap: var(--space-3);
  padding-block: var(--space-4);
  border-top: 1px solid var(--line);
}

.row:first-child {
  padding-top: 0;
  border-top: 0;
}

.row__meta {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 0.25rem 1rem;
}

.row__year {
  font-family: var(--font-code);
  font-size: var(--step--1);
  letter-spacing: 0.12em;
  color: var(--accent);
}

.row__kind,
.row__commits {
  font-family: var(--font-code);
  font-size: 0.72rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--ink-soft);
}

.row__commits {
  padding: 0.15rem 0.55rem;
  border: 1px solid var(--accent);
  border-radius: 999px;
  color: var(--accent);
}

.row__name {
  margin-top: 0.6rem;
  font-size: var(--step-4);
  font-weight: 800;
  line-height: 0.9;
  letter-spacing: -0.02em;
  font-variation-settings: 'wdth' 75;
  text-transform: uppercase;
}

.row__summary {
  margin-top: 0.9rem;
  max-width: 54ch;
}

.row__role {
  margin-top: 0.75rem;
  max-width: 54ch;
  color: var(--ink-soft);
}

.row__role strong {
  color: var(--ink);
  font-weight: 600;
}

.row__list {
  margin-top: 0.6rem;
  max-width: 54ch;
  padding-left: 1.1rem;
  list-style: disc;
  color: var(--ink-soft);
  font-size: var(--step--1);
}

.row__list li + li {
  margin-top: 0.2rem;
}

.row__list li::marker {
  color: var(--accent);
}

.row__stack {
  margin-top: 0.9rem;
  color: var(--ink-soft);
  font-family: var(--font-code);
  font-size: 0.78rem;
}

.row__links {
  display: flex;
  flex-wrap: wrap;
  gap: 0.25rem 1.25rem;
  margin-top: 1rem;
  font-weight: 600;
}

/* Moldura com a imagem andando por dentro (parallax interno). */
.row__shot {
  position: relative;
  display: block;
  width: 100%;
  aspect-ratio: 16 / 10;
  overflow: hidden;
  border: 1px solid var(--line);
  border-radius: var(--radius);
  background: var(--surface);
  transition: transform 0.6s cubic-bezier(0.2, 0.8, 0.2, 1);
}

.row__shot img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: top;
}

a.row__shot:hover {
  transform: scale(0.985) rotate(-0.6deg);
}

@media (min-width: 60rem) {
  .row--image {
    grid-template-columns: minmax(0, 6fr) minmax(0, 5fr);
    grid-template-areas: 'shot meta' 'shot main';
    grid-template-rows: auto 1fr;
    column-gap: var(--space-4);
    align-items: start;
  }

  .row--image .row__shot {
    grid-area: shot;
  }

  .row--image .row__meta {
    grid-area: meta;
  }

  .row--image .row__main {
    grid-area: main;
  }

  .row--image:nth-child(even) {
    grid-template-columns: minmax(0, 5fr) minmax(0, 6fr);
    grid-template-areas: 'meta shot' 'main shot';
  }
}
</style>
