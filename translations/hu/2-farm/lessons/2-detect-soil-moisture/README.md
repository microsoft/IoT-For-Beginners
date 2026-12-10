# Talajnedvesség mérése

![Az óra áttekintése vázlatjegyzetben](../../../../../translated_images/hu/lesson-6.3e493b60eee85adc.webp)

> Vázlatjegyzet: [Nitya Narasimhan](https://github.com/nitya). Kattints a képre a nagyobb változat megtekintéséhez.

Ez az óra a következő sorozat részeként hangzott el: [IoT kezdőknek – 2. projekt: Digitális mezőgazdaság](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) a [Microsoft Reactortól](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![Talajnedvesség-érzékelők és digitális mezőgazdaság](https://img.youtube.com/vi/ZzpTu3x4c6M/0.jpg)](https://youtu.be/ZzpTu3x4c6M)

## Óra előtti kvíz

[Óra előtti kvíz](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/11)

## Bevezetés

Az előző órán megvizsgáltuk, hogyan mérhetünk egy környezeti jellemzőt, és hogyan használhatjuk azt a növény növekedésének előrejelzésére. A hőmérséklet szabályozható, de ez költséges, mivel szabályozott környezetet igényel. A növények számára legegyszerűbben szabályozható környezeti tényező a víz – ezt nap mint nap szabályozzák, akár nagyméretű öntözőrendszerekkel, akár a kertjüket locsolókannával öntöző kisgyerekek.

![Egy gyermek megöntöz egy kertet](../../../../../translated_images/hu/child-watering-garden.9a5d3f1bfe6d0d8d.webp)

Ezen az órán megtanulod, hogyan mérhető a talaj nedvességtartalma, a következő órán pedig azt, hogyan vezérelhető egy automatikus öntözőrendszer. Ezen az órán egy harmadik érzékelőt ismerhetsz meg: már használtál fényérzékelőt és hőmérséklet-érzékelőt, most pedig arról is többet tanulsz, hogyan kommunikálnak az érzékelők és a beavatkozók az IoT-eszközökkel. Így jobban megértheted, hogyan küldhet adatokat egy talajnedvesség-érzékelő egy IoT-eszköznek.

Ezen az órán a következőkről lesz szó:

* [Talajnedvesség](#soil-moisture)
* [Az érzékelők kommunikációja az IoT-eszközökkel](#how-sensors-communicate-with-iot-devices)
* [A talaj nedvességtartalmának mérése](#measure-the-moisture-levels-in-soil)
* [Az érzékelő kalibrálása](#sensor-calibration)

## Talajnedvesség

A növényeknek vízre van szükségük a növekedéshez. A növény teljes területén felszívják a vizet, amelynek nagy részét a gyökérzet veszi fel. A növény a vizet három dologra használja:

* [Fotoszintézis](https://wikipedia.org/wiki/Photosynthesis) – a növények víz, szén-dioxid és fény segítségével kémiai reakciót indítanak el, amelynek során szénhidrátok és oxigén keletkezik.
* [Transzspiráció](https://wikipedia.org/wiki/Transpiration) – a növények vizet használnak arra, hogy a levegőből a levelek pórusain keresztül szén-dioxid jusson a növénybe. Ez a folyamat a tápanyagokat is szállítja a növényben, és hűti azt, hasonlóan ahhoz, ahogyan az emberek izzadnak.
* Felépítés – a növényeknek a szerkezetük fenntartásához is vízre van szükségük – 90%-ban vízből állnak (az emberek ezzel szemben csak 60%-ban); a víz pedig feszessé teszi a sejteket. Ha a növény nem jut elegendő vízhez, elhervad, majd végül elpusztul.

![A vizet a növény a gyökerein keresztül szívja fel, majd a víz a növényben továbbjut, és a fotoszintézishez, valamint a növény felépítésének fenntartásához használódik fel](../../../../../translated_images/hu/transpiration.b735aa34e4372e65.webp)

✅ Nézz utána: mennyi víz vész el transzspiráció során?

A gyökérzet a növény termőtalajának nedvességéből veszi fel a vizet. Ha túl kevés a víz a talajban, a növény nem tud elegendő vizet felvenni a növekedéshez; ha viszont túl sok, a gyökerek nem tudnak elegendő, a működésükhöz szükséges oxigént felvenni. Emiatt a gyökerek elhalnak, és a növény nem jut elegendő tápanyaghoz a túléléshez.

A legjobb növekedés eléréséhez a gazdának olyan talajra van szüksége, amely se nem túl nedves, se nem túl száraz. Az IoT-eszközök segíthetnek ebben a talaj nedvességtartalmának mérésével, így a gazda csak akkor öntöz, amikor szükséges.

### A talajnedvesség mérésének módjai

A talaj nedvességtartalmának mérésére többféle érzékelő használható:

* Ellenállásos – az ellenállásos érzékelőnek két, a talajba szúrt szondája van. Az egyik szonda áramot bocsát ki, a másik pedig fogadja. Az érzékelő ezután megméri a talaj ellenállását, vagyis azt, mennyivel csökken az áram erőssége a második szondánál. A víz jól vezeti az elektromosságot, ezért minél több vizet tartalmaz a talaj, annál kisebb az ellenállása.

    ![Ellenállásos talajnedvesség-érzékelő](../../../../../translated_images/hu/resistive-soil-moisture-sensor.728a138a3d109e06.webp)

    > 💁 Ellenállásos talajnedvesség-érzékelőt két fémdarabból, például szögből is készíthetsz. Szúrd le őket egymástól néhány centiméterre, majd multiméterrel mérd meg a köztük lévő ellenállást.

* Kapacitív – a kapacitív nedvességérzékelő azt méri, hogy mennyi elektromos töltés tárolható egy pozitív és egy negatív elektromos lemez között, vagyis [kapacitás](https://wikipedia.org/wiki/Capacitance). A talaj kapacitása a nedvességszint változásával módosul, ez pedig olyan feszültséggé alakítható, amelyet egy IoT-eszköz meg tud mérni. Minél nedvesebb a talaj, annál kisebb a kimenő feszültség.

    ![Kapacitív talajnedvesség-érzékelő](../../../../../translated_images/hu/grove-capacitive-soil-moisture-sensor.e7f0776cce30e78b.webp)

Mindkettő analóg érzékelő, amely feszültséggel jelzi a talaj nedvességtartalmát. Hogyan jut el ez a feszültség a kódodhoz? Mielőtt továbbmennénk ezekkel az érzékelőkkel, nézzük meg, hogyan kommunikálnak az érzékelők és a beavatkozók az IoT-eszközökkel.

## Az érzékelők kommunikációja az IoT-eszközökkel

Eddig ezekben az órákban számos érzékelőről és beavatkozóról tanultál, és ha részt vettél a fizikai hardveres laborfeladatokon, ezek kommunikáltak is az IoT-fejlesztőkészleteddel. De hogyan működik ez a kommunikáció? Hogyan lesz a talajnedvesség-érzékelő által mért ellenállásból olyan szám, amelyet a kódban használhatsz?

A legtöbb érzékelővel és beavatkozóval való kommunikációhoz hardverre és egy kommunikációs protokollra van szükség – vagyis az adatok küldésének és fogadásának pontosan meghatározott módjára. Vegyünk például egy kapacitív talajnedvesség-érzékelőt:

* Hogyan csatlakozik ez az érzékelő az IoT-eszközhöz?
* Ha feszültséget mér, vagyis analóg jelet ad, akkor egy ADC-re lesz szüksége az érték digitális alakra hozásához. Ezt az értéket váltakozó feszültségként küldi, amely 0-kat és 1-eseket jelent – de mennyi ideig tart egy-egy bit küldése?
* Ha az érzékelő digitális értéket ad vissza, az 0-k és 1-esek sorozata lesz; de ebben az esetben is mennyi ideig tart egy-egy bit küldése?
* Ha a feszültség 0,1 másodpercig magas, az egyetlen 1-es bitet jelent, két egymást követő 1-es bitet vagy tízet?
* Hol kezdődik a szám? Vajon `00001101` 25, vagy az első 5 bit az előző érték vége?

A hardver biztosítja a fizikai kapcsolatot, amelyen keresztül az adatok továbbítódnak; a különböző kommunikációs protokollok pedig biztosítják, hogy az adatok megfelelő módon legyenek elküldve vagy fogadva, és így értelmezhetők legyenek.

### Általános célú bemenet/kimenet (GPIO) érintkezők

A GPIO egy sor érintkezőből áll, amelyekkel hardvert csatlakoztathatsz az IoT-eszközhöz. Ezek gyakran elérhetők olyan IoT-fejlesztőkészleteken, mint a Raspberry Pi vagy a Wio Terminal. Az ebben a részben bemutatott különféle kommunikációs protokollokat a GPIO-érintkezőkön keresztül használhatod. Egyes GPIO-érintkezők feszültséget biztosítanak – általában 3,3 V-ot vagy 5 V-ot –, néhány érintkező földelés, mások pedig programból beállíthatók úgy, hogy feszültséget küldjenek (kimenetként), vagy feszültséget fogadjanak (bemenetként).

> 💁 Az elektromos áramkörnek az általad használt áramkörön keresztül össze kell kötnie a feszültséget a földeléssel. A feszültségre úgy gondolhatsz, mint az elem pozitív (+ pólusára) , a földelésre pedig úgy, mint az elem negatív (− pólusára) .

Néhány digitális érzékelővel és beavatkozóval közvetlenül használhatod a GPIO-érintkezőket, ha csak a be- és kikapcsolt értékek számítanak – a bekapcsolt állapotot magasnak, a kikapcsoltat alacsonynak nevezzük. Néhány példa:

* Nyomógomb. A nyomógombot egy 5 V-os érintkező és egy bemenetként beállított érintkező közé csatlakoztathatod. A gomb megnyomásakor az 5 V-os érintkező és a bemeneti érintkező között, a gombon keresztül záródik az áramkör. A kódból leolvashatod a bemeneti érintkező feszültségét; ha az magas, vagyis (5 V) , akkor a gombot megnyomták; ha alacsony, vagyis (0 V) , akkor a gombot nem nyomták meg. Ne feledd, hogy magát a feszültséget nem olvassuk le; helyette 1-es vagy 0-s digitális jelet kapunk attól függően, hogy a feszültség egy küszöbérték felett van-e.

    ![A gombhoz 5 voltos feszültség érkezik. Megnyomás nélkül 0 voltot, azaz 0-t ad vissza; megnyomva 5 voltot, azaz 1-et ad vissza](../../../../../translated_images/hu/button-with-digital.3749edea8eb885af.webp)

* LED. A LED-et egy kimeneti érintkező és egy földelési érintkező közé csatlakoztathatod (ellenállással, különben kiég a LED). A kódból magasra állíthatod a kimeneti érintkezőt, ekkor 3,3 V-ot küld. Így áramkör jön létre a 3,3 V-os érintkező, a LED és a földelési érintkező között. A LED világítani fog.

    ![A LED 0-s jelet kap (3,3 V)-ot, amitől világítani kezd. Ha 0-s jelet kap, vagyis (0 V)-ot, a LED nem világít.](../../../../../translated_images/hu/led-digital-control.13b9be14077ea49f.webp)

Fejlettebb érzékelők esetén a GPIO-érintkezőkkel közvetlenül küldhetsz és fogadhatsz digitális adatokat digitális érzékelőkkel és beavatkozókkal, vagy ADC-kkel és DAC-kkal felszerelt vezérlőpaneleken keresztül kommunikálhatsz analóg érzékelőkkel és beavatkozókkal.

> 💁 Ha Raspberry Pi-t használsz ezekhez a laborfeladatokhoz, a Grove Base Hat hardvere átalakítja az analóg érzékelőjelet digitálissá, hogy GPIO-n keresztül továbbíthasd.

✅ Ha GPIO-érintkezőkkel rendelkező IoT-eszközöd van, keresd meg ezeket az érintkezőket, és keress egy ábrát arról, hogy melyik szolgál feszültségellátásra, földelésre vagy programozható bemenetként/kimenetként.

### Analóg érintkezők

Egyes eszközök, például az Arduino-eszközök analóg érintkezőket biztosítanak. Ezek a GPIO-érintkezőkhöz hasonlítanak, de a digitális jel mellett ADC-vel is rendelkeznek, amely a feszültségtartományokat számértékké alakítja. Az ADC felbontása általában 10 bites, vagyis a feszültségeket 0 és 1023 közötti értékké alakítja.

Például egy 3,3 V-os panelen, ha az érzékelő 3,3 V-ot ad vissza, a visszaadott érték 1023 lesz. Ha a visszaadott feszültség 1,65 V, az érték 511 lesz.

![A talajnedvesség-érzékelő 3,3 V-os jelet kap, és 1,65 V-ot, vagyis 511-es értéket ad vissza](../../../../../translated_images/hu/analog-sensor-voltage.3b6f315392247399.webp)

> 💁 A 3. leckében, az éjszakai fény feladatban a fényérzékelő 0 és 1023 közötti értéket adott vissza. Wio Terminal használatakor az érzékelő egy analóg érintkezőhöz csatlakozott. Raspberry Pi használatakor pedig az érzékelő a GPIO-érintkezőkön keresztüli kommunikációhoz beépített ADC-vel rendelkező alaplapi kiegészítő egyik analóg érintkezőjéhez csatlakozott. A virtuális eszköz 0 és 1023 közötti érték küldésére volt beállítva, az analóg érintkező működésének szimulálására.

A talajnedvesség-érzékelők feszültséggel dolgoznak, ezért analóg érintkezőket használnak, és 0 és 1023 közötti értékeket adnak.

### I²C (Inter Integrated Circuit)  (I<sup>2</sup>C)

I<sup>2</sup>C, kiejtése *I-négyzete-C*, egy többvezérlős, többperifériás protokoll, amelyben bármely csatlakoztatott eszköz lehet vezérlő vagy periféria, és az I<sup>2</sup>C buszon (egy adatátviteli rendszert jelölő név, amely adatokat továbbít). Az adatok címzett csomagokként kerülnek továbbításra; minden csomag tartalmazza annak a csatlakoztatott eszköznek a címét, amelynek szól.

> 💁 Ezt a modellt korábban master/slave modellnek nevezték; ezeket a kifejezéseket azonban a rabszolgasággal való kapcsolatuk miatt elhagyják. A [Open Source Hardware Association a controller/peripheral elnevezéseket fogadta el](https://www.oshwa.org/a-resolution-to-redefine-spi-signal-names/), de a régi elnevezésekkel még találkozhatsz.

Az eszközöknek van egy címük, amelyet az I<sup>2</sup>C buszhoz való csatlakozáskor használnak; ez a cím általában rögzítve van az eszközben. Például a Seeed minden Grove-érzékelőtípusának ugyanaz a címe, így az összes fényérzékelő címe megegyezik, ahogy az összes nyomógombé is, de ez utóbbi eltér a fényérzékelők címétől. Egyes eszközök címét meg lehet változtatni az átkötők beállításával vagy érintkezők összeforrasztásával.

Az I<sup>2</sup>C busz 2 fő vezetékből és 2 tápvezetékből áll:

| Vezeték | Név | Leírás |
| ---- | --------- | ----------- |
| SDA | Soros adat | Ezen a vezetéken keresztül küldenek adatokat az eszközök egymás között. |
| SCL | Soros órajel | Ezen a vezetéken a vezérlő által beállított frekvenciájú órajel érkezik. |
| VCC | Közös tápfeszültség | Az eszközök tápellátása. Az SDA- és SCL-vezetékhez csatlakozik, és felhúzó ellenálláson keresztül biztosítja az eszközök tápellátását. Az ellenállás kikapcsolja a jelet, ha egyetlen eszköz sem vezérlő. |
| GND | Földelés | Ez biztosítja az elektromos áramkör közös földelését. |

![I²C busz, amelyen 3 eszköz csatlakozik az SDA- és SCL-vezetékhez, közös földvezetéket használva](../../../../../translated_images/hu/i2c.83da845dde02256b.webp)

Az adatküldéshez az egyik eszköz indítófeltételt küld, jelezve, hogy készen áll az adatküldésre. Ekkor ez lesz a vezérlő. A vezérlő ezután elküldi annak az eszköznek a címét, amellyel kommunikálni szeretne, valamint azt, hogy adatot kíván olvasni vagy írni. Az adatok továbbítása után a vezérlő leállítófeltételt küld annak jelzésére, hogy befejezte a műveletet. Ezután egy másik eszköz is vezérlővé válhat, és adatokat küldhet vagy fogadhat.

Az I<sup>2</sup>C sebessége korlátozott; 3 különböző üzemmódban, rögzített sebességgel működik. A leggyorsabb a High Speed mód, amelynek maximális sebessége 3,4 Mbps (megabit másodpercenként), bár nagyon kevés eszköz támogatja ezt a sebességet. A Raspberry Pi például legfeljebb 400 Kbps sebességű Fast Mode módban működik (kilobit másodpercenként). A Standard Mode sebessége 100 Kbps.

> 💁 Ha IoT-hardverként Grove Base hattal ellátott Raspberry Pi-t használsz, számos I<sup>2</sup>C-aljzatot találsz a lapon, amelyekkel I<sup>2</sup>C-érzékelőkkel kommunikálhatsz. Az analóg Grove-érzékelők is I<sup>2</sup>C-t használnak egy ADC-vel, hogy az analóg értékeket digitális adatként küldjék el, ezért az általad használt fényérzékelő egy analóg tűt szimulált, az értéket pedig I<sup>2</sup>C-n keresztül küldte el, mivel a Raspberry Pi csak digitális tűket támogat.

### Aszinkron univerzális adó-vevő (UART)

Az UART olyan fizikai áramkört használ, amely lehetővé teszi két eszköz kommunikációját. Mindkét eszköznek 2 kommunikációs tűje van – egy adó (Tx) és egy vevő (Rx); az első eszköz Tx tűje a második eszköz Rx tűjéhez csatlakozik, a második eszköz Tx tűje pedig az első eszköz Rx tűjéhez. Ez lehetővé teszi az adatok mindkét irányban történő küldését.

* Az 1. eszköz adatot küld a Tx tűjéről, amelyet a 2. eszköz az Rx tűjén fogad
* Az 1. eszköz az Rx tűjén fogadja a 2. eszköz Tx tűjéről küldött adatokat

![UART, ahol az egyik chip Tx tűje a másik Rx tűjéhez csatlakozik, és fordítva](../../../../../translated_images/hu/uart.d0dbd3fb9e3728c6.webp)

> 🎓 Az adatokat egyszerre egy bit küldi, ezt *soros* kommunikációnak nevezik. A legtöbb operációs rendszernek és mikrokontrollernek van *soros portja*, vagyis olyan csatlakozása, amely képes soros adatokat küldeni és fogadni, és amelyet a kódod is használhat.

Az UART-eszközöknek van egy [baudsebességük](https://wikipedia.org/wiki/Symbol_rate) (más néven szimbólumsebességük), amely az adatküldés és -fogadás sebessége bit per másodpercben. Gyakori baudsebesség a 9 600, ami azt jelenti, hogy másodpercenként 9 600 adatbitet (0-t és 1-est) küldenek.

Az UART kezdő- és záróbitet használ – vagyis küld egy kezdőbitet annak jelzésére, hogy adatbájt (8 bit) küldésére készül, majd egy záróbitet, miután elküldte a 8 bitet.

Az UART sebessége a hardvertől függ, de még a leggyorsabb megvalósítások sem haladják meg a 6,5 Mbps-ot (megabit/másodperc, azaz másodpercenként több millió elküldött bit, 0 vagy 1).

Az UART-ot GPIO-tűkön keresztül is használhatod – beállíthatsz egy tűt Tx-ként, egy másikat pedig Rx-ként, majd ezeket csatlakoztathatod egy másik eszközhöz.

> 💁 Ha IoT-hardverként Grove Base hattal ellátott Raspberry Pi-t használsz, egy UART-aljzatot is találsz a lapon, amellyel az UART-protokollt használó érzékelőkkel kommunikálhatsz.

### Soros perifériás interfész (SPI)

Az SPI-t rövid távolságú kommunikációra tervezték, például arra, hogy egy mikrokontroller egy tárolóeszközzel, például flash memóriával kommunikáljon. Egy vezérlő/periféria modellre épül: egyetlen vezérlő (általában az IoT-eszköz processzora) több perifériával kommunikál. A vezérlő mindent irányít: kiválaszt egy perifériát, majd adatot küld vagy kér le.

> 💁 Az I<sup>2</sup>C-hez hasonlóan a vezérlő és a periféria kifejezések nemrégiben változtak, ezért előfordulhat, hogy még mindig a régebbi elnevezésekkel találkozol.

Az SPI-vezérlők 3 vezetéket használnak, perifériánként pedig 1 további vezetéket. A perifériák 4 vezetéket használnak. Ezek a vezetékek:

| Vezeték | Név | Leírás |
| ---- | --------- | ----------- |
| COPI | Vezérlő kimenete, periféria bemenete | Ezen a vezetéken a vezérlőtől a perifériához küldhetők adatok. |
| CIPO | Vezérlő bemenete, periféria kimenete | Ezen a vezetéken a perifériától a vezérlőhöz küldhetők adatok. |
| SCLK | Soros órajel | Ezen a vezetéken a vezérlő által beállított frekvenciájú órajel érkezik. |
| CS   | Chipkiválasztás | A vezérlőnek több vezetéke van, perifériánként egy; mindegyik vezeték a megfelelő periféria CS-vezetékéhez csatlakozik. |

![SPI egy vezérlővel és két perifériával](../../../../../translated_images/hu/spi.297431d6f98b386b.webp)

A CS-vezeték egy periféria egyidejű aktiválására szolgál; a kommunikáció a COPI- és CIPO-vezetékeken történik. Amikor a vezérlőnek perifériát kell váltania, deaktiválja az aktuálisan aktív perifériához csatlakozó CS-vezetéket, majd aktiválja annak a perifériának a vezetékét, amellyel ezután kommunikálni szeretne.

Az SPI *teljes duplex*, vagyis a vezérlő ugyanazzal a perifériával egy időben küldhet és fogadhat adatokat a COPI- és CIPO-vezetékeken. Az SPI az SCLK-vezetéken küldött órajelet használja az eszközök szinkronizálására, így az UART-on keresztüli közvetlen küldéssel ellentétben nincs szükség kezdő- és záróbitre.

Az SPI-nek nincsenek meghatározott sebességkorlátai; a megvalósítások gyakran másodpercenként több megabájtnyi adatot is képesek továbbítani.

Az IoT-fejlesztői készletek gyakran támogatják az SPI-t a GPIO-tűk egy részén keresztül. Például Raspberry Pi-n a 19., 21., 23., 24. és 26. GPIO-tűt használhatod SPI-hez.

### Vezeték nélküli kapcsolat

Egyes érzékelők szabványos vezeték nélküli protokollokon keresztül is kommunikálhatnak, például Bluetooth-on (főként Bluetooth Low Energy, vagy BLE), LoRaWAN-on (egy alacsony energiaigényű hálózati protokoll nagy hatótávolságú kommunikációhoz) vagy Wi-Fi-n. Ezek lehetővé teszik olyan távoli érzékelők használatát, amelyek nincsenek fizikailag IoT-eszközhöz csatlakoztatva.

Erre példa a kereskedelmi forgalomban kapható talajnedvesség-érzékelő. Ezek mérik a talaj nedvességtartalmát egy mezőn, majd az adatokat LoRaWAN-on keresztül elküldik egy központi eszköznek, amely feldolgozza az adatokat, vagy továbbítja azokat az internetre. Ez lehetővé teszi, hogy az érzékelő távol legyen az adatokat kezelő IoT-eszköztől, így csökken az energiafogyasztás, valamint nincs szükség kiterjedt Wi-Fi-hálózatokra vagy hosszú kábelekre.

A BLE népszerű a fejlett érzékelők, például a csuklón viselt fitneszkövetők esetében. Ezek több érzékelőt kombinálnak, és BLE-n keresztül egy IoT-eszközre, például a telefonodra küldik az érzékelők adatait.

✅ Van nálad, az otthonodban vagy az iskoládban Bluetooth-érzékelő? Ilyen lehet például a hőmérséklet-érzékelő, a jelenlétérzékelő, az eszközkövető vagy a fitneszeszköz.

A kereskedelmi eszközök csatlakoztatásának egyik népszerű módja a Zigbee. A Zigbee Wi-Fi segítségével alakít ki mesh-hálózatokat az eszközök között: minden eszköz a lehető legtöbb közeli eszközhöz csatlakozik, így sok kapcsolat jön létre, mint egy pókhálóban. Amikor egy eszköz üzenetet szeretne küldeni az internetre, elküldheti azt a legközelebbi eszközöknek, amelyek továbbítják más közeli eszközöknek, és így tovább, amíg el nem jut egy koordinátorhoz, amely elküldheti az internetre.

> 🐝 A Zigbee elnevezés a mézelő méhek kaptárba való visszatérésük utáni riszáló táncára utal.

## A talaj nedvességtartalmának mérése

A talaj nedvességtartalmát talajnedvesség-érzékelővel, IoT-eszközzel és egy szobanövénnyel vagy egy közeli talajfolttal mérheted.

### Feladat – talajnedvesség mérése

A talajnedvesség IoT-eszközzel történő méréséhez kövesd a megfelelő útmutatót:

* [Arduino – Wio Terminal](wio-terminal-soil-moisture.md)
* [Egykártyás számítógép – Raspberry Pi](pi-soil-moisture.md)
* [Egykártyás számítógép – virtuális eszköz](virtual-device-soil-moisture.md)

## Érzékelőkalibrálás

Az érzékelők olyan elektromos tulajdonságok mérésén alapulnak, mint az ellenállás vagy a kapacitás.

> 🎓 Az ohmban (Ω) mért ellenállás azt mutatja meg, mekkora akadályt jelent valami az elektromos áram útjában. Amikor egy anyagra feszültséget kapcsolunk, az azon áthaladó áram mennyisége az anyag ellenállásától függ. További információt a [Wikipedia elektromos ellenállásról szóló oldalán](https://wikipedia.org/wiki/Electrical_resistance_and_conductance) találsz.

> 🎓 A faradban (F) mért kapacitás egy alkatrész vagy áramkör elektromosenergia-gyűjtő és -tároló képessége. További információt a kapacitásról a [Wikipedia kapacitásról szóló oldalán](https://wikipedia.org/wiki/Capacitance) találsz.

Ezek a mérések nem mindig hasznosak – képzelj el egy hőmérséklet-érzékelőt, amely 22,5 kΩ-os értéket ad! Ehelyett a mért értéket kalibrálással kell hasznos mértékegységre átváltani – vagyis a mért értékeket a mért mennyiséghez kell igazítani, hogy az új méréseket a megfelelő mértékegységre lehessen átváltani.

Egyes érzékelőket előre kalibrálnak. Például az előző leckében használt hőmérséklet-érzékelőt már úgy kalibrálták, hogy °C-ban adja vissza a hőmérsékletet. A gyárban az elsőként elkészített érzékelőt különböző, ismert hőmérsékleteknek teszik ki, és megmérik az ellenállását. Ezt használják fel egy olyan számítási módszer kidolgozásához, amely a Ω-ban (az ellenállás mértékegységében) mért értéket °C-ra tudja átváltani.

> 💁 Az ellenállás hőmérsékletből történő kiszámítására szolgáló képletet [Steinhart–Hart-egyenletnek](https://wikipedia.org/wiki/Steinhart–Hart_equation) nevezik.

### Talajnedvesség-érzékelő kalibrálása

A talajnedvességet gravimetrikus vagy térfogati víztartalomként mérik.

* A gravimetrikus érték a megmért talajtömegegységben lévő víz tömege, vagyis a száraz talaj kilogrammjára jutó víz kilogrammjainak száma
* A térfogati érték a megmért talajtérfogategységben lévő víz térfogata, vagyis a száraz talaj köbméterére jutó víz köbmétereinek száma

> 🇺🇸 Az amerikaiak a mértékegységek egységessége miatt kilogramm helyett fontban, illetve köbméter helyett köblábban is megadhatják ezeket az értékeket.

A talajnedvesség-érzékelők elektromos ellenállást vagy kapacitást mérnek – ezek nemcsak a talaj nedvességtartalmától, hanem a talaj típusától is függenek, mivel a talaj összetevői megváltoztathatják annak elektromos tulajdonságait. Ideális esetben az érzékelőket kalibrálni kell – vagyis az érzékelő méréseit össze kell hasonlítani a tudományosabb módszerrel kapott értékekkel. Például egy laboratórium évente néhány alkalommal vett minták alapján kiszámíthatja egy adott mező gravimetrikus talajnedvességét, majd ezeket az értékeket felhasználhatja az érzékelő kalibrálására, az érzékelő által mért értéket a gravimetrikus talajnedvességhez igazítva.

![A feszültség és a talaj nedvességtartalmának grafikonja](../../../../../translated_images/hu/soil-moisture-to-voltage.df86d80cda158700.webp)

A fenti grafikon azt mutatja be, hogyan kell kalibrálni egy érzékelőt. A feszültséget egy talajmintán mérik meg, amelyet aztán laboratóriumban is megvizsgálnak úgy, hogy összehasonlítják a nedves és a száraz tömeget (a nedves tömeg megmérése után kemencében kiszárítják, majd megmérik a száraz tömeget). Néhány mérés után az értékek grafikonra vihetők, és egy egyenes illeszthető a pontokra. Ezután ez az egyenes használható arra, hogy az IoT-eszköz által mért talajnedvesség-érzékelő-értékeket tényleges talajnedvesség-mérésekké alakítsuk.

💁 Az ellenállásos talajnedvesség-érzékelőknél a feszültség a talaj nedvességtartalmának növekedésével nő. A kapacitív talajnedvesség-érzékelőknél a feszültség a talaj nedvességtartalmának növekedésével csökken, ezért ezek grafikonja nem felfelé, hanem lefelé ível.

![A grafikonból interpolált talajnedvesség-érték](../../../../../translated_images/hu/soil-moisture-to-voltage-with-reading.681cb3e1f8b68caf.webp)

A fenti grafikon egy talajnedvesség-érzékelő feszültségértékét mutatja; ezt a grafikonon látható egyenesig követve kiszámítható a tényleges talajnedvesség.

Ezzel a módszerrel a gazdának csak néhány laboratóriumi mérést kell elvégeznie a mezőn, majd IoT-eszközökkel mérheti a talaj nedvességtartalmát – így jelentősen lerövidül a mérések elvégzéséhez szükséges idő.

---

## 🚀 Kihívás

Az ellenállásos és a kapacitív talajnedvesség-érzékelők számos tulajdonságban különböznek. Mik ezek a különbségek, és melyik típus (ha van ilyen) a legjobb választás egy gazda számára? Változik-e a válasz a fejlődő és a fejlett országok között?

## Lecke utáni kvíz

[Lecke utáni kvíz](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/12)

## Áttekintés és önálló tanulás

Olvass utána az érzékelők és működtetők által használt hardvereknek és protokolloknak:

* [A GPIO Wikipedia-oldala](https://wikipedia.org/wiki/General-purpose_input/output)
* [Az UART Wikipedia-oldala](https://wikipedia.org/wiki/Universal_asynchronous_receiver-transmitter)
* [Az SPI Wikipedia-oldala](https://wikipedia.org/wiki/Serial_Peripheral_Interface)
* [Az I<sup>2</sup>C Wikipedia-oldala](https://wikipedia.org/wiki/I²C)
* [A Zigbee Wikipedia-oldala](https://wikipedia.org/wiki/Zigbee)

## Feladat

[Kalibráld az érzékelődet](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->