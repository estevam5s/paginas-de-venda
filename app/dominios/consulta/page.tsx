import { Casca, metaPagina } from '@/components/dominios/base'
import { Consulta } from '@/components/dominios/vivo'
export const metadata = metaPagina('/consulta', 'Quando vence este domínio?', 'Consulta gratuita: data de vencimento, provedor de DNS, SPF, DMARC, DNSSEC e lembrete para o calendário. Lê o registro oficial.')
export default function P() { return <Casca aqui="/consulta"><section className="d-capa ciano"><div className="d-miolo d-meio"><h1>Quando vence este domínio?</h1><p className="d-lead">Escreva o nome. A resposta vem do registro oficial, com a situação do e-mail e do DNS.</p><Consulta /></div></section></Casca> }
