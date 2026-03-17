import { useEffect, useRef } from 'react'

export function AutoMarquee({ children, speedPxPerSec = 40 }) {
  const ref = useRef(null)
  const wrapRef = useRef(null)

  useEffect(() => {
    const el = ref.current
    const wrap = wrapRef.current
    if (!el || !wrap) return
    let raf = 0
    let last = performance.now()
    function tick(now) {
      const dt = (now - last) / 1000
      last = now
      el.scrollLeft += speedPxPerSec * dt
      if (el.scrollLeft >= wrap.scrollWidth) el.scrollLeft = 0
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [speedPxPerSec])

  return (
    <div ref={ref} className="no-scrollbar overflow-x-auto">
      <div className="flex w-max items-center gap-3">
        <div ref={wrapRef} className="flex w-max items-center gap-3">
          {children}
        </div>
        <div className="flex w-max items-center gap-3">{children}</div>
      </div>
    </div>
  )
}

