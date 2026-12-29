import { EMAIL } from './sites'

/** Documentos dos dois sistemas que não tinham os seus. Domínios, Monitor e VPS Dashboard têm os próprios. */
type Doc = { titulo: string; blocos: [string, string][] }
const comum = {
  contato: ['Contato', `Responsável: Estevam Souza. Dúvidas e pedidos sobre dados: ${EMAIL}. A resposta sai em até 15 dias.`] as [string, string],
  mudou: ['Mudanças', 'Quando este texto mudar, a data no topo muda junto. Vale o que está publicado aqui.'] as [string, string],
}

export const DOCS: Record<string, Record<string, Doc>> = {
  digitar: {
    termos: { titulo: 'Termos de uso', blocos: [
      ['O que é', 'O Teclado Vivo é um treino de digitação gratuito, aberto a qualquer pessoa, sem anúncio.'],
      ['Conta', 'A conta é opcional e serve para o ranking e o histórico. Use um nome que não ofenda nem se passe por outra pessoa, e guarde a sua senha.'],
      ['Ranking', 'Resultados feitos por programa ou por colagem de texto são retirados, e a conta pode ser encerrada.'],
      ['Garantias', 'O serviço é oferecido como está. Ele pode sair do ar para manutenção, e não há indenização por resultado perdido.'], comum.mudou, comum.contato] },
    privacidade: { titulo: 'Privacidade', blocos: [
      ['Sem conta', 'Os ajustes e o histórico ficam só neste navegador. Você apaga em Ajustes.'],
      ['Com conta', 'Guardamos o nome de usuário, a senha transformada em código que não se desfaz e os resultados dos testes. Não pedimos documento, telefone nem endereço.'],
      ['O que é público', 'O nome de usuário, os resultados no ranking e o perfil.'],
      ['O que não fazemos', 'Não guardamos o que você digita, não vendemos dados e não mostramos anúncio.'],
      ['Chat', 'Conversa do chat: o que você escrever, os arquivos que mandar e o e-mail, se você deixar. Serve para responder e retomar o assunto, e fica no servidor de atendimento do responsável (Chatwoot, na Contabo). Não mande senha nem documento.'],
      ['Registro de acesso', 'O servidor anota endereço de internet, horário e página, por segurança.'], comum.mudou, comum.contato] },
    cookies: { titulo: 'Cookies', blocos: [
      ['tv_sessao', 'Mantém você dentro da conta por até 60 dias. Só existe para quem entrou.'],
      ['painel', 'Lembra que você já abriu o treino, para o endereço ir direto a ele. Dura um ano e não identifica ninguém.'],
      ['No navegador', 'Os ajustes e o histórico ficam no armazenamento do navegador, e não são enviados sem conta.'],
      ['Chat', 'Se você mandar mensagem, o navegador guarda o código da conversa, para você continuar de onde parou. Sem mensagem, nada é guardado pelo chat.'], comum.contato] },
    lgpd: { titulo: 'LGPD', blocos: [
      ['Base legal', 'Execução do serviço que você pediu, para a conta e o ranking; legítimo interesse, para o registro de segurança.'],
      ['Seus direitos', 'Saber o que existe sobre você, corrigir, levar uma cópia e apagar tudo. Escreva do jeito que preferir, dizendo o nome de usuário.'],
      ['Onde fica', 'Num servidor próprio, alugado da Contabo. Quando a conta é apagada, os resultados saem do ranking.'], comum.contato] },
  },
  mac: {
    termos: { titulo: 'Termos de uso', blocos: [
      ['O que é', 'A Central do Mac é um painel para acompanhar e cuidar de um Mac em que o dono instalou o agente.'],
      ['Uso permitido', 'Instale só em computador seu ou com autorização de quem é dono.'],
      ['Ações que apagam', 'Toda exclusão mostra antes o que será removido. Quem confirma é responsável pela escolha. Tenha uma cópia do que importa.'],
      ['Garantias', 'O sistema é oferecido como está. Sem o Mac ligado e conectado, o painel não tem o que mostrar.'], comum.mudou, comum.contato] },
    privacidade: { titulo: 'Privacidade', blocos: [
      ['De onde vêm os dados', 'Do seu Mac, na hora em que você abre a tela, por uma conexão que ele mesmo abre. O servidor do meio repassa e não guarda.'],
      ['O que passa', 'Nomes e tamanhos de arquivos, processos, portas, programas instalados e medidas do computador.'],
      ['Backup', 'Só existe se você ligar. As pastas escolhidas vão para o servidor configurado, e podem ser apagadas de lá.'],
      ['Código de pareamento', 'Fica no Mac e no navegador que você autorizou. O servidor não o guarda.'],
      ['Chat', 'Conversa do chat: o que você escrever, os arquivos que mandar e o e-mail, se você deixar. Serve para responder e retomar o assunto, e fica no servidor de atendimento do responsável (Chatwoot, na Contabo). Não mande senha nem documento.'],
      ['Registro de acesso', 'O servidor anota endereço de internet, horário e página, por segurança.'], comum.mudou, comum.contato] },
    cookies: { titulo: 'Cookies', blocos: [
      ['painel', 'Lembra que você já abriu o painel neste navegador, para o endereço ir direto a ele. Dura um ano e não identifica ninguém.'],
      ['No navegador', 'O código de pareamento e as preferências de tela ficam no armazenamento do navegador. Apague os dados do site para desfazer.'],
      ['Chat', 'Se você mandar mensagem no chat, o navegador guarda o código da conversa, para você continuar de onde parou. Sem mensagem, nada é guardado pelo chat.'], comum.contato] },
    lgpd: { titulo: 'LGPD', blocos: [
      ['Papel de cada um', 'Os dados do Mac são do dono do Mac. O sistema só os transporta até a tela dele.'],
      ['Seus direitos', 'Saber, corrigir, copiar e apagar. O que vier por e-mail fica guardado só enquanto a conversa durar.'],
      ['Onde fica', 'O servidor que repassa é próprio, alugado da Contabo.'], comum.contato] },
  },
}
