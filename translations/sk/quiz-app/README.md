# Kvízy

Ide o kvízy pred prednáškou a po nej pre [IoT for Beginners](https://aka.ms/iot-beginners). Aplikácia používa Vue 3, Vue Router 4 a Vue I18n 11, pričom na vývoj a produkčné zostavenia používa Vite.

Otázky kvízu sú súčasťou balíka `src/assets/translations`. Pri úprave otázok zachovajte ich existujúci formát JSON; text otázok sa zobrazuje ako obyčajný text, nie ako HTML ani ako výrazy prekladových správ.

## Nastavenie projektu

Nainštalujte Node.js 22.12 alebo novší z radu Node 22, prípadne Node 24 alebo novší. V priečinku `quiz-app` nainštalujte presné verzie uvedené v súbore lockfile:

```sh
npm ci
```

Spustite vývojový server a potom otvorte adresu localhost vypísanú v termináli:

```sh
npm run serve
```

Vývojový server sa viaže na `127.0.0.1`. Spúšťajte ho iba lokálne: nejde o produkčný server a nemal by byť vystavený internetu.

## Zostavenie a kontrola

Zostavte statické produkčné súbory v `dist`a potom skontrolujte zdrojový kód pomocou ESLint:

```sh
npm run build
npm run lint
```

Ak chcete lokálne vyskúšať produkčné zostavenie, spustite `npm run preview`. Príkazy na vývoj aj náhľad sú určené iba na lokálne použitie.

Regresné testy v prehliadači pokrývajú všetky štyri podporované jazyky, odpovede a dokončenie kvízu, navigáciu a nepodporované vstupy pre jazyk. Po zostavení aplikácie kvízu podľa pokynov vyššie spustite tieto príkazy z koreňového priečinka repozitára, aby ste nainštalovali testovacie závislosti a prehliadač a následne spustili testy:

```sh
npm ci
npx playwright install chromium
npm run test:quiz
```

## Nasadenie do Azure

Nasadte obsah priečinka `quiz-app/dist`, nie zdrojový strom ani vývojový server. V [Azure Static Web Apps](https://learn.microsoft.com/azure/static-web-apps/getting-started), pripojte svoj fork a použite tieto nastavenia zostavenia:

| Nastavenie | Hodnota |
| --- | --- |
| Umiestnenie aplikácie | `quiz-app` |
| Umiestnenie rozhrania API | Ponechajte prázdne |
| Umiestnenie výstupu | `dist` |
| Node.js | Verzia podporovaná `package.json` |

Nechajte Azure vygenerovať pracovný postup nasadenia a uložte jeho token nasadenia ako tajný údaj v GitHub Actions. Token nikdy nevkladajte do zdrojového kódu.

Priložený súbor `public/staticwebapp.config.json` prepisuje klientské trasy, napríklad `/quiz/1` na `index.html`, takže obnovenie stránky s adresou kvízu funguje. Iné statické hostingové služby potrebujú rovnaké záložné smerovanie. Ak chcete nasadiť do podadresára, nastavte možnosť Vite `base` v `vite.config.mjs`; smerovač túto základnú cestu používa automaticky.

Poďakovanie: založené na [simple-quiz-vue](https://github.com/arpan45/simple-quiz-vue).

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vyhlásenie o zodpovednosti**:
Tento dokument bol preložený pomocou AI prekladateľskej služby [Co-op Translator](https://github.com/Azure/co-op-translator). Hoci sa snažíme o presnosť, vezmite prosím na vedomie, že automatické preklady môžu obsahovať chyby alebo nepresnosti. Pôvodný dokument v jeho natívnom jazyku by mal byť považovaný za autoritatívny zdroj. Pre kritické informácie sa odporúča profesionálny ľudský preklad. Nie sme zodpovední za žiadne nedorozumenia alebo nesprávne interpretácie vyplývajúce z použitia tohto prekladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->