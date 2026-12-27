import type { ReactNode } from 'react'
import './base.css'

export default function Raiz({ children }: { children: ReactNode }) {
  return <html lang="pt-BR" suppressHydrationWarning><body>{children}</body></html>
}
