# Zostavte detektor kvality ovocia

## Pokyny

Zostavte detektor kvality ovocia!

Využite všetko, čo ste sa doteraz naučili, a zostavte prototyp detektora kvality ovocia. Pomocou modelu AI spusteného na edge zariadení spúšťajte klasifikáciu obrázkov na základe blízkosti, ukladajte výsledky klasifikácie do úložiska a ovládajte LED diódu podľa zrelosti ovocia.

Mali by ste to dokázať zostaviť pomocou kódu, ktorý ste napísali v predchádzajúcich lekciách.

## Hodnotiace kritériá

| Kritériá | Vynikajúce | Dostatočné | Vyžaduje zlepšenie |
| -------- | --------- | -------- | ----------------- |
| Nakonfigurovať všetky služby | Podarilo sa nastaviť IoT Hub, aplikáciu Azure Functions a Azure Storage | Podarilo sa nastaviť IoT Hub, ale nie aplikáciu Azure Functions ani Azure Storage | Nepodarilo sa nastaviť žiadne internetové služby IoT |
| Monitorovať vzdialenosť, odosielať údaje do IoT Hub, ak je objekt bližšie než vopred určená vzdialenosť, a príkazom spustiť kameru | Podarilo sa zmerať vzdialenosť a odoslať správu do IoT Hub, keď bol objekt dostatočne blízko, a odoslať príkaz na spustenie kamery | Podarilo sa zmerať vzdialenosť a odoslať údaje do IoT Hub, ale nepodarilo sa odoslať príkaz kamere | Nepodarilo sa zmerať vzdialenosť a odoslať správu do IoT Hub ani spustiť príkaz  |
| Zachytiť obrázok, klasifikovať ho a odoslať výsledky do IoT Hub | Podarilo sa zachytiť obrázok, klasifikovať ho pomocou edge zariadenia a odoslať výsledky do IoT Hub | Podarilo sa klasifikovať obrázok, ale nie pomocou edge zariadenia, alebo sa nepodarilo odoslať výsledky do IoT Hub | Nepodarilo sa klasifikovať obrázok |
| Zapnúť alebo vypnúť LED diódu podľa výsledkov klasifikácie pomocou príkazu odoslaného do zariadenia | Podarilo sa zapnúť LED diódu príkazom, keď bolo ovocie nezrelé | Podarilo sa odoslať príkaz do zariadenia, ale nie ovládať LED diódu | Nepodarilo sa odoslať príkaz na ovládanie LED diódy |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vyhlásenie o zodpovednosti**:
Tento dokument bol preložený pomocou AI prekladateľskej služby [Co-op Translator](https://github.com/Azure/co-op-translator). Hoci sa snažíme o presnosť, vezmite prosím na vedomie, že automatické preklady môžu obsahovať chyby alebo nepresnosti. Pôvodný dokument v jeho natívnom jazyku by mal byť považovaný za autoritatívny zdroj. Pre kritické informácie sa odporúča profesionálny ľudský preklad. Nie sme zodpovední za žiadne nedorozumenia alebo nesprávne interpretácie vyplývajúce z použitia tohto prekladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->