/**
 * Layout radice di React Router con ScrollRestoration e outlet annidato.
 * Punto di ingresso strutturale per tutte le route dell'app StackPC.
 */
import { Outlet, ScrollRestoration } from 'react-router'

export function RootLayout() {
  return (
    <>
      <ScrollRestoration />
      <Outlet />
    </>
  )
}
