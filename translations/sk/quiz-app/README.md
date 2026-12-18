# Kvízy

Toto sú kvízy pred prednáškou a po nej pre [IoT pre začiatočníkov](https://aka.ms/iot-beginners). Aplikácia používa Vue 3, Vue Router 4 a Vue I18n 11, pričom na vývoj a produkčné zostavenia využíva Vite.

Otázky do kvízov sa načítavajú z `src/assets/translations`. Pri úprave otázok zachovajte ich existujúci formát JSON; text otázok sa zobrazuje ako obyčajný text, nie ako HTML ani výrazy prekladových správ.

## Nastavenie projektu

Nainštalujte Node.js 22.12 alebo novšiu verziu z radu Node 22, prípadne Node 24 alebo novšiu. V priečinku `quiz-app` nainštalujte presné verzie uvedené v súbore zámku:

```sh
npm ci
```

Spustite vývojový server a potom otvorte URL adresu localhost vypísanú v termináli:

```sh
npm run serve
```

Vývojový server počúva na `127.0.0.1`. Používajte ho iba lokálne: nejde o produkčný server a nemal by byť prístupný z internetu.

## Zostavenie a kontrola

Vytvorte statické produkčné súbory v priečinku `dist`a potom skontrolujte zdrojový kód pomocou ESLint:

```sh
npm run build
npm run lint
```

Ak chcete lokálne vyskúšať produkčné zostavenie, spustite `npm run preview`. Príkazy na vývoj aj náhľad sú určené iba na lokálne použitie.

Regresné testy v prehliadači pokrývajú všetky štyri podporované jazyky, odpovede a dokončenie kvízov, navigáciu a nepodporované jazykové vstupy. Po zostavení kvízovej aplikácie uvedenej vyššie spustite tieto príkazy z koreňového priečinka repozitára, aby ste nainštalovali závislosti a prehliadač potrebné na testovanie, a potom spustite testy:

```sh
npm ci
npx playwright install chromium
npm run test:quiz
```

## Nasadenie do Azure

Nasaďte obsah priečinka `quiz-app/dist`, nie zdrojový strom ani vývojový server. V službe [Azure Static Web Apps](https://learn.microsoft.com/azure/static-web-apps/getting-started)pripojte svoj fork a použite tieto nastavenia zostavenia:

| Nastavenie | Hodnota |
| --- | --- |
| Umiestnenie aplikácie | `quiz-app` |
| Umiestnenie rozhrania API | Ponechajte prázdne |
| Umiestnenie výstupu | `dist` |
| Node.js | Verzia podporovaná službou `package.json` |

Nechajte Azure vygenerovať pracovný postup nasadenia a uložte jeho token nasadenia ako tajný údaj v GitHub Actions. Token nikdy nevkladajte do zdrojového kódu.

Priložený súbor `public/staticwebapp.config.json` prepisuje klientske trasy, napríklad `/quiz/1` na `index.html`, takže obnovenie adresy kvízu funguje. Ostatné statické hostiteľské služby potrebujú rovnaký fallback pre históriu. Ak chcete nasadiť aplikáciu do podpriečinka, nastavte vo Vite `base` možnosť v `vite.config.mjs`; smerovač túto základnú cestu použije automaticky.

Poďakovanie: na základe [simple-quiz-vue](https://github.com/arpan45/simple-quiz-vue).

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vyhlásenie o zodpovednosti**:
Tento dokument bol preložený pomocou AI prekladateľskej služby [Co-op Translator](https://github.com/Azure/co-op-translator). Hoci sa snažíme o presnosť, vezmite prosím na vedomie, že automatické preklady môžu obsahovať chyby alebo nepresnosti. Pôvodný dokument v jeho natívnom jazyku by mal byť považovaný za autoritatívny zdroj. Pre kritické informácie sa odporúča profesionálny ľudský preklad. Nie sme zodpovední za žiadne nedorozumenia alebo nesprávne interpretácie vyplývajúce z použitia tohto prekladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->