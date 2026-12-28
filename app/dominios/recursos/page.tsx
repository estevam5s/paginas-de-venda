import { Capa, Casca, metaPagina } from '@/components/dominios/base'
import { Abas } from '@/components/dominios/vivo'
import { Porta } from '@/components/dominios/riscos'
export const metadata = metaPagina('/recursos', 'O que o painel faz', 'Vencimento, subdomínios, certificados, zona DNS, custos, histórico e segurança do painel Domínios, com o que ele não faz.')
const R: [string, string, string[]][] = [
  ['Domínios', 'A ficha de cada nome', ['Registrador, situação, criação e validade lidos do RDAP', 'Servidores de DNS e quem é o provedor', 'Custo por ano e renovação automática ou na mão', 'Etiquetas e notas suas', 'Nomes de terceiros, sem consultar o titular']],
  ['Subdomínios', 'Todas as portas da casa', ['Origem de cada um: Traefik, Cloudflare ou à mão', 'Endereço IP, CNAME e se aponta para o seu servidor', 'Resposta do site e tempo em milissegundos', 'Destaque para o que ficou sem DNS']],
  ['Certificados', 'O cadeado do navegador', ['Validade lida do certificado que o site entrega', 'Ordem pelo que vence primeiro']],
  ['Zona DNS', 'Edição pela Cloudflare', ['Lista, cria, altera e apaga registros', 'Token conferido na hora e guardado cifrado', 'Vários tokens, cada um com um rótulo']],
  ['Registro', 'Quem fez o quê', ['Entradas e tentativas recusadas', 'Mudanças de DNS, cadastros e tokens', 'Hora e endereço de origem']],
  ['Segurança', 'Uma pessoa, várias provas', ['Sem tela de cadastro', 'Chave física, biometria e autenticador', 'Códigos de recuperação de uso único']],
]
export default function P() {
  return <Casca aqui="/recursos"><Capa cor="amarelo" t="O que ele faz, sem adjetivo" sub="Seis partes. No fim, o que ele ainda não faz." arte={<Porta />} /><section className="d-sec d-miolo d-linhas">{R.map(([n, t, l]) => <article key={n}><p>{n}</p><h2>{t}</h2><ul>{l.map((x) => <li key={x}>{x}</li>)}</ul></article>)}</section><section className="d-sec d-miolo topo0"><Abas /></section><section className="rosa d-faixa"><div className="d-miolo d-dupla"><h2>O que ele não faz</h2><ul className="d-nao"><li>Não compra, transfere nem renova domínio.</li><li>Não envia e-mail nem mensagem de aviso.</li><li>Não edita DNS fora da Cloudflare.</li><li>Não tem equipe: é uma conta por instalação.</li></ul></div></section></Casca>
}
