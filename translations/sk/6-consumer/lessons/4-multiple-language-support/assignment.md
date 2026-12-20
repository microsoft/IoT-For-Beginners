# Vytvorte univerzálny prekladač

## Pokyny

Univerzálny prekladač je zariadenie, ktoré dokáže prekladať medzi viacerými jazykmi a umožňuje tak ľuďom hovoriacim rôznymi jazykmi navzájom komunikovať. Využite to, čo ste sa naučili v predchádzajúcich lekciách, a vytvorte univerzálny prekladač pomocou 2 zariadení IoT.

> Ak nemáte 2 zariadenia, podľa pokynov z predchádzajúcich lekcií nastavte virtuálne zariadenie IoT, ktoré bude slúžiť ako jedno zo zariadení IoT.

Nakonfigurujte jedno zariadenie pre jeden jazyk a druhé pre iný jazyk. Každé zariadenie by malo prijímať reč, prevádzať ju na text a odosielať ju do druhého zariadenia cez IoT Hub a aplikáciu Functions. Potom by ju malo preložiť a prehrať preloženú reč.

> 💁 Tip: Pri odosielaní reči z jedného zariadenia do druhého odošlite aj informáciu o jazyku, v ktorom je, aby sa dala ľahšie preložiť. Môžete tiež najprv zaregistrovať každé zariadenie pomocou IoT Hub a aplikácie Functions a odovzdať jazyk, ktorý podporuje, aby sa uložil v Azure Storage. Potom môžete na preklady použiť aplikáciu Functions a odosielať preložený text do zariadenia IoT.

## Hodnotiace kritériá

| Kritériá | Vynikajúce | Dostatočné | Vyžaduje zlepšenie |
| -------- | --------- | -------- | ----------------- |
| Vytvorenie univerzálneho prekladača | Podarilo sa vytvoriť univerzálny prekladač, ktorý prevádza reč zaznamenanú jedným zariadením na reč prehrávanú druhým zariadením v inom jazyku | Podarilo sa sprevádzkovať niektoré súčasti, napríklad zachytávanie reči alebo preklad, ale nepodarilo sa vytvoriť kompletné riešenie | Nepodarilo sa vytvoriť žiadnu funkčnú súčasť univerzálneho prekladača |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vyhlásenie o zodpovednosti**:
Tento dokument bol preložený pomocou AI prekladateľskej služby [Co-op Translator](https://github.com/Azure/co-op-translator). Hoci sa snažíme o presnosť, vezmite prosím na vedomie, že automatické preklady môžu obsahovať chyby alebo nepresnosti. Pôvodný dokument v jeho natívnom jazyku by mal byť považovaný za autoritatívny zdroj. Pre kritické informácie sa odporúča profesionálny ľudský preklad. Nie sme zodpovední za žiadne nedorozumenia alebo nesprávne interpretácie vyplývajúce z použitia tohto prekladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->