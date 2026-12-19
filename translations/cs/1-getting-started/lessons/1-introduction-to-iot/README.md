# Úvod do IoT

![Přehled této lekce ve formě sketchnote](../../../../../translated_images/cs/lesson-1.2606670fa61ee904.webp)

> Sketchnote vytvořila [Nitya Narasimhan](https://github.com/nitya). Kliknutím na obrázek zobrazíte větší verzi.

Tato lekce byla součástí série [Hello IoT](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) od [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn). Lekce byla rozdělena do 2 videí – hodinové lekce a hodinové konzultace, která se podrobněji věnovala některým částem lekce a odpovídala na dotazy.

[![Lekce 1: Úvod do IoT](https://img.youtube.com/vi/bVFfcYh6UBw/0.jpg)](https://youtu.be/bVFfcYh6UBw)

[![Lekce 1: Úvod do IoT – konzultační hodiny](https://img.youtube.com/vi/YI772q5v3yI/0.jpg)](https://youtu.be/YI772q5v3yI)

> 🎥 Kliknutím na obrázky výše přehrajete videa

## Kvíz před lekcí

[Kvíz před lekcí](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/1)

## Úvod

Tato lekce se věnuje některým úvodním tématům internetu věcí a pomůže vám začít s nastavením hardwaru.

V této lekci se budeme věnovat:

* [Co je „internet věcí“?](#what-is-the-internet-of-things)
* [Zařízení IoT](#iot-devices)
* [Nastavení zařízení](#set-up-your-device)
* [Využití IoT](#applications-of-iot)
* [Příklady zařízení IoT, která můžete mít kolem sebe](#examples-of-iot-devices-you-may-have-around-you)

## Co je „internet věcí“?

Pojem „internet věcí“ zavedl [Kevin Ashton](https://wikipedia.org/wiki/Kevin_Ashton) v roce 1999 pro označení propojení internetu s fyzickým světem pomocí senzorů. Od té doby se tento pojem používá pro označení libovolného zařízení, které interaguje s okolním fyzickým světem, ať už sběrem dat ze senzorů, nebo poskytováním interakcí v reálném světě pomocí akčních členů (zařízení, která něco vykonávají, například zapnou vypínač nebo rozsvítí LED diodu), obvykle propojená s jinými zařízeními nebo internetem.

> **Senzory** shromažďují informace ze světa, například měří rychlost, teplotu nebo polohu.
>
> **Akční členy** převádějí elektrické signály na interakce v reálném světě, například aktivují vypínač, rozsvítí světla, vydávají zvuky nebo odesílají řídicí signály do jiného hardwaru, třeba za účelem zapnutí elektrické zásuvky.

IoT jako technologická oblast zahrnuje víc než jen zařízení – patří sem cloudové služby, které dokážou zpracovávat data ze senzorů nebo odesílat požadavky akčním členům připojeným k zařízením IoT. Zahrnuje také zařízení, která nemají nebo nepotřebují připojení k internetu a často se označují jako edge zařízení. Tato zařízení dokážou sama zpracovávat data ze senzorů a reagovat na ně, obvykle pomocí modelů AI natrénovaných v cloudu.

IoT je rychle se rozvíjející technologická oblast. Odhaduje se, že na konci roku 2020 bylo nasazeno a připojeno k internetu 30 miliard zařízení IoT. Do budoucna se odhaduje, že v roce 2025 budou zařízení IoT shromažďovat téměř 80 zettabajtů dat, tedy 80 bilionů gigabajtů. To je opravdu hodně dat!

![Graf zobrazující počet aktivních zařízení IoT v průběhu času, s rostoucím trendem z méně než 5 miliard v roce 2015 na více než 30 miliard v roce 2025](../../../../../images/connected-iot-devices.svg)

✅ Proveďte malý průzkum: Jaká část dat generovaných zařízeními IoT se skutečně využívá a kolik se jich promarní? Proč se tolik dat ignoruje?

Tato data jsou klíčem k úspěchu IoT. Abyste se stali úspěšným vývojářem IoT, musíte rozumět tomu, jaká data potřebujete shromažďovat, jak je shromažďovat, jak se na jejich základě rozhodovat a jak tato rozhodnutí případně využívat k interakci s fyzickým světem.

## Zařízení IoT

Písmeno **T** v označení IoT znamená **věci** – tedy zařízení, která interagují s okolním fyzickým světem, ať už shromažďováním dat ze senzorů, nebo poskytováním interakcí v reálném světě pomocí akčních členů.

Zařízení pro výrobu nebo komerční použití, jako jsou fitness náramky pro spotřebitele nebo ovladače průmyslových strojů, se obvykle vyrábějí na zakázku. Používají vlastní desky plošných spojů, někdy i vlastní procesory, navržené tak, aby splňovaly potřeby konkrétního úkolu – ať už jde o dostatečně malé rozměry pro nošení na zápěstí, nebo o odolnost potřebnou k provozu v továrně s vysokou teplotou, namáháním či vibracemi.

Pokud se jako vývojář teprve seznamujete s IoT nebo vytváříte prototyp zařízení, budete potřebovat vývojovou sadu. Jde o univerzální zařízení IoT určená vývojářům, která často nabízejí funkce, jež by výrobní zařízení nemělo, například sadu externích pinů pro připojení senzorů či akčních členů, hardware pro podporu ladění nebo další prostředky, které by při velkosériové výrobě zbytečně zvyšovaly náklady.

Tyto vývojové sady obvykle spadají do dvou kategorií – mikrokontroléry a jednodeskové počítače. Představíme si je zde a podrobněji se jim budeme věnovat v další lekci.

> 💁 Za univerzální zařízení IoT lze považovat i váš telefon, který má vestavěné senzory a akční členy. Různé aplikace je různými způsoby využívají ve spojení s různými cloudovými službami. Existují dokonce výukové materiály k IoT, které používají aplikaci v telefonu jako zařízení IoT.

### Mikrokontroléry

Mikrokontrolér (označovaný také zkratkou MCU, odvozenou z anglického microcontroller unit) je malý počítač skládající se z:

🧠 Jedné nebo více centrálních procesorových jednotek (CPU) – „mozku“ mikrokontroléru, který spouští váš program

💾 Paměti (RAM a paměti programu) – kam se ukládá váš program, data a proměnné

Programovatelných vstupních/a výstupních (I/O) pinů – pro komunikaci s externími periferiemi (připojenými zařízeními,) jako jsou senzory a akční členy

Mikrokontroléry jsou obvykle levná výpočetní zařízení. Průměrná cena těch, které se používají ve vlastním hardwaru, klesla přibližně na US$0,50 a některá zařízení stojí pouhých US$0,03. Vývojové sady mohou stát už od US$4 a cena roste s přidáváním dalších funkcí. Sada [Wio Terminal](https://www.seeedstudio.com/Wio-Terminal-p-4509.html), vývojová sada s mikrokontrolérem od společnosti [Seeed studios](https://www.seeedstudio.com) vybavená senzory, akčními členy, Wi-Fi a obrazovkou, stojí přibližně US$30.

![Wio Terminal](../../../../../translated_images/cs/wio-terminal.b8299ee16587db9a.webp)

> 💁 Při hledání mikrokontrolérů na internetu si dejte pozor na hledání výrazu **MCU** , protože se vám zobrazí spousta výsledků o filmovém světě Marvelu, nikoli o mikrokontrolérech.

Mikrokontroléry jsou navržené tak, aby se daly naprogramovat pro omezený počet velmi konkrétních úloh, nikoli jako univerzální počítače typu PC nebo Mac. Kromě velmi specifických případů k nim nemůžete připojit monitor, klávesnici a myš a používat je k běžným úlohám.

Vývojové sady s mikrokontrolérem obvykle obsahují další senzory a akční členy. Většina desek má jednu nebo více LED diod, které lze naprogramovat, a také další zařízení, například standardní konektory pro přidání dalších senzorů či akčních členů z ekosystémů různých výrobců nebo vestavěné senzory (obvykle ty nejoblíbenější, například teplotní senzory). Některé mikrokontroléry mají vestavěné bezdrátové připojení, například Bluetooth nebo Wi-Fi, případně na desce obsahují další mikrokontroléry, které toto připojení zajišťují.

> 💁 Mikrokontroléry se obvykle programují v jazycích C/a C++.

### Jednodeskové počítače

Jednodeskový počítač je malé výpočetní zařízení, které obsahuje všechny součásti plnohodnotného počítače na jediné malé desce. Jeho parametry se blíží stolnímu nebo přenosnému počítači PC či Mac a dokáže spouštět plnohodnotný operační systém, je však menší, má nižší spotřebu a je výrazně levnější.

![Raspberry Pi 4](../../../../../translated_images/cs/raspberry-pi-4.fd4590d308c3d456.webp)

Raspberry Pi patří mezi nejoblíbenější jednodeskové počítače.

Stejně jako mikrokontrolér má jednodeskový počítač CPU, paměť a vstupní/a výstupní piny. Má však také další funkce, například grafický čip pro připojení monitorů, zvukové výstupy a porty USB pro připojení klávesnic, myší a dalších běžných zařízení USB, jako jsou webkamery nebo externí úložiště. Programy i operační systém se ukládají na SD karty nebo pevné disky, nikoli do paměťového čipu vestavěného na desce.

> 🎓 Jednodeskový počítač si můžete představit jako menší a levnější verzi počítače PC nebo Mac, na kterém právě čtete tento text, doplněnou o piny GPIO (pro univerzální vstup/a výstup) pro komunikaci se senzory a akčními členy.

Jednodeskové počítače jsou plnohodnotné počítače, takže je lze programovat v libovolném jazyce. Zařízení IoT se obvykle programují v Pythonu.

### Výběr hardwaru pro zbývající lekce

Všechny následující lekce obsahují úkoly, při nichž budete pomocí zařízení IoT interagovat s fyzickým světem a komunikovat s cloudem. Každá lekce nabízí 3 možnosti zařízení – Arduino (s použitím Wio Terminal od Seeed Studios)nebo jednodeskový počítač, buď fyzické zařízení (Raspberry Pi 4,) nebo virtuální jednodeskový počítač spuštěný na vašem PC či Macu.

Informace o hardwaru potřebném k dokončení všech úkolů najdete v [příručce k hardwaru](../../../hardware.md).

> 💁 K dokončení úkolů nemusíte kupovat žádný hardware IoT, vše můžete dělat pomocí virtuálního jednodeskového počítače.

Výběr hardwaru je na vás – záleží na tom, co máte k dispozici doma nebo ve škole a jaký programovací jazyk znáte nebo se chcete naučit. Obě hardwarové varianty používají stejný ekosystém senzorů, takže můžete začít s jednou možností a později přejít na druhou, aniž byste museli vyměnit většinu sady. Virtuální jednodeskový počítač odpovídá učení na Raspberry Pi a většinu kódu lze později přenést na Pi, pokud si nakonec pořídíte zařízení a senzory.

### Vývojová sada Arduino

Pokud se chcete naučit vyvíjet pro mikrokontroléry, můžete úkoly plnit pomocí zařízení Arduino. Budete potřebovat základní znalost programování v jazyce C/a C++, protože lekce se budou věnovat pouze kódu potřebnému pro framework Arduino, používané senzory a akční členy a knihovny, které komunikují s cloudem.

Při plnění úkolů budete používat [Visual Studio Code](https://code.visualstudio.com/?WT.mc_id=academic-17441-jabenn) s rozšířením [PlatformIO pro vývoj softwaru pro mikrokontroléry](https://platformio.org). Pokud tento nástroj již dobře znáte, můžete použít také Arduino IDE; pokyny k němu ale nebudou k dispozici.

### Vývojová sada s jednodeskovým počítačem

Pokud se chcete naučit vyvíjet pro IoT pomocí jednodeskových počítačů, můžete úkoly plnit na Raspberry Pi nebo na virtuálním zařízení spuštěném na vašem PC či Macu.

Budete potřebovat základní znalost programování v Pythonu, protože lekce se budou věnovat pouze kódu potřebnému pro používané senzory a akční členy a knihovny, které komunikují s cloudem.

> 💁 Pokud se chcete naučit programovat v Pythonu, podívejte se na následující dvě série videí:
>
> * [Python pro začátečníky](https://channel9.msdn.com/Series/Intro-to-Python-Development?WT.mc_id=academic-17441-jabenn)
> * [Další videa o Pythonu pro začátečníky](https://channel9.msdn.com/Series/More-Python-for-Beginners?WT.mc_id=academic-7372-jabenn)

Při plnění úkolů budete používat [Visual Studio Code](https://code.visualstudio.com/?WT.mc_id=academic-17441-jabenn).

Pokud používáte Raspberry Pi, můžete na něm spustit plnou desktopovou verzi Raspberry Pi OS a psát veškerý kód přímo na Pi pomocí [verze VS Code pro Raspberry Pi OS](https://code.visualstudio.com/docs/setup/raspberry-pi?WT.mc_id=academic-17441-jabenn), nebo Pi používat bez připojené obrazovky a psát kód na svém PC či Macu ve VS Code s rozšířením [Remote SSH,](https://code.visualstudio.com/docs/remote/ssh?WT.mc_id=academic-17441-jabenn) které vám umožní připojit se k Pi a upravovat, ladit a spouštět kód, jako byste jej psali přímo na něm.

Pokud zvolíte virtuální zařízení, budete psát kód přímo na svém počítači. Místo přístupu k senzorům a akčním členům použijete nástroj, který tento hardware simuluje: poskytuje vámi definované hodnoty senzorů a na obrazovce zobrazuje výsledky činnosti akčních členů.

## Nastavení zařízení

Než začnete programovat své zařízení IoT, bude potřeba provést několik přípravných kroků. Níže postupujte podle příslušných pokynů podle toho, jaké zařízení budete používat.

> 💁 Pokud zatím žádné zařízení nemáte, přečtěte si [příručku k hardwaru](../../../hardware.md) , která vám pomůže vybrat zařízení a rozhodnout, jaký další hardware je potřeba pořídit. Hardware kupovat nemusíte, protože všechny projekty lze spustit na virtuálním hardwaru.

Tyto pokyny obsahují odkazy na weby třetích stran od tvůrců hardwaru nebo nástrojů, které budete používat. Díky tomu budete mít vždy k dispozici nejaktuálnější pokyny k různým nástrojům a hardwaru.

Podle příslušného návodu zařízení nastavte a dokončete projekt „Hello World“. Bude to první krok k vytvoření IoT nočního světla v rámci čtyř lekcí této úvodní části.

* [Arduino – Wio Terminal](wio-terminal.md)
* [Jednodeskový počítač – Raspberry Pi](pi.md)
* [Jednodeskový počítač – virtuální zařízení](virtual-device.md)

✅ Pro Arduino i jednodeskové počítače budete používat VS Code. Pokud jste s ním dosud nepracovali, přečtěte si o něm více na [webu VS Code](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn)

## Využití IoT

IoT zahrnuje širokou škálu způsobů využití, které lze rozdělit do několika obecných skupin:

* IoT pro spotřebitele
* Komerční IoT
* Průmyslové IoT
* Infrastrukturní IoT

✅ Proveďte malý průzkum: Pro každou z níže popsaných oblastí najděte jeden konkrétní příklad, který není uveden v textu.

### Spotřebitelský IoT

Spotřebitelský IoT označuje zařízení IoT, která si spotřebitelé pořizují a používají doma. Některá z těchto zařízení jsou nesmírně užitečná, například chytré reproduktory, chytré systémy vytápění a robotické vysavače. U jiných je jejich užitečnost sporná, například u kohoutků ovládaných hlasem, které pak nelze vypnout, protože hlasové ovládání přes zvuk tekoucí vody neslyšíte.

Zařízení spotřebitelského IoT umožňují lidem dělat více věcí v jejich okolí, zejména jedné miliardě lidí se zdravotním postižením. Robotické vysavače mohou zajistit čisté podlahy lidem s omezenou pohyblivostí, kteří sami vysávat nemohou. Trouby ovládané hlasem umožňují lidem se zhoršeným zrakem nebo omezenou motorikou ovládat ohřev trouby pouze hlasem. Zdravotní monitory zase pacientům umožňují samostatně sledovat chronická onemocnění pomocí častějších a podrobnějších informací o jejich zdravotním stavu. Tato zařízení se stávají natolik všudypřítomnými, že je součástí každodenního života používají dokonce i malé děti. Například studenti, kteří během pandemie COVID absolvovali výuku na dálku, nastavovali na chytrých domácích zařízeních časovače pro sledování školních úkolů nebo budíky, které jim připomínaly nadcházející vyučování.

✅ Jaká zařízení spotřebitelského IoT máte u sebe nebo doma?

### Komerční IoT

Komerční IoT zahrnuje používání IoT na pracovišti. V kanceláři mohou být senzory obsazenosti a pohybové senzory, které řídí osvětlení a vytápění tak, aby světla a topení byly vypnuté, když nejsou potřeba, a snižovaly se tak náklady i emise uhlíku. V továrně mohou zařízení IoT sledovat bezpečnostní rizika, například zda pracovníci nenosí ochranné přilby nebo zda hluk nedosáhl nebezpečné úrovně. V maloobchodě mohou zařízení IoT měřit teplotu chladicích prostor a upozornit majitele obchodu, pokud teplota v lednici nebo mrazáku překročí požadované rozmezí. Mohou také sledovat zboží v regálech a pracovníkům ukazovat, kam je potřeba doplnit vyprodané produkty. Dopravní průmysl se stále více spoléhá na IoT při sledování polohy vozidel, ujetých kilometrů pro účely zpoplatnění užívání silnic, dodržování pracovní doby řidičů a přestávek nebo při upozorňování zaměstnanců na blížící se vozidlo, aby se připravili na nakládku či vykládku.

✅ Jaká zařízení komerčního IoT máte ve škole nebo na pracovišti?

### Průmyslový IoT (IIoT)

Průmyslový IoT neboli IIoT označuje používání zařízení IoT k řízení a správě strojů ve velkém měřítku. Zahrnuje širokou škálu využití, od továren po digitální zemědělství.

Továrny používají zařízení IoT mnoha různými způsoby. Stroje lze sledovat pomocí několika senzorů, které měří například teplotu, vibrace a rychlost otáčení. Tato data lze průběžně vyhodnocovat a stroj zastavit, pokud překročí určité mezní hodnoty — například když se příliš zahřeje. Data lze také shromažďovat a analyzovat v průběhu času za účelem prediktivní údržby. Modely AI při ní vyhodnocují data předcházející poruše a využívají je k předvídání dalších poruch ještě předtím, než k nim dojde.

Digitální zemědělství je důležité, má-li planeta uživit rostoucí počet obyvatel, zejména 2 miliardy lidí v 500 milionech domácností, jejichž živobytí závisí na [soběstačném zemědělství](https://wikipedia.org/wiki/Subsistence_agriculture). Digitální zemědělství může zahrnovat několik senzorů v ceně jednotek dolarů i rozsáhlé komerční instalace. Zemědělec může začít sledováním teplot a využít [sumu efektivních teplot](https://wikipedia.org/wiki/Growing_degree-day) k předpovědi, kdy bude úroda připravena ke sklizni. Může propojit sledování vlhkosti půdy s automatickými zavlažovacími systémy, aby rostlinám dodal potřebné množství vody — aniž by jí spotřeboval víc, než je nutné — a zajistil tak, že úroda nevyschne. Zemědělci jdou ještě dál a pomocí dronů, satelitních dat a AI sledují růst plodin, choroby a kvalitu půdy na rozsáhlých zemědělských plochách.

✅ Jaká další zařízení IoT by mohla zemědělcům pomoci?

### IoT v infrastruktuře

IoT v infrastruktuře slouží ke sledování a řízení místní i globální infrastruktury, kterou lidé každý den využívají.

[Chytrá města](https://wikipedia.org/wiki/Smart_city) jsou městské oblasti, které pomocí zařízení IoT shromažďují údaje o městě a využívají je ke zlepšení jeho fungování. Tato města obvykle spravují společně místní samosprávy, akademická sféra a místní podniky. Sledují a řídí různé oblasti, od dopravy po parkování a znečištění. Například v dánské Kodani je znečištění ovzduší pro místní obyvatele důležité téma, proto se měří a získané údaje se využívají k doporučování nejčistších tras pro jízdu na kole a běhání.

[Chytré elektrické sítě](https://wikipedia.org/wiki/Smart_grid) umožňují lépe analyzovat poptávku po elektřině díky shromažďování údajů o spotřebě v jednotlivých domácnostech. Tyto údaje mohou pomáhat při rozhodování na úrovni státu, například o tom, kde postavit nové elektrárny, i na osobní úrovni: uživatelé díky nim zjistí, kolik elektřiny spotřebovávají a kdy, a získají dokonce i návrhy, jak snížit náklady, například nabíjením elektromobilu v noci.

✅ Kdybyste mohli přidat zařízení IoT k měření čehokoli v místě, kde žijete, co by to bylo?

## Příklady zařízení IoT, která můžete mít kolem sebe

Byli byste překvapeni, kolik zařízení IoT máte kolem sebe. Píšu to z domova a k internetu mám připojena následující zařízení s chytrými funkcemi, jako je ovládání aplikací či hlasem nebo možnost posílat mi data do telefonu:

* Několik chytrých reproduktorů
* Lednice, myčka, trouba a mikrovlnná trouba
* Měřič spotřeby elektřiny pro solární panely
* Chytré zásuvky
* Videovrátný a bezpečnostní kamery
* Chytrý termostat s několika chytrými pokojovými senzory
* Otevírač garážových vrat
* Systémy domácí zábavy a televizory ovládané hlasem
* Světla
* Fitness a zdravotní trackery

Všechny tyto typy zařízení mají senzory a/nebo akční členy a komunikují s internetem. V telefonu vidím, jestli jsou garážová vrata otevřená, a můžu požádat chytrý reproduktor, aby je zavřel. Můžu také nastavit časovač, takže pokud budou v noci stále otevřená, zavřou se automaticky. Když zazvoní zvonek, můžu se v telefonu podívat, kdo je u dveří, ať jsem kdekoli na světě, a mluvit s ním prostřednictvím reproduktoru a mikrofonu zabudovaných ve zvonku. Mohu sledovat hladinu glukózy v krvi, tepovou frekvenci a spánkové návyky a hledat v těchto datech vzorce, které mi pomohou zlepšit zdraví. Světla mohu ovládat přes cloud a při výpadku internetového připojení sedět ve tmě.

---

## 🚀 Výzva

Sepište co nejvíce zařízení IoT, která máte doma, ve škole nebo na pracovišti — možná jich bude víc, než si myslíte!

## Kvíz po přednášce

[Kvíz po přednášce](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/2)

## Opakování a samostudium

Přečtěte si o přínosech i nezdarech projektů spotřebitelského IoT. Projděte zpravodajské weby a hledejte články o tom, co se pokazilo, například kvůli problémům se soukromím, hardwarem nebo nedostatečným připojením.

Několik příkladů:

* Podívejte se na účet Twitteru **[Internet of Sh*t](https://twitter.com/internetofshit)** *(upozornění na vulgarity)* pro několik dobrých příkladů nezdarů spotřebitelského IoT.
* [c|net - Moje Apple Watch mi zachránily život: 5 lidí sdílí své příběhy](https://www.cnet.com/news/apple-watch-lifesaving-health-features-read-5-peoples-stories/)
* [c|net - Technik společnosti ADT se přiznal ke špehování záběrů z kamer zákazníků po dobu několika let](https://www.cnet.com/news/adt-home-security-technician-pleads-guilty-to-spying-on-customer-camera-feeds-for-years/) *(upozornění na voyeurství bez souhlasu)*

## Úkol

[Prozkoumejte projekt IoT](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Prohlášení o omezení odpovědnosti**:
Tento dokument byl přeložen pomocí AI překladatelské služby [Co-op Translator](https://github.com/Azure/co-op-translator). Přestože usilujeme o co největší přesnost, mějte prosím na paměti, že automatizované překlady mohou obsahovat chyby nebo nepřesnosti. Originální dokument v jeho mateřském jazyce by měl být považován za autoritativní zdroj. Pro kritické informace se doporučuje profesionální lidský překlad. Nejsme odpovědní za jakékoli nedorozumění nebo nesprávné interpretace vzniklé použitím tohoto překladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->