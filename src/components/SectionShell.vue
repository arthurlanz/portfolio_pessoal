<script setup>
defineProps({
  id: { type: String, required: true },
  // Título completo, para leitores de tela e para o índice.
  title: { type: String, required: true },
  // Palavra gigante que aparece na tela (se vazia, usa o título).
  word: { type: String, default: '' },
  intro: { type: String, default: '' },
  light: { type: Boolean, default: false },
  // Direção do corte diagonal no topo: 'up', 'down' ou '' (sem corte).
  slant: { type: String, default: 'up' },
  drift: { type: Number, default: -14 },
})
</script>

<template>
  <section
    :id="id"
    class="shell"
    :class="{ 'on-light': light, slant: slant, 'slant--rev': slant === 'down' }"
    :aria-labelledby="`${id}-titulo`"
  >
    <header class="shell__head">
      <h2 :id="`${id}-titulo`" class="visually-hidden">{{ title }}</h2>
      <span class="mega shell__word" aria-hidden="true" :data-drift="drift">{{ word || title }}</span>
      <div v-if="intro || $slots.aside" class="container shell__intro-row">
        <p v-if="intro" class="shell__intro" data-reveal>{{ intro }}</p>
        <slot name="aside" />
      </div>
    </header>
    <div class="container shell__body">
      <slot />
    </div>
  </section>
</template>

<style scoped>
.shell {
  padding-bottom: var(--space-5);
  background: var(--paper);
  color: var(--ink);
}

.shell:not(.slant) {
  padding-top: var(--space-5);
}

.shell__head {
  overflow: hidden;
  padding-top: 0.35em;
}

.shell__word {
  padding-left: var(--gutter);
}

.shell__intro-row {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: var(--space-2);
  margin-top: var(--space-3);
}

.shell__intro {
  max-width: 38ch;
  color: var(--ink-soft);
  font-size: var(--step-0);
  line-height: 1.55;
}

.shell__body {
  margin-top: var(--space-4);
}
</style>
