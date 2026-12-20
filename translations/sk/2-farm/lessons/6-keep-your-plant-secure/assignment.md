# Vytvorte nové zariadenie IoT

## Pokyny

Počas predchádzajúcich 6 lekcií ste sa dozvedeli o digitálnom poľnohospodárstve a o tom, ako používať zariadenia IoT na zhromažďovanie údajov, predpovedanie rastu rastlín a automatické zavlažovanie na základe meraní vlhkosti pôdy.

Využite získané poznatky a vytvorte nové zariadenie IoT pomocou snímača a akčného člena podľa vlastného výberu. Odosielajte telemetriu do IoT Hub a pomocou nej ovládajte akčný člen prostredníctvom bezserverového kódu. Môžete použiť snímač a akčný člen, ktoré ste už použili v tomto alebo predchádzajúcom projekte, alebo vyskúšať niečo nové, ak máte k dispozícii iný hardvér.

## Hodnotiace kritériá

| Kritériá | Vynikajúce | Vyhovujúce | Vyžaduje zlepšenie |
| -------- | --------- | -------- | ----------------- |
| Napísať kód pre zariadenie IoT, ktoré používa snímač a akčný člen | Napísal/-a kód pre zariadenie IoT, ktoré funguje so snímačom aj akčným členom | Napísal/-a kód pre zariadenie IoT, ktoré funguje so snímačom alebo akčným členom | Nepodarilo sa napísať kód pre zariadenie IoT, ktoré používa snímač alebo akčný člen |
| Pripojiť zariadenie IoT k IoT Hub | Podarilo sa nasadiť IoT Hub, odosielať doň telemetriu a prijímať z neho príkazy | Podarilo sa nasadiť IoT Hub a buď odosielať telemetriu, alebo prijímať príkazy | Nepodarilo sa nasadiť IoT Hub ani komunikovať s ním zo zariadenia IoT |
| Ovládať akčný člen pomocou bezserverového kódu | Podarilo sa nasadiť Azure Function na ovládanie zariadenia, ktorá sa spúšťa pri udalostiach telemetrie | Podarilo sa nasadiť Azure Function, ktorá sa spúšťa pri udalostiach telemetrie, ale nepodarilo sa ovládať akčný člen | Nepodarilo sa nasadiť Azure Function |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vyhlásenie o zodpovednosti**:
Tento dokument bol preložený pomocou AI prekladateľskej služby [Co-op Translator](https://github.com/Azure/co-op-translator). Hoci sa snažíme o presnosť, vezmite prosím na vedomie, že automatické preklady môžu obsahovať chyby alebo nepresnosti. Pôvodný dokument v jeho natívnom jazyku by mal byť považovaný za autoritatívny zdroj. Pre kritické informácie sa odporúča profesionálny ľudský preklad. Nie sme zodpovední za žiadne nedorozumenia alebo nesprávne interpretácie vyplývajúce z použitia tohto prekladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->