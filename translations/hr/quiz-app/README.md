# Kvizovi

Ovo su kvizovi prije i nakon predavanja za [IoT za početnike](https://aka.ms/iot-beginners). Aplikacija upotrebljava Vue 3, Vue Router 4 i Vue I18n 11, a za razvoj i izradu produkcijskih verzija koristi Vite.

Pitanja kviza učitavaju se iz `src/assets/translations`. Prilikom uređivanja pitanja zadržite postojeći JSON format; tekst pitanja prikazuje se kao običan tekst, a ne kao HTML ili izrazi za poruke prijevoda.

## Postavljanje projekta

Instalirajte Node.js 22.12 ili noviji iz linije Node 22 ili Node 24 ili noviji. Iz mape `quiz-app` instalirajte točno one verzije koje su navedene u datoteci zaključavanja:

```sh
npm ci
```

Pokrenite razvojni poslužitelj, a zatim otvorite URL lokalnog računala ispisan u terminalu:

```sh
npm run serve
```

Razvojni poslužitelj veže se na `127.0.0.1`. Ostavite ga samo za lokalnu upotrebu: nije produkcijski poslužitelj i ne bi trebao biti izložen internetu.

## Izrada i provjera

Izradite statičke produkcijske datoteke u `dist`, a zatim provjerite izvorni kod pomoću ESLinta:

```sh
npm run build
npm run lint
```

Da biste lokalno isprobali produkcijsku verziju, pokrenite `npm run preview`. Naredbe za razvoj i pregled služe samo za lokalnu upotrebu.

Regresijski testovi preglednika obuhvaćaju sva četiri podržana jezika, odgovore na kviz i njegov dovršetak, navigaciju te nepodržane unose jezika. Nakon izrade kviza navedenog iznad, pokrenite ove naredbe iz korijena repozitorija da biste instalirali ovisnosti za testiranje i preglednik, a zatim pokrenite testove:

```sh
npm ci
npx playwright install chromium
npm run test:quiz
```

## Implementacija na Azure

Implementirajte sadržaj mape `quiz-app/dist`, a ne izvorno stablo ili razvojni poslužitelj. Uslugu [Azure Static Web Apps](https://learn.microsoft.com/azure/static-web-apps/getting-started), povežite svoj fork i upotrijebite ove postavke izrade:

| Postavka | Vrijednost |
| --- | --- |
| Lokacija aplikacije | `quiz-app` |
| Lokacija API-ja | Ostavite prazno |
| Lokacija izlaznih datoteka | `dist` |
| Node.js | Verzija koju podržava `package.json` |

Dopustite Azureu da izradi tijek rada za implementaciju i spremi token za implementaciju kao tajnu u GitHub Actions. Nikada nemojte stavljati token u izvorni kod.

Uključena datoteka `public/staticwebapp.config.json` preusmjerava klijentske rute kao što je `/quiz/1` na `index.html`, pa osvježavanje URL-a kviza funkcionira. Drugi statički hostovi trebaju isto rezervno usmjeravanje povijesti. Za implementaciju u poddirektoriju postavite Viteovu `base` opciju u `vite.config.mjs`; usmjerivač tu osnovnu putanju upotrebljava automatski.

Zasluge: Temeljeno na [simple-quiz-vue](https://github.com/arpan45/simple-quiz-vue).

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Napomena**:
Ovaj dokument je preveden korištenjem AI prevoditeljskog servisa [Co-op Translator](https://github.com/Azure/co-op-translator). Iako težimo točnosti, imajte na umu da automatski prijevodi mogu sadržavati greške ili netočnosti. Izvorni dokument na izvornom jeziku treba smatrati autoritativnim izvorom. Za važne informacije preporuča se profesionalni ljudski prijevod. Nismo odgovorni za bilo kakva nesporazumevanja ili pogrešne interpretacije koje proizlaze iz korištenja ovog prijevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->