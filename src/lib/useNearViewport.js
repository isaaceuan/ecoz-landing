import { useEffect, useRef, useState } from 'react'

// En conexiones lentas el lazy loading nativo puede anticipar varios miles de píxeles.
export function useNearViewport() {
  const ref = useRef(null)
  const [ready, setReady] = useState(() => !('IntersectionObserver' in window))

  useEffect(() => {
    if (ready) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setReady(true)
        observer.disconnect()
      }
    }, { rootMargin: '700px 0px' })
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [ready])

  return [ref, ready]
}
