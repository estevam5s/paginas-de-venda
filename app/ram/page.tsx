import '@fontsource-variable/hanken-grotesk'
import ChatSistema from '@/components/chat-sistema'
import './ram.css'
import { Abrir, Dados, escrever, LinksLegais } from '@/components/pecas'
import Abertura from '@/components/abertura-ram'
import { meta, SITES } from '@/lib/sites'
import { Mapa } from './mapa'

const s = SITES.ram
export const metadata = meta(s)
const PEDIDO = escrever('Quero o Monitor de RAM no meu servidor')
const LINHAS: [string, string, string, string, number, string][] = [['postgres', '1,8 GB', '2,1 GB', 'sem limite', 88, ''], ['n8n', '1,2 GB', '1,9 GB', '2 GB', 60, ''], ['chatwoot', '976 MB', '1,0 GB', '1 GB', 95, '3 vezes'], ['loja-api', '688 MB', '702 MB', '1 GB', 67, ''], ['traefik', '192 MB', '204 MB', 'sem limite', 10, '']]
const PERGUNTAS = [
  ['Ele pesa no servidor que já está cheio?', 'É um arquivo de Python com menos de 300 linhas, só com a biblioteca padrão, dentro de um contêiner. A leitura é feita a cada 10 segundos.'],
  ['Ele encerra processos?', 'Não. Ele só lê. Não há botão que pare nada, então dá para deixar aberto sem medo.'],
  ['Aparece senha na lista de comandos?', 'Senhas, tokens e chaves passados na linha de comando são trocados por asteriscos antes de sair do servidor.'],
  ['Preciso de Docker?', 'Para rodar, sim. Ele mostra os processos do servidor inteiro, inclusive os que estão fora de contêiner.'],
  ['Quanto custa?', 'Hoje é instalado sob pedido. Escreva dizendo o tamanho do servidor e a resposta vem com o valor.'],
]

export default function Pagina() {
  return (
    <div className="ram">
      <Abertura />
      <Dados s={s} sistema="Linux" /><a className="pular" href="#conteudo">Ir para o conteúdo</a>
      <header className="r-topo"><a href="#topo" className="r-marca"><img src="/_v/img/ram.svg" width="34" height="34" alt="" />Monitor de RAM</a><nav aria-label="Seções"><a href="#dia">As 24 horas</a><a href="#quem">Quem usa</a><a href="#perguntas">Perguntas</a></nav><Abrir className="r-btn">Entrar</Abrir></header>
      <main id="conteudo">
        <section className="r-heroi" id="topo"><h1>Quem comeu a memória do servidor?</h1><p>Um servidor de exemplo com 8 GB, em quadradinhos de 16 MB. Passe por eles e veja o dono de cada um. No seu, os nomes serão os seus.</p></section>
        <Mapa />
        <section className="r-texto"><h2>Memória cheia nem sempre é problema</h2><div><p>O Linux usa o que sobra para guardar arquivos e devolve assim que um programa pede. Por isso o &quot;95% em uso&quot; de muito painel assusta à toa.</p><p>Aqui, o que é dos programas, o que é cache e o que está livre aparecem separados. O número que importa é o <b>disponível</b>.</p></div></section>

        <section id="dia" className="r-dia"><h2>O travamento foi às 3h12. Você viu às 9h.</h2><p>O histórico guarda as últimas 24 horas e marca a hora em que o sistema derrubou alguém por falta de memória.</p>
          <div className="r-eixo" tabIndex={0} role="group" aria-label="Gráfico de exemplo"><svg viewBox="0 0 1200 380" role="img" aria-label="Exemplo de 24 horas: a memória sobe até o limite às 3h12, um contêiner é derrubado e o uso cai"><g stroke="#262b36">{[60, 140, 220, 300].map((y) => <path key={y} d={`M0 ${y}H1200`} />)}</g><g fill="#a0a7b6" fontSize="17">{['20h', '0h', '4h', '8h', '12h', '16h'].map((h, i) => <text key={h} x={i * 214 + 4} y="368">{h}</text>)}<text x="4" y="50">8 GB</text></g>
            <path d="M0 210C60 200 90 214 140 196s80-40 130-52 70-30 100-64l14-18 4 120C420 196 470 188 540 192s120 10 190-6 120-26 200-12 160 14 270-4V340H0Z" fill="#2dd4bf" opacity=".16" /><path d="M0 210C60 200 90 214 140 196s80-40 130-52 70-30 100-64l14-18 4 120C420 196 470 188 540 192s120 10 190-6 120-26 200-12 160 14 270-4" fill="none" stroke="#2dd4bf" strokeWidth="4" strokeLinejoin="round" />
            <path d="M385 40V340" stroke="#f87171" strokeWidth="2" strokeDasharray="6 6" /><circle cx="384" cy="62" r="9" fill="#f87171" /><g transform="translate(404 26)"><rect width="318" height="66" rx="8" fill="#7f1d1d" /><text x="18" y="28" fill="#fff" fontSize="19" fontWeight="700">3h12, chatwoot derrubado</text><text x="18" y="52" fill="#fecaca" fontSize="17">passou do limite de 1 GB</text></g></svg></div></section>

        <section id="quem" className="r-quem"><div><h2>O pico conta mais que o agora</h2><p>Um serviço pode estar calmo neste minuto e ter batido no teto de madrugada. A tabela guarda o maior uso de cada um, o limite dele e quantas vezes foi derrubado.</p></div>
          <div className="r-rolar" tabIndex={0} role="region" aria-label="Tabela de contêineres"><table><thead><tr><th>Serviço</th><th>Agora</th><th>Pico</th><th>Limite</th><th>Derrubado</th></tr></thead><tbody>{LINHAS.map(([n, a, p, l, v, o]) => <tr key={n} data-o={o || undefined}><th scope="row">{n}<i><em style={{ width: `${v}%` }} /></i></th><td className="num">{a}</td><td className="num">{p}</td><td className="num">{l}</td><td>{o || 'nunca'}</td></tr>)}</tbody></table></div></section>

        <section className="r-tres"><h2>E mais fundo, se precisar</h2><dl>{[['Cada processo', 'com o contêiner de que faz parte, a memória própria, a de arquivos e o swap'], ['Busca', 'pelo nome, pelo número ou por um pedaço do comando'], ['Swap', 'quanto já foi para o disco, que é quando tudo fica lento'], ['Kernel', 'a parte que nenhum programa admite que usa']].map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl></section>
        <section id="perguntas" className="r-faq"><h2>Perguntas</h2><div>{PERGUNTAS.map(([p, r], i) => <details key={p} open={i === 0}><summary>{p}</summary><p>{r}</p></details>)}</div></section>
        <section className="r-fim"><h2>Antes de pagar por um servidor maior, veja quem está ocupando este.</h2><a href={PEDIDO} className="r-btn cheio">Quero no meu servidor</a></section>
      </main>
      <footer className="r-rodape"><p>Feito por <a href="https://www.estevamsouza.com.br">Estevam Souza</a></p><ul><LinksLegais /></ul></footer>
      <ChatSistema canal="ram" />
    </div>
  )
}
