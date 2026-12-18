# Quiz dem

Dis na quizzes wey dem dey do before and after lecture for [IoT for Beginners](https://aka.ms/iot-beginners). Di app dey use Vue 3, Vue Router 4 and Vue I18n 11, while Vite dey handle development and production builds.

Dem bundle quiz questions from `src/assets/translations`. When you dey edit questions, keep di JSON format wey dem get already; dem dey show question text as plain text, no be HTML or translation-message expressions.

## Set up di project

Install Node.js 22.12 or newer for di Node 22 line, or Node 24 or newer. From di `quiz-app` folder, install di exact versions wey dey inside di lockfile:

```sh
npm ci
```

Start di development server, then open di localhost URL wey terminal print:

```sh
npm run serve
```

Di development server dey bind to `127.0.0.1`. Keep am for your local machine: e no be production server, and make you no expose am to di Internet.

## Build and check

Build static production files for `dist`, then use ESLint check di source:

```sh
npm run build
npm run lint
```

To try di production build for your local machine, run `npm run preview`. Di development and preview commands dey work only for your local machine.

Browser regression tests dey cover all four supported locales, quiz answers and completion, navigation, and locale inputs wey no dey supported. After you build di quiz app wey dey above, run these commands from di repository root to install di test dependencies and browser, then run di tests:

```sh
npm ci
npx playwright install chromium
npm run test:quiz
```

## Deploy to Azure

Deploy di contents of `quiz-app/dist`, no be di source tree or development server. For [Azure Static Web Apps](https://learn.microsoft.com/azure/static-web-apps/getting-started), connect your fork and use these build settings:

| Setting | Value |
| --- | --- |
| App location | `quiz-app` |
| API location | Leave am empty |
| Output location | `dist` |
| Node.js | Version wey `package.json` |

Make Azure generate di deployment workflow and save di deployment token as GitHub Actions secret. No ever put di token inside source code.

Di included `public/staticwebapp.config.json` dey rewrite client-side routes like `/quiz/1` go `index.html`, so refreshing quiz URL go work. Other static hosts need di same history fallback. To deploy under subdirectory, set Vite `base` option for `vite.config.mjs`; di router go use dat base automatically.

Credits: E dey based on [simple-quiz-vue](https://github.com/arpan45/simple-quiz-vue).

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dis document don translate wit AI translation service [Co-op Translator](https://github.com/Azure/co-op-translator). Even tho we dey try make am correct, abeg make you know say automated translation fit get errors or mistakes. Di original document for dia own language na im be di correct source. For important info, make person wey sabi human translation do am. We no go responsible for any misunderstanding or wrong understanding wey fit happen because of dis translation.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->