import { useEffect, useState } from "react";


// `align: true` cale les ticks sur les multiples de `intervalMs`
// (ex. pile au changement de minute pour 60_000).
export default function useNow(intervalMs: number = 1000, { align = false }: { align?: boolean } = {}) {

  const [now, setNow] = useState(() => Date.now())

  useEffect(() => {
    let intervalId: number | undefined
    const tick = () => setNow(Date.now())

    const delay = align ? intervalMs - (Date.now() % intervalMs) : intervalMs
    const timeoutId = window.setTimeout(() => {
      tick()
      intervalId = window.setInterval(tick, intervalMs)
    }, delay)

    return () => {
      window.clearTimeout(timeoutId)
      window.clearInterval(intervalId)
    }
  }, [intervalMs, align])

  return now

}
