import '@fontsource-variable/urbanist'
import './mac.css'
import { Dados, escrever, Icone, JaUsa, LinksLegais } from '@/components/pecas'
import { Entrada } from '@/components/entrada'
import { Rolagem } from '@/components/rolagem'
import ChatSistema from '@/components/chat-sistema'
import { Vitrine } from './vitrine'
import { meta, SITES } from '@/lib/sites'
import Abertura from '@/components/abertura'

const s = SITES.mac
export const metadata = meta(s)
const PEDIDO = escrever('Quero a Central do Mac')

const GRUPOS = [
  { t: 'Monitorar', d: 'O que está pesando agora, e por quê.', telas: [
    ['Visão geral', 'processador, memória, disco e pressão, com histórico'], ['Processos', 'por processador ou memória, com encerrar'],
    ['Portas', 'quem escuta, e se está exposto na rede'], ['Bateria', 'capacidade real contra a de fábrica, e ciclos'],
    ['Atividade', 'arquivos grandes alterados há pouco'], ['Sistema', 'o relatório da Apple em português']] },
  { t: 'Arquivos e espaço', d: 'Para onde foram os gigabytes.', telas: [
    ['Armazenamento', 'pasta por pasta, com a proporção'], ['Maiores arquivos', 'os grandes, com ou sem ocultos'],
    ['Limpeza', 'caches e pastas de projeto que se refazem'], ['Explorador', 'navegar, escolher e remover'], ['Lixeira', 'ver o tamanho e esvaziar com simulação']] },
  { t: 'Programas e sistema', d: 'O que abre junto, o que sobra depois.', telas: [
    ['Programas', 'tamanho real e o que fica na Library'], ['Inicialização', 'tudo o que liga com o Mac'],
    ['Instalar', 'Homebrew, npm, pip e outros'], ['Pós-instalação', 'o inventário para refazer o Mac'],
    ['Backup na VPS', 'pastas escolhidas, com restauração'], ['Agente', 'regras: quando X, faça Y']] },
  { t: 'Controle', d: 'O que foi feito, e o que nunca será.', telas: [
    ['Comandos', 'todo comando usado, com o risco'], ['Histórico', 'cada ação, inclusive as bloqueadas'],
    ['Proteções', 'os caminhos travados'], ['Apps e PWA', 'barra de menus e aplicativo']] },
]

const PASSOS = [
  { i: 'terminal', t: 'Instale', d: 'Um comando no Mac cria o agente, o túnel, o aplicativo e o item da barra de menus.', q: 'uma vez só' },
  { i: 'chave', t: 'Pareie', d: 'O Mac mostra um código. O navegador que tem o código entra; o que não tem, não vê nada.', q: 'por navegador' },
  { i: 'janela', t: 'Use', d: 'Abra o endereço no celular, no trabalho ou no próprio Mac. O túnel volta sozinho quando o Mac acorda.', q: 'de qualquer lugar' },
]

const PERGUNTAS = [
  ['Meus arquivos passam pela internet?', 'O painel recebe nomes, tamanhos e medidas, por HTTPS e por um túnel SSH que o próprio Mac abre. O conteúdo dos arquivos só sai do Mac se você ligar o backup, e aí vai para o servidor que você escolheu.'],
  ['Preciso abrir porta no roteador?', 'Não. O agente só escuta dentro do Mac. Quem abre a conexão é ele, para fora.'],
  ['E se eu apagar algo sem querer?', 'Toda exclusão mostra antes a lista do que vai embora, com o tamanho. O padrão é mandar para a Lixeira.'],
  ['Funciona com o Mac desligado?', 'Não: os dados vêm do Mac na hora. O painel avisa que ele está fora e volta quando ele voltar.'],
  ['Ele pede a senha de administrador?', 'Não. Nada que exija administrador roda aqui, e as pastas do sistema são recusadas mesmo que alguém peça pela tela.'],
  ['Quanto custa?', 'Hoje ele é instalado sob pedido, um Mac por vez. Escreva contando o seu caso e a resposta vem com o valor.'],
]

