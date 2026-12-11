# Questionários

Estes são os questionários pré-aula e pós-aula de [IoT for Beginners](https://aka.ms/iot-beginners). A aplicação utiliza Vue 3, Vue Router 4 e Vue I18n 11, com Vite para as compilações de desenvolvimento e produção.

As perguntas do questionário são incorporadas a partir de `src/assets/translations`. Ao editar as perguntas, mantenha o formato JSON existente; o texto das perguntas é apresentado como texto simples, não como HTML nem como expressões de mensagens de tradução.

## Configuração do projeto

Instale o Node.js 22.12 ou posterior da linha Node 22, ou o Node 24 ou posterior. A partir da `quiz-app` pasta, instale as versões exatas registadas no ficheiro de bloqueio:

```sh
npm ci
```

Inicie o servidor de desenvolvimento e, em seguida, abra o URL localhost apresentado no terminal:

```sh
npm run serve
```

O servidor de desenvolvimento escuta em `127.0.0.1`. Mantenha-o apenas localmente: não é um servidor de produção e não deve ser exposto à Internet.

## Compilação e verificação

Compile os ficheiros estáticos de produção em `dist`, e, em seguida, verifique o código-fonte com o ESLint:

```sh
npm run build
npm run lint
```

Para experimentar localmente a compilação de produção, execute `npm run preview`. Os comandos de desenvolvimento e de pré-visualização só devem ser executados localmente.

Os testes de regressão no navegador abrangem os quatro idiomas suportados, as respostas e a conclusão dos questionários, a navegação e os idiomas não suportados. Depois de compilar a aplicação de questionários acima, execute estes comandos a partir da raiz do repositório para instalar as dependências e o navegador necessários aos testes e, em seguida, executar os testes:

```sh
npm ci
npx playwright install chromium
npm run test:quiz
```

## Implementação no Azure

Implemente o conteúdo de `quiz-app/dist`, não a árvore do código-fonte nem o servidor de desenvolvimento. Em [Azure Static Web Apps](https://learn.microsoft.com/azure/static-web-apps/getting-started), ligue o seu fork e utilize estas definições de compilação:

| Definição | Valor |
| --- | --- |
| Localização da aplicação | `quiz-app` |
| Localização da API | Deixe vazio |
| Localização de saída | `dist` |
| Node.js | Uma versão suportada por `package.json` |

Permita que o Azure gere o fluxo de trabalho de implementação e guarde o respetivo token de implementação como um segredo do GitHub Actions. Nunca inclua o token no código-fonte.

O ficheiro incluído `public/staticwebapp.config.json` reescreve rotas do lado do cliente, como `/quiz/1` para `index.html`, para que a atualização de um URL de questionário funcione. Outros alojamentos estáticos precisam do mesmo fallback de histórico. Para implementar num subdiretório, defina a opção do Vite `base` em `vite.config.mjs`; o router utiliza automaticamente essa base.

Créditos: Baseado em [simple-quiz-vue](https://github.com/arpan45/simple-quiz-vue).

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido utilizando o serviço de tradução automática [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, esteja ciente de que traduções automáticas podem conter erros ou imprecisões. O documento original na sua língua nativa deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas resultantes da utilização desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->