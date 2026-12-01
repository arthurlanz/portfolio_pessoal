<script setup>
import SectionShell from './SectionShell.vue'
import GithubPanel from './GithubPanel.vue'
import { about } from '../data/portfolio'
</script>

<template>
  <SectionShell id="sobre" title="Sobre" slant="down" :drift="12">
    <div class="about">
      <div class="about__text">
        <p v-for="paragraph in about" :key="paragraph" data-reveal>{{ paragraph }}</p>
      </div>
      <div class="about__panel" data-reveal>
        <GithubPanel />
      </div>
    </div>
  </SectionShell>
</template>

<style scoped>
.about {
  display: grid;
  gap: var(--space-4);
}

.about__text {
  display: grid;
  gap: var(--space-2);
  max-width: 46ch;
  font-size: var(--step-1);
  line-height: 1.5;
}

.about__text p:not(:first-child) {
  color: var(--ink-soft);
  font-size: var(--step-0);
}

@media (min-width: 60rem) {
  .about {
    grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
    align-items: start;
  }
}
</style>
