# Növények növekedésének előrejelzése IoT segítségével

![Az óra vázlatos áttekintése](../../../../../translated_images/hu/lesson-5.42b234299279d263.webp)

> Az ábrát készítette: [Nitya Narasimhan](https://github.com/nitya). Kattints a képre a nagyobb változat megtekintéséhez.

## Óra előtti kvíz

[Óra előtti kvíz](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/9)

## Bevezetés

A növényeknek bizonyos dolgokra van szükségük a növekedéshez: vízre, szén-dioxidra, tápanyagokra, fényre és melegre. Ezen az órán megtanulod, hogyan számíthatod ki a növények növekedési és érési ütemét a levegő hőmérsékletének mérésével.

Ezen az órán a következőkről lesz szó:

* [Digitális mezőgazdaság](#digital-agriculture)
* [Miért fontos a hőmérséklet a gazdálkodásban?](#why-is-temperature-important-when-farming)
* [Környezeti hőmérséklet mérése](#measure-ambient-temperature)
* [Növekedési foknapok (GDD)](#growing-degree-days)
* [A GDD kiszámítása hőmérséklet-érzékelő adatai alapján](#calculate-gdd-using-temperature-sensor-data)

## Digitális mezőgazdaság

A digitális mezőgazdaság átalakítja a gazdálkodást: olyan eszközöket használ, amelyek adatokat gyűjtenek, tárolnak és elemeznek a mezőgazdaságból. Jelenleg a Világgazdasági Fórum által „negyedik ipari forradalomnak” nevezett időszakban élünk, a digitális mezőgazdaság térnyerését pedig „negyedik mezőgazdasági forradalomnak”, azaz „Mezőgazdaság 4.0”-nak nevezték el.

> 🎓 A digitális mezőgazdaság fogalma a teljes „agrár-élelmiszeripari értékláncot” is magában foglalja, vagyis a gazdaságtól az asztalig tartó teljes folyamatot. Ide tartozik a termény minőségének nyomon követése a szállítás és feldolgozás során, a raktározási és e-kereskedelmi rendszerek, sőt még a traktorkölcsönző alkalmazások is!

Ezek a változások lehetővé teszik a gazdálkodók számára, hogy növeljék a terméshozamot, kevesebb műtrágyát és növényvédő szert használjanak, valamint hatékonyabban öntözzenek. Bár elsősorban a gazdagabb országokban alkalmazzák őket, az érzékelők és más eszközök ára fokozatosan csökken, így a fejlődő országokban is egyre elérhetőbbé válnak.

A digitális mezőgazdaság által lehetővé tett módszerek közé tartoznak:

* Hőmérsékletmérés – a hőmérséklet mérésével a gazdálkodók előre jelezhetik a növények növekedését és érését.
* Automatizált öntözés – a talaj nedvességtartalmának mérése és az öntözőrendszer bekapcsolása, amikor a talaj túl száraz, ahelyett, hogy időzítve öntöznénk. Az időzített öntözés miatt a növények túl kevés vizet kaphatnak egy forró, száraz időszakban, vagy túlöntözhetők eső idején. Ha csak akkor öntöznek, amikor a talajnak szüksége van rá, a gazdálkodók optimalizálhatják a vízfelhasználást.
* Kártevők elleni védekezés – a gazdálkodók automatizált robotokra vagy drónokra szerelt kamerákkal ellenőrizhetik a kártevőket, majd csak ott alkalmazhatnak növényvédő szereket, ahol szükséges. Így csökkenthető a felhasznált növényvédő szerek mennyisége és a helyi vízkészletekbe jutó vegyszermennyiség.

✅ Nézz utána! Milyen más módszerekkel növelik a mezőgazdasági terméshozamot?

> 🎓 A „precíziós mezőgazdaság” kifejezés a növények megfigyelését, mérését és az ezek alapján történő beavatkozást jelenti táblánként, sőt akár egy-egy tábla különböző részein is. Ide tartozik a víz-, tápanyag- és kártevőszintek mérése, valamint a pontos beavatkozás, például a tábla egy kis részének öntözése.

## Miért fontos a hőmérséklet a gazdálkodásban?

A növényekről tanulva a legtöbb diák megtanulja, hogy vízre, fényre, szén-dioxidra (CO<sub>2</sub>) és tápanyagokra van szükségük. A növényeknek a növekedéshez melegre is szükségük van – ezért virágoznak tavasszal a hőmérséklet emelkedésével, ezért bújhatnak elő korán a hóvirágok vagy a nárciszok egy rövid meleg időszak hatására, és ezért olyan hatékonyak a melegágyak és az üvegházak a növénytermesztésben.

> 🎓 A melegágyak és az üvegházak hasonló célt szolgálnak, de van egy fontos különbség köztük. A melegágyakban mesterségesen fűtenek, így a gazdálkodók pontosabban szabályozhatják a hőmérsékletet. Az üvegházak a nap melegét használják, és általában csak az ablakokkal vagy más nyílásokkal lehet kiengedni a meleget.

A növényeknek van egy alap- vagy minimális hőmérsékletük, egy optimális hőmérsékletük és egy maximális hőmérsékletük, amelyek mindegyike a napi átlaghőmérsékleten alapul.

* Alaphőmérséklet – a növény növekedéséhez szükséges minimális napi átlaghőmérséklet.
* Optimális hőmérséklet – az a legmegfelelőbb napi átlaghőmérséklet, amely mellett a legnagyobb a növekedés.
* Maximális hőmérséklet – az a legmagasabb hőmérséklet, amelyet a növény elvisel. E fölött a növény leállítja a növekedését, hogy vizet takarítson meg és életben maradjon.

> 💁 Ezek átlaghőmérsékletek, amelyeket a nappali és éjszakai hőmérséklet átlagolásával számítanak ki. A növényeknek nappal és éjszaka eltérő hőmérsékletre is szükségük van ahhoz, hogy hatékonyabban fotoszintetizáljanak, és éjszaka energiát takarítsanak meg.

Minden növényfajnak más az alap-, az optimális és a maximális hőmérséklete. Ezért virulnak egyes növények a forró, mások pedig a hidegebb országokban.

✅ Nézz utána! Próbáld megkeresni a kertedben, az iskoládban vagy a helyi parkban található növények alaphőmérsékletét.

![Grafikon, amelyen a növekedési ütem a hőmérséklet emelkedésével nő, majd a túl magas hőmérséklet hatására csökken](../../../../../translated_images/hu/plant-growth-temp-graph.c6d69c9478e6ca83.webp)

A fenti grafikon a növekedési ütem és a hőmérséklet közötti kapcsolat egy példáját mutatja. Az alaphőmérséklet alatt nincs növekedés. A növekedési ütem az optimális hőmérsékletig emelkedik, majd a csúcs elérése után csökken. A maximális hőmérsékleten a növekedés leáll.

A grafikon alakja növényfajonként eltér. Egyeseknél az optimális hőmérséklet fölött meredekebb a csökkenés, másoknál pedig lassabb az emelkedés az alap- és az optimális hőmérséklet között.

> 💁 Ahhoz, hogy a gazdálkodó a lehető legjobb növekedést érje el, ismernie kell a három hőmérsékleti értéket, és értenie kell az általa termesztett növények grafikonjainak alakját.

Ha a gazdálkodó szabályozni tudja a hőmérsékletet, például egy kereskedelmi melegágyban, optimalizálhatja a körülményeket a növényei számára. Egy paradicsomot termesztő kereskedelmi melegágyban például nappal körülbelül 25 °C-ra, éjszaka pedig 20 °C-ra állítják a hőmérsékletet a leggyorsabb növekedés érdekében.

> 🍅 E hőmérsékletek mesterséges megvilágítással, műtrágyákkal és szabályozott CO<sub>2</sub> -szinttel való kombinálásával a kereskedelmi termesztők egész évben nevelhetnek és betakaríthatnak növényeket.

## Környezeti hőmérséklet mérése

A környezeti hőmérséklet mérésére hőmérséklet-érzékelők használhatók IoT-eszközökkel.

### Feladat – hőmérséklet mérése

A hőmérséklet IoT-eszközzel történő megfigyeléséhez végezd el a megfelelő útmutató lépéseit:

* [Arduino – Wio Terminal](wio-terminal-temp.md)
* [Egykártyás számítógép – Raspberry Pi](pi-temp.md)
* [Egykártyás számítógép – virtuális eszköz](virtual-device-temp.md)

## Növekedési foknapok

A növekedési foknapok (más néven növekedési hőegységek) a növények hőmérséklet alapján történő növekedésének mérésére szolgálnak. Ha feltételezzük, hogy a növénynek elegendő víz, tápanyag és CO<sub>2</sub>áll rendelkezésére, a növekedési ütemet a hőmérséklet határozza meg.

A növekedési foknapokat (GDD) naponta számítják ki: az adott nap Celsius-fokban mért átlaghőmérsékletéből kivonják a növény alaphőmérsékletét, feltéve, hogy az átlaghőmérséklet meghaladja azt. Minden növénynek meghatározott számú GDD-re van szüksége a növekedéshez, a virágzáshoz, a termésképzéshez és a termés beéréséhez. Minél több GDD gyűlik össze naponta, annál gyorsabban nő a növény.

> 🇺🇸 Az amerikaiak Fahrenheit-fokkal is kiszámíthatják a növekedési foknapokat. 5 GDD<sup>C</sup> (Celsius-fokban számított növekedési foknap) 9 GDD-nek felel meg<sup>F</sup> (Fahrenheit-fokban számított növekedési foknap).

A GDD teljes képlete kissé bonyolult, de létezik egy egyszerűsített egyenlet, amelyet gyakran jó közelítésként használnak:

![GDD = (T max + T min) osztva 2-vel, majd kivonva belőle T base](../../../../../translated_images/hu/gdd-calculation.79b3660f9c5757aa.webp)

* **GDD** – a növekedési foknapok száma
* **T<sub>max</sub>** – a napi maximális hőmérséklet Celsius-fokban
* **T<sub>min</sub>** – a napi minimális hőmérséklet Celsius-fokban
* **T<sub>base</sub>** – a növény alaphőmérséklete Celsius-fokban

> 💁 A képletnek vannak olyan változatai is, amelyek figyelembe veszik, ha T<sub>max</sub> 30 °C fölött van, vagy T<sub>min</sub> T<sub>base</sub>alatt van, de ezeket most figyelmen kívül hagyjuk.

### Példa – kukorica/Kukorica 🌽

A kukorica fajtától függően (vagyis a tengeri) 800–2700 GDD-t igényel az éréshez, az alaphőmérséklete pedig 10 °C.

Az alaphőmérsékletet meghaladó első napon a következő hőmérsékleteket mérték:

| Mérés | Hőmérséklet °C |
| :---------- | :-----: |
| Maximum     | 16      |
| Minimum     | 12      |

Helyettesítsük be ezeket az értékeket a számításba:

* T<sub>max</sub> = 16
* T<sub>min</sub> = 12
* T<sub>base</sub> = 10

Így a következő számítást kapjuk:

![GDD = (16 + 12) osztva 2-vel, majd kivonva belőle 10-et; az eredmény 4](../../../../../translated_images/hu/gdd-calculation-corn.64a58b7a7afcd0df.webp)

A kukorica ezen a napon 4 GDD-t kapott. Ha olyan kukoricafajtát veszünk, amelynek 800 GDD-napra van szüksége az éréshez, akkor még 796 GDD-re lesz szüksége az érésig.

✅ Nézz utána! Próbáld megkeresni a kertedben, az iskoládban vagy a helyi parkban található növények éréséhez vagy terméshozásához szükséges GDD-értéket.

## A GDD kiszámítása hőmérséklet-érzékelő adatai alapján

A növények nem meghatározott dátumok szerint nőnek – például nem ültethetsz el egy magot úgy, hogy biztosan tudd, pontosan 100 nap múlva terem majd a növény. Gazdálkodóként ehelyett nagyjából megbecsülheted, mennyi idő alatt nő meg egy növény, majd naponta ellenőrizheted, hogy beérett-e a termés.

Ez egy nagy gazdaságban jelentős többletmunkát jelent, és fennáll a veszélye, hogy a gazdálkodó nem veszi észre, ha a termés váratlanul korán beérik. A hőmérséklet mérésével kiszámítható, hogy a növény mennyi GDD-t kapott, így csak a várható érés közeledtével kell ellenőrizni.

Egy IoT-eszközzel gyűjtött hőmérsékleti adatok alapján a gazdálkodó automatikus értesítést kaphat, amikor a növények közel járnak az éréshez. Ennek egy tipikus felépítése, hogy az IoT-eszközök mérik a hőmérsékletet, majd MQTT-hez hasonló megoldással közzéteszik ezeket a telemetriai adatokat az interneten. Ezután a szerveroldali kód figyeli és elmenti az adatokat valahová, például egy adatbázisba. Így az adatok később elemezhetők, például egy éjszakai feladat kiszámíthatja az aznapi GDD-t, összesítheti az egyes növények addig felhalmozott GDD-értékét, és riasztást küldhet, ha valamelyik növény közel jár az éréshez.

![A telemetriai adatok egy szerverre kerülnek, majd adatbázisba mentődnek](../../../../../translated_images/hu/save-telemetry-database.ddc9c6bea0c5ba39.webp)

A szerveroldali kód további információkkal is kiegészítheti az adatokat. Az IoT-eszköz például közzétehet egy azonosítót, amely jelzi, melyik eszközről van szó. A szerveroldali kód ez alapján megkeresheti az eszköz helyét és az általa megfigyelt növényeket. Alapadatokat, például az aktuális időt is hozzáadhatja, mivel egyes IoT-eszközök nem rendelkeznek a pontos idő nyomon követéséhez szükséges hardverrel, vagy további kód kell ahhoz, hogy az internetről lekérjék az aktuális időt.

✅ Szerinted miért lehet eltérő a hőmérséklet a különböző földeken?

### Feladat – hőmérsékleti adatok közzététele

Az IoT-eszközöddel MQTT-n keresztül történő hőmérsékletiadat-közzétételhez és későbbi elemzésükhöz végezd el a megfelelő útmutató lépéseit:

* [Arduino – Wio Terminal](wio-terminal-temp-publish.md)
* [Egykártyás számítógép – Raspberry Pi/Virtuális IoT-eszköz](single-board-computer-temp-publish.md)

### Feladat – a hőmérsékleti adatok rögzítése és tárolása

Miután az IoT-eszköz telemetriai adatokat tesz közzé, megírható a szerveroldali kód, amely feliratkozik ezekre az adatokra és eltárolja őket. Adatbázis helyett a szerveroldali kód vesszővel elválasztott értékeket tartalmazó (CSV) fájlba menti az adatokat. A CSV-fájlok szövegként, sorokba rendezve tárolják az értékeket. Az egyes értékeket vessző választja el, minden rekord pedig új sorba kerül. Kényelmes, ember által olvasható és széles körben támogatott módját jelentik az adatok fájlba mentésének.

A CSV-fájl két oszlopot tartalmaz: *date* és *temperature*. A *date* oszlopba az üzenet szerver általi fogadásának aktuális dátuma és időpontja kerül, a *temperature* pedig a telemetriai üzenetből származik.

1. Ismételd meg a 4. lecke lépéseit, hogy létrehozd a telemetriai adatokra feliratkozó szerveroldali kódot. Nem kell hozzáadnod parancsok közzétételére szolgáló kódot.

    A lépések a következők:

    * Python virtuális környezet beállítása és aktiválása

    * A paho-mqtt pip-csomag telepítése

    * Kód írása a telemetriai témakörben közzétett MQTT-üzenetek figyelésére

      > ⚠️ Szükség esetén megnézheted [a 4. leckében található útmutatót egy telemetriai adatokat fogadó Python-alkalmazás létrehozásáról](../../../1-getting-started/lessons/4-connect-internet/README.md#receive-telemetry-from-the-mqtt-broker).

    Nevezd el a mappát ennek a projektnek a nevével: `temperature-sensor-server`.

1. Ellenőrizd, hogy a `client_name` megfelel-e ennek a projektnek:

    ```cpp
    client_name = id + 'temperature_sensor_server'
    ```

1. Add hozzá a következő importutasításokat a fájl elejéhez, a meglévő importutasítások alá:

    ```python
    from os import path
    import csv
    from datetime import datetime
    ```

    Ezzel egy fájlok olvasására szolgáló könyvtárat, egy CSV-fájlok kezelésére szolgáló könyvtárat, valamint dátumok és időpontok kezelését segítő könyvtárat importálsz.

1. Add hozzá a következő kódot a `handle_telemetry` függvény elé:

    ```python
    temperature_file_name = 'temperature.csv'
    fieldnames = ['date', 'temperature']
    
    if not path.exists(temperature_file_name):
        with open(temperature_file_name, mode='w') as csv_file:
            writer = csv.DictWriter(csv_file, fieldnames=fieldnames)
            writer.writeheader()
    ```

    Ez a kód néhány állandót definiál a kiírandó fájl nevéhez és a CSV-fájl oszlopfejléceihez. A CSV-fájl első sora hagyományosan vesszővel elválasztott oszlopfejléceket tartalmaz.

    The code then checks to see if the CSV file already exists. If it doesn't exist, it is created with the column headers on the first row.

1. Adja hozzá a következő kódot a(z) `handle_telemetry` függvény végéhez:

    ```python
    with open(temperature_file_name, mode='a') as temperature_file:        
        temperature_writer = csv.DictWriter(temperature_file, fieldnames=fieldnames)
        temperature_writer.writerow({'date' : datetime.now().astimezone().replace(microsecond=0).isoformat(), 'temperature' : payload['temperature']})
    ```

    Ez a kód megnyitja a CSV-fájlt, majd egy új sort fűz a végéhez. A sor az aktuális dátumot és időt ember által olvasható formátumban, majd az IoT-eszköztől kapott hőmérsékletet tartalmazza. Az adatok [ISO 8601 formátumban](https://wikipedia.org/wiki/ISO_8601) kerülnek tárolásra, időzónával, de mikroszekundumok nélkül.

1. Futtassa ezt a kódot ugyanúgy, mint korábban, és győződjön meg arról, hogy az IoT-eszköz adatokat küld. Egy `temperature.csv` nevű CSV-fájl jön létre ugyanabban a mappában. Ha megnyitja, dátumokat, időpontokat/és hőmérsékleti méréseket fog látni:

    ```output
    date,temperature
    2021-04-19T17:21:36-07:00,25
    2021-04-19T17:31:36-07:00,24
    2021-04-19T17:41:36-07:00,25
    ```

1. Futtassa ezt a kódot egy ideig az adatok rögzítéséhez. Ideális esetben egy teljes napon át futtassa, hogy elegendő adat gyűljön össze a GDD kiszámításához.

    > 💁 Ha virtuális IoT-eszközt használ, jelölje be a véletlenszerű értékek jelölőnégyzetet, és állítson be egy tartományt, hogy ne mindig ugyanazt a hőmérsékletet kapja vissza.
    ![Jelölje be a véletlenszerű értékek jelölőnégyzetet, és állítson be egy tartományt](../../../../../translated_images/hu/select-the-random-checkbox-and-set-a-range.32cf4bc7c12e797f.webp) 

    > 💁 Ha ezt egy teljes napon át szeretné futtatni, győződjön meg róla, hogy a szerverkódot futtató számítógép nem fog alvó módba lépni. Ehhez módosítsa az energiagazdálkodási beállításokat, vagy futtasson például egy [ilyen, a rendszert aktívan tartó Python-szkriptet](https://github.com/jaqsparow/keep-system-active).
    
> 💁 Ezt a kódot a következő mappában találja: [code-server/temperature-sensor-server](../../../../../2-farm/lessons/1-predict-plant-growth/code-server/temperature-sensor-server) mappa.

### Feladat – GDD kiszámítása a tárolt adatok alapján

Miután a szerver hőmérsékleti adatokat rögzített, kiszámítható a növény GDD-értéke.

A kézi számítás lépései a következők:

1. Keresse meg a növény alap-hőmérsékletét. Például az eper esetében az alap-hőmérséklet 10 °C.

1. A `temperature.csv`alapján keresse meg az adott nap legmagasabb és legalacsonyabb hőmérsékletét

1. A korábban bemutatott GDD-számítással számítsa ki a GDD-értéket

Például, ha a napi legmagasabb hőmérséklet 25 °C, a legalacsonyabb pedig 12 °C:

![A GDD = (25 + 12) osztva 2-vel, majd az eredményből 10-et kivonva 8,5-öt kapunk](../../../../../translated_images/hu/gdd-calculation-strawberries.59f57db94b22adb8.webp)

* 25 + 12 = 37
* 37 / 2 = 18.5
* 18.5 - 10 = 8.5

Ennek megfelelően az eper **8.5** GDD-t kapott. Az epernek körülbelül 250 GDD-re van szüksége a terméshez, tehát még várni kell egy ideig.

---

## 🚀 Kihívás

A növények növekedéséhez nemcsak melegre van szükség. Mi minden más szükséges még?

Keresse meg, hogy ezek mérésére léteznek-e érzékelők. Mi a helyzet az ezeket a szinteket szabályozó beavatkozókkal? Hogyan állítana össze egy vagy több IoT-eszközt a növények növekedésének optimalizálására?

## Előadás utáni kvíz

[Előadás utáni kvíz](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/10)

## Áttekintés és önálló tanulás

* Olvasson többet a digitális mezőgazdaságról a [digitális mezőgazdaságról szóló Wikipédia-oldalon](https://wikipedia.org/wiki/Digital_agriculture). Olvasson többet a precíziós mezőgazdaságról is a következő oldalon: [precíziós mezőgazdaságról szóló Wikipédia-oldal](https://wikipedia.org/wiki/Precision_agriculture).
* A növekedési foknapok teljes számítása bonyolultabb az itt bemutatott egyszerűsített változatnál. Olvasson többet a bonyolultabb képletről, valamint arról, hogyan kell kezelni az alapérték alatti hőmérsékleteket a következő oldalon: [Növekedési foknapok – Wikipédia](https://wikipedia.org/wiki/Growing_degree-day).
* A jövőben élelmiszerhiány alakulhat ki, még akkor is, ha továbbra is ugyanazokat a mezőgazdasági módszereket alkalmazzuk. Tudjon meg többet a csúcstechnológiás gazdálkodási módszerekről ebben a [a jövő csúcstechnológiás farmjairól szóló YouTube-videóban](https://www.youtube.com/watch?v=KIEOuKD9KX8).

## Feladat

[GDD-adatok megjelenítése Jupyter Notebook használatával](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->