# A nyelv megértése

![Az óra vázlatos áttekintése](../../../../../translated_images/hu/lesson-22.6148ea28500d9e00.webp)

> Vázlat készítője: [Nitya Narasimhan](https://github.com/nitya). Kattintson a képre a nagyobb változat megtekintéséhez.

## Óra előtti kvíz

[Óra előtti kvíz](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/43)

## Bevezetés

Az előző leckében a beszédet szöveggé alakítottad. Ahhoz, hogy ezt egy intelligens időzítő programozásához használhasd, a kódodnak meg kell értenie, hogy mit mondtak. Feltételezhetnéd, hogy a felhasználó egy rögzített kifejezést mond, például: „Állíts be egy 3 perces időzítőt”, és feldolgozhatnád ezt a kifejezést, hogy megtudd, mennyi időre kell beállítani az időzítőt, de ez nem túl felhasználóbarát. Ha valaki azt mondaná: „Állíts be egy időzítőt 3 percre”, te vagy én megértenénk, mire gondol, a kódod viszont nem: egy rögzített kifejezést várna.

Itt jön képbe a nyelv megértése: MI-modellek segítségével értelmezzük a szöveget, és visszaadjuk a szükséges részleteket. Például a „Állíts be egy 3 perces időzítőt” és a „Állíts be egy időzítőt 3 percre” mondatból is megérthetjük, hogy 3 percre kell beállítani egy időzítőt.

Ebben a leckében megismerkedsz a nyelvmegértési modellekkel, azok létrehozásával és betanításával, valamint azzal, hogyan használhatod őket a kódodból.

Ebben a leckében a következőket vesszük át:

* [Nyelvmegértés](#language-understanding)
* [Nyelvmegértési modell létrehozása](#create-a-language-understanding-model)
* [Szándékok és entitások](#intents-and-entities)
* [A nyelvmegértési modell használata](#use-the-language-understanding-model)

## Nyelvmegértés

Az emberek több százezer éve használják a nyelvet a kommunikációra. Szavakkal, hangokkal vagy cselekvésekkel kommunikálunk, és megértjük az elhangzottakat: a szavak, hangok vagy cselekvések jelentését, de azok szövegkörnyezetét is. Felismerjük az őszinteséget és a szarkazmust, így ugyanazok a szavak a hangszínünktől függően mást jelenthetnek.

✅ Gondolj néhány beszélgetésre, amelyet mostanában folytattál. A beszélgetés mekkora részét lenne nehéz megértenie egy számítógépnek, mert szüksége lenne a szövegkörnyezetre?

A nyelv megértése, más néven természetesnyelv-megértés, a mesterséges intelligencia természetesnyelv-feldolgozásnak nevezett területének része (vagy NLP), és az olvasott szöveg értelmezésével, a szavak vagy mondatok részleteinek megértésével foglalkozik. Ha használsz hangasszisztenst, például Alexát vagy Sirit, már igénybe vettél nyelvmegértési szolgáltatásokat. Ezek a háttérben működő MI-szolgáltatások alakítják át a „Alexa, játszd le Taylor Swift legújabb albumát” kérést azzá, hogy a lányom a nappaliban táncol a kedvenc dalaira.

> 💁 A számítógépeknek minden fejlődésük ellenére még hosszú utat kell megtenniük ahhoz, hogy valóban megértsék a szöveget. Amikor számítógépek esetében nyelvmegértésről beszélünk, nem az emberi kommunikációhoz hasonló fejlettségi szintre gondolunk, hanem arra, hogy néhány szóból kinyerjük a lényeges részleteket.

Emberként anélkül értjük a nyelvet, hogy különösebben gondolkodnunk kellene rajta. Ha arra kérnék valakit, hogy „játszd le Taylor Swift legújabb albumát”, ösztönösen tudná, mire gondolok. Egy számítógép számára ez nehezebb. Fel kellene dolgoznia a beszédből szöveggé alakított szavakat, majd ki kellene derítenie a következő információkat:

* Zenét kell lejátszani
* A zenét Taylor Swift adja elő
* A konkrét zenei anyag egy teljes album, több, egymást követő számmal
* Taylor Swiftnek sok albuma van, ezért időrendi sorrendbe kell rendezni őket, és a legutóbb megjelent albumra van szükség

✅ Gondolj néhány másik mondatra, amelyet kérések megfogalmazásakor mondtál, például amikor kávét rendeltél, vagy megkértél egy családtagot, hogy adjon oda valamit. Próbáld lebontani őket azokra az információkra, amelyeket a számítógépnek ki kellene nyernie a mondat megértéséhez.

A nyelvmegértési modellek olyan MI-modellek, amelyeket arra tanítanak be, hogy bizonyos részleteket nyerjenek ki a nyelvből, majd transzfertanulással konkrét feladatokra tanítják őket. Ez ugyanaz az elv, mint amikor egy kis képkészlettel betanítottál egy Custom Vision-modellt. Fogsz egy modellt, majd betanítod azzal a szöveggel, amelyet meg szeretnél értetni vele.

## Nyelvmegértési modell létrehozása

![A LUIS emblémája](../../../../../translated_images/hu/luis-logo.5cb4f3e88c020ee6.webp)

A nyelvmegértési modelleket a LUIS használatával hozhatod létre. A LUIS a Microsoft Cognitive Services szolgáltatáscsomagjába tartozó nyelvmegértési szolgáltatás.

### Feladat – szerzői erőforrás létrehozása

A LUIS használatához létre kell hoznod egy szerzői erőforrást.

1. A következő paranccsal hozz létre egy szerzői erőforrást a `smart-timer` erőforráscsoportodban:

    ```python
    az cognitiveservices account create --name smart-timer-luis-authoring \
                                        --resource-group smart-timer \
                                        --kind LUIS.Authoring \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    Cseréld le `<location>` arra a helyre, amelyet az erőforráscsoport létrehozásakor használtál.

    > ⚠️ LUIS isn't available in all regions, so if you get the following error:
    >
    > ```output
    > InvalidApiSetId: The account type 'LUIS.Authoring' is either invalid or unavailable in given region.
    > ```
    >
    > válassz egy másik régiót.

    This will create a free-tier LUIS authoring resource.

### Feladat – nyelvmegértési alkalmazás létrehozása

1. Nyisd meg a LUIS portált itt: [luis.ai](https://luis.ai?WT.mc_id=academic-17441-jabenn) a böngésződben, majd jelentkezz be ugyanazzal a fiókkal, amelyet az Azure-hoz használtál.

1. A párbeszédpanelen megjelenő utasításokat követve válaszd ki az Azure-előfizetésedet, majd válaszd ki az imént létrehozott `smart-timer-luis-authoring` erőforrást.

1. A *Beszélgetési alkalmazások* listában válaszd az **Új alkalmazás** gombot egy új alkalmazás létrehozásához. Nevezd el az új alkalmazást `smart-timer`, és állítsd be a *Nyelv* értékét a saját nyelvedre.

    > 💁 Itt található egy előrejelzési erőforráshoz tartozó mező is. Létrehozhatsz egy második erőforrást kizárólag az előrejelzésekhez, de az ingyenes szerzői erőforrás havonta 1000 előrejelzést engedélyez, ami fejlesztéshez elegendő, így ezt a mezőt üresen hagyhatod.

1. Olvasd el az alkalmazás létrehozása után megjelenő útmutatót, hogy megértsd, milyen lépéseket kell tenned a nyelvmegértési modell betanításához. Ha végeztél, zárd be az útmutatót.

## Szándékok és entitások

A nyelv megértése *szándékokon* és *entitásokon*. alapul. A szándék azt jelöli, hogy mit fejeznek ki a szavak, például zenelejátszást, időzítő beállítását vagy ételrendelést. Az entitások arra utalnak, amire a szándék vonatkozik, például az albumra, az időzítő hosszára vagy az étel típusára. A modell által értelmezett minden mondathoz legalább egy szándéknak, és opcionálisan egy vagy több entitásnak kell tartoznia.

Néhány példa:

| Mondat                                            | Szándék           | Entitások                                   |
| --------------------------------------------------- | ---------------- | ------------------------------------------ |
| „Játszd le Taylor Swift legújabb albumát”             | *zenelejátszás*     | *Taylor Swift legújabb albuma*         |
| „Állíts be egy 3 perces időzítőt”                              | *időzítő beállítása*    | *3 perc*                                |
| „Töröld az időzítőmet”                                   | *időzítő törlése* | Nincs                                       |
| „Rendelj 3 nagy ananászos pizzát és egy cézársalátát” | *ételrendelés*     | *3 nagy ananászos pizza*, *cézársaláta* |

✅ Azoknál a mondatoknál, amelyekre korábban gondoltál, mi lenne a szándék, és milyen entitások szerepelnének bennük?

A LUIS betanításához először beállítod az entitásokat. Ezek lehetnek rögzített kifejezések listái, vagy a szövegből tanulhatók. Például megadhatsz egy rögzített listát az étlapodon szereplő ételekről, az egyes szavak változataival (vagy szinonimáival) együtt, például a *padlizsán* és a *tojásgyümölcs* a *padlizsán*. változataiként. A LUIS előre elkészített entitásokat is kínál, például számokat és helyeket.

Időzítő beállításához használhatsz egy entitást az előre elkészített számentitásokkal az időtartamhoz, egy másikat pedig az egységekhez, például percekhez és másodpercekhez. Minden egységhez több változatot is megadhatsz az egyes és többes számú alak lefedésére – például perc és percek.

Az entitások meghatározása után létrehozod a szándékokat. A modellt az általad megadott példamondatok alapján tanítja be a rendszer (ezeket megnyilatkozásoknak nevezzük). Például egy *időzítő beállítása* szándékhoz a következő mondatokat adhatod meg:

* `set a 1 second timer`
* `set a timer for 1 minute and 12 seconds`
* `set a timer for 3 minutes`
* `set a 9 minute 30 second timer`

Ezután megadod a LUIS-nak, hogy a mondatok mely részei felelnek meg az entitásoknak:

![Az „Állíts be egy időzítőt 1 percre és 12 másodpercre” mondat entitásokra bontva](../../../../../translated_images/hu/sentence-as-intent-entities.301401696f992259.webp)

A mondat `set a timer for 1 minute and 12 seconds` szándéka a `set timer`. Két entitás is tartozik hozzá, egyenként két értékkel:

|            | időtartam | egység   |
| ---------- | ---: | ------ |
| 1 perc   | 1    | perc |
| 12 másodperc | 12   | másodperc |

Egy jó modell betanításához sokféle példamondatra van szükség, hogy lefedjék ugyanazon kérés megfogalmazásának különböző módjait.

> 💁 Mint minden MI-modell esetében, minél több és minél pontosabb adatot használsz a betanításhoz, annál jobb lesz a modell.

✅ Gondolj arra, hányféleképpen kérhetnéd ugyanazt, és várhatnád el, hogy egy ember megértse.

### Feladat – entitások hozzáadása a nyelvmegértési modellekhez

Az időzítőhöz 2 entitást kell hozzáadnod: az egyik az időegység (perc vagy másodperc), a másik pedig a percek vagy másodpercek száma.

A LUIS portál használatára vonatkozó útmutatót a következő dokumentációban találod: [Gyorsútmutató: alkalmazás létrehozása a LUIS portálon – Microsoft Docs-dokumentáció](https://docs.microsoft.com/azure/cognitive-services/luis/luis-get-started-create-app?WT.mc_id=academic-17441-jabenn).

1. A LUIS portálon válaszd az *Entitások* lapot, majd add hozzá az előre beépített *szám* entitást az **Előre beépített entitás hozzáadása** gombra kattintva, majd válaszd ki a *szám* elemet a listából.

1. Hozz létre egy új entitást az időegységhez a **Létrehozás** gombbal. Nevezd el az entitást `time unit` és állítsd be a típusát erre: *Lista*. Adj hozzá értékeket a `minute` és `second` elemekhez a *Normalizált értékek* listához, az egyes és többes számú alakokat pedig add hozzá a *szinonimák* listához. Minden szinonima hozzáadása után nyomd meg a `return` billentyűt, hogy hozzáadd a listához.

    | Normalizált érték | Szinonimák        |
    | ---------------- | --------------- |
    | perc           | perc, percek |
    | másodperc           | másodperc, másodpercek |

### Feladat – szándékok hozzáadása a nyelvmegértési modellekhez

1. A *Szándékok* lapon válaszd a **Létrehozás** gombot egy új szándék létrehozásához. Nevezd el ezt a szándékot `set timer`.

1. A példák között adj meg különböző módokat az időzítő beállítására percek, másodpercek, illetve percek és másodpercek együttes használatával. Például:

    * `set a 1 second timer`
    * `set a 4 minute timer`
    * `set a four minute six second timer`
    * `set a 9 minute 30 second timer`
    * `set a timer for 1 minute and 12 seconds`
    * `set a timer for 3 minutes`
    * `set a timer for 3 minutes and 1 second`
    * `set a timer for three minutes and one second`
    * `set a timer for 1 minute and 1 second`
    * `set a timer for 30 seconds`
    * `set a timer for 1 second`

    Váltogasd a számok betűvel és számjeggyel való megadását, hogy a modell mindkét formát megtanulja kezelni.

1. Az egyes példák megadásakor a LUIS elkezdi felismerni az entitásokat, és aláhúzza, majd megcímkézi az általa találtakat.

    ![A LUIS által aláhúzott számokat és időegységeket tartalmazó példák](../../../../../translated_images/hu/luis-intent-examples.25716580b2d2723c.webp)

### Feladat – a modell betanítása és tesztelése

1. Az entitások és szándékok beállítása után a modellt a felső menüben található **Betanítás** gombbal taníthatod be. Kattints erre a gombra; a modell betanítása néhány másodpercet vesz igénybe. A betanítás ideje alatt a gomb szürke lesz, majd a folyamat befejezése után ismét engedélyezetté válik.

1. Válaszd a felső menü **Tesztelés** gombját a nyelvmegértési modell teszteléséhez. Írj be például egy ilyen szöveget: `set a timer for 5 minutes and 4 seconds` majd nyomd meg az Enter billentyűt. A mondat az alatta lévő szövegmezőben jelenik meg, a mező alatt pedig látható lesz a *legmagasabb pontszámú szándék*, vagyis a legnagyobb valószínűséggel felismert szándék. Ennek a következőnek kell lennie: `set timer`. A szándék neve után annak valószínűsége látható, hogy a rendszer helyesen ismerte fel a szándékot.

1. Válaszd az **Ellenőrzés** lehetőséget az eredmények részletes megtekintéséhez. Megjelenik a legmagasabb pontszámú szándék százalékos valószínűsége, valamint a felismert entitások listája.

1. Ha befejezted a tesztelést, zárd be a *Tesztelés* ablakot.

### Feladat – a modell közzététele

Ahhoz, hogy a modellt kódból használhasd, közzé kell tenned. A LUIS-ban tesztelési célú előkészítő környezetben vagy teljes kiadásra szánt éles környezetben teheted közzé. Ebben a leckében az előkészítő környezet is megfelelő.

1. A LUIS portálon válaszd a felső menü **Közzététel** gombját.

1. Ellenőrizd, hogy a *Előkészítő környezet* van-e kijelölve, majd válaszd a **Kész**. lehetőséget. Az alkalmazás közzétételekor értesítést kapsz.

1. Ezt a curl használatával tesztelheted. A curl-parancs összeállításához három értékre van szükséged: a végpontra, az alkalmazásazonosítóra (App ID) és egy API-kulcsra. Ezeket a felső menüből megnyitható **KEZELÉS** lapon érheted el.

    1. A *Beállítások* szakaszban másold ki az App ID-t.

    1. Az *Azure-erőforrások* szakaszban válaszd ki a *Szerzői erőforrás*, elemet, majd másold ki az *Elsődleges kulcsot* és a *Végpont URL-címét.*

1. Futtasd a következő curl-parancsot a parancssorban vagy a terminálban:

    ```sh
    curl "<endpoint url>/luis/prediction/v3.0/apps/<app id>/slots/staging/predict" \
          --request GET \
          --get \
          --data "subscription-key=<primary key>" \
          --data "verbose=false" \
          --data "show-all-intents=true" \
          --data-urlencode "query=<sentence>"
    ```

    Cseréld le `<endpoint url>` az *Azure-erőforrások* szakaszban található végpont URL-címére.

    Replace `<app id>` with the App ID from the *Settings* section.

    Replace `<primary key>` with the Primary Key from the *Azure Resources* section.

    Replace `<sentence>` with the sentence you want to test with.

1. A hívás eredménye egy JSON-dokumentum lesz, amely részletezi a lekérdezést, a legfelső szándékot és a típus szerint csoportosított entitások listáját.

    ```JSON
    {
        "query": "set a timer for 45 minutes and 12 seconds",
        "prediction": {
            "topIntent": "set timer",
            "intents": {
                "set timer": {
                    "score": 0.97031575
                },
                "None": {
                    "score": 0.02205793
                }
            },
            "entities": {
                "number": [
                    45,
                    12
                ],
                "time-unit": [
                    [
                        "minute"
                    ],
                    [
                        "second"
                    ]
                ]
            }
        }
    }
    ```

    A fenti JSON a következővel végzett lekérdezésből származik: `set a timer for 45 minutes and 12 seconds`:

    * The `set timer` was the top intent with a probability of 97%.
    * Two *number* entities were detected, `45` and `12`.
    * Two *time-unit* entities were detected, `minute` and `second`.

## Használd a nyelvfelismerési modellt

A közzététel után a LUIS-modell kódból is meghívható. A korábbi leckékben egy IoT Hubot használtál a felhőszolgáltatásokkal folytatott kommunikáció kezelésére: telemetria küldésére és parancsok figyelésére. Ez nagyon aszinkron módon működik: a telemetria elküldése után a kódod nem vár válaszra, és ha a felhőszolgáltatás nem működik, arról nem is értesülsz.

Egy intelligens időzítőnél azonnali választ szeretnénk, hogy jelezhessük a felhasználónak, ha az időzítő be van állítva, vagy értesíthessük, ha a felhőszolgáltatások nem érhetők el. Ehhez az IoT-eszközünk közvetlenül egy webes végpontot hív meg, nem pedig egy IoT Hubra támaszkodik.

Ahelyett, hogy közvetlenül az IoT-eszközről hívnád meg a LUIS-t, használhatsz kiszolgáló nélküli kódot egy másik típusú eseményindítóval: egy HTTP-eseményindítóval. Ez lehetővé teszi, hogy a függvényalkalmazás REST-kéréseket fogadjon, és válaszoljon rájuk. Ez a függvény egy REST-végpont lesz, amelyet az eszközöd meghívhat.

> 💁 Bár a LUIS közvetlenül is meghívható az IoT-eszközről, jobb megoldás a kiszolgáló nélküli kód használata. Így ha módosítani szeretnéd a meghívott LUIS-alkalmazást – például egy jobb modell betanítása vagy egy másik nyelvű modell betanítása miatt –, csak a felhőben futó kódot kell frissítened, nem kell újratelepítened a kódot akár több ezer vagy több millió IoT-eszközön.

### Feladat – kiszolgáló nélküli függvényalkalmazás létrehozása

1. Hozz létre egy Azure Functions-alkalmazást a következő néven: `smart-timer-trigger`, majd nyisd meg a VS Code-ban

1. Adj hozzá egy HTTP-eseményindítót ehhez az alkalmazáshoz, a következő néven: `speech-trigger` a VS Code termináljában futtatott következő paranccsal:

    ```sh
    func new --name text-to-timer --template "HTTP trigger"
    ```

    Ezzel létrejön egy HTTP-eseményindító a következő néven: `text-to-timer`.

1. Teszteld a HTTP-eseményindítót a függvényalkalmazás futtatásával. Futás közben a kimenetben megjelenik a végpont:

    ```output
    Functions:
    
            text-to-timer: [GET,POST] http://localhost:7071/api/text-to-timer
    ```

    Teszteld ezt a [http://localhost:7071/api/text-to-timer](http://localhost:7071/api/text-to-timer) URL-t a böngésződben.

    ```output
    This HTTP triggered function executed successfully. Pass a name in the query string or in the request body for a personalized response.
    ```

### Feladat – a nyelvfelismerési modell használata

1. A LUIS SDK-ja Pip-csomagként érhető el. Add hozzá a következő sort a `requirements.txt` fájlhoz, hogy felvedd a csomag függőségét:

    ```sh
    azure-cognitiveservices-language-luis
    ```

1. Ellenőrizd, hogy a VS Code termináljában aktív-e a virtuális környezet, majd futtasd a következő parancsot a Pip-csomagok telepítéséhez:

    ```sh
    pip install -r requirements.txt
    ```

    > 💁 Ha hibákat tapasztalsz, előfordulhat, hogy a következő paranccsal frissítened kell a pipet:
    >
    > ```sh
    > pip install --upgrade pip
    > ```

1. Adj új bejegyzéseket a következőhöz: `local.settings.json` fájlban a LUIS API-kulcsához, végpont-URL-jéhez és alkalmazásazonosítójához; ezeket a LUIS-portál **MANAGE** lapján találod:

    ```JSON
    "LUIS_KEY": "<primary key>",
    "LUIS_ENDPOINT_URL": "<endpoint url>",
    "LUIS_APP_ID": "<app id>"
    ```

    Cseréld le a(z) `<endpoint url>` értékét a(z) *Azure Resources* szakaszából származó **MANAGE** lap Endpoint URL-értékére. Ennek az értéknek kell lennie: `https://<location>.api.cognitive.microsoft.com/`.

    Replace `<app id>` with the App ID from the *Settings* section of the **MANAGE** tab.

    Replace `<primary key>` with the Primary Key from the *Azure Resources* section of the **MANAGE** tab.

1. Add hozzá a következő importálásokat a `__init__.py` fájlhoz:

    ```python
    import json
    import os
    from azure.cognitiveservices.language.luis.runtime import LUISRuntimeClient
    from msrest.authentication import CognitiveServicesCredentials
    ```

    Ezzel néhány rendszerkönyvtárat, valamint a LUIS-szal való kommunikációhoz szükséges könyvtárakat importálod.

1. Töröld a következő `main` metódus tartalmát, majd add hozzá a következő kódot:

    ```python
    luis_key = os.environ['LUIS_KEY']
    endpoint_url = os.environ['LUIS_ENDPOINT_URL']
    app_id = os.environ['LUIS_APP_ID']
    
    credentials = CognitiveServicesCredentials(luis_key)
    client = LUISRuntimeClient(endpoint=endpoint_url, credentials=credentials)
    ```

    Ez betölti a LUIS-alkalmazásodhoz a `local.settings.json` fájlban megadott értékeket, létrehoz egy hitelesítő objektumot az API-kulcsoddal, majd létrehoz egy LUIS-ügyfélobjektumot a LUIS-alkalmazásoddal való kommunikációhoz.

1. A HTTP-eseményindító JSON-ként kapja meg az értelmezendő szöveget, egy `text`nevű tulajdonságban. A következő kód kiolvassa az értéket a HTTP-kérés törzséből, majd naplózza a konzolra. Add hozzá ezt a kódot a `main` függvényhez:

    ```python
    req_body = req.get_json()
    text = req_body['text']
    logging.info(f'Request - {text}')
    ```

1. A LUIS-tól előrejelzést úgy kérhetsz, hogy előrejelzési kérést küldesz neki – ez egy JSON-dokumentum, amely tartalmazza az előrejelezendő szöveget. Ezt a következő kóddal hozd létre:

    ```python
    prediction_request = { 'query' : text }
    ```

1. Ezután a kérést elküldheted a LUIS-nak azzal az előkészítési környezettel, amelybe az alkalmazást közzétetted:

    ```python
    prediction_response = client.prediction.get_slot_prediction(app_id, 'Staging', prediction_request)
    ```

1. Az előrejelzési válasz a legfelső szándékot – vagyis a legmagasabb előrejelzési pontszámú szándékot – és az entitásokat tartalmazza. Ha a legfelső szándék a következő: `set timer`, akkor az entitásokból kiolvasható az időzítőhöz szükséges idő:

    ```python
    if prediction_response.prediction.top_intent == 'set timer':
        numbers = prediction_response.prediction.entities['number']
        time_units = prediction_response.prediction.entities['time unit']
        total_seconds = 0
    ```

    A(z) `number` entitások számok tömbje lesz. Például, ha azt mondtad: *"Állíts be egy négy perc 17 másodperces időzítőt."*, akkor a(z) `number` tömb 2 egész számot tartalmaz: 4-et és 17-et.

    The `time unit` entities will be an array of arrays of strings, with each time unit as an array of strings inside the array. For example, if you said *"Set a four minute 17 second timer."*, then the `time unit` array will contain 2 arrays with single values each - `['minute']` and `['second']`.

    The JSON version of these entities for *"Set a four minute 17 second timer."* is:

    ```json
    {
        "number": [4, 17],
        "time unit": [
            ["minute"],
            ["second"]
        ]
    }
    ```

    Ez a kód az időzítő teljes idejét másodpercben tároló számlálót is meghatároz. Ezt az entitásokból származó értékek töltik majd fel.

1. Az entitások nincsenek összekapcsolva, de tehetünk néhány feltételezést velük kapcsolatban. A kimondás sorrendjében szerepelnek, ezért a tömbben elfoglalt helyük alapján meghatározható, hogy melyik szám melyik időegységhez tartozik. Például:

    * *"Állíts be egy 30 másodperces időzítőt"* – ebben egy szám szerepel, `30`, és egy időegység, `second` így az egyetlen szám az egyetlen időegységhez tartozik.
    * *"Állíts be egy 2 perc 30 másodperces időzítőt"* – ebben két szám szerepel, `2` és `30`, valamint két időegység, `minute` és `second` így az első szám az első időegységhez tartozik ((2 perc)), a második szám pedig a második időegységhez ((30 másodperc).).

    A következő kód lekéri a számokat tartalmazó entitások elemeinek számát, majd ezt felhasználva kinyeri az egyes tömbök első elemét, aztán a másodikat, és így tovább. Add hozzá ezt a `if` blokkba.

    ```python
    for i in range(0, len(numbers)):
        number = numbers[i]
        time_unit = time_units[i][0]
    ```

    A következő példában: *"Állíts be egy négy perc 17 másodperces időzítőt."*, ez kétszer fut le, és a következő értékeket adja:

    | loop count | `number` | `time_unit` |
    | ---------: | -------: | ----------- |
    | 0          | 4        | minute      |
    | 1          | 17       | second      |

1. A cikluson belül a szám és az időegység segítségével kiszámíthatod az időzítő teljes időtartamát: minden perc után adj hozzá 60 másodpercet, a másodpercekhez pedig add hozzá a megadott számot.

    ```python
    if time_unit == 'minute':
        total_seconds += number * 60
    else:
        total_seconds += number
    ```

1. Az entitásokon végigfutó ciklus után naplózd az időzítő teljes időtartamát:

    ```python
    logging.info(f'Timer required for {total_seconds} seconds')
    ```

1. A másodpercek számát HTTP-válaszként kell visszaadni a függvényből. A `if` blokk végére add hozzá a következőket:

    ```python
    payload = {
        'seconds': total_seconds
    }
    return func.HttpResponse(json.dumps(payload), status_code=200)
    ```

    Ez a kód létrehoz egy, az időzítő teljes másodpercszámát tartalmazó hasznosadatot, JSON-karakterlánccá alakítja, majd 200-as állapotkóddal HTTP-eredményként adja vissza, ami azt jelenti, hogy a hívás sikeres volt.

1. Végül, a `if` blokkon kívül kezeld azt az esetet, ha a rendszer nem ismerte fel a szándékot: ilyenkor adj vissza egy hibakódot:

    ```python
    return func.HttpResponse(status_code=404)
    ```

    A 404-es állapotkód jelentése: *nem található*.

1. Futtasd a függvényalkalmazást, és próbáld ki curl segítségével.

    ```sh
    curl --request POST 'http://localhost:7071/api/text-to-timer' \
         --header 'Content-Type: application/json' \
         --include \
         --data '{"text":"<text>"}'
    ```

    Cseréld le a(z) `<text>` értékét a kérésed szövegére, például erre: `set a 2 minutes 27 second timer`.

    You will see the following output from the functions app:

    ```output
    Functions:

            text-to-timer: [GET,POST] http://localhost:7071/api/text-to-timer
    
    For detailed output, run func with --verbose flag.
    [2021-06-26T19:45:14.502Z] Worker process started and initialized.
    [2021-06-26T19:45:19.338Z] Host lock lease acquired by instance ID '000000000000000000000000951CAE4E'.
    [2021-06-26T19:45:52.059Z] Executing 'Functions.text-to-timer' (Reason='This function was programmatically called via the host APIs.', Id=f68bfb90-30e4-47a5-99da-126b66218e81)
    [2021-06-26T19:45:53.577Z] Timer required for 147 seconds
    [2021-06-26T19:45:53.746Z] Executed 'Functions.text-to-timer' (Succeeded, Id=f68bfb90-30e4-47a5-99da-126b66218e81, Duration=1750ms)
    ```

    A curl hívása a következőt adja vissza:

    ```output
    HTTP/1.1 200 OK
    Date: Tue, 29 Jun 2021 01:14:11 GMT
    Content-Type: text/plain; charset=utf-8
    Server: Kestrel
    Transfer-Encoding: chunked
    
    {"seconds": 147}
    ```

    Az időzítő másodpercben megadott időtartama a(z) `"seconds"` értékben található.

> Ezt a kódot a(z) [code/functions](../../../../../6-consumer/lessons/2-language-understanding/code/functions) mappában találod.

### Feladat – a függvény elérhetővé tétele az IoT-eszköz számára

1. Ahhoz, hogy az IoT-eszközöd meghívhassa a REST-végpontot, ismernie kell annak URL-jét. Amikor korábban megnyitottad, a következőt használtad: `localhost`, amely egy rövidítés a helyi gépeden lévő REST-végpontok eléréséhez. Ahhoz, hogy az IoT-eszközöd hozzáférjen, vagy közzé kell tenned az alkalmazást a felhőben, vagy meg kell szerezned az IP-címedet a helyi eléréshez.

    > ⚠️ Ha Wio Terminalt használsz, egyszerűbb helyben futtatni a függvényalkalmazást, mivel olyan könyvtárfüggőségei vannak, amelyek miatt nem tudod ugyanúgy közzétenni, ahogyan korábban tetted. Futtasd helyben a függvényalkalmazást, és a számítógéped IP-címén keresztül érd el. Ha mégis a felhőben szeretnéd közzétenni, egy későbbi leckében útmutatást kapsz ehhez.

    * Tedd közzé a Functions-alkalmazást – kövesd a korábbi leckék útmutatását, és tedd közzé a függvényalkalmazást a felhőben. A közzététel után az URL a következő lesz: `https://<APP_NAME>.azurewebsites.net/api/text-to-timer`, ahol `<APP_NAME>` a függvényalkalmazásod neve lesz. Ne felejtsd el közzétenni a helyi beállításokat is.

      A HTTP-eseményindítók alapértelmezés szerint függvényalkalmazás-kulccsal vannak védve. A kulcs lekéréséhez futtasd a következő parancsot:

      ```sh
      az functionapp keys list --resource-group smart-timer \
                               --name <APP_NAME>                               
      ```

      Másold ki a(z) `default` bejegyzés értékét a(z) `functionKeys` szakaszból.

      ```output
      {
        "functionKeys": {
          "default": "sQO1LQaeK9N1qYD6SXeb/TctCmwQEkToLJU6Dw8TthNeUH8VA45hlA=="
        },
        "masterKey": "RSKOAIlyvvQEQt9dfpabJT018scaLpQu9p1poHIMCxx5LYrIQZyQ/g==",
        "systemKeys": {}
      }
      ```

      Ezt a kulcsot lekérdezési paraméterként kell hozzáadni az URL-hez, így a végleges URL a következő lesz: `https://<APP_NAME>.azurewebsites.net/api/text-to-timer?code=<FUNCTION_KEY>`, ahol `<APP_NAME>` a függvényalkalmazásod neve lesz, a(z)  `<FUNCTION_KEY>` pedig az alapértelmezett függvénykulcsod.

      > 💁 You can change the type of authorization of the HTTP trigger using `authlevel` setting in the `function.json` file. You can read more about this in the [configuration section of the Azure Functions HTTP trigger documentation on Microsoft docs](https://docs.microsoft.com/azure/azure-functions/functions-bindings-http-webhook-trigger?WT.mc_id=academic-17441-jabenn&tabs=python#configuration).

    * Run the functions app locally, and access using the IP address - you can get the IP address of your computer on your local network, and use that to build the URL.

      Find your IP address:

      * On Windows 10, follow the [find your IP address guide](https://support.microsoft.com/windows/find-your-ip-address-f21a9bbc-c582-55cd-35e0-73431160a1b9?WT.mc_id=academic-17441-jabenn)
      * On macOS, follow the [how to find you IP address on a Mac guide](https://www.hellotech.com/guide/for/how-to-find-ip-address-on-mac)
      * On linux, follow the section on finding your private IP address in the [how to find your IP address in Linux guide](https://opensource.com/article/18/5/how-find-ip-address-linux)

      Once you have your IP address, you will able to access the function at `http://<IP_ADDRESS>:7071/api/text-to-timer`, where `<IP_ADDRESS>` will be your IP address, for example `http://192.168.1.10:7071/api/text-to-timer`.

      > 💁 Not that this uses port 7071, so after the IP address you will need to have `:7071`.

      > 💁 This will only work if your IoT device is on the same network as your computer.

1. Teszteld a végpontot a curl használatával.

---

## 🚀 Kihívás

Ugyanazt a dolgot sokféleképpen lehet kérni, például egy időzítő beállításával. Gondolj ki különböző módszereket erre, és használd őket példaként a LUIS-alkalmazásodban. Próbáld ki ezeket, hogy lásd, mennyire tud megbirkózni a modelled az időzítő beállítására vonatkozó különféle kérésekkel.

## Előadás utáni kvíz

[Előadás utáni kvíz](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/44)

## Ismétlés és önálló tanulás

* A LUIS-ról és annak képességeiről bővebben olvashatsz a [Nyelvi megértés (LUIS) dokumentációs oldalán a Microsoft Docsban](https://docs.microsoft.com/azure/cognitive-services/luis/?WT.mc_id=academic-17441-jabenn)
* A nyelvi megértésről bővebben olvashatsz a [természetes nyelvi megértésről szóló Wikipédia-oldalon](https://wikipedia.org/wiki/Natural-language_understanding)
* A HTTP-triggerekről bővebben olvashatsz az [Azure Functions HTTP-trigger dokumentációjában a Microsoft Docsban](https://docs.microsoft.com/azure/azure-functions/functions-bindings-http-webhook-trigger?WT.mc_id=academic-17441-jabenn&tabs=python)

## Feladat

[Állítsd le az időzítőt](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->