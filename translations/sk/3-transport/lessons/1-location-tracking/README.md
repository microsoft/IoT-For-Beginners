# Sledovanie polohy

![Prehľad tejto lekcie vo forme sketchnote](../../../../../translated_images/sk/lesson-11.9fddbac4b664c6d5.webp)

> Sketchnote vytvorila [Nitya Narasimhan](https://github.com/nitya). Kliknutím na obrázok zobrazíte jeho väčšiu verziu.

## Kvíz pred lekciou

[Kvíz pred lekciou](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/21)

## Úvod

Hlavný proces prepravy potravín od farmára k spotrebiteľovi zahŕňa nakladanie debien s úrodou na nákladné autá, lode, lietadlá alebo iné komerčné dopravné prostriedky a doručenie potravín na určené miesto – buď priamo zákazníkovi, alebo do centrálneho distribučného skladu na ďalšie spracovanie. Celý proces od farmy až po spotrebiteľa je súčasťou procesu, ktorý sa nazýva *dodávateľský reťazec*. Video nižšie od W. P. Carey School of Business na Arizonskej štátnej univerzite podrobnejšie vysvetľuje pojem dodávateľského reťazca a jeho riadenie.

[![Čo je riadenie dodávateľského reťazca? Video od W. P. Carey School of Business na Arizonskej štátnej univerzite](https://img.youtube.com/vi/Mi1QBxVjZAw/0.jpg)](https://www.youtube.com/watch?v=Mi1QBxVjZAw)

> 🎥 Kliknutím na obrázok vyššie si pozriete video

Pridanie zariadení IoT môže výrazne zlepšiť váš dodávateľský reťazec: umožní vám spravovať polohu položiek, lepšie plánovať prepravu a manipuláciu s tovarom a rýchlejšie reagovať na problémy.

Pri správe vozového parku, napríklad nákladných áut, je užitočné vedieť, kde sa každé vozidlo v danom čase nachádza. Vozidlá možno vybaviť GPS senzormi, ktoré odosielajú svoju polohu do systémov IoT. Vlastníci tak môžu presne určiť ich polohu, zobraziť prejdenú trasu a zistiť, kedy dorazia do cieľa. Väčšina vozidiel jazdí mimo dosahu Wi-Fi, preto na odosielanie takýchto údajov využívajú mobilné siete. Niekedy je GPS senzor zabudovaný v zložitejších zariadeniach IoT, napríklad v elektronických záznamových knihách. Tieto zariadenia sledujú, ako dlho je nákladné auto na ceste, aby sa zabezpečilo, že vodiči dodržiavajú miestne zákony o pracovnom čase.

V tejto lekcii sa naučíte sledovať polohu vozidla pomocou senzora (GPS) .

V tejto lekcii sa budeme venovať:

* [Prepojené vozidlá](#connected-vehicles)
* [Geopriestorové súradnice](#geospatial-coordinates)
* [Globálne polohovacie systémy (GPS)](#global-positioning-systems-gps)
* [Čítanie údajov zo senzora GPS](#read-gps-sensor-data)
* [Údaje GPS NMEA](#nmea-gps-data)
* [Dekódovanie údajov zo senzora GPS](#decode-gps-sensor-data)

## Prepojené vozidlá

IoT mení spôsob prepravy tovaru vytváraním flotíl *prepojených vozidiel*. Tieto vozidlá sú pripojené k centrálnym IT systémom, ktorým odosielajú informácie o svojej polohe a údaje z ďalších senzorov. Flotila prepojených vozidiel prináša množstvo výhod:

* Sledovanie polohy – môžete kedykoľvek presne určiť polohu vozidla, čo vám umožní:

  * Dostávať upozornenia, keď sa vozidlo chystá doraziť do cieľa, a pripraviť tak tím na vykládku
  * Nájsť ukradnuté vozidlá
  * Kombinovať údaje o polohe a trase s informáciami o dopravných problémoch a presmerovať vozidlá počas jazdy
  * Dodržiavať daňové predpisy. Niektoré krajiny účtujú vozidlám poplatky podľa počtu kilometrov najazdených po verejných cestách (napríklad [novozélandský poplatok RUC](https://www.nzta.govt.nz/vehicles/licensing-rego/road-user-charges/)), takže ak viete, kedy sa vozidlo pohybuje po verejných cestách a kedy po súkromných, ľahšie vypočítate dlžnú daň.
  * Vedieť, kam poslať servisný tím v prípade poruchy

* Telemetria vodiča – možnosť zabezpečiť, aby vodiči dodržiavali rýchlostné limity, prechádzali zákruty primeranou rýchlosťou, brzdili včas a účinne a jazdili bezpečne. Prepojené vozidlá môžu mať aj kamery, ktoré zaznamenávajú incidenty. Tieto údaje možno prepojiť s poistením, vďaka čomu môžu bezpeční vodiči získať nižšie poistné sadzby.

* Dodržiavanie pracovného času vodičov – zabezpečenie, aby vodiči jazdili iba počas zákonom povoleného času, ktorý sa určuje podľa času naštartovania a vypnutia motora.

Tieto výhody možno kombinovať – napríklad spojiť kontrolu pracovného času vodičov so sledovaním polohy a presmerovať vodičov, ak nemôžu doraziť do cieľa v rámci povoleného času jazdy. Možno ich kombinovať aj s ďalšími údajmi špecifickými pre vozidlo, napríklad s údajmi o teplote z chladiarenských nákladných áut. Vozidlá tak možno presmerovať, ak by sa na ich aktuálnej trase nedali udržať prevážané potraviny pri požadovanej teplote.

> 🎓 Logistika je proces prepravy tovaru z jedného miesta na druhé, napríklad z farmy do supermarketu cez jeden alebo viacero skladov. Farmár zabalí debny s paradajkami, ktoré sa naložia na nákladné auto a odvezú do centrálneho skladu. Tam sa naložia na druhé nákladné auto, ktoré môže prevážať zmes rôznych druhov úrody, a potom sa doručia do supermarketu.

Základnou súčasťou sledovania vozidiel je GPS – senzory, ktoré dokážu určiť svoju polohu kdekoľvek na Zemi. V tejto lekcii sa naučíte používať GPS senzor a najprv si vysvetlíme, ako určiť polohu na Zemi.

## Geopriestorové súradnice

Geopriestorové súradnice slúžia na určenie bodov na povrchu Zeme, podobne ako sa súradnice používajú na vykreslenie pixelu na obrazovke počítača alebo na umiestnenie stehov pri vyšívaní krížikovým stehom. Jeden bod určujú dve súradnice. Napríklad areál Microsoftu v Redmonde v štáte Washington v USA sa nachádza na súradniciach 47.6423109, -122.1390293.

### Zemepisná šírka a dĺžka

Zem je guľa – trojrozmerný kruh. Z tohto dôvodu sa body určujú jej rozdelením na 360 stupňov, rovnako ako pri geometrii kružníc. Zemepisná šírka udáva počet stupňov od severu na juh a zemepisná dĺžka počet stupňov od východu na západ.

> 💁 Nikto v skutočnosti nevie, prečo sa kruhy pôvodne rozdelili na 360 stupňov. Stránka Wikipédie o [stupňovom (uhle) vysvetľuje](https://wikipedia.org/wiki/Degree_(angle)) niektoré možné dôvody.

![Čiary zemepisnej šírky: od 90° na severnom póle cez 45° v polovici medzi severným pólom a rovníkom a 0° na rovníku až po -45° v polovici medzi rovníkom a južným pólom a -90° na južnom póle](../../../../../translated_images/sk/latitude-lines.11d8d91dfb2014a5.webp)

Zemepisná šírka sa meria pomocou čiar, ktoré obopínajú Zem a prebiehajú rovnobežne s rovníkom. Rozdeľujú severnú a južnú pologuľu na úseky po 90°. Rovník je na 0°, severný pól na 90°, teda 90° severne, a južný pól na -90°, teda 90° južne.

Zemepisná dĺžka sa meria ako počet stupňov na východ a na západ. Počiatočný poludník 0° sa nazýva *nultý poludník*, a v roku 1884 bol definovaný ako čiara vedúca od severného po južný pól cez [Kráľovské observatórium v Greenwichi v Anglicku](https://wikipedia.org/wiki/Royal_Observatory,_Greenwich).

![Čiary zemepisnej dĺžky vedú od -180° západne od nultého poludníka cez 0° na nultom poludníku až po 180° východne od nultého poludníka](../../../../../translated_images/sk/longitude-meridians.ab4ef1c91c064586.webp)

> 🎓 Poludník je pomyselná priama čiara, ktorá vedie od severného pólu k južnému a tvorí polkružnicu.

Zemepisnú dĺžku bodu určíte tak, že zmeriate počet stupňov pozdĺž rovníka od nultého poludníka po poludník prechádzajúci daným bodom. Zemepisná dĺžka siaha od -180°, teda 180° západne, cez 0° na nultom poludníku až po 180°, teda 180° východne. Hodnoty 180° a -180° označujú ten istý bod, protismerník alebo 180. poludník. Ide o poludník na opačnej strane Zeme než nultý poludník.

> 💁 Protismerník si netreba zamieňať s medzinárodnou dátumovou hranicou, ktorá sa nachádza približne na tom istom mieste, no nie je rovná a prispôsobuje sa geopolitickým hraniciam.

✅ Urobte si malý prieskum: skúste zistiť zemepisnú šírku a dĺžku svojej aktuálnej polohy.

### Stupne, minúty a sekundy verzus desatinné stupne

Tradične sa pri meraní zemepisnej šírky a dĺžky používala šesťdesiatková sústava, čiže sústava so základom 60. Používali ju starovekí Babylončania, ktorí ako prví merali a zaznamenávali čas a vzdialenosť. Šesťdesiatkovú sústavu pravdepodobne používate každý deň, ani si to neuvedomujete – hodiny delíte na 60 minút a minúty na 60 sekúnd.

Zemepisná dĺžka a šírka sa merajú v stupňoch, minútach a sekundách, pričom jedna minúta je 1/60 stupňa a 1 sekunda je 1/60 minúty.

Napríklad na rovníku:

* 1° zemepisnej šírky je **111,3 kilometra**
* 1 minúta zemepisnej šírky je 111,3/60 = **1,855 kilometra**
* 1 sekunda zemepisnej šírky je 1,855/60 = **0,031 kilometra**

Znakom pre minútu je jednoduchá čiarka a pre sekundu dvojitá čiarka. Napríklad 2 stupne, 17 minút a 43 sekúnd sa zapisujú ako 2°17'43". Časti sekundy sa vyjadrujú desatinným číslom; napríklad polovica sekundy je 0°0'0.5".

Počítače nepracujú v šesťdesiatkovej sústave, preto sa pri používaní údajov GPS vo väčšine počítačových systémov tieto súradnice uvádzajú v desatinných stupňoch. Napríklad 2°17'43" je 2,295277. Znak stupňa sa zvyčajne vynecháva.

Súradnice bodu sa vždy uvádzajú ako `latitude, longitude`, takže príklad areálu Microsoftu uvedený vyššie, 47.6423109,-122.117198, má:

* Zemepisnú šírku 47.6423109 (47.6423109 stupňa severne od rovníka)
* Zemepisnú dĺžku -122.1390293 (122.1390293 stupňa západne od nultého poludníka).

![Areál Microsoftu na súradniciach 47.6423109,-122.117198](../../../../../translated_images/sk/microsoft-gps-location-world.a321d481b010f6ad.webp)

## Globálne polohovacie systémy (GPS)

Systémy GPS využívajú na určenie vašej polohy viacero satelitov obiehajúcich okolo Zeme. Pravdepodobne ste GPS používali, aj keď ste o tom nevedeli – na zistenie polohy v mapovej aplikácii v telefóne, napríklad Apple Maps alebo Google Maps, na zobrazenie polohy vozidla v aplikácii na objednávanie jázd, napríklad Uber alebo Lyft, alebo pri používaní satelitnej navigácie (GPS navigácie) vo svojom aute.

> 🎓 Satelity v „satelitnej navigácii“ sú satelity GPS!

Systémy GPS fungujú tak, že niekoľko satelitov vysiela signál s aktuálnou polohou každého satelitu a presnou časovou značkou. Signály sa vysielajú rádiovými vlnami a zachytáva ich anténa v GPS senzore. GPS senzor tieto signály zachytí a pomocou aktuálneho času zmeria, ako dlho trvalo, kým signál dorazil zo satelitu k senzoru. Keďže rýchlosť rádiových vĺn je konštantná, GPS senzor môže pomocou odoslanej časovej značky vypočítať vzdialenosť senzora od satelitu. Spojením údajov a polôh vyslaných najmenej 3 satelitmi dokáže GPS senzor presne určiť svoju polohu na Zemi.

> 💁 GPS senzory potrebujú antény na zachytávanie rádiových vĺn. Antény zabudované v nákladných a osobných autách s palubným GPS sú umiestnené tak, aby dobre prijímali signál, zvyčajne na čelnom skle alebo streche. Ak používate samostatný systém GPS, napríklad smartfón alebo zariadenie IoT, musíte zabezpečiť, aby mala anténa zabudovaná v systéme GPS alebo telefóne nerušený výhľad na oblohu. Môžete ju napríklad umiestniť na čelné sklo.

![Ak poznáme vzdialenosť senzora od viacerých satelitov, môžeme vypočítať polohu](../../../../../translated_images/sk/gps-satellites.04acf1148fe25fbf.webp)

Satelity GPS obiehajú okolo Zeme a nenachádzajú sa na pevnom mieste nad senzorom, preto údaje o polohe zahŕňajú okrem zemepisnej šírky a dĺžky aj nadmorskú výšku.

GPS malo kedysi obmedzenú presnosť na približne 5 metrov, ktorú zaviedla americká armáda. Toto obmedzenie bolo zrušené v roku 2000 a umožnilo presnosť 30 centimetrov. Takúto presnosť však nie je vždy možné dosiahnuť pre rušenie signálu.

✅ Ak máte smartfón, spustite mapovú aplikáciu a zistite, aká presná je vaša poloha. Kým telefón zachytí signály z viacerých satelitov a určí presnejšiu polohu, môže to chvíľu trvať.

> 💁 Satelity obsahujú mimoriadne presné atómové hodiny, ale v porovnaní s atómovými hodinami na Zemi sa ich čas posunie o 38 mikrosekúnd (0,0000038 sekundy) za deň, pretože podľa Einsteinovej špeciálnej a všeobecnej teórie relativity sa čas pri vyššej rýchlosti spomaľuje – satelity sa pohybujú rýchlejšie než rotácia Zeme. Tento posun sa využil na potvrdenie predpovedí špeciálnej a všeobecnej teórie relativity a pri návrhu systémov GPS sa musí zohľadňovať. Na satelite GPS čas doslova plynie pomalšie.

Systémy GPS vyvinulo a nasadilo viacero krajín a politických zoskupení vrátane USA, Ruska, Japonska, Indie, EÚ a Číny. Moderné GPS senzory sa dokážu pripojiť k väčšine týchto systémov, aby rýchlejšie a presnejšie určili polohu.

> 🎓 Skupiny satelitov v jednotlivých systémoch sa nazývajú konštelácie.

## Čítanie údajov zo senzora GPS

Väčšina GPS senzorov odosiela údaje GPS cez UART.

> ⚠️ O rozhraní UART ste sa učili v [projekte 2, lekcii 2](../../../2-farm/lessons/2-detect-soil-moisture/README.md#universal-asynchronous-receiver-transmitter-uart). V prípade potreby si túto lekciu zopakujte.

Údaje GPS môžete získavať pomocou GPS senzora vo svojom zariadení IoT.

### Úloha – pripojenie GPS senzora a čítanie údajov GPS

Postupujte podľa príslušného návodu na čítanie údajov GPS pomocou svojho zariadenia IoT:

* [Arduino – Wio Terminal](wio-terminal-gps-sensor.md)
* [Jednodoskový počítač – Raspberry Pi](pi-gps-sensor.md)
* [Jednodoskový počítač – virtuálne zariadenie](virtual-device-gps-sensor.md)

## Údaje GPS vo formáte NMEA

Po spustení kódu ste vo výstupe mohli vidieť niečo, čo vyzeralo ako nezmysly. V skutočnosti ide o štandardné údaje GPS a všetky majú svoj význam.

Senzory GPS odosielajú údaje pomocou správ NMEA podľa štandardu NMEA 0183. NMEA je skratka pre [National Marine Electronics Association](https://www.nmea.org), obchodnú organizáciu so sídlom v USA, ktorá stanovuje štandardy komunikácie medzi námornými elektronickými zariadeniami.

> 💁 Tento štandard je proprietárny a predáva sa za najmenej US$2,000, ale dostatok informácií o ňom je verejne dostupných, takže väčšina štandardu bola spätne analyzovaná a možno ju použiť v otvorenom aj inom nekomerčnom kóde.

Tieto správy sú založené na texte. Každá správa pozostáva z *vety* ktorá sa začína `$` znakom, za ktorým nasledujú 2 znaky označujúce zdroj správy (napr. GP pre americký systém GPS, GN pre GLONASS, ruský systém GPS), a 3 znaky označujúce typ správy. Zvyšok správy tvoria polia oddelené čiarkami a ukončené znakom nového riadka.

Niektoré typy správ, ktoré možno prijímať:

| Typ | Opis |
| ---- | ----------- |
| GGA | Údaje o určení polohy GPS vrátane zemepisnej šírky, zemepisnej dĺžky a nadmorskej výšky senzora GPS spolu s počtom satelitov, ktoré sú v dosahu na výpočet tejto polohy. |
| ZDA | Aktuálny dátum a čas vrátane miestneho časového pásma |
| GSV | Podrobnosti o satelitoch v dosahu – teda o satelitoch, od ktorých dokáže senzor GPS zachytiť signál |

> 💁 Údaje GPS obsahujú časové značky, takže vaše zariadenie IoT môže v prípade potreby získať čas zo senzora GPS namiesto toho, aby sa spoliehalo na server NTP alebo interné hodiny reálneho času.

Správa GGA uvádza aktuálnu polohu vo formáte `(dd)dmm.mmmm` , spolu s jedným znakom označujúcim smer. V tomto `d` formáte sú stupne, `m` minúty, pričom sekundy sú vyjadrené ako desatinná časť minút. Napríklad 2°17'43" by sa zapísalo ako 217.716666667 – 2 stupne a 17.716666667 minúty.

Znak označujúci smer môže byť `N` alebo `S` pri zemepisnej šírke na označenie severu alebo juhu a `E` alebo `W` pri zemepisnej dĺžke na označenie východu alebo západu. Napríklad zemepisná šírka 2°17'43" by mala znak označujúci smer `N`, zatiaľ čo zemepisná šírka -2°17'43" by mala znak označujúci smer `S`.

Napríklad veta NMEA `$GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67`

* Časť so zemepisnou šírkou je `4738.538654,N`, čo sa po prevode rovná 47.6423109 v desatinných stupňoch. `4738.538654` je 47.6423109 a smer je `N` (sever), takže ide o kladnú zemepisnú šírku.

* Časť so zemepisnou dĺžkou je `12208.341758,W`, čo sa po prevode rovná -122.1390293 v desatinných stupňoch. `12208.341758` je 122.1390293° a smer je `W` (západ), takže ide o zápornú zemepisnú dĺžku.

## Dekódovanie údajov zo senzora GPS

Namiesto použitia nespracovaných údajov NMEA je lepšie dekódovať ich do užitočnejšieho formátu. Existuje viacero knižníc s otvoreným zdrojovým kódom, ktoré vám môžu pomôcť z nespracovaných správ NMEA získať užitočné údaje.

### Úloha – dekódovanie údajov zo senzora GPS

Prejdite si príslušný návod na dekódovanie údajov zo senzora GPS pomocou zariadenia IoT:

* [Arduino – Wio Terminal](wio-terminal-gps-decode.md)
* [Jednodoskový počítač – Raspberry Pi/Virtuálne zariadenie IoT](single-board-computer-gps-decode.md)

---

## 🚀 Výzva

Napíšte vlastný dekodér NMEA! Dokážete si napísať vlastný dekodér na získanie zemepisnej šírky a dĺžky zo správ NMEA namiesto používania knižníc tretích strán na dekódovanie viet NMEA?

## Kvíz po prednáške

[Kvíz po prednáške](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/22)

## Opakovanie a samostatné štúdium

* Prečítajte si viac o geopriestorových súradniciach na stránke [Geografický súradnicový systém na Wikipédii](https://wikipedia.org/wiki/Geographic_coordinate_system).
* Prečítajte si o nultých poludníkoch na iných nebeských telesách než na Zemi na stránke [Nultý poludník na Wikipédii](https://wikipedia.org/wiki/Prime_meridian#Prime_meridian_on_other_planetary_bodies)
* Preskúmajte rôzne systémy GPS, ktoré používajú vlády a politické únie na celom svete, napríklad EÚ, Japonsko, Rusko, India a USA.

## Zadanie

[Preskúmajte ďalšie údaje GPS](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vyhlásenie o zodpovednosti**:
Tento dokument bol preložený pomocou AI prekladateľskej služby [Co-op Translator](https://github.com/Azure/co-op-translator). Hoci sa snažíme o presnosť, vezmite prosím na vedomie, že automatické preklady môžu obsahovať chyby alebo nepresnosti. Pôvodný dokument v jeho natívnom jazyku by mal byť považovaný za autoritatívny zdroj. Pre kritické informácie sa odporúča profesionálny ľudský preklad. Nie sme zodpovední za žiadne nedorozumenia alebo nesprávne interpretácie vyplývajúce z použitia tohto prekladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->