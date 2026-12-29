import { useSyncExternalStore } from 'react'

// React reads the server snapshot during hydration, then switches to the client
// snapshot automatically. There are no external changes to subscribe to.
const subscribe = () => () => {}

export function useHydrated() {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  )
}
