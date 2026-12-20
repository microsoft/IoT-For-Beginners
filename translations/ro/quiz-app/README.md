# Chestionare

Acestea sunt chestionarele de dinaintea și de după curs pentru [IoT for Beginners](https://aka.ms/iot-beginners). Aplicația folosește Vue 3, Vue Router 4 și Vue I18n 11, iar Vite este folosit pentru dezvoltare și compilările de producție.

Întrebările chestionarului sunt incluse din `src/assets/translations`. Păstrați formatul JSON existent atunci când editați întrebările; textul întrebărilor este afișat ca text simplu, nu ca HTML sau expresii de mesaje de traducere.

## Configurarea proiectului

Instalați Node.js 22.12 sau o versiune mai nouă din linia Node 22, ori Node 24 sau o versiune mai nouă. Din directorul `quiz-app` instalați versiunile exacte înregistrate în fișierul de blocare:

```sh
npm ci
```

Porniți serverul de dezvoltare, apoi deschideți URL-ul localhost afișat în terminal:

```sh
npm run serve
```

Serverul de dezvoltare ascultă la `127.0.0.1`. Păstrați-l local: nu este un server de producție și nu trebuie expus pe Internet.

## Compilare și verificare

Compilați fișierele statice de producție în `dist`, apoi verificați codul sursă cu ESLint:

```sh
npm run build
npm run lint
```

Pentru a testa local compilarea de producție, rulați `npm run preview`. Atât comenzile de dezvoltare, cât și cele de previzualizare sunt doar pentru utilizare locală.

Testele de regresie în browser acoperă toate cele patru locale acceptate, răspunsurile și finalizarea chestionarelor, navigarea și intrările pentru locale neacceptate. După compilarea aplicației de chestionare de mai sus, rulați aceste comenzi din rădăcina depozitului pentru a instala dependențele de testare și browserul, apoi rulați testele:

```sh
npm ci
npx playwright install chromium
npm run test:quiz
```

## Implementarea în Azure

Implementați conținutul din `quiz-app/dist`, nu arborele sursă sau serverul de dezvoltare. În [Azure Static Web Apps](https://learn.microsoft.com/azure/static-web-apps/getting-started), conectați fork-ul și folosiți aceste setări de compilare:

| Setare | Valoare |
| --- | --- |
| Locația aplicației | `quiz-app` |
| Locația API-ului | Lăsați necompletat |
| Locația de ieșire | `dist` |
| Node.js | O versiune acceptată de `package.json` |

Lăsați Azure să genereze fluxul de lucru de implementare și să stocheze tokenul de implementare ca secret GitHub Actions. Nu includeți niciodată tokenul în codul sursă.

Fișierul inclus `public/staticwebapp.config.json` rescrie rutele de pe partea clientului, precum `/quiz/1` către `index.html`, astfel încât reîmprospătarea unui URL de chestionar să funcționeze. Alte gazde statice au nevoie de aceeași rezervă pentru istoricul navigării. Pentru a implementa într-un subdirector, setați opțiunea `base` din `vite.config.mjs`; routerul folosește automat această bază.

Credite: Bazat pe [simple-quiz-vue](https://github.com/arpan45/simple-quiz-vue).

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Declinare a responsabilității**:
Acest document a fost tradus folosind serviciul de traducere AI [Co-op Translator](https://github.com/Azure/co-op-translator). În timp ce ne străduim pentru acuratețe, vă rugăm să rețineți că traducerile automate pot conține erori sau inexactități. Documentul original în limba sa nativă trebuie considerat sursa autorizată. Pentru informații critice, se recomandă traducerea profesională realizată de un om. Nu ne asumăm responsabilitatea pentru eventualele neînțelegeri sau interpretări greșite care decurg din utilizarea acestei traduceri.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->