# Kvizovi

Ovo su kvizovi prije i nakon predavanja za [IoT for Beginners](https://aka.ms/iot-beginners). Aplikacija upotrebljava Vue 3, Vue Router 4 i Vue I18n 11, a za razvoj i produkcijske međuverzije koristi Vite.

Pitanja za kviz učitavaju se iz datoteke `src/assets/translations`. Pri uređivanju pitanja zadržite postojeći JSON format; tekst pitanja prikazuje se kao običan tekst, a ne kao HTML ili izrazi za poruke prijevoda.

## Postavljanje projekta

Iz `quiz-app` mape instalirajte točne verzije navedene u datoteci zaključavanja:

```sh
npm ci
```

Pokrenite razvojni poslužitelj, a zatim otvorite URL localhosta ispisan u terminalu:

```sh
npm run serve
```

Razvojni poslužitelj veže se na `127.0.0.1`. Ostavite ga lokalnim: nije produkcijski poslužitelj i ne smije biti izložen internetu.

## Izrada i provjera

Izradite statičke produkcijske datoteke u `dist`, a zatim provjerite izvorni kod pomoću ESLinta:

```sh
npm run build
npm run lint
```

Da biste lokalno isprobali produkcijsku međuverziju, pokrenite `npm run preview`. I razvojne naredbe i naredbe za pregled služe samo za lokalnu upotrebu.

Regresijski testovi u pregledniku obuhvaćaju sva četiri podržana jezika, odgovore i dovršetak kviza, navigaciju te nepodržane unose jezika. Nakon izrade gornje aplikacije za kviz, pokrenite ove naredbe iz korijena repozitorija da biste instalirali ovisnosti za testiranje i preglednik, a zatim pokrenuli testove:

```sh
npm ci
npx playwright install chromium
npm run test:quiz
```

## Implementacija na Azureu

Objavite sadržaj direktorija `quiz-app/dist`, a ne izvorno stablo ili razvojni poslužitelj. U usluzi [Azure Static Web Apps](https://learn.microsoft.com/azure/static-web-apps/getting-started), povežite svoju kopiju repozitorija i upotrijebite ove postavke izrade:

| Postavka | Vrijednost |
| --- | --- |
| Lokacija aplikacije | `quiz-app` |
| Lokacija API-ja | Ostavite prazno |
| Lokacija izlaznih datoteka | `dist` |
| Node.js | Verzija koju podržava `package.json` |

Dopustite Azureu da generira tijek rada za implementaciju i pohrani njegov token za implementaciju kao tajnu u GitHub Actionsu. Nikada ne stavljajte token u izvorni kod.

Uključena konfiguracija `public/staticwebapp.config.json` preusmjerava klijentske rute kao što je `/quiz/1` na `index.html`, pa osvježavanje URL-a kviza funkcionira. Za druge statičke usluge hostinga potrebno je isto rezervno preusmjeravanje na povijest. Za implementaciju u poddirektorij postavite Viteovu opciju `base` u `vite.config.mjs`; usmjerivač automatski upotrebljava tu osnovnu putanju.

Zasluge: temeljeno na projektu [simple-quiz-vue](https://github.com/arpan45/simple-quiz-vue).

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Napomena**:
Ovaj dokument je preveden korištenjem AI prevoditeljskog servisa [Co-op Translator](https://github.com/Azure/co-op-translator). Iako težimo točnosti, imajte na umu da automatski prijevodi mogu sadržavati greške ili netočnosti. Izvorni dokument na izvornom jeziku treba smatrati autoritativnim izvorom. Za važne informacije preporuča se profesionalni ljudski prijevod. Nismo odgovorni za bilo kakva nesporazumevanja ili pogrešne interpretacije koje proizlaze iz korištenja ovog prijevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->