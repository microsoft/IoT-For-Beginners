# Hlbší pohľad na IoT

![Prehľad tejto lekcie vo forme sketchnote](../../../../../translated_images/sk/lesson-2.324b0580d620c25e.webp)

> Sketchnote od [Nitya Narasimhan](https://github.com/nitya). Kliknutím na obrázok zobrazíte jeho väčšiu verziu.

Táto lekcia bola súčasťou [série Hello IoT](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) z [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn). Lekcia bola rozdelená na 2 videá – hodinovú lekciu a hodinové konzultačné stretnutie, na ktorom sme sa podrobnejšie venovali častiam lekcie a odpovedali na otázky.

[![Lekcia 2: Hlbší pohľad na IoT](https://img.youtube.com/vi/t0SySWw3z9M/0.jpg)](https://youtu.be/t0SySWw3z9M)

[![Lekcia 2: Hlbší pohľad na IoT – konzultačné hodiny](https://img.youtube.com/vi/tTZYf9EST1E/0.jpg)](https://youtu.be/tTZYf9EST1E)

> 🎥 Kliknutím na obrázky vyššie si pozrite videá

## Kvíz pred lekciou

[Kvíz pred lekciou](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/3)

## Úvod

V tejto lekcii sa podrobnejšie pozrieme na niektoré pojmy z predchádzajúcej lekcie.

V tejto lekcii sa budeme venovať:

* [Súčastiam aplikácie IoT](#components-of-an-iot-application)
* [Podrobnejšiemu pohľadu na mikrokontroléry](#deeper-dive-into-microcontrollers)
* [Podrobnejšiemu pohľadu na jednodeskové počítače](#deeper-dive-into-single-board-computers)

## Súčasti aplikácie IoT

Dve súčasti aplikácie IoT sú *internet* a *vec*. Pozrime sa na tieto dve súčasti trochu podrobnejšie.

### Vec

![Raspberry Pi 4](../../../../../translated_images/sk/raspberry-pi-4.fd4590d308c3d456.webp)

Časť **vec** v IoT označuje zariadenie, ktoré dokáže interagovať s fyzickým svetom. Tieto zariadenia sú zvyčajne malé, lacné počítače s nízkou rýchlosťou a nízkou spotrebou energie – napríklad jednoduché mikrokontroléry s kilobajtmi pamäte RAM (na rozdiel od gigabajtov v počítači) s frekvenciou len niekoľko stoviek megahertzov (na rozdiel od gigahertzov v počítači), pričom niekedy spotrebúvajú tak málo energie, že môžu fungovať na batérie celé týždne, mesiace alebo dokonca roky.

Tieto zariadenia interagujú s fyzickým svetom buď pomocou senzorov, ktoré zhromažďujú údaje z okolia, alebo ovládaním výstupov či akčných členov, ktoré spôsobujú fyzické zmeny. Typickým príkladom je inteligentný termostat – zariadenie so snímačom teploty, spôsobom nastavenia požadovanej teploty, napríklad otočným ovládačom alebo dotykovou obrazovkou, a pripojením k vykurovaciemu alebo chladiacemu systému, ktorý sa môže zapnúť, keď je nameraná teplota mimo požadovaného rozsahu. Snímač teploty zistí, že je v miestnosti príliš chladno, a akčný člen zapne kúrenie.

![Schéma znázorňujúca teplotu a otočný ovládač ako vstupy do zariadenia IoT a ovládanie ohrievača ako výstup](../../../../../translated_images/sk/basic-thermostat.a923217fd1f37e5a.webp)

Ako zariadenia IoT môže slúžiť široká škála rôznych vecí – od špecializovaného hardvéru, ktorý sníma jednu veličinu, až po univerzálne zariadenia, dokonca aj váš smartfón! Smartfón môže pomocou senzorov zisťovať, čo sa deje okolo neho, a pomocou akčných členov interagovať s okolím – napríklad môže pomocou GPS senzora zistiť vašu polohu a pomocou reproduktora vás navigovať do cieľa.

✅ Zamyslite sa nad ďalšími systémami vo svojom okolí, ktoré čítajú údaje zo senzora a na ich základe sa rozhodujú. Príkladom môže byť termostat v rúre. Napadnú vám ďalšie?

### Internet

Strana **internetu** aplikácie IoT pozostáva z aplikácií, ku ktorým sa zariadenie IoT môže pripojiť, aby odosielalo a prijímalo údaje, ako aj z ďalších aplikácií, ktoré dokážu údaje zo zariadenia IoT spracovať a pomáhajú rozhodovať o tom, aké požiadavky odosielať akčným členom zariadenia IoT.

Typickým riešením je nejaká cloudová služba, ku ktorej sa zariadenie IoT pripája. Táto cloudová služba zabezpečuje napríklad ochranu, prijíma správy zo zariadenia IoT a odosiela mu správy naspäť. Následne sa môže pripojiť k ďalším aplikáciám, ktoré spracúvajú alebo ukladajú údaje zo senzorov, prípadne tieto údaje kombinujú s údajmi z iných systémov, aby sa mohli rozhodovať.

Zariadenia sa tiež nepripájajú k internetu vždy priamo cez Wi-Fi alebo káblové pripojenie. Niektoré zariadenia komunikujú navzájom prostredníctvom sieťových technológií typu mesh, napríklad cez Bluetooth, a pripájajú sa cez rozbočovač s internetovým pripojením.

V prípade inteligentného termostatu by sa termostat pomocou domácej Wi-Fi pripojil ku cloudovej službe. Odosielal by jej údaje o teplote, ktoré by sa následne uložili do databázy, aby si majiteľ domu mohol prostredníctvom aplikácie v telefóne pozrieť aktuálne aj minulé teploty. Ďalšia cloudová služba by poznala požadovanú teplotu a prostredníctvom cloudovej služby by odosielala správy zariadeniu IoT, aby vykurovací systém zapla alebo vypla.

![Schéma znázorňujúca teplotu a otočný ovládač ako vstupy do zariadenia IoT, obojsmernú komunikáciu zariadenia IoT s cloudom, obojsmernú komunikáciu cloudu s telefónom a ovládanie ohrievača ako výstup zo zariadenia IoT](../../../../../translated_images/sk/mobile-controlled-thermostat.4a994010473d8d6a.webp)

Ešte inteligentnejšia verzia by mohla využívať umelú inteligenciu v cloude a údaje z ďalších senzorov pripojených k iným zariadeniam IoT, napríklad zo senzorov prítomnosti, ktoré zisťujú, ktoré miestnosti sa používajú. Mohla by tiež využívať údaje o počasí alebo dokonca z vášho kalendára a na ich základe inteligentne nastavovať teplotu. Ak napríklad zistí, že ste podľa kalendára na dovolenke, môže vypnúť kúrenie alebo ho vypínať v jednotlivých miestnostiach podľa toho, ktoré používate, a postupne sa na základe údajov zlepšovať.

![Schéma znázorňujúca viacero teplotných senzorov a otočný ovládač ako vstupy do zariadenia IoT, obojsmernú komunikáciu zariadenia IoT s cloudom, obojsmernú komunikáciu cloudu s telefónom, kalendárom a službou počasia a ovládanie ohrievača ako výstup zo zariadenia IoT](../../../../../translated_images/sk/smarter-thermostat.a75855f15d2d9e63.webp)

✅ Aké ďalšie údaje by mohli pomôcť zvýšiť inteligenciu termostatu pripojeného na internet?

### IoT na okraji siete

Hoci písmeno I v skratke IoT znamená internet, tieto zariadenia sa nemusia pripájať na internet. V niektorých prípadoch sa môžu pripájať k zariadeniam na okraji siete – bránam fungujúcim vo vašej lokálnej sieti, ktoré umožňujú spracúvať údaje bez odosielania požiadaviek cez internet. Môže to byť rýchlejšie, keď máte veľké množstvo údajov alebo pomalé internetové pripojenie. Umožňuje to fungovať aj bez pripojenia na internet, napríklad na lodi alebo v oblasti zasiahnutej katastrofou počas humanitárnej krízy, a zároveň uchovávať údaje v súkromí. Niektoré zariadenia obsahujú spracovateľský kód vytvorený pomocou cloudových nástrojov, ktorý sa spúšťa lokálne, aby zhromažďoval údaje a reagoval na ne bez potreby internetového pripojenia pri rozhodovaní.

Príkladom je zariadenie inteligentnej domácnosti, napríklad Apple HomePod, Amazon Alexa alebo Google Home. Počúva váš hlas pomocou modelov umelej inteligencie natrénovaných v cloude, ktoré však bežia priamo v zariadení. Tieto zariadenia sa „prebudia“, keď zaznie určité slovo alebo fráza, a až potom odošlú váš hlas cez internet na spracovanie. Zariadenie prestane hlas odosielať vo vhodnom okamihu, napríklad keď zaznamená prestávku v reči. Všetko, čo poviete pred prebudením zariadenia aktivačným slovom, a všetko, čo poviete po tom, ako zariadenie prestane počúvať, sa cez internet neodošle poskytovateľovi zariadenia, a preto zostane súkromné.

✅ Zamyslite sa nad ďalšími situáciami, v ktorých je dôležité súkromie a pri ktorých by bolo lepšie spracúvať údaje na okraji siete než v cloude. Pomôcka – uvažujte o zariadeniach IoT s kamerami alebo inými zobrazovacími zariadeniami.

### Zabezpečenie IoT

Pri každom internetovom pripojení je dôležité myslieť na bezpečnosť. Existuje starý vtip, že S v skratke IoT znamená bezpečnosť (Security) – v skratke IoT sa však žiadne S nenachádza, čo naznačuje, že nie je bezpečná.

Zariadenia IoT sa pripájajú ku cloudovej službe, a preto sú zabezpečené len tak dobre ako táto služba. Ak vaša cloudová služba povolí pripojenie ľubovoľného zariadenia, môžu sa odosielať škodlivé údaje alebo môže dôjsť k vírusovým útokom. Môže to mať veľmi vážne dôsledky v skutočnom svete, pretože zariadenia IoT interagujú s inými zariadeniami a ovládajú ich. Napríklad červ [Stuxnet](https://wikipedia.org/wiki/Stuxnet) manipuloval s ventilmi v odstredivkách, aby ich poškodil. Hackeri tiež zneužili [slabé zabezpečenie na prístup k detským monitorom](https://www.npr.org/sections/thetwo-way/2018/06/05/617196788/s-c-mom-says-baby-monitor-was-hacked-experts-say-many-devices-are-vulnerable) a ďalším domácim monitorovacím zariadeniam.

> 💁 Niekedy zariadenia IoT a zariadenia na okraji siete fungujú v sieti úplne oddelenej od internetu, aby sa zabezpečilo súkromie a ochrana údajov. Tento postup sa nazýva [fyzické oddelenie od siete](https://wikipedia.org/wiki/Air_gap_(networking)).

## Podrobnejší pohľad na mikrokontroléry

V predchádzajúcej lekcii sme predstavili mikrokontroléry. Teraz sa na ne pozrime podrobnejšie.

### Procesor

Procesor je „mozgom“ mikrokontroléra. Je to jednotka, ktorá vykonáva váš kód a dokáže odosielať údaje do pripojených zariadení a prijímať ich z nich. Procesor môže obsahovať jedno alebo viacero jadier – v podstate jeden alebo viac procesorov, ktoré môžu spolupracovať pri vykonávaní vášho kódu.

Procesory sa spoliehajú na hodiny, ktoré tikajú milióny alebo miliardy ráz za sekundu. Každý tik, čiže cyklus, synchronizuje činnosti, ktoré môže procesor vykonávať. Pri každom tiku môže procesor vykonať inštrukciu programu, napríklad načítať údaje z externého zariadenia alebo vykonať matematický výpočet. Vďaka tomuto pravidelnému cyklu sa všetky činnosti dokončia skôr, než sa spracuje ďalšia inštrukcia.

Čím rýchlejšie sú cykly hodín, tým viac inštrukcií možno spracovať za sekundu, a tým je procesor rýchlejší. Rýchlosť procesorov sa meria v [hertzoch (Hz)](https://wikipedia.org/wiki/Hertz), čo je štandardná jednotka, pri ktorej 1 Hz znamená jeden cyklus alebo tik hodín za sekundu.

> 🎓 Rýchlosť procesora sa často uvádza v MHz alebo GHz. 1 MHz je 1 milión Hz a 1 GHz je 1 miliarda Hz.

> 💁 Procesory vykonávajú programy pomocou [cyklu načítania, dekódovania a vykonania](https://wikipedia.org/wiki/Instruction_cycle). Pri každom tiku hodín procesor načíta z pamäte ďalšiu inštrukciu, dekóduje ju a potom vykoná, napríklad pomocou aritmeticko-logickej jednotky (ALU) sčíta dve čísla. Vykonanie niektorých inštrukcií trvá viacero tikov, takže ďalší cyklus sa spustí až pri nasledujúcom tiku po dokončení inštrukcie.

![Cyklus načítania, dekódovania a vykonania znázorňujúci načítanie inštrukcie z programu uloženého v pamäti RAM a jej následné dekódovanie a vykonanie v procesore](../../../../../translated_images/sk/fetch-decode-execute.2fd6f150f6280392.webp)

Mikrokontroléry majú oveľa nižšiu frekvenciu hodín než stolové či prenosné počítače, dokonca aj než väčšina smartfónov. Procesor zariadenia Wio Terminal napríklad pracuje na frekvencii 120 MHz, teda vykoná 120 000 000 cyklov za sekundu.

✅ Priemerný počítač PC alebo Mac má viacjadrový procesor pracujúci na frekvencii niekoľkých gigahertzov, čo znamená, že jeho hodiny tikajú miliardy ráz za sekundu. Zistite frekvenciu procesora svojho počítača a porovnajte, koľkokrát je vyššia než frekvencia zariadenia Wio Terminal.

Každý cyklus hodín spotrebúva energiu a vytvára teplo. Čím rýchlejšie hodiny tikajú, tým viac energie sa spotrebuje a tým viac tepla vzniká. Počítače PC majú chladiče a ventilátory, ktoré teplo odvádzajú; bez nich by sa prehriali a v priebehu niekoľkých sekúnd vypli. Mikrokontroléry často nemajú ani jedno, pretože pracujú pri nižšej teplote, a teda oveľa pomalšie. Počítače PC fungujú zo siete alebo na veľké batérie niekoľko hodín, zatiaľ čo mikrokontroléry môžu fungovať na malé batérie celé dni, mesiace alebo dokonca roky. Mikrokontroléry môžu mať aj jadrá pracujúce pri rôznych rýchlostiach. Keď je zaťaženie procesora nízke, prepínajú sa na pomalšie, úspornejšie jadrá, aby znížili spotrebu energie.

> 💁 Niektoré počítače PC a Mac používajú podobnú kombináciu rýchlych, výkonných jadier a pomalších, úspornejších jadier a prepínajú medzi nimi, aby šetrili batériu. Napríklad čip M1 v najnovších prenosných počítačoch Apple dokáže podľa vykonávanej úlohy prepínať medzi 4 výkonnými a 4 úspornými jadrami, čím optimalizuje výdrž batérie alebo rýchlosť.

✅ Urobte si malý prieskum: prečítajte si o procesoroch v článku na Wikipédii [o procesoroch](https://wikipedia.org/wiki/Central_processing_unit)

#### Úloha

Preskúmajte zariadenie Wio Terminal.

Ak na tieto lekcie používate zariadenie Wio Terminal, skúste nájsť jeho procesor. Nájdite časť *Prehľad hardvéru* na stránke produktu [Wio Terminal](https://www.seeedstudio.com/Wio-Terminal-p-4509.html) s obrázkom vnútorných súčastí a skúste nájsť procesor cez priehľadné plastové okienko na zadnej strane.

### Pamäť

Mikrokontroléry zvyčajne obsahujú dva typy pamäte – pamäť programu a pamäť s náhodným prístupom (RAM).

Pamäť programu je energeticky nezávislá, čo znamená, že uložené údaje zostanú zachované aj vtedy, keď zariadenie nemá napájanie. V tejto pamäti je uložený kód vášho programu.

RAM je pamäť, ktorú program používa pri svojom behu. Obsahuje premenné vyhradené programom a údaje získané z periférnych zariadení. RAM je energeticky závislá; po vypnutí napájania sa jej obsah stratí, čím sa program v podstate resetuje.

> 🎓 V pamäti programu je uložený váš kód, ktorý zostane zachovaný aj bez napájania.

> 🎓 RAM sa používa na spustenie programu a po vypnutí napájania sa vymaže.

Podobne ako procesor, aj pamäť mikrokontroléra je rádovo menšia než v počítači PC alebo Mac. Typický počítač môže mať 8 gigabajtov (GB) pamäte RAM, teda 8 000 000 000 bajtov, pričom každý bajt stačí na uloženie jedného písmena alebo čísla od 0 do 255. Mikrokontrolér môže mať iba kilobajty (KB) pamäte RAM, pričom kilobajt má 1 000 bajtov. Vyššie spomínaný Wio Terminal má 192 KB pamäte RAM, teda 192 000 bajtov – viac než 40 000-krát menej ako priemerný počítač!

Nasledujúci diagram znázorňuje rozdiel v relatívnej veľkosti medzi 192 KB a 8 GB – malá bodka v strede predstavuje 192 KB.

![Porovnanie 192 KB a 8 GB – druhá hodnota je viac než 40 000-krát väčšia](../../../../../translated_images/sk/ram-comparison.6beb73541b42ac6f.webp)

Aj úložisko programov je menšie než v počítači. Typický počítač môže mať 500 GB pevný disk na ukladanie programov, zatiaľ čo mikrokontrolér môže mať iba kilobajty alebo nanajvýš niekoľko megabajtov (MB) úložného priestoru (1 MB je 1 000 KB alebo 1 000 000 bajtov). Wio Terminal má 4 MB úložného priestoru pre programy.

✅ Trochu si o tom zistite: Koľko pamäte RAM a úložného priestoru má počítač, na ktorom čítate tento text? Ako sa to porovnáva s mikrokontrolérom?

### Vstup/Výstup

Mikrokontroléry potrebujú vstupné a výstupné (V/V) pripojenia na čítanie údajov zo senzorov a odosielanie riadiacich signálov akčným členom. Zvyčajne obsahujú viacero univerzálnych vstupných/a výstupných (GPIO) pinov. Tieto piny možno v softvéri nakonfigurovať ako vstupné (čiže prijímajú signál), alebo ako výstupné (odosielajú signál).

🧠⬅️ Vstupné piny slúžia na čítanie hodnôt zo senzorov

🧠➡️ Výstupné piny odosielajú pokyny akčným členom

✅ Viac sa o tom dozviete v nasledujúcej lekcii.

#### Úloha

Preskúmajte Wio Terminal.

Ak na tieto lekcie používate Wio Terminal, nájdite piny GPIO. Pozrite si časť *Schéma zapojenia pinov* na stránke produktu [Wio Terminal](https://www.seeedstudio.com/Wio-Terminal-p-4509.html) a zistite, ktoré piny sú ktoré. Wio Terminal sa dodáva s nálepkou, ktorú môžete nalepiť na zadnú stranu a označiť ňou čísla pinov. Ak ste to ešte neurobili, nalepte ju teraz.

### Fyzická veľkosť

Mikrokontroléry sú zvyčajne malé; najmenší z nich, [Freescale Kinetis KL03 MCU, je dostatočne malý na to, aby sa zmestil do jamky golfovej loptičky](https://www.edn.com/tiny-arm-cortex-m0-based-mcu-shrinks-package/). Samotný procesor v počítači PC môže mať rozmery 40 mm × 40 mm, a to bez chladičov a ventilátorov potrebných na to, aby sa procesor neprehrial a fungoval dlhšie než niekoľko sekúnd. Je teda podstatne väčší než celý mikrokontrolér. Vývojová súprava Wio Terminal s mikrokontrolérom, puzdrom, obrazovkou a rôznymi konektormi a súčiastkami nie je oveľa väčšia než samotný procesor Intel i9 a je podstatne menšia než procesor s chladičom a ventilátorom!

| Zariadenie                          | Veľkosť                  |
| ------------------------------- | --------------------- |
| Freescale Kinetis KL03          | 1,6 mm × 2 mm × 1 mm     |
| Wio Terminal                    | 72 mm × 57 mm × 12 mm    |
| Procesor Intel i9, chladič a ventilátor | 136 mm × 145 mm × 103 mm |

### Frameworky a operačné systémy

Mikrokontroléry pre nízku rýchlosť a malú pamäť nespúšťajú operačný systém (OS) v zmysle, v akom sa tento pojem používa pri stolových počítačoch. Operačný systém, vďaka ktorému váš počítač funguje, napríklad (Windows, Linux alebo macOS) potrebuje veľa pamäte a výpočtového výkonu na vykonávanie úloh, ktoré sú pre mikrokontrolér úplne zbytočné. Nezabudnite, že mikrokontroléry sa zvyčajne programujú na vykonávanie jednej alebo viacerých veľmi konkrétnych úloh, na rozdiel od univerzálneho počítača, ako je PC alebo Mac, ktorý musí podporovať používateľské rozhranie, prehrávať hudbu alebo filmy, poskytovať nástroje na písanie dokumentov či kódu, spúšťať hry alebo prehliadať internet.

Na programovanie mikrokontroléra bez operačného systému potrebujete nástroje, ktoré vám umožnia zostaviť kód tak, aby ho mikrokontrolér dokázal spustiť, a použiť API na komunikáciu s periférnymi zariadeniami. Každý mikrokontrolér je iný, preto výrobcovia zvyčajne podporujú štandardné frameworky, ktoré vám umožňujú postupovať podľa jednotného „receptu“, vytvoriť kód a spustiť ho na ľubovoľnom mikrokontroléri podporujúcom daný framework.

Mikrokontroléry možno programovať aj pomocou operačného systému – často označovaného ako operačný systém reálneho času (RTOS), pretože tieto systémy sú navrhnuté na spracovanie odosielania údajov do periférnych zariadení a ich prijímania v reálnom čase. Sú veľmi nenáročné a poskytujú funkcie, ako sú:

* Viacvláknové spracovanie, ktoré umožňuje spúšťať viacero blokov kódu súčasne, buď na viacerých jadrách, alebo striedavo na jednom jadre
* Sieťové funkcie na bezpečnú komunikáciu cez internet
* Grafické používateľské rozhranie (GUI) komponenty na vytváranie používateľských rozhraní (UI) v zariadeniach s obrazovkou.

✅ Prečítajte si o rôznych systémoch RTOS: [Azure RTOS](https://azure.microsoft.com/services/rtos/?WT.mc_id=academic-17441-jabenn), [FreeRTOS](https://www.freertos.org), [Zephyr](https://www.zephyrproject.org)

#### Arduino

![Logo Arduino](../../../../../images/arduino-logo.svg)

[Arduino](https://www.arduino.cc) je pravdepodobne najpopulárnejší framework pre mikrokontroléry, najmä medzi študentmi, nadšencami a tvorcami. Arduino je otvorená elektronická platforma, ktorá spája softvér a hardvér. Dosky kompatibilné s Arduinom si môžete kúpiť priamo od spoločnosti Arduino alebo od iných výrobcov a potom ich programovať pomocou frameworku Arduino.

Programy pre dosky Arduino sa píšu v jazyku C alebo C++. Použitím jazyka C/a C++ možno vytvoriť veľmi malé a rýchle programy, čo je potrebné na zariadeniach s obmedzenými zdrojmi, ako sú mikrokontroléry. Základ aplikácie Arduino sa nazýva sketch a tvorí ho kód v jazyku C/kód C++ s 2 funkciami – `setup` a `loop`. Po spustení dosky kód frameworku Arduino vykoná `setup` funkciu raz a potom bude znova a znova spúšťať `loop` funkciu, teda ju bude vykonávať nepretržite, kým sa nevypne napájanie.

Kód na nastavenie napíšete do `setup` funkcie, napríklad na pripojenie k Wi-Fi a cloudovým službám alebo inicializáciu vstupných a výstupných pinov. Kód v slučke potom bude obsahovať spracovanie údajov, napríklad čítanie zo senzora a odoslanie hodnoty do cloudu. Do každej iterácie slučky zvyčajne pridáte oneskorenie. Ak napríklad chcete odosielať údaje zo senzora iba každých 10 sekúnd, na koniec slučky pridáte oneskorenie 10 sekúnd, aby mikrokontrolér mohol prejsť do režimu spánku a šetriť energiu. Potom slučku po 10 sekundách znova spustí.

![Sketch Arduino, ktorý najprv spustí setup a potom opakovane spúšťa loop](../../../../../translated_images/sk/arduino-sketch.79590cb837ff7a7c.webp)

✅ Táto architektúra programu sa nazýva *slučka udalostí* alebo *slučka správ*. Mnohé aplikácie ju používajú na pozadí a ide o štandardný prístup vo väčšine desktopových aplikácií spustených v operačných systémoch, ako sú Windows, macOS alebo Linux. Táto `loop` čaká na správy z komponentov používateľského rozhrania, ako sú tlačidlá, alebo zo zariadení, ako je klávesnica, a reaguje na ne. Viac sa dočítate v tomto [článku o slučke udalostí](https://wikipedia.org/wiki/Event_loop).

Arduino poskytuje štandardné knižnice na komunikáciu s mikrokontrolérmi a pinmi/V/V, pričom na pozadí využívajú rôzne implementácie, aby fungovali na rôznych mikrokontroléroch. Napríklad funkcia [`delay` funkcia](https://www.arduino.cc/reference/en/language/functions/time/delay/) pozastaví program na určený čas, funkcia [`digitalRead` funkcia](https://www.arduino.cc/reference/en/language/functions/digital-io/digitalread/) prečíta hodnotu `HIGH` alebo `LOW` z daného pinu bez ohľadu na to, na ktorej doske sa kód spúšťa. Vďaka týmto štandardným knižniciam možno kód Arduino napísaný pre jednu dosku znova skompilovať pre ľubovoľnú inú dosku Arduino a spustiť ho, ak majú dosky rovnaké piny a podporujú rovnaké funkcie.

Existuje rozsiahly ekosystém knižníc Arduino od tretích strán, ktoré umožňujú pridávať do projektov Arduino ďalšie funkcie, napríklad používať senzory a akčné členy alebo sa pripájať ku cloudovým službám IoT.

##### Úloha

Preskúmajte Wio Terminal.

Ak na tieto lekcie používate Wio Terminal, znovu si prečítajte kód, ktorý ste napísali v predchádzajúcej lekcii. Nájdite funkciu `setup` a `loop` funkciu. Sledujte sériový výstup a overte, že sa funkcia loop opakovane volá. Skúste do `setup` funkcie pridať kód, ktorý zapisuje do sériového portu, a všimnite si, že sa tento kód vykoná iba raz pri každom reštarte. Reštartujte zariadenie pomocou vypínača na boku a overte, že sa kód spustí pri každom reštarte zariadenia.

## Podrobnejšie o jednodeskových počítačoch

V predchádzajúcej lekcii sme predstavili jednodeskové počítače. Teraz sa na ne pozrime podrobnejšie.

### Raspberry Pi

![Logo Raspberry Pi](../../../../../translated_images/sk/raspberry-pi-logo.4efaa16605cee054.webp)

Nadácia [Raspberry Pi](https://www.raspberrypi.org) je charitatívna organizácia zo Spojeného kráľovstva, založená v roku 2009 na podporu štúdia informatiky, najmä na školách. V rámci tohto poslania vyvinula jednodeskový počítač s názvom Raspberry Pi. Raspberry Pi je v súčasnosti dostupné v 3 variantoch – v plnohodnotnej verzii, v menšom modeli Pi Zero a vo výpočtovom module, ktorý možno zabudovať do hotového zariadenia IoT.

![Raspberry Pi 4](../../../../../translated_images/sk/raspberry-pi-4.fd4590d308c3d456.webp)

Najnovšia verzia plnohodnotného Raspberry Pi je Raspberry Pi 4B. Má štvorjadrový (4-jadrový) procesor s frekvenciou 1,5 GHz, 2, 4 alebo 8 GB pamäte RAM, gigabitový Ethernet, Wi-Fi, 2 porty HDMI s podporou obrazoviek 4K, výstup na zvuk a kompozitné video, porty USB (2× USB 2.0, 2× USB 3.0), 40 pinov GPIO, konektor na pripojenie kamerového modulu Raspberry Pi a slot na kartu SD. To všetko je na doske s rozmermi 88 mm × 58 mm × 19,5 mm, ktorá sa napája zdrojom USB-C s prúdom 3 A. Cena začína na$35 USD, čo je oveľa menej než cena počítača PC alebo Mac.

> 💁 K dispozícii je aj počítač Pi 400 typu všetko v jednom, ktorý má Pi 4 zabudované v klávesnici.

![Raspberry Pi Zero](../../../../../translated_images/sk/raspberry-pi-zero.f7a4133e1e7d54bb.webp)

Pi Zero je oveľa menšie a má nižšiu spotrebu. Má jednojadrový procesor s frekvenciou 1 GHz, 512 MB pamäte RAM a Wi-Fi (v modeli Zero W), jeden port HDMI, port micro-USB, 40 pinov GPIO, konektor na pripojenie kamerového modulu Raspberry Pi a slot na kartu SD. Jeho rozmery sú 65 mm × 30 mm × 5 mm a spotreba energie je veľmi nízka. Cena modelu Zero je$5 USD; verzia W s Wi-Fi stojí$10.

> 🎓 Procesory v oboch týchto zariadeniach sú procesory ARM, na rozdiel od procesorov Intel/AMD x86 alebo x64, ktoré nájdete vo väčšine počítačov PC a Mac. Sú podobné procesorom v niektorých mikrokontroléroch, ako aj procesorom takmer vo všetkých mobilných telefónoch, zariadení Microsoft Surface X a nových počítačoch Apple Mac s čipmi Apple Silicon.

Všetky varianty Raspberry Pi používajú verziu Debian Linuxu s názvom Raspberry Pi OS. K dispozícii je odľahčená verzia bez pracovnej plochy, ideálna pre projekty bez monitora, ako aj plná verzia s kompletným pracovným prostredím, webovým prehliadačom, kancelárskymi aplikáciami, programovacími nástrojmi a hrami. Keďže ide o verziu Debian Linuxu, môžete nainštalovať ľubovoľnú aplikáciu alebo nástroj, ktorý funguje v Debiane a je určený pre procesor ARM v zariadení Pi.

#### Úloha

Preskúmajte Raspberry Pi.

Ak na tieto lekcie používate Raspberry Pi, oboznámte sa s rôznymi hardvérovými súčiastkami na doske.

* Podrobnosti o použitých procesoroch nájdete na [stránke dokumentácie hardvéru Raspberry Pi](https://www.raspberrypi.org/documentation/hardware/raspberrypi/). Zistite viac o procesore použitého modelu Pi.
* Nájdite piny GPIO. Viac sa o nich dočítate v [dokumentácii Raspberry Pi GPIO](https://www.raspberrypi.org/documentation/hardware/raspberrypi/gpio/README.md). Pomocou [príručky na používanie pinov GPIO](https://www.raspberrypi.org/documentation/usage/gpio/README.md) zistite, na čo slúžia jednotlivé piny vášho Pi.

### Programovanie jednodeskových počítačov

Jednodeskové počítače sú plnohodnotné počítače s kompletným operačným systémom. Môžete ich preto programovať pomocou širokej škály programovacích jazykov, frameworkov a nástrojov, na rozdiel od mikrokontrolérov, ktoré sa spoliehajú na podporu dosky vo frameworkoch, ako je Arduino. Väčšina programovacích jazykov má knižnice umožňujúce prístup k pinom GPIO a odosielanie údajov zo senzorov a akčných členov aj ich prijímanie.

✅ Ktoré programovacie jazyky poznáte? Sú podporované v systéme Linux?

Najbežnejším programovacím jazykom na tvorbu aplikácií IoT pre Raspberry Pi je Python. Existuje obrovský ekosystém hardvéru navrhnutého pre Pi a takmer všetok tento hardvér obsahuje príslušný kód potrebný na používanie vo forme knižníc Pythonu. Niektoré súčasti tohto ekosystému vychádzajú z takzvaných „hatov“ – nazývajú sa tak preto, že sa nasadzujú na Pi ako klobúk a pripájajú sa veľkým konektorom k 40 pinom GPIO. Tieto nadstavby poskytujú ďalšie možnosti, napríklad obrazovky, senzory, autíčka na diaľkové ovládanie alebo adaptéry na pripájanie senzorov pomocou štandardizovaných káblov

### Používanie jednodeskových počítačov v profesionálnych nasadeniach IoT

Jednodoskové počítače sa používajú pri profesionálnych nasadeniach IoT, nielen ako vývojárske súpravy. Môžu byť výkonným spôsobom, ako ovládať hardvér a vykonávať zložité úlohy, napríklad spúšťať modely strojového učenia. Napríklad existuje [Raspberry Pi 4 compute module](https://www.raspberrypi.org/blog/raspberry-pi-compute-module-4/) ktorý poskytuje všetok výkon zariadenia Raspberry Pi 4, ale v kompaktnejšom a lacnejšom vyhotovení bez väčšiny portov, navrhnutom na zabudovanie do vlastného hardvéru.

---

## 🚀 Výzva

Vo výzve v predchádzajúcej lekcii ste mali uviesť čo najviac zariadení IoT, ktoré sa nachádzajú vo vašej domácnosti, škole alebo na pracovisku. Myslíte si, že každé zariadenie z tohto zoznamu je založené na mikrokontroléri alebo jednodoskovom počítači, prípadne na kombinácii oboch?

## Kvíz po prednáške

[Kvíz po prednáške](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/4)

## Opakovanie a samostatné štúdium

* Prečítajte si [úvodnú príručku k Arduinu](https://www.arduino.cc/en/Guide/Introduction) a dozviete sa viac o platforme Arduino.
* Prečítajte si [úvod k Raspberry Pi 4](https://www.raspberrypi.org/products/raspberry-pi-4-model-b/) a dozviete sa viac o počítačoch Raspberry Pi.
* Viac informácií o niektorých pojmoch a skratkách nájdete v článku [Čo sú, dočerta, CPU, MPU, MCU a GPU? v časopise Electrical Engineering Journal](https://www.eejournal.com/article/what-the-faq-are-cpus-mpus-mcus-and-gpus/).

✅ Pomocou týchto príručiek a cien uvedených po kliknutí na odkazy v [príručke k hardvéru](../../../hardware.md) sa rozhodnite, ktorú hardvérovú platformu chcete používať, prípadne či by ste radšej použili virtuálne zariadenie.

## Zadanie

[Porovnajte mikrokontroléry a jednodoskové počítače a uveďte ich rozdiely](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vyhlásenie o zodpovednosti**:
Tento dokument bol preložený pomocou AI prekladateľskej služby [Co-op Translator](https://github.com/Azure/co-op-translator). Hoci sa snažíme o presnosť, vezmite prosím na vedomie, že automatické preklady môžu obsahovať chyby alebo nepresnosti. Pôvodný dokument v jeho natívnom jazyku by mal byť považovaný za autoritatívny zdroj. Pre kritické informácie sa odporúča profesionálny ľudský preklad. Nie sme zodpovední za žiadne nedorozumenia alebo nesprávne interpretácie vyplývajúce z použitia tohto prekladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->