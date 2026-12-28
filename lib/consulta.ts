/** Consulta pública de domínio: vai do navegador direto ao registro oficial (RDAP) e ao DNS do Google. */
const REGISTROS: Record<string, string> = { br: 'https://rdap.registro.br/domain/', com: 'https://rdap.verisign.com/com/v1/domain/', net: 'https://rdap.verisign.com/net/v1/domain/', org: 'https://rdap.publicinterestregistry.org/rdap/domain/', app: 'https://pubapi.registry.google/rdap/domain/', dev: 'https://pubapi.registry.google/rdap/domain/', page: 'https://pubapi.registry.google/rdap/domain/' }
export const FINAIS = Object.keys(REGISTROS)
const DUPLO = /\.[a-z]{2,6}\.br$/

/** 'https://www.Loja.com.br/x' vira 'loja.com.br'. Devolve '' quando não é um domínio. */
export function limpar(t: string) {
  let h = t.trim().toLowerCase().replace(/^[a-z]+:\/\//, '').replace(/^[^@/]*@/, '').split(/[/?#:]/)[0].replace(/\.$/, '')
  try { h = new URL(`http://${h}`).hostname } catch { return '' }
  if (!/^([a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z][a-z0-9-]{1,}$/.test(h)) return ''
  const p = h.split('.')
  return p.slice(DUPLO.test(h) && p.length > 2 ? -3 : -2).join('.')
}
export type Ficha = { nome: string; vence: Date | null; criado: Date | null; dias: number | null; ns: string[]; provedor: string; dnssec: boolean; itens: { t: string; ok: boolean; d: string }[] }
export type Falha = { erro: 'formato' | 'final' | 'livre' | 'rede'; nome?: string }

export const provedor = (ns: string[]) => { const s = ns.join(' '); return ([[/cloudflare/, 'Cloudflare'], [/dns\.br/, 'Registro.br'], [/awsdns/, 'Amazon Route 53'], [/domaincontrol/, 'GoDaddy'], [/vercel-dns/, 'Vercel'], [/hostinger|dns-parking/, 'Hostinger'], [/registrar-servers/, 'Namecheap'], [/googledomains|google/, 'Google'], [/hostgator/, 'HostGator'], [/locaweb/, 'Locaweb'], [/azure-dns/, 'Microsoft Azure']] as [RegExp, string][]).find(([r]) => r.test(s))?.[1] ?? (ns[0] ? ns[0].split('.').slice(-2).join('.') : 'não informado') }
export const diasAte = (d: Date, hoje = new Date()) => Math.ceil((d.getTime() - hoje.getTime()) / 864e5)

type Resposta = { Answer?: { type: number; data: string }[] }
const dns = async (n: string, tipo: string, num: number) => { const r = await fetch(`https://dns.google/resolve?name=${encodeURIComponent(n)}&type=${tipo}`, { signal: AbortSignal.timeout(9000) }); return ((await r.json()) as Resposta).Answer?.filter((a) => a.type === num).map((a) => a.data.replace(/^"|"$/g, '').replace(/" "/g, '')) ?? [] }

export async function consultar(texto: string): Promise<Ficha | Falha> {
  const nome = limpar(texto); if (!nome) return { erro: 'formato' }
  const base = REGISTROS[nome.split('.').pop()!]; if (!base) return { erro: 'final', nome }
  try {
    const r = await fetch(base + nome, { signal: AbortSignal.timeout(12000) })
    if (r.status === 404) return { erro: 'livre', nome }
    if (!r.ok) return { erro: 'rede', nome }
    const d = await r.json() as { events?: { eventAction: string; eventDate: string }[]; nameservers?: { ldhName: string }[]; secureDNS?: { delegationSigned?: boolean } }
    const quando = (a: string) => { const e = d.events?.find((x) => x.eventAction === a); return e ? new Date(e.eventDate) : null }
    const ns = (d.nameservers ?? []).map((n) => n.ldhName.toLowerCase()); const vence = quando('expiration')
    const [a, www, mx, txt, dmarc, caa] = await Promise.all([dns(nome, 'A', 1), dns(`www.${nome}`, 'A', 1), dns(nome, 'MX', 15), dns(nome, 'TXT', 16), dns(`_dmarc.${nome}`, 'TXT', 16), dns(nome, 'CAA', 257)])
    const spf = txt.filter((t) => /^v=spf1/i.test(t)); const pol = dmarc.find((t) => /^v=DMARC1/i.test(t))?.match(/\bp=(\w+)/i)?.[1]?.toLowerCase(); const mx0 = mx.filter((m) => !/^0 \.$/.test(m))
    const dnssec = !!d.secureDNS?.delegationSigned
    return { nome, vence, criado: quando('registration'), dias: vence && diasAte(vence), ns, provedor: provedor(ns), dnssec, itens: [
      { t: 'Site sem www', ok: a.length > 0, d: a.length ? 'O nome aponta para um servidor.' : 'O nome sozinho não aponta para nenhum endereço IPv4.' },
      { t: 'Site com www', ok: www.length > 0, d: www.length ? 'O www também aponta.' : 'Quem digitar www não chega ao site.' },
      { t: 'Recebe e-mail', ok: mx0.length > 0, d: mx0.length ? `${mx0.length} servidor(es) de e-mail.` : 'Não há servidor de e-mail. Se você não usa e-mail nesse nome, tudo bem.' },
      { t: 'SPF', ok: spf.length === 1, d: spf.length === 1 ? 'Diz quais servidores podem enviar e-mail por você.' : spf.length ? 'Há mais de um SPF, e isso invalida todos.' : 'Sem SPF, fica mais fácil enviar e-mail em seu nome.' },
      { t: 'DMARC', ok: !!pol && pol !== 'none', d: !pol ? 'Sem DMARC, quem recebe não sabe o que fazer com e-mail falso.' : pol === 'none' ? 'Existe, mas só observa (p=none). Não barra nada.' : `Barra e-mail falso (p=${pol}).` },
      { t: 'CAA', ok: caa.length > 0, d: caa.length ? 'Limita quem pode emitir certificado para o nome.' : 'Qualquer autoridade pode emitir certificado. É opcional.' },
      { t: 'DNSSEC', ok: dnssec, d: dnssec ? 'As respostas de DNS são assinadas.' : 'As respostas de DNS não são assinadas. É opcional.' },
    ] }
  } catch { return { erro: 'rede', nome } }
}
/** Lembrete de calendário 30 dias antes do vencimento, ou amanhã se já estiver perto. */
export function lembrete(nome: string, vence: Date, hoje = new Date()) {
  const dia = (d: Date) => d.toISOString().slice(0, 10).replace(/-/g, ''); const q = new Date(Math.max(vence.getTime() - 30 * 864e5, hoje.getTime() + 864e5))
  return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Dominios//PT-BR', 'BEGIN:VEVENT', `UID:${nome}-${dia(vence)}@dominios`, `DTSTAMP:${hoje.toISOString().replace(/[-:]|\.\d+/g, '')}`, `DTSTART;VALUE=DATE:${dia(q)}`, `DTEND;VALUE=DATE:${dia(new Date(q.getTime() + 864e5))}`, `SUMMARY:Renovar ${nome}`, `DESCRIPTION:O domínio vence em ${vence.toLocaleDateString('pt-BR', { timeZone: 'UTC' })}.`, 'BEGIN:VALARM', 'ACTION:DISPLAY', `DESCRIPTION:Renovar ${nome}`, 'TRIGGER:PT9H', 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n')
}
