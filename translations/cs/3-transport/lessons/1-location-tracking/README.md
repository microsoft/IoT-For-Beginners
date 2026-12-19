# Sledování polohy

![Přehled lekce ve formě sketchnotu](../../../../../translated_images/cs/lesson-11.9fddbac4b664c6d5.webp)

> Sketchnote vytvořila [Nitya Narasimhan](https://github.com/nitya). Kliknutím na obrázek zobrazíte větší verzi.

## Kvíz před lekcí

[Kvíz před lekcí](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/21)

## Úvod

Hlavní proces, kterým se potraviny dostávají od zemědělce ke spotřebiteli, zahrnuje nakládání beden s úrodou na nákladní automobily, lodě, letadla nebo jiná užitková dopravní vozidla a jejich doručení na určité místo – buď přímo zákazníkovi, nebo do centrálního uzlu či skladu, kde se dále zpracují. Celý proces od začátku do konce, od farmy ke spotřebiteli, je součástí procesu zvaného *dodavatelský řetězec*. Následující video z W. P. Carey School of Business při Arizonské státní univerzitě podrobněji představuje koncept dodavatelského řetězce a jeho řízení.

[![Co je řízení dodavatelského řetězce? Video z W. P. Carey School of Business při Arizonské státní univerzitě](https://img.youtube.com/vi/Mi1QBxVjZAw/0.jpg)](https://www.youtube.com/watch?v=Mi1QBxVjZAw)

> 🎥 Kliknutím na obrázek výše přehrajete video

Přidání zařízení IoT může výrazně zlepšit váš dodavatelský řetězec. Umožní vám sledovat, kde se položky nacházejí, lépe plánovat přepravu a manipulaci se zbožím a rychleji reagovat na problémy.

Při správě vozového parku, například nákladních automobilů, je užitečné vědět, kde se každé vozidlo právě nachází. Vozidla lze vybavit senzory GPS, které odesílají svou polohu do systémů IoT. Majitelé tak mohou určit jejich polohu, zobrazit projetou trasu a zjistit, kdy dorazí do cíle. Většina vozidel jezdí mimo dosah Wi-Fi, a proto k odesílání tohoto typu dat používá mobilní sítě. Někdy je senzor GPS zabudován do složitějších zařízení IoT, například do elektronických knih jízd. Tato zařízení zaznamenávají, jak dlouho je nákladní automobil na cestě, aby bylo zajištěno, že řidiči dodržují místní zákony o pracovní době.

V této lekci se naučíte sledovat polohu vozidla pomocí systému GPS (GPS) senzoru.

V této lekci se budeme věnovat:

* [Propojená vozidla](#connected-vehicles)
* [Geoprostorové souřadnice](#geospatial-coordinates)
* [Globální polohové systémy (GPS)](#global-positioning-systems-gps)
* [Čtení dat ze senzoru GPS](#read-gps-sensor-data)
* [Data NMEA GPS](#nmea-gps-data)
* [Dekódování dat ze senzoru GPS](#decode-gps-sensor-data)

## Propojená vozidla

IoT mění způsob přepravy zboží tím, že vytváří flotily *propojených vozidel*. Tato vozidla jsou připojena k centrálním IT systémům a předávají jim informace o své poloze i data z dalších senzorů. Flotila propojených vozidel přináší řadu výhod:

* Sledování polohy – můžete kdykoli určit, kde se vozidlo nachází, a díky tomu:

  * dostávat upozornění, když se vozidlo blíží do cíle, a připravit tak tým na vyložení nákladu
  * lokalizovat odcizená vozidla
  * kombinovat údaje o poloze a trase s informacemi o dopravních problémech, a umožnit tak změnu trasy vozidla během cesty
  * dodržovat daňové předpisy. Některé země účtují vozidlům poplatky podle počtu kilometrů ujetých po veřejných silnicích, (například [novozélandský poplatek RUC](https://www.nzta.govt.nz/vehicles/licensing-rego/road-user-charges/)), takže když víte, zda vozidlo jede po veřejných, nebo soukromých silnicích, snadněji vypočítáte dlužnou daň.
  * vědět, kam poslat servisní tým v případě poruchy

* Telemetrie řidiče – možnost ověřit, zda řidiči dodržují rychlostní limity, projíždějí zatáčky přiměřenou rychlostí, brzdí včas a účinně a řídí bezpečně. Propojená vozidla mohou být vybavena také kamerami, které zaznamenávají incidenty. Tyto údaje lze propojit s pojištěním a bezpeční řidiči tak mohou získat nižší sazby.

* Dodržování pracovní doby řidičů – zajištění toho, aby řidiči jezdili pouze po zákonem povolenou dobu, kterou lze určit podle časů zapnutí a vypnutí motoru.

Tyto výhody lze kombinovat – například propojit kontrolu pracovní doby řidičů se sledováním polohy a změnit trasu, pokud řidiči nestihnou dorazit do cíle v rámci povolené doby jízdy. Lze je také kombinovat s dalšími údaji specifickými pro vozidlo, například s údaji o teplotě z nákladních automobilů s řízenou teplotou. Vozidla pak lze přesměrovat, pokud by na současné trase nebylo možné udržet zboží při požadované teplotě.

> 🎓 Logistika je proces přepravy zboží z jednoho místa na jiné, například z farmy do supermarketu přes jeden nebo více skladů. Zemědělec zabalí bedny s rajčaty, které se naloží na nákladní automobil a odvezou do centrálního skladu. Tam se přeloží na druhý nákladní automobil, který může převážet směs různých druhů úrody, a následně se doručí do supermarketu.

Základní součástí sledování vozidel je GPS – senzory, které dokážou určit svou polohu kdekoli na Zemi. V této lekci se naučíte používat senzor GPS. Nejprve se dozvíte, jak určit polohu na Zemi.

## Geoprostorové souřadnice

Geoprostorové souřadnice se používají k určení bodů na zemském povrchu, podobně jako lze souřadnice použít k zakreslení pixelu na obrazovce počítače nebo k určení polohy stehu při vyšívání křížkovým stehem. Jeden bod určujete dvojicí souřadnic. Například kampus společnosti Microsoft v Redmondu ve státě Washington v USA se nachází na souřadnicích 47.6423109, -122.1390293.

### Zeměpisná šířka a délka

Země je koule – trojrozměrná kružnice. Proto se body určují rozdělením na 360 stupňů, stejně jako v geometrii kružnic. Zeměpisná šířka udává počet stupňů od severu k jihu a zeměpisná délka počet stupňů od východu k západu.

> 💁 Nikdo vlastně neví, proč se kruhy původně dělí na 360 stupňů. Stránka [o (úhlových stupních) na Wikipedii](https://wikipedia.org/wiki/Degree_(angle)) uvádí některá možná vysvětlení.

![Čáry zeměpisné šířky: 90° na severním pólu, 45° v polovině cesty mezi severním pólem a rovníkem, 0° na rovníku, −45° v polovině cesty mezi rovníkem a jižním pólem a −90° na jižním pólu](../../../../../translated_images/cs/latitude-lines.11d8d91dfb2014a5.webp)

Zeměpisná šířka se měří pomocí čar, které obepínají Zemi a probíhají rovnoběžně s rovníkem. Rozdělují severní a jižní polokouli na úseky po 90°. Rovník leží na 0°, severní pól na 90°, tedy 90° severní šířky, a jižní pól na −90°, tedy 90° jižní šířky.

Zeměpisná délka se měří jako počet stupňů na východ a na západ. Počáteční poledník na 0° zeměpisné délky se nazývá *nultý poledník*, a v roce 1884 byl definován jako čára vedoucí od severního k jižnímu pólu přes [Královskou observatoř v Greenwichi v Anglii](https://wikipedia.org/wiki/Royal_Observatory,_Greenwich).

![Čáry zeměpisné délky vedoucí od −180° západně od nultého poledníku přes 0° na nultém poledníku až po 180° východně od nultého poledníku](../../../../../translated_images/cs/longitude-meridians.ab4ef1c91c064586.webp)

> 🎓 Poledník je pomyslná přímá čára, která vede od severního pólu k jižnímu pólu a tvoří půlkruh.

Zeměpisnou délku bodu změříte tak, že určíte počet stupňů kolem rovníku od nultého poledníku k poledníku procházejícímu daným bodem. Zeměpisná délka se pohybuje od −180°, tedy 180° západní délky, přes 0° na nultém poledníku až po 180°, tedy 180° východní délky. Hodnoty 180° a −180° označují stejný bod, protilehlý poledník neboli 180. poledník. Jde o poledník na opačné straně Země než nultý poledník.

> 💁 Protilehlý poledník si nepleťte s mezinárodní datovou hranicí. Nachází se přibližně na stejném místě, ale nevede po přímce a odchyluje se tak, aby respektovala geopolitické hranice.

✅ Proveďte průzkum: Zkuste zjistit zeměpisnou šířku a délku svého aktuálního místa.

### Stupně, minuty a sekundy versus desetinné stupně

Zeměpisná šířka a délka se tradičně měřily šedesátkovou soustavou, tedy soustavou o základu 60. Používali ji už starověcí Babyloňané, kteří jako první měřili a zaznamenávali čas a vzdálenost. Šedesátkovou soustavu nejspíš používáte každý den, aniž si to uvědomujete – hodinu dělíte na 60 minut a minutu na 60 sekund.

Zeměpisná délka a šířka se měří ve stupních, minutách a sekundách, přičemž jedna minuta je 1/60 stupně a 1 sekunda je 1/60 minuty.

Například na rovníku:

* 1° zeměpisné šířky odpovídá **111,3 kilometru**
* 1 minuta zeměpisné šířky odpovídá 111,3/60 = **1,855 kilometru**
* 1 sekunda zeměpisné šířky odpovídá 1,855/60 = **0,031 kilometru**

Minuta se označuje jednou čárkou a sekunda dvěma čárkami. Například 2 stupně, 17 minut a 43 sekund se zapisují jako 2°17'43". Části sekund se zapisují desetinným číslem; například půl sekundy je 0°0'0,5".

Počítače nepracují v šedesátkové soustavě, a proto se tyto souřadnice při používání dat GPS ve většině počítačových systémů uvádějí v desetinných stupních. Například 2°17'43" je 2,295277. Znak stupně se obvykle vynechává.

Souřadnice bodu se vždy uvádějí jako `latitude, longitude`, takže výše uvedený příklad kampusu společnosti Microsoft na souřadnicích 47.6423109,-122.117198 má:

* zeměpisnou šířku 47.6423109 (47.6423109 stupně severně od rovníku)
* zeměpisnou délku −122.1390293 (122.1390293 stupně západně od nultého poledníku).

![Kampus společnosti Microsoft na souřadnicích 47.6423109,-122.117198](../../../../../translated_images/cs/microsoft-gps-location-world.a321d481b010f6ad.webp)

## Globální polohové systémy (GPS)

Systémy GPS využívají k určení vaší polohy několik družic obíhajících kolem Země. Pravděpodobně jste už systémy GPS použili, aniž byste o tom věděli – například k určení polohy v mapové aplikaci v telefonu, jako jsou Apple Maps nebo Google Maps, ke zjištění polohy vaší jízdy v aplikaci pro objednání přepravy, jako jsou Uber nebo Lyft, nebo při používání satelitní navigace (navigace) ve svém autě.

> 🎓 Družice používané v „satelitní navigaci“ jsou družice GPS!

Systémy GPS fungují tak, že několik družic vysílá signál obsahující jejich aktuální polohu a přesné časové razítko. Signály se vysílají rádiovými vlnami a zachycuje je anténa senzoru GPS. Senzor GPS tyto signály detekuje a pomocí aktuálního času změří, jak dlouho signálu trvala cesta z družice k senzoru. Protože se rádiové vlny šíří konstantní rychlostí, může senzor GPS na základě odeslaného časového razítka vypočítat vzdálenost mezi sebou a družicí. Kombinací údajů o poloze z nejméně tří družic dokáže senzor GPS přesně určit svou polohu na Zemi.

> 💁 Senzory GPS potřebují k detekci rádiových vln antény. Antény zabudované do nákladních automobilů a osobních vozidel s palubním systémem GPS jsou umístěny tak, aby měly dobrý signál, obvykle na čelním skle nebo na střeše. Pokud používáte samostatný systém GPS, například chytrý telefon nebo zařízení IoT, musí mít anténa zabudovaná v systému GPS nebo telefonu jasný výhled na oblohu – například když je zařízení upevněné na čelním skle.

![Na základě vzdálenosti senzoru od několika družic lze vypočítat jeho polohu](../../../../../translated_images/cs/gps-satellites.04acf1148fe25fbf.webp)

Družice GPS obíhají kolem Země a nenacházejí se v pevném bodě nad senzorem, takže údaje o poloze zahrnují kromě zeměpisné šířky a délky také nadmořskou výšku.

Přesnost GPS dříve omezovala americká armáda a byla přibližně 5 metrů. Toto omezení bylo v roce 2000 zrušeno, čímž se umožnila přesnost 30 centimetrů. Této přesnosti však nelze vždy dosáhnout kvůli rušení signálu.

✅ Pokud máte chytrý telefon, otevřete mapovou aplikaci a podívejte se, jak přesně určuje vaši polohu. Telefon může potřebovat chvíli na zachycení signálů z několika družic, aby polohu určil přesněji.

> 💁 Družice obsahují atomové hodiny, které jsou neuvěřitelně přesné, ale jejich čas se každý den odchýlí o 38 mikrosekund (0,0000038 sekundy) ve srovnání s atomovými hodinami na Zemi. Důvodem je zpomalování času při zvyšování rychlosti, jak předpovídají Einsteinovy teorie speciální a obecné relativity – družice se pohybují rychleji než rotace Země. Tato odchylka byla využita k ověření předpovědí speciální a obecné relativity a při navrhování systémů GPS se s ní musí počítat. Čas na družici GPS doslova plyne pomaleji.

Systémy GPS vyvinula a zavedla řada zemí a politických unií, včetně USA, Ruska, Japonska, Indie, EU a Číny. Moderní senzory GPS se mohou připojit k většině těchto systémů, a získat tak polohu rychleji a přesněji.

> 🎓 Skupiny družic v jednotlivých systémech se označují jako konstelace.

## Čtení dat ze senzoru GPS

Většina senzorů GPS odesílá data GPS přes UART.

> ⚠️ O rozhraní UART jste se učili v [projektu 2, lekci 2](../../../2-farm/lessons/2-detect-soil-moisture/README.md#universal-asynchronous-receiver-transmitter-uart). V případě potřeby si tuto lekci znovu projděte.

K získávání dat GPS můžete ve svém zařízení IoT použít senzor GPS.

### Úkol – připojte senzor GPS a čtěte data GPS

Projděte si příslušný návod, ve kterém se dozvíte, jak pomocí zařízení IoT číst data GPS:

* [Arduino – Wio Terminal](wio-terminal-gps-sensor.md)
* [Jednodeskový počítač – Raspberry Pi](pi-gps-sensor.md)
* [Jednodeskový počítač – virtuální zařízení](virtual-device-gps-sensor.md)

## Data GPS NMEA

Po spuštění kódu se ve výstupu zobrazí něco, co může vypadat jako změť nesmyslných znaků. Ve skutečnosti jde o standardní data GPS a všechno v nich má svůj význam.

Senzory GPS vydávají data ve zprávách NMEA podle standardu NMEA 0183. NMEA je zkratka pro [National Marine Electronics Association](https://www.nmea.org), obchodní organizaci se sídlem v USA, která stanovuje standardy komunikace mezi námořními elektronickými zařízeními.

> 💁 Tento standard je proprietární a prodává se za nejméně$2 000 USD, ale dostatek informací o něm je veřejně dostupných, takže většina standardu byla zpětně analyzována a lze ji používat v open source i jiném nekomerčním kódu.

Tyto zprávy jsou textové. Každá zpráva se skládá z *věty* začínající `$` znakem, za kterým následují 2 znaky označující zdroj zprávy (například GP pro americký systém GPS, GN pro GLONASS, ruský systém GPS)a 3 znaky označující typ zprávy. Zbytek zprávy tvoří pole oddělená čárkami a končí znakem nového řádku.

Mezi typy zpráv, které lze přijímat, patří:

| Typ | Popis |
| ---- | ----------- |
| GGA | Údaje o poloze GPS, včetně zeměpisné šířky, zeměpisné délky a nadmořské výšky senzoru GPS a také počtu satelitů v dosahu použitých k výpočtu této polohy. |
| ZDA | Aktuální datum a čas včetně místního časového pásma |
| GSV | Podrobnosti o satelitech v dosahu – definované jako satelity, od nichž může senzor GPS zachytit signál |

> 💁 Data GPS obsahují časová razítka, takže vaše zařízení IoT může v případě potřeby získat čas ze senzoru GPS, místo aby se spoléhalo na server NTP nebo interní hodiny reálného času.

Zpráva GGA obsahuje aktuální polohu ve formátu `(dd)dmm.mmmm` , spolu s jediným znakem označujícím směr. Údaj `d` ve formátu představuje stupně, údaj `m` představuje minuty, přičemž sekundy jsou vyjádřeny jako desetinná část minut. Například 2°17'43" by bylo 217.716666667 – 2 stupně a 17.716666667 minuty.

Znak označující směr může být `N` nebo `S` pro zeměpisnou šířku, kde označuje sever nebo jih, a `E` nebo `W` pro zeměpisnou délku, kde označuje východ nebo západ. Například zeměpisná šířka 2°17'43" by měla jako znak směru `N`, zatímco -2°17'43" by měla jako znak směru `S`.

Například věta NMEA `$GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67`

* Část se zeměpisnou šířkou je `4738.538654,N`, což se převádí na 47.6423109 ve stupních v desetinném zápisu. `4738.538654` je 47.6423109 a směr je `N` (sever), takže jde o kladnou zeměpisnou šířku.

* Část se zeměpisnou délkou je `12208.341758,W`, což se převádí na -122.1390293 ve stupních v desetinném zápisu. `12208.341758` je 122.1390293° a směr je `W` (západ), takže jde o zápornou zeměpisnou délku.

## Dekódování dat ze senzoru GPS

Místo používání nezpracovaných dat NMEA je lepší dekódovat je do užitečnějšího formátu. Existuje několik open source knihoven, které vám pomohou získat užitečná data z nezpracovaných zpráv NMEA.

### Úkol – dekódování dat ze senzoru GPS

Podle příslušného návodu dekódujte data ze senzoru GPS pomocí svého zařízení IoT:

* [Arduino – Wio Terminal](wio-terminal-gps-decode.md)
* [Jednodeskový počítač – Raspberry Pi/Virtuální zařízení IoT](single-board-computer-gps-decode.md)

---

## 🚀 Výzva

Napište vlastní dekodér NMEA! Dokážete napsat vlastní dekodér pro získávání zeměpisné šířky a délky ze zpráv NMEA, místo abyste se při dekódování vět NMEA spoléhali na knihovny třetích stran?

## Kvíz po přednášce

[Kvíz po přednášce](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/22)

## Opakování a samostudium

* Přečtěte si více o geoinformačních souřadnicích na stránce [Geografický souřadnicový systém na Wikipedii](https://wikipedia.org/wiki/Geographic_coordinate_system).
* Více informací o základních polednících na jiných nebeských tělesech než Zemi najdete na stránce [Nultý poledník na Wikipedii](https://wikipedia.org/wiki/Prime_meridian#Prime_meridian_on_other_planetary_bodies)
* Prozkoumejte různé systémy GPS používané vládami a politickými unií různých zemí, například EU, Japonska, Ruska, Indie a USA.

## Zadání

[Prozkoumejte další data GPS](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Prohlášení o omezení odpovědnosti**:
Tento dokument byl přeložen pomocí AI překladatelské služby [Co-op Translator](https://github.com/Azure/co-op-translator). Přestože usilujeme o co největší přesnost, mějte prosím na paměti, že automatizované překlady mohou obsahovat chyby nebo nepřesnosti. Originální dokument v jeho mateřském jazyce by měl být považován za autoritativní zdroj. Pro kritické informace se doporučuje profesionální lidský překlad. Nejsme odpovědní za jakékoli nedorozumění nebo nesprávné interpretace vzniklé použitím tohoto překladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->