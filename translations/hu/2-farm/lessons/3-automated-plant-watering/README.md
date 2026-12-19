# Automatizált növényöntözés

![Az lecke vázlatos áttekintése](../../../../../translated_images/hu/lesson-7.30b5f577d3cb8e03.webp)

> Vázlat: [Nitya Narasimhan](https://github.com/nitya). Kattints a képre a nagyobb változat megtekintéséhez.

Ezt a leckét a következő részeként tartottuk: [IoT kezdőknek: 2. projekt – Digitális mezőgazdaság](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) a [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![IoT-alapú automatizált növényöntözés](https://img.youtube.com/vi/g9FfZwv9R58/0.jpg)](https://youtu.be/g9FfZwv9R58)

## Lecke előtti kvíz

[Lecke előtti kvíz](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/13)

## Bevezetés

Az előző leckében megtanultad, hogyan figyeld a talaj nedvességtartalmát. Ebben a leckében megtanulod, hogyan építsd meg egy, a talaj nedvességtartalmára reagáló automatizált öntözőrendszer alapvető elemeit. Az időzítésről is tanulsz: arról, hogy az érzékelőknek időbe telhet reagálni a változásokra, az aktuátoroknak pedig időbe telhet megváltoztatni az érzékelők által mért jellemzőket.

Ebben a leckében a következőket vesszük át:

* [Nagy teljesítményű eszközök vezérlése kis teljesítményű IoT-eszközről](#control-high-power-devices-from-a-low-power-iot-device)
* [Relé vezérlése](#control-a-relay)
* [A növény vezérlése MQTT-n keresztül](#control-a-relay)
* [Az érzékelők és az aktuátorok időzítése](#sensor-and-actuator-timing)
* [Időzítés hozzáadása a növényvezérlő kiszolgálóhoz](#add-timing-to-your-plant-control-server)

## Nagy teljesítményű eszközök vezérlése kis teljesítményű IoT-eszközről

Az IoT-eszközök alacsony feszültséggel működnek. Ez elegendő az érzékelőkhöz és az alacsony teljesítményű aktuátorokhoz, például a LED-ekhez, de túl alacsony ahhoz, hogy nagyobb berendezéseket, például az öntözéshez használt vízszivattyút vezéreljen. Még a szobanövényekhez használható kis szivattyúk is túl nagy áramot vesznek fel egy IoT fejlesztői készlethez, és kiégetnék az áramköri lapot.

> 🎓 Az áramerősség, amelynek mértékegysége az amper (A), az áramkörön áthaladó elektromosság mennyisége. A feszültség biztosítja a hajtóerőt, az áramerősség pedig azt mutatja meg, mennyit hajt. Az áramerősségről többet olvashatsz az [elektromos áramról szóló Wikipédia-oldalon](https://wikipedia.org/wiki/Electric_current).

A megoldás az, hogy a szivattyút külső tápegységhez csatlakoztatjuk, és egy aktuátorral kapcsoljuk be, ahogyan egy lámpát is bekapcsolnánk. Ehhez csupán egy kis energiára van szükség (a tested energiájának formájában) ahhoz, hogy az ujjaddal átkapcsolj egy kapcsolót, amely így a lámpát a/110 V-os/240 V-os hálózati áramhoz csatlakoztatja.

![A villanykapcsoló bekapcsolja a lámpát](../../../../../translated_images/hu/light-switch.760317ad6ab8bd6d.webp)

> 🎓 [A hálózati áram](https://wikipedia.org/wiki/Mains_electricity) a világ számos részén az országos infrastruktúrán keresztül az otthonokba és vállalkozásokhoz eljuttatott elektromos áramot jelenti.

✅ Az IoT-eszközök általában 3,3 V-ot vagy 5 V-ot tudnak biztosítani, 1 A-nél kisebb áramerősséggel (1 A) áramerősség mellett. Ezt hasonlítsd össze a hálózati árammal, amelynek feszültsége leggyakrabban 230 V (Észak-Amerikában 120 V, Japánban pedig 100 V), és akár 30 A-t felvevő eszközök működtetésére is képes.

Számos aktuátor képes erre, például olyan mechanikus eszközök, amelyeket a meglévő kapcsolókhoz rögzíthetsz, és úgy kapcsolják be azokat, mintha egy ujj tenné. A legelterjedtebb ezek közül a relé.

### Relék

A relé egy elektromechanikus kapcsoló, amely az elektromos jelet mechanikus mozgássá alakítja, és bekapcsolja a kapcsolót. A relé alapvető eleme egy elektromágnes.

> 🎓 [Az elektromágnesek](https://wikipedia.org/wiki/Electromagnet) olyan mágnesek, amelyek egy huzaltekercsen áthaladó elektromos áram hatására jönnek létre. Amikor bekapcsoljuk az áramot, a tekercs mágnesessé válik. Amikor kikapcsoljuk, a tekercs elveszíti mágnesességét.

![Bekapcsolt állapotban az elektromágnes mágneses mezőt hoz létre, és bekapcsolja a kimeneti áramkör kapcsolóját](../../../../../translated_images/hu/relay-on.4db16a0fd6b66926.webp)

A relében egy vezérlőáramkör táplálja az elektromágnest. Amikor az elektromágnes bekapcsol, magához húz egy kart, amely elmozdít egy kapcsolót, összezár egy érintkezőpárt, és teljessé teszi a kimeneti áramkört.

![Kikapcsolt állapotban az elektromágnes nem hoz létre mágneses mezőt, így kikapcsolja a kimeneti áramkör kapcsolóját](../../../../../translated_images/hu/relay-off.c34a178a2960fecd.webp)

Amikor a vezérlőáramkör kikapcsol, az elektromágnes is kikapcsol, elengedi a kart, az érintkezők pedig szétválnak, megszakítva a kimeneti áramkört. A relék digitális aktuátorok: a relére adott magas jelszint bekapcsolja, az alacsony pedig kikapcsolja.

A kimeneti áramkör további berendezések, például egy öntözőrendszer táplálására használható. Az IoT-eszköz bekapcsolhatja a relét, ezzel teljessé téve az öntözőrendszert tápláló kimeneti áramkört, így a növények öntözést kapnak. Ezután az IoT-eszköz kikapcsolhatja a relét, megszakítva az öntözőrendszer áramellátását, és elzárva a vizet.

![Egy relé bekapcsol egy szivattyút, amely vizet juttat a növényhez](../../../../../images/strawberry-pump.gif)

A fenti videón egy relé bekapcsolása látható. A relén lévő LED jelzi, hogy be van kapcsolva (egyes relékártyákon LED jelzi, hogy a relé be- vagy kikapcsolt állapotban van), az áram pedig eljut a szivattyúhoz, bekapcsolja azt, és vizet juttat a növényhez.

> 💁 A relék arra is használhatók, hogy két kimeneti áramkör között váltsanak, ne csak egyet kapcsoljanak be és ki. A kar elmozdulásakor a kapcsoló az egyik kimeneti áramkör zárása helyett egy másikat zár, amelyek általában közös tápellátást vagy közös földelést használnak.

✅ Nézz utána: Többféle relé létezik, és például abban is különbözhetnek, hogy a vezérlőáramkör bekapcsolja vagy kikapcsolja-e a relét a tápellátás rákapcsolásakor, illetve hogy több kimeneti áramkörük van-e. Ismerd meg ezeket a különböző típusokat.

A kar mozgásakor általában jól hallható kattanás jelzi, ahogy hozzáér az elektromágneshez.

> 💁 A relé úgy is beköthető, hogy a csatlakozás létrehozása valójában megszakítsa a relé áramellátását, így az kikapcsol, majd ismét áramot adjon a relének, amitől az újra bekapcsol, és így tovább. Emiatt a relé rendkívül gyorsan kattog, búgó hangot adva. Néhány első elektromos ajtócsengő berregője is így működött.

### A relé tápellátása

Az elektromágnes működtetéséhez és a kar meghúzásához nem kell sok energia; egy IoT fejlesztői készlet 3,3 V-os vagy 5 V-os kimenetéről is vezérelhető. A kimeneti áramkör a relétől függően jóval nagyobb teljesítményt is kezelhet, akár hálózati feszültséget vagy ipari felhasználásra szánt, még nagyobb teljesítményszinteket is. Így egy IoT fejlesztői készlettel öntözőrendszer vezérelhető, akár egyetlen növény kis szivattyújától egy teljes kereskedelmi gazdaság hatalmas ipari rendszeréig.

![Grove relé a megjelölt vezérlőáramkörrel, kimeneti áramkörrel és relével](../../../../../translated_images/hu/grove-relay-labelled.293e068f5c3c2a19.webp)

A fenti képen egy Grove relé látható. A vezérlőáramkör egy IoT-eszközhöz csatlakozik, és 3,3 V-tal vagy 5 V-tal kapcsolja be vagy ki a relét. A kimeneti áramkörnek két kivezetése van, amelyek közül bármelyik lehet a táp vagy a föld. A kimeneti áramkör akár 250 V-ot és 10 A-t is kezel, ami elegendő számos hálózati táplálású eszközhöz. Ennél nagyobb teljesítményszintek kezelésére alkalmas relék is kaphatók.

![Relén keresztül bekötött szivattyú](../../../../../translated_images/hu/pump-wired-to-relay.66c5cfc0d8918990.webp)

A fenti képen egy relén keresztül kapja a szivattyú a tápellátást. Egy piros vezeték köti össze az USB-tápegység +5 V-os kivezetését a relé kimeneti áramkörének egyik kivezetésével, egy másik piros vezeték pedig a kimeneti áramkör másik kivezetését a szivattyúval. Egy fekete vezeték köti össze a szivattyút az USB-tápegység földelésével. Amikor a relé bekapcsol, zárja az áramkört, így 5 V jut a szivattyúhoz, amely bekapcsol.

## Relé vezérlése

A relét az IoT fejlesztői készletedről vezérelheted.

### Feladat – relé vezérlése

A megfelelő útmutatót követve vezérelj egy relét az IoT-eszközöddel:

* [Arduino – Wio Terminal](wio-terminal-relay.md)
* [Egykártyás számítógép – Raspberry Pi](pi-relay.md)
* [Egykártyás számítógép – virtuális eszköz](virtual-device-relay.md)

## A növény vezérlése MQTT-n keresztül

Eddig a relét közvetlenül az IoT-eszköz vezérelte egyetlen talajnedvesség-mérés alapján. Egy kereskedelmi öntözőrendszerben a vezérlési logika központosított, így több érzékelő adatai alapján hozhat döntéseket az öntözésről, és minden beállítást egyetlen helyen lehet módosítani. Ennek szimulálásához MQTT-n keresztül vezérelheted a relét.

### Feladat – a relé vezérlése MQTT-n keresztül

1. Add hozzá a megfelelő MQTT-könyvtárakat,/pip-csomagokat és kódot a `soil-moisture-sensor` projektedhez, hogy csatlakozhass az MQTT-hez. Az ügyfélazonosító legyen `soilmoisturesensor_client` az azonosítóddal kiegészítve.

    > ⚠️ Szükség esetén hivatkozhatsz [az MQTT-hez való csatlakozásról szóló, az 1. projekt 4. leckéjében található útmutatóra](../../../1-getting-started/lessons/4-connect-internet/README.md#connect-your-iot-device-to-mqtt).

1. Add hozzá a megfelelő eszközkódot, amely a talajnedvesség-értékekkel együtt telemetriai adatokat küld. A telemetriai üzenetben a tulajdonság neve legyen `soil_moisture`.

    > ⚠️ Szükség esetén hivatkozhatsz [az MQTT-re történő telemetriaküldésről szóló, az 1. projekt 4. leckéjében található útmutatóra](../../../1-getting-started/lessons/4-connect-internet/README.md#send-telemetry-from-your-iot-device).

1. Hozz létre egy helyi kiszolgáló kódot, amely feliratkozik a telemetriai adatokra, és parancsot küld a relé vezérlésére egy ilyen nevű mappában: `soil-moisture-sensor-server`. A parancsüzenetben a tulajdonság neve legyen `relay_on`, az ügyfélazonosító pedig `soilmoisturesensor_server` az azonosítóddal kiegészítve. Használd ugyanazt a szerkezetet, mint az 1. projekt 4. leckéjében írt kiszolgálókódnál, mert a lecke későbbi részében ezt a kódot fogod tovább bővíteni.

    > ⚠️ Szükség esetén hivatkozhatsz [az MQTT-re történő telemetriaküldésről szóló útmutatóra](../../../1-getting-started/lessons/4-connect-internet/README.md#write-the-server-code) és [az MQTT-n keresztüli parancsküldésről szóló útmutatóra](../../../1-getting-started/lessons/4-connect-internet/README.md#send-commands-to-the-mqtt-broker) az 1. projekt 4. leckéjében.

1. Add hozzá a megfelelő eszközkódot, amely a kapott parancsok alapján vezérli a relét, az üzenet `relay_on` tulajdonságát használva. Ha a `relay_on` értéke `soil_moisture` nagyobb mint 450, küldj igaz értéket, máskülönben hamisat – ugyanúgy, mint az IoT-eszközre korábban hozzáadott logikában.

    > ⚠️ Szükség esetén hivatkozhatsz [az MQTT-ről érkező parancsokra való válaszadásról szóló, az 1. projekt 4. leckéjében található útmutatóra](../../../1-getting-started/lessons/4-connect-internet/README.md#handle-commands-on-the-iot-device).

> 💁 Ezt a kódot megtalálod a [code-mqtt](../../../../../2-farm/lessons/3-automated-plant-watering/code-mqtt) mappában.

Győződj meg róla, hogy a kód fut az eszközödön és a helyi kiszolgálón, majd próbáld ki a talaj nedvességtartalmának megváltoztatásával: módosítsd a virtuális érzékelő által küldött értékeket, vagy öntözd meg a talajt, illetve vedd ki belőle az érzékelőt.

## Az érzékelők és az aktuátorok időzítése

A 3. leckében egy éjszakai fényt készítettél: egy LED-et, amely azonnal bekapcsol, amint egy fényérzékelő alacsony fényszintet észlel. A fényérzékelő azonnal érzékelte a fényszint változását, az eszköz pedig gyorsan tudott reagálni; ezt csak a `loop` függvény vagy a `while True:` ciklus hossza korlátozta. IoT-fejlesztőként nem mindig számíthatsz ilyen gyors visszacsatolási ciklusra.

### A talajnedvesség időzítése

Ha az előző leckében valódi érzékelővel végezted el a talajnedvesség-mérést, észrevehetted, hogy a növény öntözése után néhány másodpercbe telt, mire csökkent a mért talajnedvesség. Ennek nem az az oka, hogy lassú az érzékelő, hanem az, hogy a víznek időre van szüksége, amíg átszivárog a talajon.

> 💁 Ha túl közel öntöztél az érzékelőhöz, azt láthattad, hogy az érték gyorsan csökkent, majd ismét emelkedett. Ezt az okozza, hogy az érzékelő közelében lévő víz szétterjed a talajban, és csökkenti az érzékelő melletti talaj nedvességtartalmát.

![A 658-as talajnedvesség-érték öntözés közben nem változik; csak akkor csökken 320-ra, amikor az öntözés után a víz átszivárgott a talajon](../../../../../translated_images/hu/soil-moisture-travel.a0e31af222cf1438.webp)

A fenti ábrán a talajnedvesség értéke 658. A növényt öntözik, de ez az érték nem változik azonnal, mert a víz még nem jutott el az érzékelőhöz. Előfordulhat, hogy az öntözés befejeződik, mielőtt a víz eléri az érzékelőt, és az érték az új nedvességszintnek megfelelően csökken.

Ha olyan kódot írnál, amely a talajnedvesség értékei alapján, relén keresztül vezérel egy öntözőrendszert, számításba kellene venned ezt a késleltetést, és intelligensebb időzítést kellene kialakítanod az IoT-eszközön.

✅ Gondold végig, hogyan oldanád meg ezt.

### Az érzékelők és az aktuátorok időzítésének vezérlése

Képzeld el, hogy egy gazdaság öntözőrendszerének megépítésével bíznak meg. A talaj típusát figyelembe véve megállapították, hogy az ott termesztett növények ideális talajnedvesség-szintjének megfelelő analóg feszültségérték 400–450.

A készüléket ugyanúgy programozhatnád, mint az éjszakai fényt: amíg az érzékelő 450 feletti értéket mér, kapcsoljon be egy relét, amely elindítja a szivattyút. A gond az, hogy a víznek időbe telik, mire a szivattyútól a talajon keresztül eljut az érzékelőhöz. Az érzékelő 450-es érték észlelésekor leállítja a víz adagolását, de a mért érték tovább csökken, miközben a szivattyúból érkező víz tovább szivárog a talajba. Ennek eredménye vízpazarlás és a gyökerek károsodásának kockázata.

✅ Ne feledd: a túl sok víz éppúgy árthat a növényeknek, mint a túl kevés, ráadásul értékes erőforrást pazarol.

A jobb megoldás annak megértése, hogy késés van az aktuátor bekapcsolása és az érzékelő által mért érték megváltozása között. Ez azt jelenti, hogy az érzékelőnek nemcsak várnia kell egy ideig, mielőtt újra megméri az értéket, hanem az aktuátort is egy időre ki kell kapcsolni a következő érzékelőmérés előtt.

Mennyi ideig legyen bekapcsolva a relé egy-egy alkalommal? Jobb az óvatosság mellett dönteni, és csak rövid időre bekapcsolni a relét, majd megvárni, amíg a víz átszivárog a talajon, aztán újra ellenőrizni a nedvességszintet. Végül is a relét újra bekapcsolhatod, hogy több vizet adj hozzá, de a vizet nem tudod eltávolítani a talajból.

> 💁 Az ilyen időzítéses vezérlés nagyban függ az általad készített IoT-eszköztől, a mérni kívánt tulajdonságtól, valamint a használt érzékelőktől és aktuátoroktól.

![Egy szivattyún keresztül vízhez csatlakoztatott szamócanövény; a szivattyú egy reléhez csatlakozik. A relé és a növényben elhelyezett talajnedvesség-érzékelő egyaránt egy Raspberry Pihez csatlakozik](../../../../../translated_images/hu/strawberry-with-pump.b410fc72ac6aabad.webp)

Például van egy szamócanövényem talajnedvesség-érzékelővel és egy relével vezérelt szivattyúval. Megfigyeltem, hogy víz hozzáadása után körülbelül 20 másodpercbe telik, mire a talajnedvesség-érték stabilizálódik. Ez azt jelenti, hogy ki kell kapcsolnom a relét, és 20 másodpercet kell várnom, mielőtt ellenőrzöm a nedvességszintet. Inkább legyen túl kevés víz, mint túl sok – a szivattyút bármikor újra bekapcsolhatom, de a növényből nem tudom kivenni a vizet.

![1. lépés: mérés. 2. lépés: víz hozzáadása. 3. lépés: várakozás, amíg a víz átszivárog a talajon. 4. lépés: újabb mérés](../../../../../translated_images/hu/soil-moisture-delay.865f3fae206db01d.webp)

Ez azt jelenti, hogy az öntözés legjobb menete valahogy így nézne ki:

* Kapcsold be a szivattyút 5 másodpercre
* Várj 20 másodpercet
* Ellenőrizd a talaj nedvességtartalmát
* Ha a szint még mindig a szükséges érték fölött van, ismételd meg a fenti lépéseket

Az 5 másodperc túl hosszú lehet a szivattyúnak, különösen akkor, ha a nedvességszint csak kissé haladja meg a szükséges értéket. Úgy tudhatod meg legjobban, milyen időzítést használj, ha kipróbálod, majd az érzékelő adatai alapján módosítod, folyamatos visszacsatolással. Ez akár finomabb időzítéshez is vezethet: például a szivattyú minden, a szükséges talajnedvesség feletti 100 egység után 1 másodpercig működik, nem pedig mindig fixen 5 másodpercig.

✅ Tájékozódj: Vannak más időzítési szempontok is? Bármikor öntözhető a növény, amikor a talaj nedvességtartalma túl alacsony, vagy vannak olyan napszakok, amikor jó, illetve nem ajánlott öntözni?

> 💁 Az automatizált kültéri öntözőrendszerek vezérlésekor az időjárás-előrejelzést is figyelembe lehet venni. Ha eső várható, az öntözést az eső elálltáig fel lehet függeszteni. Addigra a talaj lehet, hogy már elég nedves lesz, így nem is kell öntözni – ez sokkal hatékonyabb, mint eső előtt öntözni és vizet pazarolni.

## Időzítés hozzáadása a növényvezérlő kiszolgálóhoz

A kiszolgáló kódja módosítható úgy, hogy az öntözési ciklus időzítését vezérelje, és megvárja a talaj nedvességtartalmának változását. A relé időzítését vezérlő kiszolgálólogika a következő:

1. Telemetriai üzenet érkezik
1. Ellenőrizd a talaj nedvességtartalmát
1. Ha megfelelő, ne tegyél semmit. Ha a mért érték túl magas (vagyis a talaj nedvességtartalma túl alacsony) akkor:
    1. Küldj parancsot a relé bekapcsolására
    1. Várj 5 másodpercet
    1. Küldj parancsot a relé kikapcsolására
    1. Várj 20 másodpercet, amíg a talaj nedvességtartalma stabilizálódik

Az öntözési ciklus – a telemetriai üzenet fogadásától addig, amíg a rendszer újra készen áll a talaj nedvességtartalmának feldolgozására – körülbelül 25 másodpercig tart. 10 másodpercenként küldjük a talaj nedvességtartalmára vonatkozó adatokat, ezért átfedés keletkezik: új üzenet érkezhet, miközben a kiszolgáló a nedvességtartalom stabilizálódására vár. Ez újabb öntözési ciklust indíthat el.

Két lehetőség van ennek elkerülésére:

* Módosítsd az IoT-eszköz kódját úgy, hogy csak percenként küldjön telemetriát. Így az öntözési ciklus befejeződik a következő üzenet elküldése előtt.
* Iratkozz le a telemetriáról az öntözési ciklus idejére

Az első lehetőség nem mindig jó megoldás nagy gazdaságok esetén. A gazdálkodó például későbbi elemzés céljából rögzíteni szeretné a talaj nedvességtartalmát öntözés közben, hogy képet kapjon a gazdaság különböző területein zajló vízáramlásról, és célzottabban öntözhessen. A második lehetőség jobb: a kód egyszerűen figyelmen kívül hagyja a telemetriát, amikor nem tudja felhasználni, de az adatok továbbra is elérhetők más, rájuk feliratkozó szolgáltatások számára.

> 💁 Az IoT-adatokat nem csak egyetlen eszköz küldi egyetlen szolgáltatásnak: sok eszköz küldhet adatokat egy közvetítőnek, és sok szolgáltatás fogadhatja az adatokat a közvetítőtől. Például az egyik szolgáltatás figyelheti a talajnedvesség-adatokat, és egy adatbázisban tárolhatja őket későbbi elemzés céljából. Egy másik szolgáltatás ugyanezt a telemetriát figyelve az öntözőrendszert is vezérelheti.

### Feladat – időzítés hozzáadása a növényvezérlő kiszolgálóhoz

Módosítsd a kiszolgáló kódját úgy, hogy 5 másodpercig működtesse a relét, majd 20 másodpercet várjon.

1. Nyisd meg a `soil-moisture-sensor-server` mappát a VS Code-ban, ha még nincs megnyitva. Győződj meg róla, hogy a virtuális környezet aktiválva van.

1. Nyisd meg a `app.py` fájlt

1. Add hozzá a következő kódot a `app.py` fájlhoz, a meglévő importok alá:

    ```python
    import threading
    ```

    Ez az utasítás importálja a `threading` elemet a Python-könyvtárakból; a threading lehetővé teszi, hogy a Python várakozás közben más kódot futtasson.

1. Add hozzá a következő kódot a kiszolgálókód által fogadott telemetriai üzeneteket kezelő `handle_telemetry` függvény elé:

    ```python
    water_time = 5
    wait_time = 20
    ```

    Ez határozza meg, mennyi ideig működjön a relé (`water_time`), és mennyi ideig várjon utána a talaj nedvességtartalmának ellenőrzésével (`wait_time`).

1. A kód alá add hozzá a következőt:

    ```python
    def send_relay_command(client, state):
        command = { 'relay_on' : state }
        print("Sending message:", command)
        client.publish(server_command_topic, json.dumps(command))
    ```

    Ez a kód egy `send_relay_command` nevű függvényt definiál, amely MQTT-n keresztül parancsot küld a relé vezérlésére. A telemetria egy szótárként jön létre, majd JSON-karakterlánccá alakul. A `state` résznek átadott érték határozza meg, hogy a relé be- vagy kikapcsolt állapotban legyen.

1. A `send_relay_code` függvény után add hozzá a következő kódot:

    ```python
    def control_relay(client):
        print("Unsubscribing from telemetry")
        mqtt_client.unsubscribe(client_telemetry_topic)
    
        send_relay_command(client, True)
        time.sleep(water_time)
        send_relay_command(client, False)
    
        time.sleep(wait_time)
    
        print("Subscribing to telemetry")
        mqtt_client.subscribe(client_telemetry_topic)
    ```

    Ez a függvény a szükséges időzítés alapján vezérli a relét. Először leiratkozik a telemetriáról, hogy az öntözés közben ne dolgozza fel a talaj nedvességtartalmáról érkező üzeneteket. Ezután parancsot küld a relé bekapcsolására, majd vár `water_time` másodpercet, mielőtt parancsot küldene a relé kikapcsolására. Végül megvárja, hogy a talaj nedvességtartalma stabilizálódjon, még `wait_time` másodpercig. Ezután újra feliratkozik a telemetriára.

1. Módosítsd a `handle_telemetry` függvényt a következőre:

    ```python
    def handle_telemetry(client, userdata, message):
        payload = json.loads(message.payload.decode())
        print("Message received:", payload)
    
        if payload['soil_moisture'] > 450:
            threading.Thread(target=control_relay, args=(client,)).start()
    ```

    Ez a kód ellenőrzi a talaj nedvességtartalmát. Ha az érték nagyobb 450-nél, a talajt meg kell öntözni, ezért meghívja a `control_relay` függvényt. Ez a függvény külön szálon, a háttérben fut.

1. Győződj meg róla, hogy az IoT-eszközöd működik, majd futtasd ezt a kódot. Változtasd meg a talaj nedvességtartalmát, és figyeld meg, mi történik a relével: 5 másodpercre be kell kapcsolnia, majd legalább 20 másodpercig kikapcsolva kell maradnia. Csak akkor kapcsoljon be újra, ha a talaj nedvességtartalma nem megfelelő.

    ```output
    (.venv) ➜  soil-moisture-sensor-server ✗ python app.py
    Message received: {'soil_moisture': 457}
    Unsubscribing from telemetry
    Sending message: {'relay_on': True}
    Sending message: {'relay_on': False}
    Subscribing to telemetry
    Message received: {'soil_moisture': 302}
    ```

    Szimulált öntözőrendszer tesztelésére jó módszer, ha száraz talajt használsz, majd kézzel vizet öntesz rá, amíg a relé be van kapcsolva, és abbahagyod az öntést, amikor a relé kikapcsol.

> 💁 Ezt a kódot megtalálod a [code-timing](../../../../../2-farm/lessons/3-automated-plant-watering/code-timing) mappában.

> 💁 Ha szivattyúval szeretnél valódi öntözőrendszert építeni, használhatsz egy [6 V-os vízszivattyút](https://www.seeedstudio.com/6V-Mini-Water-Pump-p-1945.html) és egy [USB-s tápegységet csatlakozókapcsokkal](https://www.adafruit.com/product/3628). Győződj meg róla, hogy a szivattyú tápellátása a relén keresztül csatlakozik.

---

## 🚀 Kihívás

Eszedbe jut olyan IoT-eszköz vagy más elektromos eszköz, amelynél hasonló probléma merül fel, vagyis időbe telik, amíg az aktuátor hatása eljut az érzékelőhöz? Valószínűleg van néhány ilyen eszköz az otthonodban vagy az iskoládban.

* Milyen tulajdonságokat mérnek?
* Mennyi idő alatt változik meg a tulajdonság az aktuátor használata után?
* Rendben van, ha a tulajdonság a szükséges értéken túl változik?
* Hogyan lehet szükség esetén visszaállítani a kívánt értékre?

## Előadás utáni kvíz

[Előadás utáni kvíz](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/14)

## Áttekintés és önálló tanulás

* Olvass többet a relékről, többek között a telefonközpontokban betöltött történelmi szerepükről a [relékről szóló Wikipédia-oldalon](https://wikipedia.org/wiki/Relay).

## Feladat

[Építs hatékonyabb öntözési ciklust](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->