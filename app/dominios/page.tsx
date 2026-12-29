import { Atalho, Abas } from '@/components/dominios/vivo'
import { Casca, Fontes, PEDIDO, s, Seta } from '@/components/dominios/base'
import { Calendario, Gelo, Lista, Livro, Pipas, Placas, Porta } from '@/components/dominios/riscos'
import Abertura from '@/components/abertura-dominios'
import { meta } from '@/lib/sites'

export const metadata = { ...meta(s), openGraph: { ...meta(s).openGraph } }
const FICHA: [string, string][] = [
  ['Lê a data no registro oficial', 'Você digita o nome. Registrador, situação, criação e validade vêm do RDAP: o do Registro.br para nomes .br e o rdap.org para os outros.'],
  ['Acha os subdomínios sozinho', 'Eles saem das rotas do Traefik do seu servidor e das zonas da Cloudflare que você ligar. Os outros, você acrescenta à mão.'],
  ['Soma quanto todos custam', 'Cada nome guarda custo por ano, renovação automática ou na mão, etiquetas e notas, como o cliente e o que foi combinado.'],
  ['Guarda quem mexeu', 'Entrada, cadastro, troca de registro e token novo ficam escritos com hora e endereço de quem fez.'],
]
const PERGUNTAS: [string, string][] = [
  ['Ele renova o domínio por mim?', 'Não. Ele mostra o que está para vencer e onde o nome está registrado. Quem paga a renovação é você, no registrador.'],
  ['Ele me manda mensagem?', 'Ainda não. O painel destaca o que pede ação quando você abre. Para um lembrete fora dele, a página de consulta gera um evento para o seu calendário.'],
  ['Mexer no DNS por aqui é seguro?', 'A mudança vale na hora, igual à feita na Cloudflare, e fica no histórico. O token é guardado cifrado e pode ser limitado a uma zona só.'],
  ['Funciona com domínio que não é meu?', 'Sim. Um nome de terceiro pode ser acompanhado sem consultar o titular, só para saber se o site responde.'],
  ['Preciso usar Cloudflare?', 'Não. Sem ela você continua vendo validade, resposta do site e certificado. Só a edição da zona depende da Cloudflare.'],
  ['Quanto custa?', 'Hoje é instalado sob pedido, no seu servidor. Escreva dizendo quantos nomes você tem e a resposta vem com o valor.'],
]
export default function Pagina() {
  return (
    <Casca>
      <Abertura />
      <section className="d-heroi ciano" id="topo"><div className="d-miolo"><div className="d-heroi-t"><h1>O nome vence num dia. <span>O site some.</span></h1><p className="d-lead">Todos os seus domínios numa tela, com a data de vencimento, para onde cada um aponta e se o site responde agora.</p><Atalho /></div><div className="d-heroi-a"><Pipas /><p className="d-caixa"><b>30 min</b>entre uma conferência e outra</p></div></div>
        <div className="d-miolo d-le"><p>Lê direto de</p><ul>{['Registro.br', 'RDAP.org', 'Traefik', 'Cloudflare', 'Certificado do site'].map((x) => <li key={x}>{x}</li>)}</ul></div></section>

      <section className="d-sec d-miolo"><div className="d-centro"><h2>Bate na porta e olha o calendário</h2><p>São as duas coisas que ninguém lembra de fazer todo dia.</p></div>
        <div className="d-par"><div><Porta /><h3>De meia em meia hora</h3><p>Resolve o nome, abre o site, mede a demora e lê o certificado de cada subdomínio.</p></div><div><Calendario /><h3>Do primeiro ao último dia</h3><p>Põe os vencimentos em ordem. O que falta menos de um mês fica em destaque.</p></div></div></section>

      <section className="amarelo d-faixa"><div className="d-miolo d-dupla"><div className="d-arte"><Livro /><p className="d-caixa a"><b>1</b>pessoa por painel, sem cadastro</p><p className="d-caixa b"><b>3</b>camadas depois da senha</p></div><div><h2>Cada nome tem uma ficha</h2><div className="d-abre">{FICHA.map(([t, d], i) => <details key={t} name="ficha" open={i === 0}><summary>{t}</summary><p>{d}</p></details>)}</div><a className="d-btn" href="/recursos">Ver os recursos <Seta /></a></div></div></section>

      <section className="d-sec d-miolo" id="telas"><div className="d-centro"><h2>Quatro telas e nenhuma planilha</h2><p>Os nomes abaixo são inventados. As colunas são as do painel.</p></div><Abas /></section>

      <section className="verde d-faixa"><div className="d-miolo d-dupla"><div className="d-arte"><Gelo /></div><div className="d-fato"><h2>Congelado.</h2><p className="d-sub">Assim fica um .br que ninguém pagou</p><p className="d-forte">Ele sai do ar e, depois de um período, volta para a fila de registro. Se mais de uma pessoa quiser o nome, pode ir para quem oferecer mais.</p><p>O Registro.br avisa por e-mail 30 dias antes. Se o e-mail do contato está errado, o aviso não chega.</p><a className="d-btn" href="/vencimento">Entender o que acontece <Seta /></a><Fontes l={[['Registro.br, pagamento', 'https://registro.br/ajuda/pagamento-de-dominio/'], ['processo de liberação', 'https://registro.br/dominio/processo-de-liberacao/']]} /></div></div></section>

      <section className="d-sec d-miolo"><h2 className="d-esq">Para usar hoje, sem conta</h2><div className="d-tres">{([['/consulta', 'Consulta', 'Quando vence, quem cuida do DNS e se o e-mail está protegido.', 'Consultar um nome', <Calendario key="l" />], ['/guia-dns', 'Guia de DNS', 'O que é cada tipo de registro e o erro mais comum em cada um.', 'Ler o guia', <Placas key="p" />], ['/checklist', 'Checklist', 'Dezesseis conferências para não perder um nome.', 'Abrir a lista', <Lista key="i" />]] as const).map(([h, t, d, b, a]) => <article key={h}><h3>{t}</h3><p>{d}</p><a className="d-btn redondo" href={h}>{b}</a>{a}</article>)}</div></section>

      <section className="rosa d-faixa"><div className="d-miolo d-dupla"><ul className="d-mosaico" aria-label="Com o que ele fala">{[['Registro.br', 'nomes .br'], ['RDAP.org', 'os outros finais'], ['Cloudflare', 'zonas e registros'], ['Traefik', 'rotas do servidor'], ['PostgreSQL', 'onde os dados ficam'], ['Docker', 'como é instalado']].map(([t, d]) => <li key={t}><b>{t}</b>{d}</li>)}</ul><div><h2>Mora no seu servidor</h2><p className="d-lead">Quem manda no nome manda no e-mail. Por isso o painel é de uma pessoa só e aceita chave física, biometria e aplicativo autenticador depois da senha.</p><a className="d-btn" href={PEDIDO}>Quero o meu <Seta /></a></div></div></section>

      <section className="d-sec d-miolo d-estreito" id="perguntas"><h2 className="d-centro">Perguntas</h2><div className="d-abre fino">{PERGUNTAS.map(([p, r]) => <details key={p}><summary>{p}</summary><p>{r}</p></details>)}</div></section>
    </Casca>
  )
}
