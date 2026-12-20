# Zrušenie časovača

## Pokyny

Doteraz ste sa v tejto lekcii naučili model rozpoznávať nastavenie časovača. Ďalšou užitočnou funkciou je zrušenie časovača – napríklad keď je chlieb hotový a môžete ho vybrať z rúry skôr, než časovač dobehne.

Pridajte do aplikácie LUIS nový zámer na zrušenie časovača. Nebude potrebovať žiadne entity, ale bude potrebovať niekoľko ukážkových viet. Ošetrite to v bezserverovom kóde, ak ide o zámer s najvyšším skóre, zaznamenajte, že zámer bol rozpoznaný, a vráťte vhodnú odpoveď.

## Hodnotiaca tabuľka

| Kritériá | Vynikajúce | Dostatočné | Vyžaduje zlepšenie |
| -------- | --------- | -------- | ----------------- |
| Pridať zámer zrušenia časovača do aplikácie LUIS | Podarilo sa pridať zámer a natrénovať model | Podarilo sa pridať zámer, ale nie natrénovať model | Nepodarilo sa pridať zámer ani natrénovať model  |
| Ošetriť zámer v bezserverovej aplikácii | Podarilo sa rozpoznať zámer ako zámer s najvyšším skóre a zaznamenať ho | Podarilo sa rozpoznať zámer ako zámer s najvyšším skóre | Nepodarilo sa rozpoznať zámer ako zámer s najvyšším skóre |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vyhlásenie o zodpovednosti**:
Tento dokument bol preložený pomocou AI prekladateľskej služby [Co-op Translator](https://github.com/Azure/co-op-translator). Hoci sa snažíme o presnosť, vezmite prosím na vedomie, že automatické preklady môžu obsahovať chyby alebo nepresnosti. Pôvodný dokument v jeho natívnom jazyku by mal byť považovaný za autoritatívny zdroj. Pre kritické informácie sa odporúča profesionálny ľudský preklad. Nie sme zodpovední za žiadne nedorozumenia alebo nesprávne interpretácie vyplývajúce z použitia tohto prekladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->