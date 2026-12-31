'use client'
import { useEffect } from 'react'

/** Marca a barra com data-rolou quando a página sai do topo; o tamanho muda no CSS de cada página. */
export function Rolagem({ barra }: { barra: string }) {
  useEffect(() => {
    const el = document.querySelector(barra)
    if (!el) return
    const on = () => el.toggleAttribute('data-rolou', window.scrollY > 24)
    on(); window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [barra])
  return null
}
