# Salomão com IA no link do GitHub

O site no GitHub Pages não tem servidor, então a IA passa por este "servidorzinho" (`worker.js`),
que roda de graça na Cloudflare e guarda a chave da API escondida. O site nunca vê a chave.

## 1. Chave da API (Anthropic)

1. Entre em https://console.anthropic.com e crie a conta.
2. Em **Billing**, coloque crédito (começa com US$ 5). Em **Limits**, defina um limite mensal de gasto,
   assim nunca passa do que vocês quiserem.
3. Em **API Keys**, crie uma chave e copie (começa com `sk-ant-`). Não mande essa chave pra ninguém.

Custo aproximado: uma conversa normal com o Salomão custa poucos centavos de real; um plano sob medida, um pouco mais.

## 2. Servidorzinho (Cloudflare, grátis)

1. Crie a conta em https://dash.cloudflare.com.
2. **Workers & Pages** > **Create** > **Create Worker** > dê o nome `salomao` > **Deploy**.
3. **Edit code**: apague tudo, cole o conteúdo de `worker.js` e clique **Deploy**.
4. Volte ao worker > **Settings** > **Variables and Secrets** > **Add**:
   tipo **Secret**, nome `ANTHROPIC_API_KEY`, valor = a chave do passo 1. Salve.
5. Copie o endereço do worker (algo como `https://salomao.SEU-NOME.workers.dev`).

## 3. Ligar no site

No `index.html`, troque a linha

    const URL_SALOMAO="";

pelo endereço do passo 2.5, por exemplo `const URL_SALOMAO="https://salomao.seu-nome.workers.dev";`
(ou mande o endereço pro Claude que ele troca e publica).

## Segurança

- Só o endereço `https://twinmarkh-art.github.io` (e o computador local, para testes) pode usar o worker.
- Cada pedido tem tamanho máximo, e o limite de gasto do passo 1.2 protege a conta.
- Se a chave vazar: apague ela no console da Anthropic, crie outra e troque no passo 2.4.
