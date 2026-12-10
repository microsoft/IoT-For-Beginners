# Mélyebb betekintés az IoT világába

![Az lecke vázlatos áttekintése](../../../../../translated_images/hu/lesson-2.324b0580d620c25e.webp)

> A vázlatot készítette: [Nitya Narasimhan](https://github.com/nitya). Kattints a képre a nagyobb változat megtekintéséhez.

Ez a lecke a [Hello IoT sorozat](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) részeként hangzott el, amelyet a [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn)szervezett. A leckét két videóban adtuk elő: egy 1 órás lecke és egy 1 órás konzultáció formájában, amely a lecke egyes részeit járta körül részletesebben, és megválaszolta a kérdéseket.

[![2. lecke: Mélyebb betekintés az IoT világába](https://img.youtube.com/vi/t0SySWw3z9M/0.jpg)](https://youtu.be/t0SySWw3z9M)

[![2. lecke: Mélyebb betekintés az IoT világába – konzultáció](https://img.youtube.com/vi/tTZYf9EST1E/0.jpg)](https://youtu.be/tTZYf9EST1E)

> 🎥 Kattints a fenti képekre a videók megtekintéséhez

## Lecke előtti kvíz

[Lecke előtti kvíz](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/3)

## Bevezetés

Ebben a leckében részletesebben megismerkedünk az előző leckében tárgyalt fogalmak némelyikével.

Ebben a leckében a következőkről lesz szó:

* [Egy IoT-alkalmazás összetevői](#components-of-an-iot-application)
* [Részletesebb betekintés a mikrokontrollerekbe](#deeper-dive-into-microcontrollers)
* [Részletesebb betekintés az egylapkás számítógépekbe](#deeper-dive-into-single-board-computers)

## Egy IoT-alkalmazás összetevői

Egy IoT-alkalmazás két összetevője az *internet* és az *eszköz*. Nézzük meg ezt a két összetevőt egy kicsit részletesebben.

### Az eszköz

![Egy Raspberry Pi 4](../../../../../translated_images/hu/raspberry-pi-4.fd4590d308c3d456.webp)

Az **eszköz** az IoT azon részét jelenti, amely egy, a fizikai világgal kapcsolatba lépni képes készülékre utal. Ezek az eszközök általában kisméretű, olcsó, alacsony órajelen működő és kevés energiát fogyasztó számítógépek – például néhány kilobájt RAM-mal rendelkező egyszerű mikrokontrollerek (szemben a PC-k gigabájtos memóriájával) amelyek csupán néhány száz megahertzen működnek (szemben a PC-k gigahertzes órajelével), ugyanakkor olykor annyira kevés energiát fogyasztanak, hogy hetekig, hónapokig, sőt akár évekig is működhetnek elemekről.

Ezek az eszközök a fizikai világgal lépnek kapcsolatba: érzékelőkkel adatokat gyűjthetnek a környezetükről, vagy kimeneteket, illetve beavatkozókat vezérelhetnek, hogy fizikai változásokat idézzenek elő. Erre tipikus példa az okostermosztát: olyan eszköz, amely hőmérséklet-érzékelővel, a kívánt hőmérséklet beállítására szolgáló eszközzel, például tárcsával vagy érintőképernyővel, valamint egy fűtő- vagy hűtőrendszerhez való csatlakozással rendelkezik. A rendszer akkor kapcsolható be, ha az érzékelt hőmérséklet kívül esik a kívánt tartományon. A hőmérséklet-érzékelő észleli, hogy a szoba túl hideg, a beavatkozó pedig bekapcsolja a fűtést.

![Ábra, amelyen a hőmérséklet és egy tárcsa egy IoT-eszköz bemeneteként, a fűtőberendezés vezérlése pedig kimenetként látható](../../../../../translated_images/hu/basic-thermostat.a923217fd1f37e5a.webp)

Rendkívül sokféle eszköz működhet IoT-eszközként: egyetlen dolgot érzékelő, erre a célra készült hardverektől kezdve az általános célú eszközökig, sőt akár az okostelefonodig! Az okostelefon érzékelőkkel észlelheti a körülötte lévő világot, beavatkozókkal pedig kapcsolatba léphet vele – például GPS-érzékelővel meghatározhatja a helyzetedet, hangszóróval pedig útbaigazítást adhat az úti célodhoz.

✅ Gondolj más olyan rendszerekre a környezetedben, amelyek érzékelőből olvasnak ki adatokat, majd ezek alapján hoznak döntéseket. Ilyen például a sütő termosztátja. Tudsz még hasonló példákat?

### Az internet

Az **internet** az IoT-alkalmazás azon része, amely azokat az alkalmazásokat foglalja magában, amelyekhez az IoT-eszköz csatlakozhat adatok küldése és fogadása céljából, valamint azokat az egyéb alkalmazásokat, amelyek feldolgozhatják az IoT-eszköz adatait, és segíthetnek eldönteni, milyen utasításokat küldjenek az IoT-eszköz beavatkozóinak.

Egy tipikus megoldásban az IoT-eszköz egy felhőszolgáltatáshoz csatlakozik, amely többek között a biztonságért, az IoT-eszköztől érkező üzenetek fogadásáért és az eszköznek küldött üzenetekért felel. Ez a felhőszolgáltatás ezután más alkalmazásokhoz csatlakozik, amelyek feldolgozhatják vagy tárolhatják az érzékelőadatokat, illetve más rendszerek adataival együtt felhasználhatják őket döntések meghozatalához.

Az eszközök nem mindig csatlakoznak közvetlenül az internethez Wi-Fi-n vagy vezetékes kapcsolaton keresztül. Némelyik eszköz hálózatba kapcsolva, például Bluetooth-technológiával kommunikál a többi eszközzel, és egy internetkapcsolattal rendelkező központi eszközön keresztül csatlakozik.

Az okostermosztát példájánál maradva: a termosztát otthoni Wi-Fi-n keresztül csatlakozna egy felhőben futó felhőszolgáltatáshoz. Elküldené a hőmérsékleti adatokat a szolgáltatásnak, amely aztán valamilyen adatbázisba írná őket. Így a lakástulajdonos egy telefonos alkalmazásban ellenőrizhetné az aktuális és a korábbi hőmérsékleteket. Egy másik felhőszolgáltatás ismerné a lakástulajdonos által kívánt hőmérsékletet, és a felhőszolgáltatáson keresztül üzeneteket küldene vissza az IoT-eszköznek, hogy kapcsolja be vagy ki a fűtést.

![Ábra, amelyen a hőmérséklet és egy tárcsa egy IoT-eszköz bemeneteként, az IoT-eszköz és a felhő közötti kétirányú kommunikáció, a felhő és egy telefon közötti kétirányú kommunikáció, valamint a fűtőberendezés IoT-eszköz általi vezérlése látható kimenetként](../../../../../translated_images/hu/mobile-controlled-thermostat.4a994010473d8d6a.webp)

Egy még intelligensebb változat a felhőben mesterséges intelligenciát használhatna más IoT-eszközökhöz csatlakozó érzékelők adataival, például a használt helyiségeket észlelő jelenlétérzékelőkével. Az időjárási adatokat, sőt akár a naptáradatokat is figyelembe vehetné, hogy okosan állítsa be a hőmérsékletet. Például kikapcsolhatná a fűtést, ha a naptáradból kiderül, hogy szabadságon vagy, vagy szobánként kapcsolhatná ki a fűtést attól függően, hogy melyik helyiséget használod, és az adatokból tanulva idővel egyre pontosabbá válhatna.

![Ábra, amelyen több hőmérséklet-érzékelő és egy tárcsa egy IoT-eszköz bemeneteként, az IoT-eszköz és a felhő közötti kétirányú kommunikáció, a felhő és egy telefon, egy naptár, valamint egy időjárás-szolgáltatás közötti kétirányú kommunikáció, továbbá a fűtőberendezés IoT-eszköz általi vezérlése látható kimenetként](../../../../../translated_images/hu/smarter-thermostat.a75855f15d2d9e63.webp)

✅ Milyen más adatok segíthetnének intelligensebbé tenni egy internetre csatlakozó termosztátot?

### IoT a hálózat peremén

Bár az IoT rövidítésben az I az internetre utal, ezeknek az eszközöknek nem kell az internethez csatlakozniuk. Bizonyos esetekben az eszközök a „hálózat peremén” lévő eszközökhöz, vagyis a helyi hálózaton működő átjárókhoz csatlakozhatnak. Így az interneten keresztül történő kommunikáció nélkül is feldolgozhatók az adatok. Ez gyorsabb lehet, ha sok adatod van, vagy lassú az internetkapcsolatod; lehetővé teszi az offline működést olyan helyeken is, ahol nincs internetkapcsolat, például egy hajón vagy egy humanitárius válság idején egy katasztrófa sújtotta területen; emellett az adatok bizalmas kezelését is biztosítja. Egyes eszközök felhőeszközökkel létrehozott feldolgozókódot tartalmaznak, amely helyben fut, így internetkapcsolat nélkül gyűjti és dolgozza fel az adatokat, és ezek alapján reagál.

Erre példa egy okosotthon-eszköz, például az Apple HomePod, az Amazon Alexa vagy a Google Home. Ezek a felhőben betanított MI-modellekkel figyelik a hangodat, de az eszközön helyben futtatják őket. Az eszközök egy adott szó vagy kifejezés elhangzásakor „felébrednek”, és csak ekkor küldik el a beszédedet az interneten keresztül feldolgozásra. A beszéded egy megfelelő pontján – például amikor szünetet észlel – abbahagyják a hang továbbítását. Semmi abból, amit az ébresztőszó kimondása előtt mondasz, sem abból, amit az eszköz a figyelés befejezése után mondasz, nem kerül elküldésre az interneten keresztül az eszköz szolgáltatójának, így ezek az adatok bizalmasak maradnak.

✅ Gondolj más olyan helyzetekre, amikor fontos a magánszféra védelme, ezért az adatokat jobb lenne a hálózat peremén, nem pedig a felhőben feldolgozni. Segítségképpen gondolj az IoT-eszközök kameráira vagy más képalkotó eszközeire.

### IoT-biztonság

Minden internetkapcsolat esetében fontos szempont a biztonság. Egy régi vicc szerint az IoT rövidítésben az S a Security (biztonság) szót jelenti – csakhogy az IoT-ben nincs „S”, ami arra utal, hogy nem biztonságos.

Az IoT-eszközök felhőszolgáltatáshoz csatlakoznak, ezért csak annyira biztonságosak, amennyire az a szolgáltatás. Ha a felhőszolgáltatásod bármilyen eszköz csatlakozását engedélyezi, rosszindulatú adatokat lehet küldeni, vagy vírustámadásokat lehet indítani. Ennek nagyon is valós következményei lehetnek, mivel az IoT-eszközök kapcsolatba lépnek más eszközökkel, és vezérlik is őket. A [Stuxnet féreg](https://wikipedia.org/wiki/Stuxnet) manipulálta a centrifugák szelepeit, hogy megrongálja azokat. A hackerek kihasználták a [gyenge biztonságot is, hogy hozzáférjenek a bébiőrökhöz](https://www.npr.org/sections/thetwo-way/2018/06/05/617196788/s-c-mom-says-baby-monitor-was-hacked-experts-say-many-devices-are-vulnerable) és más otthoni megfigyelőeszközökhöz.

> 💁 Az IoT-eszközök és a hálózat peremén működő eszközök olykor az internettől teljesen elszigetelt hálózaton működnek, hogy az adatok bizalmasak és biztonságban maradjanak. Ezt a módszert [hálózati leválasztásnak](https://wikipedia.org/wiki/Air_gap_(networking)).

## Részletesebb betekintés a mikrokontrollerekbe

Az előző leckében bemutattuk a mikrokontrollereket. Most nézzük meg őket részletesebben.

### CPU

A CPU a mikrokontroller „agya”. Ez a processzor futtatja a kódodat, valamint adatokat küldhet a csatlakoztatott eszközöknek, és fogadhat tőlük. A CPU-k egy vagy több magot tartalmazhatnak – lényegében egy vagy több CPU-t, amelyek együtt futtathatják a kódodat.

A CPU-k órára támaszkodnak, amely másodpercenként több millió vagy milliárd ütemet ad. Minden egyes ütem, vagyis ciklus összehangolja a CPU által végrehajtható műveleteket. Minden ütemben a CPU végrehajthat egy utasítást a programból, például adatot kérhet le egy külső eszközről vagy matematikai műveletet végezhet. Ez a szabályos ciklus biztosítja, hogy minden művelet befejeződjön a következő utasítás feldolgozása előtt.

Minél gyorsabb az órajel, annál több utasítás dolgozható fel másodpercenként, vagyis annál gyorsabb a CPU. A CPU-sebességet [Hertzben (Hz)](https://wikipedia.org/wiki/Hertz)mérik; ez egy szabványos mértékegység, amelyben 1 Hz másodpercenként egy ciklust, vagyis egy óraütemet jelent.

> 🎓 A CPU-k sebességét gyakran MHz-ben vagy GHz-ben adják meg. 1 MHz 1 millió Hz, 1 GHz pedig 1 milliárd Hz.

> 💁 A CPU-k a programokat a [beolvasás–dekódolás–végrehajtás ciklussal](https://wikipedia.org/wiki/Instruction_cycle)hajtják végre. Minden óraütemnél a CPU beolvassa a következő utasítást a memóriából, dekódolja, majd végrehajtja, például egy aritmetikai-logikai egységgel (ALU) összead két számot. Egyes műveletek több óraütemet is igénybe vesznek, így a következő ciklus az utasítás befejeződése utáni következő ütemnél indul.

![Ábra, amely a beolvasás–dekódolás–végrehajtás ciklusait mutatja: a beolvasás a RAM-ban tárolt programból olvas ki egy utasítást, majd a CPU dekódolja és végrehajtja azt](../../../../../translated_images/hu/fetch-decode-execute.2fd6f150f6280392.webp)

A mikrokontrollerek órajele jóval alacsonyabb az asztali vagy hordozható számítógépekénél, sőt a legtöbb okostelefonénál is. A Wio Terminal például 120 MHz-en, azaz másodpercenként 120 000 000 ciklussal működő CPU-val rendelkezik.

✅ Egy átlagos PC vagy Mac többmagos, több gigahertzen működő CPU-val rendelkezik, vagyis az óraütemek másodpercenként több milliárdszor követik egymást. Nézz utána a számítógéped órajelének, és hasonlítsd össze, hányszor gyorsabb a Wio Terminalnál.

Minden órajelciklus energiát fogyaszt és hőt termel. Minél gyorsabbak az ütemek, annál nagyobb az energiafogyasztás és a hőtermelés. A PC-k hűtőbordákkal és ventilátorokkal vezetik el a hőt; ezek nélkül másodpercek alatt túlmelegednének és leállnának. A mikrokontrollerekben gyakran egyik sincs, mert jóval hűvösebben, és ezért jóval lassabban működnek. A PC-k hálózati áramról vagy nagy akkumulátorokról működnek, amelyek néhány órára elegendő energiát biztosítanak; a mikrokontrollerek viszont kis elemekről napokig, hónapokig, sőt akár évekig is működhetnek. A mikrokontrollerek magjai különböző sebességgel is működhetnek: ha kisebb a CPU terhelése, az energiafogyasztás csökkentése érdekében lassabb, kevesebb energiát igénylő magokra válthatnak.

> 💁 Néhány PC és Mac is átveszi a nagy teljesítményű, gyorsabb és a kisebb teljesítményű, lassabb magok kombinációját, és akkumulátorkímélés céljából vált közöttük. Például a legújabb Apple laptopok M1 chipje a futtatott feladattól függően négy teljesítménymag és négy energiatakarékos mag között válthat, az akkumulátor üzemidejének vagy a sebességnek az optimalizálása érdekében.

✅ Nézz utána: olvass a CPU-król a [Wikipedia CPU-ról szóló cikkében](https://wikipedia.org/wiki/Central_processing_unit)

#### Feladat

Vizsgáld meg a Wio Terminalt.

Ha a leckékhez Wio Terminalt használsz, próbáld meg megkeresni rajta a CPU-t. Keresd meg a *Hardveráttekintés* részt a [Wio Terminal termékoldalán](https://www.seeedstudio.com/Wio-Terminal-p-4509.html) a belső alkatrészek képéért, majd próbáld megkeresni a CPU-t a hátoldalon lévő átlátszó műanyag ablakon keresztül.

### Memória

A mikrokontrollereknek általában kétféle memóriájuk van: programmemória és véletlen hozzáférésű memória (RAM).

A programmemória nem felejtő memória, vagyis ami belekerül, az akkor is megmarad, ha az eszköz nem kap áramot. Ez a memória tárolja a programkódot.

A RAM a program futtatására szolgáló memória. A program által lefoglalt változókat és a perifériákról gyűjtött adatokat tartalmazza. A RAM felejtő memória: áramszünet esetén elveszik a tartalma, így a program gyakorlatilag alaphelyzetbe áll.

> 🎓 A programmemória tárolja a kódodat, és áramellátás nélkül is megőrzi.

> 🎓 A RAM a program futtatására szolgál, és áramellátás nélkül kiürül.

A CPU-hoz hasonlóan a mikrokontrollerek memóriája is nagyságrendekkel kisebb, mint egy PC-é vagy Macé. Egy tipikus PC-ben 8 gigabájt (GB) RAM lehet, vagyis 8 000 000 000 bájt, és mindegyik bájt elegendő helyet biztosít egyetlen betű vagy egy 0 és 255 közötti szám tárolására. Egy mikrokontrollernek csak néhány kilobájt (KB) RAM-ja van, egy kilobájt pedig 1000 bájt. A fent említett Wio Terminal 192 KB RAM-mal, azaz 192 000 bájttal rendelkezik – ez több mint 40 000-szer kevesebb, mint egy átlagos PC-ben!

Az alábbi ábra a 192 KB és a 8 GB közötti méretkülönbséget szemlélteti – a középen látható apró pont jelöli a 192 KB-ot.

![A 192 KB és a 8 GB összehasonlítása – az utóbbi több mint 40 000-szer nagyobb](../../../../../translated_images/hu/ram-comparison.6beb73541b42ac6f.webp)

A programok tárolására szolgáló tárhely is kisebb, mint egy PC-ben. Egy tipikus PC-ben 500 GB-os merevlemez lehet a programok tárolására, míg egy mikrokontrollerben csupán néhány kilobájt vagy esetleg néhány megabájt (MB) tárhely (1 MB = 1000 KB, azaz 1 000 000 bájt). A Wio Terminal 4 MB programtárral rendelkezik.

✅ Nézz utána egy kicsit: Mennyi RAM-mal és tárhellyel rendelkezik az a számítógép, amelyen ezt olvasod? Hogyan viszonyul ez egy mikrokontrollerhez?

### Bemenet/Kimenet

A mikrokontrollereknek bemeneti és kimeneti (I/O) csatlakozásokra van szükségük ahhoz, hogy adatokat olvassanak be érzékelőkből, és vezérlőjeleket küldjenek beavatkozóknak. Általában több általános célú bemeneti/kimeneti (GPIO) tüskét tartalmaznak. Ezek a tüskék szoftveresen bemenetként konfigurálhatók (vagyis jelet fogadnak)vagy kimenetként (vagyis jelet küldenek).

🧠⬅️ A bemeneti tüskék az érzékelőktől érkező értékek beolvasására szolgálnak

🧠➡️ A kimeneti tüskék utasításokat küldenek a beavatkozóknak

✅ Erről egy későbbi leckében többet is megtudhatsz.

#### Feladat

Ismerkedj meg a Wio Terminal eszközzel.

Ha ezekhez a leckékhez Wio Terminalt használsz, keresd meg a GPIO-tüskéket. Keresd meg a *tüskekiosztási ábra* részt a [Wio Terminal termékoldalán](https://www.seeedstudio.com/Wio-Terminal-p-4509.html) hogy megtudd, melyik tüske melyik. A Wio Terminalhoz tartozik egy matrica, amelyet a hátlapjára ragaszthatsz, és amelyen szerepelnek a tüskék számai. Ha még nem tetted meg, ragaszd fel most.

### Fizikai méret

A mikrokontrollerek általában kicsik. A legkisebbek közé tartozó [Freescale Kinetis KL03 MCU elfér egy golflabda mélyedésében](https://www.edn.com/tiny-arm-cortex-m0-based-mcu-shrinks-package/). Egy PC-ben már önmagában a CPU mérete is elérheti a 40 mm × 40 mm-t, és ebbe még nem számítanak bele a hűtőbordák és ventilátorok, amelyek nélkül a CPU néhány másodpercnél tovább nem tudna túlmelegedés nélkül működni. Ez jóval nagyobb, mint egy teljes mikrokontroller. A mikrokontrollert, házat, képernyőt és számos csatlakozót, illetve alkatrészt tartalmazó Wio Terminal fejlesztői készlet alig nagyobb, mint egy csupasz Intel i9 CPU, és lényegesen kisebb, mint a hűtőbordával és ventilátorral felszerelt CPU!

| Eszköz                          | Méret                  |
| ------------------------------- | --------------------- |
| Freescale Kinetis KL03          | 1,6 mm × 2 mm × 1 mm     |
| Wio Terminal                    | 72 mm × 57 mm × 12 mm    |
| Intel i9 CPU, hűtőborda és ventilátor | 136 mm × 145 mm × 103 mm |

### Keretrendszerek és operációs rendszerek

Alacsony sebességük és kis memóriaméretük miatt a mikrokontrollerek nem futtatnak operációs rendszert (OS) az asztali számítógépeknél megszokott értelemben. A számítógép működését biztosító operációs rendszer (Windows, Linux vagy macOS) futtatásához sok memóriára és feldolgozási teljesítményre van szükség, miközben olyan feladatokat végez, amelyekre egy mikrokontrollernek egyáltalán nincs szüksége. Ne feledd, hogy a mikrokontrollereket általában egy vagy több, nagyon konkrét feladat végrehajtására programozzák, ellentétben az általános célú számítógépekkel, például a PC-kkel vagy Mac-ekkel, amelyeknek kezelőfelületet kell biztosítaniuk, zenét vagy filmeket kell lejátszaniuk, dokumentumok vagy kód írására szolgáló eszközöket kell nyújtaniuk, játékokat kell futtatniuk vagy az internet böngészését kell lehetővé tenniük.

Operációs rendszer nélküli mikrokontroller programozásához szükséged van olyan eszközökre, amelyekkel úgy építheted fel a kódodat, hogy a mikrokontroller futtatni tudja, és olyan API-kat használhatsz, amelyekkel kommunikálhatsz a perifériákkal. Minden mikrokontroller különbözik, ezért a gyártók általában szabványos keretrendszereket támogatnak. Ezek segítségével követhetsz egy szabványos „receptet” a kód felépítéséhez, amely így bármely, az adott keretrendszert támogató mikrokontrolleren futtatható.

A mikrokontrollereket operációs rendszerrel is programozhatod – ezt gyakran valós idejű operációs rendszernek (RTOS)nevezik, mivel ezeket úgy tervezték, hogy valós időben kezeljék az adatok perifériákhoz történő küldését és az onnan érkező adatok fogadását. Ezek az operációs rendszerek nagyon kis erőforrásigényűek, és többek között az alábbi funkciókat biztosítják:

* Többszálúság, amellyel a kódod egyszerre több kódblokkot is futtathat, akár több magon, akár egyetlen magon felváltva
* Hálózatkezelés a biztonságos internetes kommunikációhoz
* Grafikus felhasználói felület (GUI) elemek felhasználói felületek létrehozásához (UI) képernyővel rendelkező eszközökön.

✅ Olvass utána néhány különböző RTOS-nek: [Azure RTOS](https://azure.microsoft.com/services/rtos/?WT.mc_id=academic-17441-jabenn), [FreeRTOS](https://www.freertos.org), [Zephyr](https://www.zephyrproject.org)

#### Arduino

![Az Arduino logója](../../../../../images/arduino-logo.svg)

[Az Arduino](https://www.arduino.cc) valószínűleg a legnépszerűbb mikrokontrolleres keretrendszer, különösen a diákok, a hobbisták és a barkácsolók körében. Az Arduino egy nyílt forráskódú elektronikai platform, amely szoftvert és hardvert egyesít. Arduino-kompatibilis lapokat vásárolhatsz közvetlenül az Arduinótól vagy más gyártóktól, majd az Arduino keretrendszer használatával programozhatod őket.

Az Arduino-lapokat C vagy C++ nyelven programozzák. A C/A C++ lehetővé teszi, hogy a kódod kis méretűre forduljon és gyorsan fusson, ami szükséges egy korlátozott erőforrású eszközön, például egy mikrokontrolleren. Egy Arduino-alkalmazás központi részét sketchnek nevezik; ez C/C++ kód, amely 2 függvényt tartalmaz – `setup` és `loop`. A lap indulásakor először az Arduino keretrendszer kódja futtatja a `setup` függvényt, majd újra és újra elindítja a `loop` függvényt, amely folyamatosan fut, amíg az eszközt ki nem kapcsolják.

A beállításokat a `setup` függvényben írnád meg, például itt csatlakoznál a Wi-Fi-hez és a felhőszolgáltatásokhoz, vagy inicializálnád a bemeneti és kimeneti tüskéket. A ciklus kódja ezután feldolgozási műveleteket végezhet, például beolvashat egy értéket egy érzékelőről, majd elküldheti a felhőbe. Általában minden ciklusba késleltetést is beiktatsz. Ha például azt szeretnéd, hogy az érzékelő adatai 10 másodpercenként kerüljenek elküldésre, a ciklus végére 10 másodperces késleltetést teszel, így a mikrokontroller alvó módba léphet, energiát takaríthat meg, majd 10 másodperc múlva szükség esetén újra végrehajthatja a ciklust.

![Egy Arduino sketch először a setup függvényt futtatja, majd ismételten végrehajtja a loop függvényt](../../../../../translated_images/hu/arduino-sketch.79590cb837ff7a7c.webp)

✅ Ezt a programfelépítést *eseményciklusnak* vagy *üzenetciklusnak*. nevezik. Sok alkalmazás a háttérben ezt használja, és ez a Windows, macOS vagy Linux rendszereken futó asztali alkalmazások többségénél is a szabványos megoldás. Az `loop` a felhasználói felület elemeitől, például gomboktól, vagy olyan eszközöktől, mint a billentyűzet, érkező üzenetekre figyel, és reagál rájuk. Erről bővebben olvashatsz ebben a cikkben: [cikk az eseményciklusról](https://wikipedia.org/wiki/Event_loop).

Az Arduino szabványos könyvtárakat biztosít a mikrokontrollerekkel és a bemeneti/kimeneti tüskékkel való kommunikációhoz. A háttérben különböző megvalósításokat használ, hogy többféle mikrokontrolleren is működjön. Például a [`delay` függvény](https://www.arduino.cc/reference/en/language/functions/time/delay/) egy meghatározott időre szünetelteti a programot, a [`digitalRead` függvény](https://www.arduino.cc/reference/en/language/functions/digital-io/digitalread/) pedig beolvassa a megadott tüske `HIGH` vagy `LOW` értékét, függetlenül attól, hogy a kód melyik lapon fut. Ezeknek a szabványos könyvtáraknak köszönhetően az egyik lapra írt Arduino-kód más Arduino-lapra is újrafordítható és futtatható, feltéve, hogy a tüskék megegyeznek, és a lapok ugyanazokat a funkciókat támogatják.

Számos külső fejlesztőtől származó Arduino-könyvtár érhető el, amelyekkel további funkciókkal bővítheted az Arduino-projektjeidet, például érzékelőket és beavatkozókat használhatsz, vagy IoT-felhőszolgáltatásokhoz csatlakozhatsz.

##### Feladat

Ismerkedj meg a Wio Terminal eszközzel.

Ha ezekhez a leckékhez Wio Terminalt használsz, olvasd át újra az előző leckében írt kódot. Keresd meg a `setup` és a `loop` függvényt. Figyeld a soros kimenetet, és ellenőrizd, hogy a loop függvény ismételten lefut. Próbálj kódot hozzáadni a `setup` függvényhez, amely adatokat ír a soros portra, majd figyeld meg, hogy ez a kód minden újraindításkor csak egyszer fut le. Az eszköz oldalán lévő bekapcsológombbal indítsd újra az eszközt, így ellenőrizheted, hogy a kód minden újraindításkor lefut.

## Részletesebben az egylapos számítógépekről

Az előző leckében bemutattuk az egylapos számítógépeket. Most vizsgáljuk meg őket alaposabban.

### Raspberry Pi

![A Raspberry Pi logója](../../../../../translated_images/hu/raspberry-pi-logo.4efaa16605cee054.webp)

A [Raspberry Pi Alapítvány](https://www.raspberrypi.org) egy 2009-ben alapított brit jótékonysági szervezet, amelynek célja az informatikai ismeretek, különösen az iskolai szintű informatikai oktatás népszerűsítése. E küldetés részeként kifejlesztettek egy Raspberry Pi nevű egylapos számítógépet. A Raspberry Pi jelenleg három változatban kapható: teljes méretű verzióban, kisebb Pi Zero változatban, valamint egy számítási modul formájában, amely beépíthető a kész IoT-eszközödbe.

![Egy Raspberry Pi 4](../../../../../translated_images/hu/raspberry-pi-4.fd4590d308c3d456.webp)

A teljes méretű Raspberry Pi legújabb változata a Raspberry Pi 4B. Ebben egy négymagos (4 magos) CPU működik 1,5 GHz-en; 2, 4 vagy 8 GB RAM-mal, gigabites Ethernettel, Wi-Fi-vel, 4K-s képernyőket támogató 2 HDMI-porttal, hang- és kompozit videokimenettel, valamint USB-portokkal rendelkezik (2 USB 2.0, 2 USB 3.0), 40 GPIO-tüskével, Raspberry Pi kameramodulhoz való kameracsatlakozóval és SD-kártyahellyel. Mindez egy 88 mm × 58 mm × 19,5 mm-es lapon kap helyet, amelyet 3 A-es USB-C tápegység működtet. Az ára 35 amerikai$dollár, vagyis jóval olcsóbb egy PC-nél vagy Macnél.

> 💁 Létezik Pi400 is, amely egy billentyűzetbe épített Pi4-et tartalmazó, teljes körű számítógép.

![Egy Raspberry Pi Zero](../../../../../translated_images/hu/raspberry-pi-zero.f7a4133e1e7d54bb.webp)

A Pi Zero jóval kisebb és kevesebb energiát fogyaszt. Egymagos, 1 GHz-es CPU-val, 512 MB RAM-mal és Wi-Fi-vel rendelkezik (a Zero W modellben), továbbá egyetlen HDMI-porttal, egy micro-USB-porttal, 40 GPIO-tüskével, Raspberry Pi kameramodulhoz való kameracsatlakozóval és SD-kártyahellyel. Mérete 65 mm × 30 mm × 5 mm, és nagyon kevés energiát fogyaszt. A Zero ára 5 amerikai$dollár, a Wi-Fi-s változaté pedig 10 amerikai$10.

> 🎓 Mindkét eszköz CPU-ja ARM-processzor, ellentétben az Intel/vagy az AMD x86-os, illetve x64-es processzoraival, amelyek a legtöbb PC-ben és Macben megtalálhatók. Ezek hasonlítanak egyes mikrokontrollerek CPU-ihoz, és szinte minden mobiltelefonban, a Microsoft Surface X-ben, valamint az új, Apple Silicon alapú Apple Mac gépekben is ilyen processzor található.

A Raspberry Pi minden változata a Raspberry Pi OS nevű Debian Linux-változatot futtatja. Ez elérhető asztali környezet nélküli, könnyű változatban, amely tökéletes olyan „fej nélküli” projektekhez, amelyekhez nincs szükség képernyőre, valamint teljes változatban is, amely teljes asztali környezetet, webböngészőt, irodai alkalmazásokat, kódolási eszközöket és játékokat tartalmaz. Mivel az operációs rendszer a Debian Linux egyik változata, bármely, Debianon futó és a Pi-ben lévő ARM-processzorhoz készült alkalmazást vagy eszközt telepíthetsz rá.

#### Feladat

Ismerkedj meg a Raspberry Pi eszközzel.

Ha ezekhez a leckékhez Raspberry Pi-t használsz, olvass utána a lapon található különböző hardverösszetevőknek.

* A használt processzorokról részleteket találsz a [Raspberry Pi hardverdokumentációs oldalán](https://www.raspberrypi.org/documentation/hardware/raspberrypi/). Olvass utána az általad használt Pi processzorának.
* Keresd meg a GPIO-tüskéket. A következő oldalon olvashatsz róluk bővebben: [Raspberry Pi GPIO-dokumentáció](https://www.raspberrypi.org/documentation/hardware/raspberrypi/gpio/README.md). A [GPIO-tüskék használati útmutatója](https://www.raspberrypi.org/documentation/usage/gpio/README.md) segítségével azonosítsd a Pi különböző tüskéit.

### Egylapos számítógépek programozása

Az egylapos számítógépek teljes értékű számítógépek, teljes operációs rendszert futtatnak. Ez azt jelenti, hogy számos programozási nyelv, keretrendszer és eszköz használható a programozásukhoz. Ez eltér a mikrokontrollerektől, amelyek olyan keretrendszerekre támaszkodnak, mint az Arduino, és ezek támogatására van szükségük. A legtöbb programozási nyelvhez tartoznak könyvtárak, amelyekkel elérhetők a GPIO-tüskék, így adatok küldhetők az érzékelőknek és a beavatkozóknak, illetve fogadhatók tőlük.

✅ Milyen programozási nyelveket ismersz? Támogatják ezeket Linuxon?

A Raspberry Pi-re készülő IoT-alkalmazások leggyakoribb programozási nyelve a Python. A Pi-hez készült hardvereknek hatalmas ökoszisztémája van, és ezek szinte mindegyikéhez mellékelik a használatukhoz szükséges kódot Python-könyvtár formájában. Egyes ökoszisztémák úgynevezett „hat”-ekre épülnek – azért hívják őket így, mert kalapként ülnek a Pi tetején, és egy nagy csatlakozóval kapcsolódnak a 40 GPIO-tüskéhez. Ezek a kiegészítők további képességeket nyújtanak, például képernyőket, érzékelőket, távirányítós autókat vagy olyan adaptereket, amelyekkel szabványos kábelekkel csatlakoztathatsz érzékelőket.

### Egylapos számítógépek használata professzionális IoT-telepítésekben

Az egylapkás számítógépeket professzionális IoT-telepítésekhez használják, nem csupán fejlesztőkészletként. Hatékony megoldást nyújthatnak a hardver vezérlésére és összetett feladatok, például gépi tanulási modellek futtatására. Például létezik egy [Raspberry Pi 4 számítási modul](https://www.raspberrypi.org/blog/raspberry-pi-compute-module-4/), amely a Raspberry Pi 4 teljes teljesítményét nyújtja, de kompaktabb és olcsóbb kivitelben, a legtöbb csatlakozó nélkül, és egyedi hardverbe való beépítésre tervezték.

---

## 🚀 Kihívás

Az előző lecke kihívása az volt, hogy sorolj fel minél több IoT-eszközt, amelyek megtalálhatók az otthonodban, az iskoládban vagy a munkahelyeden. Mit gondolsz, az ezen a listán szereplő eszközök mindegyike mikrokontrollerre vagy egylapkás számítógépre épül, esetleg mindkettőre?

## Előadás utáni kvíz

[Előadás utáni kvíz](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/4)

## Áttekintés és önálló tanulás

* Olvasd el az [Arduino kezdő útmutatóját](https://www.arduino.cc/en/Guide/Introduction), hogy többet megtudj az Arduino platformról.
* Olvasd el a [Raspberry Pi 4 bemutatását](https://www.raspberrypi.org/products/raspberry-pi-4-model-b/), hogy többet megtudj a Raspberry Pi számítógépekről.
* Tudj meg többet néhány fogalomról és rövidítésről az [Electrical Engineering Journal „What the FAQ are CPUs, MPUs, MCUs, and GPUs” című cikkéből](https://www.eejournal.com/article/what-the-faq-are-cpus-mpus-mcus-and-gpus/).

✅ Ezeknek az útmutatóknak és a [hardveres útmutatóban](../../../hardware.md) található hivatkozásokon keresztül megadott költségeknek a segítségével döntsd el, melyik hardverplatformot szeretnéd használni, vagy inkább virtuális eszközt használnál.

## Feladat

[Mikrokontrollerek és egylapkás számítógépek összehasonlítása](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->