<script setup>
import SectionShell from './SectionShell.vue'
import { journey } from '../data/portfolio'
import { useGithub } from '../composables/useGithub'
import { formatDay } from '../utils/format'

const { summary } = useGithub()
</script>

<template>
  <SectionShell id="trajetoria" title="Trajetória" light :drift="-12">
    <ol class="journey">
      <li v-for="(step, i) in journey" :key="step.year" data-reveal>
        <p class="journey__year" :data-speed="0.12 + i * 0.06">{{ step.year }}</p>
        <p class="journey__text">{{ step.text }}</p>
      </li>
    </ol>
    <p v-if="summary.data?.member_since" class="journey__since">
      Minha conta no GitHub foi criada em {{ formatDay(summary.data.member_since.slice(0, 10)) }}.
    </p>
  </SectionShell>
</template>

<style scoped>
.journey li {
  display: grid;
  align-items: center;
  gap: 0.5rem var(--space-4);
  padding-block: var(--space-3);
  border-top: 1px solid var(--line);
}

.journey li:first-child {
  padding-top: 0;
  border-top: 0;
}

.journey__year {
  font-size: clamp(4rem, 2rem + 9vw, 9rem);
  font-weight: 800;
  font-variation-settings: 'wdth' 75;
  font-variant-numeric: tabular-nums;
  line-height: 0.85;
  color: transparent;
  -webkit-text-stroke: 1.5px var(--accent);
}

.journey__text {
  max-width: 48ch;
  font-size: var(--step-1);
  line-height: 1.45;
}

.journey__since {
  margin-top: var(--space-2);
  padding-top: var(--space-2);
  border-top: 1px solid var(--line);
  color: var(--ink-soft);
  font-size: var(--step--1);
}

@media (min-width: 48rem) {
  .journey li {
    grid-template-columns: 22rem minmax(0, 1fr);
  }
}
</style>
