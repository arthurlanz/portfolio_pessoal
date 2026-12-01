<script setup>
import { profile } from '../data/portfolio'
</script>

<template>
  <section id="topo" class="hero on-light" aria-labelledby="hero-titulo">
    <!-- Camada 1 (mais lenta): o nome gigante atrás da foto. -->
    <div class="hero__words" aria-hidden="true">
      <span class="hero__word" data-drift="-10">Arthur</span>
      <span class="hero__word hero__word--2" data-drift="10">Lanznaster</span>
    </div>

    <!--
      Camada 2: a foto. No desktop vai a versão recortada (fundo transparente),
      que tapa o nome atrás dela. No celular, o fundo branco some no creme com multiply.
    -->
    <div class="hero__photo-wrap" data-speed="-0.12">
      <picture>
        <source media="(min-width: 48rem)" srcset="/images/arthur-recorte.webp" />
        <img
          class="hero__photo"
          src="/images/arthur.webp"
          alt="Arthur Lanznaster, de camiseta bordô, olhando para a câmera."
          width="854"
          height="1067"
          fetchpriority="high"
        />
      </picture>
    </div>

    <!-- Camada 3 (mais rápida): prints de projetos flutuando na frente. -->
    <figure class="polaroid hero__shot hero__shot--a" data-speed="0.45" data-rotate="4" aria-hidden="true">
      <img src="/images/pires.webp" alt="" width="1200" height="675" />
      <figcaption>Pires · TCC · 2026</figcaption>
    </figure>
    <figure class="polaroid hero__shot hero__shot--b" data-speed="0.8" data-rotate="-5" aria-hidden="true">
      <img src="/images/fluxo.webp" alt="" width="1200" height="675" />
      <figcaption>Fluxo · Hackathon</figcaption>
    </figure>

    <div class="container hero__content">
      <div class="hero__left" data-reveal>
        <p class="tag">Dev fullstack · Joinville, SC</p>
        <h1 id="hero-titulo" class="hero__title">{{ profile.headline }}</h1>
      </div>
      <div class="hero__right" data-reveal>
        <p class="hero__lead">{{ profile.lead }}</p>
        <div class="hero__actions">
          <a class="button button--solid" href="#projetos">Ver projetos</a>
          <a class="button button--line" href="#contato">Falar comigo</a>
        </div>
      </div>
    </div>

    <a class="hero__scroll tag" href="#manifesto" aria-label="Rolar para a próxima seção">role ↓</a>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  min-height: 100svh;
  padding-top: 5.5rem;
  background: var(--paper);
  color: var(--ink);
  overflow: hidden;
  isolation: isolate;
}

.hero__words {
  position: absolute;
  inset: 4.5rem 0 auto;
  display: grid;
  justify-items: center;
  pointer-events: none;
}

.hero__word {
  font-size: clamp(5rem, 1rem + 20vw, 21rem);
  font-weight: 800;
  font-variation-settings: 'wdth' 75;
  line-height: 0.78;
  letter-spacing: -0.02em;
  text-transform: uppercase;
  white-space: nowrap;
  color: var(--cream-deep);
}

.hero__photo-wrap {
  position: absolute;
  left: 50%;
  bottom: 0;
  width: min(68vw, 34rem);
  translate: -50% 0;
  z-index: 1;
  /* O blend fica no wrapper: o transform do parallax isolaria o blend se ficasse na imagem. */
  mix-blend-mode: multiply;
}

.hero__photo {
  width: 100%;
  height: auto;
  /* Esconde o canto escuro do estúdio no alto da foto e funde a base na seção seguinte. */
  mask-image:
    linear-gradient(180deg, transparent 0%, transparent 11%, #000 26%, #000 86%, transparent 100%),
    linear-gradient(90deg, transparent 0%, #000 14%, #000 86%, transparent 100%);
  mask-composite: intersect;
}

.hero__shot {
  position: absolute;
  z-index: 2;
  width: clamp(7.5rem, 14vw, 13rem);
}

.hero__shot--a {
  left: 4%;
  top: 30%;
  rotate: -6deg;
}

.hero__shot--b {
  right: 5%;
  top: 20%;
  rotate: 5deg;
}

.hero__content {
  position: relative;
  z-index: 3;
  display: grid;
  align-content: end;
  gap: var(--space-3);
  min-height: calc(100svh - 5.5rem);
  /* Espaço para a diagonal da seção seguinte, que sobe por cima. */
  padding-bottom: calc(var(--slant) + var(--space-3));
}

.hero__title {
  margin-top: 0.75rem;
  max-width: 13ch;
  font-size: var(--step-3);
  font-weight: 750;
  line-height: 0.98;
  letter-spacing: -0.03em;
  font-variation-settings: 'wdth' 80;
  text-wrap: balance;
}

.hero__lead {
  max-width: 34ch;
  font-size: var(--step-0);
  line-height: 1.5;
  color: var(--ink-soft);
}

.hero__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-top: var(--space-2);
}

.hero__scroll {
  position: absolute;
  z-index: 3;
  left: 50%;
  bottom: 1.25rem;
  translate: -50% 0;
  color: var(--ink);
  text-decoration: none;
}

/* No celular a foto fica menor e o texto ganha um fundo para ler bem. */
@media (max-width: 47.99rem) {
  .hero__photo-wrap {
    top: 9.5rem;
    bottom: auto;
    width: 82vw;
  }

  .hero__shot--a {
    top: auto;
    bottom: 48%;
    left: 2%;
  }

  .hero__shot--b {
    top: 26%;
  }

  .hero__content {
    padding-top: 58vh;
  }

  .hero__left,
  .hero__right {
    padding: 1rem;
    background: color-mix(in srgb, var(--paper) 88%, transparent);
    backdrop-filter: blur(6px);
    border-radius: var(--radius);
  }

  .hero__scroll {
    display: none;
  }
}

@media (min-width: 48rem) {
  /* Com o recorte não há fundo para fundir: a foto fica opaca e tapa as letras. */
  .hero__photo-wrap {
    mix-blend-mode: normal;
  }

  .hero__photo {
    mask-image: linear-gradient(180deg, #000 86%, transparent 100%);
  }

  .hero__content {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    align-items: end;
  }

  .hero__left {
    max-width: 22rem;
  }

  .hero__right {
    justify-self: end;
    max-width: 21rem;
  }
}
</style>
