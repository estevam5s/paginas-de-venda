'use client'
import { useEffect, useState } from 'react'
import { ABRIR } from '@/lib/abrir'

/** Um botão só no topo: "Entrar" para quem está de fora, "Painel" para quem já entrou neste navegador. */
export function Entrada({ chave, className }: { chave: string; className?: string }) {
  const [on, setOn] = useState(false)
  useEffect(() => { try { setOn(!!localStorage.getItem(chave)) } catch { /* sem armazenamento */ } }, [chave])
  return <a href={ABRIR} className={className} rel="nofollow">{on ? 'Painel' : 'Entrar'}</a>
}
