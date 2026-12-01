<script setup>
// Frase em fonte pontilhada que acende com a rolagem, com prints passando em velocidades diferentes.
const phrase = 'Prefiro projetos que chegam ao ar.'
const words = phrase.split(' ')

const shots = [
  { src: '/images/brookie.webp', label: 'Brookiê', cls: 'm1', speed: 1.1, rotate: -8 },
  { src: '/images/joinville.webp', label: 'Join-Ville', cls: 'm2', speed: 0.55, rotate: 6 },
  { src: '/images/ramon.webp', label: 'Ramon Autopeças', cls: 'm3', speed: 1.4, rotate: 5 },
  { src: '/images/sededomedo.webp', label: 'Sede do Medo', cls: 'm4', speed: 0.8, rotate: -4 },
]
</script>

<template>
  <section id="manifesto" class="manifesto slant" aria-label="Manifesto">
    <div class="manifesto__sticky">
      <p class="tag manifesto__tag">quase tudo aqui tem endereço público</p>
      <p class="manifesto__text" data-scrub-letters>
        <template v-for="(word, w) in words" :key="w">
          <span class="manifesto__word"><span v-for="(ch, c) in word" :key="c" class="ch">{{ ch }}</span></span>{{ ' ' }}
        </template>
      </p>
    </div>

    <figure
      v-for="shot in shots"
      :key="shot.src"
      class="polaroid manifesto__shot"
      :class="shot.cls"
      :data-speed="shot.speed"
      :data-rotate="shot.rotate"
      aria-hidden="true"
    >
      <img :src="shot.src" alt="" width="1200" height="675" loading="lazy" />
      <figcaption>{{ shot.label }}</figcaption>
    </figure>
  </section>
</template>

<style scoped>
.manifesto {
  position: relative;
  min-height: 135vh;
  padding-bottom: var(--space-5);
  background:
    radial-gradient(60% 50% at 50% 40%, #121a52 0%, transparent 70%),
    var(--navy);
  color: #dfe3ff;
  overflow: hidden;
}

.manifesto__sticky {
  position: sticky;
  top: 22vh;
  z-index: 1;
  display: grid;
  justify-items: center;
  padding-inline: var(--gutter);
  text-align: center;
}

.manifesto__tag {
  color: #6f78b8;
}

.manifesto__text {
  margin-top: var(--space-2);
  max-width: 12ch;
  font-family: var(--font-dot);
  font-size: clamp(2.8rem, 1rem + 8vw, 8.5rem);
  font-weight: 900;
  line-height: 0.95;
  text-transform: uppercase;
  text-shadow: 0 0 24px rgb(125 139 255 / 0.35);
}

@media (max-width: 47.99rem) {
  .manifesto {
    min-height: 105vh;
  }

  .manifesto__sticky {
    top: 16vh;
  }
}

.manifesto__word {
  display: inline-block;
  white-space: nowrap;
}

.manifesto__shot {
  position: absolute;
  z-index: 2;
  width: clamp(8.5rem, 20vw, 17rem);
}

.m1 {
  left: 6%;
  top: 35%;
}

.m2 {
  right: 7%;
  top: 22%;
}

.m3 {
  right: 14%;
  top: 70%;
}

.m4 {
  left: 16%;
  top: 78%;
}
</style>
