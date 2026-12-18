# Quizzes

These are the pre- and post-lecture quizzes for [IoT for Beginners](https://aka.ms/iot-beginners). The app uses Vue 3, Vue Router 4 and Vue I18n 11, with Vite for development and production builds.

Quiz questions are bundled from `src/assets/translations`. Keep their existing JSON format when editing questions; question text is displayed as plain text, not HTML or translation-message expressions.

## Project setup

Install Node.js 22.12 or newer on the Node 22 line, or Node 24 or newer. From the `quiz-app` folder, install the exact versions recorded in the lockfile:

```sh
npm ci
```

Start the development server, then open the localhost URL printed in your terminal:

```sh
npm run serve
```

The development server binds to `127.0.0.1`. Keep it local: it is not a production server and should not be exposed to the Internet.

## Build and check

Build static production files in `dist`, then check the source with ESLint:

```sh
npm run build
npm run lint
```

To try the production build locally, run `npm run preview`. Both development and preview commands are local-only.

Browser regression tests cover all four supported locales, quiz answers and completion, navigation, and unsupported locale inputs. After building the quiz app above, run these commands from the repository root to install the test dependencies and browser, then run the tests:

```sh
npm ci
npx playwright install chromium
npm run test:quiz
```

## Deploying to Azure

Deploy the contents of `quiz-app/dist`, not the source tree or development server. In [Azure Static Web Apps](https://learn.microsoft.com/azure/static-web-apps/getting-started), connect your fork and use these build settings:

| Setting | Value |
| --- | --- |
| App location | `quiz-app` |
| API location | Leave empty |
| Output location | `dist` |
| Node.js | A version supported by `package.json` |

Let Azure generate the deployment workflow and store its deployment token as a GitHub Actions secret. Never put the token in source code.

The included `public/staticwebapp.config.json` rewrites client-side routes such as `/quiz/1` to `index.html`, so refreshing a quiz URL works. Other static hosts need the same history fallback. To deploy under a subdirectory, set Vite's `base` option in `vite.config.mjs`; the router uses that base automatically.

Credits: Based on [simple-quiz-vue](https://github.com/arpan45/simple-quiz-vue).

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
This document has been translated using AI translation service [Co-op Translator](https://github.com/Azure/co-op-translator). While we strive for accuracy, please be aware that automated translations may contain errors or inaccuracies. The original document in its native language should be considered the authoritative source. For critical information, professional human translation is recommended. We are not liable for any misunderstandings or misinterpretations arising from the use of this translation.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->