<script setup>
import { nextTick, onBeforeUnmount } from 'vue'
import IntroScreen from './components/IntroScreen.vue'
import SiteHeader from './components/SiteHeader.vue'
import HeroSection from './components/HeroSection.vue'
import ManifestoSection from './components/ManifestoSection.vue'
import AboutSection from './components/AboutSection.vue'
import ProjectsSection from './components/ProjectsSection.vue'
import ClientWorkSection from './components/ClientWorkSection.vue'
import StackSection from './components/StackSection.vue'
import JourneySection from './components/JourneySection.vue'
import ContactSection from './components/ContactSection.vue'
import SiteFooter from './components/SiteFooter.vue'
import { startMotion } from './composables/useMotion'

let stop = () => {}

// O parallax só começa depois da abertura, quando a página já está na tela.
async function onIntroDone() {
  await nextTick()
  stop = startMotion(document)
  document.documentElement.classList.add('is-ready')
}

onBeforeUnmount(() => stop())
</script>

<template>
  <a class="skip-link" href="#conteudo">Ir para o conteúdo</a>
  <IntroScreen @done="onIntroDone" />
  <SiteHeader />
  <main id="conteudo">
    <HeroSection />
    <ManifestoSection />
    <AboutSection />
    <ProjectsSection />
    <ClientWorkSection />
    <StackSection />
    <JourneySection />
    <ContactSection />
  </main>
  <SiteFooter />
</template>
