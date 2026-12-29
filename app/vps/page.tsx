import '@fontsource-variable/epilogue'
import ChatSistema from '@/components/chat-sistema'
import '@fontsource-variable/jost'
import './vps.css'
import { Dados, escrever, Icone, LinksLegais } from '@/components/pecas'
import Abertura from '@/components/abertura-vpsdash'
import { meta, SITES } from '@/lib/sites'

const s = SITES.vps
export const metadata = meta(s)
const PEDIDO = escrever('Quero o VPS Dashboard no meu servidor')
const Setas = () => <svg width="14" height="12" viewBox="0 0 14 12" fill="none" stroke="currentColor" strokeWidth="2.200" aria-hidden="true"><path d="m1 1 5 5-5 5M8 1l5 5-5 5" /></svg>

const FAIXA = [['Sem agente para instalar', 'O painel é um contêiner ao lado dos seus.'], ['Medido a cada 3 segundos', 'Uma hora de memória e um dia de disco no gráfico.'], ['Só um administrador', 'Não existe tela de cadastro para alguém achar.']]
const SERVICOS = [
  ['caixa', 'Contêineres', 'Consumo de cada um, logs correndo, terminal lá dentro, parar e reiniciar. As variáveis aparecem mascaradas.'],
  ['terminal', 'Terminal de verdade', 'Shell completo em várias abas. Recarregou a página? A sessão continua.'],
  ['muro', 'Firewall', 'As regras do UFW, as portas abertas e os endereços com mais conexões. Bloqueio em um clique.'],
  ['selo', 'Domínios e certificados', 'Cada rota testada por HTTPS, com os dias que faltam para o certificado vencer.'],
  ['pasta', 'Arquivos', 'Editar com cópia automática do anterior, arrastar para enviar, compactar e extrair.'],
]
const TELAS = [
  ['Processos', <ul key="p">{[['postgres', 74], ['node', 52], ['traefik', 21], ['redis', 9]].map(([n, v]) => <li key={n}><span>{n}</span><i><em style={{ width: `${v}%` }} /></i></li>)}</ul>],
  ['Alertas', <ul key="a" className="v-alerta"><li><b>Disco em 86%</b>há 4 min</li><li><b>Serviço parado</b>loja-api, 0 de 1</li></ul>],
  ['Agendamentos', <pre key="g">{'0 3 * * *   backup\n*/5 * * * * saude\n0 4 * * 0   limpeza'}</pre>],
  ['Pacotes', <p key="k" className="v-pac"><b className="num">12</b>atualizações<br /><em className="num">3 de segurança</em></p>],
  ['Logs', <pre key="l">{'14:02 nginx  200 /\n14:02 nginx  200 /css\n14:03 ssh    recusado'}</pre>],
  ['Segurança', <ul key="s" className="v-check">{['Senha no SSH desligada', 'Root só com chave', '14 tentativas em 24 h'].map((x) => <li key={x}><Icone n="certo" t={16} />{x}</li>)}</ul>],
] as const
const PERGUNTAS = [
  ['Em que servidor funciona?', 'Em qualquer Linux com Docker. Ele foi feito no Ubuntu e conhece systemd, apt, UFW, Docker Swarm e o Traefik do EasyPanel.'],
  ['Pesa quanto?', 'É um contêiner só, sem banco de dados. As medidas saem direto do sistema.'],
  ['Um painel com acesso total não é perigoso?', 'É poder demais para deixar solto. Por isso há um administrador só, senha com scrypt, sessão de 12 horas, bloqueio que cresce a cada erro, chave física, biometria ou autenticador, e registro de cada ação com o endereço de quem fez.'],
  ['O que a inteligência artificial pode fazer?', 'Você escolhe: só olhar, pedir o seu sim a cada comando, ou agir. O modelo padrão é pedir. O acesso do terminal é revogado no painel.'],
  ['Quanto custa?', 'Hoje é instalado sob pedido, um servidor por vez. Escreva contando o que roda nele e a resposta vem com o valor.'],
]

