# Kvízy

Toto jsou kvízy před přednáškou a po ní pro [IoT for Beginners](https://aka.ms/iot-beginners). Aplikace používá Vue 3, Vue Router 4 a Vue I18n 11; pro vývoj a produkční sestavení používá Vite.

Otázky v kvízu jsou součástí balíčku z `src/assets/translations`. Při úpravách otázek zachovejte jejich stávající formát JSON; text otázek se zobrazuje jako prostý text, nikoli jako HTML nebo výrazy překladových zpráv.

## Nastavení projektu

Nainstalujte Node.js 22.12 nebo novější z řady Node 22, případně Node 24 nebo novější. Z adresáře `quiz-app` nainstalujte přesné verze zaznamenané v souboru lock:

```sh
npm ci
```

Spusťte vývojový server a otevřete adresu localhost vypsanou v terminálu:

```sh
npm run serve
```

Vývojový server naslouchá na `127.0.0.1`. Používejte ho pouze lokálně: nejde o produkční server a neměl by být přístupný z internetu.

## Sestavení a kontrola

Sestavte statické produkční soubory v `dist`a poté zkontrolujte zdrojový kód pomocí ESLint:

```sh
npm run build
npm run lint
```

Chcete-li místně vyzkoušet produkční sestavení, spusťte `npm run preview`. Příkazy pro vývoj i náhled jsou určeny pouze pro místní použití.

Regresní testy v prohlížeči pokrývají všechna čtyři podporovaná národní prostředí, odpovědi a dokončení kvízů, navigaci a nepodporované vstupy pro národní prostředí. Po sestavení kvízové aplikace výše spusťte z kořenového adresáře repozitáře tyto příkazy, které nainstalují závislosti pro testy a prohlížeč, a poté spusťte testy:

```sh
npm ci
npx playwright install chromium
npm run test:quiz
```

## Nasazení do Azure

Nasaďte obsah adresáře `quiz-app/dist`, nikoli zdrojový strom ani vývojový server. V [Azure Static Web Apps](https://learn.microsoft.com/azure/static-web-apps/getting-started)připojte svůj fork a použijte tato nastavení sestavení:

| Nastavení | Hodnota |
| --- | --- |
| Umístění aplikace | `quiz-app` |
| Umístění API | Ponechte prázdné |
| Umístění výstupu | `dist` |
| Node.js | Verze podporovaná `package.json` |

Nechte Azure vygenerovat pracovní postup nasazení a uložte jeho token nasazení jako tajný klíč v GitHub Actions. Token nikdy nevkládejte do zdrojového kódu.

Přiložený soubor `public/staticwebapp.config.json` přepisuje trasy na straně klienta, například `/quiz/1` na `index.html`, takže po obnovení stránky s adresou kvízu vše funguje. Ostatní statické hostingy potřebují stejné přesměrování historie. Chcete-li nasazovat do podadresáře, nastavte možnost `base` v `vite.config.mjs`; směrovač tuto základní cestu použije automaticky.

Poděkování: Založeno na [simple-quiz-vue](https://github.com/arpan45/simple-quiz-vue).

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Prohlášení o omezení odpovědnosti**:
Tento dokument byl přeložen pomocí AI překladatelské služby [Co-op Translator](https://github.com/Azure/co-op-translator). Přestože usilujeme o co největší přesnost, mějte prosím na paměti, že automatizované překlady mohou obsahovat chyby nebo nepřesnosti. Originální dokument v jeho mateřském jazyce by měl být považován za autoritativní zdroj. Pro kritické informace se doporučuje profesionální lidský překlad. Nejsme odpovědní za jakékoli nedorozumění nebo nesprávné interpretace vzniklé použitím tohoto překladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->