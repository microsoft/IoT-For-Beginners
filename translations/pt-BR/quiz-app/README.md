# Questionários

Estes são os questionários pré e pós-aula de [IoT for Beginners](https://aka.ms/iot-beginners). O aplicativo usa Vue 3, Vue Router 4 e Vue I18n 11, com Vite para desenvolvimento e builds de produção.

As perguntas do questionário são incorporadas ao pacote a partir de `src/assets/translations`. Mantenha o formato JSON existente ao editar as perguntas; o texto das perguntas é exibido como texto simples, não como HTML ou expressões de mensagens de tradução.

## Configuração do projeto

Instale Node.js 22.12 ou mais recente na linha Node 22, ou Node 24 ou mais recente. Na pasta `quiz-app` , instale as versões exatas registradas no arquivo de lock:

```sh
npm ci
```

Inicie o servidor de desenvolvimento e abra a URL localhost exibida no terminal:

```sh
npm run serve
```

O servidor de desenvolvimento é vinculado a `127.0.0.1`. Mantenha-o local: não é um servidor de produção e não deve ser exposto à Internet.

## Build e verificação

Gere os arquivos estáticos de produção em `dist`, depois verifique o código-fonte com ESLint:

```sh
npm run build
npm run lint
```

Para testar o build de produção localmente, execute `npm run preview`. Tanto os comandos de desenvolvimento quanto os de pré-visualização são apenas para uso local.

Os testes de regressão no navegador abrangem os quatro idiomas compatíveis, as respostas e a conclusão dos questionários, a navegação e entradas de idioma não compatíveis. Depois de compilar o aplicativo de questionário acima, execute estes comandos na raiz do repositório para instalar as dependências de teste e o navegador e, em seguida, executar os testes:

```sh
npm ci
npx playwright install chromium
npm run test:quiz
```

## Implantação no Azure

Implante o conteúdo de `quiz-app/dist`, não a árvore de código-fonte nem o servidor de desenvolvimento. Em [Azure Static Web Apps](https://learn.microsoft.com/azure/static-web-apps/getting-started), conecte seu fork e use estas configurações de build:

| Configuração | Valor |
| --- | --- |
| Localização do aplicativo | `quiz-app` |
| Localização da API | Deixe vazio |
| Localização de saída | `dist` |
| Node.js | Uma versão compatível com `package.json` |

Deixe o Azure gerar o fluxo de trabalho de implantação e armazene o token de implantação como um segredo do GitHub Actions. Nunca coloque o token no código-fonte.

O arquivo incluído `public/staticwebapp.config.json` reescreve rotas do lado do cliente, como `/quiz/1` para `index.html`, para que atualizar uma URL de questionário funcione. Outros hosts estáticos precisam do mesmo fallback de histórico. Para implantar em um subdiretório, defina a opção `base` em `vite.config.mjs`; o roteador usa essa base automaticamente.

Créditos: baseado em [simple-quiz-vue](https://github.com/arpan45/simple-quiz-vue).

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido usando o serviço de tradução por IA [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, por favor, esteja ciente de que traduções automatizadas podem conter erros ou imprecisões. O documento original em seu idioma nativo deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas decorrentes do uso desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->