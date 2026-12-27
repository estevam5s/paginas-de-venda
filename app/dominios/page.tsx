import '@fontsource-variable/familjen-grotesk'
import './dominios.css'
import { Abrir, Dados, escrever, Icone, LinksLegais } from '@/components/pecas'
import { meta, SITES } from '@/lib/sites'

const s = SITES.dominios
export const metadata = meta(s)
const PEDIDO = escrever('Quero o painel de Domínios')
const MESES = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez']
/** nome, dia do ano em que vence, registrador, situação */
const NOMES: [string, number, string, string][] = [['padariadobairro.com.br', 19, 'Registro.br', 'perto'], ['studio-lima.com', 74, 'Cloudflare', 'ok'], ['notasdacidade.com.br', 128, 'Registro.br', 'ok'], ['oficinaverde.app', 201, 'Porkbun', 'ok'], ['clinicasol.com.br', 262, 'Registro.br', 'ok'], ['feiralivre.net', 334, 'Namecheap', 'ok']]
const HOSTS: [string, string, string, string, string][] = [['www', '200', '142 ms', '71 dias', 'ok'], ['loja', '200', '210 ms', '71 dias', 'ok'], ['api', '502', '8 ms', '71 dias', 'ruim'], ['blog', '200', '388 ms', '9 dias', 'perto'], ['antigo', 'sem DNS', '', '', 'ruim']]
const PERGUNTAS = [
  ['De onde vem a data de vencimento?', 'Do RDAP, o registro oficial: o do Registro.br para nomes .br e o rdap.org para os outros. Você só digita o nome.'],
  ['Ele descobre os subdomínios sozinho?', 'Descobre os que estão nas rotas do Traefik do seu servidor e nas zonas da Cloudflare que você ligar. Os outros, você acrescenta à mão.'],
  ['Ele renova o domínio por mim?', 'Não. Ele avisa e mostra onde o nome está registrado; quem paga a renovação é você, no registrador.'],
  ['Mexer no DNS por aqui é seguro?', 'A mudança vale na hora, igual à feita na Cloudflare, e fica escrita com o endereço de quem fez. O token é guardado cifrado.'],
  ['Quanto custa?', 'Hoje é instalado sob pedido, no seu servidor. Escreva dizendo quantos nomes você tem e a resposta vem com o valor.'],
]

export default function Pagina() {
  return (
    <div className="dom">
      <Dados s={s} /><a className="pular" href="#conteudo">Ir para o conteúdo</a>
      <header className="o-topo"><a href="#topo" className="o-marca"><img src="/_v/img/dominios.svg" width="34" height="34" alt="" />Domínios</a><nav aria-label="Seções"><a href="#subdominios">Subdomínios</a><a href="#dns">DNS</a><a href="#perguntas">Perguntas</a></nav><Abrir className="o-btn">Entrar</Abrir></header>
      <main id="conteudo">
        <section className="o-heroi" id="topo">
          <h1>O nome vence num dia. O site some no mesmo.</h1>
          <div><p>Todos os seus domínios numa linha do ano, com quem registrou, para onde aponta e se o site está respondendo agora.</p><a href={PEDIDO} className="o-btn cheio">Quero acompanhar os meus</a></div>
        </section>
        <figure className="o-ano" aria-label="Exemplo: seis domínios posicionados no mês em que vencem">
          <div className="o-meses" aria-hidden="true">{MESES.map((m) => <span key={m}>{m}</span>)}</div>
          <ol>{NOMES.map(([n, d, r, e]) => <li key={n} data-e={e} data-lado={d > 200 ? 'dir' : undefined} style={{ '--d': `${(d / 365) * 100}%` } as React.CSSProperties}><div><b>{n}</b><span>{r}, {e === 'perto' ? 'vence em 19 dias' : `vence em ${d} dias`}</span></div></li>)}</ol>
          <figcaption>Nomes de exemplo. A barra cresce até o dia do vencimento; a vermelha pede ação neste mês.</figcaption>
        </figure>

        <section id="subdominios" className="o-dupla">
          <div><h2>De meia em meia hora, ele bate em cada porta</h2><p>Resolve o nome, abre o site, mede a demora e lê a validade do certificado. Um subdomínio esquecido apontando para lugar nenhum aparece aqui antes de alguém se aproveitar dele.</p></div>
          <div className="o-tabela"><table><caption>padariadobairro.com.br</caption><thead><tr><th>Nome</th><th>Resposta</th><th>Demora</th><th>Certificado</th></tr></thead><tbody>{HOSTS.map(([n, r, t, c, e]) => <tr key={n} data-e={e}><td>{n}</td><td className="num"><i />{r}</td><td className="num">{t || 'não mede'}</td><td className="num">{c || 'não tem'}</td></tr>)}</tbody></table></div>
        </section>

        <section className="o-fato"><p>Um domínio <b>.com.br</b> que ninguém renova é congelado e depois volta para a fila. Quem estiver esperando registra, com o seu e&#8209;mail e os seus clientes junto.</p></section>

        <section id="dns" className="o-dupla inversa">
          <pre className="o-zona" aria-label="Exemplo de zona DNS">{`tipo   nome     valor                    ttl\n`}{[['A', '@', '203.0.113.20', 'auto'], ['A', 'loja', '203.0.113.20', 'auto'], ['CNAME', 'www', '@', 'auto'], ['MX', '@', 'mail.exemplo.com', '3600'], ['TXT', '@', 'v=spf1 include:exemplo -all', '3600']].map(([a, b, c, d]) => <span key={a + b}><b>{a.padEnd(7)}</b>{b.padEnd(9)}{c.padEnd(28)}{d}{'\n'}</span>)}<span className="o-novo">+ A    api      203.0.113.44{' '.repeat(16)}auto</span></pre>
          <div><h2>Corrija o registro sem sair da tela</h2><p>Ligue a sua conta da Cloudflare com um token só daquela zona. Você lista, cria e muda os registros dali mesmo, e cada mudança fica no histórico.</p></div>
        </section>

        <section className="o-lista"><h2>Cada nome tem uma ficha</h2><dl>{[['Registrador e titular', 'lidos do registro oficial'], ['Custo por ano', 'para somar quanto todos custam'], ['Renovação', 'automática ou na mão'], ['Servidores de DNS', 'e quem é o provedor'], ['Etiquetas e notas', 'cliente, projeto, o que combinar'], ['Nomes de terceiros', 'acompanhados sem consultar o titular']].map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl></section>

        <section className="o-seg"><Icone n="chave" t={40} /><div><h2>Quem manda no nome manda no e-mail</h2><p>Por isso o painel é de uma pessoa só, sem cadastro, e aceita chave física, biometria e autenticador depois da senha.</p></div></section>

        <section id="perguntas" className="o-faq"><h2>Perguntas</h2><div>{PERGUNTAS.map(([p, r], i) => <details key={p} open={i === 0}><summary>{p}</summary><p>{r}</p></details>)}</div></section>
        <section className="o-fim"><h2>Qual dos seus vence primeiro?</h2><p>Se a resposta demorou, este painel é para você.</p><a href={PEDIDO} className="o-btn cheio">Escrever para contato@estevamsouza.com.br</a></section>
      </main>
      <footer className="o-rodape"><p>Feito por <a href="https://www.estevamsouza.com.br">Estevam Souza</a></p><ul><LinksLegais /></ul></footer>
    </div>
  )
}
