# Chestionare

Acestea sunt chestionarele de dinaintea și de după curs pentru [IoT pentru începători](https://aka.ms/iot-beginners). Aplicația folosește Vue 3, Vue Router 4 și Vue I18n 11, cu Vite pentru dezvoltare și compilări de producție.

Întrebările chestionarelor sunt incluse în pachet din `src/assets/translations`. Păstrați formatul JSON existent atunci când editați întrebările; textul întrebărilor este afișat ca text simplu, nu ca HTML sau expresii pentru mesaje de traducere.

## Configurarea proiectului

Instalați Node.js 22.12 sau o versiune mai nouă din seria Node 22, ori Node 24 sau o versiune mai nouă. Din `quiz-app` director, instalați versiunile exacte înregistrate în fișierul lock:

```sh
npm ci
```

Porniți serverul de dezvoltare, apoi deschideți adresa URL localhost afișată în terminal:

```sh
npm run serve
```

Serverul de dezvoltare ascultă pe `127.0.0.1`. Păstrați-l local: nu este un server de producție și nu trebuie expus la internet.

## Compilare și verificare

Compilați fișierele statice de producție în `dist`, apoi verificați codul sursă cu ESLint:

```sh
npm run build
npm run lint
```

Pentru a testa local compilarea de producție, rulați `npm run preview`. Atât comenzile de dezvoltare, cât și cele de previzualizare sunt destinate exclusiv utilizării locale.

Testele de regresie în browser acoperă toate cele patru limbi acceptate, răspunsurile și finalizarea chestionarelor, navigarea și valorile de limbă nesuportate. După compilarea aplicației de chestionare de mai sus, rulați aceste comenzi din rădăcina depozitului pentru a instala dependențele și browserul necesare testelor, apoi rulați testele:

```sh
npm ci
npx playwright install chromium
npm run test:quiz
```

## Implementarea pe Azure

Implementați conținutul din `quiz-app/dist`, nu arborele sursă sau serverul de dezvoltare. În [Azure Static Web Apps](https://learn.microsoft.com/azure/static-web-apps/getting-started), conectați-vă fork-ul și folosiți aceste setări de compilare:

| Setare | Valoare |
| --- | --- |
| Locația aplicației | `quiz-app` |
| Locația API-ului | Lăsați necompletat |
| Locația rezultatului | `dist` |
| Node.js | O versiune acceptată de `package.json` |

Permiteți Azure să genereze fluxul de lucru pentru implementare și să salveze tokenul de implementare ca secret în GitHub Actions. Nu includeți niciodată tokenul în codul sursă.

Fișierul inclus `public/staticwebapp.config.json` rescrie rutele de pe partea clientului, precum `/quiz/1` către `index.html`, astfel încât reîncărcarea unei adrese URL de chestionar să funcționeze. Alte gazde statice au nevoie de aceeași redirecționare de rezervă pentru istoricul navigării. Pentru a implementa într-un subdirector, setați opțiunea Vite `base` în `vite.config.mjs`; routerul folosește automat această cale de bază.

Credite: Bazat pe [simple-quiz-vue](https://github.com/arpan45/simple-quiz-vue).

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Declinare a responsabilității**:
Acest document a fost tradus folosind serviciul de traducere AI [Co-op Translator](https://github.com/Azure/co-op-translator). În timp ce ne străduim pentru acuratețe, vă rugăm să rețineți că traducerile automate pot conține erori sau inexactități. Documentul original în limba sa nativă trebuie considerat sursa autorizată. Pentru informații critice, se recomandă traducerea profesională realizată de un om. Nu ne asumăm responsabilitatea pentru eventualele neînțelegeri sau interpretări greșite care decurg din utilizarea acestei traduceri.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->