<script setup>
import { profile } from '../data/portfolio'

const links = [
  { href: '#sobre', label: 'Sobre' },
  { href: '#projetos', label: 'Projetos', mobile: true },
  { href: '#clientes', label: 'Clientes' },
  { href: '#stack', label: 'Stack' },
  { href: '#trajetoria', label: 'Trajetória' },
  { href: '#contato', label: 'Contato', mobile: true },
]
</script>

<template>
  <!-- mix-blend-mode: difference deixa o menu legível tanto no creme quanto no escuro. -->
  <header class="bar">
    <div class="bar__inner">
      <a class="bar__name" href="#topo">
        <span class="bar__mark" aria-hidden="true">//</span>
        <span>{{ profile.name }}</span>
      </a>
      <nav class="bar__nav" aria-label="Seções">
        <a v-for="link in links" :key="link.href" :href="link.href" :class="{ 'bar__wide': !link.mobile }">{{ link.label }}</a>
      </nav>
    </div>
  </header>
</template>

<style scoped>
.bar {
  position: fixed;
  inset: 0 0 auto;
  z-index: 50;
  color: #fff;
  mix-blend-mode: difference;
}

.bar__inner {
  display: flex;
  align-items: center;
  gap: 0.25rem 1.5rem;
  padding: 1rem var(--gutter);
}

.bar__name {
  display: inline-flex;
  align-items: baseline;
  gap: 0.6rem;
  margin-right: auto;
  color: inherit;
  font-weight: 650;
  font-variation-settings: 'wdth' 85;
  text-decoration: none;
}

.bar__mark {
  font-size: 1.4rem;
  font-weight: 800;
  font-style: italic;
  letter-spacing: -0.12em;
}

.bar__nav {
  display: flex;
  gap: 1rem;
}

/* No celular ficam só os atalhos principais, numa linha só. */
@media (max-width: 47.99rem) {
  .bar__wide {
    display: none;
  }
}

.bar__nav a {
  color: inherit;
  font-size: var(--step--1);
  text-decoration: none;
  white-space: nowrap;
}

.bar__nav a:hover {
  text-decoration: underline;
}

@media (min-width: 48rem) {
  .bar__nav {
    gap: 1.25rem;
  }
}
</style>
