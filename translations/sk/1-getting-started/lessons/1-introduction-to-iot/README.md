# Úvod do IoT

![Prehľad lekcie vo forme sketchnote](../../../../../translated_images/sk/lesson-1.2606670fa61ee904.webp)

> Sketchnote vytvoril [Nitya Narasimhan](https://github.com/nitya). Kliknutím na obrázok zobrazíte väčšiu verziu.

Táto lekcia bola súčasťou série [Hello IoT](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) od [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn). Lekcia bola rozdelená na 2 videá – hodinovú lekciu a hodinovú konzultačnú hodinu, ktorá sa podrobnejšie venovala častiam lekcie a odpovedala na otázky.

[![Lekcia 1: Úvod do IoT](https://img.youtube.com/vi/bVFfcYh6UBw/0.jpg)](https://youtu.be/bVFfcYh6UBw)

[![Lekcia 1: Úvod do IoT – konzultačná hodina](https://img.youtube.com/vi/YI772q5v3yI/0.jpg)](https://youtu.be/YI772q5v3yI)

> 🎥 Kliknutím na obrázky vyššie si pozriete videá

## Kvíz pred lekciou

[Kvíz pred lekciou](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/1)

## Úvod

Táto lekcia sa venuje niektorým úvodným témam z oblasti internetu vecí a pomôže vám začať s nastavením hardvéru.

V tejto lekcii sa budeme venovať týmto témam:

* [Čo je „internet vecí“?](#what-is-the-internet-of-things)
* [Zariadenia IoT](#iot-devices)
* [Nastavenie zariadenia](#set-up-your-device)
* [Aplikácie IoT](#applications-of-iot)
* [Príklady zariadení IoT, ktoré môžete mať vo svojom okolí](#examples-of-iot-devices-you-may-have-around-you)

## Čo je „internet vecí“?

Pojem „internet vecí“ vytvoril [Kevin Ashton](https://wikipedia.org/wiki/Kevin_Ashton) v roku 1999 na označenie pripojenia internetu k fyzickému svetu prostredníctvom senzorov. Odvtedy sa tento pojem používa na opis akéhokoľvek zariadenia, ktoré interaguje s fyzickým svetom okolo seba, či už zhromažďovaním údajov zo senzorov, alebo sprostredkovaním interakcií s reálnym svetom pomocou akčných členov (zariadení, ktoré vykonávajú nejakú činnosť, napríklad zapnú vypínač alebo rozsvietia LED diódu), ktoré sú zvyčajne pripojené k iným zariadeniam alebo k internetu.

> **Senzory** zhromažďujú informácie zo sveta, napríklad merajú rýchlosť, teplotu alebo polohu.
>
> **Akčné členy** premieňajú elektrické signály na interakcie s reálnym svetom, napríklad aktivujú vypínač, rozsvietia svetlá, vydávajú zvuky alebo odosielajú riadiace signály do iného hardvéru, napríklad na zapnutie elektrickej zásuvky.

IoT ako technologická oblasť zahŕňa viac než len zariadenia – patrí sem aj cloudová služba, ktorá dokáže spracúvať údaje zo senzorov alebo odosielať požiadavky akčným členom pripojeným k zariadeniam IoT. Zahŕňa aj zariadenia, ktoré nemajú alebo nepotrebujú pripojenie na internet a často sa označujú ako okrajové zariadenia. Dokážu samy spracúvať údaje zo senzorov a reagovať na ne, zvyčajne pomocou modelov AI natrénovaných v cloude.

IoT je rýchlo rastúca technologická oblasť. Odhaduje sa, že do konca roka 2020 bolo nasadených a pripojených na internet 30 miliárd zariadení IoT. Do budúcnosti sa odhaduje, že do roku 2025 budú zariadenia IoT zhromažďovať takmer 80 zettabajtov údajov, teda 80 biliónov gigabajtov. To je poriadne veľa údajov!

![Graf znázorňujúci počet aktívnych zariadení IoT v priebehu času, s rastúcim trendom z menej ako 5 miliárd v roku 2015 na viac ako 30 miliárd v roku 2025](../../../../../images/connected-iot-devices.svg)

✅ Urobte si malý prieskum: Aká časť údajov vytvorených zariadeniami IoT sa skutočne využíva a aká časť sa premrhá? Prečo sa toľko údajov ignoruje?

Tieto údaje sú kľúčom k úspechu IoT. Ak chcete byť úspešným vývojárom IoT, musíte rozumieť tomu, aké údaje potrebujete zhromažďovať, ako ich zhromažďovať, ako sa na ich základe rozhodovať a ako tieto rozhodnutia v prípade potreby využiť na interakciu s fyzickým svetom.

## Zariadenia IoT

Písmeno **T** v skratke IoT znamená **Things (veci)** – zariadenia, ktoré interagujú s fyzickým svetom okolo seba buď zhromažďovaním údajov zo senzorov, alebo sprostredkovaním interakcií s reálnym svetom pomocou akčných členov.

Zariadenia určené na výrobu alebo komerčné použitie, napríklad fitness náramky pre spotrebiteľov alebo priemyselné riadiace jednotky strojov, sa zvyčajne vyrábajú na mieru. Používajú dosky plošných spojov a niekedy aj procesory navrhnuté na mieru, ktoré spĺňajú požiadavky konkrétnej úlohy – či už musia byť dostatočne malé, aby sa zmestili na zápästie, alebo dostatočne odolné, aby fungovali v továrenskom prostredí s vysokou teplotou, záťažou či vibráciami.

Ak ste vývojár a učíte sa o IoT alebo vytvárate prototyp zariadenia, mali by ste začať s vývojovou súpravou. Ide o univerzálne zariadenia IoT určené pre vývojárov, ktoré často obsahujú funkcie, aké by ste vo výrobnom zariadení nemali, napríklad sadu externých pinov na pripájanie senzorov alebo akčných členov, hardvér na podporu ladenia či ďalšie zdroje, ktoré by pri veľkosériovej výrobe zbytočne zvyšovali náklady.

Tieto vývojové súpravy zvyčajne patria do jednej z dvoch kategórií – mikrokontroléry a jednodeskové počítače. Predstavíme si ich tu a podrobnejšie sa im budeme venovať v nasledujúcej lekcii.

> 💁 Aj váš telefón možno považovať za univerzálne zariadenie IoT, ktoré má zabudované senzory a akčné členy. Rôzne aplikácie ich využívajú rôznymi spôsobmi a spolupracujú s rôznymi cloudovými službami. Nájdete dokonca aj niektoré návody na IoT, ktoré používajú aplikáciu v telefóne ako zariadenie IoT.

### Mikrokontroléry

Mikrokontrolér (označovaný aj skratkou MCU, čo je skratka pre microcontroller unit) je malý počítač, ktorý pozostáva z:

🧠 jednej alebo viacerých centrálnych procesorových jednotiek (CPU) – „mozgu“ mikrokontroléra, ktorý spúšťa váš program

💾 pamäte (RAM a pamäte programu) – v nej sa ukladajú váš program, údaje a premenné

🔌 programovateľných vstupných/a výstupných (I/O) pripojení na komunikáciu s externými periférnymi zariadeniami (pripojenými zariadeniami,) ako sú senzory a akčné členy

Mikrokontroléry sú zvyčajne lacné výpočtové zariadenia a priemerná cena tých, ktoré sa používajú v hardvéri vyrábanom na mieru, klesla približne na$0,50 USD; niektoré zariadenia stoja len 0,03 USD. Cena vývojových súprav sa môže začínať už na$4 USD a zvyšuje sa podľa toho, koľko funkcií pridáte. Súprava$pre vývojárov s mikrokontrolérom od spoločnosti [Wio Terminal](https://www.seeedstudio.com/Wio-Terminal-p-4509.html), vývojová súprava s mikrokontrolérom od spoločnosti [Seeed studios](https://www.seeedstudio.com) , ktorá obsahuje senzory, akčné členy, Wi-Fi a obrazovku, stojí približne$30.

![Zariadenie Wio Terminal](../../../../../translated_images/sk/wio-terminal.b8299ee16587db9a.webp)

> 💁 Pri hľadaní informácií o mikrokontroléroch na internete si dajte pozor pri vyhľadávaní výrazu **MCU** , pretože sa vám zobrazí veľa výsledkov o filmovom univerze Marvel, nie o mikrokontroléroch.

Mikrokontroléry sú navrhnuté tak, aby sa dali naprogramovať na obmedzený počet veľmi konkrétnych úloh, nie ako univerzálne počítače, napríklad PC alebo Mac. Okrem veľmi špecifických prípadov k nim nemôžete pripojiť monitor, klávesnicu a myš a používať ich na všeobecné úlohy.

Vývojové súpravy s mikrokontrolérmi zvyčajne obsahujú ďalšie zabudované senzory a akčné členy. Väčšina dosiek má jednu alebo viac LED diód, ktoré možno naprogramovať, ako aj ďalšie zariadenia, napríklad štandardné konektory na pridávanie ďalších senzorov alebo akčných členov z rôznych ekosystémov výrobcov, prípadne zabudované senzory (zvyčajne tie najobľúbenejšie, napríklad teplotné senzory). Niektoré mikrokontroléry majú zabudované bezdrôtové pripojenie, napríklad Bluetooth alebo Wi-Fi, prípadne majú na doske ďalšie mikrokontroléry, ktoré toto pripojenie zabezpečujú.

> 💁 Mikrokontroléry sa zvyčajne programujú v jazyku C/C++.

### Jednodeskové počítače

Jednodeskový počítač je malé výpočtové zariadenie, ktoré má všetky súčasti kompletného počítača umiestnené na jednej malej doske. Jeho parametre sa približujú stolnému alebo prenosnému počítaču PC či Mac a používa plnohodnotný operačný systém, no je menší, spotrebuje menej energie a je podstatne lacnejší.

![Raspberry Pi 4](../../../../../translated_images/sk/raspberry-pi-4.fd4590d308c3d456.webp)

Raspberry Pi patrí medzi najobľúbenejšie jednodeskové počítače.

Podobne ako mikrokontroléry majú jednodeskové počítače CPU, pamäť a vstupné/a výstupné piny, no majú aj ďalšie funkcie, napríklad grafický čip na pripojenie monitorov, zvukové výstupy a porty USB na pripojenie klávesníc, myší a ďalších štandardných zariadení USB, ako sú webkamery alebo externé úložiská. Programy sa spolu s operačným systémom ukladajú na SD karty alebo pevné disky, nie na pamäťový čip zabudovaný na doske.

> 🎓 Jednodeskový počítač si môžete predstaviť ako menšiu a lacnejšiu verziu počítača PC alebo Mac, na ktorom práve čítate tento text, doplnenú o GPIO (všeobecné vstupné/a výstupné) piny na interakciu so senzormi a akčnými členmi.

Jednodeskové počítače sú plnohodnotné počítače, takže sa dajú programovať v akomkoľvek jazyku. Zariadenia IoT sa zvyčajne programujú v jazyku Python.

### Výber hardvéru na zvyšok lekcií

Všetky nasledujúce lekcie obsahujú zadania, v ktorých sa zariadenie IoT používa na interakciu s fyzickým svetom a komunikáciu s cloudom. Každá lekcia podporuje 3 možnosti zariadenia – Arduino (s použitím zariadenia Seeed Studios Wio Terminal), alebo jednodeskový počítač, a to buď fyzické zariadenie (Raspberry Pi 4) alebo virtuálny jednodeskový počítač spustený na vašom PC či Macu.

O hardvéri potrebnom na splnenie všetkých zadaní si môžete prečítať v [sprievodcovi hardvérom](../../../hardware.md).

> 💁 Na splnenie zadaní nemusíte kupovať žiadny hardvér IoT – všetko môžete robiť pomocou virtuálneho jednodeskového počítača.

Výber hardvéru je na vás – závisí od toho, čo máte k dispozícii doma alebo v škole a aký programovací jazyk poznáte alebo sa plánujete naučiť. Obe hardvérové možnosti používajú rovnaký ekosystém senzorov, takže ak začnete s jednou, môžete prejsť na druhú bez toho, aby ste museli vymeniť väčšinu súpravy. Virtuálny jednodeskový počítač vám umožní učiť sa podobne ako na zariadení Raspberry Pi a väčšinu kódu budete môcť preniesť na Pi, ak si neskôr zaobstaráte zariadenie a senzory.

### Vývojová súprava Arduino

Ak sa chcete naučiť vyvíjať pre mikrokontroléry, môžete zadania plniť pomocou zariadenia Arduino. Budete potrebovať základné znalosti programovania v jazyku C/a C++, pretože v lekciách sa budeme venovať iba kódu súvisiacemu s frameworkom Arduino, používanými senzormi a akčnými členmi a knižnicami, ktoré komunikujú s cloudom.

V zadaniach sa bude používať [Visual Studio Code](https://code.visualstudio.com/?WT.mc_id=academic-17441-jabenn) s rozšírením [PlatformIO na vývoj pre mikrokontroléry](https://platformio.org). Ak už máte skúsenosti s nástrojom Arduino IDE, môžete používať aj ten, ale pokyny k nemu nebudú k dispozícii.

### Vývojová súprava s jednodeskovým počítačom

Ak sa chcete naučiť vyvíjať aplikácie IoT pomocou jednodeskových počítačov, môžete zadania plniť na zariadení Raspberry Pi alebo na virtuálnom zariadení spustenom na vašom PC či Macu.

Budete potrebovať základné znalosti programovania v jazyku Python, pretože v lekciách sa budeme venovať iba kódu súvisiacemu s používanými senzormi a akčnými členmi a knižnicami, ktoré komunikujú s cloudom.

> 💁 Ak sa chcete naučiť programovať v jazyku Python, pozrite si nasledujúce dve série videí:
>
> * [Python pre začiatočníkov](https://channel9.msdn.com/Series/Intro-to-Python-Development?WT.mc_id=academic-17441-jabenn)
> * [Ďalšie videá o Pythone pre začiatočníkov](https://channel9.msdn.com/Series/More-Python-for-Beginners?WT.mc_id=academic-7372-jabenn)

V zadaniach sa bude používať [Visual Studio Code](https://code.visualstudio.com/?WT.mc_id=academic-17441-jabenn).

Ak používate Raspberry Pi, môžete ho spustiť v plnej desktopovej verzii systému Raspberry Pi OS a programovať priamo na Pi pomocou [verzie VS Code pre Raspberry Pi OS](https://code.visualstudio.com/docs/setup/raspberry-pi?WT.mc_id=academic-17441-jabenn), prípadne môžete Pi spustiť ako zariadenie bez monitora a programovať z počítača PC alebo Macu pomocou VS Code s rozšírením [Remote SSH](https://code.visualstudio.com/docs/remote/ssh?WT.mc_id=academic-17441-jabenn) , ktoré vám umožní pripojiť sa k Pi a upravovať, ladiť a spúšťať kód, akoby ste programovali priamo na ňom.

Ak si vyberiete virtuálne zariadenie, budete programovať priamo na svojom počítači. Namiesto prístupu k senzorom a akčným členom použijete nástroj, ktorý simuluje tento hardvér, poskytuje hodnoty senzorov, ktoré môžete nastaviť, a zobrazuje výsledky činnosti akčných členov na obrazovke.

## Nastavenie zariadenia

Skôr než začnete programovať svoje zariadenie IoT, budete ho musieť trochu nastaviť. Postupujte podľa príslušných pokynov uvedených nižšie podľa toho, ktoré zariadenie budete používať.

> 💁 Ak ešte nemáte zariadenie, pozrite si [sprievodcu hardvérom](../../../hardware.md) a zistite, ktoré zariadenie chcete používať a aký ďalší hardvér si potrebujete kúpiť. Hardvér kupovať nemusíte, pretože všetky projekty možno spustiť na virtuálnom hardvéri.

Tieto pokyny obsahujú odkazy na webové stránky tretích strán od tvorcov hardvéru alebo nástrojov, ktoré budete používať. Vďaka tomu budete mať vždy k dispozícii najaktuálnejšie pokyny pre rôzne nástroje a hardvér.

Postupujte podľa príslušného sprievodcu, nastavte zariadenie a dokončite projekt „Hello World“. Bude to prvý krok pri vytváraní nočného svetla IoT v rámci 4 lekcií tejto úvodnej časti.

* [Arduino – Wio Terminal](wio-terminal.md)
* [Jednodeskový počítač – Raspberry Pi](pi.md)
* [Jednodeskový počítač – virtuálne zariadenie](virtual-device.md)

✅ Na prácu s Arduinom aj jednodeskovými počítačmi budete používať VS Code. Ak ste ho ešte nepoužívali, viac sa o ňom dočítate na [stránke VS Code](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn)

## Aplikácie IoT

IoT zahŕňa množstvo rôznych prípadov použitia, ktoré možno rozdeliť do niekoľkých širokých skupín:

* IoT pre spotrebiteľov
* Komerčné IoT
* Priemyselné IoT
* Infraštruktúrne IoT

✅ Urobte si malý prieskum: Pre každú z nižšie opísaných oblastí nájdite jeden konkrétny príklad, ktorý sa v texte neuvádza.

### Spotrebiteľský IoT

Spotrebiteľský IoT označuje zariadenia internetu vecí, ktoré si spotrebitelia kupujú a používajú doma. Niektoré z týchto zariadení sú nesmierne užitočné, napríklad inteligentné reproduktory, inteligentné vykurovacie systémy a robotické vysávače. Užitočnosť iných je otázna, napríklad vodovodné batérie ovládané hlasom, ktoré potom nemožno vypnúť, pretože hlasové ovládanie cez zvuk tečúcej vody nepočuje.

Zariadenia spotrebiteľského IoT umožňujú ľuďom dosiahnuť viac v ich okolí, a to najmä jednej miliarde ľudí so zdravotným postihnutím. Robotické vysávače dokážu zabezpečiť čisté podlahy ľuďom s obmedzenou pohyblivosťou, ktorí sami vysávať nedokážu. Rúry ovládané hlasom umožňujú ľuďom so zhoršeným zrakom alebo obmedzenou motorikou zohrievať rúru iba hlasom. Zdravotné monitory umožňujú pacientom samostatne sledovať chronické ochorenia a získavať pravidelnejšie a podrobnejšie informácie o svojom zdravotnom stave. Tieto zariadenia sa stávajú natoľko všadeprítomnými, že ich v každodennom živote používajú aj malé deti. Napríklad počas virtuálneho vyučovania v čase pandémie COVID si žiaci nastavovali časovače na zariadeniach inteligentnej domácnosti, aby sledovali čas venovaný školským úlohám, alebo budíky, ktoré im pripomínali blížiace sa online hodiny.

✅ Aké zariadenia spotrebiteľského IoT máte pri sebe alebo doma?

### Komerčný IoT

Komerčný IoT zahŕňa využívanie IoT na pracovisku. V kancelárii môžu snímače obsadenosti a pohybové detektory regulovať osvetlenie a vykurovanie tak, aby sa svetlá a kúrenie používali len v prípade potreby, čím sa znižujú náklady aj emisie uhlíka. V továrni môžu zariadenia IoT sledovať bezpečnostné riziká, napríklad či pracovníci nenosia ochranné prilby alebo či hluk nedosiahol nebezpečnú úroveň. V maloobchode môžu zariadenia IoT merať teplotu chladiacich priestorov a upozorniť majiteľa obchodu, ak je teplota v chladničke alebo mrazničke mimo požadovaného rozsahu. Môžu tiež sledovať tovar na regáloch a nasmerovať zamestnancov, aby doplnili vypredané výrobky. Dopravný priemysel sa čoraz viac spolieha na IoT pri sledovaní polohy vozidiel, počtu kilometrov najazdených po cestách na účely spoplatnenia ich používania, dodržiavania pracovného času a prestávok vodičov alebo pri upozorňovaní zamestnancov, že sa vozidlo blíži k depu a treba pripraviť jeho nakládku či vykládku.

✅ Aké zariadenia komerčného IoT máte v škole alebo na pracovisku?

### Priemyselný IoT (IIoT)

Priemyselný IoT alebo IIoT je využívanie zariadení IoT na riadenie a správu strojov vo veľkom rozsahu. Zahŕňa široké spektrum využití, od tovární až po digitálne poľnohospodárstvo.

Továrne využívajú zariadenia IoT mnohými rôznymi spôsobmi. Stroje možno monitorovať pomocou viacerých snímačov, ktoré sledujú napríklad teplotu, vibrácie a rýchlosť otáčania. Tieto údaje možno priebežne sledovať a stroj zastaviť, ak prekročí určité limity — napríklad keď sa príliš zahreje. Údaje možno tiež zhromažďovať a analyzovať v priebehu času na účely prediktívnej údržby. Modely umelej inteligencie skúmajú údaje predchádzajúce poruche a na ich základe predpovedajú ďalšie poruchy ešte predtým, než nastanú.

aby uživili rastúcu populáciu planéty, najmä dve miliardy ľudí v 500 miliónoch domácností, ktoré sú závislé od [samozásobiteľského poľnohospodárstva](https://wikipedia.org/wiki/Subsistence_agriculture). Digitálne poľnohospodárstvo môže využívať niekoľko lacných snímačov, ale aj rozsiahle komerčné systémy. Farmár môže začať monitorovaním teploty a využívaním [sumy efektívnych teplôt](https://wikipedia.org/wiki/Growing_degree-day) na predpovedanie toho, kedy bude úroda pripravená na zber. Môže prepojiť snímače pôdnej vlhkosti s automatizovaným zavlažovacím systémom, aby rastlinám dodával toľko vody, koľko potrebujú, a nie viac, čím zabráni vyschnutiu plodín bez plytvania vodou. Farmári zachádzajú ešte ďalej a pomocou dronov, satelitných údajov a umelej inteligencie sledujú rast plodín, choroby a kvalitu pôdy na rozsiahlych poľnohospodárskych plochách.

✅ Aké ďalšie zariadenia IoT by mohli pomôcť farmárom?

### IoT v infraštruktúre

IoT v infraštruktúre slúži na monitorovanie a riadenie miestnej aj globálnej infraštruktúry, ktorú ľudia každodenne využívajú.

[Inteligentné mestá](https://wikipedia.org/wiki/Smart_city) sú mestské oblasti, ktoré pomocou zariadení IoT zhromažďujú údaje o meste a využívajú ich na zlepšenie jeho fungovania. Spravidla ich riadia miestne samosprávy v spolupráci s akademickou obcou a miestnymi podnikmi. Sledujú a spravujú rôzne oblasti, od dopravy až po parkovanie a znečistenie. Napríklad v Kodani v Dánsku je znečistenie ovzdušia pre miestnych obyvateľov dôležitou témou, preto sa meria a údaje sa využívajú na poskytovanie informácií o najčistejších trasách na bicyklovanie a beh.

[Inteligentné elektrické siete](https://wikipedia.org/wiki/Smart_grid) umožňujú lepšie analyzovať dopyt po elektrine zhromažďovaním údajov o spotrebe jednotlivých domácností. Tieto údaje môžu usmerňovať rozhodnutia na úrovni štátu vrátane toho, kde postaviť nové elektrárne, aj na osobnej úrovni — používateľom ukazujú, koľko elektriny spotrebúvajú, kedy ju spotrebúvajú, a dokonca navrhujú, ako znížiť náklady, napríklad nabíjaním elektromobilov v noci.

✅ Keby ste mohli pridať zariadenia IoT na meranie čohokoľvek v mieste, kde žijete, čo by to bolo?

## Príklady zariadení IoT vo vašom okolí

Boli by ste prekvapení, koľko zariadení IoT máte okolo seba. Píšem to doma a k internetu mám pripojené tieto zariadenia s inteligentnými funkciami, ako je ovládanie cez aplikáciu alebo hlasom, prípadne možnosť posielať mi údaje do telefónu:

* Niekoľko inteligentných reproduktorov
* Chladnička, umývačka riadu, rúra a mikrovlnná rúra
* Monitor spotreby elektriny pre solárne panely
* Inteligentné zásuvky
* Videovrátnik a bezpečnostné kamery
* Inteligentný termostat s viacerými inteligentnými izbovými snímačmi
* Otvárač garážovej brány
* Domáce zábavné systémy a televízory ovládané hlasom
* Svetlá
* Fitness a zdravotné monitory

Všetky tieto typy zariadení majú snímače a/alebo akčné členy a komunikujú s internetom. V telefóne vidím, či je garážová brána otvorená, a môžem požiadať inteligentný reproduktor, aby ju zatvoril. Môžem tiež nastaviť časovač, aby sa brána zatvorila automaticky, ak zostane v noci otvorená. Keď niekto zazvoní, môžem na telefóne vidieť, kto to je, nech som kdekoľvek na svete, a rozprávať sa s ním cez reproduktor a mikrofón zabudované vo zvončeku. Môžem sledovať hladinu glukózy v krvi, srdcovú frekvenciu a spánkový režim a hľadať v údajoch vzorce, ktoré mi pomôžu zlepšiť zdravie. Svetlá môžem ovládať cez cloud — a keď mi vypadne internet, sedieť potme.

---

## 🚀 Výzva

Vymenujte čo najviac zariadení IoT, ktoré máte doma, v škole alebo na pracovisku — možno ich je viac, než si myslíte!

## Kvíz po lekcii

[Kvíz po lekcii](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/2)

## Opakovanie a samoštúdium

Zistite viac o prínosoch a zlyhaniach projektov spotrebiteľského IoT. Vyhľadajte na spravodajských weboch články o prípadoch, keď sa niečo pokazilo, napríklad o problémoch so súkromím, hardvérových problémoch alebo problémoch spôsobených chýbajúcim pripojením.

Niekoľko príkladov:

* Pozrite si účet na Twitteri **[Internet of Sh*t](https://twitter.com/internetofshit)** *(upozornenie na vulgarizmy)* — nájdete tam dobré príklady zlyhaní spotrebiteľského IoT.
* [c|net — Moje hodinky Apple Watch mi zachránili život: o svoje príbehy sa delí 5 ľudí](https://www.cnet.com/news/apple-watch-lifesaving-health-features-read-5-peoples-stories/)
* [c|net — Technik spoločnosti ADT sa priznal k dlhoročnému špehovaniu prenosov z kamier zákazníkov](https://www.cnet.com/news/adt-home-security-technician-pleads-guilty-to-spying-on-customer-camera-feeds-for-years/) *(upozornenie na citlivý obsah — voyeurizmus bez súhlasu)*

## Zadanie

[Preskúmajte projekt IoT](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vyhlásenie o zodpovednosti**:
Tento dokument bol preložený pomocou AI prekladateľskej služby [Co-op Translator](https://github.com/Azure/co-op-translator). Hoci sa snažíme o presnosť, vezmite prosím na vedomie, že automatické preklady môžu obsahovať chyby alebo nepresnosti. Pôvodný dokument v jeho natívnom jazyku by mal byť považovaný za autoritatívny zdroj. Pre kritické informácie sa odporúča profesionálny ľudský preklad. Nie sme zodpovední za žiadne nedorozumenia alebo nesprávne interpretácie vyplývajúce z použitia tohto prekladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->