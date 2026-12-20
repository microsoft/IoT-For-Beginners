# Výroba a spracovanie – používanie IoT na zlepšenie spracovania potravín

Keď potraviny dorazia do centrálneho uzla alebo spracovateľského závodu, neodosielajú sa vždy rovno do supermarketov. Často prechádzajú viacerými krokmi spracovania, napríklad triedením podľa kvality. Kedysi sa tento proces vykonával ručne – začínal sa na poli, kde zberači oberali iba zrelé ovocie, a potom ovocie v továrni putovalo po dopravnom páse, zatiaľ čo zamestnanci ručne odstraňovali otlačené alebo zhnité kusy. Keďže som počas letnej brigády popri škole zbieral a triedil jahody, môžem potvrdiť, že to nie je zábavná práca.

Modernejšie systémy sa pri triedení spoliehajú na IoT. Niektoré z prvých zariadení, napríklad triediče od [Weco](https://wecotek.com) využívajú optické snímače na zisťovanie kvality plodín a napríklad vyraďujú zelené paradajky. Môžu byť nasadené v zberových strojoch priamo na farme alebo v spracovateľských závodoch.

S pokrokom v oblasti umelej inteligencie (AI) a strojového učenia (ML)sa tieto stroje môžu zdokonaľovať a využívať modely ML natrénované na rozlišovanie ovocia od cudzích predmetov, ako sú kamene, hlina alebo hmyz. Tieto modely možno natrénovať aj na zisťovanie kvality ovocia, nielen na rozpoznávanie otlačeného ovocia, ale aj na včasné odhalenie chorôb či iných problémov plodín.

> 🎓 Pojem *model ML* označuje výsledok trénovania softvéru na strojové učenie pomocou súboru údajov. Napríklad môžete natrénovať model ML na rozlišovanie zrelých a nezrelých paradajok a potom ho použiť na nových obrázkoch, aby ste zistili, či sú paradajky zrelé alebo nie.

V týchto 4 lekciách sa naučíte trénovať obrazové modely AI na zisťovanie kvality ovocia, používať ich zo zariadenia IoT a spúšťať ich na okraji siete – teda na zariadení IoT, nie v cloude.

> 💁 V týchto lekciách sa budú využívať cloudové zdroje. Ak nedokončíte všetky lekcie v tomto projekte, nezabudnite [vyčistiť svoj projekt](../clean-up.md).

## Témy

1. [Natrénujte detektor kvality ovocia](./lessons/1-train-fruit-detector/README.md)
1. [Kontrolujte kvalitu ovocia zo zariadenia IoT](./lessons/2-check-fruit-from-device/README.md)
1. [Spustite detektor ovocia na okrajovom zariadení](./lessons/3-run-fruit-detector-edge/README.md)
1. [Spustite zisťovanie kvality ovocia zo snímača](./lessons/4-trigger-fruit-detector/README.md)

## Poďakovanie

Všetky lekcie napísali s ♥️ [Jen Fox](https://github.com/jenfoxbot) a [Jim Bennett](https://GitHub.com/JimBobBennett)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vyhlásenie o zodpovednosti**:
Tento dokument bol preložený pomocou AI prekladateľskej služby [Co-op Translator](https://github.com/Azure/co-op-translator). Hoci sa snažíme o presnosť, vezmite prosím na vedomie, že automatické preklady môžu obsahovať chyby alebo nepresnosti. Pôvodný dokument v jeho natívnom jazyku by mal byť považovaný za autoritatívny zdroj. Pre kritické informácie sa odporúča profesionálny ľudský preklad. Nie sme zodpovední za žiadne nedorozumenia alebo nesprávne interpretácie vyplývajúce z použitia tohto prekladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->