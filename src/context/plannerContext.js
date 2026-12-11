import { createContext, useContext } from 'react'

export const PlannerContext = createContext(null)

/** Plan verisine ve modallara her bileşenden erişmek için */
export function usePlanner() {
  const ctx = useContext(PlannerContext)
  if (!ctx) throw new Error('usePlanner, PlannerProvider içinde kullanılmalı')
  return ctx
}
