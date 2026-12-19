# Podrobnější pohled na IoT

![Přehled této lekce ve formě sketchnotu](../../../../../translated_images/cs/lesson-2.324b0580d620c25e.webp)

> Sketchnot vytvořila [Nitya Narasimhan](https://github.com/nitya). Kliknutím na obrázek zobrazíte větší verzi.

Tato lekce byla součástí série [Hello IoT](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) z [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn). Lekce se skládala ze dvou videí – hodinové lekce a hodinové konzultační hodiny, která se podrobněji věnovala některým částem lekce a odpovídala na otázky.

[![Lekce 2: Podrobnější pohled na IoT](https://img.youtube.com/vi/t0SySWw3z9M/0.jpg)](https://youtu.be/t0SySWw3z9M)

[![Lekce 2: Podrobnější pohled na IoT – konzultační hodiny](https://img.youtube.com/vi/tTZYf9EST1E/0.jpg)](https://youtu.be/tTZYf9EST1E)

> 🎥 Kliknutím na obrázky výše si videa přehrajete

## Kvíz před lekcí

[Kvíz před lekcí](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/3)

## Úvod

V této lekci se podrobněji podíváme na některé pojmy z minulé lekce.

V této lekci probereme:

* [Součásti aplikace IoT](#components-of-an-iot-application)
* [Podrobnější pohled na mikrokontroléry](#deeper-dive-into-microcontrollers)
* [Podrobnější pohled na jednodeskové počítače](#deeper-dive-into-single-board-computers)

## Součásti aplikace IoT

Dvěma součástmi aplikace IoT jsou *internet* a *věc*. Podívejme se na tyto dvě součásti trochu podrobněji.

### Věc

![Raspberry Pi 4](../../../../../translated_images/cs/raspberry-pi-4.fd4590d308c3d456.webp)

Pojem **Thing** v IoT označuje zařízení, které může interagovat s fyzickým světem. Tato zařízení jsou obvykle malé a levné počítače, které pracují na nízkých frekvencích a spotřebovávají málo energie – například jednoduché mikrokontroléry s kilobajty paměti RAM (na rozdíl od gigabajtů v počítači) které pracují jen na několika stovkách megahertzů (na rozdíl od gigahertzů v počítači), ale někdy spotřebovávají tak málo energie, že mohou fungovat na baterie celé týdny, měsíce, nebo dokonce roky.

Tato zařízení interagují s fyzickým světem buď pomocí senzorů, které shromažďují údaje ze svého okolí, nebo ovládáním výstupů či akčních členů, které provádějí fyzické změny. Typickým příkladem je chytrý termostat – zařízení s teplotním senzorem, prostředkem k nastavení požadované teploty, například otočným ovladačem nebo dotykovou obrazovkou, a připojením k topnému či chladicímu systému, který lze zapnout, když naměřená teplota překročí požadované rozmezí. Teplotní senzor zjistí, že je v místnosti příliš chladno, a akční člen zapne topení.

![Schéma znázorňující teplotu a otočný ovladač jako vstupy do zařízení IoT a ovládání topení jako výstup](../../../../../translated_images/cs/basic-thermostat.a923217fd1f37e5a.webp)

Jako zařízení IoT může sloužit celá řada různých věcí, od specializovaného hardwaru, který snímá jedinou veličinu, až po univerzální zařízení, včetně vašeho chytrého telefonu! Chytrý telefon může pomocí senzorů zjišťovat, co se děje kolem něj, a pomocí akčních členů s okolním světem interagovat – například může pomocí senzoru GPS zjistit vaši polohu a pomocí reproduktoru vám dávat pokyny k navigaci do cíle.

✅ Zamyslete se nad dalšími systémy ve svém okolí, které načítají data ze senzoru a používají je k rozhodování. Příkladem může být termostat v troubě. Napadají vás další?

### Internet

Strana **Internet** aplikace IoT se skládá z aplikací, ke kterým se zařízení IoT může připojit, aby odesílalo a přijímalo data, a také z dalších aplikací, které mohou data ze zařízení IoT zpracovávat a pomáhat rozhodovat o tom, jaké požadavky odeslat akčním členům zařízení IoT.

Typickým uspořádáním je nějaká cloudová služba, ke které se zařízení IoT připojuje. Tato cloudová služba zajišťuje například zabezpečení, přijímá zprávy ze zařízení IoT a odesílá mu zprávy zpět. Poté se připojí k dalším aplikacím, které mohou zpracovávat či ukládat data ze senzorů nebo tato data kombinovat s údaji z jiných systémů a na jejich základě rozhodovat.

Zařízení se také ne vždy připojují k internetu přímo, přes Wi-Fi nebo kabelové připojení. Některá zařízení ke vzájemné komunikaci využívají mesh síť a technologie, jako je Bluetooth, a připojují se prostřednictvím rozbočovače, který má připojení k internetu.

V případě chytrého termostatu by se termostat připojoval přes domácí Wi-Fi ke cloudové službě. Odesílal by jí údaje o teplotě, které by se následně ukládaly do nějaké databáze. Majitel domu by tak mohl v aplikaci v telefonu kontrolovat aktuální i minulé teploty. Jiná cloudová služba by znala požadovanou teplotu a prostřednictvím cloudové služby by posílala zprávy zařízení IoT, aby mu sdělila, kdy má zapnout nebo vypnout topení.

![Schéma znázorňující teplotu a otočný ovladač jako vstupy do zařízení IoT, obousměrnou komunikaci zařízení IoT s cloudem, obousměrnou komunikaci cloudu s telefonem a ovládání topení jako výstup ze zařízení IoT](../../../../../translated_images/cs/mobile-controlled-thermostat.4a994010473d8d6a.webp)

Ještě chytřejší verze by mohla využívat AI v cloudu a data z dalších senzorů připojených k jiným zařízením IoT, například ze senzorů přítomnosti, které zjišťují, které místnosti se používají. Mohla by také využívat údaje o počasí nebo dokonce váš kalendář a chytře rozhodovat o nastavení teploty. Například by mohla vypnout topení, pokud z kalendáře zjistí, že jste na dovolené, nebo vypínat topení v jednotlivých místnostech podle toho, které místnosti používáte. Díky získaným údajům by se její rozhodování postupně zpřesňovalo.

![Schéma znázorňující několik teplotních senzorů a otočný ovladač jako vstupy do zařízení IoT, obousměrnou komunikaci zařízení IoT s cloudem, obousměrnou komunikaci cloudu s telefonem, kalendářem a službou pro předpověď počasí a ovládání topení jako výstup ze zařízení IoT](../../../../../translated_images/cs/smarter-thermostat.a75855f15d2d9e63.webp)

✅ Jaká další data by mohla pomoci, aby byl termostat připojený k internetu chytřejší?

### IoT na okraji sítě

Ačkoli I v IoT znamená internet, tato zařízení se k internetu připojovat nemusí. V některých případech se mohou připojit k zařízením na „okraji sítě“ – bránám, které fungují ve vaší místní síti. Data tak můžete zpracovávat, aniž byste je museli posílat přes internet. To může být rychlejší, pokud máte velké množství dat nebo pomalé internetové připojení. Umožňuje to také pracovat offline tam, kde není připojení k internetu možné, například na lodi nebo v oblasti zasažené katastrofou při poskytování humanitární pomoci, a pomáhá to zachovat soukromí dat. Některá zařízení obsahují kód pro zpracování dat vytvořený pomocí cloudových nástrojů a spouštějí ho místně, aby mohla data shromažďovat a zpracovávat, aniž by k rozhodování potřebovala internetové připojení.

Příkladem je zařízení pro chytrou domácnost, například Apple HomePod, Amazon Alexa nebo Google Home. Poslouchá váš hlas pomocí modelů AI natrénovaných v cloudu, které však běží přímo v zařízení. Tato zařízení se „probudí“, když zazní určité slovo nebo fráze, a teprve potom odešlou váš hlas přes internet ke zpracování. Zařízení přestane zvuk odesílat ve vhodnou chvíli, například když zaznamená pauzu v řeči. Všechno, co řeknete před probuzením zařízení aktivačním slovem, i vše, co řeknete poté, co zařízení přestane poslouchat, se poskytovateli zařízení přes internet neodešle, a zůstane tak soukromé.

✅ Zamyslete se nad dalšími situacemi, ve kterých je důležité soukromí, a proto by bylo lepší zpracovávat data na okraji sítě než v cloudu. Nápověda – uvažujte o zařízeních IoT s kamerami nebo jinými zobrazovacími zařízeními.

### Zabezpečení IoT

Při každém připojení k internetu je důležité myslet na zabezpečení. Existuje starý vtip, že S v IoT znamená Security (zabezpečení) – v IoT žádné S není, což má naznačovat, že není bezpečné.

Zařízení IoT se připojují ke cloudové službě, a jsou proto zabezpečená jen tak dobře jako tato služba. Pokud vaše cloudová služba dovolí připojit se libovolnému zařízení, lze odesílat škodlivá data nebo provádět útoky viry. To může mít velmi závažné důsledky, protože zařízení IoT interagují s jinými zařízeními a ovládají je. Například [červ Stuxnet](https://wikipedia.org/wiki/Stuxnet) manipuloval ventily v centrifugách, aby je poškodil. Hackeři také zneužili [nedostatečné zabezpečení k získání přístupu k dětským chůvičkám](https://www.npr.org/sections/thetwo-way/2018/06/05/617196788/s-c-mom-says-baby-monitor-was-hacked-experts-say-many-devices-are-vulnerable) a dalším domácím sledovacím zařízením.

> 💁 Někdy zařízení IoT a zařízení na okraji sítě fungují v síti zcela oddělené od internetu, aby data zůstala soukromá a zabezpečená. Tomu se říká [fyzické oddělení od sítě](https://wikipedia.org/wiki/Air_gap_(networking)).

## Podrobnější pohled na mikrokontroléry

V minulé lekci jsme představili mikrokontroléry. Nyní se na ně podíváme podrobněji.

### CPU

CPU je „mozkem“ mikrokontroléru. Je to procesor, který spouští váš kód a může odesílat data do připojených zařízení i je od nich přijímat. CPU může mít jedno nebo více jader – tedy jeden nebo více procesorů, které mohou spolupracovat při spouštění vašeho kódu.

CPU se řídí hodinovým signálem, který kmitá milionkrát nebo miliardkrát za sekundu. Každý tik neboli cyklus synchronizuje operace, které CPU může provádět. Při každém tiku může CPU vykonat instrukci programu, například načíst data z externího zařízení nebo provést matematický výpočet. Díky tomuto pravidelnému cyklu se všechny operace dokončí dříve, než se zpracuje další instrukce.

Čím rychlejší je hodinový signál, tím více instrukcí lze zpracovat za sekundu, a CPU je tedy rychlejší. Rychlost CPU se měří v [hertzech (Hz)](https://wikipedia.org/wiki/Hertz), což je jednotka, ve které 1 Hz znamená jeden cyklus neboli tik hodinového signálu za sekundu.

> 🎓 Rychlost CPU se často udává v MHz nebo GHz. 1 MHz je 1 milion Hz, 1 GHz je 1 miliarda Hz.

> 💁 CPU vykonávají programy pomocí cyklu [načtení–dekódování–provedení](https://wikipedia.org/wiki/Instruction_cycle). Při každém tiku hodin načte CPU z paměti další instrukci, dekóduje ji a potom ji provede, například pomocí aritmeticko-logické jednotky (ALU) sečte 2 čísla. Provedení některých instrukcí trvá několik tiků, takže další cyklus začne až při následujícím tiku po dokončení instrukce.

![Cyklus načtení, dekódování a provedení znázorňující načtení instrukce z programu uloženého v paměti RAM, její dekódování a provedení v CPU](../../../../../translated_images/cs/fetch-decode-execute.2fd6f150f6280392.webp)

Mikrokontroléry mají mnohem nižší taktovací frekvenci než stolní nebo přenosné počítače, a dokonce i než většina chytrých telefonů. Například CPU zařízení Wio Terminal pracuje na frekvenci 120 MHz, tedy 120 000 000 cyklů za sekundu.

✅ Průměrný počítač PC nebo Mac má vícejádrový CPU, jehož jádra pracují na frekvenci několika gigahertzů, takže hodinový signál kmitá miliardkrát za sekundu. Zjistěte taktovací frekvenci svého počítače a porovnejte, kolikrát je vyšší než u zařízení Wio Terminal.

Každý hodinový cyklus spotřebovává energii a vytváří teplo. Čím rychleji cykly probíhají, tím více energie se spotřebuje a tepla vzniká. Počítače PC mají chladiče a ventilátory, které odvádějí teplo; bez nich by se během několika sekund přehřály a vypnuly. Mikrokontroléry často nemají ani jedno, protože pracují mnohem chladněji, a tedy mnohem pomaleji. Počítače PC jsou napájené ze sítě nebo z velkých baterií, které vydrží několik hodin, zatímco mikrokontroléry mohou na malé baterie fungovat celé dny, měsíce, nebo dokonce roky. Mikrokontroléry mohou mít také jádra s různou rychlostí a při nízkém vytížení CPU přecházet na pomalejší, úsporná jádra, aby snížily spotřebu energie.

> 💁 Některé počítače PC a Mac přecházejí na stejnou kombinaci rychlých, výkonných jader a pomalejších, úsporných jader, mezi kterými přepínají, aby šetřily baterii. Například čip M1 v nejnovějších noteboocích Apple může podle právě prováděné úlohy přepínat mezi 4 výkonnými a 4 úspornými jádry a optimalizovat tak výdrž baterie nebo rychlost.

✅ Proveďte krátký průzkum: přečtěte si o CPU v článku na Wikipedii [CPU](https://wikipedia.org/wiki/Central_processing_unit)

#### Úkol

Prozkoumejte zařízení Wio Terminal.

Pokud v těchto lekcích používáte zařízení Wio Terminal, zkuste najít jeho CPU. V části *Přehled hardwaru* na stránce produktu [Wio Terminal](https://www.seeedstudio.com/Wio-Terminal-p-4509.html) najdete obrázek vnitřních součástí; zkuste CPU najít skrz průhledné plastové okénko na zadní straně.

### Paměť

Mikrokontroléry obvykle mají dva typy paměti – paměť programu a paměť s náhodným přístupem (RAM).

Paměť programu je nevolatilní, což znamená, že uložený obsah zůstane zachován i po odpojení napájení zařízení. Tato paměť uchovává kód vašeho programu.

RAM je paměť, kterou program používá při svém běhu. Obsahuje proměnné vyhrazené programem i data získaná z periferních zařízení. RAM je volatilní; při výpadku napájení se její obsah ztratí a program se tím fakticky resetuje.

> 🎓 Paměť programu uchovává váš kód i po odpojení napájení.

> 🎓 RAM se používá ke spouštění vašeho programu a při odpojení napájení se vymaže.

Stejně jako procesor má i paměť mikrokontroléru o několik řádů menší kapacitu než počítač PC nebo Mac. Typický počítač může mít 8 gigabajtů (GB) paměti RAM, tedy 8 000 000 000 bajtů, přičemž do každého bajtu lze uložit jedno písmeno nebo číslo od 0 do 255. Mikrokontrolér má jen kilobajty (KB) paměti RAM, přičemž kilobajt obsahuje 1 000 bajtů. Výše zmíněný Wio Terminal má 192 KB paměti RAM, tedy 192 000 bajtů – více než 40 000krát méně než průměrný počítač PC!

Diagram níže znázorňuje rozdíl v relativní velikosti mezi 192 KB a 8 GB – malá tečka uprostřed představuje 192 KB.

![Srovnání 192 KB a 8 GB – 8 GB je více než 40 000krát větší](../../../../../translated_images/cs/ram-comparison.6beb73541b42ac6f.webp)

Také úložiště programů je menší než u počítače PC. Typický počítač PC může mít 500GB pevný disk pro ukládání programů, zatímco mikrokontrolér může mít jen kilobajty nebo nanejvýš několik megabajtů (MB) úložného prostoru (1 MB je 1 000 KB, tedy 1 000 000 bajtů). Wio Terminal má 4 MB úložného prostoru pro programy.

✅ Zjistěte si něco navíc: Kolik paměti RAM a úložného prostoru má počítač, na kterém právě čtete tento text? Jak se to srovnává s mikrokontrolérem?

### Vstup/Výstup

Mikrokontroléry potřebují vstupní a výstupní (I/O) připojení ke čtení dat ze snímačů a odesílání řídicích signálů do akčních členů. Obvykle obsahují řadu univerzálních vstupních/a výstupních (GPIO) pinů. Tyto piny lze v softwaru nastavit jako vstupní (tedy takové, které přijímají signál), nebo výstupní (které signál odesílají).

🧠⬅️ Vstupní piny slouží ke čtení hodnot ze snímačů

🧠➡️ Výstupní piny odesílají pokyny akčním členům

✅ Více se o tom dozvíte v některé z dalších lekcí.

#### Úkol

Prozkoumejte Wio Terminal.

Pokud při těchto lekcích používáte Wio Terminal, najděte jeho piny GPIO. Na stránce produktu *Diagram zapojení pinů* v části [Wio Terminal](https://www.seeedstudio.com/Wio-Terminal-p-4509.html) zjistěte, k čemu jednotlivé piny slouží. Wio Terminal se dodává s nálepkou, kterou lze připevnit na zadní stranu a která uvádí čísla pinů. Pokud jste ji ještě nepřipevnili, udělejte to nyní.

### Fyzické rozměry

Mikrokontroléry jsou obvykle malé. Nejmenší z nich, například [mikrokontrolér Freescale Kinetis KL03, se vejde do důlku golfového míčku](https://www.edn.com/tiny-arm-cortex-m0-based-mcu-shrinks-package/). Samotný procesor v počítači PC může mít rozměry 40 × 40 mm, a to nepočítáme chladiče a ventilátory potřebné k tomu, aby se procesor po několika sekundách nepřehřál. Je tedy podstatně větší než celý mikrokontrolér. Vývojová sada Wio Terminal s mikrokontrolérem, pouzdrem, displejem a řadou konektorů a komponent není o mnoho větší než samotný procesor Intel i9 a je podstatně menší než procesor s chladičem a ventilátorem!

| Zařízení                          | Rozměry                  |
| ------------------------------- | --------------------- |
| Freescale Kinetis KL03          | 1,6 × 2 × 1 mm     |
| Wio Terminal                    | 72 × 57 × 12 mm    |
| Procesor Intel i9, chladič a ventilátor | 136 × 145 × 103 mm |

### Frameworky a operační systémy

Vzhledem ke své nízké rychlosti a malé paměti mikrokontroléry nepoužívají operační systém (OS) v tom smyslu, v jakém se tento pojem používá u stolních počítačů. Operační systém, který zajišťuje chod vašeho počítače (Windows, Linux nebo macOS) potřebuje ke svému běhu spoustu paměti a výpočetního výkonu, aby prováděl úlohy, které jsou pro mikrokontrolér zcela zbytečné. Nezapomeňte, že mikrokontroléry se obvykle programují k provádění jedné nebo několika velmi konkrétních úloh. To se liší od univerzálního počítače, jako je PC nebo Mac, který musí podporovat uživatelské rozhraní, přehrávat hudbu nebo filmy, poskytovat nástroje pro psaní dokumentů či kódu, umožňovat hraní her nebo prohlížení internetu.

K programování mikrokontroléru bez operačního systému potřebujete nástroje, které vám umožní sestavit kód tak, aby jej mikrokontrolér dokázal spustit, a využívat rozhraní API pro komunikaci s periferními zařízeními. Každý mikrokontrolér je jiný, proto výrobci obvykle podporují standardní frameworky, které umožňují postupovat podle jednotného „receptu“ na sestavení kódu a jeho spuštění na jakémkoli mikrokontroléru, jenž daný framework podporuje.

Mikrokontroléry lze programovat i s použitím operačního systému – často označovaného jako operační systém reálného času (RTOS), protože tyto systémy jsou navrženy tak, aby v reálném čase zajišťovaly odesílání dat do periferních zařízení a jejich příjem. Tyto operační systémy jsou velmi úsporné a nabízejí například tyto funkce:

* Vícevláknové zpracování, které umožňuje spouštět více bloků kódu současně, buď na více jádrech, nebo střídavě na jednom jádru
* Síťové funkce umožňující bezpečnou komunikaci přes internet
* Grafické uživatelské rozhraní (GUI) komponenty pro tvorbu uživatelských rozhraní (UI) v zařízeních s displejem.

✅ Přečtěte si něco o různých systémech RTOS: [Azure RTOS](https://azure.microsoft.com/services/rtos/?WT.mc_id=academic-17441-jabenn), [FreeRTOS](https://www.freertos.org), [Zephyr](https://www.zephyrproject.org)

#### Arduino

![Logo Arduino](../../../../../images/arduino-logo.svg)

[Arduino](https://www.arduino.cc) je pravděpodobně nejoblíbenější framework pro mikrokontroléry, zejména mezi studenty, nadšenci a kutily. Arduino je open source platforma pro elektroniku, která spojuje software a hardware. Kompatibilní desky můžete koupit přímo od společnosti Arduino nebo od jiných výrobců a pak je programovat pomocí frameworku Arduino.

Desky Arduino se programují v jazyce C nebo C++. Použití jazyka C/C++ umožňuje přeložit kód do velmi malého a rychlého programu, což je důležité u zařízení s omezenými prostředky, jako je mikrokontrolér. Základní část aplikace Arduino se nazývá sketch a tvoří ji kód v jazyce C/C++ se dvěma funkcemi – `setup` a `loop`. Po spuštění desky kód frameworku Arduino nejprve jednou spustí funkci `setup` , potom bude funkci spouštět znovu a znovu `loop` a poběží nepřetržitě, dokud zařízení nevypnete.

Kód pro nastavení byste napsali do funkce `setup` , například pro připojení k Wi-Fi a cloudovým službám nebo inicializaci vstupních a výstupních pinů. Kód ve smyčce pak bude obsahovat zpracování, například čtení hodnoty ze snímače a její odesílání do cloudu. Do každé smyčky obvykle vložíte zpoždění. Pokud například chcete odesílat data ze snímače jen každých 10 sekund, přidáte na konec smyčky zpoždění 10 sekund, aby mikrokontrolér mohl usnout a šetřit energii. Poté se smyčka po 10 sekundách znovu spustí.

![Sketch Arduino nejprve spustí funkci setup a potom opakovaně spouští funkci loop](../../../../../translated_images/cs/arduino-sketch.79590cb837ff7a7c.webp)

✅ Tato architektura programu se nazývá *událostní smyčka* nebo *smyčka zpráv*. Mnoho aplikací tuto architekturu používá na pozadí a je standardem pro většinu desktopových aplikací běžících v operačních systémech, jako jsou Windows, macOS nebo Linux. Smyčka `loop` přijímá zprávy od komponent uživatelského rozhraní, například tlačítek, nebo zařízení, jako je klávesnice, a reaguje na ně. Více se dočtete v tomto [článku o událostní smyčce](https://wikipedia.org/wiki/Event_loop).

Arduino poskytuje standardní knihovny pro práci s mikrokontroléry a piny I/O. Jejich implementace se na pozadí liší podle toho, na jakém mikrokontroléru běží. Například funkce [`delay` pozastaví](https://www.arduino.cc/reference/en/language/functions/time/delay/) program na zadanou dobu, funkce [`digitalRead` přečte](https://www.arduino.cc/reference/en/language/functions/digital-io/digitalread/) hodnotu `HIGH` nebo `LOW` z daného pinu bez ohledu na to, na jaké desce se kód spouští. Díky těmto standardním knihovnám lze kód Arduino napsaný pro jednu desku znovu přeložit pro jakoukoli jinou desku Arduino a spustit jej na ní, pokud mají desky stejné piny a podporují stejné funkce.

Existuje rozsáhlý ekosystém knihoven Arduino od jiných výrobců, které umožňují do projektů Arduino přidávat další funkce, například používat snímače a akční členy nebo se připojovat ke cloudovým službám IoT.

##### Úkol

Prozkoumejte Wio Terminal.

Pokud při těchto lekcích používáte Wio Terminal, znovu si přečtěte kód, který jste napsali v předchozí lekci. Najděte funkce `setup` setup `loop` a `setup` loop. Sledujte sériový výstup a ověřte, že se funkce loop volá opakovaně. Zkuste do funkce setup přidat kód, který zapisuje na sériový port, a všimněte si, že se tento kód zavolá jen jednou při každém restartu. Restartujte zařízení postranním vypínačem a ověřte, že se funkce zavolá při každém restartu zařízení.

## Podrobnější pohled na jednodeskové počítače

V minulé lekci jsme si představili jednodeskové počítače. Nyní se na ně podíváme podrobněji.

### Raspberry Pi

![Logo Raspberry Pi](../../../../../translated_images/cs/raspberry-pi-logo.4efaa16605cee054.webp)

Nadace [Raspberry Pi](https://www.raspberrypi.org) je charitativní organizace ze Spojeného království, založená v roce 2009 s cílem podporovat studium informatiky, zejména na školách. V rámci tohoto poslání vyvinula jednodeskový počítač Raspberry Pi. Raspberry Pi je v současné době dostupné ve třech variantách: ve standardní velikosti, jako menší Pi Zero a jako výpočetní modul, který lze zabudovat do výsledného zařízení IoT.

![Raspberry Pi 4](../../../../../translated_images/cs/raspberry-pi-4.fd4590d308c3d456.webp)

Nejnovější verze standardního Raspberry Pi je Raspberry Pi 4B. Má čtyřjádrový (4jádrový) procesor s taktem 1,5 GHz, 2, 4 nebo 8 GB paměti RAM, gigabitový Ethernet, Wi-Fi, 2 porty HDMI s podporou 4K obrazovek, port pro zvukový a kompozitní obrazový výstup, porty USB (2× USB 2.0, 2× USB 3.0), 40 pinů GPIO, konektor pro kamerový modul Raspberry Pi a slot pro kartu SD. To vše na desce o rozměrech 88 × 58 × 19,5 mm, napájené zdrojem USB-C s proudem 3 A. Cena začíná na$35, což je mnohem méně než cena počítače PC nebo Mac.

> 💁 Existuje také počítač Pi400 typu vše v jednom s Pi4 zabudovaným do klávesnice.

![Raspberry Pi Zero](../../../../../translated_images/cs/raspberry-pi-zero.f7a4133e1e7d54bb.webp)

Pi Zero je mnohem menší a má nižší spotřebu. Obsahuje jednojádrový procesor s taktem 1 GHz, 512 MB paměti RAM, Wi-Fi (u modelu Zero W), jeden port HDMI, port micro-USB, 40 pinů GPIO, konektor pro kamerový modul Raspberry Pi a slot pro kartu SD. Má rozměry 65 × 30 × 5 mm a spotřebuje velmi málo energie. Cena modelu Zero začíná v USA na$5, přičemž verze W s Wi-Fi stojí v USA$10.

> 🎓 Procesory v obou těchto zařízeních používají architekturu ARM, na rozdíl od procesorů Intel//AMD x86 nebo x64, které najdete ve většině počítačů PC a Mac. Jsou podobné procesorům v některých mikrokontrolérech i téměř ve všech mobilních telefonech, zařízení Microsoft Surface X a nových počítačích Apple Mac s čipy Apple Silicon.

Ve všech variantách Raspberry Pi běží verze Debian Linuxu nazvaná Raspberry Pi OS. K dispozici je odlehčená verze bez grafického prostředí, která se skvěle hodí pro projekty „bezobslužného“ provozu, u nichž nepotřebujete obrazovku, i plná verze s kompletním desktopovým prostředím, webovým prohlížečem, kancelářskými aplikacemi, nástroji pro programování a hrami. Protože jde o verzi Debian Linuxu, můžete nainstalovat jakoukoli aplikaci nebo nástroj, který běží na Debianu a je určen pro procesor ARM v počítači Pi.

#### Úkol

Prozkoumejte Raspberry Pi.

Pokud při těchto lekcích používáte Raspberry Pi, přečtěte si o různých hardwarových součástkách na desce.

* Podrobnosti o použitých procesorech najdete na stránce [dokumentace hardwaru Raspberry Pi](https://www.raspberrypi.org/documentation/hardware/raspberrypi/). Přečtěte si o procesoru použitém v modelu Pi, který používáte.
* Najděte piny GPIO. Více se o nich dočtete v [dokumentaci GPIO Raspberry Pi](https://www.raspberrypi.org/documentation/hardware/raspberrypi/gpio/README.md). Pomocí [příručky k použití pinů GPIO](https://www.raspberrypi.org/documentation/usage/gpio/README.md) určete jednotlivé piny svého Raspberry Pi.

### Programování jednodeskových počítačů

Jednodeskové počítače jsou plnohodnotné počítače s plnohodnotným operačním systémem. Díky tomu lze k jejich programování používat širokou škálu programovacích jazyků, frameworků a nástrojů. To se liší od mikrokontrolérů, jejichž programování závisí na podpoře desky ve frameworcích, jako je Arduino. Většina programovacích jazyků má knihovny, které umožňují přístup k pinům GPIO a odesílání dat ze snímačů a akčních členů i jejich příjem.

✅ S jakými programovacími jazyky máte zkušenosti? Jsou podporovány v Linuxu?

Nejběžnějším programovacím jazykem pro tvorbu aplikací IoT na Raspberry Pi je Python. Pro Pi existuje obrovský ekosystém hardwaru a téměř všechny jeho součásti obsahují potřebný kód pro použití jako knihovny Pythonu. Některé části tohoto ekosystému jsou založeny na tzv. „hat“ modulech – říká se jim tak proto, že se nasazují na Pi jako klobouk a připojují se velkým konektorem ke 40 pinům GPIO. Tyto moduly přidávají další možnosti, například displeje, snímače, dálkově ovládaná autíčka nebo adaptéry umožňující připojení snímačů pomocí standardizovaných kabelů

### Využití jednodeskových počítačů v profesionálních nasazeních IoT

Například existuje [Raspberry Pi 4 Compute Module](https://www.raspberrypi.org/blog/raspberry-pi-compute-module-4/) který poskytuje veškerý výkon Raspberry Pi 4, ale v kompaktním a levnějším provedení bez většiny portů a je navržen k zabudování do vlastního hardwaru.

---

## 🚀 Výzva

Výzvou v minulé lekci bylo vypsat co nejvíce zařízení IoT, která máte doma, ve škole nebo na pracovišti. Myslíte si, že každé zařízení z tohoto seznamu je založeno na mikrokontroléru, jednodeskovém počítači, nebo dokonce na kombinaci obojího?

## Kvíz po lekci

[Kvíz po lekci](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/4)

## Opakování a samostudium

* Přečtěte si [průvodce pro začátek s Arduinem](https://www.arduino.cc/en/Guide/Introduction) a dozvíte se více o platformě Arduino.
* Přečtěte si [úvod k Raspberry Pi 4](https://www.raspberrypi.org/products/raspberry-pi-4-model-b/) a dozvíte se více o počítačích Raspberry Pi.
* Zjistěte více o některých pojmech a zkratkách v článku [Co jsou zač CPU, MPU, MCU a GPU? v časopise Electrical Engineering Journal](https://www.eejournal.com/article/what-the-faq-are-cpus-mpus-mcus-and-gpus/).

✅ Pomocí těchto průvodců a cen uvedených v odkazech v [průvodci hardwarem](../../../hardware.md) se rozhodněte, jakou hardwarovou platformu chcete použít, nebo zda byste raději použili virtuální zařízení.

## Úkol

[Porovnejte mikrokontroléry a jednodeskové počítače a popište rozdíly mezi nimi](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Prohlášení o omezení odpovědnosti**:
Tento dokument byl přeložen pomocí AI překladatelské služby [Co-op Translator](https://github.com/Azure/co-op-translator). Přestože usilujeme o co největší přesnost, mějte prosím na paměti, že automatizované překlady mohou obsahovat chyby nebo nepřesnosti. Originální dokument v jeho mateřském jazyce by měl být považován za autoritativní zdroj. Pro kritické informace se doporučuje profesionální lidský překlad. Nejsme odpovědní za jakékoli nedorozumění nebo nesprávné interpretace vzniklé použitím tohoto překladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->