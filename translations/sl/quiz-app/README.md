# Kvizi

To so kvizi pred predavanjem in po njem za [IoT for Beginners](https://aka.ms/iot-beginners). Aplikacija uporablja Vue 3, Vue Router 4 in Vue I18n 11, Vite pa za razvojne in produkcijske gradnje.

Vprašanja kviza so vključena iz `src/assets/translations`. Pri urejanju vprašanj ohranite njihovo obstoječo obliko JSON; besedilo vprašanj je prikazano kot navadno besedilo, ne kot HTML ali izrazi za prevajalska sporočila.

## Nastavitev projekta

Namestite Node.js 22.12 ali novejšo različico v veji Node 22 ali Node 24 ali novejšo različico. V mapi `quiz-app` namestite natančne različice, navedene v datoteki lockfile:

```sh
npm ci
```

Zaženite razvojni strežnik, nato odprite URL localhost, izpisan v terminalu:

```sh
npm run serve
```

Razvojni strežnik se veže na `127.0.0.1`. Ohranite ga lokalnega: ni produkcijski strežnik in ne sme biti izpostavljen internetu.

## Gradnja in preverjanje

Zgradite statične produkcijske datoteke v `dist`, nato z ESLint preverite izvorno kodo:

```sh
npm run build
npm run lint
```

Če želite lokalno preizkusiti produkcijsko gradnjo, zaženite `npm run preview`. Tako razvojni strežnik kot ukazi za predogled so namenjeni samo lokalni uporabi.

Regresijski testi v brskalniku pokrivajo vse štiri podprte jezike, odgovore in dokončanje kviza, navigacijo ter nepodprte vnose za jezikovno oznako. Ko zgoraj zgradite aplikacijo za kvize, zaženite te ukaze iz korena repozitorija, da namestite odvisnosti za teste in brskalnik, nato pa zaženite teste:

```sh
npm ci
npx playwright install chromium
npm run test:quiz
```

## Objava v Azure

Objavite vsebino mape `quiz-app/dist`, ne izvornega drevesa ali razvojnega strežnika. V [Azure Static Web Apps](https://learn.microsoft.com/azure/static-web-apps/getting-started), povežite svoj fork in uporabite te nastavitve gradnje:

| Nastavitev | Vrednost |
| --- | --- |
| Mesto aplikacije | `quiz-app` |
| Mesto API-ja | Pustite prazno |
| Mesto izhodnih datotek | `dist` |
| Node.js | Različica, ki jo podpira `package.json` |

Naj Azure ustvari potek dela za objavo in shrani žeton za objavo kot skrivnost GitHub Actions. Žetona nikoli ne vključite v izvorno kodo.

Vključena datoteka `public/staticwebapp.config.json` preusmerja odjemalske poti, kot je `/quiz/1` na `index.html`, tako da osvežitev URL-ja kviza deluje. Drugi statični gostitelji potrebujejo enako nadomestno pot za zgodovino. Za objavo v podmapi nastavite Viteovo `base` možnost v `vite.config.mjs`; usmerjevalnik to osnovo uporabi samodejno.

Zasnovano na [simple-quiz-vue](https://github.com/arpan45/simple-quiz-vue).

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Omejitev odgovornosti**:
Ta dokument je bil preveden z uporabo AI prevajalske storitve [Co-op Translator](https://github.com/Azure/co-op-translator). Čeprav si prizadevamo za natančnost, vas prosimo, da upoštevate, da avtomatizirani prevodi lahko vsebujejo napake ali netočnosti. Izvirni dokument v njegovem izvirnem jeziku je treba obravnavati kot avtoritativni vir. Za kritične informacije je priporočljiv strokovni človeški prevod. Ne odgovarjamo za morebitna nesporazume ali napačne interpretacije, ki izhajajo iz uporabe tega prevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->