import '@fontsource-variable/playfair-display'
import ChatSistema from '@/components/chat-sistema'
import '@fontsource-variable/figtree'
import '@/app/dominios/dominios.css'
import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { Abrir, Dados, escrever } from '@/components/pecas'
import { meta as base, SITES } from '@/lib/sites'
import { Entrada } from '@/components/entrada'
import { Varal } from './riscos'

export const s = SITES.dominios
export const PEDIDO = escrever('Quero o painel de Domínios')
export const PAGINAS: [string, string][] = [['/recursos', 'Recursos'], ['/consulta', 'Consulta'], ['/vencimento', 'Vencimento'], ['/guia-dns', 'Guia de DNS'], ['/checklist', 'Checklist']]
export function metaPagina(caminho: string, titulo: string, descricao: string): Metadata {
  const m = base(s), url = `https://${s.host}${caminho}`
  return { ...m, title: `${titulo} | Domínios`, description: descricao, alternates: { canonical: url }, openGraph: { ...m.openGraph, title: titulo, description: descricao, url } }
}
export const Seta = () => <svg width="18" height="12" viewBox="0 0 18 12" fill="none" stroke="currentColor" strokeWidth="1.800" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M1 6h15M11.500 1.500 16 6l-4.500 4.500" /></svg>

export function Casca({ children, aqui = '/' }: { children: ReactNode; aqui?: string }) {
  return (
    <div className="dom">
      <Dados s={s} /><a className="pular" href="#conteudo">Ir para o conteúdo</a>
      <header className="d-topo"><div className="d-miolo"><a href="/conhecer" className="d-marca"><img src="/_v/img/dominios.svg" width="36" height="36" alt="" />Domínios</a><nav aria-label="Principal">{PAGINAS.map(([h, t]) => <a key={h} href={h} aria-current={aqui === h ? 'page' : undefined}>{t}</a>)}</nav><Entrada chave="dm-entrou" pergunta="/api/eu" className="d-btn vazio" /><a className="d-btn" href={PEDIDO}>Quero o meu</a><details className="d-menu"><summary aria-label="Menu"><svg width="24" height="24" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" /></svg></summary><div>{PAGINAS.map(([h, t]) => <a key={h} href={h}>{t}</a>)}<Entrada chave="dm-entrou" pergunta="/api/eu" /></div></details></div></header>
      <main id="conteudo">{children}</main>
      <section className="d-fim ciano"><h2>Qual dos seus vence primeiro?</h2><p>Se a resposta demorou, este painel é para você.</p><a href={PEDIDO} className="d-btn redondo">Escrever pedindo o meu</a><Varal /></section>
      <footer className="d-rodape d-miolo"><div><p className="d-tit">Todos os nomes numa tela só.</p><p>Instalado no seu servidor, sob pedido.<br /><a href={PEDIDO}>contato@estevamsouza.com.br</a></p></div><nav aria-label="Páginas"><h3>Páginas</h3><ul>{PAGINAS.map(([h, t]) => <li key={h}><a href={h}>{t}</a></li>)}</ul></nav><nav aria-label="Documentos"><h3>Documentos</h3><ul>{[['termos', 'Termos de uso'], ['privacidade', 'Privacidade'], ['cookies', 'Cookies'], ['lgpd', 'LGPD'], ['seguranca-informacao', 'Segurança'], ['sla', 'Disponibilidade'], ['', 'Todos']].map(([h, t]) => <li key={t}><a href={`/legal${h && `/${h}`}`}>{t}</a></li>)}</ul></nav><p className="d-pe">Feito por <a href="https://www.estevamsouza.com.br">Estevam Souza</a>. Nomes e números das telas são de exemplo.</p></footer>
      <ChatSistema canal="dominios" />
    </div>
  )
}
export const Capa = ({ cor, t, sub, arte, children }: { cor: string; t: string; sub: string; arte?: ReactNode; children?: ReactNode }) => <section className={`d-capa ${cor}`}><div className="d-miolo"><div><h1>{t}</h1><p className="d-lead">{sub}</p>{children}</div>{arte && <div className="d-capa-arte">{arte}</div>}</div></section>
export const Fontes = ({ l }: { l: [string, string][] }) => <p className="d-fontes">Fontes, lidas em 27/12/2026: {l.map(([t, u], i) => <span key={u}>{i > 0 && ', '}<a href={u}>{t}</a></span>)}.</p>
