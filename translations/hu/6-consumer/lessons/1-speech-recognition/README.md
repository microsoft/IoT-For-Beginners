# Beszédfelismerés IoT-eszközzel

![Az óra áttekintése sketchnote formájában](../../../../../translated_images/hu/lesson-21.e34de51354d6606f.webp)

> Sketchnote: [Nitya Narasimhan](https://github.com/nitya). Kattints a képre a nagyobb változat megtekintéséhez.

Ez a videó áttekintést nyújt az Azure beszédszolgáltatásáról, amelyről ebben a leckében lesz szó:

[![A Cognitive Services Speech-erőforrás használatának megkezdése a Microsoft Azure YouTube-csatornáján](https://img.youtube.com/vi/iW0Fw0l3mrA/0.jpg)](https://www.youtube.com/watch?v=iW0Fw0l3mrA)

> 🎥 Kattints a fenti képre a videó megtekintéséhez

## Lecke előtti kvíz

[Lecke előtti kvíz](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/41)

## Bevezetés

„Alexa, állíts be egy 12 perces időzítőt”

„Alexa, mennyi van még az időzítőből?”

„Alexa, állíts be egy 8 perces időzítőt brokkoli párolása néven”

Az okoseszközök egyre inkább elterjednek. Nemcsak okoshangszórók formájában, például HomePodként, Echóként és Google Home-ként, hanem a telefonjainkba, óráinkba, sőt még a lámpatestekbe és termosztátokba is beépülnek.

> 💁 Legalább 19 hangasszisztenssel rendelkező eszköz van az otthonomban, és ezek csak azok, amelyekről tudok!

A hangvezérlés a korlátozott mozgásképességű emberek számára is hozzáférhetővé teszi az eszközöket. Legyen szó akár veleszületett, például karok hiányával járó maradandó fogyatékosságról, akár átmeneti fogyatékosságról, például kartörésről, vagy arról, hogy tele van a kezünk bevásárlással vagy kisgyerekekkel, az otthonunk hanggal, nem pedig kézzel történő vezérlése új lehetőségeket nyit meg. Ha a baba pelenkázása és egy fékezhetetlen totyogó mellett azt kiáltjuk, hogy „Hé, Siri, csukd be a garázsajtót”, az apró, de hatásos javulást jelenthet az életünkben.

A hangasszisztensek egyik legnépszerűbb felhasználási módja az időzítők beállítása, különösen a konyhai időzítőké. Nagy segítség a konyhában, ha több időzítőt is beállíthatunk pusztán a hangunkkal – nem kell abbahagynunk a tésztadagasztást vagy a leveskeverést, és a gombóctölteléket sem kell lemosnunk a kezünkről ahhoz, hogy használjunk egy hagyományos időzítőt.

Ebben a leckében megtanulod, hogyan építhetsz beszédfelismerést IoT-eszközökbe. Megismerkedsz a mikrofonokkal mint érzékelőkkel, megtanulod, hogyan rögzíthetsz hangot egy IoT-eszközhöz csatlakoztatott mikrofonnal, és hogyan alakíthatod át mesterséges intelligenciával a hallottakat szöveggé. A projekt hátralévő részében egy intelligens konyhai időzítőt készítesz, amely több nyelven, hangvezérléssel is képes időzítőt beállítani.

Ebben a leckében a következőkről lesz szó:

* [Mikrofonok](#microphones)
* [Hang rögzítése az IoT-eszközöddel](#capture-audio-from-your-iot-device)
* [Beszédből szöveg](#speech-to-text)
* [Beszéd átalakítása szöveggé](#convert-speech-to-text)

## Mikrofonok

A mikrofonok analóg érzékelők, amelyek a hanghullámokat elektromos jelekké alakítják. A levegő rezgései miatt a mikrofon alkatrészei nagyon kis mértékben elmozdulnak, ami apró változásokat idéz elő az elektromos jelekben. Ezeket a változásokat aztán felerősítik, hogy elektromos kimeneti jelet hozzanak létre.

### Mikrofontípusok

A mikrofonoknak számos típusuk van:

* Dinamikus – A dinamikus mikrofonokban egy mozgó membránhoz rögzített mágnes egy huzaltekercsben mozog, elektromos áramot keltve. Ez a legtöbb hangszóró működésének az ellentéte: azoknál az elektromos áram mozgat egy huzaltekercsben lévő mágnest, amely így elmozdítja a membránt, és hangot hoz létre. Ez azt jelenti, hogy a hangszórók dinamikus mikrofonként, a dinamikus mikrofonok pedig hangszóróként is használhatók. Az olyan eszközöknél, mint a kaputelefonok, ahol a felhasználó vagy hallgat, vagy beszél, de a kettőt nem egyszerre teszi, ugyanaz az eszköz hangszóróként és mikrofonként is működhet.

    A dinamikus mikrofonok működéséhez nincs szükség tápellátásra, az elektromos jelet teljes egészében maga a mikrofon hozza létre.

    ![Patti Smith egy Shure SM58 mikrofonba énekel (dinamikus kardioid típusú) mikrofon](../../../../../translated_images/hu/dynamic-mic.8babac890a2d80df.webp)

* Szalag – A szalagmikrofonok hasonlítanak a dinamikus mikrofonokhoz, azzal a különbséggel, hogy membrán helyett fémszalag van bennük. Ez a szalag mágneses térben mozogva elektromos áramot kelt. A dinamikus mikrofonokhoz hasonlóan a szalagmikrofonok működéséhez sincs szükség tápellátásra.

    ![Edmund Lowe amerikai színész egy rádiómikrofon előtt áll (feliratozva: (NBC) Blue Network), kezében a forgatókönyvvel, 1942](../../../../../translated_images/hu/ribbon-mic.eacc8e092c7441ca.webp)

* Kondenzátor – A kondenzátormikrofonokban egy vékony fémmembrán és egy rögzített fém hátlap található. Mindkettőre elektromos töltést kapcsolnak, és ahogy a membrán rezeg, a lemezek közötti statikus töltés megváltozik, így jelet hoz létre. A kondenzátormikrofonok működéséhez tápellátás szükséges, ezt nevezik *fantomtápnak*.

    ![Az AKG Acoustics C451B kis membrános kondenzátormikrofonja](../../../../../translated_images/hu/condenser-mic.6f6ed5b76ca19e0e.webp)

* MEMS – A mikroelektromechanikai rendszerek mikrofonjai, vagyis a MEMS-mikrofonok egy chipre épített mikrofonok. Egy szilíciumchipre maratott, nyomásérzékeny membránnal rendelkeznek, és a kondenzátormikrofonokhoz hasonlóan működnek. Ezek a mikrofonok nagyon aprók lehetnek, és áramkörökbe is beépíthetők.

    ![Egy MEMS-mikrofon egy áramköri lapon](../../../../../translated_images/hu/mems-microphone.80574019e1f5e4d9.webp)

    A fenti képen a **LEFT** feliratú chip egy MEMS-mikrofon, amelynek membránja kevesebb mint egy milliméter széles.

✅ Nézz utána: Milyen mikrofonok vannak körülötted – a számítógépedben, a telefonodban, a fejhallgatódban vagy más eszközeidben? Milyen típusúak ezek a mikrofonok?

### Digitális hang

A hang finom részleteket hordozó analóg jel. Ahhoz, hogy ezt a jelet digitálissá alakítsuk, másodpercenként sok ezer alkalommal kell mintát venni belőle.

> 🎓 A mintavételezés során a hangjelet egy olyan digitális értékké alakítjuk, amely az adott időpillanatban jellemzi a jelet.

![Vonaldiagram, amelyen egy jel és az egyenlő időközönként felvett diszkrét minták láthatók](../../../../../translated_images/hu/sampling.6f4fadb3f2d9dfe7.webp)

A digitális hang mintavételezése impulzuskód-modulációval, azaz PCM-mel történik. A PCM során leolvassuk a jel feszültségét, majd egy meghatározott méretű értékkészletből kiválasztjuk a feszültséghez legközelebbi diszkrét értéket.

> 💁 A PCM-re úgy is gondolhatsz, mint az impulzusszélesség-moduláció (PWM) érzékelőkhöz készült változatára (A PWM-ről korábban, a(z) [Kezdő projekt 3. leckéjében](../../../1-getting-started/lessons/3-sensors-and-actuators/README.md#pulse-width-modulation))volt szó. A PCM az analóg jelet digitálissá alakítja, a PWM pedig a digitális jelet analóggá.

A legtöbb zenei streaming szolgáltatás például 16 vagy 24 bites hangot kínál. Ez azt jelenti, hogy a feszültséget olyan értékké alakítják, amely elfér egy 16 vagy 24 bites egész számban. A 16 bites hang értéke −32 768 és 32 767 közé esik, a 24 bitesé pedig −8 388 608 és 8 388 607 közé. Minél több bitet használunk, annál közelebb kerül a minta ahhoz, amit ténylegesen hallunk.

> 💁 Talán hallottál már a 8 bites hangról, amelyet gyakran LoFi néven emlegetnek. Ennél a hangot mindössze 8 bittel mintavételezik, így az értéktartomány −128-tól 127-ig terjed. Az első számítógépes hangok hardveres korlátok miatt csak 8 bitesek voltak, ezért ez gyakran felbukkan a retró videojátékokban.

Ezeket a mintákat másodpercenként sok ezer alkalommal veszik, jól meghatározott, KHz-ben mért mintavételezési frekvenciával (több ezer leolvasás másodpercenként). A zenei streaming szolgáltatások a legtöbb hang esetében 48 KHz-es frekvenciát használnak, de egyes „veszteségmentes” hanganyagoknál akár 96 KHz-es vagy 192 KHz-es értéket is alkalmaznak. Minél magasabb a mintavételezési frekvencia, annál közelebb áll a hang az eredetihez – egy bizonyos határig. Vita tárgya, hogy az emberek képesek-e különbséget tenni a 48 KHz-nél magasabb frekvenciák között.

✅ Nézz utána: Ha használsz zenei streaming szolgáltatást, milyen mintavételezési frekvenciát és bitmélységet alkalmaz? Ha CD-ket hallgatsz, milyen mintavételezési frekvenciájú és bitmélységű a CD-hang?

A hangadatoknak többféle formátuma van. Valószínűleg hallottál már MP3-fájlokról – ezek olyan tömörített hangadatok, amelyek minőségromlás nélkül kisebb méretűvé alakíthatók. A tömörítetlen hangot gyakran WAV-fájlként tárolják. Ez a fájl 44 bájtnyi fejlécadatot, majd nyers hangadatot tartalmaz. A fejléc többek között olyan információkat tartalmaz, mint a mintavételezési frekvencia (például 16 KHz esetén 16000) és a mintaméret (16 esetén 16 bites), valamint a csatornák száma. A fejléc után a WAV-fájl a nyers hangadatokat tartalmazza.

> 🎓 A csatornák száma azt jelöli, hogy hány különböző hangfolyam alkotja a hangot. Például egy bal és jobb oldali hangot tartalmazó sztereó hangnak 2 csatornája van. Egy házimozirendszer 7.1-es térhangzása 8 csatornát használ.

### Hangadatok mérete

A hangadatok viszonylag nagy méretűek. Például, ha tömörítetlen, 16 bites hangot rögzítünk 16 KHz-es frekvenciával (ami a beszédfelismerő modell használatához elegendő frekvencia), másodpercenként 32 KB adat keletkezik:

* A 16 bit mintánként 2 bájtot jelent (1 bájt 8 bitből áll).
* A 16 KHz másodpercenként 16 000 mintát jelent.
* 16 000 × 2 bájt = 32 000 bájt másodpercenként.

Ez kevés adatnak tűnhet, de ha korlátozott memóriájú mikrokontrollert használsz, ez már sok lehet. A Wio Terminal például 192 KB memóriával rendelkezik, amelyben a programkódnak és a változóknak is el kell férniük. Még ha a programkódod apró is lenne, akkor sem tudnál 5 másodpercnél több hangot rögzíteni.

A mikrokontrollerek további tárhelyet, például SD-kártyát vagy flashmemóriát is használhatnak. Ha hangot rögzítő IoT-eszközt építesz, nemcsak arról kell gondoskodnod, hogy legyen további tárhelyed, hanem arról is, hogy a kód közvetlenül oda írja a mikrofon által rögzített hangot, és amikor elküldöd a felhőbe, a webes kérés a tárhelyről továbbítsa az adatokat. Így elkerülheted, hogy elfogyjon a memória, mert egyszerre próbálod a teljes hangadatblokkot a memóriában tartani.

## Hang rögzítése az IoT-eszközöddel

Az IoT-eszközödhöz mikrofont csatlakoztathatsz, amellyel hangot rögzíthetsz, hogy azt később szöveggé alakítsd. Hangszórókat is csatlakoztathatsz hozzá, hogy hangot játsszon le. A későbbi leckékben hangos visszajelzésre használjuk majd őket, de érdemes már most beállítani a hangszórókat a mikrofon teszteléséhez.

### Feladat – a mikrofon és a hangszórók beállítása

Kövesd az eszközöd mikrofonjának és hangszóróinak beállításához tartozó útmutatót:

* [Arduino – Wio Terminal](wio-terminal-microphone.md)
* [Egylapos számítógép – Raspberry Pi](pi-microphone.md)
* [Egylapos számítógép – virtuális eszköz](virtual-device-microphone.md)

### Feladat – hang rögzítése

Kövesd az IoT-eszközödön történő hangrögzítéshez tartozó útmutatót:

* [Arduino – Wio Terminal](wio-terminal-audio.md)
* [Egylapos számítógép – Raspberry Pi](pi-audio.md)
* [Egylapos számítógép – virtuális eszköz](virtual-device-audio.md)

## Beszédből szöveg

A beszédből szöveg, más néven beszédfelismerés során mesterséges intelligenciával a hangjelben elhangzó szavakat szöveggé alakítjuk.

### Beszédfelismerő modellek

A beszéd szöveggé alakításához a hangjel mintáit csoportokba rendezzük, majd egy visszacsatolt neurális hálózatra épülő gépi tanulási modellnek adjuk át (RNN). Ez egy olyan gépi tanulási modell, amely a korábbi adatok alapján döntést hozhat a beérkező adatokról. Az RNN például felismerheti az egyik hangmintacsoportban a „Hel” hangot, majd amikor egy másik csoportot kap, amely szerinte a „lo” hangot tartalmazza, összekapcsolhatja ezt az előző hanggal, felismerheti, hogy a „Hello” érvényes szó, és ezt választhatja eredményként.

A gépi tanulási modellek mindig azonos méretű adatot fogadnak. A korábbi leckében készített képosztályozó átméretezi a képeket egy rögzített méretre, majd feldolgozza őket. A beszédmodelleknek is rögzített méretű hangrészleteket kell feldolgozniuk. A beszédmodelleknek több előrejelzés eredményét kell összekapcsolniuk a válasz megadásához, hogy különbséget tudjanak tenni például a „Hi” és a „Highway”, vagy a „flock” és a „floccinaucinihilipilification” között.

A beszédmodellek már arra is elég fejlettek, hogy felismerjék a szövegkörnyezetet, és a további hangok feldolgozása során kijavítsák az általuk felismert szavakat. Ha például azt mondod: „Elmentem a boltba, hogy vegyek két banánt és egy almát is”, három azonosan hangzó, de eltérően írt szót használsz: „to”, „two” és „too”. A beszédmodellek képesek megérteni a szövegkörnyezetet, és kiválasztani a megfelelő írásmódot.

> 💁 Egyes beszédszolgáltatások testre szabhatók, hogy zajos környezetben, például gyárakban, vagy iparágspecifikus szavak, például vegyületek neveinek felismerésekor jobban működjenek. Ezeket a testreszabásokat hangminták és azok átiratainak megadásával tanítják be, és transzfertanulással működnek, ugyanúgy, ahogyan egy korábbi leckében néhány képpel betanítottad a képosztályozót.

### Adatvédelem

A beszéd szöveggé alakításakor egy fogyasztói IoT-eszközben rendkívül fontos az adatvédelem. Ezek az eszközök folyamatosan figyelik a hangokat, ezért fogyasztóként nem szeretnéd, hogy minden, amit mondasz, a felhőbe kerüljön és szöveggé alakuljon. Ez nemcsak sok internetes sávszélességet használ fel, hanem komoly adatvédelmi következményekkel is jár, különösen akkor, ha egyes okoseszköz-gyártók véletlenszerűen kiválasztanak hangfelvételeket, amelyeket [emberek összevetnek a létrehozott szöveggel, hogy segítsék a modelljük fejlesztését](https://www.theverge.com/2019/4/10/18305378/amazon-alexa-ai-voice-assistant-annotation-listen-private-recordings).

Azt szeretnéd, hogy az okoseszközöd csak akkor küldjön hangot feldolgozásra a felhőbe, amikor használod, ne pedig akkor, amikor az otthonodban hall hangokat, amelyek között bizalmas megbeszélések vagy intim együttlétek is lehetnek. A legtöbb okoseszköz úgy működik, hogy egy *ébresztőszó*, – például az „Alexa”, a „Hé, Siri” vagy az „OK Google” – hatására az eszköz „felébred”, és figyelni kezdi a mondandódat, amíg beszédedben szünetet nem észlel, jelezve, hogy befejezted az eszközhöz intézett beszédet.

> Az ébresztőszó-észlelést más néven *kulcsszó-felismerésnek* vagy *kulcsszó-azonosításnak*.

Ezeket az ébresztőszavakat az eszközön észleli a rendszer, nem a felhőben. Ezekben az okoseszközökben kis MI-modellek futnak, amelyek az eszközön figyelik az ébresztőszót, és annak észlelésekor elkezdik a hang felhőbe történő továbbítását felismerés céljából. Ezek a modellek nagyon specializáltak, és kizárólag az ébresztőszóra figyelnek.

> 💁 Egyes technológiai vállalatok nagyobb adatvédelmet biztosítanak eszközeiknek azzal, hogy a beszéd szöveggé alakításának egy részét az eszközön végzik. Az Apple bejelentette, hogy a 2021-es iOS- és macOS-frissítéseinek részeként támogatni fogja az eszközön történő beszédátalakítást, és számos kérést képes lesz a felhő használata nélkül kezelni. Ez annak köszönhető, hogy eszközeik nagy teljesítményű processzorokkal rendelkeznek, amelyek képesek ML-modelleket futtatni.

✅ Mit gondolsz, milyen adatvédelmi és etikai következményei vannak annak, ha a felhőbe küldött hangfelvételeket tárolják? Tárolni kellene ezeket a hangfelvételeket, és ha igen, hogyan? Szerinted a felvételek bűnüldözési célú felhasználása megfelelő kompromisszum az adatvédelem elvesztéséért cserébe?

Az ébresztőszó észleléséhez általában a TinyML nevű technikát használják, amelynek során az ML-modelleket úgy alakítják át, hogy mikrokontrollereken is futhassanak. Ezek a modellek kis méretűek, és nagyon kevés energiát fogyasztanak futás közben.

Az ébresztőszó-modell betanításának és használatának bonyolultságát elkerülendő, az ebben a leckében készülő okos időzítő egy gombbal kapcsolja be a beszédfelismerést.

> 💁 Ha szeretnéd kipróbálni, hogyan készíthetsz a Wio Terminalon vagy a Raspberry Pi-n futó ébresztőszó-észlelő modellt, nézd meg ezt az [Edge Impulse-oktatóanyagot a hangvezérlés megvalósításáról](https://docs.edgeimpulse.com/docs/responding-to-your-voice). Ha a számítógépeddel szeretnéd ezt elvégezni, kipróbálhatod a [Microsoft dokumentációjának „Ismerkedés az egyéni kulcsszavakkal” című gyorsútmutatóját](https://docs.microsoft.com/azure/cognitive-services/speech-service/keyword-recognition-overview?WT.mc_id=academic-17441-jabenn).

## A beszéd szöveggé alakítása

![A Beszéd szolgáltatás logója](../../../../../translated_images/hu/azure-speech-logo.a1f08c4befb0159f.webp)

Ahogy egy korábbi projektben a képek osztályozásánál, a beszédet hangfájlként fogadó és szöveggé alakító, előre elkészített MI-szolgáltatások is rendelkezésre állnak. Ilyen például a Cognitive Services részeként elérhető Speech Service, egy előre elkészített MI-szolgáltatás, amelyet felhasználhatsz az alkalmazásaidban.

### Feladat – beszédalapú MI-erőforrás beállítása

1. Hozz létre egy erőforráscsoportot ehhez a projekthez, a következő néven: `smart-timer`

1. Az ingyenes beszéderőforrás létrehozásához használd a következő parancsot:

    ```sh
    az cognitiveservices account create --name smart-timer \
                                        --resource-group smart-timer \
                                        --kind SpeechServices \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    Cseréld le `<location>` arra a helyre, amelyet az erőforráscsoport létrehozásakor használtál.

1. Szükséged lesz egy API-kulcsra ahhoz, hogy a kódodból hozzáférj a beszéderőforráshoz. A kulcs lekéréséhez futtasd a következő parancsot:

    ```sh
    az cognitiveservices account keys list --name smart-timer \
                                           --resource-group smart-timer \
                                           --output table
    ```

    Másold ki az egyik kulcsot.

### Feladat – beszéd szöveggé alakítása

Kövesd a megfelelő útmutatót a beszéd szöveggé alakításához az IoT-eszközödön:

* [Arduino – Wio Terminal](wio-terminal-speech-to-text.md)
* [Egykártyás számítógép – Raspberry Pi](pi-speech-to-text.md)
* [Egykártyás számítógép – virtuális eszköz](virtual-device-speech-to-text.md)

---

## 🚀 Kihívás

A beszédfelismerés már régóta létezik, és folyamatosan fejlődik. Járj utána, mire képes jelenleg, és hasonlítsd össze, hogyan fejlődtek ezek a képességek az idők során, beleértve a gépi átírások pontosságát az emberi átírásokéhoz képest.

Mit gondolsz, mit tartogat a jövő a beszédfelismerés számára?

## Lecke utáni kvíz

[Lecke utáni kvíz](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/42)

## Áttekintés és önálló tanulás

* Olvass a különböző mikrofontípusokról és működésükről ebben a cikkben: [„Mi a különbség a dinamikus és a kondenzátormikrofonok között?” – Musician’s HQ](https://musicianshq.com/whats-the-difference-between-dynamic-and-condenser-microphones/).
* Olvass többet a Cognitive Services Speech szolgáltatásáról a [Microsoft Docs Speech szolgáltatásról szóló dokumentációjában](https://docs.microsoft.com/azure/cognitive-services/speech-service/?WT.mc_id=academic-17441-jabenn)
* Olvass a kulcsszó-felismerésről a [Microsoft Docs kulcsszó-felismerésről szóló dokumentációjában](https://docs.microsoft.com/azure/cognitive-services/speech-service/keyword-recognition-overview?WT.mc_id=academic-17441-jabenn)

## Feladat

[](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->