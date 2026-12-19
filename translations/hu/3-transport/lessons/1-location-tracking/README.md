# Helymeghatározás

![Az óra vázlatos áttekintése](../../../../../translated_images/hu/lesson-11.9fddbac4b664c6d5.webp)

> A vázlatot készítette: [Nitya Narasimhan](https://github.com/nitya). Kattints a képre a nagyobb változat megtekintéséhez.

## Óra előtti kvíz

[Óra előtti kvíz](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/21)

## Bevezetés

Az élelmiszer gazdától fogyasztóhoz juttatásának fő folyamata során a terményes ládákat teherautókra, hajókra, repülőgépekre vagy más kereskedelmi szállítóeszközökre rakodják, majd az élelmiszert valahová elszállítják – közvetlenül a vásárlóhoz vagy egy központi elosztóhelyre, illetve raktárba feldolgozásra. A teljes, gazdaságtól fogyasztóig tartó folyamat az úgynevezett *ellátási lánc*. Az alábbi, az Arizona State University W. P. Carey School of Business által készített videó részletesebben mutatja be az ellátási lánc fogalmát és irányítását.

[![Mi az ellátásilánc-menedzsment? Videó az Arizona State University W. P. Carey School of Business intézményétől](https://img.youtube.com/vi/Mi1QBxVjZAw/0.jpg)](https://www.youtube.com/watch?v=Mi1QBxVjZAw)

> 🎥 Kattints a fenti képre a videó megtekintéséhez

Az IoT-eszközök jelentősen fejleszthetik az ellátási láncot: nyomon követheted az áruk helyét, jobban megtervezheted a szállítást és az áruk kezelését, valamint gyorsabban reagálhatsz a problémákra.

Egy járműflotta, például teherautók kezelésekor hasznos tudni, hogy az egyes járművek hol vannak egy adott időpontban. A járművek GPS-érzékelőkkel szerelhetők fel, amelyek elküldik a helyzetüket az IoT-rendszereknek. Így a tulajdonosok pontosan meghatározhatják a helyüket, láthatják a megtett útvonalat, és tudhatják, mikor érkeznek meg a célállomásra. A legtöbb jármű a Wi-Fi-lefedettségen kívül közlekedik, ezért mobilhálózatot használ az ilyen adatok továbbítására. A GPS-érzékelő néha összetettebb IoT-eszközökbe, például elektronikus menetíró készülékekbe van beépítve. Ezek az eszközök nyomon követik, hogy mennyi ideje van úton a teherautó, így ellenőrizhető, hogy a járművezetők betartják-e a munkaidőre vonatkozó helyi törvényeket.

Ebben az órában megtanulod, hogyan követheted nyomon egy jármű helyzetét egy globális helymeghatározó rendszer (GPS-) érzékelőjével.

Ebben az órában a következőkről lesz szó:

* [Összekapcsolt járművek](#connected-vehicles)
* [Térinformatikai koordináták](#geospatial-coordinates)
* [Globális helymeghatározó rendszerek (GPS)](#global-positioning-systems-gps)
* [GPS-érzékelő adatainak beolvasása](#read-gps-sensor-data)
* [NMEA GPS-adatok](#nmea-gps-data)
* [GPS-érzékelő adatainak dekódolása](#decode-gps-sensor-data)

## Összekapcsolt járművek

Az IoT átalakítja az áruszállítást azáltal, hogy *összekapcsolt járművekből*. álló flottákat hoz létre. Ezek a járművek kapcsolatban állnak központi informatikai rendszerekkel, amelyek jelentik a helyzetüket és más érzékelőadatokat. Az összekapcsolt járművekből álló flotta számos előnnyel jár:

* Helymeghatározás – bármikor pontosan meghatározhatod, hol van egy jármű, így:

  * Értesítést kaphatsz, amikor egy jármű hamarosan megérkezik a célállomásra, hogy felkészíthesd a kirakodócsapatot
  * Megtalálhatod az ellopott járműveket
  * A helyadatokat és az útvonaladatokat a forgalmi problémákkal kombinálva menet közben más útvonalra irányíthatod a járműveket
  * Betarthatod az adózási előírásokat. Egyes országokban a járműveket a közutakon megtett kilométerek alapján terhelik adóval, (például [Új-Zéland közúthasználati díja](https://www.nzta.govt.nz/vehicles/licensing-rego/road-user-charges/))esetében, így ha tudjuk, hogy egy jármű mikor közlekedik közúton, és mikor magánúton, könnyebb kiszámítani a fizetendő adót.
  * Meghibásodás esetén tudhatod, hová kell küldeni a karbantartó csapatot

* Járművezetői telemetria – ellenőrizhető, hogy a járművezetők betartják-e a sebességkorlátozásokat, megfelelő sebességgel veszik-e a kanyarokat, időben és hatékonyan fékeznek-e, valamint biztonságosan vezetnek-e. Az összekapcsolt járművek kamerákkal is felszerelhetők az incidensek rögzítésére. Ez összekapcsolható a biztosítással, így a jól vezetők kedvezőbb díjakat kaphatnak.

* A járművezetők munkaidejére vonatkozó előírások betartása – annak biztosítása, hogy a járművezetők csak a törvényileg engedélyezett óraszámban vezessenek, a motor be- és kikapcsolásának időpontja alapján.

Ezek az előnyök kombinálhatók is – például a járművezetők munkaidejére vonatkozó előírások betartása összekapcsolható a helymeghatározással, így más útvonalra irányíthatók azok a járművezetők, akik az engedélyezett vezetési időn belül nem érnék el a célállomásukat. Mindez más, járműspecifikus telemetriai adatokkal is kombinálható, például a hőmérséklet-szabályozott teherautók hőmérsékleti adataival. Így más útvonalra irányíthatók a járművek, ha a jelenlegi útvonalon nem lehetne az árut a megfelelő hőmérsékleten tartani.

> 🎓 A logisztika az áruk egyik helyről a másikra történő szállításának folyamata, például a gazdaságból egy vagy több raktáron keresztül a szupermarketbe. A gazda paradicsomos ládákat csomagol, amelyeket felraknak egy teherautóra, elszállítanak egy központi raktárba, majd átraknak egy másik teherautóra. Ezen különféle termények keveréke is lehet, amelyeket aztán egy szupermarketbe szállítanak.

A járműkövetés alapvető eleme a GPS: az érzékelők segítségével a Föld bármely pontján meghatározható a helyzet. Ebben az órában megtanulod, hogyan használj GPS-érzékelőt; először azt nézzük meg, hogyan határozható meg egy hely a Földön.

## Térinformatikai koordináták

A térinformatikai koordinátákkal a Föld felszínének pontjait határozzuk meg, hasonlóan ahhoz, ahogyan koordinátákkal jelölhetünk ki egy képpontot a számítógép képernyőjén vagy egy öltés helyét a keresztszemes hímzésben. Egyetlen pontot egy koordinátapár ad meg. Például a Microsoft redmondi kampusza az Egyesült Államokban, Washington államban a 47.6423109, -122.1390293 koordinátákon található.

### Földrajzi szélesség és hosszúság

A Föld gömb alakú – egy háromdimenziós kör. Ezért a pontokat 360 fokra osztva határozzuk meg, a körök geometriájához hasonlóan. A földrajzi szélesség az észak–déli fokok számát, a hosszúság pedig a kelet–nyugati fokok számát méri.

> 💁 Senki sem tudja biztosan, miért osztják a köröket 360 fokra. A [fok (szög) Wikipédia-oldala](https://wikipedia.org/wiki/Degree_(angle)) ismerteti az erre vonatkozó lehetséges magyarázatokat.

![A földrajzi szélességi körök: 90° az Északi-sarknál, 45° félúton az Északi-sark és az Egyenlítő között, 0° az Egyenlítőnél, -45° félúton az Egyenlítő és a Déli-sark között, valamint -90° a Déli-sarknál](../../../../../translated_images/hu/latitude-lines.11d8d91dfb2014a5.webp)

A földrajzi szélességet a Földet körülölelő, az Egyenlítővel párhuzamos vonalak segítségével mérik. Ezek az északi és déli féltekét egyenként 90°-ra osztják. Az Egyenlítő 0°-on, az Északi-sark 90°-on, vagyis 90° északi szélességen, a Déli-sark pedig -90°-on, azaz 90° déli szélességen található.

A földrajzi hosszúságot a keleti és nyugati fokok számával mérik. A hosszúság 0°-os kezdővonala az úgynevezett *kezdő délkör,*, amelyet 1884-ben úgy határoztak meg, mint az Északi-sarktól a Déli-sarkig húzódó, a [angliai greenwichi Királyi Csillagvizsgálón áthaladó vonalat](https://wikipedia.org/wiki/Royal_Observatory,_Greenwich).

![A hosszúsági körök a kezdő délkörtől nyugatra lévő -180°-tól a kezdő délkör 0°-os értékén át a kezdő délkörtől keletre lévő 180°-ig húzódnak](../../../../../translated_images/hu/longitude-meridians.ab4ef1c91c064586.webp)

> 🎓 A délkör egy képzeletbeli egyenes, amely az Északi-sarktól a Déli-sarkig húzódik, és félkört alkot.

Egy pont hosszúságának méréséhez az Egyenlítő mentén mérjük meg, hány fok választja el a kezdő délkörtől az adott ponton áthaladó délkört. A hosszúság -180°-tól, vagyis 180° nyugati hosszúságtól a kezdő délkör 0°-os értékén keresztül 180°-ig, vagyis 180° keleti hosszúságig terjed. A 180° és a -180° ugyanarra a pontra utal: az ellenkező délkörre, vagyis a 180. délkörre. Ez a Földnek a kezdő délkörrel átellenes oldalán található délkör.

> 💁 Az ellenkező délkört ne téveszd össze a nemzetközi dátumválasztó vonallal, amely nagyjából ugyanott húzódik, de nem egyenes, és a geopolitikai határokhoz igazodva kanyarog.

✅ Nézz utána: próbáld megkeresni jelenlegi tartózkodási helyed földrajzi szélességét és hosszúságát.

### Fok, perc és másodperc vagy decimális fok

Hagyományosan a földrajzi szélesség és hosszúság mérésére hatvanas számrendszert, más néven 60-as alapú számrendszert használtak. Ezt az ókori babilóniaiak alkalmazták először az idő és a távolság mérésére és rögzítésére. Valószínűleg te is mindennap használod a hatvanas számrendszert, anélkül, hogy észrevennéd: az órát 60 percre, a percet pedig 60 másodpercre osztod.

A földrajzi hosszúságot és szélességet fokban, percben és másodpercben mérik; egy perc a fok 1/60-ad része, egy másodperc pedig 1/60-ad része.

Például az Egyenlítőnél:

* 1° földrajzi szélesség **111,3 kilométer**
* 1 földrajzi szélességi perc 111,3/60 = **1,855 kilométer**
* 1 földrajzi szélességi másodperc 1,855/60 = **0,031 kilométer**

A perc jele egy aposztróf, a másodpercé pedig két aposztróf. Például 2 fokot, 17 percet és 43 másodpercet így írunk: 2°17'43". A másodperc törtrészeit tizedesjegyekkel jelöljük; például fél másodperc: 0°0'0.5".

A számítógépek nem a hatvanas számrendszerben működnek, ezért a legtöbb számítógépes rendszer a GPS-adatokban ezeket a koordinátákat decimális fokként adja meg. Például 2°17'43" = 2,295277. A fokjelet általában elhagyják.

Egy pont koordinátáit mindig `latitude, longitude`, azaz szélesség és hosszúság sorrendben adják meg, így a Microsoft kampuszának korábban említett 47.6423109,-122.117198 koordinátái a következőt jelentik:

* 47.6423109 szélesség (47.6423109 fokkal az Egyenlítőtől északra)
* -122.1390293 hosszúság (122.1390293 fokkal a kezdő délkörtől nyugatra).

![A Microsoft redmondi kampusza a 47.6423109,-122.117198 koordinátákon](../../../../../translated_images/hu/microsoft-gps-location-world.a321d481b010f6ad.webp)

## Globális helymeghatározó rendszerek (GPS)

A GPS-rendszerek a Föld körül keringő több műhold segítségével határozzák meg a helyzetedet. Valószínűleg már használtál GPS-rendszert anélkül, hogy tudtál volna róla: például a telefonod térképalkalmazásában, mint az Apple Maps vagy a Google Maps, egy fuvarmegosztó alkalmazásban, például az Uberben vagy a Lyftben, vagy az autód műholdas navigációs (rendszerében,) azaz a navigációban.

> 🎓 A „műholdas navigációban” szereplő műholdak GPS-műholdak!

A GPS-rendszerekben több műhold küld jelet, amely tartalmazza az adott műhold aktuális helyzetét és egy pontos időbélyeget. Ezeket a jeleket rádióhullámok továbbítják, amelyeket a GPS-érzékelő antennája érzékel. A GPS-érzékelő érzékeli ezeket a jeleket, és az aktuális idő alapján megméri, mennyi idő alatt jutott el a jel a műholdtól az érzékelőig. Mivel a rádióhullámok sebessége állandó, a GPS-érzékelő a továbbított időbélyeg alapján kiszámíthatja, milyen messze van a műholdtól. A legalább 3 műholdtól kapott adatok és a műholdak által továbbított helyzetadatok egyesítésével a GPS-érzékelő pontosan meghatározhatja a Földön elfoglalt helyét.

> 💁 A GPS-érzékelőknek antennára van szükségük a rádióhullámok érzékeléséhez. A fedélzeti GPS-szel ellátott teherautókba és autókba épített antennákat úgy helyezik el, hogy jó jelet fogjanak, általában a szélvédőre vagy a tetőre. Ha külön GPS-rendszert, például okostelefont vagy IoT-eszközt használsz, gondoskodj róla, hogy a GPS-rendszerbe vagy a telefonba épített antennának szabad rálátása legyen az égre; például rögzítsd a szélvédőre.

![A több műholdtól mért távolságok ismeretében kiszámítható a hely](../../../../../translated_images/hu/gps-satellites.04acf1148fe25fbf.webp)

A GPS-műholdak a Föld körül keringenek, és nem az érzékelő fölött egy rögzített pontban helyezkednek el, ezért a helyadatok a földrajzi szélesség és hosszúság mellett a tengerszint feletti magasságot is tartalmazzák.

Korábban az amerikai hadsereg korlátozta a GPS pontosságát, körülbelül 5 méterre. Ezt a korlátozást 2000-ben feloldották, így 30 centiméteres pontosság is elérhetővé vált. A jelek zavarása miatt azonban ez a pontosság nem mindig érhető el.

✅ Ha van okostelefonod, indítsd el a térképalkalmazást, és ellenőrizd, mennyire pontos a helyzeted. Előfordulhat, hogy egy kis időbe telik, amíg a telefon több műholdat érzékel, és pontosabban meghatározza a helyzetedet.

> 💁 A műholdakban rendkívül pontos atomórák vannak, de napi 38 mikroszekundumot (0,0000038 másodpercet) sietnek a földi atomórákhoz képest, mivel Einstein speciális és általános relativitáselmélete szerint a sebesség növekedésével lassul az idő. A műholdak gyorsabban mozognak, mint ahogy a Föld forog. Ezt az eltérést a speciális és általános relativitáselmélet előrejelzéseinek igazolására is felhasználták, és a GPS-rendszerek tervezésénél korrigálni kell. A GPS-műholdon szó szerint lassabban telik az idő.

A GPS-rendszereket számos ország és politikai unió fejlesztette ki és helyezte üzembe, köztük az Egyesült Államok, Oroszország, Japán, India, az EU és Kína. A modern GPS-érzékelők a legtöbb ilyen rendszerhez képesek csatlakozni, hogy gyorsabban és pontosabban határozzák meg a helyzetet.

> 🎓 Az egyes rendszerekben telepített műholdcsoportokat műhold-konstellációknak nevezzük.

## GPS-érzékelő adatainak beolvasása

A legtöbb GPS-érzékelő UART-on keresztül küldi a GPS-adatokat.

> ⚠️ A UART-ról a [2. projekt 2. leckéjében](../../../2-farm/lessons/2-detect-soil-moisture/README.md#universal-asynchronous-receiver-transmitter-uart)volt szó. Szükség esetén nézd át újra azt a leckét.

Az IoT-eszközödben GPS-érzékelővel GPS-adatokat gyűjthetsz.

### Feladat – GPS-érzékelő csatlakoztatása és GPS-adatok beolvasása

A megfelelő útmutatót követve olvasd be a GPS-adatokat az IoT-eszközöd segítségével:

* [Arduino – Wio Terminal](wio-terminal-gps-sensor.md)
* [Egykártyás számítógép – Raspberry Pi](pi-gps-sensor.md)
* [Egykártyás számítógép – virtuális eszköz](virtual-device-gps-sensor.md)

## NMEA GPS-adatok

A kód futtatásakor a kimenetben valószínűleg értelmetlennek tűnő szöveget láttál. Ez valójában szabványos GPS-adat, és minden része jelentéssel bír.

A GPS-érzékelők az adatokat NMEA-üzenetekkel, az NMEA 0183 szabvány szerint továbbítják. Az NMEA a [National Marine Electronics Association](https://www.nmea.org)rövidítése, amely egy amerikai székhelyű szakmai szervezet; szabványokat határoz meg a tengeri elektronikai eszközök közötti kommunikációhoz.

> 💁 Ez a szabvány tulajdonjogilag védett, és legalább$2000-ért kapható, de a róla elérhető nyilvános információk elegendők ahhoz, hogy a szabvány nagy részét visszafejtsék, és nyílt forráskódú, valamint más nem kereskedelmi célú kódban is felhasználják.

Ezek az üzenetek szövegesek. Mindegyik üzenet egy *mondatból* áll, amely egy `$` karakterrel kezdődik, majd 2 karakter jelöli az üzenet forrását (például GP az amerikai GPS-rendszerhez, GN pedig a GLONASS-hoz, az orosz GPS-rendszerhez), további 3 karakter pedig az üzenet típusát jelöli. Az üzenet többi részét vesszővel elválasztott mezők alkotják, a végén egy új sor karakterrel.

A fogadható üzenettípusok közül néhány:

| Típus | Leírás |
| ---- | ----------- |
| GGA | GPS-helyadatok, többek között a GPS-érzékelő szélességi és hosszúsági foka, valamint tengerszint feletti magassága, továbbá a helyadat meghatározásához látható műholdak száma. |
| ZDA | Az aktuális dátum és idő, beleértve a helyi időzónát is |
| GSV | A látható műholdak részletei – azok a műholdak, amelyek jeleit a GPS-érzékelő képes érzékelni |

> 💁 A GPS-adatok időbélyegeket is tartalmaznak, ezért szükség esetén az IoT-eszköz GPS-érzékelőtől is lekérheti az időt, ahelyett hogy NTP-kiszolgálóra vagy belső valós idejű órára támaszkodna.

A GGA-üzenet az aktuális helyet a `(dd)dmm.mmmm` formátumban adja meg, az irányt pedig egyetlen karakter jelöli. A `d` formátumban a fokok értékét, a `m` a percekét adja meg, a másodperceket pedig a percek tizedesjegyeiként. Például a 2°17'43" értéke 217.716666667 lenne – 2 fok és 17.716666667 perc.

Az irányjelző karakter lehet `N` vagy `S` a szélességnél az északi vagy déli irány jelölésére, a hosszúságnál pedig `E` vagy `W` a keleti vagy nyugati irány jelölésére. Például a 2°17'43" szélesség irányjelző karaktere `N`, míg a -2°17'43" szélességé `S`.

Például az NMEA-mondat `$GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67`

* A szélességi fok értéke `4738.538654,N`, ami decimális fokban 47.6423109. `4738.538654` 47.6423109, az irány pedig `N` (északi), tehát a szélesség pozitív.

* A hosszúsági fok értéke `12208.341758,W`, ami decimális fokban -122.1390293. `12208.341758` 122.1390293°, az irány pedig `W` (nyugati), tehát a hosszúság negatív.

## GPS-érzékelő adatainak dekódolása

A nyers NMEA-adatok használata helyett érdemes azokat hasznosabb formátumba dekódolni. Számos nyílt forráskódú könyvtár áll rendelkezésre, amelyekkel hasznos adatok nyerhetők ki a nyers NMEA-üzenetekből.

### Feladat – GPS-érzékelő adatainak dekódolása

A vonatkozó útmutató segítségével dekódold a GPS-érzékelő adatait az IoT-eszközödön:

* [Arduino – Wio Terminal](wio-terminal-gps-decode.md)
* [Egylapkás számítógép – Raspberry Pi/virtuális IoT-eszköz](single-board-computer-gps-decode.md)

---

## 🚀 Kihívás

Írj saját NMEA-dekódert! Ahelyett, hogy külső könyvtárakra támaszkodnál az NMEA-mondatok dekódolásához, meg tudod írni a saját dekóderedet, amely kinyeri a szélességi és hosszúsági fokot az NMEA-mondatokból?

## Előadás utáni kvíz

[Előadás utáni kvíz](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/22)

## Áttekintés és önálló tanulás

* Olvass többet a térinformatikai koordinátákról a [Földrajzi koordináta-rendszer Wikipédia-oldalán](https://wikipedia.org/wiki/Geographic_coordinate_system).
* Olvass a Földön kívüli égitestek kezdő délköreiről a [Kezdő délkör Wikipédia-oldalán](https://wikipedia.org/wiki/Prime_meridian#Prime_meridian_on_other_planetary_bodies)
* Nézz utána a különböző kormányok és politikai uniók – például az EU, Japán, Oroszország, India és az Egyesült Államok – által használt GPS-rendszereknek.

## Feladat

[Vizsgálj meg más GPS-adatokat is](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->