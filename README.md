# Páginas de venda

As páginas de apresentação de cinco sistemas, num projeto Next.js só, exportado em arquivos e servido por um nginx de 3 MB de memória.

| Página | Endereço | Desenho |
|---|---|---|
| Central do Mac | https://mac.estevamsouza.com.br | cinza claro, relevo suave, vermelho |
| Teclado Vivo | https://digitar.estevamsouza.com.br | creme, laranja, teste de 15 s que funciona |
| VPS Dashboard | https://vps-dashboard.estevamsouza.com.br | verde escuro e amarelo |
| Domínios | https://dominios.estevamsouza.com.br | seis páginas (`/recursos`, `/consulta`, `/vencimento`, `/guia-dns`, `/checklist`), painéis de cor e desenhos de traço. A consulta lê o registro oficial e o DNS direto do navegador (`lib/consulta.ts`) |
| Monitor de RAM | https://ram.estevamsouza.com.br | escuro, mapa de memória em blocos |

## Como convive com os sistemas

Os sistemas não mudaram. A rota `deploy/zz-paginas.yaml` do Traefik entrega a página só na raiz e só a quem ainda não usa o sistema. O botão Entrar passa por `/_v/abrir`, que põe o cookie `painel` e volta para a raiz, agora do sistema. Quem já tem sessão ou dados no navegador vai direto. `/conhecer` mostra a página sempre.

Mac e Teclado Vivo não tinham documentos legais, robots e sitemap: saem daqui (`lib/legal.ts`). Os outros três têm os próprios.

## Trabalhar

```bash
npm install && npx next build        # confere
deploy/deploy.sh                     # publica, de uma cópia fora do HD
```

Textos nas próprias páginas (`app/<chave>/page.tsx`); nome, descrição e endereço em `lib/sites.ts`. Só entram fatos conferidos no código de cada sistema; o que é ilustração está marcado como exemplo.

Voltar atrás: na VPS, apagar `/etc/easypanel/traefik/config/zz-paginas.yaml`.
