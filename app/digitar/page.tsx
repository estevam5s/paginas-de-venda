import '@fontsource-variable/bricolage-grotesque'
import ChatSistema from '@/components/chat-sistema'
import '@fontsource-variable/manrope'
import './digitar.css'
import { Abrir, Dados, Icone, JaUsa, LinksLegais } from '@/components/pecas'
import { meta, SITES } from '@/lib/sites'
import { Teste } from './teste'
import Abertura from '@/components/abertura-digitar'

const s = SITES.digitar
export const metadata = meta(s)

const TEMAS = [
  ['nanquim', '#15171c', '#5d6474', '#e9e6dd', '#ff7a45'], ['papel', '#efe9dd', '#9a8f7c', '#2b2620', '#c2410c'], ['musgo', '#141a16', '#5f7266', '#dfe8dc', '#9bd36a'],
  ['mar', '#0f1a24', '#5a7186', '#dbe7f0', '#56c2e6'], ['ameixa', '#1a1420', '#73617f', '#ece2f1', '#e9a6ff'], ['giz', '#262a27', '#7f8a80', '#f2f4ee', '#f2d35b'], ['contraste', '#000', '#8a8a8a', '#fff', '#ffd400'],
]
const MODOS = [
  ['relogio', 'Tempo', '15, 30, 60 ou 120 segundos, com texto que não acaba.'], ['texto', 'Palavras', 'Uma quantidade fixa. O resultado é quanto você demorou.'],
  ['aspas', 'Citação', 'Um provérbio inteiro, com acento, vírgula e ponto.'], ['codigo', 'Código', 'Trechos de Python com recuo, dois pontos e quebra de linha.'],
  ['folha', 'Zen', 'Sem texto para copiar e sem relógio, para aquecer.'], ['lapis', 'Personalizado', 'Cole o seu texto: a matéria da prova, o contrato, a letra.'],
]
const PERGUNTAS = [
  ['É pago?', 'Não. Todos os modos, temas e o ranking são grátis, e não há anúncio.'],
  ['Preciso criar conta?', 'Só para entrar no ranking e guardar o histórico em mais de um aparelho. Sem conta, o histórico fica neste navegador.'],
  ['Como a velocidade é calculada?', 'Letras certas divididas por cinco, por minuto. É a conta usada pelos testes mais conhecidos, então dá para comparar.'],
  ['O que é consistência?', 'O quanto a sua velocidade variou durante o teste. Perto de 100% quer dizer ritmo regular; baixo quer dizer que você correu e travou.'],
  ['Conta acento?', 'Conta. Em português, é onde muita gente perde tempo, e é por isso que o texto traz acento de verdade.'],
  ['Funciona no celular?', 'Abre e funciona, com o teclado da tela. Para treinar os dez dedos, use um teclado físico.'],
]
const RANK = [['ana.prado', 96, 98], ['joaov', 91, 95], ['você', 74, 97], ['caio_m', 71, 93]] as const

function Raios() { return <svg className="d-raios" viewBox="0 0 22 24" aria-hidden="true"><path d="M4 3l7 6M1 12h9M4 21l7-6" stroke="#ff4f01" strokeWidth="3" strokeLinecap="round" /></svg> }

