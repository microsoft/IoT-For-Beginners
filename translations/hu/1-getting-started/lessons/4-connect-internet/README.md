# Csatlakoztasd eszközödet az internethez

![Az óra áttekintése sketchnote formájában](../../../../../translated_images/hu/lesson-4.7344e074ea68fa54.webp)

> Sketchnote: [Nitya Narasimhan](https://github.com/nitya). Kattints a képre a nagyobb változat megtekintéséhez.

Ez a lecke a [Hello IoT sorozat részeként került megtartásra](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) a [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn)keretében. A leckét két videóban tartották meg: egyórás lecke és egyórás konzultáció, amely mélyebben foglalkozott a lecke egyes részeivel és megválaszolta a kérdéseket.

[![4. lecke: Eszköz csatlakoztatása az internethez](https://img.youtube.com/vi/O4dd172mZhs/0.jpg)](https://youtu.be/O4dd172mZhs)

[![4. lecke: Eszköz csatlakoztatása az internethez – konzultáció](https://img.youtube.com/vi/j-cVCzRDE2Q/0.jpg)](https://youtu.be/j-cVCzRDE2Q)

> 🎥 Kattints a fenti képekre a videók megtekintéséhez

## Lecke előtti kvíz

[Lecke előtti kvíz](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/7)

## Bevezetés

Az IoT-ben az **I** az **Internet** rövidítése – az IoT-eszközök számos funkcióját lehetővé tevő felhőkapcsolat és szolgáltatások összessége, az eszközhöz csatlakoztatott érzékelőktől származó mérések gyűjtésétől kezdve az aktuátorokat vezérlő üzenetek küldéséig. Az IoT-eszközök általában szabványos kommunikációs protokollal csatlakoznak egyetlen felhőalapú IoT-szolgáltatáshoz. Ez a szolgáltatás kapcsolódik az IoT-alkalmazás többi részéhez: az adatokkal kapcsolatos intelligens döntéseket hozó MI-szolgáltatásokhoz, valamint a vezérlésre és jelentéskészítésre szolgáló webalkalmazásokhoz.

> 🎓 Az érzékelőkből gyűjtött és a felhőbe küldött adatokat telemetriának nevezzük.

Az IoT-eszközök üzeneteket is fogadhatnak a felhőből. Az üzenetek gyakran parancsokat tartalmaznak, vagyis utasításokat egy művelet végrehajtására, akár belsőleg, (például újraindításra vagy a firmware frissítésére), akár egy aktuátor használatával, (például egy lámpa felkapcsolásával).

Ez a lecke bemutat néhány kommunikációs protokollt, amellyel az IoT-eszközök csatlakozhatnak a felhőhöz, valamint az általuk küldhető vagy fogadható adatok típusait. A gyakorlatban is kipróbálhatod ezeket: internetes vezérlést adsz az éjjeli lámpádhoz, és a LED vezérlési logikáját a helyben futó „szerveroldali” kódba helyezed át.

Ebben a leckében a következőkkel foglalkozunk:

* [Kommunikációs protokollok](#communication-protocols)
* [Üzenetsor-kezelési telemetriaátviteli protokoll (MQTT)](#message-queueing-telemetry-transport-mqtt)
* [Telemetria](#telemetry)
* [Parancsok](#commands)

## Kommunikációs protokollok

Az IoT-eszközök internetes kommunikációjára számos népszerű protokoll létezik. A legnépszerűbbek a közzététel//feliratkozás alapú üzenetküldésen alapulnak, és valamilyen közvetítőn keresztül működnek. Az IoT-eszközök csatlakoznak a közvetítőhöz, telemetriát tesznek közzé, és feliratkoznak a parancsokra. A felhőszolgáltatások szintén csatlakoznak a közvetítőhöz, feliratkoznak az összes telemetriaüzenetre, és parancsokat tesznek közzé egyes eszközöknek vagy eszközcsoportoknak.

![Az IoT-eszközök közvetítőhöz csatlakoznak, telemetriát tesznek közzé, és feliratkoznak a parancsokra. A felhőszolgáltatások csatlakoznak a közvetítőhöz, feliratkoznak az összes telemetriaüzenetre, és parancsokat küldenek az egyes eszközöknek.](../../../../../translated_images/hu/pub-sub.7c7ed43fe9fd15d4.webp)

Az MQTT az IoT-eszközök legnépszerűbb kommunikációs protokollja, és ezzel foglalkozik ez a lecke. További protokollok az AMQP és a HTTP,/HTTPS.

## Üzenetsor-kezelési telemetriaátviteli protokoll (MQTT)

[Az MQTT](http://mqtt.org) egy könnyű, nyílt szabványú üzenetküldési protokoll, amellyel eszközök között küldhetők üzenetek. 1999-ben tervezték olajvezetékek felügyeletére, majd 15 évvel később az IBM nyílt szabványként tette közzé.

Az MQTT egyetlen közvetítőből és több kliensből áll. Minden kliens csatlakozik a közvetítőhöz, amely a megfelelő kliensekhez irányítja az üzeneteket. Az üzeneteket névvel ellátott témakörök alapján irányítják, nem pedig közvetlenül egy-egy kliensnek küldik. Egy kliens közzétehet egy üzenetet egy témakörben, és minden, arra a témakörre feliratkozott kliens megkapja az üzenetet.

![Egy IoT-eszköz telemetriát tesz közzé a /telemetria témakörben, a felhőszolgáltatás pedig feliratkozik erre a témakörre](../../../../../translated_images/hu/mqtt.cbf7f21d9adc3e17.webp)

✅ Nézz utána! Ha sok IoT-eszközöd van, hogyan biztosíthatod, hogy az MQTT-közvetítő kezelni tudja az összes üzenetet?

### IoT-eszköz csatlakoztatása az MQTT-hez

Az éjjeli lámpa internetes vezérlésének első lépése az, hogy csatlakoztatjuk egy MQTT-közvetítőhöz.

#### Feladat

Csatlakoztasd az eszközödet egy MQTT-közvetítőhöz.

A lecke ezen részében csatlakoztatod az IoT-éjjeli lámpádat az internethez, hogy távolról vezérelhesd. A lecke későbbi részében az IoT-eszközöd MQTT-n keresztül telemetriaüzenetet küld egy nyilvános MQTT-közvetítőnek a fényerő értékével. Ezt egy általad írt szerverkód fogadja, ellenőrzi a fényerőt, majd parancsüzenetet küld vissza az eszköznek, amelyben utasítja a LED fel- vagy lekapcsolására.

Egy ilyen rendszer valós felhasználási esete lehet több fényérzékelő adatainak összegyűjtése, mielőtt egy sok lámpával rendelkező helyszínen – például egy stadionban – felkapcsolnák a világítást. Így elkerülhető, hogy felkapcsolják a lámpákat, ha csak egy érzékelőt takart el egy felhő vagy madár, a többi érzékelő viszont elegendő fényt mért.

✅ Milyen más esetben kell több érzékelő adatait kiértékelni, mielőtt parancsokat küldenénk?

Ahelyett, hogy a feladat részeként egy MQTT-közvetítő beállításának bonyodalmaival foglalkoznál, használhatsz egy nyilvános tesztkiszolgálót, amelyen a következő fut: [Eclipse Mosquitto](https://www.mosquitto.org), egy nyílt forráskódú MQTT-közvetítő. Ez a tesztközvetítő nyilvánosan elérhető a következő címen: [test.mosquitto.org](https://test.mosquitto.org), és nem szükséges hozzá fiókot létrehozni, ezért kiváló eszköz MQTT-kliensek és -kiszolgálók tesztelésére.

> 💁 Ez a tesztközvetítő nyilvános és nem biztonságos. Bárki figyelheti, amit közzéteszel, ezért ne használj olyan adatokat, amelyeket bizalmasan kell kezelni.

![A feladat folyamatábrája: a rendszer leolvassa és ellenőrzi a fényerőt, majd vezérli a LED-et](../../../../../translated_images/hu/assignment-1-internet-flow.3256feab5f052fd2.webp)

Az alábbi megfelelő lépéseket követve csatlakoztasd az eszközödet az MQTT-közvetítőhöz:

* [Arduino – Wio Terminal](wio-terminal-mqtt.md)
* [Egylapkás számítógép – Raspberry Pi/Virtuális IoT-eszköz](single-board-computer-mqtt.md)

### Részletesebben az MQTT-ről

A témakörök hierarchiába rendezhetők, és a kliensek helyettesítő karakterekkel a hierarchia különböző szintjeire iratkozhatnak fel. Például a hőmérsékleti telemetriaüzeneteket küldheted a `/telemetry/temperature` témakörbe, a páratartalomra vonatkozó üzeneteket pedig a `/telemetry/humidity` témakörbe, majd a felhőalkalmazásodban feliratkozhatsz a `/telemetry/*` témakörre, hogy mind a hőmérsékleti, mind a páratartalmi telemetriaüzeneteket megkapd.

Az üzenetek különböző szolgáltatásminőségi szintekkel küldhetők, ezek jele: (QoS). Ez határozza meg, milyen garancia vonatkozik az üzenet kézbesítésére.

* Legfeljebb egyszer – az üzenetet csak egyszer küldik el, és sem a kliens, sem a közvetítő nem tesz további lépéseket a kézbesítés visszaigazolására („küldd el, és felejtsd el”).
* Legalább egyszer – a küldő többször újraküldi az üzenetet, amíg visszaigazolást nem kap (visszaigazolt kézbesítés).
* Pontosan egyszer – a küldő és a fogadó kétlépcsős kézfogást hajt végre annak biztosítására, hogy az üzenetből csak egy példány érkezzen meg (garantált kézbesítés).

✅ Milyen esetekben lehet szükség garantált kézbesítésű üzenetre a „küldd el, és felejtsd el” módszer helyett?

Bár a névben szerepel az, hogy Message Queueing ((az MQTT betűszava)), valójában nem támogat üzenetsorokat. Ez azt jelenti, hogy ha egy kliens lecsatlakozik, majd újra csatlakozik, nem kapja meg a lecsatlakozás alatt küldött üzeneteket, kivéve azokat, amelyek feldolgozását már megkezdte a QoS-folyamat segítségével. Az üzenetekhez megtartási jelző állítható be. Ha ez be van állítva, az MQTT-közvetítő eltárolja az adott témakörben utoljára küldött, ezzel a jelzővel ellátott üzenetet, és elküldi minden olyan kliensnek, amely később feliratkozik a témakörre. Így a kliensek mindig a legfrissebb üzenetet kapják meg.

Az MQTT életben tartó funkciót is támogat, amely hosszabb üzenetszünetek alatt ellenőrzi, hogy a kapcsolat továbbra is aktív-e.

> 🦟 [Az Eclipse Foundation Mosquitto szolgáltatása](https://mosquitto.org) ingyenes, saját magad által futtatható MQTT-közvetítőt kínál az MQTT kipróbálásához, valamint egy nyilvános MQTT-közvetítőt is, amellyel tesztelheted a kódodat. Ez utóbbi a következő címen érhető el: [test.mosquitto.org](https://test.mosquitto.org).

Az MQTT-kapcsolatok lehetnek nyilvánosak és nyitottak, vagy felhasználónevekkel és jelszavakkal, illetve tanúsítványokkal titkosíthatók és biztonságossá tehetők.

> 💁 Az MQTT TCP-n keresztül kommunikál/IP-n, ugyanazon az alapul szolgáló hálózati protokollon, mint a HTTP, de másik porton. Az MQTT-t webes alkalmazások böngészővel történő kommunikációjához websocketeken keresztül is használhatod, illetve olyan esetekben, amikor tűzfalak vagy más hálózati szabályok blokkolják a szabványos MQTT-kapcsolatokat.

## Telemetria

A telemetria szó görög eredetű elemekből származik, jelentése: távoli mérés. A telemetria érzékelőadatok gyűjtése és felhőbe küldése.

> 💁 Az egyik legkorábbi telemetriai eszközt Franciaországban találták fel 1874-ben. Valós időben továbbította az időjárási adatokat és a hóvastagságot a Mont Blanc-ról Párizsba. Fizikai vezetékeket használt, mivel akkoriban még nem léteztek vezeték nélküli technológiák.

Nézzük meg újra az 1. leckében szereplő intelligens termosztát példáját.

![Internethez csatlakozó termosztát több helyiségi érzékelővel](../../../../../translated_images/hu/telemetry.21e5d8b97649d2eb.webp)

A termosztát hőmérséklet-érzékelőkkel gyűjt telemetriaadatokat. Valószínűleg van benne egy beépített hőmérséklet-érzékelő, és több külső hőmérséklet-érzékelőhöz is csatlakozhat valamilyen vezeték nélküli protokollon, például [Bluetooth Low Energy](https://wikipedia.org/wiki/Bluetooth_Low_Energy) (BLE).

Az általa küldött telemetriaadatok például a következők lehetnek:

| Név | Érték | Leírás |
| ---- | ----- | ----------- |
| `thermostat_temperature` | 18 °C | A termosztát beépített hőmérséklet-érzékelője által mért hőmérséklet |
| `livingroom_temperature` | 19 °C | Egy távoli hőmérséklet-érzékelő által mért hőmérséklet; az érzékelő neve `livingroom` azt a helyiséget azonosítja, amelyben található |
| `bedroom_temperature` | 21 °C | Egy távoli hőmérséklet-érzékelő által mért hőmérséklet; az érzékelő neve `bedroom` azt a helyiséget azonosítja, amelyben található |

A felhőszolgáltatás ezután a telemetriaadatok alapján dönthet arról, milyen parancsokat küldjön a fűtés vezérléséhez.

### Telemetria küldése az IoT-eszközödről

Az éjjeli lámpa internetes vezérlésének következő lépése a fényerőre vonatkozó telemetria elküldése az MQTT-közvetítőnek egy telemetria-témakörben.

#### Feladat – telemetria küldése az IoT-eszközödről

Küldj fényerőadatokat telemetriaként az MQTT-közvetítőnek.

Az adatokat JSON-ként küldjük – a JSON a JavaScript Object Notation rövidítése, és a szöveges adatkódolás szabványa, amely kulcs/érték párokat használ.

✅ Ha még nem találkoztál a JSON-nal, többet is megtudhatsz róla a [JSON.org dokumentációjában](https://www.json.org/).

Az alábbi megfelelő lépéseket követve küldj telemetriát az eszközödről az MQTT-közvetítőnek:

* [Arduino – Wio Terminal](wio-terminal-telemetry.md)
* [Egylapkás számítógép – Raspberry Pi/Virtuális IoT-eszköz](single-board-computer-telemetry.md)

### Telemetria fogadása az MQTT-közvetítőtől

Nincs értelme telemetriát küldeni, ha a másik oldalon senki sem fogadja. A fényerőadatokat valaminek fogadnia kell, hogy feldolgozza őket. Ez a „szerverkód” olyan kód, amelyet egy nagyobb IoT-alkalmazás részeként felhőszolgáltatásba telepítenél, de most helyben, a számítógépeden fogod futtatni (vagy a Pi-den, ha közvetlenül azon programozol). A szerverkód egy Python-alkalmazásból áll, amely MQTT-n keresztül figyeli a fényerőadatokat tartalmazó telemetriaüzeneteket. A lecke későbbi részében úgy módosítod, hogy válaszként parancsüzenetet küldjön, amely utasítja a LED fel- vagy lekapcsolására.

✅ Nézz utána: Mi történik az MQTT-üzenetekkel, ha nincs, aki fogadja őket?

#### A Python és a VS Code telepítése

Ha a Python és a VS Code még nincs telepítve a számítógépedre, mindkettőt telepítened kell a szerverkód megírásához. Ha virtuális IoT-eszközt használsz, vagy Raspberry Pi-n dolgozol, kihagyhatod ezt a lépést, mert ezeknek már telepítve és beállítva kell lenniük.

##### Feladat – a Python és a VS Code telepítése

Telepítsd a Python és a VS Code programot.

1. Telepítsd a Pythont. Útmutatásért tekintsd meg a [Python-letöltések oldalát](https://www.python.org/downloads/) a Python legújabb verziójának telepítéséről.

1. Telepítsd a Visual Studio Code-ot (VS Code). Ezt a szerkesztőt fogod használni a virtuális eszköz kódjának Pythonban történő megírásához. A VS Code telepítésével kapcsolatos útmutatásért tekintsd meg a [VS Code dokumentációját](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) .

    > 💁 Ha van olyan kedvenc eszközöd, amelyet szívesebben használsz, nyugodtan használhatsz bármilyen Python IDE-t vagy szerkesztőt ezekhez a leckékhez, de az útmutatók a VS Code használatán alapulnak.

1. Telepítsd a VS Code Pylance-bővítményét. Ez a VS Code-bővítmény Python nyelvi támogatást biztosít. A bővítmény VS Code-ba történő telepítésével kapcsolatos útmutatásért tekintsd meg a [Pylance-bővítmény dokumentációját](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) .

#### Python virtuális környezet beállítása

A Python egyik hatékony funkciója, hogy telepíthetők [pip-csomagok](https://pypi.org) – ezek mások által írt és az interneten közzétett kódcsoportok. Egyetlen paranccsal telepíthetsz egy pip-csomagot a számítógépedre, majd felhasználhatod a kódodban. A pip segítségével fogsz telepíteni egy csomagot az MQTT-n keresztüli kommunikációhoz.

Alapértelmezés szerint egy csomag telepítésekor az a számítógépeden mindenütt elérhetővé válik, ami problémákhoz vezethet a csomagverziókkal – például ha egy alkalmazás egy csomag olyan verziójától függ, amely egy másik alkalmazáshoz telepített új verzió miatt meghibásodik. A probléma megkerülésére használhatsz egy [Python virtuális környezetet](https://docs.python.org/3/library/venv.html), amely lényegében a Python egy külön mappában lévő másolata; a pip-csomagok pedig telepítéskor csak ebbe a mappába kerülnek.

##### Feladat – Python virtuális környezet beállítása

Állíts be egy Python virtuális környezetet, és telepítsd az MQTT pip-csomagokat.

1. A terminálban vagy parancssorban futtasd az alábbi parancsot egy tetszőleges helyen, hogy létrehozz és megnyiss egy új könyvtárat:

    ```sh
    mkdir nightlight-server
    cd nightlight-server
    ```

1. Most futtasd az alábbi parancsot, hogy virtuális környezetet hozz létre a `.venv` mappában

    ```sh
    python3 -m venv .venv
    ```

    > 💁 Kifejezetten a `python3` parancsot kell meghívnod a virtuális környezet létrehozásához, arra az esetre, ha a Python 3 mellett a Python 2 is telepítve van (a legújabb verzió). Ha telepítve van a Python 2, akkor a `python` parancs Python 3 helyett Python 2-t fog használni

1. Aktiváld a virtuális környezetet:

    * Windows rendszeren:
        * Ha a Parancssort vagy a Windows Terminalban lévő Parancssort használod, futtasd ezt:

            ```cmd
            .venv\Scripts\activate.bat
            ```

        * Ha PowerShellt használsz, futtasd ezt:

            ```powershell
            .\.venv\Scripts\Activate.ps1
            ```

    * macOS vagy Linux rendszeren futtasd ezt:

        ```cmd
        source ./.venv/bin/activate
        ```

    > 💁 Ezeket a parancsokat ugyanabból a helyről kell futtatnod, ahol a virtuális környezet létrehozására szolgáló parancsot futtattad. Soha nem kell belépned a `.venv` mappába; az aktiváló parancsot, valamint a csomagok telepítésére vagy a kód futtatására szolgáló parancsokat mindig abból a mappából futtasd, ahol a virtuális környezetet létrehoztad.

1. A virtuális környezet aktiválása után az alapértelmezett `python` parancs a virtuális környezet létrehozásához használt Python-verziót fogja elindítani. A verzió lekérdezéséhez futtasd ezt:

    ```sh
    python --version
    ```

    A kimenet az alábbihoz hasonló lesz:

    ```output
    (.venv) ➜  nightlight-server python --version
    Python 3.9.1
    ```

    > 💁 Jelenleg támogatott Python-verziót használj. A Paho-MQTT 2-höz Python 3.7-es vagy újabb verzió szükséges. Ha a Python-verziód túl régi, telepíts egy támogatott verziót, és hozd létre újra ezt a virtuális környezetet.

1. Futtasd az alábbi parancsokat a [Paho-MQTT](https://pypi.org/project/paho-mqtt/)népszerű MQTT-könyvtár pip-csomagjának telepítéséhez.

    ```sh
    pip install "paho-mqtt>=2.1,<3"
    ```

    Ez a pip-csomag csak a virtuális környezetbe települ, azon kívül nem lesz elérhető.

#### A szerverkód megírása

Most már megírható a szerverkód Pythonban.

##### Feladat – a szerverkód megírása

Írd meg a szerverkódot.

1. A terminálban vagy parancssorban futtasd az alábbi parancsot a virtuális környezetben egy Python-fájl létrehozásához, amelynek neve `app.py`:

    * Windows rendszeren futtasd ezt:

        ```cmd
        type nul > app.py
        ```

    * macOS vagy Linux rendszeren futtasd ezt:

        ```cmd
        touch app.py
        ```

1. Nyisd meg az aktuális mappát a VS Code-ban:

    ```sh
    code .
    ```

1. A VS Code elindításakor aktiválja a Python virtuális környezetet. Ezt az alsó állapotsorban jelzi:

    ![A VS Code-ban látható, kiválasztott virtuális környezet](../../../../../translated_images/hu/vscode-virtual-env.8ba42e04c3d533cf.webp)

1. Ha a VS Code terminálja már fut, amikor elindul a VS Code, abban nem lesz aktiválva a virtuális környezet. A legegyszerűbb, ha leállítod a terminált a **Az aktív terminálpéldány leállítása** gombbal:

    ![A VS Code Az aktív terminálpéldány leállítása gombja](../../../../../translated_images/hu/vscode-kill-terminal.1cc4de7c6f25ee08.webp)

1. Új VS Code-terminált úgy indíthatsz, hogy kiválasztod a *Terminál –> Új terminál lehetőséget, vagy megnyomod a `` CTRL+` ``billentyűkombinációt. Az új terminál betölti a virtuális környezetet, és a terminálban megjelenik az aktiválására szolgáló parancs. A virtuális környezet neve (`.venv`) a promptban is megjelenik:

    ```output
    ➜  nightlight-server source .venv/bin/activate
    (.venv) ➜  nightlight 
    ```

1. Nyisd meg a `app.py` fájlt a VS Code Intézőjében, és add hozzá az alábbi kódot:

    ```python
    import json
    import time
    
    import paho.mqtt.client as mqtt
    
    id = '<ID>'
    
    client_telemetry_topic = id + '/telemetry'
    client_name = id + 'nightlight_server'
    
    mqtt_client = mqtt.Client(mqtt.CallbackAPIVersion.VERSION2, client_id=client_name)
    mqtt_client.connect('test.mosquitto.org')
    
    mqtt_client.loop_start()
    
    def handle_telemetry(client, userdata, message):
        payload = json.loads(message.payload.decode())
        print("Message received:", payload)
    
    mqtt_client.subscribe(client_telemetry_topic)
    mqtt_client.on_message = handle_telemetry
    
    while True:
        time.sleep(2)
    ```

    Cseréld le a `<ID>` 6. sorban lévő értéket az eszközkód létrehozásakor használt egyedi azonosítóra.

    ⚠️ This **must** be the same ID that you used on your device, or the server code won't subscribe or publish to the right topic.

    This code creates an MQTT client with a unique name using Paho's version 2 callback API, and connects to the *test.mosquitto.org* broker. The `client_id` keyword keeps the client name separate from the callback API version. It then starts a processing loop that runs on a background thread listening for messages on any subscribed topics.

    The client then subscribes to messages on the telemetry topic, and defines a function that is called when a message is received. When a telemetry message is received, the `handle_telemetry` function is called, printing the message received to the console.

    Finally an infinite loop keeps the application running. The MQTT client is listening to messages on a background thread and runs all the time the main application is running.

1. A Python-alkalmazás futtatásához futtasd ezt a parancsot a VS Code termináljában:

    ```sh
    python app.py
    ```

    Az alkalmazás elkezdi fogadni az IoT-eszközről érkező üzeneteket.

1. Győződj meg róla, hogy az eszközöd fut és telemetriaüzeneteket küld. Módosítsd a fizikai vagy virtuális eszköz által érzékelt fényszintet. A beérkező üzenetek megjelennek a terminálban.

    ```output
    (.venv) ➜  nightlight-server python app.py
    Message received: {'light': 0}
    Message received: {'light': 400}
    ```

    A nightlight virtuális környezetben lévő app.py fájlnak futnia kell ahhoz, hogy a nightlight-server virtuális környezetben lévő app.py fájl fogadni tudja az elküldött üzeneteket.

> 💁 Ezt a kódot a [code-server/server](../../../../../1-getting-started/lessons/4-connect-internet/code-server/server) mappában találod.

### Milyen gyakran kell telemetriát küldeni?

A telemetriával kapcsolatban fontos szempont, hogy milyen gyakran mérjük és küldjük el az adatokat. A válasz: attól függ. Ha gyakran mérsz, gyorsabban reagálhatsz a mérések változásaira, de több energiát és sávszélességet használsz, több adatot hozol létre, és több felhő-erőforrásra lesz szükség az adatok feldolgozásához. Elég gyakran kell mérned, de nem túl gyakran.

Egy termosztátnál valószínűleg bőven elegendő néhány percenként mérni, mivel a hőmérséklet nem változik olyan gyorsan. Ha naponta csak egyszer mérsz, előfordulhat, hogy egy napsütéses nap közepén még az éjszakai hőmérséklet miatt fűtöd a házat; ha viszont másodpercenként mérsz, rengeteg szükségtelenül ismétlődő hőmérsékleti adatot gyűjtesz, amelyek csökkentik a felhasználók internetsebességét és sávszélességét (ami korlátozott adatforgalmú csomagot használóknál problémát jelent), több energiát fogyasztanak – ami gondot okozhat az akkumulátoros eszközök, például a távoli érzékelők esetében –, valamint növelik a szolgáltató felhőalapú számítási erőforrásainak feldolgozási és tárolási költségét.

Ha egy olyan gyári gép adatait figyeled, amely meghibásodás esetén katasztrofális károkat és több millió dolláros bevételkiesést okozhat, akkor szükség lehet másodpercenként többszöri mérésre. Jobb sávszélességet pazarolni, mint elmulasztani egy olyan telemetriai adatot, amely jelzi, hogy a gépet le kell állítani és meg kell javítani, mielőtt elromlik.

> 💁 Ilyen esetben érdemes lehet egy peremeszközön először feldolgozni a telemetriát, hogy kevésbé függj az internettől.

### Kapcsolat megszakadása

Az internetkapcsolat megbízhatatlan lehet, és gyakoriak a kimaradások. Mit tegyen ilyenkor egy IoT-eszköz: veszítse el az adatokat, vagy tárolja őket a kapcsolat helyreállásáig? A válasz ismét az, hogy attól függ.

Egy termosztát esetében valószínűleg el lehet veszíteni az adatot, amint új hőmérsékleti mérést végeztek. A fűtési rendszert nem érdekli, hogy 20 perccel ezelőtt 20,5 °C volt a hőmérséklet, ha most 19 °C van; a fűtés be- vagy kikapcsolásáról az aktuális hőmérséklet dönt.

Gépek esetében érdemes lehet megőrizni az adatokat, különösen, ha trendek keresésére használják őket. Vannak olyan gépi tanulási modellek, amelyek az adatok egy meghatározott időszakának vizsgálatával képesek anomáliákat felismerni az adatfolyamokban (például az elmúlt órában) keletkezett adatok alapján, és kiszűrni a rendellenes értékeket. Ezt gyakran használják prediktív karbantartáshoz: annak jeleit keresik, hogy valami hamarosan elromolhat, hogy még előtte meg lehessen javítani vagy ki lehessen cserélni. Érdemes lehet a gép minden telemetriaadatát elküldeni anomáliák észlelésére szolgáló feldolgozásra, így az IoT-eszköz újracsatlakozásakor elküldheti az internetkimaradás alatt keletkezett összes telemetriaadatot.

Az IoT-eszközök tervezőinek azt is figyelembe kell venniük, hogy az eszköz használható-e internetkimaradás vagy a helyszín miatt bekövetkező jelvesztés esetén. Egy intelligens termosztátnak képesnek kell lennie arra, hogy bizonyos korlátozott fűtésszabályozási döntéseket hozzon, ha kimaradás miatt nem tud telemetriát küldeni a felhőbe.

[![Ez a Ferrari működésképtelenné vált, mert valaki olyan helyen próbálta frissíteni, ahol a föld alatt nem volt mobilhálózati lefedettség](../../../../../translated_images/hu/bricked-car.dc38f8efadc6c59d.webp)](https://twitter.com/internetofshit/status/1315736960082808832)

Ahhoz, hogy az MQTT kezelni tudja a kapcsolat megszakadását, az eszköznek és a szerverkódnak kell gondoskodnia az üzenetek kézbesítéséről, ha erre szükség van. Ezt például úgy lehet megoldani, hogy minden elküldött üzenetre egy válaszüzenetet várunk egy válasz témakörben; ha nem érkezik válasz, az üzeneteket kézzel sorba állítjuk, hogy később újra elküldhessük őket.

## Parancsok

A parancsok a felhőből az eszköznek küldött üzenetek, amelyek utasítják valamire. Ez többnyire valamilyen kimenet vezérlését jelenti egy beavatkozóval, de az eszköznek szóló utasítás is lehet, például az újraindítása vagy további telemetria gyűjtése, majd annak válaszként való visszaküldése.

![Egy internetre csatlakozó termosztát, amely a fűtés bekapcsolására vonatkozó parancsot kap](../../../../../translated_images/hu/commands.d6c06bbbb3a02cce.webp)

A termosztát kaphat egy parancsot a felhőből a fűtés bekapcsolására. A felhőszolgáltatás az összes érzékelőtől érkező telemetriaadatok alapján dönthet úgy, hogy be kell kapcsolni a fűtést, és elküldi a megfelelő parancsot.

### Parancsok küldése az MQTT-közvetítőnek

Az interneten keresztül vezérelhető éjszakai fényünk következő lépése, hogy a szerverkód parancsot küldjön vissza az IoT-eszköznek, és az érzékelt fényszint alapján vezérelje a fényt.

1. Nyisd meg a szerverkódot a VS Code-ban

1. Add hozzá a következő sort a `client_telemetry_topic` deklarációja után annak megadásához, hogy melyik témakörbe küldjük a parancsokat:

    ```python
    server_command_topic = id + '/commands'
    ```

1. Add hozzá az alábbi kódot a `handle_telemetry` függvény végéhez:

    ```python
    command = { 'led_on' : payload['light'] < 300 }
    print("Sending message:", command)
    
    client.publish(server_command_topic, json.dumps(command))
    ```

    Ez egy JSON-üzenetet küld a parancstémakörbe, amelynek értéke `led_on` attól függően igaz vagy hamis, hogy a fényszint kisebb-e 300-nál. Ha a fényszint kisebb 300-nál, igaz értéket küld, hogy az eszköz bekapcsolja a LED-et.

1. Futtasd a kódot az előzőek szerint

1. Módosítsd a fizikai vagy virtuális eszköz által érzékelt fényszintet. A beérkező üzenetek és az elküldött parancsok megjelennek a terminálban:

    ```output
    (.venv) ➜  nightlight-server python app.py
    Message received: {'light': 0}
    Sending message: {'led_on': True}
    Message received: {'light': 400}
    Sending message: {'led_on': False}
    ```

> 💁 A telemetria és a parancsok egy-egy közös témakörben kerülnek elküldésre. Ez azt jelenti, hogy több eszköz telemetriaadatai ugyanabban a telemetriatémakörben jelennek meg, a több eszköznek szóló parancsok pedig ugyanabban a parancstémakörben. Ha egy adott eszköznek szeretnél parancsot küldeni, több témakört is használhatsz, amelyeket egyedi eszközazonosítóval nevezhetsz el, például `/commands/device1`, `/commands/device2`. Így az eszköz csak a neki szánt üzeneteket figyelheti.

> 💁 Ezt a kódot a [code-commands/server](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/server) mappában találod.

### Parancsok kezelése az IoT-eszközön

Most, hogy a szerver parancsokat küld, hozzáadhatsz kódot az IoT-eszközhöz, amely kezeli ezeket, és vezérli a LED-et.

Az MQTT-közvetítőtől érkező parancsok figyeléséhez kövesd az alábbi megfelelő lépést:

* [Arduino – Wio Terminal](wio-terminal-commands.md)
* [Egykártyás számítógép – Raspberry Pi/Virtuális IoT-eszköz](single-board-computer-commands.md)

Miután megírtad és elindítottad ezt a kódot, próbáld meg módosítani a fényszintet. Figyeld a szerver és az eszköz kimenetét, valamint a LED-et a fényszint változtatása közben.

### Kapcsolat megszakadása

Mit tegyen egy felhőszolgáltatás, ha parancsot kell küldenie egy offline IoT-eszköznek? A válasz ismét az, hogy attól függ.

Ha a legújabb parancs felülír egy korábbit, akkor a korábbiakat valószínűleg figyelmen kívül lehet hagyni. Ha egy felhőszolgáltatás parancsot küld a fűtés bekapcsolására, majd egy másikat annak kikapcsolására, akkor a bekapcsolásra vonatkozó parancs figyelmen kívül hagyható, és nem kell újraküldeni.

Ha a parancsokat sorrendben kell feldolgozni – például egy robotkart fel kell emelni, majd be kell zárni a megfogót –, akkor a kapcsolat helyreállása után sorrendben kell elküldeni őket.

✅ Hogyan biztosíthatná az eszköz vagy a szerverkód, hogy a parancsok szükség esetén mindig sorrendben legyenek elküldve és feldolgozva MQTT-n keresztül?

---

## 🚀 Kihívás

Az előző három leckében az volt a kihívás, hogy sorolj fel minél több IoT-eszközt, amely az otthonodban, az iskoládban vagy a munkahelyeden található, döntsd el, hogy mikrokontrollerre, egykártyás számítógépre vagy akár mindkettő keverékére épülnek-e, és gondold át, milyen érzékelőket és beavatkozókat használnak.

Gondold át ezeknél az eszközöknél, milyen üzeneteket küldhetnek vagy fogadhatnak. Milyen telemetriát küldenek? Milyen üzeneteket vagy parancsokat kaphatnak? Szerinted biztonságosak?

## Lecke utáni kvíz

[Lecke utáni kvíz](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/8)

## Áttekintés és önálló tanulás

Olvass többet az MQTT-ről az [MQTT Wikipédia-oldalán](https://wikipedia.org/wiki/MQTT).

Próbálj meg saját MQTT-brókert futtatni a [Mosquitto](https://www.mosquitto.org) segítségével, és csatlakozz hozzá az IoT-eszközödről és a szerverkódból.

> 💁 Tipp – alapértelmezés szerint a Mosquitto nem engedélyez névtelen kapcsolatokat (vagyis olyan kapcsolatokat, amelyek felhasználónév és jelszó nélkül jönnek létre), és a számítógépen kívülről érkező kapcsolatokat sem engedélyezi.
> Ezt egy [`mosquitto.conf` konfigurációs fájl](https://www.mosquitto.org/man/mosquitto-conf-5.html) segítségével javíthatod, amelyben a következők szerepelnek:
>
> ```sh
> listener 1883 0.0.0.0
> allow_anonymous true
> ```

## Feladat

[Hasonlítsd össze az MQTT-t más kommunikációs protokollokkal, és emeld ki a különbségeket](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->