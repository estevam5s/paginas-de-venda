import type { Metadata } from 'next'

export const EMAIL = 'contato@estevamsouza.com.br'
export type Site = { chave: string; nome: string; host: string; titulo: string; descricao: string; cor: string; legal: string }

export const SITES: Record<string, Site> = {
  mac: { chave: 'mac', nome: 'Central do Mac', host: 'mac.estevamsouza.com.br', titulo: 'Central do Mac: cuide do seu Mac de qualquer lugar',
    descricao: 'Processos, portas, disco, programas, bateria e backup do Mac num painel só, aberto pelo navegador e sem deixar uma porta aberta no computador.', cor: '#edecec', legal: '/legal' },
  digitar: { chave: 'digitar', nome: 'Teclado Vivo', host: 'digitar.estevamsouza.com.br', titulo: 'Teclado Vivo: treino de digitação em português',
    descricao: 'Teste de digitação por tempo, palavras, citação e código, em português e inglês, com ranking e sete temas. Grátis e sem anúncio.', cor: '#fff6ec', legal: '/legal' },
  vps: { chave: 'vps', nome: 'VPS Dashboard', host: 'vps-dashboard.estevamsouza.com.br', titulo: 'VPS Dashboard: o servidor inteiro numa tela',
    descricao: 'CPU, memória, contêineres, terminal, firewall, certificados e logs de um servidor Linux num painel que roda dentro dele.', cor: '#ffffff', legal: '/legal' },
  dominios: { chave: 'dominios', nome: 'Domínios', host: 'dominios.estevamsouza.com.br', titulo: 'Domínios: nenhum nome vence sem você saber',
    descricao: 'Validade, registrador, DNS, certificado e resposta de todos os seus domínios e subdomínios, conferidos a cada 30 minutos.', cor: '#f6f5f2', legal: '/legal' },
  ram: { chave: 'ram', nome: 'Monitor de RAM', host: 'ram.estevamsouza.com.br', titulo: 'Monitor de RAM: quem está usando a memória do servidor',
    descricao: 'A memória de um servidor Linux ao vivo e nas últimas 24 horas, por contêiner e por processo, com aviso de quem foi derrubado.', cor: '#0f1115', legal: '/legal' },
}

export function meta(s: Site): Metadata {
  const url = `https://${s.host}/`
  return {
    title: s.titulo, description: s.descricao, metadataBase: new URL(url), alternates: { canonical: url },
    icons: { icon: `/_v/img/${s.chave}.${s.chave === 'mac' ? 'png' : 'svg'}` }, robots: { index: true, follow: true },
    openGraph: { title: s.titulo, description: s.descricao, url, siteName: s.nome, locale: 'pt_BR', type: 'website', images: [{ url: `/_v/img/og-${s.chave}.png`, width: 1200, height: 630 }] },
    twitter: { card: 'summary_large_image' },
  }
}

export const LEGAIS: [string, string][] = [['termos', 'Termos de uso'], ['privacidade', 'Privacidade'], ['cookies', 'Cookies'], ['lgpd', 'LGPD']]
