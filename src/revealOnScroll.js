let observer

function reveal(entries, observer) {
  for (const { target, isIntersecting } of entries) {
    if (!isIntersecting) continue
    target.dataset.reveal = 'shown'
    observer.unobserve(target)
  }
}

// A React ref also handles cards mounted later by filters and "Load more".
export function revealOnScroll(element) {
  if (!window.IntersectionObserver || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

  observer ??= new IntersectionObserver(reveal)
  element.dataset.reveal = 'pending'
  observer.observe(element)
  return () => {
    observer.unobserve(element)
    delete element.dataset.reveal
  }
}
