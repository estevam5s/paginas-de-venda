'use client'
import { useEffect, useState } from 'react'
import { ABRIR } from '@/lib/abrir'

/** Um botão só no topo: "Entrar" para quem está de fora, "Painel" para quem já entrou neste navegador. */
export function Entrada({ chave, pergunta, className }: { chave: string; /** rota que responde { entrou } pela sessão de verdade */ pergunta?: string; className?: string }) {
  const [on, setOn] = useState(false)
  useEffect(() => {
    try { setOn(!!localStorage.getItem(chave)) } catch { /* sem armazenamento */ }
    // a marca do navegador pode estar velha ou nem existir: quem decide é a sessão
    if (pergunta) fetch(pergunta, { credentials: 'same-origin' }).then((r) => (r.ok ? r.json() : null)).then((r) => { if (r) setOn(!!r.entrou) }).catch(() => null)
  }, [chave, pergunta])
  return <a href={ABRIR} className={className} rel="nofollow">{on ? 'Painel' : 'Entrar'}</a>
}
