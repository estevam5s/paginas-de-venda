'use client'
import { useState } from 'react'

/** 8 GB em 512 quadros de 16 MB. */
const DONOS = [['postgres', 118, '#2dd4bf'], ['n8n', 74, '#60a5fa'], ['chatwoot', 61, '#f59e0b'], ['loja-api', 43, '#f472b6'], ['traefik', 12, '#c4b5fd'], ['sistema', 38, '#94a3b8'], ['cache', 121, '#2b3140'], ['livre', 45, '#191d26']] as const
const QUADROS = DONOS.flatMap(([n, q], i) => Array.from({ length: q }, () => i)).slice(0, 512)
const mb = (q: number) => { const v = q * 16; return v >= 1024 ? `${(v / 1024).toFixed(1).replace('.', ',')} GB` : `${v} MB` }
const EXTRA: Record<string, string> = { cache: 'arquivos que o Linux guarda e devolve quando alguém precisar', livre: 'ninguém está usando', sistema: 'o kernel e os serviços do próprio servidor' }

export function Mapa() {
  const [a, setA] = useState(0)
  const [n, q, c] = DONOS[a]
  return (
    <figure className="r-mapa">
      <div className="r-grade" onPointerOver={(e) => { const d = (e.target as HTMLElement).dataset.d; if (d) setA(+d) }} aria-hidden="true">{QUADROS.map((d, i) => <i key={i} data-d={d} data-a={d === a || undefined} style={{ background: DONOS[d][2] }} />)}</div>
      <figcaption><p aria-live="polite"><i style={{ background: c }} /><b>{n}</b><span className="num">{mb(q)}</span>{EXTRA[n] ?? 'contêiner'}</p>
        <div role="group" aria-label="Escolher quem usa a memória">{DONOS.map(([x, , k], i) => <button key={x} type="button" aria-pressed={i === a} onClick={() => setA(i)}><i style={{ background: k }} />{x}</button>)}</div></figcaption>
    </figure>
  )
}
