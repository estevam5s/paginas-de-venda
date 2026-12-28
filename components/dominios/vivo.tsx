'use client'
import { useEffect, useRef, useState } from 'react'
import { consultar, FINAIS, lembrete, limpar, type Falha, type Ficha } from '@/lib/consulta'

const data = (d: Date) => d.toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric' })
export function Consulta() {
  const [t, setT] = useState(''); const [r, setR] = useState<Ficha | Falha | null>(null); const [indo, setIndo] = useState(false); const vez = useRef(0)
  const buscar = async (x: string) => { const n = ++vez.current; setIndo(true); setR(null); const v = await consultar(x); if (n === vez.current) { setR(v); setIndo(false) } }
  useEffect(() => { const d = decodeURIComponent(location.hash.slice(1)); if (d) { setT(d); buscar(d) } }, [])
  const baixar = (f: Ficha) => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([lembrete(f.nome, f.vence!)], { type: 'text/calendar' })); a.download = `renovar-${f.nome}.ics`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000) }
  return (
    <div className="d-consulta">
      <form className="d-campo" onSubmit={(e) => { e.preventDefault(); const n = limpar(t); if (n) history.replaceState(null, '', `#${n}`); buscar(t) }}><label className="pular" htmlFor="nome">Domínio</label><input id="nome" value={t} onChange={(e) => setT(e.target.value)} placeholder="seudominio.com.br" autoCapitalize="none" autoCorrect="off" spellCheck={false} inputMode="url" required /><button disabled={indo}>{indo ? 'Lendo...' : 'Consultar'}</button></form>
      <div aria-live="polite">
        {r && 'erro' in r && <p className="d-aviso">{{ formato: 'Isso não parece um domínio. Escreva algo como padaria.com.br.', final: `Esta consulta lê nomes terminados em .${FINAIS.join(', .')}. Para os outros, use a página da ICANN, lookup.icann.org.`, livre: `${r.nome} não aparece no registro. Pode estar livre, mas confirme no registrador.`, rede: 'O registro não respondeu agora. Espere um minuto e tente de novo.' }[r.erro]}</p>}
        {r && !('erro' in r) && <article className="d-ficha"><header><div><h2>{r.nome}</h2><p>{r.vence ? `Vence em ${data(r.vence)}` : 'O registro não informa a data de vencimento deste nome.'}</p></div>{r.dias !== null && <p className="d-dias" data-e={r.dias < 0 ? 'ruim' : r.dias <= 30 ? 'perto' : 'ok'}><b>{Math.abs(r.dias)}</b>{r.dias < 0 ? 'dias vencido' : r.dias === 1 ? 'dia' : 'dias'}</p>}</header>
          <dl className="d-dados">{r.criado && <div><dt>Registrado em</dt><dd>{data(r.criado)}</dd></div>}<div><dt>DNS</dt><dd>{r.provedor}</dd></div><div><dt>Servidores</dt><dd>{r.ns.join(', ') || 'nenhum'}</dd></div></dl>
          <ul className="d-itens">{r.itens.map((i) => <li key={i.t} data-ok={i.ok}><b>{i.t}</b><span>{i.d}</span><em>{i.ok ? 'tem' : 'não tem'}</em></li>)}</ul>
          {r.vence && r.dias! > 1 && <button className="d-btn" onClick={() => baixar(r)}>Pôr lembrete no meu calendário</button>}</article>}
      </div>
      <p className="d-nota">O nome vai do seu navegador direto ao registro oficial e ao DNS público do Google. Não passa por este site e não fica guardado aqui. Dados do titular não são mostrados.</p>
    </div>
  )
}
export const Atalho = () => <form className="d-campo" onSubmit={(e) => { e.preventDefault(); const v = String(new FormData(e.currentTarget).get('d')); location.href = `/consulta#${encodeURIComponent(limpar(v) || v)}` }}><label className="pular" htmlFor="d">Seu domínio</label><input id="d" name="d" placeholder="seudominio.com.br" autoCapitalize="none" autoCorrect="off" spellCheck={false} inputMode="url" required /><button>Ver quando vence</button></form>

