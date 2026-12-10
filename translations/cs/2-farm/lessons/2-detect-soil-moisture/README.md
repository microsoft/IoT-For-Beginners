# Detekce vlhkosti půdy

![Přehled této lekce ve formě sketchnote](../../../../../translated_images/cs/lesson-6.3e493b60eee85adc.webp)

> Sketchnote vytvořila [Nitya Narasimhan](https://github.com/nitya). Kliknutím na obrázek zobrazíte jeho větší verzi.

Tato lekce byla vyučována v rámci [série IoT pro začátečníky, projekt 2 – Digitální zemědělství](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) pořádané [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![Senzory vlhkosti půdy a digitální zemědělství](https://img.youtube.com/vi/ZzpTu3x4c6M/0.jpg)](https://youtu.be/ZzpTu3x4c6M)

## Kvíz před lekcí

[Kvíz před lekcí](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/11)

## Úvod

V minulé lekci jsme se věnovali měření vlastnosti okolního prostředí a jejímu využití k předpovídání růstu rostlin. Teplotu lze regulovat, ale je to nákladné a vyžaduje to prostředí s řízenými podmínkami. Nejsnáze lze u rostlin regulovat vodu – její přísun se řídí každý den, ať už pomocí rozsáhlých zavlažovacích systémů, nebo malými dětmi, které zalévají své zahrádky konvemi.

![Dítě zalévá zahrádku](../../../../../translated_images/cs/child-watering-garden.9a5d3f1bfe6d0d8d.webp)

V této lekci se naučíte měřit vlhkost půdy a v příští lekci se naučíte ovládat automatický zavlažovací systém. Tato lekce představuje třetí senzor; už jste použili světelný senzor a teplotní senzor. V této lekci se také dozvíte více o tom, jak senzory a akční členy komunikují se zařízeními IoT, abyste lépe porozuměli tomu, jak může senzor vlhkosti půdy odesílat data do zařízení IoT.

V této lekci se budeme věnovat:

* [Vlhkost půdy](#soil-moisture)
* [Jak senzory komunikují se zařízeními IoT](#how-sensors-communicate-with-iot-devices)
* [Měření úrovně vlhkosti v půdě](#measure-the-moisture-levels-in-soil)
* [Kalibrace senzoru](#sensor-calibration)

## Vlhkost půdy

Rostliny potřebují k růstu vodu. Absorbují ji celou rostlinou, přičemž většinu přijímají kořenovým systémem. Rostliny vodu využívají ke třem účelům:

* [Fotosyntéza](https://wikipedia.org/wiki/Photosynthesis) - rostliny vytvářejí chemickou reakci vody, oxidu uhličitého a světla, při které vznikají sacharidy a kyslík.
* [Transpirace](https://wikipedia.org/wiki/Transpiration) - rostliny využívají vodu k difúzi oxidu uhličitého ze vzduchu do rostliny skrze póry v listech. Tento proces také rozvádí živiny po rostlině a ochlazuje ji, podobně jako se lidé ochlazují pocením.
* Stavba - rostliny potřebují vodu také k udržení své struktury – tvoří je z 90 % voda (na rozdíl od lidí, u nichž je to pouze 60 %) a tato voda udržuje buňky pevné. Pokud rostlina nemá dostatek vody, zvadne a nakonec odumře.

![Voda se vstřebává kořeny rostliny a poté se rozvádí po rostlině, kde se využívá k fotosyntéze a udržení její struktury](../../../../../translated_images/cs/transpiration.b735aa34e4372e65.webp)

✅ Zjistěte: kolik vody se ztrácí transpirací?

Kořenový systém získává vodu z vlhkosti půdy, ve které rostlina roste. Pokud je v půdě vody příliš málo, rostlina nemůže absorbovat dostatek vody pro svůj růst; pokud je jí příliš mnoho, kořeny nemohou absorbovat dostatek kyslíku potřebného pro svou funkci. Kořeny pak odumírají a rostlina nemůže získat dostatek živin k přežití.

Aby zemědělec dosáhl co nejlepšího růstu rostlin, nesmí být půda ani příliš mokrá, ani příliš suchá. Zařízení IoT s tím mohou pomoci měřením vlhkosti půdy, díky čemuž může zemědělec zalévat pouze tehdy, když je to potřeba.

### Způsoby měření vlhkosti půdy

K měření vlhkosti půdy lze použít řadu různých typů senzorů:

* Rezistivní - rezistivní senzor má 2 sondy, které se zasouvají do půdy. Do jedné sondy se přivádí elektrický proud a druhá jej přijímá. Senzor pak měří odpor půdy – tedy o kolik se proud na druhé sondě sníží. Voda je dobrým vodičem elektřiny, takže čím vyšší je obsah vody v půdě, tím nižší je její odpor.

    ![Rezistivní senzor vlhkosti půdy](../../../../../translated_images/cs/resistive-soil-moisture-sensor.728a138a3d109e06.webp)

    > 💁 Rezistivní senzor vlhkosti půdy si můžete sestavit ze dvou kousků kovu, například hřebíků, které od sebe budou vzdálené několik centimetrů. Odpor mezi nimi můžete měřit multimetrem.

* Kapacitní - kapacitní senzor vlhkosti měří množství elektrického náboje, které lze uložit mezi kladnou a zápornou elektrickou destičkou, tedy [kapacitu](https://wikipedia.org/wiki/Capacitance). Kapacita půdy se mění s úrovní vlhkosti a lze ji převést na napětí, které může měřit zařízení IoT. Čím vlhčí je půda, tím nižší je výstupní napětí.

    ![Kapacitní senzor vlhkosti půdy](../../../../../translated_images/cs/grove-capacitive-soil-moisture-sensor.e7f0776cce30e78b.webp)

Oba tyto senzory jsou analogové a jako ukazatel vlhkosti půdy vracejí napětí. Jak se tedy toto napětí dostane do vašeho kódu? Než se těmito senzory budeme dále zabývat, podívejme se, jak senzory a akční členy komunikují se zařízeními IoT.

## Jak senzory komunikují se zařízeními IoT

V dosavadních lekcích jste se seznámili s řadou senzorů a akčních členů, které komunikovaly s vaší vývojovou sadou IoT, pokud jste prováděli praktická cvičení s fyzickým hardwarem. Jak ale tato komunikace funguje? Jak se měření odporu ze senzoru vlhkosti půdy změní na číslo, které můžete použít v kódu?

Ke komunikaci s většinou senzorů a akčních členů potřebujete nějaký hardware a komunikační protokol – tedy přesně definovaný způsob odesílání a přijímání dat. Vezměme si například kapacitní senzor vlhkosti půdy:

* Jak se tento senzor připojuje k zařízení IoT?
* Pokud měří napětí, tedy analogový signál, bude potřebovat ADC, který vytvoří digitální reprezentaci hodnoty. Tato hodnota se pak odesílá jako střídavé napětí, které přenáší 0 a 1 – ale jak dlouho se odesílá každý bit?
* Pokud senzor vrací digitální hodnotu, půjde o proud 0 a 1; jak dlouho se ale odesílá každý bit?
* Pokud je napětí vysoké po dobu 0.1s, jde o jeden bit 1, dva po sobě jdoucí bity 1, nebo deset?
* Kdy začíná číslo? Je `00001101` 25, nebo je prvních 5 bitů koncem předchozí hodnoty?

Hardware zajišťuje fyzické propojení, kterým se data přenášejí. Různé komunikační protokoly zajišťují, že jsou data odesílána nebo přijímána správným způsobem, aby je bylo možné interpretovat.

### Piny General Purpose Input Output (GPIO)

GPIO je sada pinů, které můžete použít k připojení hardwaru k zařízení IoT. Často jsou k dispozici ve vývojových sadách IoT, jako jsou Raspberry Pi nebo Wio Terminal. Přes piny GPIO můžete používat různé komunikační protokoly popsané v této části. Některé piny GPIO poskytují napětí, obvykle 3.3V nebo 5V, některé jsou uzemňovací a jiné lze programově nastavit tak, aby napětí odesílaly (výstup) nebo přijímaly (vstup).

> 💁 Elektrický obvod musí propojit napětí se zemí přes obvod, který používáte. Napětí si můžete představit jako kladný pól (+ve) baterie a zem jako záporný pól (-ve).

Piny GPIO můžete přímo používat s některými digitálními senzory a akčními členy, pokud vám záleží pouze na hodnotách zapnuto nebo vypnuto – zapnutý stav se označuje jako vysoký a vypnutý jako nízký. Příklady:

* Tlačítko. Tlačítko můžete připojit mezi pin 5V a pin nastavený jako vstup. Po stisknutí tlačítka se uzavře obvod mezi pinem 5V a vstupním pinem přes tlačítko. V kódu můžete načíst napětí na vstupním pinu. Pokud je vysoké (5V), tlačítko je stisknuté; pokud je nízké (0v), stisknuté není. Pamatujte, že se nečte samotné napětí, ale získáte digitální signál 1 nebo 0 podle toho, zda napětí překračuje určitou mez.

    ![Tlačítko je napájeno napětím 5 voltů. Když není stisknuté, vrací 0 voltů neboli 0; po stisknutí vrací 5 voltů neboli 1](../../../../../translated_images/cs/button-with-digital.3749edea8eb885af.webp)

* LED. LED můžete připojit mezi výstupní pin a uzemňovací pin (pomocí rezistoru, jinak LED spálíte). V kódu můžete nastavit výstupní pin na vysokou hodnotu. Odešle se tak napětí 3.3V a vytvoří se obvod z pinu 3.3V přes LED k uzemňovacímu pinu. LED se rozsvítí.

    ![LED dostane signál 0 (3.3V), který ji rozsvítí. Pokud dostane 0 (0v), LED nesvítí.](../../../../../translated_images/cs/led-digital-control.13b9be14077ea49f.webp)

U pokročilejších senzorů můžete pomocí pinů GPIO odesílat a přijímat digitální data přímo s digitálními senzory a akčními členy nebo prostřednictvím řídicích desek s ADC a DAC, které slouží ke komunikaci s analogovými senzory a akčními členy.

> 💁 Pokud pro tato cvičení používáte Raspberry Pi, Grove Base Hat obsahuje hardware, který převádí signály z analogových senzorů na digitální, aby je bylo možné odesílat přes GPIO.

✅ Pokud máte zařízení IoT s piny GPIO, najděte tyto piny a schéma, které ukazuje, které piny slouží k napájení, uzemnění nebo programování.

### Analogové piny

Některá zařízení, například zařízení Arduino, mají analogové piny. Ty jsou stejné jako piny GPIO, ale místo podpory pouze digitálního signálu mají ADC, který převádí rozsahy napětí na číselné hodnoty. ADC má obvykle rozlišení 10 bitů, což znamená, že převádí napětí na hodnotu v rozsahu 0-1,023.

Například na desce s napětím 3.3V by při výstupu senzoru 3.3V byla vrácená hodnota 1,023. Pokud by výstupní napětí bylo 1.65v, vrácená hodnota by byla 511.

![Senzor vlhkosti půdy vysílá napětí 3.3V a vrací 1.65v, tedy hodnotu 511](../../../../../translated_images/cs/analog-sensor-voltage.3b6f315392247399.webp)

> 💁 V lekci 3 o nočním světle vracel světelný senzor hodnotu od 0 do 1,023. Pokud používáte Wio Terminal, byl senzor připojen k analogovému pinu. Pokud používáte Raspberry Pi, byl senzor připojen k analogovému pinu na základové desce s integrovaným ADC, který umožňuje komunikaci přes piny GPIO. Virtuální zařízení bylo nastaveno tak, aby odesílalo hodnotu od 0 do 1,023, čímž simulovalo analogový pin.

Senzory vlhkosti půdy pracují s napětím, takže využívají analogové piny a vracejí hodnoty od 0 do 1,023.

### Sběrnice Inter Integrated Circuit  (I<sup>2</sup>C)

I<sup>2</sup>C, vyslovováno *I-squared-C*, je protokol s více řídicími jednotkami a více periferiemi, ve kterém může každé připojené zařízení fungovat jako řídicí jednotka nebo periferie komunikující přes sběrnici I<sup>2</sup>C (název komunikačního systému, který přenáší data). Data se odesílají v adresovaných paketech a každý paket obsahuje adresu připojeného zařízení, pro které je určen.

> 💁 Tento model se dříve označoval jako master/slave, ale tato terminologie se opouští kvůli jejímu spojení s otroctvím. Organizace [Open Source Hardware Association přijala označení controller/peripheral](https://www.oshwa.org/a-resolution-to-redefine-spi-signal-names/), stále se však můžete setkat s odkazy na starší terminologii.

Zařízení mají adresu, která se používá při připojení ke sběrnici I<sup>2</sup>C a která je obvykle pevně zakódovaná v zařízení. Například každý typ senzoru Grove od Seeed má stejnou adresu, takže všechny světelné senzory mají stejnou adresu a všechna tlačítka mají stejnou adresu, která se liší od adresy světelného senzoru. Některá zařízení umožňují změnit adresu úpravou nastavení propojek nebo spojením pinů pájením.

Sběrnice I<sup>2</sup>C se skládá ze 2 hlavních vodičů a 2 napájecích vodičů:

| Vodič | Název | Popis |
| ---- | --------- | ----------- |
| SDA | Sériová data | Tento vodič slouží k odesílání dat mezi zařízeními. |
| SCL | Sériové hodiny | Tento vodič přenáší hodinový signál rychlostí nastavenou řídicí jednotkou. |
| VCC | Společný napájecí vodič | Napájecí zdroj zařízení. Je připojen k vodičům SDA a SCL, aby je napájel přes pull-up rezistor, který vypne signál, když žádné zařízení nefunguje jako řídicí jednotka. |
| GND | Zem | Zajišťuje společné uzemnění elektrického obvodu. |

![Sběrnice I2C se 3 zařízeními připojenými k vodičům SDA a SCL, která sdílejí společný uzemňovací vodič](../../../../../translated_images/cs/i2c.83da845dde02256b.webp)

Zařízení odešle data tak, že vyšle podmínku start, čímž signalizuje, že je připraveno data odeslat. Poté se stane řídicí jednotkou. Řídicí jednotka pak odešle adresu zařízení, se kterým chce komunikovat, a také informaci, zda chce data číst, nebo zapisovat. Po přenosu dat odešle řídicí jednotka podmínku stop, která signalizuje, že přenos dokončila. Poté se řídicí jednotkou může stát jiné zařízení a odesílat nebo přijímat data.

Sběrnice I<sup>2</sup>C má omezené rychlosti a nabízí 3 různé režimy s pevně danými rychlostmi. Nejrychlejší je režim High Speed s maximální rychlostí 3.4Mbps (megabitů za sekundu), ale jen velmi málo zařízení tuto rychlost podporuje. Například Raspberry Pi je omezeno na režim Fast s rychlostí 400Kbps (kilobitů za sekundu). Režim Standard pracuje rychlostí 100Kbps.

> 💁 Pokud jako hardware pro IoT používáte Raspberry Pi s deskou Grove Base Hat, uvidíte na desce několik konektorů I<sup>2</sup>C, které můžete použít ke komunikaci se senzory I<sup>2</sup>C. Analogové senzory Grove také používají I<sup>2</sup>C spolu s ADC k odesílání analogových hodnot jako digitálních dat, takže světelný senzor, který jste použili, simuloval analogový pin a jeho hodnota se odesílala přes I<sup>2</sup>C, protože Raspberry Pi podporuje pouze digitální piny.

### Univerzální asynchronní přijímač-vysílač (UART)

UART využívá fyzické obvody, které umožňují komunikaci mezi dvěma zařízeními. Každé zařízení má 2 komunikační piny – vysílací (Tx) a přijímací (Rx), přičemž pin Tx prvního zařízení je připojen k pinu Rx druhého zařízení a pin Tx druhého zařízení je připojen k pinu Rx prvního. Díky tomu lze odesílat data oběma směry.

* Zařízení 1 vysílá data ze svého pinu Tx a zařízení 2 je přijímá na svém pinu Rx
* Zařízení 1 přijímá data na svém pinu Rx, která zařízení 2 vysílá ze svého pinu Tx

![UART s pinem Tx jednoho čipu připojeným k pinu Rx druhého čipu a naopak](../../../../../translated_images/cs/uart.d0dbd3fb9e3728c6.webp)

> 🎓 Data se odesílají po jednotlivých bitech, což se označuje jako *sériová* komunikace. Většina operačních systémů a mikrokontrolérů má *sériové porty*, tedy připojení, která mohou odesílat a přijímat sériová data dostupná vašemu kódu.

Zařízení UART mají [přenosovou rychlost](https://wikipedia.org/wiki/Symbol_rate) (také označovanou jako symbolová rychlost), která udává rychlost odesílání a přijímání dat v bitech za sekundu. Běžná přenosová rychlost je 9 600, což znamená, že se každou sekundu odešle 9 600 bitů (0 a 1) dat.

UART používá start a stop bity – to znamená, že odešle start bit, aby oznámil, že se chystá odeslat bajt (8 bitů) dat, a po odeslání 8 bitů následuje stop bit.

Rychlost UART závisí na hardwaru, ale ani nejrychlejší implementace nepřesahují 6,5 Mb/s (megabitů za sekundu, tedy milionů bitů, 0 nebo 1, odeslaných za sekundu).

UART můžete používat přes piny GPIO – jeden pin můžete nastavit jako Tx a další jako Rx a poté je připojit k jinému zařízení.

> 💁 Pokud jako hardware pro IoT používáte Raspberry Pi s deskou Grove Base Hat, uvidíte na desce konektor UART, který můžete použít ke komunikaci se senzory využívajícími protokol UART.

### Sériové periferní rozhraní (SPI)

SPI je navrženo pro komunikaci na krátké vzdálenosti, například když mikrokontrolér komunikuje s úložným zařízením, jako je flash paměť. Je založeno na modelu řadič/periferní zařízení, v němž jediný řadič (obvykle procesor zařízení IoT) komunikuje s několika periferními zařízeními. Řadič vše ovládá výběrem periferního zařízení a odesíláním nebo vyžadováním dat.

> 💁 Stejně jako u I<sup>2</sup>C jde o nedávné změny názvů řadič a periferní zařízení, takže se můžete setkat i se staršími označeními.

Řadiče SPI používají 3 vodiče a navíc 1 další vodič pro každé periferní zařízení. Periferní zařízení používají 4 vodiče. Jsou to:

| Vodič | Název | Popis |
| ---- | --------- | ----------- |
| COPI | Výstup řadiče, vstup periferního zařízení | Tento vodič slouží k odesílání dat z řadiče do periferního zařízení. |
| CIPO | Vstup řadiče, výstup periferního zařízení | Tento vodič slouží k odesílání dat z periferního zařízení do řadiče. |
| SCLK | Sériové hodiny | Tento vodič vysílá hodinový signál s rychlostí nastavenou řadičem. |
| CS   | Výběr čipu | Řadič má několik vodičů, jeden pro každé periferní zařízení, a každý vodič je připojen k vodiči CS odpovídajícího periferního zařízení. |

![SPI s jedním řadičem a dvěma periferními zařízeními](../../../../../translated_images/cs/spi.297431d6f98b386b.webp)

Vodič CS slouží k aktivaci jednoho periferního zařízení v daném okamžiku, které komunikuje přes vodiče COPI a CIPO. Když řadič potřebuje přepnout na jiné periferní zařízení, deaktivuje vodič CS připojený k právě aktivnímu perifernímu zařízení a poté aktivuje vodič připojený k perifernímu zařízení, se kterým chce komunikovat jako dalším.

SPI je *plně duplexní*, což znamená, že řadič může současně odesílat i přijímat data ze stejného periferního zařízení pomocí vodičů COPI a CIPO. SPI používá na vodiči SCLK hodinový signál, který udržuje zařízení synchronizovaná, takže na rozdíl od přímého odesílání přes UART nepotřebuje start a stop bity.

Pro SPI nejsou stanoveny žádné rychlostní limity a jeho implementace často dokážou přenášet několik megabajtů dat za sekundu.

Vývojové sady pro IoT často podporují SPI na některých pinech GPIO. Například na Raspberry Pi můžete pro SPI použít piny GPIO 19, 21, 23, 24 a 26.

### Bezdrátová komunikace

Některé senzory mohou komunikovat prostřednictvím standardních bezdrátových protokolů, jako je Bluetooth (především Bluetooth Low Energy neboli BLE), LoRaWAN (síťový protokol s nízkou spotřebou energie pro **Lo**ng **Ra**nge neboli komunikaci na velkou vzdálenost) nebo Wi-Fi. Ty umožňují používat vzdálené senzory, které nejsou fyzicky připojeny k zařízení IoT.

Jedním z příkladů jsou komerční senzory vlhkosti půdy. Měří vlhkost půdy na poli a poté odesílají data přes LoRaWan do zařízení typu hub, které data zpracuje nebo odešle přes internet. Díky tomu může být senzor umístěn mimo zařízení IoT, které data spravuje, což snižuje spotřebu energie i potřebu rozsáhlých sítí Wi-Fi nebo dlouhých kabelů.

BLE je oblíbené u pokročilých senzorů, například fitness náramků nošených na zápěstí. Tyto náramky kombinují několik senzorů a odesílají jejich data do zařízení IoT v podobě vašeho telefonu prostřednictvím BLE.

✅ Máte u sebe, doma nebo ve škole nějaké senzory Bluetooth? Mohou to být teplotní senzory, senzory přítomnosti, lokátory zařízení nebo fitness zařízení.

Jedním z oblíbených způsobů připojení komerčních zařízení je Zigbee. Zigbee využívá Wi-Fi k vytváření síťových sítí mezi zařízeními, přičemž každé zařízení se připojuje k co největšímu počtu zařízení v okolí a vytváří velké množství spojení připomínajících pavoučí síť. Když chce některé zařízení odeslat zprávu na internet, může ji poslat nejbližším zařízením, která ji pak předají dalším zařízením v okolí a tak dále, dokud nedorazí ke koordinátoru, odkud ji lze odeslat na internet.

> 🐝 Název Zigbee odkazuje na včelí taneček, kterým včely medonosné po návratu do úlu sdělují ostatním informace.

## Měření vlhkosti půdy

Vlhkost půdy můžete měřit pomocí senzoru vlhkosti půdy, zařízení IoT a pokojové rostliny nebo nedalekého kousku půdy.

### Úkol – měření vlhkosti půdy

Podle příslušného návodu změřte vlhkost půdy pomocí svého zařízení IoT:

* [Arduino – Wio Terminal](wio-terminal-soil-moisture.md)
* [Jednodeskový počítač – Raspberry Pi](pi-soil-moisture.md)
* [Jednodeskový počítač – virtuální zařízení](virtual-device-soil-moisture.md)

## Kalibrace senzorů

Senzory měří elektrické vlastnosti, jako je odpor nebo kapacita.

> 🎓 Odpor, měřený v ohmech (Ω), udává, jak velký odpor klade látka průchodu elektrického proudu. Více se dočtete na [stránce o elektrickém odporu na Wikipedii](https://wikipedia.org/wiki/Electrical_resistance_and_conductance).

> 🎓 Kapacita, měřená ve faradech (F), vyjadřuje schopnost součástky nebo obvodu shromažďovat a ukládat elektrickou energii. Více se o kapacitě dočtete na [stránce o kapacitě na Wikipedii](https://wikipedia.org/wiki/Capacitance).

Tato měření nejsou vždy užitečná – představte si teplotní senzor, který by vám ukázal hodnotu 22,5 kΩ! Naměřenou hodnotu je tedy třeba převést na užitečnou jednotku pomocí kalibrace, tedy přiřazením naměřených hodnot k měřené veličině, aby bylo možné nové hodnoty převést na správnou jednotku.

Některé senzory se dodávají předem kalibrované. Například teplotní senzor, který jste použili v minulé lekci, už byl zkalibrován tak, aby vracel naměřenou teplotu ve °C. Ve výrobě se první vyrobený senzor vystaví řadě známých teplot a změří se jeho odpor. Tyto údaje se pak použijí k vytvoření výpočtu, který dokáže převést naměřenou hodnotu v Ω (jednotce odporu) na °C.

> 💁 Vzorec pro výpočet odporu z teploty se nazývá [Steinhartova-Hartova rovnice](https://wikipedia.org/wiki/Steinhart–Hart_equation).

### Kalibrace senzoru vlhkosti půdy

Vlhkost půdy se měří pomocí gravimetrického nebo objemového obsahu vody.

* Gravimetrický obsah je hmotnost vody v jednotkové hmotnosti půdy, vyjádřená jako počet kilogramů vody na kilogram suché půdy
* Objemový obsah je objem vody v jednotkovém objemu půdy, vyjádřený jako počet krychlových metrů vody na krychlový metr suché půdy

> 🇺🇸 Pro Američany platí, že vzhledem ke konzistenci jednotek lze místo kilogramů použít libry a místo krychlových metrů krychlové stopy.

Senzory vlhkosti půdy měří elektrický odpor nebo kapacitu – tyto hodnoty se mění nejen podle vlhkosti půdy, ale také podle jejího typu, protože složení půdy může ovlivnit její elektrické vlastnosti. V ideálním případě by měly být senzory kalibrovány, tedy měly by se odečty ze senzoru porovnat s měřeními získanými vědečtějším způsobem. Laboratoř může například vypočítat gravimetrickou vlhkost půdy pomocí vzorků z konkrétního pole odebraných několikrát za rok a tyto hodnoty pak použít ke kalibraci senzoru tak, aby jeho odečty odpovídaly gravimetrické vlhkosti půdy.

![Graf závislosti napětí na obsahu vlhkosti v půdě](../../../../../translated_images/cs/soil-moisture-to-voltage.df86d80cda158700.webp)

Výše uvedený graf ukazuje, jak kalibrovat senzor . Napětí se zaznamená u vzorku půdy, který se poté změří v laboratoři porovnáním hmotnosti vlhkého a suchého vzorku (nejprve se změří hmotnost vlhkého vzorku, poté se vysuší v troubě a změří se suchý vzorek). Po získání několika odečtů je lze zakreslit do grafu a proložit jimi přímku. Tuto přímku lze poté použít k převodu odečtů senzoru vlhkosti půdy pořízených zařízením IoT na skutečné hodnoty vlhkosti půdy.

💁 U odporových senzorů vlhkosti půdy se napětí zvyšuje s rostoucí vlhkostí půdy. U kapacitních senzorů vlhkosti půdy napětí naopak s rostoucí vlhkostí klesá, takže jejich grafy by klesaly, nikoli stoupaly.

![Hodnota vlhkosti půdy odečtená z grafu](../../../../../translated_images/cs/soil-moisture-to-voltage-with-reading.681cb3e1f8b68caf.webp)

Výše uvedený graf ukazuje odečet napětí ze senzoru vlhkosti půdy. Když od něj sledujeme cestu k přímce v grafu, můžeme vypočítat skutečnou vlhkost půdy.

Díky tomuto přístupu stačí, aby zemědělec získal několik laboratorních měření pro dané pole, a pak může pomocí zařízení IoT měřit vlhkost půdy, což výrazně urychlí provádění měření.

---

## 🚀 Výzva

Odporové a kapacitní senzory vlhkosti půdy se v mnoha ohledech liší. V čem se tyto rozdíly projevují a který typ (pokud vůbec nějaký) je pro zemědělce nejvhodnější? Změní se odpověď mezi rozvojovými a rozvinutými zeměmi?

## Kvíz po lekci

[Kvíz po lekci](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/12)

## Opakování a samostudium

Přečtěte si o hardwaru a protokolech používaných senzory a akčními členy:

* [Stránka GPIO na Wikipedii](https://wikipedia.org/wiki/General-purpose_input/output)
* [Stránka UART na Wikipedii](https://wikipedia.org/wiki/Universal_asynchronous_receiver-transmitter)
* [Stránka SPI na Wikipedii](https://wikipedia.org/wiki/Serial_Peripheral_Interface)
* [Stránka I<sup>2</sup>C na Wikipedii](https://wikipedia.org/wiki/I²C)
* [Stránka Zigbee na Wikipedii](https://wikipedia.org/wiki/Zigbee)

## Zadání

[Zkalibrujte svůj senzor](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Prohlášení o omezení odpovědnosti**:
Tento dokument byl přeložen pomocí AI překladatelské služby [Co-op Translator](https://github.com/Azure/co-op-translator). Přestože usilujeme o co největší přesnost, mějte prosím na paměti, že automatizované překlady mohou obsahovat chyby nebo nepřesnosti. Originální dokument v jeho mateřském jazyce by měl být považován za autoritativní zdroj. Pro kritické informace se doporučuje profesionální lidský překlad. Nejsme odpovědní za jakékoli nedorozumění nebo nesprávné interpretace vzniklé použitím tohoto překladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->