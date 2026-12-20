# Spustenie detekcie kvality ovocia zo senzora

![Prehľad tejto lekcie vo forme sketchnote](../../../../../translated_images/sk/lesson-18.92c32ed1d354caa5.webp)

> Sketchnote od [Nitya Narasimhan](https://github.com/nitya). Kliknutím na obrázok zobrazíte väčšiu verziu.

## Kvíz pred lekciou

[Kvíz pred lekciou](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/35)

## Úvod

Aplikácia IoT nie je len jedno zariadenie, ktoré zaznamenáva údaje a odosiela ich do cloudu. Častejšie ide o viacero zariadení, ktoré spolupracujú pri zhromažďovaní údajov z fyzického sveta pomocou senzorov, rozhodovaní na základe týchto údajov a interakcii s fyzickým svetom prostredníctvom akčných členov alebo vizualizácií.

V tejto lekcii sa dozviete viac o navrhovaní komplexných aplikácií IoT, ktoré zahŕňajú viacero senzorov a cloudových služieb na analýzu a ukladanie údajov, a o zobrazovaní odozvy prostredníctvom akčného člena. Naučíte sa navrhnúť prototyp systému na kontrolu kvality ovocia vrátane použitia snímačov blízkosti na spustenie aplikácie IoT a architektúry tohto prototypu.

V tejto lekcii sa budeme venovať týmto témam:

* [Navrhnutie komplexných aplikácií IoT](#architect-complex-iot-applications)
* [Návrh systému na kontrolu kvality ovocia](#design-a-fruit-quality-control-system)
* [Spustenie kontroly kvality ovocia zo senzora](#trigger-fruit-quality-checking-from-a-sensor)
* [Údaje používané detektorom kvality ovocia](#data-used-for-a-fruit-quality-detector)
* [Používanie vývojových zariadení na simuláciu viacerých zariadení IoT](#using-developer-devices-to-simulate-multiple-iot-devices)
* [Prechod do produkcie](#moving-to-production)

> 🗑 Toto je posledná lekcia v tomto projekte. Po dokončení tejto lekcie a zadania nezabudnite odstrániť svoje cloudové služby. Na dokončenie zadania ich budete potrebovať, preto ho najprv dokončite.
>
> V prípade potreby si pozrite [príručku na vyčistenie projektu](../../../clean-up.md) s pokynmi, ako to urobiť.

## Navrhnutie komplexných aplikácií IoT

Aplikácie IoT sa skladajú z mnohých komponentov. Patria medzi ne rôzne zariadenia a rozličné internetové služby.

Aplikácie IoT možno opísať ako *zariadenia* (zariadenia) odosielajúce údaje, z ktorých vznikajú *poznatky*. Tieto *poznatky* vytvárajú *akcie* na zlepšenie podnikania alebo procesov. Príkladom je motor (zariadenie) odosielajúci údaje o teplote. Tieto údaje sa používajú na vyhodnotenie, či motor funguje podľa očakávania (poznatok). Tento poznatok sa používa na proaktívne určenie priorít plánu údržby motora (akcia).

* Rôzne zariadenia zhromažďujú rôzne údaje.
* Služby IoT poskytujú poznatky založené na týchto údajoch a niekedy ich dopĺňajú údajmi z ďalších zdrojov.
* Tieto poznatky vedú k akciám vrátane ovládania akčných členov v zariadeniach alebo vizualizácie údajov.

### Referenčná architektúra IoT

![Referenčná architektúra IoT](../../../../../translated_images/sk/iot-reference-architecture.2278b98b55c6d4e8.webp)

Vyššie uvedený diagram znázorňuje referenčnú architektúru IoT.

> 🎓 *Referenčná architektúra* je príklad architektúry, ktorý môžete použiť ako vzor pri navrhovaní nových systémov. Ak by ste v tomto prípade vytvárali nový systém IoT, môžete postupovať podľa referenčnej architektúry a podľa potreby nahradiť jej zariadenia a služby vlastnými.

* **Zariadenia** sú zariadenia, ktoré zhromažďujú údaje zo senzorov a môžu komunikovať so službami na okraji siete, ktoré tieto údaje interpretujú, napríklad s klasifikátormi obrázkov na interpretáciu obrazových údajov. Údaje zo zariadení sa odosielajú do služby IoT.
* **Poznatky** pochádzajú z bezserverových aplikácií alebo z analýz vykonaných nad uloženými údajmi.
* **Akcie** môžu byť príkazmi odoslanými zariadeniam alebo vizualizáciou údajov, ktorá ľuďom umožňuje rozhodovať sa.

![Referenčná architektúra IoT](../../../../../translated_images/sk/iot-reference-architecture-azure.0b8d2161af924cb1.webp)

Vyššie uvedený diagram znázorňuje niektoré z komponentov a služieb, ktorým sme sa doteraz venovali v týchto lekciách, a ich prepojenie v referenčnej architektúre IoT.

* **Zariadenia** – napísali ste kód zariadenia na zachytávanie údajov zo senzorov a analýzu obrázkov pomocou služby Custom Vision spustenej v cloude aj na zariadení na okraji siete. Tieto údaje sa odosielali do IoT Hub.
* **Poznatky** – použili ste Azure Functions na reakciu na správy odoslané do IoT Hub a uložili ste údaje na neskoršiu analýzu v Azure Storage.
* **Akcie** – ovládali ste akčné členy na základe rozhodnutí prijatých v cloude a príkazov odoslaných zariadeniam a vizualizovali ste údaje pomocou Azure Maps.


✅ Zamyslite sa nad ďalšími zariadeniami IoT, ktoré ste používali, napríklad nad inteligentnými domácimi spotrebičmi. Aké zariadenia, poznatky a akcie sa spájajú s daným zariadením a jeho softvérom?

Tento vzor možno podľa potreby rozšíriť na veľké alebo malé riešenie pridaním ďalších zariadení a služieb.

### Údaje a zabezpečenie

Pri definovaní architektúry systému musíte neustále zohľadňovať údaje a zabezpečenie.

* Aké údaje vaše zariadenie odosiela a prijíma?
* Ako by sa mali tieto údaje zabezpečiť a chrániť?
* Ako by sa mal riadiť prístup k zariadeniu a cloudovej službe?

✅ Zamyslite sa nad zabezpečením údajov všetkých zariadení IoT, ktoré vlastníte. Koľko z týchto údajov je osobných a malo by zostať súkromných, či už pri prenose alebo počas ukladania? Ktoré údaje by sa nemali ukladať?

## Návrh systému na kontrolu kvality ovocia

Teraz uplatníme myšlienku zariadení, poznatkov a akcií na náš detektor kvality ovocia a navrhneme rozsiahlejšiu aplikáciu od začiatku až do konca.

Predstavte si, že máte za úlohu vytvoriť detektor kvality ovocia pre spracovateľský závod. Ovocie sa pohybuje po dopravníkovom páse, kde zamestnanci v súčasnosti ručne kontrolujú ovocie a odstraňujú nezrelé kusy, keď sa objavia. Vlastník závodu chce automatizovaný systém na zníženie nákladov.

✅ Jedným z trendov súvisiacich s rozmachom IoT (a technológií vo všeobecnosti) je nahrádzanie manuálnej práce strojmi. Zistite si viac: Koľko pracovných miest má podľa odhadov zaniknúť v dôsledku IoT? Koľko nových pracovných miest vznikne pri vývoji zariadení IoT?

Musíte vytvoriť systém, ktorý rozpozná ovocie pri jeho príchode na dopravníkový pás, odfotografuje ho a skontroluje pomocou modelu AI spusteného na okrajovom zariadení. Výsledky sa potom odošlú do cloudu na uloženie. Ak je ovocie nezrelé, odošle sa upozornenie, aby ho bolo možné odstrániť.

|   |   |
| - | - |
| **Zariadenia** | Detektor ovocia prichádzajúceho na dopravníkový pás<br>Kamera na fotografovanie a klasifikáciu ovocia<br>Okrajové zariadenie so spusteným klasifikátorom<br>Zariadenie upozorňujúce na nezrelé ovocie |
| **Poznatky** | Rozhodnutie skontrolovať zrelosť ovocia<br>Uloženie výsledkov klasifikácie zrelosti<br>Určenie, či treba upozorniť na nezrelé ovocie |
| **Akcie** | Odoslanie príkazu zariadeniu, aby odfotografovalo ovocie a skontrolovalo ho pomocou klasifikátora obrázkov<br>Odoslanie príkazu zariadeniu, aby upozornilo, že ovocie je nezrelé |

### Prototypovanie aplikácie

![Referenčná architektúra IoT na kontrolu kvality ovocia](../../../../../translated_images/sk/iot-reference-architecture-fruit-quality.cc705f121c3b6fa7.webp)

Vyššie uvedený diagram znázorňuje referenčnú architektúru tejto prototypovej aplikácie.

* Zariadenie IoT so snímačom blízkosti rozpozná príchod ovocia. Do cloudu odošle správu, že bolo rozpoznané ovocie.
* Bezserverová aplikácia v cloude odošle príkaz inému zariadeniu, aby odfotografovalo ovocie a klasifikovalo obrázok.
* Zariadenie IoT s kamerou odfotografuje ovocie a odošle obrázok klasifikátoru obrázkov spustenému na okrajovom zariadení. Výsledky sa potom odošlú do cloudu.
* Bezserverová aplikácia v cloude uloží tieto informácie na neskoršiu analýzu, ktorá určí, aké percento ovocia je nezrelé. Ak je ovocie nezrelé, aplikácia odošle príkaz inému zariadeniu IoT, aby prostredníctvom LED upozornilo pracovníkov závodu.

> 💁 Celú túto aplikáciu IoT by bolo možné implementovať na jednom zariadení, ktoré by malo zabudovanú všetku logiku na spustenie klasifikácie obrázkov a ovládanie LED. Služba IoT Hub by sa mohla používať iba na sledovanie počtu rozpoznaných nezrelých kusov ovocia a konfiguráciu zariadenia. V tejto lekcii je aplikácia rozšírená, aby sa ukázali koncepty rozsiahlych aplikácií IoT.

V rámci prototypu budete toto všetko implementovať na jednom zariadení. Ak používate mikrokontrolér, na spustenie klasifikátora obrázkov použijete samostatné okrajové zariadenie. Väčšinu potrebných prvkov na vytvorenie tohto riešenia ste sa už naučili.

## Spustenie kontroly kvality ovocia zo senzora

Zariadenie IoT potrebuje nejaký spúšťač, ktorý signalizuje, že ovocie je pripravené na klasifikáciu. Jedným zo spôsobov je zmerať, kedy sa ovocie nachádza na správnom mieste na dopravníkovom páse, a to meraním vzdialenosti od senzora.

![Snímače blízkosti vysielajú laserové lúče na objekty, napríklad banány, a merajú čas, za ktorý sa lúč odrazí späť](../../../../../translated_images/sk/proximity-sensor.f5cd752c77fb62fe.webp)

Snímače blízkosti možno použiť na meranie vzdialenosti medzi senzorom a objektom. Zvyčajne vysielajú lúč elektromagnetického žiarenia, napríklad laserový lúč alebo infračervené svetlo, a potom zisťujú žiarenie odrazené od objektu. Čas medzi vyslaním laserového lúča a návratom odrazeného signálu možno použiť na výpočet vzdialenosti od senzora.

> 💁 Pravdepodobne ste snímače blízkosti používali bez toho, aby ste o tom vedeli. Väčšina smartfónov vypne obrazovku, keď si ich priložíte k uchu, aby ste omylom neukončili hovor ušným lalôčikom. Funguje to pomocou snímača blízkosti, ktorý počas hovoru rozpozná objekt blízko obrazovky a vypne dotykové ovládanie, kým sa telefón nedostane do určitej vzdialenosti.

### Úloha – spustenie detekcie kvality ovocia pomocou snímača vzdialenosti

Postupujte podľa príslušnej príručky a pomocou snímača blízkosti rozpoznajte objekt zariadením IoT:

* [Arduino – Wio Terminal](wio-terminal-proximity.md)
* [Jednodoskový počítač – Raspberry Pi](pi-proximity.md)
* [Jednodoskový počítač – virtuálne zariadenie](virtual-device-proximity.md)

## Údaje používané detektorom kvality ovocia

Prototypový detektor ovocia obsahuje viacero komponentov, ktoré medzi sebou komunikujú.

![Komponenty, ktoré medzi sebou komunikujú](../../../../../translated_images/sk/fruit-quality-detector-message-flow.adf2a65da8fd8741.webp)

* Snímač blízkosti meria vzdialenosť od kusa ovocia a odosiela ju do IoT Hub
* Príkaz na ovládanie kamery prichádzajúci z IoT Hub do zariadenia s kamerou
* Výsledky klasifikácie obrázkov odosielané do IoT Hub
* Príkaz na ovládanie LED upozorňujúcej na nezrelé ovocie sa odosiela z IoT Hub do zariadenia s LED

Štruktúru týchto správ je vhodné definovať vopred, ešte pred vytvorením aplikácie.

> 💁 Takmer každý skúsený vývojár strávil počas svojej kariéry hodiny, dni alebo dokonca týždne hľadaním chýb spôsobených rozdielmi medzi odosielanými a očakávanými údajmi.

Napríklad, ak odosielate informácie o teplote, ako by ste definovali JSON? Mohli by ste mať pole s názvom `temperature`alebo použiť bežnú skratku `temp`.

```json
{
    "temperature": 20.7
}
```

v porovnaní s:

```json
{
    "temp": 20.7
}
```

Musíte zvážiť aj jednotky – je teplota uvedená v °C alebo °F? Ak meriate teplotu pomocou spotrebiteľského zariadenia a používateľ zmení jednotky zobrazenia, musíte zabezpečiť, aby jednotky odosielané do cloudu zostali rovnaké.

✅ Zistite si viac: Ako problémy s jednotkami spôsobili haváriu sondy $125 million Mars Climate Orbiter?

Zamyslite sa nad údajmi odosielanými detektorom kvality ovocia. Ako by ste definovali jednotlivé správy? Kde by ste analyzovali údaje a rozhodovali o tom, ktoré údaje odoslať?

Napríklad spustenie klasifikácie obrázkov pomocou snímača blízkosti. Zariadenie IoT meria vzdialenosť, ale kde sa prijíma rozhodnutie? Rozhodne zariadenie, že ovocie je dostatočne blízko, a odošle správu, ktorá požiada IoT Hub o spustenie klasifikácie? Alebo odošle merania vzdialenosti a rozhodnutie nechá na IoT Hub?

Odpoveď na podobné otázky znie: závisí to od situácie. Každý prípad použitia je iný, a preto musíte ako vývojár IoT rozumieť systému, ktorý vytvárate, jeho používaniu a údajom, ktoré sa zaznamenávajú.

* Ak rozhodnutie prijíma IoT Hub, musíte odoslať viacero meraní vzdialenosti.
* Odosielanie príliš veľkého množstva správ zvyšuje náklady na IoT Hub a požadovanú šírku pásma zariadení IoT (najmä v závode s miliónmi zariadení). Môže to tiež spomaliť vaše zariadenie.
* Ak rozhodnutie prijímate v zariadení, musíte zabezpečiť spôsob konfigurácie zariadenia, aby ste mohli doladiť stroj.

## Používanie vývojových zariadení na simuláciu viacerých zariadení IoT

Na vytvorenie prototypu budete potrebovať vývojovú súpravu IoT, ktorá bude fungovať ako viacero zariadení a odosielať telemetrické údaje aj reagovať na príkazy.

### Simulácia viacerých zariadení IoT na Raspberry Pi alebo virtuálnom hardvéri IoT

Pri používaní jednodoskového počítača, ako je Raspberry Pi, môžete súčasne spúšťať viacero aplikácií. To znamená, že môžete simulovať viacero zariadení IoT vytvorením viacerých aplikácií, jednej pre každé „zariadenie IoT“. Každé zariadenie môžete napríklad implementovať ako samostatný súbor Pythonu a spustiť ho v samostatnej relácii terminálu.

> 💁 Upozorňujeme, že niektorý hardvér nebude fungovať, ak k nemu súčasne pristupuje viacero spustených aplikácií.

### Simulácia viacerých zariadení na mikrokontroléri

Simulácia viacerých zariadení pomocou mikrokontrolérov je zložitejšia. Na rozdiel od jednodoskových počítačov nemôžete súčasne spúšťať viacero aplikácií. Všetku logiku jednotlivých zariadení IoT musíte zahrnúť do jednej aplikácie.

Tu je niekoľko návrhov, ktoré vám tento proces uľahčia:

* Vytvorte jednu alebo viac tried pre každé zariadenie IoT – napríklad triedy s názvami `DistanceSensor`, `ClassifierCamera`, `LEDController`. Každá z nich môže mať vlastné `setup` a `loop` metódy volané hlavnou funkciou `setup` a `loop` funkciami.
* Spracúvajte príkazy na jednom mieste a podľa potreby ich smerujte do príslušnej triedy zariadenia.
* Vo funkcii `loop` musíte zvážiť časovanie pre každé zariadenie. Napríklad, ak máte jednu triedu zariadenia, ktorá potrebuje spracovanie každých 10 sekúnd, a inú, ktorá potrebuje spracovanie každú 1 sekundu, potom v hlavnej funkcii `loop` použite oneskorenie 1 sekundu. Každé volanie `loop` spustí príslušný kód pre zariadenie, ktoré potrebuje spracovanie každú sekundu. Pomocou počítadla počítajte jednotlivé cykly a spracujte druhé zariadenie, keď počítadlo dosiahne hodnotu 10 (a potom počítadlo vynulujte).

## Prechod do produkčnej fázy

Prototyp bude základom konečného produkčného systému. Pri prechode do produkčnej fázy sa niektoré veci zmenia:

* Odolné komponenty – použitie hardvéru navrhnutého tak, aby odolával rušeniu, teplu, vibráciám a záťaži vo výrobnom závode.
* Používanie internej komunikácie – niektoré komponenty by komunikovali priamo, čím by sa vyhli prenosu cez cloud a do cloudu by posielali iba údaje na uloženie. Spôsob realizácie závisí od usporiadania výrobného závodu: môže ísť o priamu komunikáciu alebo o spustenie časti služby IoT na okraji siete pomocou bránového zariadenia.
* Možnosti konfigurácie – každý výrobný závod a každý prípad použitia sú iné, preto by sa hardvér musel dať konfigurovať. Napríklad snímač priblíženia môže potrebovať rozpoznávať rôzne druhy ovocia na rôzne vzdialenosti. Namiesto pevného zakódovania vzdialenosti, pri ktorej sa spustí klasifikácia, by ste mali umožniť jej konfiguráciu cez cloud, napríklad pomocou dvojníka zariadenia
* Automatizované odstraňovanie ovocia – namiesto LED diódy, ktorá upozorňuje na nezrelé ovocie, by ho odstraňovali automatizované zariadenia.

✅ Urobte si prieskum: V čom ďalšom by sa produkčné zariadenia líšili od vývojových súprav?

---

## 🚀 Výzva

V tejto lekcii ste sa naučili niektoré koncepty potrebné na návrh architektúry systému IoT. Zamyslite sa nad predchádzajúcimi projektmi. Ako by zapadali do referenčnej architektúry zobrazenej vyššie?

Vyberte jeden z doterajších projektov a zamyslite sa nad návrhom komplexnejšieho riešenia, ktoré by spájalo viacero možností nad rámec toho, čo ste si v projektoch vyskúšali. Nakreslite architektúru a premyslite si všetky potrebné zariadenia a služby.

Napríklad zariadenie na sledovanie vozidla, ktoré spája GPS so snímačmi na monitorovanie napríklad teploty v chladiarenskom aute, časov zapnutia a vypnutia motora a totožnosti vodiča. Aké zariadenia a služby by boli potrebné, aké údaje by sa prenášali a na čo treba myslieť z hľadiska bezpečnosti a ochrany súkromia?

## Kvíz po lekcii

[Kvíz po lekcii](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/36)

## Opakovanie a samoštúdium

* Prečítajte si viac o architektúre IoT v dokumentácii [Referenčná architektúra Azure IoT v dokumentácii Microsoftu](https://docs.microsoft.com/azure/architecture/reference-architectures/iot?WT.mc_id=academic-17441-jabenn)
* Prečítajte si viac o dvojníkoch zariadení v dokumentácii [Pochopenie a používanie dvojníkov zariadení v IoT Hub v dokumentácii Microsoftu](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-device-twins?WT.mc_id=academic-17441-jabenn)
* Prečítajte si o OPC-UA, komunikačnom protokole medzi strojmi používanom v priemyselnej automatizácii, na stránke [OPC-UA na Wikipédii](https://wikipedia.org/wiki/OPC_Unified_Architecture)

## Zadanie

[Vytvorte detektor kvality ovocia](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vyhlásenie o zodpovednosti**:
Tento dokument bol preložený pomocou AI prekladateľskej služby [Co-op Translator](https://github.com/Azure/co-op-translator). Hoci sa snažíme o presnosť, vezmite prosím na vedomie, že automatické preklady môžu obsahovať chyby alebo nepresnosti. Pôvodný dokument v jeho natívnom jazyku by mal byť považovaný za autoritatívny zdroj. Pre kritické informácie sa odporúča profesionálny ľudský preklad. Nie sme zodpovední za žiadne nedorozumenia alebo nesprávne interpretácie vyplývajúce z použitia tohto prekladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->