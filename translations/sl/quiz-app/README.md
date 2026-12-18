# Kvizi

To so kvizi pred predavanjem in po njem za [IoT za začetnike](https://aka.ms/iot-beginners). Aplikacija uporablja Vue 3, Vue Router 4 in Vue I18n 11, za razvojne in produkcijske gradnje pa Vite.

Vprašanja za kviz so vključena iz `src/assets/translations`. Pri urejanju vprašanj ohranite njihovo obstoječo obliko JSON; besedilo vprašanj je prikazano kot navadno besedilo, ne kot HTML ali izrazi za prevajanje.

## Nastavitev projekta

Namestite Node.js 22.12 ali novejšo različico iz veje Node 22 oziroma Node 24 ali novejšo. V mapi `quiz-app` namestite točno tiste različice, ki so zapisane v datoteki zaklepa:

```sh
npm ci
```

Zaženite razvojni strežnik in nato odprite URL localhost, izpisan v terminalu:

```sh
npm run serve
```

Razvojni strežnik se veže na `127.0.0.1`. Strežnik naj bo dostopen samo lokalno: ni namenjen produkciji in ne sme biti izpostavljen internetu.

## Gradnja in preverjanje

Zgradite statične produkcijske datoteke v `dist`, nato pa z ESLintom preverite izvorno kodo:

```sh
npm run build
npm run lint
```

Če želite lokalno preizkusiti produkcijsko gradnjo, zaženite `npm run preview`. Tako razvojni kot predogledni ukazi so namenjeni samo lokalni uporabi.

Regresijski testi v brskalniku pokrivajo vse štiri podprte jezike, odgovore na kviz in dokončanje kviza, navigacijo ter nepodprte vnose za jezik. Ko zgoraj zgradite aplikacijo za kviz, iz korenske mape repozitorija zaženite te ukaze, da namestite odvisnosti za teste in brskalnik, nato pa zaženite teste:

```sh
npm ci
npx playwright install chromium
npm run test:quiz
```

## Objava v Azure

Objavite vsebino mape `quiz-app/dist`, ne izvornega drevesa ali razvojnega strežnika. V [Azure Static Web Apps](https://learn.microsoft.com/azure/static-web-apps/getting-started), povežite svojo razvejitev in uporabite te nastavitve gradnje:

| Nastavitev | Vrednost |
| --- | --- |
| Lokacija aplikacije | `quiz-app` |
| Lokacija API-ja | Pustite prazno |
| Lokacija izhodnih datotek | `dist` |
| Node.js | Različica, ki jo podpira `package.json` |

Dovolite, da Azure ustvari potek dela za objavo, in shranite žeton za objavo kot skrivnost GitHub Actions. Žetona nikoli ne vključite v izvorno kodo.

Priložena datoteka `public/staticwebapp.config.json` preusmerja odjemalske poti, kot je `/quiz/1` v `index.html`, tako da osveževanje URL-ja kviza deluje. Druge storitve za gostovanje statičnih vsebin potrebujejo enako nadomestno pot za zgodovino. Za objavo v podmapi nastavite možnost Vite `base` v `vite.config.mjs`; usmerjevalnik to osnovno pot uporabi samodejno.

Zasluge: temelji na [simple-quiz-vue](https://github.com/arpan45/simple-quiz-vue).

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Omejitev odgovornosti**:
Ta dokument je bil preveden z uporabo AI prevajalske storitve [Co-op Translator](https://github.com/Azure/co-op-translator). Čeprav si prizadevamo za natančnost, vas prosimo, da upoštevate, da avtomatizirani prevodi lahko vsebujejo napake ali netočnosti. Izvirni dokument v njegovem izvirnem jeziku je treba obravnavati kot avtoritativni vir. Za kritične informacije je priporočljiv strokovni človeški prevod. Ne odgovarjamo za morebitna nesporazume ali napačne interpretacije, ki izhajajo iz uporabe tega prevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->