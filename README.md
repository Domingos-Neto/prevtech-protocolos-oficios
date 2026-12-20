# PrevTech - Controle de Protocolos e Ofícios (cliente PWA)

Site estático autocontido (sem CDN e sem dependências): `index.html`,
`manifest.webmanifest`, `sw.js` e ícone (`icon.svg`,
selo circular branco PrevTech embutido). Fala com o servidor de
licenças em `https://prevtech-license-server.onrender.com` (rotas
`/v1/protocolos/*`).

Versão **compartilhada por instituto**: o código `PROT-XXXX-XXXX-XXXX` é
do instituto cliente e serve para o primeiro acesso — cria o instituto e
o usuário administrador. Depois, toda a equipe entra com e-mail e senha,
de qualquer aparelho, e todos veem os mesmos protocolos e ofícios.

Funcionalidades: dashboard (total, recebidos, em análise, respondidos,
atrasados, vencendo, gráfico por status e próximos prazos), protocolos e
ofícios com número/tipo/remetente/assunto/setor/responsável/descrição/
data de recebimento/prazo/status (recebido, em análise, respondido,
arquivado), busca e filtros por status e setor, selos **ATRASADO** e
**VENCENDO**, detalhe com mudança de status, anexos (até 5 MB, enviar/
baixar/excluir), histórico, exclusão pelo administrador, gestão de
usuários pelo administrador, recuperação e troca de senha e exportação
para Excel (CSV `protocolos.csv`).

## Como o instituto usa

1. Abrir o endereço do sistema e, no primeiro acesso, informar o código
   **PROT-** recebido na compra.
2. Criar o instituto e o usuário administrador (nome, e-mail e senha).
3. Em **Usuários**, o administrador cadastra a equipe (nome, e-mail,
   senha e tipo). Cada pessoa entra com seu e-mail e senha — não precisa
   do código de novo.
4. Cadastrar os documentos em **Protocolos → Novo protocolo**,
   acompanhar prazos no **Dashboard** e anexar/mudar o status no detalhe.
5. Se a licença vencer ou for bloqueada, o acesso fecha até a renovação.

## Como publicar no GitHub Pages (quando aprovado)

> Ordem obrigatória do padrão PrevTech: publicar e verificar primeiro o
> servidor (módulo Protocolos no servidor de licenças) e só depois esta
> tela que pede o código. Não publicar este cliente antes disso.

1. Publicar primeiro a atualização do servidor de licenças (módulo
   Protocolos, produto `PROT-` registrado) e conferir ao vivo
   (`/health` e rotas `/v1/protocolos/*`).
2. Domingos cria um repositório **público** novo (sugestão:
   `prevtech-protocolos-oficios`), sem README inicial, e libera o acesso
   do Muse a ele (Only select repositories, mantendo os demais
   marcados).
3. Subir estes arquivos na branch `main`: `index.html`,
   `manifest.webmanifest`, `sw.js`, `icon.svg` e este README.
4. No repositório: **Settings → Pages → Build and deployment →
   Deploy from a branch → `main` / `(root)` → Save**.
5. Em 1–2 minutos o sistema fica em
   `https://domingos-neto.github.io/prevtech-protocolos-oficios/`.
   Conferir ao vivo: página, manifesto, ícones, service worker e tela de
   ativação PROT-.
6. Gerar uma licença PROT de teste no `/admin`, fazer o teste fictício
   ponta a ponta (primeiro acesso, usuário da equipe, protocolo, anexo,
   mudança de status, exportação CSV e rejeição de código de outro
   sistema), pedir o teste do Domingos no celular e revogar o código de
   teste depois.

Nenhum dado do instituto fica neste repositório: usuários, protocolos,
anexos e histórico ficam só no servidor (banco privado), nunca na
página. Não há código de demonstração nesta versão.

## Como testar localmente (antes de publicar)

1. Na pasta `license-server`, rodar o servidor local:
   `npm install` (uma vez) e `npm run dev` (sobe em
   `http://localhost:3333`, com banco em memória se não houver
   `DATABASE_URL`).
2. Gerar uma licença PROT de teste no painel local
   `http://localhost:3333/admin` (token de desenvolvimento impresso na
   inicialização, se nenhum segredo estiver configurado).
3. Servir esta pasta, por exemplo:
   `python3 -m http.server 8000` dentro de
   `prevtech-protocolos-oficios-pwa/`.
4. Abrir `http://localhost:8000/?api=http://localhost:3333` — o
   parâmetro `?api=` aponta o PWA para o servidor local e fica salvo no
   aparelho. Sem esse parâmetro, o PWA usa o servidor oficial.
5. Usar só dados fictícios no teste.
