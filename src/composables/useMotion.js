// Movimento da página: rolagem suave (Lenis) e parallax com GSAP ScrollTrigger.
// Os componentes só marcam elementos com atributos; tudo é ligado aqui, de uma vez:
//   data-speed="0.3"   desloca no eixo Y enquanto a seção passa (negativo = mais lento que a página)
//   data-drift="-12"   desloca no eixo X, em % da largura do próprio elemento
//   data-rotate="6"    gira até esse ângulo durante a passagem
//   data-inner         imagem que se move dentro da moldura (a moldura precisa de overflow: hidden)
//   data-reveal        sobe e aparece uma vez, ao entrar na tela
//   data-scrub-letters acende letra por letra conforme a rolagem
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

gsap.registerPlugin(ScrollTrigger)

export const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

let lenis = null

export function scrollToTarget(target) {
  const el = typeof target === 'string' ? document.querySelector(target) : target
  if (!el) return
  if (lenis) lenis.scrollTo(el, { offset: 0 })
  else el.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
}

/** Liga a rolagem suave e todos os efeitos. Devolve uma função de limpeza. */
export function startMotion(root = document) {
  if (prefersReducedMotion()) return () => {}

  lenis = new Lenis({ lerp: 0.11, wheelMultiplier: 1 })
  lenis.on('scroll', ScrollTrigger.update)
  const tick = (time) => lenis.raf(time * 1000)
  gsap.ticker.add(tick)
  gsap.ticker.lagSmoothing(0)

  // Âncoras internas (#projetos etc.) passam pelo Lenis para não "pular".
  const onClick = (event) => {
    const link = event.target.closest('a[href^="#"]')
    if (!link) return
    const id = link.getAttribute('href')
    if (id.length < 2 || !document.querySelector(id)) return
    event.preventDefault()
    scrollToTarget(id)
    history.replaceState(null, '', id)
  }
  document.addEventListener('click', onClick)

  const ctx = gsap.context(() => {
    const vh = () => window.innerHeight

    gsap.utils.toArray('[data-speed]', root).forEach((el) => {
      const speed = parseFloat(el.dataset.speed) || 0
      gsap.fromTo(
        el,
        { y: () => speed * vh() * 0.5 },
        {
          y: () => speed * vh() * -0.5,
          ease: 'none',
          scrollTrigger: { trigger: el.closest('section') ?? el, start: 'top bottom', end: 'bottom top', scrub: true, invalidateOnRefresh: true },
        },
      )
    })

    gsap.utils.toArray('[data-drift]', root).forEach((el) => {
      const drift = parseFloat(el.dataset.drift) || 0
      gsap.fromTo(
        el,
        { xPercent: drift * -0.5 },
        {
          xPercent: drift * 0.5,
          ease: 'none',
          scrollTrigger: { trigger: el.closest('section') ?? el, start: 'top bottom', end: 'bottom top', scrub: true },
        },
      )
    })

    gsap.utils.toArray('[data-rotate]', root).forEach((el) => {
      const angle = parseFloat(el.dataset.rotate) || 0
      gsap.fromTo(
        el,
        { rotate: -angle },
        {
          rotate: angle,
          ease: 'none',
          scrollTrigger: { trigger: el.closest('section') ?? el, start: 'top bottom', end: 'bottom top', scrub: true },
        },
      )
    })

    gsap.utils.toArray('[data-inner]', root).forEach((img) => {
      gsap.fromTo(
        img,
        { yPercent: -7, scale: 1.16 },
        {
          yPercent: 7,
          scale: 1.16,
          ease: 'none',
          scrollTrigger: { trigger: img.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
        },
      )
    })

    ScrollTrigger.batch(gsap.utils.toArray('[data-reveal]', root), {
      start: 'top 88%',
      once: true,
      onEnter: (items) =>
        gsap.fromTo(items, { y: 48, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.9, ease: 'power3.out', stagger: 0.08, overwrite: true }),
    })

    gsap.utils.toArray('[data-scrub-letters]', root).forEach((block) => {
      const letters = block.querySelectorAll('.ch')
      gsap.fromTo(
        letters,
        { opacity: 0.14 },
        {
          opacity: 1,
          ease: 'none',
          stagger: 0.05,
          scrollTrigger: { trigger: block, start: 'top 75%', end: 'bottom 45%', scrub: true },
        },
      )
    })
  }, root)

  // Imagens e fontes mudam alturas depois do carregamento; recalcula as posições.
  const refresh = () => ScrollTrigger.refresh()
  window.addEventListener('load', refresh)
  document.fonts?.ready.then(refresh)

  return () => {
    ctx.revert()
    document.removeEventListener('click', onClick)
    window.removeEventListener('load', refresh)
    gsap.ticker.remove(tick)
    lenis?.destroy()
    lenis = null
  }
}

export function pauseScroll(paused) {
  if (!lenis) return
  if (paused) lenis.stop()
  else lenis.start()
}
