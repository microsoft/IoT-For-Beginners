# Alkalmazáslogikád áttelepítése a felhőbe

![A lecke áttekintése vázlatrajzon](../../../../../translated_images/hu/lesson-9.dfe99c8e891f48e1.webp)

> A vázlatrajz készítője: [Nitya Narasimhan](https://github.com/nitya). Kattints a képre a nagyobb változat megtekintéséhez.


Ezt a leckét a következő sorozat részeként tartottuk: [IoT kezdőknek, 2. projekt – Digitális mezőgazdaság](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) a [Microsoft Reactortól](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![IoT-eszközöd vezérlése kiszolgáló nélküli kóddal](https://img.youtube.com/vi/VVZDcs5u1_I/0.jpg)](https://youtu.be/VVZDcs5u1_I)

## Lecke előtti kvíz

[Lecke előtti kvíz](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/17)

## Bevezetés

Az előző leckében megtanultad, hogyan kapcsolhatod a növények talajnedvességét figyelő rendszeredet és a relé vezérlését egy felhőalapú IoT-szolgáltatáshoz. A következő lépés, hogy a relé időzítését vezérlő kiszolgálókódot a felhőbe helyezd át. Ebben a leckében megtanulod, hogyan teheted ezt kiszolgáló nélküli függvényekkel.

Ebben a leckében a következőkről lesz szó:

* [Mi az a kiszolgáló nélküli számítástechnika?](#what-is-serverless)
* [Kiszolgáló nélküli alkalmazás létrehozása](#create-a-serverless-application)
* [IoT Hub-eseményindító létrehozása](#create-an-iot-hub-event-trigger)
* [Közvetlen metódushívási kérések küldése kiszolgáló nélküli kódból](#send-direct-method-requests-from-serverless-code)
* [Kiszolgáló nélküli kód telepítése a felhőbe](#deploy-your-serverless-code-to-the-cloud)

## Mi az a kiszolgáló nélküli számítástechnika?

A kiszolgáló nélküli számítástechnika kis kódblokkok létrehozását jelenti, amelyek különféle események hatására futnak a felhőben. Amikor bekövetkezik az esemény, lefut a kódod, és megkapja az esemény adatait. Ilyen esemény lehet például webes kérés, várólistára helyezett üzenet, adatbázisban bekövetkező változás, vagy IoT-eszközök által egy IoT-szolgáltatásnak küldött üzenet.

![Egy IoT-szolgáltatásból egy kiszolgáló nélküli szolgáltatásba küldött eseményeket egyszerre több függvény dolgozza fel](../../../../../translated_images/hu/iot-messages-to-serverless.0194da1cc0732bb7.webp)

> 💁 Ha már használtál adatbázis-eseményindítókat, ezt ahhoz hasonlíthatod: egy esemény, például egy sor beszúrása indítja el a kódot.

![Ha egyszerre sok esemény érkezik, a kiszolgáló nélküli szolgáltatás felskálázódik, és mindegyiket egy időben dolgozza fel](../../../../../translated_images/hu/serverless-scaling.f8c769adf0413fd1.webp)

A kódod csak akkor fut le, amikor esemény történik; máskor semmi sem tartja működésben. Bekövetkezik az esemény, betöltődik és lefut a kódod. Ez teszi a kiszolgáló nélküli megoldást rendkívül jól skálázhatóvá: ha egyszerre sok esemény történik, a felhőszolgáltató annyiszor tudja párhuzamosan futtatni a függvényedet, ahányszor szükséges, az elérhető kiszolgálókon. Ennek az a hátránya, hogy ha meg kell osztanod az események közötti információkat, akkor azokat valahol – például egy adatbázisban – kell tárolnod ahelyett, hogy memóriában tartanád őket.

A kódodat olyan függvényként írod meg, amely paraméterként megkapja az esemény adatait. Sokféle programozási nyelvet használhatsz ezeknek a kiszolgáló nélküli függvényeknek a megírásához.

> 🎓 A kiszolgáló nélküli megoldást Functions as a Service néven is emlegetik (FaaS) mivel minden eseményindító egy kódban megvalósított függvény.

A neve ellenére a kiszolgáló nélküli megoldás valójában kiszolgálókat használ. Az elnevezés arra utal, hogy fejlesztőként nem kell törődnöd a kódod futtatásához szükséges kiszolgálókkal; csak az számít, hogy a kódod egy esemény hatására lefusson. A felhőszolgáltató egy kiszolgáló nélküli *futtatókörnyezetet* biztosít, amely kezeli a kiszolgálók kiosztását, a hálózatot, a tárhelyet, a CPU-t, a memóriát és minden mást, ami a kódod futtatásához szükséges. Ennél a modellnél nem kiszolgálónként fizetsz a szolgáltatásért, hiszen nincs dedikált kiszolgáló. Ehelyett a kódod futási ideje és a felhasznált memória alapján fizetsz.

> 💰 A kiszolgáló nélküli megoldás az egyik legolcsóbb módja annak, hogy kódot futtass a felhőben. Például e lecke írásakor az egyik felhőszolgáltatónál az összes kiszolgáló nélküli függvényed együttesen havi 1 000 000 alkalommal futhat le, mielőtt díjat számítanának fel; ezt követően$0,20 USD-t kell fizetned minden 1 000 000 végrehajtásért. Ha a kódod nem fut, nem kell fizetned.

IoT-fejlesztőként ideális számodra a kiszolgáló nélküli modell. Írhatsz egy függvényt, amelyet a felhőben üzemeltetett IoT-szolgáltatáshoz csatlakozó bármely IoT-eszköz üzenetei hívnak meg. A kódod kezeli az összes érkező üzenetet, de csak akkor fut, amikor szükség van rá.

✅ Nézd meg újra azt a kódot, amelyet kiszolgálókódként írtál az MQTT-n keresztül érkező üzenetek figyelésére. Hogyan futhatna ez a felhőben, kiszolgáló nélküli megoldással? Szerinted hogyan kellene módosítani a kódot a kiszolgáló nélküli számítástechnika támogatásához?

> 💁 A kiszolgáló nélküli modell a kódfuttatáson túl más felhőszolgáltatásokra is kiterjed. Például a felhőben kiszolgáló nélküli adatbázisok is elérhetők, amelyeknél a végrehajtott kérések – például lekérdezések vagy beszúrások – alapján fizetsz, általában a kérés kiszolgálásához szükséges munka mennyisége szerint. Például egy elsődleges kulcs alapján végzett, egyetlen sort kiválasztó művelet kevesebbe kerül, mint egy összetett művelet, amely sok táblát kapcsol össze, és több ezer sort ad vissza.

## Kiszolgáló nélküli alkalmazás létrehozása

A Microsoft kiszolgáló nélküli számítástechnikai szolgáltatása az Azure Functions.

![Az Azure Functions emblémája](../../../../../translated_images/hu/azure-functions-logo.1cfc8e3204c9c44a.webp)

Az alábbi rövid videó áttekintést nyújt az Azure Functionsről

[![Az Azure Functions áttekintő videója](https://img.youtube.com/vi/8-jz5f_JyEQ/0.jpg)](https://www.youtube.com/watch?v=8-jz5f_JyEQ)

> 🎥 Kattints a fenti képre a videó megtekintéséhez

✅ Szánj egy kis időt a tájékozódásra, és olvasd el az Azure Functions áttekintőjét a [Microsoft Azure Functions dokumentációjában](https://docs.microsoft.com/azure/azure-functions/functions-overview?WT.mc_id=academic-17441-jabenn).

Azure Functions-függvények írásához először létre kell hoznod egy Azure Functions-alkalmazást az általad választott nyelven. Az Azure Functions alapértelmezés szerint támogatja a Pythont, a JavaScriptet, a TypeScriptet, a C#-t, az F#-et, a Javát és a PowerShellt. Ebben a leckében megtanulod, hogyan írj Pythonban Azure Functions-alkalmazást.

> 💁 Az Azure Functions egyéni kezelőket is támogat, így bármilyen, HTTP-kéréseket támogató nyelven írhatsz függvényeket, akár régebbi nyelveken, például COBOL-ban is.

A Functions-alkalmazások egy vagy több *eseményindítóból* állnak – ezek az eseményekre reagáló függvények. Egy Functions-alkalmazáson belül több eseményindítód is lehet, amelyek mindegyike ugyanazt a konfigurációt használja. Például az alkalmazás konfigurációs fájljában megadhatod az IoT Hubhoz való csatlakozás adatait, és az alkalmazás összes függvénye felhasználhatja ezeket a csatlakozáshoz és az események figyeléséhez.

### Feladat – az Azure Functions eszközeinek telepítése

> A lecke írásakor az Azure Functions kódolási eszközei még nem működnek teljesen megfelelően Apple Silicon processzoros gépeken futó Python-projektekkel. Ehelyett Intel-alapú Macet, Windows PC-t vagy Linux PC-t kell használnod.

Az Azure Functions egyik nagyszerű tulajdonsága, hogy helyben is futtathatod őket. A felhőben használt futtatókörnyezet a számítógépeden is futtatható, így írhatsz olyan kódot, amely IoT-üzenetekre reagál, és helyben futtathatod. A kódodat az események feldolgozása közben akár hibakereséssel is ellenőrizheted. Ha elégedett vagy a kódoddal, telepítheted a felhőbe.

Az Azure Functions eszközei parancssori felületként érhetők el, neve Azure Functions Core Tools.

1. Telepítsd az Azure Functions Core Tools eszközt az [Azure Functions Core Tools dokumentációjában](https://docs.microsoft.com/azure/azure-functions/functions-run-local?WT.mc_id=academic-17441-jabenn)

1. Telepítsd az Azure Functions-bővítményt a VS Code-hoz. Ez a bővítmény támogatja az Azure-függvények létrehozását, hibakeresését és telepítését. Útmutatóért lásd az [Azure Functions-bővítmény dokumentációját](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-azuretools.vscode-azurefunctions) a bővítmény VS Code-ba történő telepítésével kapcsolatos utasításokért.

Amikor telepíted az Azure Functions-alkalmazásodat a felhőbe, egy kevés felhőtárhelyre lesz szüksége, például az alkalmazásfájlok és a naplófájlok tárolásához. A Functions-alkalmazás helyi futtatásakor is csatlakoznod kell egy felhőtárhelyhez, de a tényleges felhőtárhely helyett használhatsz egy Azurite nevű tárhelyemulátort, amely [Azurite](https://github.com/Azure/Azurite)helyben fut, de úgy működik, mint a felhőtárhely.

> 🎓 Az Azure-ban az Azure Functions által használt tárhely egy Azure Storage-fiók. Ezek a fiókok fájlokat, blobokat, táblákban tárolt adatokat vagy várólistákban tárolt adatokat tárolhatnak. Több alkalmazás – például egy Functions-alkalmazás és egy webalkalmazás – is használhatja ugyanazt a tárfiókot.

1. Az Azurite egy Node.js-alkalmazás, ezért telepítened kell a Node.js-t. A letöltési és telepítési útmutatót a [Node.js webhelyén](https://nodejs.org/)találod. Mac használata esetén a [Homebrew](https://formulae.brew.sh/formula/node).

1. segítségével is telepítheted. Az Azurite telepítéséhez futtasd a következő parancsot: (`npm` egy olyan eszköz, amely a Node.js telepítésekor kerül fel a gépedre):

    ```sh
    npm install -g azurite
    ```

1. Hozz létre egy `azurite` nevű mappát, amelyben az Azurite tárolhatja az adatokat:

    ```sh
    mkdir azurite
    ```

1. Indítsd el az Azurite-ot, és add meg neki az új mappát:

    ```sh
    azurite --location azurite
    ```

    Elindul az Azurite tárhelyemulátor, és készen áll arra, hogy a helyi Functions-futtatókörnyezet csatlakozzon hozzá.

    ```output
    ➜  ~ azurite --location azurite  
    Azurite Blob service is starting at http://127.0.0.1:10000
    Azurite Blob service is successfully listening at http://127.0.0.1:10000
    Azurite Queue service is starting at http://127.0.0.1:10001
    Azurite Queue service is successfully listening at http://127.0.0.1:10001
    Azurite Table service is starting at http://127.0.0.1:10002
    Azurite Table service is successfully listening at http://127.0.0.1:10002
    ```

### Feladat – Azure Functions-projekt létrehozása

Az Azure Functions parancssori felületével új Functions-alkalmazást hozhatsz létre.

1. Hozz létre egy mappát a Functions-alkalmazásod számára, és lépj be abba. Nevezd el `soil-moisture-trigger`

    ```sh
    mkdir soil-moisture-trigger
    cd soil-moisture-trigger
    ```

1. Hozz létre egy Python virtuális környezetet ebben a mappában:

    ```sh
    python3 -m venv .venv
    ```

1. Aktiváld a virtuális környezetet:

    * Windows rendszeren:
        * Ha a Parancssort vagy a Windows Terminálban megnyitott Parancssort használod, futtasd a következőt:

            ```cmd
            .venv\Scripts\activate.bat
            ```

        * Ha a PowerShellt használod, futtasd a következőt:

            ```powershell
            .\.venv\Scripts\Activate.ps1
            ```

    * macOS vagy Linux rendszeren futtasd a következőt:

        ```cmd
        source ./.venv/bin/activate
        ```

    > 💁 Ezeket a parancsokat ugyanabból a helyről kell futtatnod, ahonnan a virtuális környezet létrehozására szolgáló parancsot futtattad. Soha nem kell belépned a `.venv` mappába; az aktiváló parancsot, valamint a csomagok telepítésére vagy a kód futtatására szolgáló parancsokat mindig abból a mappából futtasd, amelyben a virtuális környezetet létrehoztad.

1. Futtasd a következő parancsot, hogy létrehozz egy Functions-alkalmazást ebben a mappában:

    ```sh
    func init --worker-runtime python soil-moisture-trigger
    ```

    Ez három fájlt hoz létre az aktuális mappában:

    * `host.json` - this JSON document contains settings for your Functions app. You won't need to modify these settings.
    * `local.settings.json` - this JSON document contains settings your app would use when running locally, such as connection strings for your IoT Hub. These settings are local only, and should not be added to source code control. When you deploy the app to the cloud, these settings are not deployed, instead your settings are loaded from application settings. This will be covered later in this lesson.
    * `requirements.txt` - this is a [Pip requirements file](https://pip.pypa.io/en/stable/user_guide/#requirements-files) that contains the Pip packages needed to run your Functions app.

1. A `local.settings.json` fájl tartalmaz egy beállítást az alkalmazás által használandó tárfiókhoz. Alapértelmezés szerint ez üres, ezért be kell állítani. Ha a helyi Azurite tárhelyemulátorhoz szeretnél csatlakozni, állítsd ezt az értéket a következőre:

    ```json
    "AzureWebJobsStorage": "UseDevelopmentStorage=true",
    ```

1. Telepítsd a szükséges Pip-csomagokat a requirements fájl használatával:

    ```sh
    pip install -r requirements.txt
    ```

    > 💁 A szükséges Pip-csomagoknak ebben a fájlban kell szerepelniük, hogy amikor a Functions-alkalmazást telepíted a felhőbe, a futtatókörnyezet biztosítani tudja a megfelelő csomagok telepítését.

1. Annak ellenőrzéséhez, hogy minden megfelelően működik-e, elindíthatod a Functions-futtatókörnyezetet. Ehhez futtasd a következő parancsot:

    ```sh
    func start
    ```

    Látni fogod, ahogy elindul a futtatókörnyezet, és jelzi, hogy nem talált feladatfüggvényeket (eseményindítókat).

    ```output
    (.venv) ➜  soil-moisture-trigger func start
    Found Python version 3.9.1 (python3).
    
    Azure Functions Core Tools
    Core Tools Version:       3.0.3442 Commit hash: 6bfab24b2743f8421475d996402c398d2fe4a9e0  (64-bit)
    Function Runtime Version: 3.0.15417.0
    
    [2021-05-05T01:24:46.795Z] No job functions found.
    ```

    > ⚠️ Ha tűzfalértesítést kapsz, engedélyezd a hozzáférést, mert az `func` alkalmazásnak olvasnia és írnia kell tudnia a hálózaton.

    > ⚠️ If you are using macOS, there may be warnings in the output:
    >
    > ```output
    > (.venv) ➜  soil-moisture-trigger func start
    > Found Python version 3.9.1 (python3).
    >
    > Azure Functions Core Tools
    > Core Tools Version:       3.0.3442 Commit hash: 6bfab24b2743f8421475d996402c398d2fe4a9e0  (64-bit)
    > Function Runtime Version: 3.0.15417.0
    >
    > [2021-06-16T08:18:28.315Z] Cannot create directory for shared memory usage: /dev/shm/AzureFunctions
    > [2021-06-16T08:18:28.316Z] System.IO.FileSystem: Access to the path '/dev/shm/AzureFunctions' is denied. Operation not permitted.
    > [2021-06-16T08:18:30.361Z] No job functions found.
    > ```
    >
    > Ezeket figyelmen kívül hagyhatod, ha a Functions-alkalmazás megfelelően elindul, és felsorolja a futó függvényeket. Ahogy ebben is említették: [ebben a Microsoft Docs Q&A-kérdésben](https://docs.microsoft.com/answers/questions/396617/azure-functions-core-tools-error-osx-devshmazurefu.html?WT.mc_id=academic-17441-jabenn) ez figyelmen kívül hagyható.

1. Állítsd le a Functions-alkalmazást a `ctrl+c`.

1. Nyisd meg az aktuális mappát a VS Code-ban: vagy indítsd el a VS Code-ot, majd nyisd meg ezt a mappát, vagy futtasd a következő parancsot:

    ```sh
    code .
    ```

    A VS Code felismeri a Functions-projektet, és megjelenít egy értesítést, amely a következőt mondja:

    ```output
    Detected an Azure Functions Project in folder "soil-moisture-trigger" that may have been created outside of
    VS Code. Initialize for optimal use with VS Code?
    ```

    ![Az értesítés](../../../../../translated_images/hu/vscode-azure-functions-init-notification.bd19b49229963edb.webp)

    Select **Yes** from this notification.

1. Győződj meg róla, hogy a Python virtuális környezet fut a VS Code termináljában. Szükség esetén állítsd le, majd indítsd újra.

## IoT Hub-eseményindító létrehozása

A Functions alkalmazás a kiszolgáló nélküli kódod kerete. Az IoT Hub eseményeire való reagáláshoz IoT Hub-indítót adhatsz ehhez az alkalmazáshoz. Ennek az indítónak csatlakoznia kell az IoT Hubnak küldött üzenetek adatfolyamához, és reagálnia kell rájuk. Az adatfolyam eléréséhez az indítónak csatlakoznia kell az IoT Hub következő végpontjához: *Event Hub-kompatibilis végpont*.

Az IoT Hub egy másik Azure-szolgáltatásra, az Azure Event Hubsra épül. Az Event Hubs üzenetek küldését és fogadását teszi lehetővé, az IoT Hub pedig ezt IoT-eszközöknek szánt funkciókkal egészíti ki. Az IoT Hubról érkező üzenetek olvasásához ugyanúgy kell csatlakozni, mint az Event Hubs használatakor.

✅ Nézz utána: Olvasd el az Event Hubs áttekintését az alábbi dokumentációban: [Azure Event Hubs dokumentáció](https://docs.microsoft.com/azure/event-hubs/event-hubs-about?WT.mc_id=academic-17441-jabenn). Hogyan viszonyulnak az alapvető funkciói az IoT Hub funkcióihoz?

Ahhoz, hogy egy IoT-eszköz csatlakozzon az IoT Hubhoz, titkos kulcsot kell használnia, amely biztosítja, hogy csak az engedélyezett eszközök csatlakozhassanak. Ugyanez érvényes az üzenetek olvasásához létrehozott kapcsolatra is: a kódnak szüksége lesz egy kapcsolati sztringre, amely a titkos kulcs mellett az IoT Hub adatait is tartalmazza.

> 💁 A kapott alapértelmezett kapcsolati sztringhez **iothubowner** jogosultságok tartoznak, amelyek teljes hozzáférést adnak az IoT Hubhoz minden azt használó kódnak. Ideális esetben a szükséges legalacsonyabb jogosultsági szinttel kellene csatlakozni. Erről a következő leckében lesz szó.

Miután az indító csatlakozott, a függvényben lévő kód minden, az IoT Hubnak küldött üzenet esetén meghívódik, függetlenül attól, hogy melyik eszköz küldte. Az indító paraméterként kapja meg az üzenetet.

### Feladat – az Event Hub-kompatibilis végpont kapcsolati sztringjének lekérése

1. A VS Code termináljában futtasd az alábbi parancsot az IoT Hub Event Hub-kompatibilis végpontjához tartozó kapcsolati sztring lekéréséhez:

    ```sh
    az iot hub connection-string show --default-eventhub \
                                      --output table \
                                      --hub-name <hub_name>
    ```

    Cseréld ki ezt: `<hub_name>` az IoT Hubhoz használt névre.

1. A VS Code-ban nyisd meg ezt a fájlt: `local.settings.json` . Add hozzá a következő értéket ebben a szakaszban: `Values` :

    ```json
    "IOT_HUB_CONNECTION_STRING": "<connection string>"
    ```

    Cseréld ki ezt: `<connection string>` az előző lépésben kapott értékre. Ahhoz, hogy a JSON érvényes legyen, vesszőt kell tenned a fenti sor végére.

### Feladat – eseményindító létrehozása

Most már létrehozhatod az eseményindítót.

1. A VS Code termináljában futtasd a következő parancsot ebből a mappából: `soil-moisture-trigger` :

    ```sh
    func new --name iot-hub-trigger --template "Azure Event Hub trigger"
    ```

    Ez létrehoz egy új Functiont a következő néven: `iot-hub-trigger`. Az indító az IoT Hub Event Hub-kompatibilis végpontjához csatlakozik, így Event Hub-indítót használhatsz. Kifejezetten IoT Hubhoz készült indító nem létezik.

Ez létrehoz ebben a mappában: `soil-moisture-trigger` egy új mappát a következő néven: `iot-hub-trigger` , amely ezt a függvényt tartalmazza. A mappában a következő fájlok lesznek:

* `__init__.py` – ez az indítót tartalmazó Python-kódfájl, amely a szokásos Python-fájlelnevezési szabályt követve Python-modullá alakítja a mappát.

    Ez a fájl a következő kódot fogja tartalmazni:

    ```python
    import logging

    import azure.functions as func


    def main(event: func.EventHubEvent):
        logging.info('Python EventHub trigger processed an event: %s',
                    event.get_body().decode('utf-8'))
    ```

    Az indító alapja a `main` függvény. Ezt a függvényt hívják meg az IoT Hubtól érkező eseményekkel. A függvény egyik paraméterének neve `event` , és a következőt tartalmazza: `EventHubEvent`. Valahányszor üzenetet küldenek az IoT Hubnak, a függvény meghívódik, és megkapja az üzenetet a következőként: `event`, valamint az előző leckében látott annotációkkal megegyező tulajdonságokat.

    The core of this function logs the event.

* `function.json` – ez tartalmazza az indító konfigurációját. A fő konfiguráció a következő nevű szakaszban található: `bindings`. A kötés az Azure Functions és más Azure-szolgáltatások közötti kapcsolat neve. Ez a függvény egy Event Hubhoz tartozó bemeneti kötéssel rendelkezik: csatlakozik egy Event Hubhoz, és adatokat fogad.

    > 💁 Kimeneti kötéseket is használhatsz, így egy függvény kimenete egy másik szolgáltatáshoz kerül. Például hozzáadhatsz egy adatbázishoz tartozó kimeneti kötést, és visszaadhatod az IoT Hub eseményét a függvényből, amely így automatikusan bekerül az adatbázisba.

    ✅ Nézz utána: Olvass a kötésekről az alábbi dokumentációban: [az Azure Functions indítóinak és kötéseinek alapfogalmai](https://docs.microsoft.com/azure/azure-functions/functions-triggers-bindings?WT.mc_id=academic-17441-jabenn&tabs=python).

    A következő szakasz: `bindings` tartalmazza a kötés konfigurációját. A fontos értékek a következők:

  * `"type": "eventHubTrigger"` – ez jelzi a függvénynek, hogy egy Event Hubból érkező eseményeket kell figyelnie
  * `"name": "events"` – ez az Event Hub eseményeihez használandó paraméter neve. Megegyezik a Python-kódban található `main` függvény paraméterének nevével.
  * `"direction": "in"` – ez egy bemeneti kötés, amelyen keresztül az Event Hub adatai a függvénybe érkeznek
  * `"connection": ""` – ez határozza meg annak a beállításnak a nevét, amelyből a kapcsolati sztringet be kell olvasni. Helyi futtatáskor a beállítást ebből a fájlból olvassa be: `local.settings.json` .

    > 💁 A kapcsolati sztring nem tárolható ebben a fájlban: `function.json` , hanem a beállításokból kell beolvasni. Ez megakadályozza, hogy véletlenül nyilvánosságra hozd a kapcsolati sztringet.

1. Az alábbi hiba miatt: [az Azure Functions-sablon hibája](https://github.com/Azure/azure-functions-templates/issues/1250), a következőben: `function.json` helytelen érték szerepel ennél a mezőnél: `cardinality` . Módosítsd a mező értékét erről: `many` erre: `one`:

    ```json
    "cardinality": "one",
    ```

1. Módosítsd ennek az értékét: `"connection"` ebben a fájlban: `function.json` úgy, hogy az új értékre mutasson, amelyet ehhez a fájlhoz adtál hozzá: `local.settings.json` :

    ```json
    "connection": "IOT_HUB_CONNECTION_STRING",
    ```

    > 💁 Ne feledd: ennek a beállításra kell mutatnia, nem pedig magát a kapcsolati sztringet tartalmaznia.

1. A kapcsolati sztring tartalmazza ezt az értéket: `eventHubName` , ezért az ehhez tartozó értéket ebben a fájlban: `function.json` törölni kell. Állítsd az értéket üres karakterláncra:

    ```json
    "eventHubName": "",
    ```

### Feladat – az eseményindító futtatása

1. Győződj meg róla, hogy az IoT Hub eseményfigyelője nem fut. Ha ez a Functions alkalmazással egyidejűleg fut, a Functions alkalmazás nem tud csatlakozni és eseményeket feldolgozni.

    > 💁 Több alkalmazás is csatlakozhat az IoT Hub végpontjaihoz különböző *fogyasztói csoportok használatával*. Ezekről egy későbbi leckében lesz szó.

1. A Functions alkalmazás futtatásához add ki a következő parancsot a VS Code termináljában:

    ```sh
    func start
    ```

    A Functions alkalmazás elindul, és felismeri a `iot-hub-trigger` függvényt. Ezután feldolgozza az összes olyan eseményt, amelyet az elmúlt nap során küldtek az IoT Hubnak.

    ```output
    (.venv) ➜  soil-moisture-trigger func start
    Found Python version 3.9.1 (python3).
    
    Azure Functions Core Tools
    Core Tools Version:       3.0.3442 Commit hash: 6bfab24b2743f8421475d996402c398d2fe4a9e0  (64-bit)
    Function Runtime Version: 3.0.15417.0
    
    Functions:
    
            iot-hub-trigger: eventHubTrigger
    
    For detailed output, run func with --verbose flag.
    [2021-05-05T02:44:07.517Z] Worker process started and initialized.
    [2021-05-05T02:44:09.202Z] Executing 'Functions.iot-hub-trigger' (Reason='(null)', Id=802803a5-eae9-4401-a1f4-176631456ce4)
    [2021-05-05T02:44:09.205Z] Trigger Details: PartitionId: 0, Offset: 1011240-1011632, EnqueueTimeUtc: 2021-05-04T19:04:04.2030000Z-2021-05-04T19:04:04.3900000Z, SequenceNumber: 2546-2547, Count: 2
    [2021-05-05T02:44:09.352Z] Python EventHub trigger processed an event: {"soil_moisture":628}
    [2021-05-05T02:44:09.354Z] Python EventHub trigger processed an event: {"soil_moisture":624}
    [2021-05-05T02:44:09.395Z] Executed 'Functions.iot-hub-trigger' (Succeeded, Id=802803a5-eae9-4401-a1f4-176631456ce4, Duration=245ms)
    ```

    A kimenetben minden függvényhívást egy `Executing 'Functions.iot-hub-trigger'`/`Executed 'Functions.iot-hub-trigger'` blokk fog közre, így láthatod, hány üzenetet dolgoztak fel az egyes függvényhívások.

1. Győződj meg róla, hogy az IoT-eszközöd fut. A Functions alkalmazásban új talajnedvesség-üzenetek jelennek majd meg.

1. Állítsd le, majd indítsd újra a Functions alkalmazást. Láthatod, hogy a korábbi üzeneteket nem dolgozza fel újra, csak az újakat.

> 💁 A VS Code a Functions hibakeresését is támogatja. Töréspontokat állíthatsz be a kódsorok eleje melletti szegélyre kattintva, vagy úgy, hogy a kurzort egy kódsorra helyezed, és kiválasztod a következőt: *Run -> Toggle breakpoint*, vagy megnyomod ezt: `F9`. A hibakeresőt a következő kiválasztásával indíthatod el: *Run -> Start debugging*, vagy ennek megnyomásával: `F5`, illetve ha kiválasztod a következő panelt: *Run and debug* és rákattintasz erre a gombra: **Start debugging** . Így megtekintheted a feldolgozott események részleteit.

#### Hibaelhárítás

* Ha a következő hibaüzenetet kapod:

    ```output
    The listener for function 'Functions.iot-hub-trigger' was unable to start. Microsoft.WindowsAzure.Storage: Connection refused. System.Net.Http: Connection refused. System.Private.CoreLib: Connection refused.
    ```

    Ellenőrizd, hogy az Azurite fut-e, és hogy ebben a fájlban: `AzureWebJobsStorage` beállítottad-e a következőt: `local.settings.json` erre az értékre: `UseDevelopmentStorage=true`.

* Ha a következő hibaüzenetet kapod:

    ```output
    System.Private.CoreLib: Exception while executing function: Functions.iot-hub-trigger. System.Private.CoreLib: Result: Failure Exception: AttributeError: 'list' object has no attribute 'get_body'
    ```

    Ellenőrizd, hogy beállítottad-e a következőt: `cardinality` ebben a fájlban: `function.json` erre az értékre: `one`.

* Ha a következő hibaüzenetet kapod:

    ```output
    Azure.Messaging.EventHubs: The path to an Event Hub may be specified as part of the connection string or as a separate value, but not both.  Please verify that your connection string does not have the `EntityPath` token if you are passing an explicit Event Hub name. (Parameter 'connectionString').
    ```

    Ellenőrizd, hogy beállítottad-e a következőt: `eventHubName` ebben a fájlban: `function.json` üres karakterláncra.

## Közvetlen metódushívási kérelmek küldése kiszolgáló nélküli kódból

A Functions alkalmazásod eddig az Event Hub-kompatibilis végponton keresztül figyelte az IoT Hub üzeneteit. Most parancsokat kell küldened az IoT-eszköznek. Ehhez egy másik kapcsolatot kell használni az IoT Hubhoz a következőn keresztül: *Registry Manager*. A Registry Manager egy eszköz, amellyel megtekintheted, milyen eszközök vannak regisztrálva az IoT Hubban, és kommunikálhatsz velük felhőből eszközre küldött üzenetekkel, közvetlen metódushívási kérelmekkel vagy az eszközikrek frissítésével. Az IoT-eszközöket regisztrálhatod, frissítheted vagy törölheted is az IoT Hubban.

A Registry Managerhez való csatlakozáshoz kapcsolati sztringre van szükséged.

### Feladat – a Registry Manager kapcsolati sztringjének lekérése

1. A kapcsolati sztring lekéréséhez futtasd a következő parancsot:

    ```sh
    az iot hub connection-string show --policy-name service \
                                      --output table \
                                      --hub-name <hub_name>
    ```

    Cseréld ki ezt: `<hub_name>` az IoT Hubhoz használt névre.

    The connection string is requested for the *ServiceConnect* policy using the `--policy-name service` parameter. When you request a connection string, you can specify what permissions that connection string will allow. The ServiceConnect policy allows your code to connect and send messages to IoT devices.

    ✅ Do some research: Read up on the different policies in the [IoT Hub permissions documentation](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-security#iot-hub-permissions?WT.mc_id=academic-17441-jabenn)

1. A VS Code-ban nyisd meg ezt a fájlt: `local.settings.json` . Add hozzá a következő értéket ebben a szakaszban: `Values` :

    ```json
    "REGISTRY_MANAGER_CONNECTION_STRING": "<connection string>"
    ```

    Cseréld ki ezt: `<connection string>` az előző lépésben kapott értékre. Ahhoz, hogy a JSON érvényes legyen, vesszőt kell tenned a fenti sor végére.

### Feladat – közvetlen metódushívási kérelem küldése egy eszköznek

1. A Registry Manager SDK-ja egy Pip-csomagon keresztül érhető el. Add hozzá a következő sort ehhez a fájlhoz: `requirements.txt` , hogy felvedd a csomagtól való függőséget:

    ```sh
    azure-iot-hub
    ```

1. Győződj meg róla, hogy a VS Code termináljában aktiválva van a virtuális környezet, majd a Pip-csomagok telepítéséhez futtasd a következő parancsot:

    ```sh
    pip install -r requirements.txt
    ```

1. Add hozzá a következő importokat ehhez a fájlhoz: `__init__.py` :

    ```python
    import json
    import os
    from azure.iot.hub import IoTHubRegistryManager
    from azure.iot.hub.models import CloudToDeviceMethod
    ```

    Ez importál néhány rendszerkönyvtárat, valamint a Registry Managerrel való kommunikációhoz és a közvetlen metódushívási kérelmek küldéséhez szükséges könyvtárakat.

1. Távolítsd el a kódot ebből a metódusból: `main` , de magát a metódust tartsd meg.

1. A következő metódushoz: `main` add hozzá ezt a kódot:

    ```python
    body = json.loads(event.get_body().decode('utf-8'))
    device_id = event.iothub_metadata['connection-device-id']

    logging.info(f'Received message: {body} from {device_id}')
    ```

    Ez a kód kinyeri az esemény törzsét, amely az IoT-eszköz által küldött JSON-üzenetet tartalmazza.

    It then gets the device ID from the annotations passed with the message. The body of the event contains the message sent as telemetry, the `iothub_metadata` dictionary contains properties set by the IoT Hub such as the device ID of the sender, and the time that the message was sent.

    This information is then logged. You will see this logging in the terminal when you run the Function app locally.

1. Ez alá add hozzá a következő kódot:

    ```python
    soil_moisture = body['soil_moisture']

    if soil_moisture > 450:
        direct_method = CloudToDeviceMethod(method_name='relay_on', payload='{}')
    else:
        direct_method = CloudToDeviceMethod(method_name='relay_off', payload='{}')
    ```

    Ez a kód kinyeri a talajnedvességet az üzenetből. Ezután ellenőrzi a talajnedvességet, és az értéktől függően létrehoz egy segédosztályt a következő közvetlen metódusok egyikéhez tartozó kérelemhez: `relay_on` vagy `relay_off` . A metódushívási kérelemhez nincs szükség adattartalomra, ezért egy üres JSON-dokumentumot küld.

1. Ez alá add hozzá a következő kódot:

    ```python
    logging.info(f'Sending direct method request for {direct_method.method_name} for device {device_id}')

    registry_manager_connection_string = os.environ['REGISTRY_MANAGER_CONNECTION_STRING']
    registry_manager = IoTHubRegistryManager(registry_manager_connection_string)
    ```

    Ez a kód betölti a következőt: `REGISTRY_MANAGER_CONNECTION_STRING` ebből a fájlból: `local.settings.json` . A fájlban lévő értékek környezeti változókként válnak elérhetővé, és a következő függvénnyel olvashatók be: `os.environ` , amely egy szótárat ad vissza az összes környezeti változóval.

    > 💁 When this code is deployed to the cloud, the values in the `local.settings.json` file will be set as *Application Settings*, and these can be read from environment variables.

    The code then creates an instance of the Registry Manager helper class using the connection string.

1. Ez alá add hozzá a következő kódot:

    ```python
    registry_manager.invoke_device_method(device_id, direct_method)

    logging.info('Direct method request sent!')
    ```

    Ez a kód arra utasítja a regisztrációkezelőt, hogy küldje el a közvetlen metódushívást annak az eszköznek, amelyik a telemetriai adatokat küldte.

    > 💁 In the versions of the app you created in earlier lessons using MQTT, the relay control commands were sent to all devices. The code assumed you would only have one device. This version of the code sends the method request to a single device, so would work if you had multiple setups of moisture sensors and relays, sending the right direct method request to the right device.

1. Futtasd a Functions alkalmazást, és ellenőrizd, hogy az IoT-eszközöd küld-e adatokat. Látni fogod a feldolgozott üzeneteket és az elküldött közvetlen metódushívásokat. Mozgasd ki és be a talajba a talajnedvesség-érzékelőt, hogy lásd, hogyan változnak az értékek, és hogyan kapcsol be, illetve ki a relé.

> 💁 Ezt a kódot a [code/functions](../../../../../2-farm/lessons/5-migrate-application-to-the-cloud/code/functions) mappában találod.

## Kiszolgáló nélküli kód telepítése a felhőbe

A kódod most már helyben működik, így a következő lépés a Functions App telepítése a felhőbe.

### Feladat – felhőerőforrások létrehozása

A Functions alkalmazást egy Azure-beli Functions App-erőforrásba kell telepítened, amely az IoT Hubhoz létrehozott erőforráscsoportban található. Emellett létre kell hoznod egy Azure Storage-fiókot is, amely kiváltja a helyben futó emulált tárhelyet.

1. Futtasd a következő parancsot egy tárfiók létrehozásához:

    ```sh
    az storage account create --resource-group soil-moisture-sensor \
                              --sku Standard_LRS \
                              --name <storage_name> 
    ```

    Cseréld le `<storage_name>` a tárfiókod nevére. Ennek globálisan egyedinek kell lennie, mivel a tárfiók elérésére használt URL része lesz. A névben csak kisbetűket és számokat használhatsz, más karaktereket nem, és legfeljebb 24 karakterből állhat. Használj például ilyet: `sms` majd egészítsd ki a végén egy egyedi azonosítóval, például néhány véletlenszerű szóval vagy a neveddel.

    The `--sku Standard_LRS` selects the pricing tier, selecting the lowest cost general-purpose account. There isn't a free tier of storage, and you pay for what you use. The costs are relatively low, with the most expensive storage at less than US$0.05 per month per gigabyte stored.

    ✅ Read up on pricing on the [Azure Storage Account pricing page](https://azure.microsoft.com/pricing/details/storage/?WT.mc_id=academic-17441-jabenn)

1. Futtasd a következő parancsot egy Function App létrehozásához:

    ```sh
    az functionapp create --resource-group soil-moisture-sensor \
                          --runtime python \
                          --functions-version 3 \
                          --os-type Linux \
                          --consumption-plan-location <location> \
                          --storage-account <storage_name> \
                          --name <functions_app_name>
    ```

    Cseréld le `<location>` az előző leckében az erőforráscsoport létrehozásakor használt helyszínre.

    Replace `<storage_name>` with the name of the storage account you created in the previous step.

    Replace `<functions_app_name>` with a unique name for your Functions App. This will need to be globally unique as it forms part of a URL that can be used to access the Functions App. Use something like `soil-moisture-sensor-` and add a unique identifier on the end, like some random words or your name.

    The `--functions-version 3` option sets the version of Azure Functions to use. Version 3 is the latest version.

    The `--os-type Linux` tells the Functions runtime to use Linux as the OS to host these functions. Functions can be hosted on Linux or Windows, depending on the programming language used. Python apps are only supported on Linux.

### Feladat – alkalmazásbeállítások feltöltése

A Functions App fejlesztésekor néhány beállítást a `local.settings.json` fájlban tároltál az IoT Hub kapcsolati karakterláncaihoz. Ezeket be kell írni az Azure-beli Function App alkalmazásbeállításai közé, hogy a kódod használni tudja őket.

> 🎓 A `local.settings.json` fájl kizárólag a helyi fejlesztési beállítások tárolására szolgál, ezért nem szabad forráskód-kezelőbe, például a GitHubra feltölteni. A felhőbe történő telepítéskor az alkalmazásbeállításokat kell használni. Az alkalmazásbeállítások a felhőben tárolt kulcs/értékpárok, amelyeket a kódod vagy a futtatókörnyezet környezeti változókból olvas be az IoT Hubhoz való csatlakozáskor.

1. Futtasd a következő parancsot a `IOT_HUB_CONNECTION_STRING` beállítás megadásához a Functions App alkalmazásbeállításai között:

    ```sh
    az functionapp config appsettings set --resource-group soil-moisture-sensor \
                                          --name <functions_app_name> \
                                          --settings "IOT_HUB_CONNECTION_STRING=<connection string>"
    ```

    Cseréld le `<functions_app_name>` a Functions App létrehozásakor használt névre.

    Replace `<connection string>` with the value of `IOT_HUB_CONNECTION_STRING` from your `local.settings.json` file.

1. Ismételd meg a fenti lépést, de a `REGISTRY_MANAGER_CONNECTION_STRING` értékeként a `local.settings.json` fájlban szereplő megfelelő értéket add meg.

A parancsok futtatásakor a függvényalkalmazás összes alkalmazásbeállításának listája is megjelenik. Ezzel ellenőrizheted, hogy helyesen adtad-e meg az értékeket.

> 💁 Látni fogod, hogy a `AzureWebJobsStorage`. `local.settings.json` fájlban ez egy olyan értékre volt beállítva, amely a helyi tárhelyemulátor használatára szolgál. A Functions App létrehozásakor paraméterként megadtad a tárfiókot, és ez automatikusan beállításra kerül itt.

### Feladat – a Functions App telepítése a felhőbe

Most, hogy a Functions App készen áll, telepítheted a kódodat.

1. A VS Code termináljából futtasd a következő parancsot a Functions App közzétételéhez:

    ```sh
    func azure functionapp publish <functions_app_name>
    ```

    Cseréld le `<functions_app_name>` a Functions App létrehozásakor használt névre.

A kód csomagolva a Functions Appba kerül, ahol települ és elindul. Sok konzolkimenet jelenik majd meg; a végén a telepítés sikerességéről szóló visszajelzés és a telepített függvények listája látható. Ebben az esetben a lista csak az eseményindítót fogja tartalmazni.

```output
Deployment successful.
Remote build succeeded!
Syncing triggers...
Functions in soil-moisture-sensor:
    iot-hub-trigger - [eventHubTrigger]
```

Ellenőrizd, hogy az IoT-eszközöd működik-e. A talajnedvesség változtatásához igazítsd a talaj nedvességtartalmát, vagy mozgasd ki és be az érzékelőt a talajba. Látni fogod, ahogy a talaj nedvességtartalmának változásakor a relé be- és kikapcsol.

---

## 🚀 Kihívás

Az előző leckében úgy kezelted a relé időzítését, hogy leiratkoztál az MQTT-üzenetekről, amíg a relé be volt kapcsolva, és még egy rövid ideig a kikapcsolása után is. Itt nem használhatod ezt a módszert – nem iratkozhatsz le az IoT Hub eseményindítójáról.

Gondold át, milyen más módszerekkel kezelhetnéd ezt a Functions Appban.

## Lecke utáni kvíz

[Lecke utáni kvíz](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/18)

## Áttekintés és önálló tanulás

* Olvass a kiszolgáló nélküli számítástechnikáról a [Wikipédia kiszolgáló nélküli számítástechnikáról szóló oldalán](https://wikipedia.org/wiki/Serverless_computing)
* Olvass arról, hogyan használható a kiszolgáló nélküli számítástechnika az Azure-ban, további példákkal együtt, a következőn: [Go serverless for your IoT needs című Azure-blogbejegyzés](https://azure.microsoft.com/blog/go-serverless-for-your-iot-needs/?WT.mc_id=academic-17441-jabenn)
* Tudj meg többet az Azure Functionsről a következőn: [Azure Functions YouTube-csatorna](https://www.youtube.com/c/AzureFunctions)

## Feladat

[Relé kézi vezérlésének hozzáadása](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->