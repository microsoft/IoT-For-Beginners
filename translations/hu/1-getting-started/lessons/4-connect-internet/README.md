# Csatlakoztasd eszközödet az internethez

![Az óra áttekintése sketchnote formájában](../../../../../translated_images/hu/lesson-4.7344e074ea68fa54.webp)

> A sketchnote készítője: [Nitya Narasimhan](https://github.com/nitya). Kattints a képre a nagyobb változat megtekintéséhez.

Ezt az órát a [Hello IoT sorozat](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) a [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn)keretében tartottuk. Az óra két videóból állt: egy egyórás leckéből, majd egy egyórás konzultációból, amely az óra egyes részeit részletesebben tárgyalta, és megválaszolta a kérdéseket.

[![4. lecke: Csatlakoztasd eszközödet az internethez](https://img.youtube.com/vi/O4dd172mZhs/0.jpg)](https://youtu.be/O4dd172mZhs)

[![4. lecke: Csatlakoztasd eszközödet az internethez – konzultáció](https://img.youtube.com/vi/j-cVCzRDE2Q/0.jpg)](https://youtu.be/j-cVCzRDE2Q)

> 🎥 Kattints a fenti képekre a videók megtekintéséhez

## Óra előtti kvíz

[Óra előtti kvíz](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/7)

## Bevezetés

Az **I** az IoT-ben a következőt jelenti: **Internet** – vagyis azokat a felhőkapcsolatokat és szolgáltatásokat, amelyek az IoT-eszközök számos funkcióját lehetővé teszik: az eszközhöz csatlakoztatott érzékelők méréseinek összegyűjtésétől kezdve egészen a működtetőelemek vezérlésére szolgáló üzenetek küldéséig. Az IoT-eszközök jellemzően szabványos kommunikációs protokollon keresztül csatlakoznak egyetlen felhőalapú IoT-szolgáltatáshoz, amely az IoT-alkalmazás többi részéhez is kapcsolódik: az adatokkal kapcsolatos intelligens döntéseket hozó MI-szolgáltatásokhoz, valamint a vezérlésre vagy jelentéskészítésre szolgáló webalkalmazásokhoz.

> 🎓 Az érzékelőktől gyűjtött és a felhőbe küldött adatokat telemetriának nevezzük.

Az IoT-eszközök üzeneteket is fogadhatnak a felhőből. Ezek az üzenetek gyakran parancsokat tartalmaznak, vagyis utasításokat valamilyen művelet végrehajtására – akár belső műveletként (például újraindításként vagy a firmware frissítéseként), akár egy működtetőelem használatával (például egy lámpa felkapcsolásával).

Ez a lecke bemutat néhány kommunikációs protokollt, amelyekkel az IoT-eszközök csatlakozhatnak a felhőhöz, valamint az általuk küldhető és fogadható adatok típusait. Mindkettőt gyakorlatban is kipróbálod: internetes vezérlést adsz az éjjeli lámpádhoz, és a LED vezérlési logikáját egy helyben futó „szerveroldali” kódba helyezed át.

Ebben a leckében a következőket vesszük át:

* [Kommunikációs protokollok](#communication-protocols)
* [Message Queueing Telemetry Transport (MQTT)](#message-queueing-telemetry-transport-mqtt)
* [Telemetria](#telemetry)
* [Parancsok](#commands)

## Kommunikációs protokollok

Az IoT-eszközök internetes kommunikációjához több népszerű kommunikációs protokollt használnak. A legelterjedtebbek a közzététel/és feliratkozás alapú üzenetküldésre épülnek, amelyhez valamilyen közvetítő szükséges. Az IoT-eszközök csatlakoznak a közvetítőhöz, közzéteszik a telemetriai adatokat, és feliratkoznak a parancsokra. A felhőszolgáltatások szintén csatlakoznak a közvetítőhöz, feliratkoznak az összes telemetriai üzenetre, és parancsokat tesznek közzé egyes eszközöknek vagy eszközcsoportoknak.

![Az IoT-eszközök csatlakoznak egy közvetítőhöz, közzéteszik a telemetriai adatokat, és feliratkoznak a parancsokra. A felhőszolgáltatások csatlakoznak a közvetítőhöz, feliratkoznak az összes telemetriai adatra, és parancsokat küldenek az egyes eszközöknek.](../../../../../translated_images/hu/pub-sub.7c7ed43fe9fd15d4.webp)

Az MQTT az IoT-eszközök legnépszerűbb kommunikációs protokollja, és ebben a leckében ezzel foglalkozunk. További protokollok például az AMQP és a HTTP/HTTPS.

## Message Queueing Telemetry Transport (MQTT)

[Az MQTT](http://mqtt.org) egy könnyű, nyílt szabványú üzenetküldési protokoll, amellyel üzenetek küldhetők az eszközök között. 1999-ben tervezték olajvezetékek felügyeletére, majd 15 évvel később az IBM nyílt szabványként tette közzé.

Az MQTT egyetlen közvetítőből és több kliensből áll. Minden kliens csatlakozik a közvetítőhöz, amely az üzeneteket a megfelelő kliensekhez irányítja. Az üzeneteket névvel ellátott témakörök alapján továbbítják, nem pedig közvetlenül egy adott kliensnek. Egy kliens közzétehet üzenetet egy témakörben, és minden olyan kliens megkapja az üzenetet, amely feliratkozott arra a témakörre.

![Egy IoT-eszköz telemetriai adatot tesz közzé a /telemetriai témakörben, a felhőszolgáltatás pedig feliratkozik erre a témakörre](../../../../../translated_images/hu/mqtt.cbf7f21d9adc3e17.webp)

✅ Nézz utána! Ha sok IoT-eszközöd van, hogyan biztosíthatod, hogy az MQTT-közvetítőd kezelni tudja az összes üzenetet?

### IoT-eszköz csatlakoztatása az MQTT-hez

Az éjjeli lámpa internetes vezérlésének első lépése, hogy csatlakoztatjuk egy MQTT-közvetítőhöz.

#### Feladat

Csatlakoztasd az eszközödet egy MQTT-közvetítőhöz.

A lecke ezen részében csatlakoztatod az IoT-éjjeli lámpádat az internethez, hogy távolról is vezérelhető legyen. A lecke későbbi részében az IoT-eszközöd MQTT-n keresztül, egy nyilvános MQTT-közvetítőre küld majd egy, a fényszintet tartalmazó telemetriai üzenetet. Ezt egy általad írt szerverkód fogadja, ellenőrzi a fényszintet, majd visszaküld egy parancsüzenetet az eszköznek, amely utasítja a LED be- vagy kikapcsolására.

Egy ilyen megoldás valós alkalmazása lehet például több fényérzékelő adatainak összegyűjtése, mielőtt felkapcsolnánk a lámpákat egy sok lámpával felszerelt helyen, például egy stadionban. Így elkerülhető lenne a lámpák felkapcsolása, ha csak egy érzékelőt takarna el egy felhő vagy egy madár, miközben a többi érzékelő elegendő fényt észlel.

✅ Milyen más esetekben kell több érzékelő adatait kiértékelni a parancsok küldése előtt?

Ahelyett, hogy a feladat részeként egy MQTT-közvetítő beállításának bonyodalmaival foglalkoznál, használhatsz egy nyilvános tesztszervert, amely az alábbi szoftvert futtatja: [Eclipse Mosquitto](https://www.mosquitto.org), egy nyílt forráskódú MQTT-közvetítőt. Ez a tesztközvetítő nyilvánosan elérhető a [test.mosquitto.org](https://test.mosquitto.org)címen, és nem szükséges hozzá fiókot létrehozni, ezért kiváló eszköz MQTT-kliensek és -szerverek tesztelésére.

> 💁 Ez a tesztközvetítő nyilvános és nem biztonságos. Bárki lehallgathatja, amit közzéteszel, ezért ne használj olyan adatokat, amelyeket bizalmasan kell kezelned.

![A feladat folyamatábrája: a rendszer leolvassa és ellenőrzi a fényszintet, majd vezérli a LED-et](../../../../../translated_images/hu/assignment-1-internet-flow.3256feab5f052fd2.webp)

Az alábbi, eszközödnek megfelelő lépéseket követve csatlakoztasd azt az MQTT-közvetítőhöz:

* [Arduino – Wio Terminal](wio-terminal-mqtt.md)
* [Egylapkás számítógép – Raspberry Pi/Virtuális IoT-eszköz](single-board-computer-mqtt.md)

### Az MQTT részletesebben

A témakörök hierarchiába rendezhetők, és a kliensek helyettesítő karakterek használatával a hierarchia különböző szintjeire iratkozhatnak fel. Például a hőmérsékleti telemetriai üzeneteket küldheted a `/telemetry/temperature` témakörbe, a páratartalomra vonatkozó üzeneteket pedig a `/telemetry/humidity` témakörbe; a felhőalkalmazásodban pedig feliratkozhatsz a `/telemetry/*` témakörre, így megkapod a hőmérsékleti és páratartalmi telemetriai üzeneteket is.

Az üzenetek különböző szolgáltatásminőségi szintekkel küldhetők (QoS), amely meghatározza, milyen garanciával érkezik meg az üzenet.

* Legfeljebb egyszer – az üzenetet csak egyszer küldik el, a kliens és a közvetítő pedig nem tesz további lépéseket a kézbesítés visszaigazolására (tűz és felejtsd).
* Legalább egyszer – a küldő többször is újraküldi az üzenetet, amíg visszaigazolást nem kap (visszaigazolt kézbesítés).
* Pontosan egyszer – a küldő és a fogadó kétlépcsős kézfogást hajt végre, hogy biztosítsák: az üzenetből csak egy példány érkezik meg (garantált kézbesítés).

✅ Milyen helyzetben lehet szükség garantált kézbesítésre a tűz és felejtsd módszer helyett?

Bár a Message Queueing név (rövidítése az MQTT), a protokoll valójában nem támogatja az üzenetsorokat. Ez azt jelenti, hogy ha egy kliens lekapcsolódik, majd újracsatlakozik, nem kapja meg a lekapcsolódás alatt küldött üzeneteket, kivéve azokat, amelyek feldolgozását a QoS-folyamat segítségével már megkezdte. Az üzenetekhez beállítható egy megőrzési jelző. Ha ez be van állítva, az MQTT-közvetítő eltárolja az adott témakörben utoljára küldött üzenetet, és elküldi azt minden olyan kliensnek, amely később feliratkozik a témakörre. Így a kliensek mindig megkapják a legfrissebb üzenetet.

Az MQTT támogat egy életben tartó funkciót is, amely ellenőrzi, hogy a kapcsolat továbbra is aktív-e az üzenetek közötti hosszabb szünetekben.

> 🦟 [Az Eclipse Foundation Mosquitto szoftvere](https://mosquitto.org) ingyenes MQTT-közvetítőt kínál, amelyet saját magad is futtathatsz az MQTT kipróbálásához. Emellett egy nyilvános MQTT-közvetítőt is biztosít a kód tesztelésére, amely a következő címen érhető el: [test.mosquitto.org](https://test.mosquitto.org).

Az MQTT-kapcsolatok lehetnek nyilvánosak és nyitottak, vagy felhasználónevekkel és jelszavakkal, illetve tanúsítványokkal titkosíthatók és biztonságossá tehetők.

> 💁 Az MQTT TCP/IP felett kommunikál, amely ugyanaz az alapul szolgáló hálózati protokoll, mint a HTTP esetében, de másik porton. Az MQTT-t webes alkalmazásokkal való kommunikációhoz böngészőben futó webalkalmazásokon keresztül is használhatod, illetve olyan helyzetekben, amikor tűzfalak vagy más hálózati szabályok blokkolják a szabványos MQTT-kapcsolatokat.

## Telemetria

A telemetria szó görög eredetű elemekből származik, és távoli mérésre utal. A telemetria érzékelőkből történő adatgyűjtést és az adatok felhőbe küldését jelenti.

> 💁 Az egyik legkorábbi telemetriai eszközt Franciaországban találták fel 1874-ben. Valós idejű időjárási adatokat és hóvastagságot továbbított a Mont Blanc-ról Párizsba. Fizikai vezetékeket használt, mivel akkoriban még nem álltak rendelkezésre vezeték nélküli technológiák.

Nézzük meg újra az 1. leckében szereplő okostermosztát példáját.

![Internetre csatlakoztatott termosztát több helyiségérzékelővel](../../../../../translated_images/hu/telemetry.21e5d8b97649d2eb.webp)

A termosztát hőmérséklet-érzékelőkkel gyűjt telemetriai adatokat. Valószínűleg van benne egy beépített hőmérséklet-érzékelő, és vezeték nélküli protokollon, például a [Bluetooth Low Energy](https://wikipedia.org/wiki/Bluetooth_Low_Energy) (BLE).

keresztül több külső hőmérséklet-érzékelőhöz is csatlakozhat. Az általa küldött telemetriai adatok például így nézhetnek ki:

| Név | Érték | Leírás |
| ---- | ----- | ----------- |
| `thermostat_temperature` | 18 °C | A termosztát beépített hőmérséklet-érzékelője által mért hőmérséklet |
| `livingroom_temperature` | 19 °C | Egy távoli hőmérséklet-érzékelő által mért hőmérséklet, amelynek a neve `livingroom` a helyiség azonosítására szolgál |
| `bedroom_temperature` | 21 °C | Egy távoli hőmérséklet-érzékelő által mért hőmérséklet, amelynek a neve `bedroom` a helyiség azonosítására szolgál |

A felhőszolgáltatás ezután felhasználhatja ezeket a telemetriai adatokat annak eldöntésére, hogy milyen parancsokat küldjön a fűtés vezérléséhez.

### Telemetria küldése az IoT-eszközödről

Az éjjeli lámpa internetes vezérlésének következő lépése a fényszint telemetriai adatainak elküldése az MQTT-közvetítőnek egy telemetriai témakörben.

#### Feladat – telemetria küldése az IoT-eszközödről

Küldj fényszint-telemetriai adatokat az MQTT-közvetítőnek.

Az adatokat JSON-kódolással küldjük – ez a JavaScript Object Notation rövidítése, egy szabvány, amely kulcs-/érték párok segítségével kódolja az adatokat szöveges formában.

✅ Ha még nem találkoztál a JSON-nal, többet is megtudhatsz róla a [JSON.org dokumentációjában](https://www.json.org/).

Az alábbi, eszközödnek megfelelő lépéseket követve küldj telemetriai adatokat az eszközödről az MQTT-közvetítőnek:

* [Arduino – Wio Terminal](wio-terminal-telemetry.md)
* [Egylapkás számítógép – Raspberry Pi/Virtuális IoT-eszköz](single-board-computer-telemetry.md)

### Telemetria fogadása az MQTT-közvetítőtől

Nincs értelme telemetriát küldeni, ha nincs a másik oldalon senki, aki fogadja. A fényszintre vonatkozó telemetriai adatokat valaminek figyelnie kell, hogy feldolgozza őket. Egy nagyobb IoT-alkalmazás részeként ezt a „szerveroldali” kódot telepítenéd egy felhőszolgáltatásba, most azonban helyben, a számítógépeden fogod futtatni (vagy a Pi-n, ha közvetlenül azon programozol). A szerverkód egy Python-alkalmazásból áll, amely MQTT-n keresztül fogadja a fényszintet tartalmazó telemetriai üzeneteket. A lecke későbbi részében kiegészíted úgy, hogy válaszként parancsüzenetet küldjön, amely utasítja a LED be- vagy kikapcsolására.

✅ Nézz utána: Mi történik az MQTT-üzenetekkel, ha nincs fogadó?

#### A Python és a VS Code telepítése

Ha a Python és a VS Code még nincs telepítve a számítógépedre, telepítened kell mindkettőt a szerver programozásához. Ha virtuális IoT-eszközt használsz, vagy Raspberry Pi-n dolgozol, kihagyhatod ezt a lépést, mivel ezeknek már telepítve és beállítva kell lenniük.

##### Feladat – a Python és a VS Code telepítése

Telepítsd a Pythont és a VS Code-ot.

1. Telepítsd a Pythont. A legfrissebb Python-verzió telepítésére vonatkozó útmutatót a [Python letöltési oldalán](https://www.python.org/downloads/) találod.

1. Telepítsd a Visual Studio Code-ot (VS Code). Ezzel a szerkesztővel fogod megírni a virtuális eszköz Python-kódját. A VS Code telepítésére vonatkozó útmutatót a [VS Code dokumentációjában](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) találod.

    > 💁 Ha van kedvenc eszközöd, nyugodtan használhatsz bármilyen Python IDE-t vagy szerkesztőt ezekhez a leckékhez, de az útmutatások a VS Code használatán alapulnak.

1. Telepítsd a VS Code Pylance-bővítményét. Ez a bővítmény Python-nyelvi támogatást biztosít a VS Code-hoz. A bővítmény telepítésére vonatkozó útmutatót a [Pylance-bővítmény dokumentációjában](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) találod.

#### Python virtuális környezet beállítása

A Python egyik hatékony funkciója, hogy telepíthetők [pip-csomagok](https://pypi.org) – ezek mások által írt, majd az interneten közzétett kódcsoportok. Egyetlen paranccsal telepíthetsz egy pip-csomagot a számítógépedre, majd használhatod a kódodban. A pip segítségével telepítesz majd egy csomagot, amellyel MQTT-n keresztül kommunikálhatsz.

Alapértelmezés szerint egy csomag telepítésekor az a számítógépén mindenhol elérhetővé válik, ami problémákhoz vezethet a csomagverziókkal – például egy alkalmazás a csomag egy olyan verziójától függ, amelyet egy másik alkalmazás számára telepített új verzió működésképtelenné tesz. A probléma megkerüléséhez használhat egy [Python-virtuális környezetet](https://docs.python.org/3/library/venv.html), amely lényegében a Python egy külön mappában tárolt másolata. Ha pip-csomagokat telepít, azok csak ebbe a mappába kerülnek.

##### Feladat – Python-virtuális környezet beállítása

Állítson be egy Python-virtuális környezetet, és telepítse az MQTT pip-csomagokat.

1. A terminálban vagy parancssorban futtassa az alábbi parancsot egy tetszőleges helyen egy új könyvtár létrehozásához és megnyitásához:

    ```sh
    mkdir nightlight-server
    cd nightlight-server
    ```

1. Most futtassa az alábbi parancsot virtuális környezet létrehozásához a következő mappában: `.venv` mappa

    ```sh
    python3 -m venv .venv
    ```

    > 💁 Kifejezetten meg kell hívnia a `python3` parancsot a virtuális környezet létrehozásához, arra az esetre, ha a Python 3 mellett a Python 2 is telepítve van (legújabb verzió). Ha telepítve van a Python 2, akkor a `python` a Python 3 helyett a Python 2-t fogja használni

1. Aktiválja a virtuális környezetet:

    * Windows rendszeren:
        * Ha a Parancssort vagy a Windows Terminálban megnyitott Parancssort használja, futtassa a következőt:

            ```cmd
            .venv\Scripts\activate.bat
            ```

        * Ha a PowerShellt használja, futtassa a következőt:

            ```powershell
            .\.venv\Scripts\Activate.ps1
            ```

    * macOS vagy Linux rendszeren futtassa a következőt:

        ```cmd
        source ./.venv/bin/activate
        ```

    > 💁 Ezeket a parancsokat ugyanabból a helyről kell futtatnia, ahol a virtuális környezet létrehozásához használt parancsot futtatta. Soha nem kell belépnie a `.venv` mappába; mindig az aktiváló parancsot futtassa, és a csomagok telepítésére vagy a kód futtatására szolgáló parancsokat abból a mappából adja ki, ahol a virtuális környezetet létrehozta.

1. A virtuális környezet aktiválása után az alapértelmezett `python` parancs a virtuális környezet létrehozásához használt Python-verziót fogja futtatni. A verzió lekérdezéséhez futtassa a következőt:

    ```sh
    python --version
    ```

    A kimenet a következőhöz lesz hasonló:

    ```output
    (.venv) ➜  nightlight-server python --version
    Python 3.9.1
    ```

    > 💁 Jelenleg támogatott Python-verziót használjon. A Paho-MQTT 2-höz Python 3.7-es vagy újabb verzió szükséges. Ha a Python-verziója túl régi, telepítsen egy támogatott verziót, és hozza létre újra ezt a virtuális környezetet.

1. Futtassa a következő parancsokat a pip-csomag telepítéséhez: [Paho-MQTT](https://pypi.org/project/paho-mqtt/), egy népszerű MQTT-könyvtár.

    ```sh
    pip install "paho-mqtt>=2.1,<3"
    ```

    Ez a pip-csomag csak a virtuális környezetbe települ, azon kívül nem lesz elérhető.

#### A szerverkód megírása

Most már megírható a szerverkód Pythonban.

##### Feladat – a szerverkód megírása

Írja meg a szerverkódot.

1. Futtassa a következőt a terminálban vagy a parancssorban, a virtuális környezeten belül egy `app.py`:

    * nevű Python-fájl létrehozásához:

        ```cmd
        type nul > app.py
        ```

    * Windows rendszeren futtassa a következőt:

        ```cmd
        touch app.py
        ```

1. macOS vagy Linux rendszeren futtassa a következőt:

    ```sh
    code .
    ```

1. Nyissa meg az aktuális mappát a VS Code-ban:

    ![A VS Code elindulásakor aktiválja a Python-virtuális környezetet. Ez az alsó állapotsorban jelenik meg:](../../../../../translated_images/hu/vscode-virtual-env.8ba42e04c3d533cf.webp)

1. A VS Code-ban a kiválasztott virtuális környezet **Ha a VS Code elindulásakor már fut a VS Code terminálja, abban nem lesz aktiválva a virtuális környezet. A legegyszerűbb megoldás a terminál bezárása a** Az aktív terminálpéldány bezárása

    ![gombbal:](../../../../../translated_images/hu/vscode-kill-terminal.1cc4de7c6f25ee08.webp)

1. A VS Code aktív terminálpéldányt bezáró gombja *Új VS Code-terminált úgy nyithat meg, hogy kiválasztja a> Terminál – `` CTRL+` ``Új terminál lehetőséget, vagy megnyomja a (`.venv`) billentyűkombinációt. Az új terminál betölti a virtuális környezetet, és a terminálban megjelenik az aktiváló parancs. A virtuális környezet neve

    ```output
    ➜  nightlight-server source .venv/bin/activate
    (.venv) ➜  nightlight 
    ```

1. a parancssorban is látható lesz: `app.py` Nyissa meg a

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

    fájlt a VS Code Intézőjében, és adja hozzá a következő kódot: `<ID>` Cserélje le a 6. sorban a

    ⚠️ This **must** be the same ID that you used on your device, or the server code won't subscribe or publish to the right topic.

    This code creates an MQTT client with a unique name using Paho's version 2 callback API, and connects to the *test.mosquitto.org* broker. The `client_id` keyword keeps the client name separate from the callback API version. It then starts a processing loop that runs on a background thread listening for messages on any subscribed topics.

    The client then subscribes to messages on the telemetry topic, and defines a function that is called when a message is received. When a telemetry message is received, the `handle_telemetry` function is called, printing the message received to the console.

    Finally an infinite loop keeps the application running. The MQTT client is listening to messages on a background thread and runs all the time the main application is running.

1. értékét arra az egyedi azonosítóra, amelyet az eszközkód létrehozásakor használt.

    ```sh
    python app.py
    ```

    Futtassa a következőt a VS Code termináljában a Python-alkalmazás futtatásához:

1. Az alkalmazás elkezdi figyelni az IoT-eszközről érkező üzeneteket.

    ```output
    (.venv) ➜  nightlight-server python app.py
    Message received: {'light': 0}
    Message received: {'light': 400}
    ```

    Győződjön meg arról, hogy az eszköz működik, és telemetriai üzeneteket küld. Módosítsa a fizikai vagy virtuális eszköz által érzékelt fényszintet. A beérkező üzenetek megjelennek a terminálban.

> A nightlight virtuális környezetben lévő app.py fájlnak futnia kell ahhoz, hogy a nightlight-server virtuális környezetben lévő app.py fájl fogadhassa az elküldött üzeneteket. [💁 Ezt a kódot a/kód-szerver](../../../../../1-getting-started/lessons/4-connect-internet/code-server/server) szerver

### mappában találja.

Milyen gyakran kell telemetriát küldeni?

A telemetriával kapcsolatos egyik fontos kérdés, hogy milyen gyakran mérjük és küldjük el az adatokat. A válasz: attól függ. Ha gyakran mér, gyorsabban reagálhat a mérések változásaira, viszont több energiát és sávszélességet használ, több adatot állít elő, és több felhő-erőforrásra van szüksége azok feldolgozásához. Elég gyakran kell mérnie, de nem túl gyakran. (Egy termosztátnál valószínűleg bőven elegendő néhány percenként mérni, mivel a hőmérséklet nem változik olyan gyakran. Ha naponta csak egyszer mér, előfordulhat, hogy egy napsütéses napon, az éjszakai hőmérséklet alapján fűti a házat. Ha viszont másodpercenként mér, több ezer szükségtelenül ismétlődő hőmérsékletmérést végez, amelyek terhelik a felhasználók internetkapcsolatának sebességét és sávszélességét)– ez problémát okozhat a korlátozott sávszélességű előfizetéssel rendelkezőknek –, több energiát fogyaszt, ami gondot jelenthet az olyan akkumulátoros eszközöknél, mint a távoli érzékelők, továbbá növeli a szolgáltató felhőalapú számítási erőforrásainak feldolgozási és tárolási költségeit.

Ha egy gyárban olyan gép adatait figyeli, amelynek meghibásodása katasztrofális károkat és több millió dolláros bevételkiesést okozhat, akkor szükség lehet arra, hogy másodpercenként többször is mérjen. Jobb a sávszélességet pazarolni, mint elszalasztani azt a telemetriai adatot, amely jelzi, hogy egy gépet le kell állítani és meg kell javítani, mielőtt elromlik.

> 💁 Ebben a helyzetben érdemes lehet egy peremhálózati eszközzel először feldolgozni a telemetriát, így csökkentve az internetkapcsolattól való függést.

### Kapcsolatkimaradás

Az internetkapcsolatok megbízhatatlanok lehetnek, és gyakoriak a szolgáltatáskiesések. Mit tegyen ilyenkor egy IoT-eszköz: veszítse el az adatokat, vagy tárolja őket a kapcsolat helyreállásáig? A válasz itt is attól függ.

Egy termosztát esetében valószínűleg eldobhatók az adatok, amint új hőmérsékletmérés készült. A fűtési rendszer számára nem fontos, hogy 20 perccel ezelőtt 20,5 °C volt-e, ha most 19 °C van; a jelenlegi hőmérséklet határozza meg, hogy be- vagy kikapcsoljon-e a fűtés.

Gépeknél érdemes lehet megőrizni az adatokat, különösen, ha trendek keresésére használják őket. Léteznek olyan gépi tanulási modellek, amelyek az adatok meghatározott időszakra vonatkozó vizsgálatával felismerik az adatfolyamokban lévő anomáliákat (például az elmúlt órából) származó adatokban, és észlelik a rendellenes adatokat. Ezt gyakran prediktív karbantartásra használják: olyan jeleket keresnek, amelyek arra utalnak, hogy valami hamarosan elromolhat, így még előtte megjavíthatják vagy kicserélhetik. Előfordulhat, hogy a gépről minden telemetriai adatot el szeretne küldeni anomáliák felismeréséhez, ezért amikor az IoT-eszköz újra csatlakozni tud, elküldi az internetkimaradás alatt keletkezett összes telemetriát.

Az IoT-eszközök tervezőinek azt is figyelembe kell venniük, hogy az eszköz használható-e internetkimaradás vagy a helyszín miatti jelvesztés esetén. Egy intelligens termosztátnak képesnek kell lennie bizonyos korlátozott fűtésszabályozási döntések meghozatalára, ha kimaradás miatt nem tud telemetriát küldeni a felhőbe.

[![Ezt a Ferrarit használhatatlanná tette, hogy valaki ott próbálta frissíteni, ahol a föld alatt nincs mobilhálózati lefedettség](../../../../../translated_images/hu/bricked-car.dc38f8efadc6c59d.webp)](https://twitter.com/internetofshit/status/1315736960082808832)

Ahhoz, hogy az MQTT kezelni tudja a kapcsolat megszakadását, az eszköz- és szerverkódnak kell gondoskodnia az üzenetek kézbesítéséről, ha erre szükség van. Ezt például úgy lehet megoldani, hogy minden elküldött üzenetre egy külön válasz témakörön érkező üzenettel kell válaszolni, az el nem küldött üzeneteket pedig manuálisan sorba állítják későbbi újraküldésre.

## Parancsok

A parancsok a felhőből az eszközre küldött üzenetek, amelyek utasítják az eszközt valaminek a végrehajtására. Ez többnyire valamilyen kimenet létrehozását jelenti egy beavatkozó segítségével, de lehet az eszköznek szóló utasítás is, például az újraindítás vagy további telemetria gyűjtése és annak válaszként való visszaküldése.

![Egy internethez csatlakozó termosztát fűtés bekapcsolására vonatkozó parancsot kap](../../../../../translated_images/hu/commands.d6c06bbbb3a02cce.webp)

A termosztát a felhőből parancsot kaphat a fűtés bekapcsolására. A felhőszolgáltatás az összes érzékelőtől kapott telemetriai adatok alapján dönthet úgy, hogy be kell kapcsolni a fűtést, és elküldi a megfelelő parancsot.

### Parancsok küldése az MQTT-közvetítőnek

Az interneten keresztül vezérelhető éjjeli lámpánk következő lépése, hogy a szerverkód parancsot küldjön vissza az IoT-eszköznek, így a mért fényszint alapján vezérelheti a lámpát.

1. Nyissa meg a szerverkódot a VS Code-ban

1. Adja hozzá a következő sort a `client_telemetry_topic` deklarációja után, hogy meghatározza, melyik témakörbe küldje a parancsokat:

    ```python
    server_command_topic = id + '/commands'
    ```

1. Adja hozzá a következő kódot a `handle_telemetry` függvény végéhez:

    ```python
    command = { 'led_on' : payload['light'] < 300 }
    print("Sending message:", command)
    
    client.publish(server_command_topic, json.dumps(command))
    ```

    Ez egy JSON-üzenetet küld a parancsok témakörébe, amelynek `led_on` értéke attól függően igaz vagy hamis, hogy a fényszint 300-nál kisebb-e. Ha a fényszint 300-nál kisebb, a true érték kerül elküldésre, így utasítva az eszközt a LED bekapcsolására.

1. Futtassa a kódot a korábbiak szerint

1. Módosítsa a fizikai vagy virtuális eszköz által érzékelt fényszintet. A beérkező üzenetek és az elküldött parancsok megjelennek a terminálban:

    ```output
    (.venv) ➜  nightlight-server python app.py
    Message received: {'light': 0}
    Sending message: {'led_on': True}
    Message received: {'light': 400}
    Sending message: {'led_on': False}
    ```

> 💁 A telemetria és a parancsok külön-külön egy-egy témakörön keresztül kerülnek elküldésre. Ez azt jelenti, hogy több eszköz telemetriája ugyanabban a telemetriai témakörben jelenik meg, és a több eszköznek szóló parancsok ugyanabban a parancsok témakörben jelennek meg. Ha egy adott eszköznek szeretne parancsot küldeni, több témakört is használhat, amelyeket egyedi eszközazonosítóval nevez el, például `/commands/device1`, `/commands/device2`. Így egy eszköz csak a neki szánt üzeneteket figyelheti.

> 💁 Ezt a kódot a [kód-parancsok/szerver](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/server) mappában találja.

### Parancsok kezelése az IoT-eszközön

Most, hogy a szerver már parancsokat küld, kódot adhat hozzá az IoT-eszközhöz azok kezeléséhez és a LED vezérléséhez.

Kövesse az alábbi megfelelő lépést az MQTT-közvetítőtől érkező parancsok figyelésének beállításához:

* [Arduino – Wio Terminal](wio-terminal-commands.md)
* [Egylapkás számítógép – Raspberry Pi/Virtuális IoT-eszköz](single-board-computer-commands.md)

Miután megírta és futtatja ezt a kódot, kísérletezzen a fényszint módosításával. Figyelje a szerver és az eszköz kimenetét, valamint a LED-et a fényszint változtatása közben.

### Kapcsolatkimaradás

Mit tegyen egy felhőszolgáltatás, ha parancsot kell küldenie egy offline állapotban lévő IoT-eszköznek? A válasz itt is attól függ.

Ha a legújabb parancs felülírja a korábbit, akkor a korábbiak valószínűleg figyelmen kívül hagyhatók. Ha a felhőszolgáltatás először a fűtés bekapcsolására, majd a kikapcsolására küld parancsot, akkor a bekapcsolási parancs figyelmen kívül hagyható, és nem kell újraküldeni.

Ha a parancsokat sorrendben kell végrehajtani – például előbb fel kell emelni a robotkart, majd be kell zárni a megfogót –, akkor a kapcsolat helyreállásakor a megfelelő sorrendben kell elküldeni őket.

✅ Hogyan biztosíthatná az eszköz- vagy szerverkód, hogy a parancsok szükség esetén mindig a megfelelő sorrendben legyenek elküldve és végrehajtva az MQTT-n keresztül?

---

## 🚀 Kihívás

Az előző három leckében az volt a feladat, hogy soroljon fel minél több IoT-eszközt az otthonából, az iskolájából vagy a munkahelyéről, döntse el, hogy mikrokontrollerre, egylapkás számítógépre vagy akár mindkettőre épülnek-e, majd gondolja át, milyen érzékelőket és beavatkozókat használnak.

Gondolja át, hogy ezek az eszközök milyen üzeneteket küldhetnek vagy fogadhatnak. Milyen telemetriát küldenek? Milyen üzeneteket vagy parancsokat kaphatnak? Ön szerint biztonságosak?

## Lecke utáni kvíz

[Lecke utáni kvíz](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/8)

## Áttekintés és önálló tanulás

Olvasson többet az MQTT-ről az [MQTT Wikipédia-oldalán](https://wikipedia.org/wiki/MQTT).

Próbálj meg saját magad futtatni egy MQTT-brókert a [Mosquitto](https://www.mosquitto.org) és csatlakozz hozzá az IoT-eszközödről és a szerverkódodból.

> 💁 Tipp – alapértelmezés szerint a Mosquitto nem engedélyezi a névtelen kapcsolatokat (vagyis azokat, amelyek felhasználónév és jelszó nélkül jönnek létre), és a számítógépen kívülről érkező kapcsolatokat sem engedélyezi.
> Ezt egy [`mosquitto.conf` konfigurációs fájl](https://www.mosquitto.org/man/mosquitto-conf-5.html) segítségével javíthatod, amely a következőket tartalmazza:
>
> ```sh
> listener 1883 0.0.0.0
> allow_anonymous true
> ```

## Feladat

[Hasonlítsd össze az MQTT-t más kommunikációs protokollokkal, és mutasd be, miben térnek el egymástól](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->