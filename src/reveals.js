// Static HTML always starts visible. Play each visual's reveal once on entry.
export function observeReveals() {
  const media = window.matchMedia('(prefers-reduced-motion: no-preference)')
  if (!media.matches || !('IntersectionObserver' in window)) return

  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view')
        observer.unobserve(entry.target)
      }
    }
  }, { threshold: 0.12 })

  const visuals = document.querySelectorAll('.case-row, .case-page figure, .site-preview, .acumen-story, .work .section-head')
  for (const visual of visuals) observer.observe(visual)
  return () => observer.disconnect()
}