export default function Pagina() {
  return (
    <div className="dig">
      <Abertura />
      <JaUsa chaves={['tv-ajustes', 'tv-historico']} /><Dados s={s} />
      <a className="pular" href="#conteudo">Ir para o conteúdo</a>
      <header className="d-topo"><a href="#topo" className="d-marca"><Raios />Teclado Vivo</a>
        <nav aria-label="Seções"><a href="#como">Como treina</a><a href="#modos">Modos</a><a href="#depois">Resultado</a><a href="#conta">Conta</a><a href="#perguntas">Perguntas</a><Abrir>Começar</Abrir></nav>
        <Abrir className="d-btn preto d-so-cel">Começar</Abrir></header>
      <main id="conteudo">
        <section className="d-heroi" id="topo">
          <svg className="d-sementes" viewBox="0 0 200 180" aria-hidden="true"><g fill="#ff4f01">{[[60, 22, 20], [104, 20, 75], [140, 44, 120], [40, 58, 150], [82, 60, 30], [122, 78, 60], [165, 84, 10], [22, 100, 80], [66, 104, 110], [104, 118, 160], [148, 126, 40], [52, 146, 20], [96, 158, 80]].map(([x, y, r]) => <rect key={x + y} x={x - 14} y={y - 7} width="28" height="14" rx="7" transform={`rotate(${r} ${x} ${y})`} />)}</g></svg>
          <svg className="d-aviao" viewBox="0 0 220 240" fill="none" stroke="#101010" strokeWidth="1.800" strokeLinejoin="round" aria-hidden="true"><path d="M52 18l110 34-66 20zM96 72l66-20-44 50zM96 72l-6 40 14-22" fill="#fff6ec" /><path d="M120 108c60 10 80 60 40 90s-90-10-60-44 50 60-20 72-70-40-72-70" strokeDasharray="5 7" /></svg>
          <h1>Digite mais rápido em português, com acento e tudo.</h1>
          <p>Um teste de quinze segundos já diz onde você está. Este aqui embaixo funciona: é só digitar.</p>
          <Teste />
          <div className="d-acoes"><Abrir className="d-btn laranja">Abrir o treino completo</Abrir><a href="#modos" className="d-btn preto">Ver os modos</a></div>
        </section>

        <section className="d-temas" aria-labelledby="t-temas">
          <h2 id="t-temas" className="d-mao">sete temas, um para cada humor <svg viewBox="0 0 60 40" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M3 5c20-4 40 6 44 28M38 25l9 9 7-11" /></svg></h2>
          <div className="d-trilho" tabIndex={0} role="group" aria-label="Temas de cor">{TEMAS.map(([n, f, sub, t, a]) => (
            <figure key={n} style={{ background: f, color: sub }}><div><span style={{ color: a }}>tempo 30</span><p><span style={{ color: t }}>quem semeia ven</span><i style={{ background: a }} />to colhe tempestade</p></div><figcaption style={{ color: t }}>{n}</figcaption></figure>))}</div>
        </section>

        <section className="d-bloco"><blockquote>São <b>476 palavras</b> do português do dia a dia, <b>21 provérbios</b> e 12 trechos de código. Quem prefere treinar em inglês tem outras 513. O texto muda a cada teste, então <b>não dá para decorar</b>.</blockquote></section>

        <section id="como" className="d-secao">
          <h2>Treinar é repetir pouco e sempre</h2><p className="d-sub">Três passos, sem tela de cadastro no meio.</p>
          <ol className="d-passos">
            {[['texto', 'Digite', 'O relógio parte na primeira tecla. Nada para configurar antes.'], ['certo', 'Leia o erro', 'Velocidade, precisão, ritmo e quais letras você trocou.'], ['relogio', 'Repita', 'Tab e Enter recomeçam na hora, sem tirar a mão do teclado.']].map(([i, t, d], k) => (
              <li key={t}><span><Icone n={i} t={24} /><b className="num">{k + 1}</b></span><h3>{t}</h3><p>{d}</p></li>))}
          </ol>
        </section>

        <section id="modos" className="d-secao">
          <h2>Seis jeitos de treinar</h2><p className="d-sub">Dá para ligar pontuação e números em cima de qualquer texto de palavras.</p>
          <ul className="d-modos">{MODOS.map(([i, t, d]) => <li key={t}><Icone n={i} t={30} /><h3>{t}</h3><p>{d}</p></li>)}</ul>
        </section>

        <section id="depois" className="d-secao">
          <h2>O que você vê quando acaba</h2><p className="d-sub">Dados de exemplo, no desenho do tema nanquim.</p>
          <div className="d-galeria">
            <figure className="d-largo"><div className="d-escuro"><dl><div><dt>wpm</dt><dd className="num">74</dd></div><div><dt>precisão</dt><dd className="num">97%</dd></div></dl>
              <svg viewBox="0 0 520 190" role="img" aria-label="Velocidade ao longo de 30 segundos, subindo de 52 para 78 palavras por minuto"><path d="M10 30H510M10 85H510M10 140H510" stroke="#343945" /><path d="M10 128C50 110 70 70 110 78s60 34 100 14 60-40 100-36 60 30 100 8 60-16 100-12" fill="none" stroke="#ff7a45" strokeWidth="3" /><path d="M10 142C60 120 90 92 130 96s70 14 110 0 70-22 110-20 90 2 160-8" fill="none" stroke="#5d6474" strokeWidth="2" /><g fill="#ff4f6d"><circle cx="172" cy="96" r="4.500" /><circle cx="352" cy="66" r="4.500" /></g></svg></div><figcaption>A curva mostra em que ponto você acelerou, e as marcas, onde errou.</figcaption></figure>
            <figure><div className="d-escuro"><ol className="d-rank">{RANK.map(([n, w, p], i) => <li key={n} data-eu={n === 'você' || undefined}><b className="num">{i + 1}</b><span>{n}</span><em className="num">{w}</em><small className="num">{p}%</small></li>)}</ol></div><figcaption>O ranking compara o mesmo modo, a mesma duração e o mesmo idioma.</figcaption></figure>
            <figure><div className="d-escuro"><div className="d-paleta"><p>tema: <span>m</span></p><ul><li>tema: mar</li><li>tema: musgo</li><li>modo: palavras 50</li><li>modo: citação</li></ul></div></div><figcaption>Esc abre a paleta: troque modo, tema e idioma sem o mouse.</figcaption></figure>
          </div>
        </section>

        <section id="conta" className="d-secao">
          <h2>Grátis dos dois jeitos</h2><p className="d-sub">A conta só existe para guardar e comparar.</p>
          <div className="d-planos">
            {[['Sem conta', ['Os seis modos', 'Os sete temas', 'Português e inglês', 'Histórico neste navegador'], 'Começar agora'], ['Com conta', ['Tudo do outro', 'Lugar no ranking', 'Perfil com as melhores marcas', 'Histórico em qualquer aparelho'], 'Começar e criar depois']].map(([t, l, b], i) => (
              <article key={t as string}><header><span>{t as string}</span><p><b>R$ 0</b></p></header><ul>{(l as string[]).map((x) => <li key={x}><Icone n="seta" t={18} />{x}</li>)}</ul><Abrir className={`d-btn ${i ? 'laranja' : 'preto'}`}>{b as string}</Abrir></article>))}
          </div>
        </section>

        <section id="perguntas" className="d-secao">
          <h2>Perguntas de quem está começando</h2>
          <div className="d-faq"><aside><p>A posição dos dedos</p>
            <div className="d-teclas" aria-label="Linha de base: A S D F, J K L Ç">{'asdfg'.split('').map((c) => <kbd key={c} data-b={'fj'.includes(c) || undefined} data-n={c === 'g' || undefined}>{c}</kbd>)}{'hjklç'.split('').map((c) => <kbd key={c} data-b={'fj'.includes(c) || undefined} data-n={c === 'h' || undefined}>{c}</kbd>)}</div>
            <p className="d-peq">Os indicadores ficam no F e no J, que têm um risquinho em relevo. O resto da mão se acha a partir deles.</p></aside>
            <div>{PERGUNTAS.map(([p, r], i) => <details key={p} open={i === 0}><summary>{p}<i /></summary><p>{r}</p></details>)}</div></div>
        </section>

        <section className="d-fim"><h2>Quinze segundos hoje, quinze amanhã.</h2><p>Em um mês dá para ver a curva subir.</p><Abrir className="d-btn laranja">Abrir o treino</Abrir><span className="d-marca"><Raios />Teclado Vivo</span></section>
      </main>
      <footer className="d-rodape"><p>Feito por <a href="https://www.estevamsouza.com.br">Estevam Souza</a></p><ul><li><a href="/ranking">Ranking</a></li><LinksLegais /></ul></footer>
      <ChatSistema canal="tecladovivo" />
    </div>
  )
}
