# Zostavte efektívnejší cyklus zavlažovania

## Pokyny

V tejto lekcii ste sa naučili ovládať relé pomocou údajov zo snímača. Relé môže následne ovládať čerpadlo zavlažovacieho systému. Pri určitej ploche pôdy by malo spustenie čerpadla na pevne stanovený čas vždy rovnako ovplyvniť vlhkosť pôdy. To znamená, že môžete zistiť, koľko sekúnd zavlažovania zodpovedá určitému poklesu nameranej vlhkosti pôdy. Pomocou týchto údajov môžete zostaviť lepšie regulovaný zavlažovací systém.

V tejto úlohe vypočítate, ako dlho má čerpadlo bežať, aby sa vlhkosť pôdy zvýšila o konkrétnu hodnotu.

> ⚠️ Ak používate virtuálny hardvér IoT, môžete postupovať podľa týchto krokov, výsledky však simulujte tak, že budete manuálne zvyšovať nameranú vlhkosť pôdy o pevnú hodnotu za každú sekundu, počas ktorej je relé zapnuté.

1. Začnite so suchou pôdou. Zmerajte jej vlhkosť.

1. Pridajte pevne stanovené množstvo vody – buď spustite čerpadlo na 1 sekundu, alebo nalejte pevne stanovené množstvo vody.

    > Čerpadlo by malo vždy bežať konštantnou rýchlosťou, takže za každú sekundu jeho chodu by malo dodať rovnaké množstvo vody.

1. Počkajte, kým sa úroveň vlhkosti pôdy ustáli, a odčítajte hodnotu.

1. Tento postup niekoľkokrát zopakujte a vytvorte tabuľku výsledkov. Príklad takejto tabuľky je uvedený nižšie.

    | Celkový čas chodu čerpadla | Vlhkosť pôdy | Pokles |
    | --- | --: | -: |
    | Suchá pôda | 643 |  0 |
    | 1 s  | 621 | 22 |
    | 2 s  | 601 | 20 |
    | 3 s  | 579 | 22 |
    | 4 s  | 560 | 19 |
    | 5 s  | 539 | 21 |
    | 6 s  | 521 | 18 |

1. Vypočítajte priemerný nárast vlhkosti pôdy za sekundu zavlažovania. V príklade vyššie zníži každá sekunda zavlažovania nameranú hodnotu v priemere o 20,3.

1. Pomocou týchto údajov zvýšte efektívnosť kódu na serveri: čerpadlo bude bežať potrebný čas, aby sa vlhkosť pôdy dostala na požadovanú úroveň.

## Hodnotiace kritériá

| Kritériá | Vynikajúce | Dostatočné | Vyžaduje zlepšenie |
| -------- | --------- | -------- | ----------------- |
| Zaznamenávanie údajov o vlhkosti pôdy | Dokáže zaznamenať viacero hodnôt po pridaní pevne stanoveného množstva vody | Dokáže zaznamenať niekoľko hodnôt po pridaní pevne stanoveného množstva vody | Dokáže zaznamenať iba jednu alebo dve hodnoty alebo nedokáže používať pevne stanovené množstvo vody |
| Kalibrácia kódu na serveri | Dokáže vypočítať priemerný pokles nameranej vlhkosti pôdy a upraviť kód na serveri tak, aby túto hodnotu využíval | Dokáže vypočítať priemerný pokles, ale nedokáže upraviť kód na serveri; alebo nedokáže správne vypočítať priemer, ale správne upraví kód na serveri pomocou tejto hodnoty | Nedokáže vypočítať priemer ani upraviť kód na serveri |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vyhlásenie o zodpovednosti**:
Tento dokument bol preložený pomocou AI prekladateľskej služby [Co-op Translator](https://github.com/Azure/co-op-translator). Hoci sa snažíme o presnosť, vezmite prosím na vedomie, že automatické preklady môžu obsahovať chyby alebo nepresnosti. Pôvodný dokument v jeho natívnom jazyku by mal byť považovaný za autoritatívny zdroj. Pre kritické informácie sa odporúča profesionálny ľudský preklad. Nie sme zodpovední za žiadne nedorozumenia alebo nesprávne interpretácie vyplývajúce z použitia tohto prekladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->