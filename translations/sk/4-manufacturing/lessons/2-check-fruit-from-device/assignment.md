# Reagovanie na výsledky klasifikácie

## Pokyny

Vaše zariadenie klasifikovalo obrázky a získalo hodnoty predikcií. Zariadenie môže tieto informácie použiť na vykonanie určitej akcie – môže ich odoslať do IoT Hubu na spracovanie inými systémami alebo môže ovládať akčný člen, napríklad rozsvietiť LED, keď ovocie ešte nie je zrelé.

Pridajte do zariadenia kód, ktorý bude reagovať podľa vášho výberu – buď odosielajte údaje do IoT Hubu, ovládajte akčný člen alebo skombinujte obe možnosti a odosielajte údaje do IoT Hubu s využitím bezserverového kódu, ktorý určí, či je ovocie zrelé, a odošle späť príkaz na ovládanie akčného člena.

## Hodnotiace kritériá

| Kritérium | Vynikajúce | Dostatočné | Vyžaduje zlepšenie |
| -------- | --------- | -------- | ----------------- |
| Reagovanie na predikcie | Podarilo sa implementovať reakciu na predikcie, ktorá konzistentne funguje pri predikciách s rovnakou hodnotou. | Podarilo sa implementovať reakciu, ktorá nezávisí od predikcií, napríklad iba odosielanie nespracovaných údajov do IoT Hubu. | Nepodarilo sa naprogramovať zariadenie tak, aby reagovalo na predikcie. |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vyhlásenie o zodpovednosti**:
Tento dokument bol preložený pomocou AI prekladateľskej služby [Co-op Translator](https://github.com/Azure/co-op-translator). Hoci sa snažíme o presnosť, vezmite prosím na vedomie, že automatické preklady môžu obsahovať chyby alebo nepresnosti. Pôvodný dokument v jeho natívnom jazyku by mal byť považovaný za autoritatívny zdroj. Pre kritické informácie sa odporúča profesionálny ľudský preklad. Nie sme zodpovední za žiadne nedorozumenia alebo nesprávne interpretácie vyplývajúce z použitia tohto prekladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->