# Questionários

Estes são os questionários pré e pós-aula de [IoT for Beginners](https://aka.ms/iot-beginners). O aplicativo usa Vue 3, Vue Router 4 e Vue I18n 11, com Vite para desenvolvimento e compilações de produção.

As perguntas do questionário são agrupadas em `src/assets/translations`. Ao editar as perguntas, mantenha o formato JSON existente; o texto das perguntas é exibido como texto simples, não como HTML nem como expressões de mensagens de tradução.

## Configuração do projeto

Instale o Node.js 22.12 ou uma versão mais recente da linha Node 22, ou o Node 24 ou uma versão mais recente. Na `quiz-app` pasta, instale as versões exatas registradas no arquivo de bloqueio:

```sh
npm ci
```

Inicie o servidor de desenvolvimento e abra a URL localhost exibida no terminal:

```sh
npm run serve
```

O servidor de desenvolvimento fica vinculado a `127.0.0.1`. Mantenha-o local: ele não é um servidor de produção e não deve ser exposto à Internet.

## Compilar e verificar

Compile os arquivos estáticos de produção em `dist`, depois verifique o código-fonte com o ESLint:

```sh
npm run build
npm run lint
```

Para testar localmente a compilação de produção, execute `npm run preview`. Os comandos de desenvolvimento e de pré-visualização são apenas para uso local.

Os testes de regressão do navegador abrangem os quatro idiomas compatíveis, as respostas e a conclusão dos questionários, a navegação e as entradas de idioma não compatíveis. Depois de compilar o aplicativo de questionários acima, execute estes comandos na raiz do repositório para instalar as dependências de teste e o navegador e, em seguida, executar os testes:

```sh
npm ci
npx playwright install chromium
npm run test:quiz
```

## Implantação no Azure

Implante o conteúdo de `quiz-app/dist`, não a árvore de código-fonte nem o servidor de desenvolvimento. No [Azure Static Web Apps](https://learn.microsoft.com/azure/static-web-apps/getting-started), conecte seu fork e use estas configurações de compilação:

| Configuração | Valor |
| --- | --- |
| Local do aplicativo | `quiz-app` |
| Local da API | Deixe vazio |
| Local de saída | `dist` |
| Node.js | Uma versão compatível com `package.json` |

Deixe o Azure gerar o fluxo de trabalho de implantação e armazene o token de implantação como um segredo do GitHub Actions. Nunca coloque o token no código-fonte.

O arquivo incluído `public/staticwebapp.config.json` reescreve rotas do lado do cliente, como `/quiz/1` para `index.html`, para que atualizar uma URL do questionário funcione. Outros hosts estáticos precisam do mesmo fallback de histórico. Para implantar em um subdiretório, defina a `base` opção em `vite.config.mjs`; o roteador usa essa base automaticamente.

Créditos: baseado em [simple-quiz-vue](https://github.com/arpan45/simple-quiz-vue).

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido usando o serviço de tradução por IA [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, por favor, esteja ciente de que traduções automatizadas podem conter erros ou imprecisões. O documento original em seu idioma nativo deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas decorrentes do uso desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->