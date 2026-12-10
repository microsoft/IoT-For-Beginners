# Zisťovanie vlhkosti pôdy

![Prehľad tejto lekcie vo forme sketchnotu](../../../../../translated_images/sk/lesson-6.3e493b60eee85adc.webp)

> Sketchnote od [Nitya Narasimhan](https://github.com/nitya). Kliknutím na obrázok zobrazíte väčšiu verziu.

Táto lekcia bola súčasťou série [Projekt IoT pre začiatočníkov 2 – Digitálne poľnohospodárstvo](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) od [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![Senzory vlhkosti pôdy a digitálne poľnohospodárstvo](https://img.youtube.com/vi/ZzpTu3x4c6M/0.jpg)](https://youtu.be/ZzpTu3x4c6M)

## Kvíz pred prednáškou

[Kvíz pred prednáškou](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/11)

## Úvod

V poslednej lekcii sme sa venovali meraniu vlastnosti okolitého prostredia a jej využitiu na predpovedanie rastu rastlín. Teplotu možno regulovať, je to však nákladné a vyžaduje si to kontrolované prostredie. Najjednoduchšie sa dá pri pestovaní rastlín regulovať voda – od veľkých zavlažovacích systémov až po malé deti, ktoré pomocou krhličiek polievajú svoje záhrady.

![Dieťa polieva záhradu](../../../../../translated_images/sk/child-watering-garden.9a5d3f1bfe6d0d8d.webp)

V tejto lekcii sa naučíte merať vlhkosť pôdy a v nasledujúcej lekcii sa naučíte ovládať automatizovaný zavlažovací systém. Táto lekcia predstavuje tretí senzor. Už ste použili svetelný senzor a teplotný senzor, preto sa v tejto lekcii dozviete aj viac o tom, ako senzory a akčné členy komunikujú so zariadeniami IoT, aby ste lepšie porozumeli tomu, ako môže senzor vlhkosti pôdy odosielať údaje do zariadenia IoT.

V tejto lekcii sa budeme venovať:

* [Vlhkosť pôdy](#soil-moisture)
* [Ako senzory komunikujú so zariadeniami IoT](#how-sensors-communicate-with-iot-devices)
* [Meranie úrovne vlhkosti v pôde](#measure-the-moisture-levels-in-soil)
* [Kalibrácia senzorov](#sensor-calibration)

## Vlhkosť pôdy

Rastliny potrebujú na rast vodu. Absorbujú ju celou rastlinou, pričom väčšinu vody prijímajú koreňovým systémom. Rastlina využíva vodu na tri účely:

* [Fotosyntéza](https://wikipedia.org/wiki/Photosynthesis) – rastliny vytvárajú chemickú reakciu vody, oxidu uhličitého a svetla, pri ktorej vznikajú sacharidy a kyslík.
* [Transpirácia](https://wikipedia.org/wiki/Transpiration) – rastliny využívajú vodu na difúziu oxidu uhličitého zo vzduchu do rastliny cez póry v listoch. Tento proces tiež rozvádza živiny po rastline a ochladzuje ju, podobne ako sa ľudia ochladzujú potením.
* Štruktúra – rastliny potrebujú vodu aj na udržanie svojej štruktúry – tvorí 90 % ich hmotnosti (na rozdiel od ľudí, ktorých telo tvorí voda iba na 60 %), a vďaka nej zostávajú bunky pevné. Ak rastlina nemá dostatok vody, zvädne a nakoniec odumrie.

![Voda sa absorbuje koreňmi rastlín a následne sa rozvádza po rastline, kde sa využíva na fotosyntézu a udržiavanie štruktúry rastliny](../../../../../translated_images/sk/transpiration.b735aa34e4372e65.webp)

✅ Zistite si: koľko vody sa stráca transpiráciou?

Koreňový systém získava vodu z vlhkosti pôdy, v ktorej rastlina rastie. Ak je v pôde príliš málo vody, rastlina nedokáže absorbovať dostatok vody na rast; ak je jej tam priveľa, korene nedokážu absorbovať dostatok kyslíka potrebného na fungovanie. To vedie k odumieraniu koreňov a rastlina nedokáže získať dostatok živín na prežitie.

Aby farmár dosiahol čo najlepší rast rastlín, pôda nesmie byť príliš mokrá ani príliš suchá. Zariadenia IoT s tým môžu pomôcť meraním vlhkosti pôdy, vďaka čomu farmár polieva iba vtedy, keď je to potrebné.

### Spôsoby merania vlhkosti pôdy

Na meranie vlhkosti pôdy možno použiť rôzne typy senzorov:

* Odporový – odporový senzor má 2 sondy, ktoré sa zasúvajú do pôdy. Do jednej sondy sa privádza elektrický prúd a druhá ho prijíma. Senzor potom meria odpor pôdy, teda mieru poklesu prúdu na druhej sonde. Voda je dobrým vodičom elektriny, takže čím vyšší je obsah vody v pôde, tým nižší je jej odpor.

    ![Odporový senzor vlhkosti pôdy](../../../../../translated_images/sk/resistive-soil-moisture-sensor.728a138a3d109e06.webp)

    > 💁 Odporový senzor vlhkosti pôdy si môžete zostrojiť z dvoch kovových predmetov, napríklad klincov, ktoré umiestnite pár centimetrov od seba, a pomocou multimetra zmeriate odpor medzi nimi.

* Kapacitný – kapacitný senzor vlhkosti meria množstvo elektrického náboja, ktoré možno uložiť medzi kladnou a zápornou elektrickou doskou, čiže [kapacitu](https://wikipedia.org/wiki/Capacitance). Kapacita pôdy sa mení podľa úrovne vlhkosti a možno ju previesť na napätie, ktoré dokáže zmerať zariadenie IoT. Čím vlhkejšia je pôda, tým nižšie je výstupné napätie.

    ![Kapacitný senzor vlhkosti pôdy](../../../../../translated_images/sk/grove-capacitive-soil-moisture-sensor.e7f0776cce30e78b.webp)

Oba tieto senzory sú analógové a vracajú napätie, ktoré indikuje vlhkosť pôdy. Ako sa teda toto napätie dostane do vášho kódu? Skôr než sa týmto senzorom budeme venovať podrobnejšie, pozrime sa, ako senzory a akčné členy komunikujú so zariadeniami IoT.

## Ako senzory komunikujú so zariadeniami IoT

V týchto lekciách ste sa doteraz naučili o viacerých senzoroch a akčných členoch, ktoré komunikovali s vašou vývojovou súpravou IoT, ak ste robili praktické laboratórne cvičenia s hardvérom. Ako však táto komunikácia funguje? Ako sa meranie odporu zo senzora vlhkosti pôdy zmení na číslo, ktoré môžete použiť v kóde?

Na komunikáciu s väčšinou senzorov a akčných členov potrebujete určitý hardvér a komunikačný protokol – teda presne definovaný spôsob odosielania a prijímania údajov. Pozrime sa napríklad na kapacitný senzor vlhkosti pôdy:

* Ako sa tento senzor pripája k zariadeniu IoT?
* Ak meria napätie, ktoré je analógovým signálom, bude potrebovať ADC na vytvorenie digitálnej reprezentácie hodnoty a táto hodnota sa odošle ako striedavé napätie, ktorým sa prenášajú 0 a 1 – ako dlho sa však odosiela každý bit?
* Ak senzor vracia digitálnu hodnotu, pôjde opäť o prúd núl a jednotiek – ako dlho sa však odosiela každý bit?
* Ak je napätie vysoké 0,1 s, znamená to jeden bit 1, dva po sebe idúce bity 1 alebo desať?
* Kedy sa začína číslo? Je `00001101` 25, alebo prvých 5 bitov tvorí koniec predchádzajúcej hodnoty?

Hardvér poskytuje fyzické pripojenie, cez ktoré sa odosielajú údaje, a rôzne komunikačné protokoly zabezpečujú, aby sa údaje odoslali alebo prijali správnym spôsobom, takže ich možno interpretovať.

### Piny GPIO (všeobecný vstup/výstup)

GPIO je súprava pinov, ktoré môžete použiť na pripojenie hardvéru k zariadeniu IoT. Často sú k dispozícii na vývojových súpravách IoT, ako sú Raspberry Pi alebo Wio Terminal. Prostredníctvom pinov GPIO môžete používať rôzne komunikačné protokoly uvedené v tejto časti. Niektoré piny GPIO poskytujú napätie, zvyčajne 3.3V alebo 5V, niektoré sú uzemňovacie a iné možno programovo nastaviť tak, aby buď vysielali napätie (výstup), alebo ho prijímali (vstup).

> 💁 Elektrický obvod musí prepájať napätie so zemou cez obvody, ktoré používate. Napätie si môžete predstaviť ako kladný (+ve) pól batérie a zem ako záporný (-ve) pól.

Piny GPIO môžete používať priamo s niektorými digitálnymi senzormi a akčnými členmi, ak vás zaujímajú iba hodnoty zapnuté alebo vypnuté – zapnutý stav sa označuje ako vysoký a vypnutý ako nízky. Príklady:

* Tlačidlo. Tlačidlo môžete pripojiť medzi pin 5V a pin nastavený ako vstup. Po stlačení tlačidla sa uzavrie obvod medzi pinom 5V, tlačidlom a vstupným pinom. V kóde môžete čítať napätie na vstupnom pine. Ak je vysoké (5V), tlačidlo je stlačené, ak je nízke (0v), tlačidlo nie je stlačené. Nezabúdajte, že sa nečíta samotné napätie; namiesto toho získate digitálny signál 1 alebo 0 podľa toho, či napätie prekračuje prahovú hodnotu.

    ![Tlačidlu sa privádza 5 voltov. Keď nie je stlačené, vracia 0 voltov, čiže 0; keď je stlačené, vracia 5 voltov, čiže 1](../../../../../translated_images/sk/button-with-digital.3749edea8eb885af.webp)

* LED dióda. LED diódu môžete pripojiť medzi výstupný a uzemňovací pin (pomocou rezistora, inak LED diódu spálite). V kóde môžete nastaviť výstupný pin na vysokú úroveň a vyšle napätie 3.3V, čím sa vytvorí obvod od pinu 3.3V cez LED diódu až po uzemňovací pin. LED dióda sa rozsvieti.

    ![LED dióda dostane signál 0 (3.3V), ktorý ju rozsvieti. Ak dostane signál 0 (0v), LED dióda nesvieti.](../../../../../translated_images/sk/led-digital-control.13b9be14077ea49f.webp)

Pri pokročilejších senzoroch môžete pomocou pinov GPIO odosielať a prijímať digitálne údaje priamo s digitálnymi senzormi a akčnými členmi alebo prostredníctvom dosiek s radičmi vybavených ADC a DAC komunikovať s analógovými senzormi a akčnými členmi.

> 💁 Ak pri týchto cvičeniach používate Raspberry Pi, Grove Base Hat obsahuje hardvér na prevod analógových signálov zo senzorov na digitálne, ktoré sa odosielajú cez GPIO.

✅ Ak máte zariadenie IoT s pinmi GPIO, nájdite tieto piny a schému, ktorá označuje, ktoré piny slúžia na napájanie, uzemnenie alebo programovanie.

### Analógové piny

Niektoré zariadenia, napríklad zariadenia Arduino, poskytujú analógové piny. Sú podobné pinom GPIO, ale namiesto podpory iba digitálneho signálu majú ADC, ktorý prevádza rozsahy napätia na číselné hodnoty. Rozlíšenie ADC je zvyčajne 10 bitov, čo znamená, že napätie prevádza na hodnotu od 0 do 1,023.

Napríklad na doske s napätím 3.3V by senzor pri výstupe 3.3V vrátil hodnotu 1,023. Ak by výstupné napätie bolo 1.65v, vrátená hodnota by bola 511.

![Senzor vlhkosti pôdy s výstupom 3.3V, ktorý vracia hodnotu 1.65v, čiže údaj 511](../../../../../translated_images/sk/analog-sensor-voltage.3b6f315392247399.webp)

> 💁 V lekcii 3 o nočnom svetle vracal svetelný senzor hodnotu od 0 do 1,023. Ak používate Wio Terminal, senzor bol pripojený k analógovému pinu. Ak používate Raspberry Pi, senzor bol pripojený k analógovému pinu na základnej doske, ktorá má integrovaný ADC na komunikáciu cez piny GPIO. Virtuálne zariadenie bolo nastavené tak, aby simulovalo analógový pin odosielaním hodnôt od 0 do 1,023.

Senzory vlhkosti pôdy pracujú s napätím, preto využívajú analógové piny a poskytujú hodnoty od 0 do 1,023.

### Zbernica Inter Integrated Circuit  (I<sup>2</sup>C)

I<sup>2</sup>C, vyslovované *I-squared-C*, je protokol s viacerými radičmi a viacerými periférnymi zariadeniami. Každé pripojené zariadenie môže na zbernici I<sup>2</sup>C vystupovať ako radič alebo periférne zariadenie (zbernica je názov komunikačného systému na prenos údajov). Údaje sa odosielajú v adresovaných paketoch a každý paket obsahuje adresu pripojeného zariadenia, ktorému je určený.

> 💁 Tento model sa predtým označoval ako master/slave, no od tejto terminológie sa upúšťa pre jej spojitosť s otroctvom. [Open Source Hardware Association prijala označenia radič/periférne zariadenie](https://www.oshwa.org/a-resolution-to-redefine-spi-signal-names/), stále však môžete naraziť na zmienky o starej terminológii.

Zariadenia majú adresu, ktorá sa používa pri ich pripojení k zbernici I<sup>2</sup>C a zvyčajne je pevne zakódovaná v zariadení. Napríklad každý typ senzora Grove od spoločnosti Seeed má rovnakú adresu, takže všetky svetelné senzory majú rovnakú adresu a všetky tlačidlá majú tiež rovnakú adresu, ktorá sa líši od adresy svetelných senzorov. Niektoré zariadenia umožňujú zmeniť adresu úpravou nastavení prepojok alebo spájkovaním pinov.

Zbernica I<sup>2</sup>C sa skladá z 2 hlavných vodičov a 2 napájacích vodičov:

| Vodič | Názov | Popis |
| ---- | --------- | ----------- |
| SDA | Sériové údaje | Tento vodič slúži na odosielanie údajov medzi zariadeniami. |
| SCL | Sériové hodiny | Tento vodič vysiela hodinový signál s frekvenciou nastavenou radičom. |
| VCC | Spoločný napájací vodič | Zdroj napájania zariadení. Je pripojený k vodičom SDA a SCL a cez vyťahovací rezistor im dodáva napájanie; ten vypne signál, keď ako radič nie je aktívne žiadne zariadenie. |
| GND | Uzemnenie | Zabezpečuje spoločnú zem pre elektrický obvod. |

![Zbernica I2C s 3 zariadeniami pripojenými k vodičom SDA a SCL, ktoré zdieľajú spoločný uzemňovací vodič](../../../../../translated_images/sk/i2c.83da845dde02256b.webp)

Ak chce zariadenie odoslať údaje, vyšle podmienku štartu, ktorá signalizuje, že je pripravené na odosielanie. Potom sa stane radičom. Radič následne odošle adresu zariadenia, s ktorým chce komunikovať, a uvedie, či chce údaje čítať alebo zapisovať. Po prenose údajov odošle podmienku zastavenia, ktorou oznámi, že skončil. Potom sa radičom môže stať ďalšie zariadenie a odosielať alebo prijímať údaje.

Zbernica I<sup>2</sup>C má obmedzenia rýchlosti a 3 režimy s pevne stanovenými rýchlosťami. Najrýchlejší je režim High Speed s maximálnou rýchlosťou 3.4Mbps (megabitov za sekundu), túto rýchlosť však podporuje len veľmi málo zariadení. Raspberry Pi je napríklad obmedzené na režim Fast s rýchlosťou 400Kbps (kilobitov za sekundu). Režim Standard pracuje rýchlosťou 100Kbps.

> 💁 Ak ako svoj hardvér internetu vecí používate Raspberry Pi s doskou Grove Base, na doske uvidíte niekoľko konektorov I<sup>2</sup>C, ktoré môžete použiť na komunikáciu so senzormi I<sup>2</sup>C. Analógové senzory Grove tiež používajú I<sup>2</sup>C s ADC na odosielanie analógových hodnôt ako digitálnych údajov, takže svetelný senzor, ktorý ste použili, simuloval analógový pin a jeho hodnota sa odosielala cez I<sup>2</sup>C, pretože Raspberry Pi podporuje iba digitálne piny.

### Univerzálny asynchrónny prijímač-vysielač (UART)

UART zahŕňa fyzické obvody, ktoré umožňujú komunikáciu dvoch zariadení. Každé zariadenie má 2 komunikačné piny – vysielací (Tx) a prijímací (Rx), pričom pin Tx prvého zariadenia je pripojený k pinu Rx druhého zariadenia a pin Tx druhého zariadenia je pripojený k pinu Rx prvého zariadenia. To umožňuje odosielať údaje oboma smermi.

* Zariadenie 1 vysiela údaje zo svojho pinu Tx, ktoré zariadenie 2 prijíma na svojom pine Rx
* Zariadenie 1 prijíma údaje na svojom pine Rx, ktoré vysiela zariadenie 2 zo svojho pinu Tx

![UART s pinom Tx jedného čipu pripojeným k pinu Rx druhého čipu a naopak](../../../../../translated_images/sk/uart.d0dbd3fb9e3728c6.webp)

> 🎓 Údaje sa odosielajú po jednom bite a tento spôsob komunikácie sa nazýva *sériová* komunikácia. Väčšina operačných systémov a mikrokontrolérov má *sériové porty*, teda pripojenia, ktoré dokážu odosielať a prijímať sériové údaje dostupné vo vašom kóde.

Zariadenia UART majú [prenosovú rýchlosť](https://wikipedia.org/wiki/Symbol_rate) (známu aj ako symbolová rýchlosť), ktorá udáva rýchlosť odosielania a prijímania údajov v bitoch za sekundu. Bežná prenosová rýchlosť je 9 600, čo znamená, že každú sekundu sa odošle 9 600 bitov (0 a 1) údajov.

UART používa štartovacie a stop bity – odošle štartovací bit, ktorý signalizuje, že sa chystá odoslať bajt (8 bitov) údajov, a po odoslaní 8 bitov odošle stop bit.

Rýchlosť UART závisí od hardvéru, ale ani najrýchlejšie implementácie neprekračujú 6,5 Mbps (megabitov za sekundu, teda miliónov bitov, 0 alebo 1, odoslaných za sekundu).

UART môžete používať cez piny GPIO – jeden pin môžete nastaviť ako Tx a ďalší ako Rx a potom ich pripojiť k inému zariadeniu.

> 💁 Ak ako svoj hardvér internetu vecí používate Raspberry Pi s doskou Grove Base, na doske uvidíte konektor UART, ktorý môžete použiť na komunikáciu so senzormi používajúcimi protokol UART.

### Sériové periférne rozhranie (SPI)

SPI je určené na komunikáciu na krátke vzdialenosti, napríklad keď mikrokontrolér komunikuje s úložným zariadením, ako je flash pamäť. Vychádza z modelu radič/periférne zariadenie, v ktorom jeden radič (zvyčajne procesor zariadenia internetu vecí) komunikuje s viacerými periférnymi zariadeniami. Radič riadi všetko tak, že vyberie periférne zariadenie a odošle mu alebo od neho vyžiada údaje.

> 💁 Rovnako ako pri I<sup>2</sup>C, aj tu sa výrazy radič a periférne zariadenie začali používať len nedávno, takže sa môžete stretnúť aj so staršími výrazmi.

Radiče SPI používajú 3 vodiče a ku každému periférnemu zariadeniu ešte 1 ďalší vodič. Periférne zariadenia používajú 4 vodiče. Ide o tieto vodiče:

| Vodič | Názov | Popis |
| ---- | --------- | ----------- |
| COPI | Výstup radiča, vstup periférneho zariadenia | Tento vodič slúži na odosielanie údajov z radiča do periférneho zariadenia. |
| CIPO | Vstup radiča, výstup periférneho zariadenia | Tento vodič slúži na odosielanie údajov z periférneho zariadenia do radiča. |
| SCLK | Sériové hodiny | Tento vodič prenáša hodinový signál s rýchlosťou nastavenou radičom. |
| CS   | Výber čipu | Radič má viacero vodičov, jeden pre každé periférne zariadenie, a každý vodič sa pripája k vodiču CS príslušného periférneho zariadenia. |

![SPI s jedným radičom a dvoma periférnymi zariadeniami](../../../../../translated_images/sk/spi.297431d6f98b386b.webp)

Vodič CS slúži na aktiváciu jedného periférneho zariadenia naraz, ktoré komunikuje cez vodiče COPI a CIPO. Keď radič potrebuje zmeniť periférne zariadenie, deaktivuje vodič CS pripojený k aktuálne aktívnemu periférnemu zariadeniu a potom aktivuje vodič pripojený k periférnemu zariadeniu, s ktorým chce komunikovať ďalej.

SPI je *plne duplexné*, čo znamená, že radič môže pomocou vodičov COPI a CIPO súčasne odosielať aj prijímať údaje z toho istého periférneho zariadenia. SPI používa na vodiči SCLK hodinový signál, aby zariadenia zostali synchronizované. Na rozdiel od priameho odosielania cez UART preto nepotrebuje štartovacie a stop bity.

Pre SPI nie sú stanovené žiadne rýchlostné limity a jeho implementácie často dokážu prenášať niekoľko megabajtov údajov za sekundu.

Vývojové súpravy pre internet vecí často podporujú SPI cez niektoré piny GPIO. Napríklad na Raspberry Pi môžete pre SPI použiť piny GPIO 19, 21, 23, 24 a 26.

### Bezdrôtová komunikácia

Niektoré senzory dokážu komunikovať pomocou štandardných bezdrôtových protokolov, ako sú Bluetooth (najmä Bluetooth Low Energy alebo BLE), LoRaWAN (nízkoenergetický sieťový protokol s dlhým dosahom) alebo Wi-Fi. Umožňujú používať vzdialené senzory, ktoré nie sú fyzicky pripojené k zariadeniu internetu vecí.

Jedným z príkladov sú komerčné senzory pôdnej vlhkosti. Merajú vlhkosť pôdy na poli a potom odosielajú údaje cez LoRaWan do rozbočovača, ktorý údaje spracuje alebo ich odošle cez internet. Vďaka tomu môže byť senzor vzdialený od zariadenia internetu vecí, ktoré spravuje údaje, čím sa znižuje spotreba energie a potreba rozsiahlych sietí Wi-Fi alebo dlhých káblov.

BLE je obľúbený pri pokročilých senzoroch, ako sú fitness náramky nosené na zápästí. Kombinujú viacero senzorov a odosielajú údaje zo senzorov do zariadenia internetu vecí, napríklad do vášho telefónu, cez BLE.

✅ Máte pri sebe, doma alebo v škole nejaké senzory Bluetooth? Môže ísť napríklad o teplotné senzory, senzory prítomnosti, lokátory zariadení a fitness zariadenia.

Jedným z obľúbených spôsobov pripojenia komerčných zariadení je Zigbee. Zigbee využíva Wi-Fi na vytváranie mesh sietí medzi zariadeniami, pričom sa každé zariadenie pripája k čo najväčšiemu počtu zariadení v okolí. Tak vzniká veľké množstvo spojení, podobne ako pavučina. Keď chce zariadenie odoslať správu na internet, môže ju poslať najbližším zariadeniam, ktoré ju následne prepošlú ďalším blízkym zariadeniam a tak ďalej, až kým nedorazí ku koordinátoru, ktorý ju môže odoslať na internet.

> 🐝 Názov Zigbee odkazuje na včelí tanec, ktorým včely medonosné po návrate do úľa oznamujú ostatným informácie.

## Meranie vlhkosti pôdy

Vlhkosť pôdy môžete merať pomocou senzora pôdnej vlhkosti, zariadenia internetu vecí a izbovej rastliny alebo blízkeho kúska pôdy.

### Úloha – meranie vlhkosti pôdy

Podľa príslušného návodu zmerajte vlhkosť pôdy pomocou svojho zariadenia internetu vecí:

* [Arduino – Wio Terminal](wio-terminal-soil-moisture.md)
* [Jednodoskový počítač – Raspberry Pi](pi-soil-moisture.md)
* [Jednodoskový počítač – virtuálne zariadenie](virtual-device-soil-moisture.md)

## Kalibrácia senzorov

Senzory fungujú na základe merania elektrických vlastností, ako sú odpor alebo kapacita.

> 🎓 Odpor, meraný v ohmoch (Ω), vyjadruje mieru, do akej niečo bráni prechodu elektrického prúdu. Keď sa na materiál privedie napätie, množstvo prúdu, ktoré ním pretečie, závisí od odporu materiálu. Viac sa dočítate na stránke [Elektrický odpor na Wikipédii](https://wikipedia.org/wiki/Electrical_resistance_and_conductance).

> 🎓 Kapacita, meraná vo faradoch (F), vyjadruje schopnosť súčiastky alebo obvodu zhromažďovať a uchovávať elektrickú energiu. Viac sa o kapacite dočítate na [stránke Kapacita na Wikipédii](https://wikipedia.org/wiki/Capacitance).

Tieto merania nie sú vždy užitočné – predstavte si teplotný senzor, ktorý by vám poskytol hodnotu 22.5KΩ! Nameranú hodnotu treba namiesto toho previesť na užitočnú jednotku kalibráciou, teda zosúladením nameraných hodnôt s meranou veličinou, aby sa nové merania dali previesť na správnu jednotku.

Niektoré senzory sú vopred kalibrované. Napríklad teplotný senzor, ktorý ste použili v predchádzajúcej lekcii, už bol kalibrovaný tak, aby dokázal vrátiť teplotu v °C. Vo výrobe by sa prvý vyrobený senzor vystavil rozsahu známych teplôt a zmeral by sa jeho odpor. Tieto údaje by sa potom použili na vytvorenie výpočtu, ktorý dokáže previesť nameranú hodnotu v Ω (jednotke odporu) na °C.

> 💁 Vzorec na výpočet odporu z teploty sa nazýva [Steinhartova-Hartova rovnica](https://wikipedia.org/wiki/Steinhart–Hart_equation).

### Kalibrácia senzora pôdnej vlhkosti

Vlhkosť pôdy sa meria pomocou gravimetrického alebo objemového obsahu vody.

* Gravimetrický obsah je hmotnosť vody v jednotkovej hmotnosti pôdy, vyjadrená ako počet kilogramov vody na kilogram suchej pôdy
* Objemový obsah je objem vody v jednotkovom objeme pôdy, vyjadrený ako počet kubických metrov vody na kubický meter suchej pôdy

> 🇺🇸 V Spojených štátoch sa vzhľadom na konzistentnosť jednotiek môžu tieto hodnoty merať v librách namiesto kilogramov alebo v kubických stopách namiesto kubických metrov.

Senzory pôdnej vlhkosti merajú elektrický odpor alebo kapacitu – tieto hodnoty sa nemenia len podľa vlhkosti pôdy, ale aj podľa typu pôdy, pretože jej zložky môžu meniť elektrické vlastnosti. V ideálnom prípade by sa senzory mali kalibrovať, teda odčítané hodnoty zo senzora porovnávať s meraniami získanými vedeckejším spôsobom. Laboratórium môže napríklad vypočítať gravimetrickú vlhkosť pôdy pomocou vzoriek konkrétneho poľa odobratých niekoľkokrát za rok. Tieto hodnoty sa potom použijú na kalibráciu senzora, aby sa jeho údaje zosúladili s gravimetrickou vlhkosťou pôdy.

![Graf napätia v závislosti od obsahu pôdnej vlhkosti](../../../../../translated_images/sk/soil-moisture-to-voltage.df86d80cda158700.webp)

Vyššie uvedený graf znázorňuje kalibráciu senzora. Napätie sa zaznamená pri vzorke pôdy, ktorá sa potom zmeria v laboratóriu porovnaním hmotnosti vlhkej a suchej vzorky (najprv sa odváži vlhká vzorka, potom sa vysuší v peci a odváži sa suchá). Po získaní niekoľkých hodnôt ich možno zakresliť do grafu a preložiť nimi priamku. Túto priamku možno následne použiť na prevod údajov senzora pôdnej vlhkosti, ktoré nameria zariadenie internetu vecí, na skutočné hodnoty pôdnej vlhkosti.

💁 Pri odporových senzoroch pôdnej vlhkosti napätie stúpa so zvyšujúcou sa vlhkosťou pôdy. Pri kapacitných senzoroch pôdnej vlhkosti napätie so zvyšujúcou sa vlhkosťou pôdy klesá, takže grafy týchto senzorov by smerovali nadol, nie nahor.

![Hodnota pôdnej vlhkosti odčítaná z grafu](../../../../../translated_images/sk/soil-moisture-to-voltage-with-reading.681cb3e1f8b68caf.webp)

Vyššie uvedený graf znázorňuje hodnotu napätia zo senzora pôdnej vlhkosti. Skutočnú vlhkosť pôdy možno vypočítať tak, že túto hodnotu sledujete až k priamke v grafe.

Tento prístup znamená, že poľnohospodárovi stačí získať niekoľko laboratórnych meraní pre dané pole a potom môže na meranie pôdnej vlhkosti používať zariadenia internetu vecí, čím sa čas potrebný na merania výrazne skráti.

---

## 🚀 Výzva

Odporové a kapacitné senzory pôdnej vlhkosti sa v mnohom líšia. V čom spočívajú tieto rozdiely a ktorý typ (ak vôbec nejaký) je pre poľnohospodára najvhodnejší? Mení sa odpoveď v rozvojových a rozvinutých krajinách?

## Kvíz po lekcii

[Kvíz po lekcii](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/12)

## Opakovanie a samoštúdium

Prečítajte si viac o hardvéri a protokoloch používaných senzormi a akčnými členmi:

* [Stránka GPIO na Wikipédii](https://wikipedia.org/wiki/General-purpose_input/output)
* [Stránka UART na Wikipédii](https://wikipedia.org/wiki/Universal_asynchronous_receiver-transmitter)
* [Stránka SPI na Wikipédii](https://wikipedia.org/wiki/Serial_Peripheral_Interface)
* [Stránka I<sup>2</sup>C na Wikipédii](https://wikipedia.org/wiki/I²C)
* [Stránka Zigbee na Wikipédii](https://wikipedia.org/wiki/Zigbee)

## Zadanie

[Kalibrujte svoj senzor](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vyhlásenie o zodpovednosti**:
Tento dokument bol preložený pomocou AI prekladateľskej služby [Co-op Translator](https://github.com/Azure/co-op-translator). Hoci sa snažíme o presnosť, vezmite prosím na vedomie, že automatické preklady môžu obsahovať chyby alebo nepresnosti. Pôvodný dokument v jeho natívnom jazyku by mal byť považovaný za autoritatívny zdroj. Pre kritické informácie sa odporúča profesionálny ľudský preklad. Nie sme zodpovední za žiadne nedorozumenia alebo nesprávne interpretácie vyplývajúce z použitia tohto prekladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->