# Predpovedanie rastu rastlín pomocou IoT

![Prehľad tejto lekcie vo forme sketchnotu](../../../../../translated_images/sk/lesson-5.42b234299279d263.webp)

> Sketchnot vytvorila [Nitya Narasimhan](https://github.com/nitya). Kliknutím na obrázok zobrazíte väčšiu verziu.

## Kvíz pred lekciou

[Kvíz pred lekciou](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/9)

## Úvod

Rastliny potrebujú na svoj rast určité podmienky – vodu, oxid uhličitý, živiny, svetlo a teplo. V tejto lekcii sa naučíte vypočítať rýchlosť rastu a dozrievania rastlín meraním teploty vzduchu.

V tejto lekcii sa budeme venovať týmto témam:

* [Digitálne poľnohospodárstvo](#digital-agriculture)
* [Prečo je teplota dôležitá pri poľnohospodárstve?](#why-is-temperature-important-when-farming)
* [Meranie teploty okolia](#measure-ambient-temperature)
* [Súčet efektívnych teplôt (GDD)](#growing-degree-days)
* [Výpočet GDD pomocou údajov z teplotného snímača](#calculate-gdd-using-temperature-sensor-data)

## Digitálne poľnohospodárstvo

Digitálne poľnohospodárstvo mení spôsob, akým hospodárime. Na zhromažďovanie, ukladanie a analýzu údajov z poľnohospodárstva využíva nástroje. V súčasnosti prežívame obdobie, ktoré Svetové ekonomické fórum označuje ako „štvrtú priemyselnú revolúciu“. Nástup digitálneho poľnohospodárstva sa nazýva „štvrtá poľnohospodárska revolúcia“ alebo „Poľnohospodárstvo 4.0“.

> 🎓 Pojem digitálne poľnohospodárstvo zahŕňa aj celý „hodnotový reťazec poľnohospodárstva“, teda celú cestu od farmy až na stôl. Patrí sem sledovanie kvality potravín počas prepravy a spracovania, skladové a elektronické obchodné systémy, ba aj aplikácie na prenájom traktorov!

Tieto zmeny umožňujú poľnohospodárom zvyšovať výnosy, používať menej hnojív a pesticídov a efektívnejšie hospodáriť s vodou. Hoci sa tieto technológie používajú predovšetkým v bohatších krajinách, snímače a ďalšie zariadenia postupne zlacňujú, vďaka čomu sú dostupnejšie aj v rozvojových krajinách.

Medzi techniky umožnené digitálnym poľnohospodárstvom patria:

* Meranie teploty – meranie teploty umožňuje poľnohospodárom predpovedať rast a dozrievanie rastlín.
* Automatické zavlažovanie – meranie vlhkosti pôdy a zapínanie zavlažovacích systémov, keď je pôda príliš suchá, namiesto zavlažovania podľa časového plánu. Pri časovanom zavlažovaní môžu plodiny počas horúceho a suchého obdobia dostať príliš málo vody alebo počas dažďa príliš veľa. Zavlažovaním iba vtedy, keď to pôda potrebuje, môžu poľnohospodári optimalizovať spotrebu vody.
* Ochrana pred škodcami – poľnohospodári môžu pomocou kamier na automatických robotoch alebo dronoch hľadať škodcov a potom aplikovať pesticídy iba tam, kde sú potrebné. Tým sa znižuje množstvo použitých pesticídov aj ich odtok do miestnych vodných zdrojov.

✅ Urobte si prieskum. Aké ďalšie techniky sa používajú na zvýšenie poľnohospodárskych výnosov?

> 🎓 Pojem „precízne poľnohospodárstvo“ označuje pozorovanie, meranie a starostlivosť o plodiny na úrovni jednotlivých polí alebo dokonca ich častí. Patrí sem meranie množstva vody, živín a škodcov a primeraná reakcia, napríklad zavlažovanie iba malej časti poľa.

## Prečo je teplota dôležitá pri poľnohospodárstve?

Pri učení o rastlinách sa väčšina žiakov dozvie o nevyhnutnosti vody, svetla, oxidu uhličitého (CO<sub>2</sub>) a živín. Rastliny na rast potrebujú aj teplo – preto kvitnú na jar, keď stúpa teplota, snežienky a narcisy môžu vyrašiť po krátkom období teplého počasia a rastlinám sa tak dobre darí v teplých a skleníkoch.

> 🎓 Teplé skleníky a skleníky plnia podobnú úlohu, ale je medzi nimi dôležitý rozdiel. Teplé skleníky sa umelo vykurujú, takže poľnohospodári môžu presnejšie regulovať teplotu. Bežné skleníky sa spoliehajú na slnečné teplo a zvyčajne sa v nich dá teplota regulovať iba oknami alebo inými otvormi, ktorými uniká teplo.

Rastliny majú základnú alebo minimálnu teplotu, optimálnu teplotu a maximálnu teplotu, ktoré sa určujú na základe priemerných denných teplôt.

* Základná teplota – najnižšia priemerná denná teplota potrebná na rast rastliny.
* Optimálna teplota – najvhodnejšia priemerná denná teplota na dosiahnutie najväčšieho rastu.
* Maximálna teplota – najvyššia teplota, ktorú rastlina znesie. Pri vyššej teplote rastlina zastaví svoj rast, aby sa pokúsila šetriť vodou a prežiť.

> 💁 Ide o priemerné teploty vypočítané z denných a nočných teplôt. Rastliny potrebujú cez deň a v noci aj rôzne teploty, aby mohli účinnejšie fotosyntetizovať a v noci šetriť energiu.

Každý druh rastliny má inú základnú, optimálnu a maximálnu teplotu. Preto sa niektorým rastlinám darí v horúcich krajinách a iným v chladnejších.

✅ Urobte si prieskum. Skúste zistiť základnú teplotu niektorej z rastlín, ktoré máte v záhrade, v škole alebo v miestnom parku.

![Graf znázorňujúci, ako sa rýchlosť rastu zvyšuje so stúpajúcou teplotou a potom klesá, keď je teplota príliš vysoká](../../../../../translated_images/sk/plant-growth-temp-graph.c6d69c9478e6ca83.webp)

Graf vyššie znázorňuje príklad závislosti rýchlosti rastu od teploty. Do dosiahnutia základnej teploty rast nenastáva. Rýchlosť rastu sa zvyšuje až po optimálnu teplotu a potom po dosiahnutí maxima klesá. Pri maximálnej teplote sa rast zastaví.

Tvar grafu sa pri jednotlivých druhoch rastlín líši. Pri niektorých rast po prekročení optimálnej teploty prudko klesá, pri iných sa rast od základnej po optimálnu teplotu zvyšuje pomalšie.

> 💁 Aby poľnohospodár dosiahol čo najlepší rast, musí poznať tieto tri teplotné hodnoty a rozumieť tvaru grafov pre pestované rastliny.

Ak môže poľnohospodár regulovať teplotu, napríklad v komerčnom vyhrievanom skleníku, môže ju optimalizovať podľa pestovaných rastlín. V komerčnom skleníku, kde sa pestujú paradajky, sa napríklad cez deň nastaví teplota približne na 25 °C a v noci na 20 °C, aby sa dosiahol čo najrýchlejší rast.

> 🍅 Vďaka kombinácii týchto teplôt s umelým osvetlením, hnojivami a regulovaným množstvom CO<sub>2</sub> môžu komerční pestovatelia pestovať a zberať úrodu počas celého roka.

## Meranie teploty okolia

Teplotné snímače možno použiť so zariadeniami IoT na meranie teploty okolia.

### Úloha – meranie teploty

Podľa príslušného návodu nastavte monitorovanie teploty pomocou svojho zariadenia IoT:

* [Arduino – Wio Terminal](wio-terminal-temp.md)
* [Jednodoskový počítač – Raspberry Pi](pi-temp.md)
* [Jednodoskový počítač – virtuálne zariadenie](virtual-device-temp.md)

## Súčet efektívnych teplôt

Súčet efektívnych teplôt (známy aj ako súčet efektívnych teplôt) je spôsob merania rastu rastlín na základe teploty. Ak má rastlina dostatok vody, živín a CO<sub>2</sub>, rýchlosť jej rastu určuje teplota.

Súčet efektívnych teplôt, skrátene GDD, sa počíta za každý deň ako priemerná denná teplota v stupňoch Celzia nad základnou teplotou rastliny. Každá rastlina potrebuje určitý počet GDD, aby vyrástla, rozkvitla alebo vytvorila a dozrela úroda. Čím vyššie je denné GDD, tým rýchlejšie rastlina rastie.

> 🇺🇸 Američania môžu súčet efektívnych teplôt počítať aj vo Fahrenheitovej stupnici. 5 GDD<sup>C</sup> (súčet efektívnych teplôt v stupňoch Celzia) zodpovedá 9 GDD<sup>F</sup> (súčtu efektívnych teplôt vo Fahrenheitovej stupnici).

Úplný vzorec na výpočet GDD je trochu zložitý, ale často sa používa zjednodušená rovnica, ktorá poskytuje dobrý približný výsledok:

![GDD = (T max + T min) delené 2, od výsledku odčítame T base](../../../../../translated_images/sk/gdd-calculation.79b3660f9c5757aa.webp)

* **GDD** – počet efektívnych teplotných jednotiek
* **T<sub>max</sub>** – maximálna denná teplota v stupňoch Celzia
* **T<sub>min</sub>** – minimálna denná teplota v stupňoch Celzia
* **T<sub>base</sub>** – základná teplota rastliny v stupňoch Celzia

> 💁 Existujú aj varianty, ktoré zohľadňujú hodnoty T<sub>max</sub> vyššie ako 30 °C alebo T<sub>min</sub> nižšie ako T<sub>base</sub>, ale zatiaľ ich nebudeme riešiť.

### Príklad – kukurica/Kukurica 🌽

V závislosti od odrody potrebuje kukurica (alebo kukurica siata) na dozretie 800 až 2 700 GDD a jej základná teplota je 10 °C.

V prvý deň, keď teplota prekročila základnú hodnotu, boli namerané tieto teploty:

| Meranie | Teplota °C |
| :---------- | :-----: |
| Maximum     | 16      |
| Minimum     | 12      |

Dosadením týchto čísel do výpočtu získame:

* T<sub>max</sub> = 16
* T<sub>min</sub> = 12
* T<sub>base</sub> = 10

Výpočet vyzerá takto:

![GDD = (16 + 12) delené 2, od výsledku odčítame 10; výsledok je 4](../../../../../translated_images/sk/gdd-calculation-corn.64a58b7a7afcd0df.webp)

Kukurica v tento deň získala 4 GDD. Ak predpokladáme odrodu kukurice, ktorá potrebuje na dozretie 800 GDD, na dosiahnutie zrelosti bude potrebovať ešte 796 GDD.

✅ Urobte si prieskum. Skúste zistiť, koľko GDD potrebujú na dozretie alebo vytvorenie úrody rastliny, ktoré máte v záhrade, v škole alebo v miestnom parku.

## Výpočet GDD pomocou údajov z teplotného snímača

Rastliny nerastú podľa pevne stanovených dátumov – nemôžete napríklad zasadiť semienko a vedieť, že rastlina prinesie plody presne o 100 dní. Poľnohospodár však môže približne odhadnúť, ako dlho rastline potrvá, kým vyrastie, a potom každý deň kontrolovať, či je úroda pripravená.

Na veľkej farme to znamená obrovské množstvo práce a hrozí, že poľnohospodár prehliadne úrodu, ktorá dozrie nečakane skoro. Meraním teploty môže poľnohospodár vypočítať, koľko GDD rastlina nazbierala, a kontrolovať úrodu až v čase, keď sa blíži očakávaná zrelosť.

Zhromažďovaním údajov o teplote pomocou zariadenia IoT môže poľnohospodár automaticky dostávať upozornenia, keď sa rastliny blížia k zrelosti. Typická architektúra takéhoto systému spočíva v tom, že zariadenia IoT merajú teplotu a potom tieto telemetrické údaje zverejňujú cez internet pomocou niečoho, ako je MQTT. Kód na serveri tieto údaje prijíma a ukladá ich napríklad do databázy. Neskôr ich možno analyzovať, napríklad v rámci nočnej úlohy vypočítať denné GDD, sčítať doterajšie GDD pre každú plodinu a upozorniť, ak sa rastlina blíži k zrelosti.

![Telemetrické údaje sa odošlú na server a potom sa uložia do databázy](../../../../../translated_images/sk/save-telemetry-database.ddc9c6bea0c5ba39.webp)

Kód na serveri môže údaje aj doplniť o ďalšie informácie. Zariadenie IoT môže napríklad zverejniť identifikátor zariadenia a kód na serveri ho môže použiť na zistenie jeho polohy a plodín, ktoré monitoruje. Môže tiež pridať základné údaje, napríklad aktuálny čas, pretože niektoré zariadenia IoT nemajú potrebný hardvér na sledovanie presného času alebo potrebujú ďalší kód na získanie aktuálneho času cez internet.

✅ Prečo si myslíte, že na rôznych poliach môžu byť rôzne teploty?

### Úloha – zverejnenie informácií o teplote

Podľa príslušného návodu zverejnite pomocou svojho zariadenia IoT údaje o teplote cez MQTT, aby ich bolo možné neskôr analyzovať:

* [Arduino – Wio Terminal](wio-terminal-temp-publish.md)
* [Jednodoskový počítač – Raspberry Pi/Virtuálne zariadenie IoT](single-board-computer-temp-publish.md)

### Úloha – zachytenie a uloženie informácií o teplote

Keď zariadenie IoT začne zverejňovať telemetrické údaje, možno napísať kód na serveri, ktorý sa prihlási na odber týchto údajov a uloží ich. Namiesto uloženia do databázy ich kód na serveri uloží do súboru s hodnotami oddelenými čiarkami (CSV) Súbory CSV ukladajú údaje v textovej podobe do riadkov hodnôt, pričom jednotlivé hodnoty sú oddelené čiarkami a každý záznam je na novom riadku. Je to pohodlný, ľahko čitateľný a široko podporovaný spôsob ukladania údajov do súboru.

Súbor CSV bude mať dva stĺpce – *dátum* a *teplota*. Stĺpec *dátum* obsahuje aktuálny dátum a čas prijatia správy serverom a stĺpec *teplota* obsahuje údaj z telemetrickej správy.

1. Zopakujte kroky z lekcie 4 a vytvorte kód na serveri, ktorý sa prihlási na odber telemetrických údajov. Nemusíte pridávať kód na zverejňovanie príkazov.

    Postupujte takto:

    * Nastavte a aktivujte virtuálne prostredie Pythonu

    * Nainštalujte balík paho-mqtt pomocou pip

    * Napíšte kód na počúvanie správ MQTT zverejnených v telemetrickej téme

      > ⚠️ V prípade potreby si môžete pozrieť [pokyny v lekcii 4 na vytvorenie aplikácie Python na prijímanie telemetrických údajov](../../../1-getting-started/lessons/4-connect-internet/README.md#receive-telemetry-from-the-mqtt-broker).

    Priečinok tohto projektu pomenujte `temperature-sensor-server`.

1. Uistite sa, že `client_name` zodpovedá tomuto projektu:

    ```cpp
    client_name = id + 'temperature_sensor_server'
    ```

1. Pridajte na začiatok súboru nasledujúce importy, pod existujúce importy:

    ```python
    from os import path
    import csv
    from datetime import datetime
    ```

    Týmto sa importuje knižnica na čítanie súborov, knižnica na prácu so súbormi CSV a knižnica na prácu s dátumami a časmi.

1. Pridajte nasledujúci kód pred funkciu `handle_telemetry` :

    ```python
    temperature_file_name = 'temperature.csv'
    fieldnames = ['date', 'temperature']
    
    if not path.exists(temperature_file_name):
        with open(temperature_file_name, mode='w') as csv_file:
            writer = csv.DictWriter(csv_file, fieldnames=fieldnames)
            writer.writeheader()
    ```

    Tento kód definuje niekoľko konštánt: názov súboru, do ktorého sa budú zapisovať údaje, a názvy hlavičiek stĺpcov v súbore CSV. Prvý riadok súboru CSV zvyčajne obsahuje názvy stĺpcov oddelené čiarkami.

    The code then checks to see if the CSV file already exists. If it doesn't exist, it is created with the column headers on the first row.

1. Pridajte nasledujúci kód na koniec `handle_telemetry` funkcie:

    ```python
    with open(temperature_file_name, mode='a') as temperature_file:        
        temperature_writer = csv.DictWriter(temperature_file, fieldnames=fieldnames)
        temperature_writer.writerow({'date' : datetime.now().astimezone().replace(microsecond=0).isoformat(), 'temperature' : payload['temperature']})
    ```

    Tento kód otvorí súbor CSV a potom na jeho koniec pridá nový riadok. Riadok obsahuje aktuálny dátum a čas vo formáte čitateľnom pre ľudí a za nimi teplotu prijatú zo zariadenia IoT. Údaje sa ukladajú vo [formáte ISO 8601](https://wikipedia.org/wiki/ISO_8601) s časovým pásmom, ale bez mikrosekúnd.

1. Spustite tento kód rovnako ako predtým a uistite sa, že vaše zariadenie IoT odosiela údaje. Súbor CSV s názvom `temperature.csv` sa vytvorí v tom istom priečinku. Ak si ho zobrazíte, uvidíte dátumy/a časy, ako aj namerané teploty:

    ```output
    date,temperature
    2021-04-19T17:21:36-07:00,25
    2021-04-19T17:31:36-07:00,24
    2021-04-19T17:41:36-07:00,25
    ```

1. Spustite tento kód na chvíľu, aby ste zachytili údaje. Ideálne by ste ho mali spustiť na celý deň, aby ste získali dostatok údajov na výpočet GDD.

    > 💁 Ak používate virtuálne zariadenie IoT, začiarknite políčko náhodných hodnôt a nastavte rozsah, aby sa pri každom načítaní hodnoty teploty nezobrazovala stále tá istá teplota.
    ![Začiarknite políčko náhodných hodnôt a nastavte rozsah](../../../../../translated_images/sk/select-the-random-checkbox-and-set-a-range.32cf4bc7c12e797f.webp) 

    > 💁 Ak chcete kód spustiť na celý deň, musíte zabezpečiť, aby počítač, na ktorom beží kód servera, neprešiel do režimu spánku. Môžete zmeniť nastavenia napájania alebo spustiť niečo ako [tento skript Pythonu na udržanie systému v aktívnom stave](https://github.com/jaqsparow/keep-system-active).
    
> 💁 Tento kód nájdete v priečinku [code-server/temperature-sensor-server](../../../../../2-farm/lessons/1-predict-plant-growth/code-server/temperature-sensor-server) .

### Úloha – výpočet GDD pomocou uložených údajov

Keď server zaznamená údaje o teplote, možno vypočítať GDD pre rastlinu.

Postup manuálneho výpočtu:

1. Zistite základnú teplotu pre danú rastlinu. Napríklad základná teplota jahôd je 10 °C.

1. V súbore `temperature.csv`nájdite najvyššiu a najnižšiu teplotu daného dňa

1. Pomocou vyššie uvedeného výpočtu vypočítajte GDD

Napríklad, ak je najvyššia teplota dňa 25 °C a najnižšia 12 °C:

![GDD = súčet 25 a 12 delený dvoma, od ktorého sa potom odpočíta 10; výsledok je 8,5](../../../../../translated_images/sk/gdd-calculation-strawberries.59f57db94b22adb8.webp)

* 25 + 12 = 37
* 37 / 2 = 18.5
* 18.5 - 10 = 8.5

Jahody teda získali **8.5** GDD. Jahodám treba približne 250 GDD, aby priniesli plody, takže si na ne ešte chvíľu počkáme.

---

## 🚀 Výzva

Rastliny potrebujú na rast viac než len teplo. Čo ešte potrebujú?

Zistite, či existujú senzory, ktoré dokážu tieto veličiny merať. A čo akčné členy, ktoré by ich dokázali regulovať? Ako by ste zostavili jedno alebo viac zariadení IoT na optimalizáciu rastu rastlín?

## Kvíz po lekcii

[Kvíz po lekcii](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/10)

## Opakovanie a samostatné štúdium

* Viac o digitálnom poľnohospodárstve si prečítajte na stránke [Wikipédie o digitálnom poľnohospodárstve](https://wikipedia.org/wiki/Digital_agriculture). Viac o precíznom poľnohospodárstve si prečítajte na stránke [Wikipédie o precíznom poľnohospodárstve](https://wikipedia.org/wiki/Precision_agriculture).
* Úplný výpočet sumy efektívnych teplôt je zložitejší než jeho zjednodušená verzia uvedená tu. Viac o zložitejšej rovnici a o tom, ako pracovať s teplotami pod základnou hodnotou, sa dočítate na stránke [Wikipédie o sume efektívnych teplôt](https://wikipedia.org/wiki/Growing_degree-day).
* V budúcnosti môže byť nedostatok potravín, aj keď budeme naďalej používať rovnaké poľnohospodárske metódy. Viac o moderných poľnohospodárskych technikách sa dozviete v tomto [videu o farmách budúcnosti na YouTube](https://www.youtube.com/watch?v=KIEOuKD9KX8).

## Zadanie

[Vizualizujte údaje GDD pomocou Jupyter Notebooku](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vyhlásenie o zodpovednosti**:
Tento dokument bol preložený pomocou AI prekladateľskej služby [Co-op Translator](https://github.com/Azure/co-op-translator). Hoci sa snažíme o presnosť, vezmite prosím na vedomie, že automatické preklady môžu obsahovať chyby alebo nepresnosti. Pôvodný dokument v jeho natívnom jazyku by mal byť považovaný za autoritatívny zdroj. Pre kritické informácie sa odporúča profesionálny ľudský preklad. Nie sme zodpovední za žiadne nedorozumenia alebo nesprávne interpretácie vyplývajúce z použitia tohto prekladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->