# Növények növekedésének előrejelzése IoT segítségével

![Az óra vázlatos áttekintése](../../../../../translated_images/hu/lesson-5.42b234299279d263.webp)

> Vázlat: [Nitya Narasimhan](https://github.com/nitya). Kattints a képre a nagyobb változat megtekintéséhez.

## Óra előtti kvíz

[Óra előtti kvíz](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/9)

## Bevezetés

A növények növekedéséhez bizonyos dolgokra van szükség: vízre, szén-dioxidra, tápanyagokra, fényre és melegre. Ebben az órában megtanulod, hogyan számíthatod ki a növények növekedési és érési ütemét a levegő hőmérsékletének mérésével.

Ebben az órában a következőkről lesz szó:

* [Digitális mezőgazdaság](#digital-agriculture)
* [Miért fontos a hőmérséklet a gazdálkodásban?](#why-is-temperature-important-when-farming)
* [A környezeti hőmérséklet mérése](#measure-ambient-temperature)
* [Növekedési foknapok (GDD)](#growing-degree-days)
* [A GDD kiszámítása hőmérséklet-érzékelő adatai alapján](#calculate-gdd-using-temperature-sensor-data)

## Digitális mezőgazdaság

A digitális mezőgazdaság átalakítja a gazdálkodást: olyan eszközöket használ, amelyek adatokat gyűjtenek, tárolnak és elemeznek a gazdálkodásról. Jelenleg a Világgazdasági Fórum által „negyedik ipari forradalomnak” nevezett időszakban vagyunk, a digitális mezőgazdaság térnyerését pedig „negyedik mezőgazdasági forradalomnak”, vagyis „Mezőgazdaság 4.0”-nak nevezték el.

> 🎓 A digitális mezőgazdaság kifejezés a teljes „mezőgazdasági értékláncot” is magában foglalja, vagyis a farmtól az asztalig tartó teljes folyamatot. Ide tartozik a termények minőségének nyomon követése a szállítás és feldolgozás során, a raktári és e-kereskedelmi rendszerek, sőt még a traktorbérlő alkalmazások is!

Ezek a változások lehetővé teszik a gazdák számára, hogy növeljék a terméshozamot, kevesebb műtrágyát és növényvédő szert használjanak, valamint hatékonyabban öntözzék a földeket. Bár elsősorban a gazdagabb országokban használják őket, az érzékelők és más eszközök ára fokozatosan csökken, így a fejlődő országokban is egyre könnyebben elérhetővé válnak.

A digitális mezőgazdaság által lehetővé tett technikák közé tartozik:

* Hőmérsékletmérés – a hőmérséklet mérése lehetővé teszi a gazdák számára a növények növekedésének és érésének előrejelzését.
* Automatizált öntözés – a talaj nedvességtartalmának mérése és az öntözőrendszer bekapcsolása, amikor a talaj túl száraz, nem pedig időzített öntözés. Az időzített öntözés miatt a növények kevés vizet kaphatnak egy forró, száraz időszakban, vagy túl sokat esős időben. Ha csak akkor öntöznek, amikor a talajnak szüksége van rá, a gazdák optimalizálhatják a vízfelhasználást.
* Kártevők elleni védekezés – a gazdák automatizált robotokra vagy drónokra szerelt kamerákkal ellenőrizhetik a kártevőket, majd csak ott alkalmazhatnak növényvédő szert, ahol szükséges. Így csökkenthető a felhasznált növényvédő szerek mennyisége és a helyi vízkészletekbe jutó szer mennyisége.

✅ Nézz utána! Milyen más technikákkal növelhető a mezőgazdasági terméshozam?

> 🎓 A „precíziós mezőgazdaság” kifejezés azt jelenti, hogy a növényeket táblánként, vagy akár egy tábla egyes részein figyelik meg, mérik és kezelik. Ez magában foglalja a víz-, tápanyag- és kártevőszintek mérését, valamint a pontos beavatkozást, például egy tábla kis részének öntözését.

## Miért fontos a hőmérséklet a gazdálkodásban?

A növényekről tanulva a legtöbb diák azt tanulja meg, hogy vízre, fényre, szén-dioxidra (CO<sub>2</sub>) és tápanyagokra van szükségük. A növényeknek a növekedéshez melegre is szükségük van – ezért virágoznak tavasszal, amikor emelkedik a hőmérséklet, ezért bújhatnak elő a hóvirágok vagy a nárciszok egy rövid meleg időszak hatására, és ezért segítik olyan jól a növények növekedését a fűtött üvegházak és melegházak.

> 🎓 A melegházak és az üvegházak hasonló célt szolgálnak, de van köztük egy fontos különbség. A melegházakat mesterségesen fűtik, így a gazdák pontosabban szabályozhatják a hőmérsékletet; az üvegházak a Nap melegére támaszkodnak, és általában csak ablakokkal vagy más nyílásokkal lehet kiengedni a hőt.

A növényeknek van egy alap- vagy minimális hőmérsékletük, egy optimális hőmérsékletük és egy maximális hőmérsékletük, amelyeket a napi átlaghőmérséklet alapján határoznak meg.

* Alaphőmérséklet – a növény növekedéséhez szükséges minimális napi átlaghőmérséklet.
* Optimális hőmérséklet – az a legkedvezőbb napi átlaghőmérséklet, amely mellett a legnagyobb növekedés érhető el.
* Maximális hőmérséklet – ez az a legmagasabb hőmérséklet, amelyet a növény elvisel. E fölött a növény leállítja a növekedését, hogy megőrizze a vizet és életben maradjon.

> 💁 Ezek átlaghőmérsékletek, amelyeket a nappali és éjszakai hőmérsékletek átlagából számítanak. A növényeknek nappal és éjszaka eltérő hőmérsékletre is szükségük van ahhoz, hogy hatékonyabban fotoszintetizáljanak, és éjszaka energiát takarítsanak meg.

Minden növényfajnak más az alap-, az optimális és a maximális hőmérséklete. Ezért vannak olyan növények, amelyek a forró, mások pedig a hidegebb országokban fejlődnek jól.

✅ Nézz utána! Próbáld meg kideríteni a kertedben, az iskoládban vagy a közeli parkban található növények alaphőmérsékletét.

![Grafikon, amelyen a növekedési ütem a hőmérséklet emelkedésével nő, majd a túl magas hőmérséklet hatására csökken](../../../../../translated_images/hu/plant-growth-temp-graph.c6d69c9478e6ca83.webp)

A fenti grafikon a növekedési ütem és a hőmérséklet közötti kapcsolat egy példáját mutatja. Az alaphőmérsékletig nincs növekedés. A növekedési ütem az optimális hőmérséklet eléréséig emelkedik, majd a csúcs után csökken. A maximális hőmérsékletnél a növekedés leáll.

A grafikon alakja növényfajonként változik. Egyes növényeknél az optimális hőmérséklet fölött meredekebben csökken a növekedés, másoknál pedig lassabban emelkedik az alaphőmérséklettől az optimális hőmérsékletig.

> 💁 Ahhoz, hogy a gazda a lehető legjobb növekedést érje el, ismernie kell a három hőmérsékleti értéket, és értenie kell az általa termesztett növényekre jellemző grafikonok alakját.

Ha a gazda szabályozni tudja a hőmérsékletet, például egy kereskedelmi melegházban, akkor a növényei igényeihez igazíthatja azt. Egy paradicsomot termesztő kereskedelmi melegházban például nappal körülbelül 25 °C-ra, éjszaka pedig 20 °C-ra állítják a hőmérsékletet a leggyorsabb növekedés érdekében.

> 🍅 Ha ezeket a hőmérsékleteket mesterséges fénnyel, műtrágyával és szabályozott CO<sub>2</sub> -szinttel kombinálják, a kereskedelmi termesztők egész évben termeszthetnek és betakaríthatnak.

## A környezeti hőmérséklet mérése

A környezeti hőmérséklet IoT-eszközökhöz csatlakoztatott hőmérséklet-érzékelőkkel mérhető.

### Feladat – hőmérséklet mérése

A hőmérséklet IoT-eszközzel történő megfigyeléséhez végezd el a megfelelő útmutató lépéseit:

* [Arduino – Wio Terminal](wio-terminal-temp.md)
* [Egykártyás számítógép – Raspberry Pi](pi-temp.md)
* [Egykártyás számítógép – virtuális eszköz](virtual-device-temp.md)

## Növekedési foknapok

A növekedési foknapok (más néven növekedési fokegységek) a növények hőmérsékleten alapuló növekedésének mérésére szolgálnak. Ha feltételezzük, hogy a növénynek elegendő víz, tápanyag és CO<sub>2</sub>áll rendelkezésére, akkor a hőmérséklet határozza meg a növekedési ütemet.

A növekedési foknapokat (GDD) naponta számítják ki: az adott nap Celsius-fokban mért átlaghőmérsékletéből levonják a növény alaphőmérsékletét. Minden növénynek meghatározott számú GDD-re van szüksége a növekedéshez, virágzáshoz vagy a termés beéréséhez. Minél több GDD gyűlik össze naponta, annál gyorsabban nő a növény.

> 🇺🇸 Az amerikaiak a növekedési foknapokat Fahrenheit-fokban is kiszámíthatják. 5 GDD<sup>C</sup> (Celsius-fokban számított növekedési foknap) 9 GDD-nek felel meg<sup>F</sup> (Fahrenheit-fokban számított növekedési foknap).

A GDD teljes képlete kissé bonyolult, de van egy egyszerűsített egyenlet, amelyet gyakran jó közelítésként használnak:

![GDD = a T max és T min összegének fele, mínusz T base](../../../../../translated_images/hu/gdd-calculation.79b3660f9c5757aa.webp)

* **GDD** – a növekedési foknapok száma
* **T<sub>max</sub>** – a napi maximum-hőmérséklet Celsius-fokban
* **T<sub>min</sub>** – a napi minimum-hőmérséklet Celsius-fokban
* **T<sub>base</sub>** – a növény alaphőmérséklete Celsius-fokban

> 💁 Léteznek olyan változatok, amelyek figyelembe veszik a T<sub>max</sub> 30 °C feletti vagy a T<sub>min</sub> T<sub>base</sub>alatti értékeit, de ezeket most figyelmen kívül hagyjuk.

### Példa – kukorica/Kukorica 🌽

A kukorica fajtától függően (vagyis a tengeri) 800–2700 GDD-re van szüksége az éréshez, az alaphőmérséklete pedig 10 °C.

Az alaphőmérséklet fölötti első napon a következő hőmérsékleteket mérték:

| Mérés | Hőm. °C |
| :---------- | :-----: |
| Maximum     | 16      |
| Minimum     | 12      |

Ezeket az értékeket behelyettesítve a számításba:

* T<sub>max</sub> = 16
* T<sub>min</sub> = 12
* T<sub>base</sub> = 10

A számítás eredménye:

![GDD = a 16 és 12 összegének fele, mínusz 10, vagyis 4](../../../../../translated_images/hu/gdd-calculation-corn.64a58b7a7afcd0df.webp)

A kukorica ezen a napon 4 GDD-t gyűjtött. Ha egy olyan kukoricafajtát feltételezünk, amelynek 800 GDD-re van szüksége az éréshez, akkor még 796 GDD-t kell gyűjtenie az érésig.

✅ Nézz utána! Próbáld meg kideríteni, hogy a kertedben, az iskoládban vagy a közeli parkban található növényeknek hány GDD-re van szükségük az éréshez vagy a terméshozáshoz.

## A GDD kiszámítása hőmérséklet-érzékelő adatai alapján

A növények nem rögzített időpontok szerint nőnek – például nem ültethetsz el egy magot azzal a biztos tudattal, hogy a növény pontosan 100 nap múlva teremni fog. Gazdaként viszont megbecsülheted, mennyi idő alatt nő meg egy növény, majd naponta ellenőrizheted, hogy beérett-e a termés.

Ez egy nagy gazdaságban jelentős többletmunkát jelent, ráadásul fennáll annak a veszélye, hogy a gazda nem veszi észre azokat a terményeket, amelyek a vártnál korábban beérnek. A hőmérséklet mérésével a gazda kiszámíthatja, hány GDD-t gyűjtött össze a növény, így csak a várható éréshez közeledve kell ellenőriznie a termést.

Egy IoT-eszközzel gyűjtött hőmérsékleti adatok segítségével a gazda automatikus értesítést kaphat arról, amikor a növények közel állnak az éréshez. Ennek tipikus felépítése az, hogy az IoT-eszközök mérik a hőmérsékletet, majd MQTT-hez hasonló protokollal, az interneten keresztül közzéteszik a telemetriai adatokat. Ezután a szerverkód fogadja ezeket az adatokat, és elmenti valahová, például egy adatbázisba. Így az adatok később elemezhetők, például egy éjszakai feladat kiszámíthatja az aznapi GDD-t, összegezheti az egyes termények addigi GDD-értékét, és riasztást küldhet, ha egy növény közel áll az éréshez.

![A telemetriai adatok egy szerverre kerülnek, majd egy adatbázisba mentik őket](../../../../../translated_images/hu/save-telemetry-database.ddc9c6bea0c5ba39.webp)

A szerverkód további információk hozzáadásával is kiegészítheti az adatokat. Például az IoT-eszköz közzétehet egy azonosítót, amely jelzi, melyik eszközről van szó; a szerverkód pedig ennek alapján megkeresheti az eszköz helyét, és azt, hogy milyen terményeket figyel. Alapvető adatokat, például az aktuális időt is hozzáadhatja, mivel egyes IoT-eszközök nem rendelkeznek a pontos idő követéséhez szükséges hardverrel, vagy az interneten keresztüli időlekéréshez további kódra van szükségük.

✅ Szerinted miért lehet különböző a hőmérséklet az egyes földeken?

### Feladat – hőmérsékleti adatok közzététele

Végezd el a megfelelő útmutató lépéseit, hogy IoT-eszközöddel MQTT-n keresztül közzétehesd a hőmérsékleti adatokat későbbi elemzésre:

* [Arduino – Wio Terminal](wio-terminal-temp-publish.md)
* [Egykártyás számítógép – Raspberry Pi/Virtuális IoT-eszköz](single-board-computer-temp-publish.md)

### Feladat – a hőmérsékleti adatok rögzítése és tárolása

Miután az IoT-eszköz közzéteszi a telemetriai adatokat, megírható az ezeket fogadó és tároló szerverkód. Adatbázis helyett a szerverkód egy vesszővel elválasztott értékeket tartalmazó (CSV) fájlba menti az adatokat. A CSV-fájlok az adatokat szöveges sorokként tárolják, az értékeket vessző választja el egymástól, és minden rekord új sorba kerül. Kényelmes, ember által olvasható, széles körben támogatott fájlformátumot biztosítanak az adatok mentéséhez.

A CSV-fájlnak két oszlopa lesz: *dátum* és *hőmérséklet*. A *dátum* oszlopba az üzenet szerver általi fogadásának aktuális dátuma és időpontja kerül, a *hőmérséklet* pedig a telemetriai üzenetből származik.

1. Ismételd meg a 4. óra lépéseit a telemetriai adatokat fogadó szerverkód létrehozásához. Nem kell kódot hozzáadnod parancsok közzétételéhez.

    A lépések a következők:

    * Python virtuális környezet beállítása és aktiválása

    * A paho-mqtt pip-csomag telepítése

    * Kód írása a telemetriai témakörben közzétett MQTT-üzenetek figyelésére

      > ⚠️ Szükség esetén hivatkozhatsz [a 4. óra útmutatójára, amely bemutatja, hogyan készíthetsz Python-alkalmazást telemetria fogadására](../../../1-getting-started/lessons/4-connect-internet/README.md#receive-telemetry-from-the-mqtt-broker).

    Nevezd el a projekt mappáját `temperature-sensor-server`.

1. Győződj meg róla, hogy a `client_name` a projektet tükrözi:

    ```cpp
    client_name = id + 'temperature_sensor_server'
    ```

1. Add hozzá a következő importokat a fájl elejéhez, a meglévő importok alá:

    ```python
    from os import path
    import csv
    from datetime import datetime
    ```

    Ez egy fájlolvasó könyvtárat, a CSV-fájlok kezeléséhez szükséges könyvtárat, valamint a dátumok és időpontok kezelését segítő könyvtárat importál.

1. Add hozzá a következő kódot a `handle_telemetry` függvény elé:

    ```python
    temperature_file_name = 'temperature.csv'
    fieldnames = ['date', 'temperature']
    
    if not path.exists(temperature_file_name):
        with open(temperature_file_name, mode='w') as csv_file:
            writer = csv.DictWriter(csv_file, fieldnames=fieldnames)
            writer.writeheader()
    ```

    Ez a kód néhány állandót határoz meg: a kiírandó fájl nevét és a CSV-fájl oszlopfejléceinek nevét. A CSV-fájlok első sora hagyományosan vesszővel elválasztott oszlopfejléceket tartalmaz.

    The code then checks to see if the CSV file already exists. If it doesn't exist, it is created with the column headers on the first row.

1. Add hozzá a következő kódot a `handle_telemetry` függvény végéhez:

    ```python
    with open(temperature_file_name, mode='a') as temperature_file:        
        temperature_writer = csv.DictWriter(temperature_file, fieldnames=fieldnames)
        temperature_writer.writerow({'date' : datetime.now().astimezone().replace(microsecond=0).isoformat(), 'temperature' : payload['temperature']})
    ```

    A kód megnyitja a CSV-fájlt, majd egy új sort fűz a végéhez. A sor az aktuális dátumot és időt ember által olvasható formátumban, majd az IoT-eszközről kapott hőmérsékletet tartalmazza. Az adatokat [ISO 8601-formátumban](https://wikipedia.org/wiki/ISO_8601) tárolja, az időzónával, de mikroszekundumok nélkül.

1. Futtasd ezt a kódot az előzőekhez hasonlóan, és ügyelj arra, hogy az IoT-eszközöd adatokat küldjön. Egy `temperature.csv` nevű CSV-fájl ugyanabban a mappában jön létre. Ha megnyitod, dátum/időpontokat és hőmérséklet-méréseket láthatsz:

    ```output
    date,temperature
    2021-04-19T17:21:36-07:00,25
    2021-04-19T17:31:36-07:00,24
    2021-04-19T17:41:36-07:00,25
    ```

1. Futtasd ezt a kódot egy ideig az adatok rögzítéséhez. Ideális esetben egy teljes napig futtasd, hogy elegendő adat gyűljön össze a GDD kiszámításához.

    > 💁 Ha a Virtual IoT Device-ot használod, jelöld be a véletlenszerű érték jelölőnégyzetet, és állíts be egy tartományt, hogy ne mindig ugyanazt a hőmérsékletet kapd vissza.
    ![Jelöld be a véletlenszerű érték jelölőnégyzetet, és állíts be egy tartományt](../../../../../translated_images/hu/select-the-random-checkbox-and-set-a-range.32cf4bc7c12e797f.webp) 

    > 💁 Ha egy teljes napig szeretnéd futtatni a programot, gondoskodnod kell arról, hogy a szerverkódot futtató számítógép ne menjen alvó módba. Ehhez módosíthatod az energiagazdálkodási beállításokat, vagy futtathatsz például egy [rendszerébresztő Python-szkriptet](https://github.com/jaqsparow/keep-system-active).
    
> 💁 Ezt a kódot a [code-server/temperature-sensor-server](../../../../../2-farm/lessons/1-predict-plant-growth/code-server/temperature-sensor-server) mappában találod.

### Feladat – GDD kiszámítása a tárolt adatok alapján

Miután a szerver hőmérsékleti adatokat rögzített, kiszámítható a növény GDD-értéke.

A manuális számítás lépései a következők:

1. Keresd meg a növény alap-hőmérsékletét. Például az eper esetében ez 10 °C.

1. A `temperature.csv`alapján keresd meg a nap legmagasabb és legalacsonyabb hőmérsékletét

1. A korábban megadott GDD-számítással számítsd ki a GDD-értéket

Például, ha a nap legmagasabb hőmérséklete 25 °C, a legalacsonyabb pedig 12 °C:

![GDD = (25 + 12) osztva 2-vel, majd az eredményből vonj ki 10-et; így 8,5-öt kapsz](../../../../../translated_images/hu/gdd-calculation-strawberries.59f57db94b22adb8.webp)

* 25 + 12 = 37
* 37 / 2 = 18.5
* 18.5 - 10 = 8.5

Ezért az eper **8.5** GDD-t kapott. Az epernek körülbelül 250 GDD-re van szüksége a terméshozáshoz, tehát még várni kell egy ideig.

---

## 🚀 Kihívás

A növények növekedéséhez a hőn kívül másra is szükség van. Mik ezek?

Nézz utána, vannak-e olyan érzékelők, amelyek ezeket mérni tudják. És milyen beavatkozókkal lehetne szabályozni ezeket az értékeket? Hogyan állítanál össze egy vagy több IoT-eszközt a növények növekedésének optimalizálására?

## Előadás utáni kvíz

[Előadás utáni kvíz](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/10)

## Áttekintés és önálló tanulás

* Olvass többet a digitális mezőgazdaságról a [Digitális mezőgazdaság Wikipédia-oldalán](https://wikipedia.org/wiki/Digital_agriculture). Olvass többet a precíziós mezőgazdaságról is a [Precíziós mezőgazdaság Wikipédia-oldalán](https://wikipedia.org/wiki/Precision_agriculture).
* A növekedési foknapok teljes számítása összetettebb az itt bemutatott egyszerűsített változatnál. A bonyolultabb képletről és az alapérték alatti hőmérsékletek kezeléséről a [Növekedési foknapok Wikipédia-oldalán](https://wikipedia.org/wiki/Growing_degree-day).
* A jövőben élelmiszerhiány léphet fel, ha továbbra is a jelenlegi mezőgazdasági módszereket használjuk. Tudj meg többet a csúcstechnológiás gazdálkodási módszerekről ebben a [YouTube-videóban a jövő csúcstechnológiás farmjairól](https://www.youtube.com/watch?v=KIEOuKD9KX8).

## Feladat

[A GDD-adatok megjelenítése Jupyter Notebook segítségével](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->