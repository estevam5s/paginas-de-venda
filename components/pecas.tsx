import type { CSSProperties, ReactNode } from 'react'
import { EMAIL, LEGAIS, type Site } from '@/lib/sites'

/** '/_v/abrir' guarda o cookie 'painel' e devolve à raiz, que passa a ser o sistema. */
export const ABRIR = '/_v/abrir'

export function Abrir({ children, className }: { children: ReactNode; className?: string }) {
  return <a href={ABRIR} className={className} rel="nofollow">{children}</a>
}

/** Quem já usa o sistema neste navegador não vê a página de vendas na raiz. '/conhecer' sempre mostra. */
export function JaUsa({ chaves }: { chaves: string[] }) {
  const js = `try{if(location.pathname==='/'&&(${chaves.map((c) => `localStorage.getItem(${JSON.stringify(c)})`).join('||')}||matchMedia('(display-mode: standalone)').matches||/token=/.test(location.hash)))location.replace('${ABRIR}'+location.hash)}catch(e){}`
  return <script dangerouslySetInnerHTML={{ __html: js }} />
}

export function Dados({ s, tipo = 'WebApplication', sistema = 'Navegador' }: { s: Site; tipo?: string; sistema?: string }) {
  const j = { '@context': 'https://schema.org', '@type': tipo, name: s.nome, description: s.descricao, url: `https://${s.host}/`, inLanguage: 'pt-BR', operatingSystem: sistema,
    applicationCategory: 'UtilitiesApplication', author: { '@type': 'Person', name: 'Estevam Souza', url: 'https://www.estevamsouza.com.br' } }
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(j) }} />
}

export const escrever = (assunto: string) => `mailto:${EMAIL}?subject=${encodeURIComponent(assunto)}`

export function LinksLegais() {
  return <>{LEGAIS.map(([h, t]) => <li key={h}><a href={`/legal/${h}`}>{t}</a></li>)}</>
}

const D: Record<string, ReactNode> = {
  seta: <path d="M5 12h14M13 6l6 6-6 6" />,
  sobe: <path d="M7 17 17 7M8 7h9v9" />,
  cpu: <><rect x="6" y="6" width="12" height="12" rx="2" /><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4" /></>,
  disco: <><ellipse cx="12" cy="5.5" rx="8" ry="3" /><path d="M4 5.5v13c0 1.7 3.6 3 8 3s8-1.3 8-3v-13M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" /></>,
  bateria: <><rect x="2" y="7" width="17" height="10" rx="2.5" /><path d="M22 11v2M6 10v4M10 10v4" /></>,
  pasta: <path d="M3 6.5A1.5 1.5 0 0 1 4.500 5H9l2.500 3h8A1.500 1.500 0 0 1 21 9.500v8a1.500 1.500 0 0 1-1.500 1.500h-15A1.500 1.500 0 0 1 3 17.500z" />,
  janela: <><rect x="3" y="4" width="18" height="16" rx="2.500" /><path d="M3 9h18" /></>,
  chave: <><circle cx="8" cy="15" r="4.500" /><path d="m11.500 11.500 8-8M16 7l3 3" /></>,
  tomada: <path d="M9 3v5M15 3v5M6 8h12v3a6 6 0 0 1-12 0zM12 17v4" />,
  terminal: <><rect x="3" y="4" width="18" height="16" rx="2.500" /><path d="m7 9 3 3-3 3M13 15h4" /></>,
  caixa: <path d="m12 3 8.500 4.500v9L12 21l-8.500-4.500v-9zM3.500 7.500 12 12l8.500-4.500M12 12v9" />,
  muro: <path d="M3 6h18v12H3zM3 12h18M9 6v6M15 12v6" />,
  selo: <><circle cx="12" cy="9.500" r="6" /><path d="m8.500 14.500-1.500 7 5-2.500 5 2.500-1.500-7" /></>,
  livro: <path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3zM5 17a3 3 0 0 1 3-3h11" />,
  sino: <path d="M6 16V11a6 6 0 0 1 12 0v5l1.500 2h-15zM10 21h4" />,
  relogio: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3.500 2" /></>,
  carta: <><rect x="3" y="5" width="18" height="14" rx="2.500" /><path d="m4 7 8 6 8-6" /></>,
  mais: <path d="M12 5v14M5 12h14" />,
  certo: <path d="m5 12.500 4.500 4.500L19 7.500" />,
  texto: <path d="M5 6h14M5 12h14M5 18h8" />,
  aspas: <path d="M5 17c3-1 4.500-3 4.500-6V7H4v5h3M15 17c3-1 4.500-3 4.500-6V7H14v5h3" />,
  codigo: <path d="m8 7-5 5 5 5M16 7l5 5-5 5" />,
  folha: <path d="M4 20c0-9 6-15 16-16 0 10-6 15-13 15M4 20c2-5 5-8 9-10" />,
  lapis: <path d="M4 20l1-5L16 4l4 4L9 19z" />,
}

export function Icone({ n, t = 22, style }: { n: string; t?: number; style?: CSSProperties }) {
  return <svg width={t} height={t} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.700" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={style}>{D[n]}</svg>
}
