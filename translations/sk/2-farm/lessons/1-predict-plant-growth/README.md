# Predpovedanie rastu rastlín pomocou IoT

![Prehľad tejto lekcie vo forme sketchnotu](../../../../../translated_images/sk/lesson-5.42b234299279d263.webp)

> Sketchnot od [Nitya Narasimhan](https://github.com/nitya). Kliknutím na obrázok zobrazíte jeho väčšiu verziu.

## Kvíz pred lekciou

[Kvíz pred lekciou](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/9)

## Úvod

Rastliny potrebujú na rast určité podmienky – vodu, oxid uhličitý, živiny, svetlo a teplo. V tejto lekcii sa naučíte vypočítať rýchlosť rastu a dozrievania rastlín meraním teploty vzduchu.

V tejto lekcii sa budeme venovať týmto témam:

* [Digitálne poľnohospodárstvo](#digital-agriculture)
* [Prečo je teplota pri poľnohospodárstve dôležitá?](#why-is-temperature-important-when-farming)
* [Meranie teploty okolia](#measure-ambient-temperature)
* [Stupňodni rastu (GDD)](#growing-degree-days)
* [Výpočet GDD pomocou údajov z teplotného senzora](#calculate-gdd-using-temperature-sensor-data)

## Digitálne poľnohospodárstvo

Digitálne poľnohospodárstvo mení spôsob, akým hospodárime, a to pomocou nástrojov na zber, ukladanie a analýzu údajov z poľnohospodárstva. Práve prežívame obdobie, ktoré Svetové ekonomické fórum označuje ako „štvrtú priemyselnú revolúciu“. Nástup digitálneho poľnohospodárstva sa označuje ako „štvrtá poľnohospodárska revolúcia“ alebo „Poľnohospodárstvo 4.0“.

> 🎓 Pojem digitálne poľnohospodárstvo zahŕňa aj celý „poľnohospodársky hodnotový reťazec“, teda celú cestu od farmy až na stôl. Patrí sem sledovanie kvality plodín počas prepravy a spracovania, skladové a elektronické obchodné systémy, dokonca aj aplikácie na prenájom traktorov!

Tieto zmeny umožňujú poľnohospodárom zvýšiť výnosy, používať menej hnojív a pesticídov a efektívnejšie hospodáriť s vodou. Hoci sa tieto technológie používajú najmä v bohatších krajinách, senzory a ďalšie zariadenia postupne zlacňujú, vďaka čomu sú dostupnejšie aj v rozvojových krajinách.

Medzi techniky, ktoré umožňuje digitálne poľnohospodárstvo, patria:

* Meranie teploty – meranie teploty umožňuje poľnohospodárom predpovedať rast a dozrievanie rastlín.
* Automatické zavlažovanie – meranie vlhkosti pôdy a zapínanie zavlažovacieho systému, keď je pôda príliš suchá, namiesto zavlažovania podľa časového plánu. Zavlažovanie podľa časového plánu môže viesť k nedostatočnému zavlažovaniu plodín počas horúceho a suchého obdobia alebo k nadmernému zavlažovaniu počas dažďa. Zavlažovaním iba vtedy, keď to pôda potrebuje, môžu poľnohospodári optimalizovať spotrebu vody.
* Hubenie škodcov – poľnohospodári môžu pomocou kamier na automatizovaných robotoch alebo dronoch vyhľadávať škodcov a potom aplikovať pesticídy iba tam, kde sú potrebné. Tým znížia spotrebu pesticídov aj ich splavovanie do miestnych vodných zdrojov.

✅ Urobte si prieskum. Aké ďalšie techniky sa používajú na zvýšenie výnosov v poľnohospodárstve?

> 🎓 Pojem „presné poľnohospodárstvo“ označuje pozorovanie, meranie a ošetrovanie plodín na úrovni jednotlivých polí alebo dokonca ich častí. Zahŕňa meranie množstva vody, živín a škodcov a primeranú reakciu, napríklad zavlažovanie iba malej časti poľa.

## Prečo je teplota pri poľnohospodárstve dôležitá?

Pri učení o rastlinách sa väčšina študentov dozvie o tom, že potrebujú vodu, svetlo, oxid uhličitý (CO<sub>2</sub>) a živiny. Rastliny potrebujú na rast aj teplo – preto na jar, keď teplota stúpa, kvitnú, preto môžu snežienky alebo narcisy vyklíčiť po krátkom teplom období a preto sa rastlinám tak dobre darí v teplých záhonoch a skleníkoch.

> 🎓 Teplé záhony a skleníky plnia podobnú funkciu, ale líšia sa v jednej dôležitej veci. Teplé záhony sa umelo vyhrievajú, takže poľnohospodári môžu teplotu presnejšie regulovať. Skleníky využívajú teplo zo slnka a zvyčajne sa v nich teplota reguluje iba oknami alebo inými otvormi, ktorými uniká teplo.

Rastliny majú základnú alebo minimálnu teplotu, optimálnu teplotu a maximálnu teplotu, ktoré sa určujú na základe priemerných denných teplôt.

* Základná teplota – minimálna priemerná denná teplota potrebná na rast rastliny.
* Optimálna teplota – najvhodnejšia priemerná denná teplota na dosiahnutie čo najväčšieho rastu.
* Maximálna teplota – najvyššia teplota, ktorú rastlina dokáže zniesť. Pri vyššej teplote rastlina zastaví svoj rast, aby šetrila vodu a prežila.

> 💁 Ide o priemerné teploty vypočítané z denných a nočných teplôt. Rastliny potrebujú cez deň a v noci aj rôzne teploty, aby mohli účinnejšie fotosyntetizovať a v noci šetriť energiu.

Každý druh rastliny má inú základnú, optimálnu a maximálnu teplotu. Preto sa niektorým rastlinám darí v horúcich krajinách a iným v chladnejších.

✅ Urobte si prieskum. Zistite, či dokážete nájsť základnú teplotu niektorej rastliny vo svojej záhrade, škole alebo miestnom parku.

![Graf znázorňujúci nárast rýchlosti rastu so zvyšujúcou sa teplotou a následný pokles, keď je teplota príliš vysoká](../../../../../translated_images/sk/plant-growth-temp-graph.c6d69c9478e6ca83.webp)

Vyššie uvedený graf znázorňuje príklad závislosti rýchlosti rastu od teploty. Pod základnou teplotou rastlina nerastie. Rýchlosť rastu sa zvyšuje až po optimálnu teplotu a po dosiahnutí tohto maxima klesá. Pri maximálnej teplote sa rast zastaví.

Tvar grafu sa líši podľa druhu rastliny. Pri niektorých druhoch rýchlosť rastu po prekročení optimálnej teploty prudko klesá, pri iných sa od základnej po optimálnu teplotu zvyšuje pomalšie.

> 💁 Aby poľnohospodár dosiahol čo najlepší rast, musí poznať tieto tri teploty a rozumieť tvaru grafov pre rastliny, ktoré pestuje.

Ak má poľnohospodár teplotu pod kontrolou, napríklad v komerčnom skleníku, môže ju prispôsobiť pestovaným rastlinám. V komerčnom skleníku, kde sa pestujú paradajky, sa napríklad teplota cez deň nastaví približne na 25 °C a v noci na 20 °C, aby rastli čo najrýchlejšie.

> 🍅 Kombináciou týchto teplôt s umelým osvetlením, hnojivami a regulovaným množstvom CO<sub>2</sub> môžu komerční pestovatelia pestovať a zbierať úrodu po celý rok.

## Meranie teploty okolia

Teplotné senzory možno používať so zariadeniami IoT na meranie teploty okolia.

### Úloha – meranie teploty

Podľa príslušného návodu nastavte monitorovanie teploty pomocou svojho zariadenia IoT:

* [Arduino – Wio Terminal](wio-terminal-temp.md)
* [Jednodoskový počítač – Raspberry Pi](pi-temp.md)
* [Jednodoskový počítač – virtuálne zariadenie](virtual-device-temp.md)

## Stupňodni rastu

Stupňodni rastu (známe aj ako rastové jednotky stupňodní) sú spôsobom merania rastu rastlín na základe teploty. Ak má rastlina dostatok vody, živín a CO<sub>2</sub>, teplota určuje rýchlosť rastu.

Stupňodni rastu, teda GDD, sa vypočítavajú za každý deň ako priemerná denná teplota v stupňoch Celzia mínus základná teplota rastliny. Každá rastlina potrebuje určitý počet GDD, aby vyrástla, rozkvitla alebo vytvorila a dozrela úroda. Čím viac GDD za deň, tým rýchlejšie rastlina porastie.

> 🇺🇸 V USA sa stupňodni rastu môžu vypočítavať aj pomocou stupňov Fahrenheita. 5 GDD<sup>C</sup> (stupňodní rastu v stupňoch Celzia) zodpovedá 9 GDD<sup>F</sup> (stupňodniam rastu v stupňoch Fahrenheita).

Úplný vzorec na výpočet GDD je trochu zložitý, ale často sa používa zjednodušená rovnica, ktorá poskytuje dobrý odhad:

![GDD = T max + T min delené 2, potom mínus T base](../../../../../translated_images/sk/gdd-calculation.79b3660f9c5757aa.webp)

* **GDD** – počet stupňodní rastu
* **T<sub>max</sub>** – maximálna denná teplota v stupňoch Celzia
* **T<sub>min</sub>** – minimálna denná teplota v stupňoch Celzia
* **T<sub>base</sub>** – základná teplota rastliny v stupňoch Celzia

> 💁 Existujú aj upravené vzorce, ktoré zohľadňujú hodnoty T<sub>max</sub> nad 30 °C alebo T<sub>min</sub> nižšie ako T<sub>base</sub>, ale zatiaľ ich nebudeme riešiť.

### Príklad – kukurica/Kukurica 🌽

Podľa odrody potrebuje kukurica (alebo maize) na dozretie 800 až 2 700 GDD a jej základná teplota je 10 °C.

V prvý deň, keď teplota prekročila základnú teplotu, boli namerané tieto hodnoty:

| Meranie | Teplota °C |
| :---------- | :-----: |
| Maximum     | 16      |
| Minimum     | 12      |

Dosadením týchto čísel do výpočtu:

* T<sub>max</sub> = 16
* T<sub>min</sub> = 12
* T<sub>base</sub> = 10

Dostaneme tento výpočet:

![GDD = 16 + 12 delené 2, potom mínus 10, výsledok je 4](../../../../../translated_images/sk/gdd-calculation-corn.64a58b7a7afcd0df.webp)

V tento deň kukurica dosiahla 4 GDD. Ak predpokladáme, že daná odroda kukurice potrebuje na dozretie 800 GDD, na dosiahnutie zrelosti jej bude treba ešte 796 GDD.

✅ Urobte si prieskum. Zistite, či dokážete nájsť počet GDD potrebný na dozretie alebo vytvorenie úrody niektorej rastliny vo svojej záhrade, škole alebo miestnom parku.

## Výpočet GDD pomocou údajov z teplotného senzora

Rastliny nerastú podľa pevne stanoveného počtu dní – napríklad nemôžete zasadiť semienko a vedieť, že rastlina prinesie plody presne o 100 dní. Ako poľnohospodár však môžete približne odhadnúť, ako dlho rastlina rastie, a potom denne kontrolovať, kedy je úroda pripravená.

Na veľkej farme to znamená veľa práce a hrozí, že poľnohospodár prehliadne úrodu, ktorá dozrie skôr, než sa očakávalo. Meraním teploty môže poľnohospodár vypočítať, koľko GDD rastlina dosiahla, a kontrolovať úrodu až v čase, keď sa blíži očakávané dozretie.

Zberom údajov o teplote pomocou zariadenia IoT možno poľnohospodára automaticky upozorniť, keď sa rastliny blížia k dozretiu. Typická architektúra takéhoto systému spočíva v tom, že zariadenia IoT merajú teplotu a potom tieto telemetrické údaje zverejňujú na internete pomocou niečoho, ako je MQTT. Kód na serveri tieto údaje prijíma a niekam ich ukladá, napríklad do databázy. Neskôr ich možno analyzovať, napríklad pomocou nočnej úlohy, ktorá vypočíta GDD za daný deň, spočíta celkový počet GDD pre každú plodinu a upozorní, ak sa rastlina blíži k dozretiu.

![Telemetrické údaje sa odošlú na server a potom uložia do databázy](../../../../../translated_images/sk/save-telemetry-database.ddc9c6bea0c5ba39.webp)

Kód na serveri môže údaje doplniť aj o ďalšie informácie. Zariadenie IoT môže napríklad zverejniť identifikátor, ktorý určuje, o ktoré zariadenie ide, a kód servera ho môže použiť na vyhľadanie polohy zariadenia a plodín, ktoré monitoruje. Môže pridať aj základné údaje, napríklad aktuálny čas, pretože niektoré zariadenia IoT nemajú potrebný hardvér na presné meranie času alebo potrebujú dodatočný kód na získanie aktuálneho času z internetu.

✅ Prečo si myslíte, že sa teploty na rôznych poliach môžu líšiť?

### Úloha – odoslanie informácií o teplote

Podľa príslušného návodu odošlite pomocou svojho zariadenia IoT údaje o teplote cez MQTT, aby ich bolo možné neskôr analyzovať:

* [Arduino – Wio Terminal](wio-terminal-temp-publish.md)
* [Jednodoskový počítač – Raspberry Pi/Virtuálne zariadenie IoT](single-board-computer-temp-publish.md)

### Úloha – zachytávanie a ukladanie údajov o teplote

Keď zariadenie IoT začne zverejňovať telemetrické údaje, možno napísať kód servera, ktorý sa k týmto údajom prihlási na odber a uloží ich. Namiesto ukladania do databázy server uloží údaje do súboru s hodnotami oddelenými čiarkami (CSV) Súbory CSV ukladajú údaje ako textové riadky hodnôt, pričom jednotlivé hodnoty oddeľujú čiarky a každý záznam je na novom riadku. Je to praktický, ľahko čitateľný a dobre podporovaný spôsob ukladania údajov do súboru.

Súbor CSV bude mať dva stĺpce – *dátum* a *teplota*. Stĺpec *dátum* obsahuje aktuálny dátum a čas, keď server prijal správu, a stĺpec *teplota* získava údaje z telemetrickej správy.

1. Zopakujte postup z lekcie 4 a vytvorte kód servera na odber telemetrických údajov. Kód na zverejňovanie príkazov pridávať nemusíte.

    Postupujte takto:

    * Nastavte a aktivujte virtuálne prostredie Python

    * Nainštalujte balík paho-mqtt pomocou pip

    * Napíšte kód, ktorý bude prijímať správy MQTT zverejnené v téme telemetrie

      > ⚠️ V prípade potreby si pozrite [pokyny v lekcii 4 na vytvorenie aplikácie Python, ktorá prijíma telemetrické údaje](../../../1-getting-started/lessons/4-connect-internet/README.md#receive-telemetry-from-the-mqtt-broker).

    Tento projekt pomenujte ako priečinok `temperature-sensor-server`.

1. Uistite sa, že `client_name` zodpovedá tomuto projektu:

    ```cpp
    client_name = id + 'temperature_sensor_server'
    ```

1. Pridajte nasledujúce importy na začiatok súboru pod existujúce importy:

    ```python
    from os import path
    import csv
    from datetime import datetime
    ```

    Týmto sa importuje knižnica na čítanie súborov, knižnica na prácu so súbormi CSV a knižnica na prácu s dátumami a časmi.

1. Pred funkciu pridajte nasledujúci kód `handle_telemetry` :

    ```python
    temperature_file_name = 'temperature.csv'
    fieldnames = ['date', 'temperature']
    
    if not path.exists(temperature_file_name):
        with open(temperature_file_name, mode='w') as csv_file:
            writer = csv.DictWriter(csv_file, fieldnames=fieldnames)
            writer.writeheader()
    ```

    Tento kód definuje niekoľko konštánt s názvom súboru, do ktorého sa budú zapisovať údaje, a názvami hlavičiek stĺpcov v súbore CSV. Prvý riadok súboru CSV zvyčajne obsahuje názvy stĺpcov oddelené čiarkami.

    The code then checks to see if the CSV file already exists. If it doesn't exist, it is created with the column headers on the first row.

1. Pridajte nasledujúci kód na koniec `handle_telemetry` funkcie:

    ```python
    with open(temperature_file_name, mode='a') as temperature_file:        
        temperature_writer = csv.DictWriter(temperature_file, fieldnames=fieldnames)
        temperature_writer.writerow({'date' : datetime.now().astimezone().replace(microsecond=0).isoformat(), 'temperature' : payload['temperature']})
    ```

    Tento kód otvorí súbor CSV a potom na jeho koniec pridá nový riadok. Riadok obsahuje aktuálny dátum a čas vo formáte čitateľnom pre ľudí, za ktorým nasleduje teplota nameraná zariadením IoT. Údaje sa ukladajú vo formáte [ISO 8601](https://wikipedia.org/wiki/ISO_8601) s časovým pásmom, ale bez mikrosekúnd.

1. Spustite tento kód rovnakým spôsobom ako predtým a uistite sa, že vaše zariadenie IoT odosiela údaje. Súbor CSV s názvom `temperature.csv` sa vytvorí v rovnakom priečinku. Ak si ho zobrazíte, uvidíte dátum/a časy a merania teploty:

    ```output
    date,temperature
    2021-04-19T17:21:36-07:00,25
    2021-04-19T17:31:36-07:00,24
    2021-04-19T17:41:36-07:00,25
    ```

1. Spustite tento kód na chvíľu, aby ste zachytili údaje. V ideálnom prípade by ste ho mali spustiť na celý deň, aby ste získali dostatok údajov na výpočty GDD.

    > 💁 Ak používate virtuálne zariadenie IoT, začiarknite políčko náhodných hodnôt a nastavte rozsah, aby sa pri každom vrátení hodnoty teploty nezobrazovala stále rovnaká teplota.
    ![Začiarknite políčko náhodných hodnôt a nastavte rozsah](../../../../../translated_images/sk/select-the-random-checkbox-and-set-a-range.32cf4bc7c12e797f.webp) 

    > 💁 Ak chcete tento kód spustiť na celý deň, musíte zabezpečiť, aby počítač, na ktorom beží kód servera, neprešiel do režimu spánku. Môžete to dosiahnuť zmenou nastavení napájania alebo spustením niečoho, ako je [tento skript Pythonu, ktorý udržiava systém aktívny](https://github.com/jaqsparow/keep-system-active).
    
> Tento kód nájdete v priečinku [code-server/temperature-sensor-server](../../../../../2-farm/lessons/1-predict-plant-growth/code-server/temperature-sensor-server) priečinok.

### Úloha – výpočet GDD pomocou uložených údajov

Po tom, čo server zaznamená údaje o teplote, možno vypočítať GDD pre rastlinu.

Postup manuálneho výpočtu:

1. Zistite základnú teplotu rastliny. Napríklad základná teplota jahôd je 10 °C.

1. Zo súboru `temperature.csv`, zistite najvyššiu a najnižšiu teplotu za daný deň

1. Na výpočet GDD použite uvedený vzorec

Ak je napríklad najvyššia teplota za deň 25 °C a najnižšia 12 °C:

![GDD = (25 + 12) vydelené 2, potom od výsledku odčítajte 10; získate 8,5](../../../../../translated_images/sk/gdd-calculation-strawberries.59f57db94b22adb8.webp)

* 25 + 12 = 37
* 37 / 2 = 18.5
* 18.5 - 10 = 8.5

Jahody teda získali **8.5** GDD. Jahody potrebujú na vytvorenie plodov približne 250 GDD, takže ich ešte čaká dlhá cesta.

---

## 🚀 Výzva

Rastliny potrebujú na rast viac než len teplo. Čo ďalšie potrebujú?

Zistite, či existujú senzory, ktoré dokážu tieto veličiny merať. A čo akčné členy na riadenie ich úrovní? Ako by ste zostavili jedno alebo viac zariadení IoT na optimalizáciu rastu rastlín?

## Kvíz po lekcii

[Kvíz po lekcii](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/10)

## Opakovanie a samoštúdium

* Viac informácií o digitálnom poľnohospodárstve nájdete na stránke [Stránka Wikipédie o digitálnom poľnohospodárstve](https://wikipedia.org/wiki/Digital_agriculture). Prečítajte si tiež viac o precíznom poľnohospodárstve na stránke [Stránka Wikipédie o precíznom poľnohospodárstve](https://wikipedia.org/wiki/Precision_agriculture).
* Úplný výpočet sumy efektívnych teplôt je zložitejší než zjednodušený výpočet uvedený tu. Viac informácií o zložitejšom vzorci a o tom, ako pracovať s teplotami pod základnou hodnotou, nájdete na stránke [Stránka Wikipédie o sume efektívnych teplôt](https://wikipedia.org/wiki/Growing_degree-day).
* V budúcnosti môže byť nedostatok potravín, aj keď budeme naďalej používať rovnaké metódy poľnohospodárstva. Viac informácií o moderných poľnohospodárskych technikách nájdete v tomto [videu o farmách budúcnosti založených na moderných technológiách na YouTube](https://www.youtube.com/watch?v=KIEOuKD9KX8).

## Zadanie

[Vizualizujte údaje GDD pomocou Jupyter Notebooku](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vyhlásenie o zodpovednosti**:
Tento dokument bol preložený pomocou AI prekladateľskej služby [Co-op Translator](https://github.com/Azure/co-op-translator). Hoci sa snažíme o presnosť, vezmite prosím na vedomie, že automatické preklady môžu obsahovať chyby alebo nepresnosti. Pôvodný dokument v jeho natívnom jazyku by mal byť považovaný za autoritatívny zdroj. Pre kritické informácie sa odporúča profesionálny ľudský preklad. Nie sme zodpovední za žiadne nedorozumenia alebo nesprávne interpretácie vyplývajúce z použitia tohto prekladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->