export default function Pagina() {
  return (
    <div className="mac">
      <Abertura />
      <JaUsa chaves={['mac-control:token']} /><Dados s={s} sistema="macOS" />
      <a className="pular" href="#conteudo">Ir para o conteúdo</a>
      <Rolagem barra=".m-topo" />
      <header className="m-topo">
          <a href="#topo" className="m-marca"><img src="/_v/img/mac.png" width="34" height="34" alt="" />Central do Mac</a>
          <nav aria-label="Seções"><a href="#telas">Telas</a><a href="#como">Como funciona</a><a href="#seguranca">Segurança</a><a href="#perguntas">Perguntas</a></nav>
          <Entrada chave="mac-control:token" className="m-btn escuro" />
        </header>
      <div className="m-palco">
        <svg className="m-vidro" viewBox="0 0 1440 860" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">
          <defs>
            <filter id="b1" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="26" /></filter>
            <filter id="b2" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="7" /></filter>
          </defs>
          <rect width="1440" height="860" fill="#e3e6ec" />
          <ellipse cx="640" cy="350" rx="560" ry="420" fill="#f3f5f9" filter="url(#b1)" />
          <path d="M-40 470C150 260 420 60 800 20l40 30C470 100 210 330 20 560z" fill="#a9afba" filter="url(#b1)" />
          <path d="M880-40c250 40 420 220 460 560l140 60V-60z" fill="#ffb9ab" filter="url(#b1)" />
          <path d="M940-20c200 70 330 230 372 520l60-10C1330 200 1190 20 1000-40z" fill="#ff6a4d" filter="url(#b1)" />
          <path d="M1000 10c170 90 290 260 330 520l14-4C1310 250 1190 80 1020-10z" fill="#e0230f" filter="url(#b2)" />
          <path d="M1312 470c40 130 30 280-20 430h200V640c-70-40-130-90-180-170z" fill="#09090b" filter="url(#b2)" />
        </svg>
        <div className="m-heroi" id="topo">
          <h1>Seu Mac sob controle, de qualquer <span className="m-junto">lugar <span className="m-capsula" aria-hidden="true"><i><Icone n="disco" t={26} /></i><i><Icone n="cpu" t={28} /></i><i><Icone n="bateria" t={26} /></i></span></span></h1>
          <p>Processos, portas, disco, programas e backup num painel só. Abre no navegador, e o Mac não deixa nenhuma porta aberta.</p>
          <div className="m-acoes"><a href={PEDIDO} className="m-btn escuro">Quero no meu Mac</a><a href="#telas" className="m-btn claro">Ver as telas</a></div>
        </div>
      </div>

      <main id="conteudo">
        <section className="m-dupla m-caixa">
          <div className="m-mapa">
            <h2>Quem liga é o Mac. Ninguém bate à porta dele.</h2>
            <ol>
              <li><Icone n="janela" /><b>Seu navegador</b><span>HTTPS</span></li>
              <li><Icone n="caixa" /><b>O servidor</b><span>só desenha a tela</span></li>
              <li><Icone n="tomada" /><b>O túnel</b><span>aberto pelo Mac</span></li>
              <li><Icone n="cpu" /><b>O agente</b><span>lê e age no Mac</span></li>
            </ol>
          </div>
          <div className="m-cartao m-barra">
            <div className="m-menubar" aria-hidden="true"><span className="m-anel" /><b className="num">61%</b><b className="num">182 GB</b><span>Sáb 14:20</span></div>
            <ul aria-label="Exemplo do menu">{[['Disco', 63], ['Memória', 61], ['Processador', 18], ['Bateria', 92]].map(([t, v]) => <li key={t}><span>{t}</span><i><em style={{ width: `${v}%` }} /></i><b className="num">{v}%</b></li>)}</ul>
            <h3>Também na barra de menus</h3>
            <p>Um aplicativo em Swift que atualiza a cada 3 segundos, usa cerca de 40 MB e fica em 0% de processador parado.</p>
          </div>
        </section>

        <section id="telas" className="m-folha">
          <div className="m-caixa m-fixo">
            <div className="m-lado"><h2>As telas, em quatro assuntos</h2><p>Cada uma responde a uma pergunta que hoje exige abrir o Terminal, o Monitor de Atividade ou três programas pagos.</p><a href={PEDIDO} className="m-btn escuro">Pedir uma instalação</a></div>
            <div className="m-pilha">
              {GRUPOS.map((g, i) => (
                <article key={g.t} style={{ top: 100 + i * 16 }}>
                  <header><h3>{g.t}</h3><span className="num">{String(i + 1).padStart(2, '0')}</span></header>
                  <p>{g.d}</p>
                  <dl>{g.telas.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl>
                </article>
              ))}
            </div>
          </div>
          <Vitrine />
        </section>

        <section id="como" className="m-folha m-passos">
          <div className="m-caixa">
            <h2>Da instalação ao primeiro uso</h2>
            <ol>{PASSOS.map((p, i) => <li key={p.t}><span className="m-icone"><Icone n={p.i} t={24} /></span><h3>{p.t}</h3><p>{p.d}</p><footer><span>{p.q}</span><b className="num">{i + 1}<small>/3</small></b></footer></li>)}</ol>
          </div>
        </section>

        <section id="seguranca" className="m-noite">
          <div className="m-caixa">
            <div className="m-noite-topo">
              <h2>Nada some sem você ver antes</h2>
              <div><p>Toda exclusão roda primeiro como simulação. Você confere a lista, o tamanho e só então confirma.</p><strong className="num">2<span>etapas</span></strong><p className="m-peq">para apagar qualquer coisa, e a Lixeira como padrão</p></div>
            </div>
            <ul>
              {[['O sistema é intocável', '/System, /usr, a sua pasta pessoal e a Library são recusados no servidor, mesmo que a tela peça.'],
                ['Nome de arquivo não vira comando', 'Tudo roda com argumentos separados, sem shell e sem administrador.'],
                ['Código errado, porta fechada', 'Depois de 20 códigos errados em 15 minutos, o endereço de quem tentou para de ser atendido.'],
                ['Fica escrito', 'Cada ação vai para um registro no próprio Mac, inclusive as que foram bloqueadas.']].map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}
            </ul>
          </div>
        </section>

        <section id="perguntas" className="m-perguntas">
          <h2>Antes de instalar</h2>
          <div>{PERGUNTAS.map(([p, r], i) => <details key={p} open={i === 0}><summary>{p}<i><Icone n="mais" t={16} /></i></summary><p>{r}</p></details>)}</div>
        </section>

        <section className="m-fim">
          <h2>Quanto espaço o seu Mac está escondendo?</h2>
          <p>Escreva dizendo o modelo e a versão do macOS. A instalação leva um comando.</p>
          <a href={PEDIDO} className="m-btn escuro">Escrever agora</a>
        </section>
      </main>

      <footer className="m-rodape">
        <span className="m-gigante" aria-hidden="true">Central</span>
        <div className="m-caixa"><img src="/_v/img/mac.png" width="56" height="56" alt="" /><p>Feito por <a href="https://www.estevamsouza.com.br">Estevam Souza</a>, em Florianópolis</p>
          <ul><LinksLegais /><li><Entrada chave="mac-control:token" /></li></ul></div>
      </footer>
      <ChatSistema canal="centraldomac" />
    </div>
  )
}