export default function Pagina() {
  return (
    <div className="vps">
      <Abertura />
      <Dados s={s} sistema="Linux" />
      <a className="pular" href="#conteudo">Ir para o conteúdo</a>
      <header className="v-topo"><div>
        <a href="#topo" className="v-marca"><svg viewBox="50 40 156 200" width="26" height="32" aria-hidden="true"><path fill="#004540" fillRule="evenodd" d="M54 157a74 74 0 1 0 148 0 74 74 0 1 0-148 0ZM100 157a28 28 0 1 1 56 0 28 28 0 1 1-56 0Z" /><path fill="#004540" d="M156 157V70a23 23 0 0 1 46 0v87Z" /></svg>VPS Dashboard</a>
        <nav aria-label="Seções"><a href="#sobre">O que é</a><a href="#areas">Áreas</a><a href="#telas">Telas</a><a href="#ia">Terminal com IA</a><a href="#contato">Contato</a></nav>
        <a href="/login" className="v-btn">Entrar <Setas /></a></div></header>
      <main id="conteudo">
        <section className="v-heroi" id="topo">
          <svg className="v-fundo" viewBox="0 0 720 860" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="v-am" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#f1f0ec" /><stop offset=".25" stopColor="#f7eecb" /><stop offset="1" stopColor="#fbe184" /></linearGradient></defs><path d="M210 0H720V860H150L10 540Q0 510 10 480Z" fill="url(#v-am)" /></svg>
          <div className="v-caixa">
            <div><h1>O servidor inteiro numa <em>tela</em> só</h1><p>Memória, contêineres, firewall, logs e terminal, num painel que mora dentro da própria máquina.</p><a href={PEDIDO} className="v-btn linha">Quero no meu servidor <Setas /></a></div>
            <div className="v-hexa">
              <svg viewBox="0 0 600 540" aria-hidden="true"><path d="M170 14H430Q458 14 472 38L586 242Q600 268 586 294L472 502Q458 526 430 526H170Q142 526 128 502L14 294Q0 268 14 242L128 38Q142 14 170 14Z" fill="#004540" stroke="#fff" strokeWidth="18" /><g stroke="#1a5f59" strokeWidth="1.500">{[90, 150, 210, 270, 330, 390, 450].map((y) => <path key={y} d={`M${Math.abs(y - 270) * .55 + 24} ${y}H${576 - Math.abs(y - 270) * .55}`} />)}</g></svg>
              <div className="v-painel">
                <header><b>srv-01</b><span>ligado há 42 dias</span></header>
                <div className="v-num">{[['CPU', '31%'], ['Memória', '5,2 GB'], ['Disco', '61%']].map(([t, v]) => <p key={t}><span>{t}</span><b className="num">{v}</b></p>)}</div>
                <svg viewBox="0 0 360 110" role="img" aria-label="Gráfico de exemplo do uso de processador em uma hora"><path d="M0 28H360M0 62H360M0 96H360" stroke="#e6e8e0" /><path d="M0 82C30 78 40 50 68 54s34 34 60 26 28-50 56-44 30 40 58 32 32-40 60-30 34 18 58 6V110H0Z" fill="#fbe184" opacity=".55" /><path d="M0 82C30 78 40 50 68 54s34 34 60 26 28-50 56-44 30 40 58 32 32-40 60-30 34 18 58 6" fill="none" stroke="#004540" strokeWidth="3" /></svg>
                <ul>{[['loja-api', 'rodando'], ['banco', 'rodando'], ['fila', 'reiniciando']].map(([n, e]) => <li key={n} data-e={e}><span>{n}</span>{e}</li>)}</ul>
                <small>dados de exemplo</small>
              </div>
            </div>
          </div>
        </section>
        <section className="v-caixa"><ul className="v-faixa">{FAIXA.map(([t, d]) => <li key={t}><h2>{t}</h2><p>{d}</p></li>)}</ul></section>

        <section id="sobre" className="v-caixa v-sobre">
          <div className="v-disco" aria-hidden="true"><svg viewBox="0 0 500 500"><circle cx="250" cy="250" r="238" fill="none" stroke="#fbe184" strokeWidth="3" strokeDasharray="4 12" strokeLinecap="round" /><circle cx="250" cy="250" r="206" fill="#fff" /><circle cx="250" cy="250" r="190" fill="#fbeed0" /><circle cx="250" cy="12" r="11" fill="#fbe184" /><circle cx="44" cy="131" r="8" fill="#004540" /><circle cx="80" cy="415" r="8" fill="#004540" />
            <g transform="translate(140 130)">{[0, 1, 2, 3].map((i) => <g key={i} transform={`translate(0 ${i * 62})`}><rect width="220" height="52" rx="10" fill={i === 2 ? '#fbe184' : '#004540'} /><circle cx="26" cy="26" r="6" fill={i === 2 ? '#004540' : '#fbe184'} /><circle cx="46" cy="26" r="6" fill={i === 2 ? '#004540' : '#7fb0a9'} /><path d={`M80 26H${[150, 180, 122, 196][i]}`} stroke={i === 2 ? '#004540' : '#7fb0a9'} strokeWidth="6" strokeLinecap="round" /></g>)}</g></svg></div>
          <div><h2>Você não devia precisar de <em>sete abas</em> para saber se está tudo bem</h2><p>Uma tela para o Docker, outra para o proxy, o SSH para ver o log, o site do provedor para ver o disco. Aqui, a mesma página responde tudo, e o aviso chega antes de o cliente ligar.</p>
            <dl>{[['Processador', 31], ['Memória', 66], ['Disco', 61]].map(([t, v]) => <div key={t}><dt>{t}</dt><dd className="num">{v}%</dd><i><em style={{ width: `${v}%` }} /></i></div>)}</dl></div>
        </section>

        <section id="telas" className="v-telas"><div className="v-caixa">
          <header><h2>O que dava para ver só pelo terminal</h2><a href={PEDIDO} className="v-btn verde">Pedir uma instalação <Setas /></a></header>
          <div className="v-mosaico">{TELAS.map(([t, c]) => <figure key={t}><div>{c}</div><figcaption>{t}</figcaption></figure>)}</div>
        </div></section>

        <section className="v-caixa" id="ia"><div className="v-cta"><div><span><Icone n="terminal" t={26} /></span><p>No seu terminal<code>vps-ia &quot;quanto disco sobrou?&quot;</code></p></div><h2>Pergunte ao servidor <em>em português</em></h2><a href="#perguntas" className="v-btn linha-am">Como ele é contido <Setas /></a></div></section>

        <section id="areas" className="v-caixa v-areas">
          <div><h2>Dezoito áreas, <em>o mesmo login</em></h2><p>Estas cinco são as mais abertas. As outras cuidam de processos, alertas, serviços, imagens, systemd, logs, agendamentos, pacotes, rede, segurança, auditoria e comandos salvos.</p><a href={PEDIDO} className="v-btn verde">Quero testar <Setas /></a></div>
          <ul>{SERVICOS.map(([i, t, d]) => <li key={t}><span><Icone n={i} t={28} /></span><h3>{t}</h3><p>{d}</p></li>)}</ul>
        </section>

        <section className="v-verde"><div className="v-caixa">
          <header><h2>Quem entra aqui é root. <em>Por isso a porta é estreita.</em></h2><p>Os limites não são opção de menu: vêm ligados.</p></header>
          <ul>{[['1', 'administrador, sem cadastro'], ['12 h', 'de sessão, e pronto'], ['5', 'erros até começar o bloqueio'], ['100%', 'das ações escritas com o endereço']].map(([n, t]) => <li key={t}><b className="num">{n}</b><p>{t}</p></li>)}</ul>
          <div className="v-citacao"><div aria-hidden="true"><Icone n="chave" t={84} /></div><div><h3>A senha certa não basta</h3><p>Dá para exigir uma chave física YubiKey, a biometria do aparelho ou o aplicativo autenticador. Quem descobrir a senha para na segunda porta.</p></div></div>
        </div></section>

        <section id="perguntas" className="v-caixa v-faq"><h2>Perguntas de quem cuida do <em>próprio servidor</em></h2><div>{PERGUNTAS.map(([p, r], i) => <details key={p} open={i === 0}><summary>{p}<Icone n="mais" t={20} /></summary><p>{r}</p></details>)}</div></section>

        <section id="contato" className="v-caixa v-contato"><div><h2>Conte o que roda <em>no seu</em></h2><p>Sistema, memória e o que ele hospeda. Com isso já dá para dizer se serve e quanto custa.</p><p><Icone n="carta" /><a href={PEDIDO}>contato@estevamsouza.com.br</a></p></div>
          <form action="mailto:contato@estevamsouza.com.br" method="get" ><input type="hidden" name="subject" value="VPS Dashboard no meu servidor" /><label>Sua mensagem<textarea name="body" rows={6} required defaultValue={'Sistema (Ubuntu, Debian...): \nMemória e disco: \nO que ele roda hoje: \nO que mais me dá trabalho: '} /></label><button className="v-btn verde">Escrever o e-mail <Setas /></button><small>Abre o seu programa de e-mail com o texto pronto. Nada é guardado aqui.</small></form></section>
      </main>
      <footer className="v-rodape"><div className="v-caixa"><p><b>VPS Dashboard</b>Feito por <a href="https://www.estevamsouza.com.br">Estevam Souza</a></p><ul><li><a href="/login">Entrar</a></li><LinksLegais /></ul></div></footer>
      <ChatSistema canal="vpsdash" />
    </div>
  )
}
