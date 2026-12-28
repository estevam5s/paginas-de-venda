import { Capa, Casca, metaPagina } from '@/components/dominios/base'
import { Marcaveis } from '@/components/dominios/vivo'
import { Lista } from '@/components/dominios/riscos'
export const metadata = metaPagina('/checklist', 'Checklist para não perder um domínio', 'Dezesseis conferências sobre posse, vencimento, DNS e e-mail, com marcação guardada só no seu navegador.')
const G: [string, string[]][] = [
  ['De quem é', ['O titular é a empresa ou você, não a agência nem o programador.', 'O e-mail do contato existe e alguém lê.', 'Esse e-mail não usa o próprio domínio. Se o nome cair, o aviso cai junto.', 'A conta do registrador tem segundo fator ligado.']],
  ['Quando vence', ['Você sabe a data de todos os nomes.', 'A renovação automática está ligada onde existe.', 'O cartão cadastrado não venceu.', 'Há um lembrete fora do registrador, no seu calendário.']],
  ['Para onde aponta', ['Nenhum subdomínio aponta para serviço que você já cancelou.', 'O endereço com www e sem www chegam ao mesmo lugar.', 'O certificado renova sozinho e você viu isso acontecer.', 'Existe uma cópia da zona guardada fora do provedor.']],
  ['Se alguém usar seu nome', ['Há um SPF, e só um.', 'O DMARC está em quarantine ou reject.', 'O bloqueio de transferência está ligado, quando o registrador oferece.', 'As variações óbvias do nome estão com você ou foram descartadas de propósito.']],
]
export default function P() { return <Casca aqui="/checklist"><Capa cor="amarelo" t="Dezesseis perguntas, meia hora" sub="Marque o que já está certo. O que sobrar é a sua lista de amanhã." arte={<Lista />} /><section className="d-sec d-miolo"><Marcaveis grupos={G} /></section></Casca> }
