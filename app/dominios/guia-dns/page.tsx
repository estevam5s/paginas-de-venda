import { Capa, Casca, Fontes, metaPagina } from '@/components/dominios/base'
import { Placas } from '@/components/dominios/riscos'
export const metadata = metaPagina('/guia-dns', 'Guia de DNS em português simples', 'Registros A, AAAA, CNAME, MX, TXT, CAA e NS, com exemplo e erro comum. E a validade dos certificados até 2029.')
const T: [string, string, string, string][] = [
  ['A', 'Aponta o nome para um endereço IPv4.', 'loja  A  203.0.113.20', 'Trocar de servidor e esquecer o registro antigo.'],
  ['AAAA', 'A mesma coisa, para IPv6.', 'loja  AAAA  2001:db8::20', 'Ficar com o AAAA velho. Parte dos visitantes vai para o servidor errado.'],
  ['CNAME', 'Diz que um nome é apelido de outro.', 'www  CNAME  exemplo.com', 'Pôr CNAME na raiz ou junto de outro registro com o mesmo nome.'],
  ['MX', 'Mostra quem recebe o e-mail.', '@  MX  10 mail.exemplo.com', 'Apagar ao mudar o site de lugar. O e-mail para sem aviso.'],
  ['TXT', 'Texto livre. Guarda SPF, DKIM, DMARC e verificações.', '@  TXT  "v=spf1 include:exemplo.com -all"', 'Criar um segundo SPF. Com dois, nenhum vale.'],
  ['CAA', 'Limita quem pode emitir certificado.', '@  CAA  0 issue "letsencrypt.org"', 'Esquecer dele e a renovação do certificado falhar.'],
  ['NS', 'Diz quais servidores mandam na zona.', '@  NS  a.sec.dns.br', 'Editar a zona num provedor que não é o que está no NS. Nada muda.'],
]
const P2: [string, string][] = [['SPF', 'A lista de servidores que podem enviar e-mail com o seu nome.'], ['DKIM', 'Uma assinatura em cada mensagem, conferida com uma chave publicada no DNS.'], ['DMARC', 'O que fazer com a mensagem que falha nos dois: observar, mandar ao spam ou recusar.']]
export default function P() {
  return <Casca aqui="/guia-dns"><Capa cor="rosa" t="DNS é uma lista de placas" sub="Cada registro é uma placa que diz para onde ir. São sete que você vai encontrar." arte={<Placas />} />
    <section className="d-sec d-miolo"><div className="d-regs">{T.map(([n, o, e, x]) => <article key={n}><h2>{n}</h2><div><p className="d-forte">{o}</p><pre>{e}</pre><p><b>Erro comum:</b> {x}</p></div></article>)}</div></section>
    <section className="ciano d-faixa"><div className="d-miolo d-dupla"><div><h2>Três placas contra e-mail falso</h2><p className="d-lead">Sem elas, outra pessoa consegue escrever aos seus clientes usando o seu endereço.</p><a className="d-btn" href="/consulta">Conferir o meu domínio</a></div><dl className="d-defs">{P2.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl></div></section>
    <section className="d-sec d-miolo d-dupla"><div><h2>Certificados cada vez mais curtos</h2><p className="d-lead">O teto de validade está caindo por etapas. Renovar à mão vai deixar de funcionar.</p></div><div><table className="d-preco"><caption className="pular">Validade máxima dos certificados</caption><tbody><tr><th scope="row">Até 14/03/2026</th><td>398 dias</td></tr><tr><th scope="row">Desde 15/03/2026</th><td>200 dias</td></tr><tr><th scope="row">Desde 15/03/2027</th><td>100 dias</td></tr><tr><th scope="row">Desde 15/03/2029</th><td>47 dias</td></tr></tbody></table><Fontes l={[['DigiCert, calendário do CA/Browser Forum', 'https://www.digicert.com/blog/tls-certificate-lifetimes-will-officially-reduce-to-47-days']]} /></div></section></Casca>
}
