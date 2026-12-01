<script setup>
// Abertura: a marca "//", um trecho de código sendo digitado e a cortina subindo.
// Aparece só na primeira visita da sessão; clique ou tecla pula.
import { onBeforeUnmount, onMounted, ref } from 'vue'
import gsap from 'gsap'
import { prefersReducedMotion } from '../composables/useMotion'

const emit = defineEmits(['done'])

const KEY = 'intro-vista'
const lines = [
  { n: 1, text: "const arthur = new Dev({ stack: ['Vue', 'Django'] })" },
  { n: 2, text: 'const projeto = await arthur.build(ideia)' },
  { n: 3, text: "deploy(projeto) // ✓ no ar" },
]

const show = ref(false)
const typed = ref(lines.map(() => ''))
const curtain = ref(null)
const mark = ref(null)
const code = ref(null)
let timeline = null
let finished = false

function seen() {
  try {
    return sessionStorage.getItem(KEY) === '1'
  } catch {
    return false
  }
}

function finish() {
  if (finished) return
  finished = true
  try {
    sessionStorage.setItem(KEY, '1')
  } catch {
    // Sem armazenamento: a abertura volta na próxima visita, sem problema.
  }
  document.documentElement.classList.remove('intro-lock')
  emit('done')
}

function skip() {
  if (!timeline || finished) return
  timeline.progress(1)
}

onMounted(() => {
  if (seen() || prefersReducedMotion()) {
    finish()
    return
  }
  show.value = true
  document.documentElement.classList.add('intro-lock')

  requestAnimationFrame(() => {
    const state = { chars: 0 }
    const total = lines.reduce((sum, line) => sum + line.text.length, 0)

    const paint = () => {
      let left = Math.round(state.chars)
      typed.value = lines.map((line) => {
        const take = Math.max(0, Math.min(line.text.length, left))
        left -= line.text.length
        return line.text.slice(0, take)
      })
    }

    timeline = gsap
      .timeline({ onComplete: () => { show.value = false; finish() } })
      .fromTo(mark.value, { scale: 0.6, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 0.5, ease: 'back.out(2)' })
      .to(mark.value, { autoAlpha: 0, y: -20, duration: 0.3, delay: 0.25 })
      .fromTo(code.value, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.2 })
      .to(state, { chars: total, duration: 1.5, ease: 'none', onUpdate: paint })
      .to(curtain.value, { yPercent: -100, duration: 0.9, ease: 'expo.inOut', delay: 0.35 })
  })

  window.addEventListener('keydown', skip)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', skip)
  timeline?.kill()
  document.documentElement.classList.remove('intro-lock')
})
</script>

<template>
  <div v-if="show" ref="curtain" class="intro" aria-hidden="true" @click="skip">
    <span ref="mark" class="intro__mark">//</span>
    <pre ref="code" class="intro__code"><code><span v-for="(line, i) in lines" :key="line.n" class="intro__line"><span class="intro__n">{{ line.n }}</span>{{ typed[i] }}<span v-if="typed[i].length && typed[i].length < line.text.length" class="intro__caret" /></span></code></pre>
    <span class="intro__skip">clique para pular</span>
  </div>
</template>

<style scoped>
.intro {
  position: fixed;
  inset: 0;
  z-index: 200;
  display: grid;
  place-items: center;
  background: var(--night);
  cursor: pointer;
}

.intro__mark {
  position: absolute;
  font-size: clamp(4rem, 10vw, 8rem);
  font-weight: 800;
  font-style: italic;
  font-variation-settings: 'wdth' 75;
  color: #fff;
  letter-spacing: -0.12em;
}

.intro__code {
  visibility: hidden;
  width: min(100% - 2rem, 62rem);
  margin: 0;
  color: #b8c1ff;
  font-family: var(--font-code);
  font-size: clamp(0.85rem, 0.4rem + 1.9vw, 1.9rem);
  line-height: 1.7;
  white-space: pre-wrap;
  word-break: break-word;
}

.intro__line {
  display: block;
  min-height: 1.7em;
}

.intro__n {
  display: inline-block;
  width: 2.2em;
  color: #333a5c;
  user-select: none;
}

.intro__caret {
  display: inline-block;
  width: 0.55em;
  height: 1.1em;
  margin-left: 2px;
  vertical-align: -0.15em;
  background: var(--blue-soft);
}

.intro__skip {
  position: absolute;
  bottom: 1.5rem;
  color: #4a5070;
  font-family: var(--font-code);
  font-size: 0.7rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}
</style>
