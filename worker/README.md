# Cloudflare Worker

## Formulários de contato

O site envia os formulários da Home e da página de Contato para `POST /api/contact`. O Worker valida os campos e encaminha um JSON ao webhook configurado como segredo `IMOBILEAD_WEBHOOK_URL`.

O segredo já está cadastrado no Cloudflare. Para um novo ambiente, cadastre a URL sem adicioná-la ao código ou a `wrangler.jsonc`:

```sh
pnpm exec wrangler secret put IMOBILEAD_WEBHOOK_URL
```

O Worker envia ao Imobilead os campos `nome`, `telefone`, `email`, `produto` e `observacao`. O produto recebe o empreendimento selecionado ou o assunto do contato; a observação reúne assunto, preferência de retorno e mensagem.

## Feed do Instagram

A Home consulta diretamente o feed JSON público do Behold em `https://feeds.behold.so/3va4dzQidHdIK5KDevfg`. O Behold mantém a conexão com o Instagram e fornece as imagens otimizadas. O site exibe até quatro publicações recentes com links para os posts originais. Não há token da Meta, segredo ou rota de Instagram no Worker.

Se a whitelist de domínios for ativada no Behold, inclua `tecvaleconstrutora.com.br` e `www.tecvaleconstrutora.com.br`. Para a prévia, o Behold sempre permite `localhost`.

## Rodar e publicar

```sh
pnpm worker:dev
pnpm worker:deploy
```

O `wrangler.jsonc` publica o build de `dist`, mantém o fallback de rotas da SPA e encaminha `/api/*` ao Worker.

## Atualização imediata da Home

O Sanity deve enviar um webhook de documentos do tipo `empreendimento` para
`https://tecvale-institucional.guilherme-hnr-oli.workers.dev/api/sanity-webhook`, nos eventos de criação,
atualização e exclusão de documentos publicados. Não inclua drafts ou versões.
Use um segredo aleatório no webhook e cadastre o mesmo valor como segredo
`SANITY_WEBHOOK_SECRET` no Worker (`pnpm exec wrangler secret put SANITY_WEBHOOK_SECRET`).
O Worker verifica a assinatura `sanity-webhook-signature` antes de limpar o cache
da Home. Mesmo se o webhook falhar, o cache expira em 60 segundos.