const ABAS = ['Vencimentos', 'Subdomínios', 'Certificados', 'Zona DNS'] as const
const TXT: Record<string, [string, string]> = {
  Vencimentos: ['O próximo a vencer fica em cima', 'Cada nome traz registrador, custo por ano e se a renovação é automática. A soma mostra quanto todos custam.'],
  Subdomínios: ['O esquecido aparece', 'A cada meia hora cada nome é resolvido e aberto. O que não responde ou ficou sem DNS muda de cor.'],
  Certificados: ['Cadeado também vence', 'A validade é lida do próprio certificado do site, e não da data em que alguém achou que renovou.'],
  'Zona DNS': ['Mude o registro ali mesmo', 'Com um token só daquela zona da Cloudflare, você cria e altera registros. Cada mudança fica escrita no histórico.'],
}
const LIN: Record<string, [string, string, string, string][]> = {
  Vencimentos: [['padariadobairro.com.br', 'Registro.br', '19 dias', 'perto'], ['studio-lima.com', 'Cloudflare', '74 dias', 'ok'], ['oficinaverde.app', 'Porkbun', '201 dias', 'ok'], ['clinicasol.com.br', 'Registro.br', '262 dias', 'ok']],
  Subdomínios: [['www', '142 ms', '200', 'ok'], ['api', '8 ms', '502', 'ruim'], ['blog', '388 ms', '200', 'ok'], ['antigo', 'não aponta', 'sem DNS', 'ruim']],
  Certificados: [['blog', "Let's Encrypt", '9 dias', 'perto'], ['www', "Let's Encrypt", '71 dias', 'ok'], ['loja', "Let's Encrypt", '71 dias', 'ok'], ['api', "Let's Encrypt", '71 dias', 'ok']],
  'Zona DNS': [['A', '@', '203.0.113.20', ''], ['CNAME', 'www', '@', ''], ['MX', '@', 'mail.exemplo.com', ''], ['TXT', '@', 'v=spf1 -all', '']],
}
export function Abas() {
  const [a, setA] = useState<string>(ABAS[0])
  return (
    <><div className="d-abas" role="group" aria-label="Telas do painel">{ABAS.map((x) => <button key={x} aria-pressed={x === a} onClick={() => setA(x)}>{x}</button>)}</div>
      <div className="d-dupla"><div className="d-txt" aria-live="polite"><h3>{TXT[a][0]}</h3><p>{TXT[a][1]}</p><a href="/recursos">Ver todos os recursos</a></div>
        <div className="d-mock" role="img" aria-label={`Exemplo da tela ${a}`}><aside><img src="/_v/img/dominios.svg" width="44" height="44" alt="" />{ABAS.map((x) => <span key={x} data-on={x === a}>{x}</span>)}</aside><div><p className="d-mock-t">{a}</p><div className="d-mini">{(a === 'Zona DNS' ? [['4', 'registros'], ['1', 'zona'], ['auto', 'TTL']] : [['6', 'domínios'], ['23', 'subdomínios'], ['2', 'pedem ação']]).map(([n, t]) => <span key={t}><b>{n}</b>{t}</span>)}</div><ul>{LIN[a].map(([x, y, z, e]) => <li key={x + y + z}><b>{x}</b><span>{y}</span><em data-e={e}>{z}</em></li>)}</ul></div></div></div></>
  )
}
export function Marcaveis({ grupos }: { grupos: [string, string[]][] }) {
  const [m, setM] = useState<string[]>([]); const total = grupos.flatMap(([, l]) => l).length
  useEffect(() => { try { setM(JSON.parse(localStorage.getItem('dm-checklist') ?? '[]')) } catch { /* sem armazenamento */ } }, [])
  const troca = (x: string) => setM((v) => { const n = v.includes(x) ? v.filter((y) => y !== x) : [...v, x]; try { localStorage.setItem('dm-checklist', JSON.stringify(n)) } catch { /* idem */ } return n })
  return <div className="d-check"><p className="d-conta" role="status"><b>{m.length}</b> de {total} feitos. Fica guardado só neste navegador.</p>{grupos.map(([t, l]) => <section key={t}><h2>{t}</h2><ul>{l.map((x) => <li key={x}><label><input type="checkbox" checked={m.includes(x)} onChange={() => troca(x)} /><span>{x}</span></label></li>)}</ul></section>)}</div>
}
