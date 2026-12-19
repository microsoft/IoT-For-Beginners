# Helyadatok tárolása

![Az óra vázlatos áttekintése](../../../../../translated_images/hu/lesson-12.ca7f53039712a3ec.webp)

> A vázlat készítője: [Nitya Narasimhan](https://github.com/nitya). Kattints a képre a nagyobb változat megtekintéséhez.

## Óra előtti kvíz

[Óra előtti kvíz](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/23)

## Bevezetés

Az előző leckében megtanultad, hogyan rögzíthetsz helyadatokat GPS-érzékelővel. Ahhoz, hogy ezeket az adatokat egy élelmiszert szállító teherautó helyzetének és útjának megjelenítésére használd, el kell küldened őket egy felhőbeli IoT-szolgáltatásnak, majd valahol tárolnod kell őket.

Ebben a leckében megismered az IoT-adatok tárolásának különböző módjait, és azt is megtanulod, hogyan tárolhatsz adatokat az IoT-szolgáltatásodból kiszolgáló nélküli kód segítségével.

Ebben a leckében a következőkről lesz szó:

* [Strukturált és strukturálatlan adatok](#structured-and-unstructured-data)
* [GPS-adatok küldése egy IoT Hubnak](#send-gps-data-to-an-iot-hub)
* [Forró, meleg és hideg adatfeldolgozási útvonalak](#hot-warm-and-cold-paths)
* [GPS-események kezelése kiszolgáló nélküli kóddal](#handle-gps-events-using-serverless-code)
* [Azure Storage-fiókok](#azure-storage-accounts)
* [A kiszolgáló nélküli kód csatlakoztatása a tárhelyhez](#connect-your-serverless-code-to-storage)

## Strukturált és strukturálatlan adatok

A számítógépes rendszerek adatokkal dolgoznak, ezek pedig sokféle formában és méretben fordulhatnak elő. Az egyszerű számoktól kezdve a nagy mennyiségű szövegen, videókon és képeken át egészen az IoT-adatokig sokféle adattal találkozhatunk. Az adatokat általában két kategóriába sorolhatjuk: *strukturált* adatok és *strukturálatlan* adatok.

* **Strukturált adat** az olyan adat, amelynek jól meghatározott, merev szerkezete van, amely nem változik, és általában táblázatos, egymással kapcsolatban álló adatok formájában jelenik meg. Ilyen például egy személy neve, születési dátuma és címe.

* **Strukturálatlan adat** az olyan adat, amelynek nincs jól meghatározott, merev szerkezete, ideértve a gyakran változó szerkezetű adatokat is. Ilyenek például a dokumentumok, például az írott anyagok vagy a táblázatok.

✅ Nézz utána: Eszedbe jutnak további példák strukturált és strukturálatlan adatokra?

> 💁 Léteznek félig strukturált adatok is: ezek strukturáltak, de nem illeszkednek rögzített adattáblákba

Az IoT-adatokat általában strukturálatlan adatnak tekintjük.

Képzeld el, hogy egy nagy kereskedelmi gazdaság járműflottájához IoT-eszközöket adsz hozzá. Előfordulhat, hogy különböző járműtípusokhoz különböző eszközöket szeretnél használni. Például:

* A mezőgazdasági járművek, például a traktorok esetében GPS-adatokra van szükség annak ellenőrzésére, hogy a megfelelő földeken dolgoznak-e
* Az élelmiszert raktárakba szállító teherautóknál a GPS-adatok mellett sebesség- és gyorsulási adatokra is szükség van annak ellenőrzésére, hogy a sofőr biztonságosan vezet-e, valamint a vezető azonosítójára és a munkaidő kezdetére és/végére vonatkozó adatokra a helyi munkaidő-szabályok betartásának ellenőrzéséhez
* A hűtőkamionoknál hőmérsékleti adatokra is szükség van annak biztosításához, hogy az élelmiszer ne melegedjen vagy hűljön túl, és ne romoljon meg szállítás közben

Ezek az adatok folyamatosan változhatnak. Ha például az IoT-eszköz egy teherautó fülkéjében van, az általa küldött adatok a pótkocsi cseréjével is változhatnak. Például csak akkor küldhet hőmérsékleti adatokat, ha hűtött pótkocsit használnak.

✅ Milyen más IoT-adatokat lehetne még rögzíteni? Gondolj arra, milyen rakományt szállíthatnak a teherautók, valamint a karbantartási adatokra is.

Ezek az adatok járművenként eltérnek, de mind ugyanahhoz az IoT-szolgáltatáshoz kerülnek feldolgozásra. Az IoT-szolgáltatásnak képesnek kell lennie a strukturálatlan adatok feldolgozására és olyan tárolására, amely lehetővé teszi a keresést vagy az elemzést, miközben a különböző adatszerkezeteket is kezeli.

### SQL- és NoSQL-tárhely

Az adatbázisok olyan szolgáltatások, amelyek lehetővé teszik az adatok tárolását és lekérdezését. Az adatbázisoknak két típusa van: SQL és NoSQL.

#### SQL-adatbázisok

Az első adatbázisok a relációs adatbázis-kezelő rendszerek (RDBMS), vagyis relációs adatbázisok voltak. A strukturált lekérdezési nyelvük után SQL-adatbázisoknak is nevezik őket: (SQL) nyelvvel lehet velük adatokat hozzáadni, törölni, frissíteni vagy lekérdezni. Ezek az adatbázisok egy sémából, vagyis jól meghatározott adattáblákból állnak, hasonlóan egy táblázathoz. Minden táblázatnak több elnevezett oszlopa van. Adat beszúrásakor egy sort adsz a táblázathoz, és értékeket helyezel el az egyes oszlopokban. Így az adatok nagyon merev szerkezetben maradnak. Az oszlopokat üresen hagyhatod, de ha új oszlopot szeretnél hozzáadni, ezt az adatbázisban kell megtenned, és értékeket kell megadnod a meglévő sorokhoz. Ezek az adatbázisok relációsak, vagyis az egyik táblázat kapcsolatban állhat egy másikkal.

![Relációs adatbázis, amelyben a User tábla ID mezője a purchases tábla user ID oszlopához, a products tábla ID mezője pedig a purchases tábla product ID oszlopához kapcsolódik](../../../../../translated_images/hu/sql-database.be160f12bfccefd3.webp)

Ha például egy táblázatban tárolod a felhasználók személyes adatait, minden felhasználóhoz tartozik egy egyedi belső azonosító, amely a felhasználó nevét és címét tartalmazó táblázat egyik sorában szerepel. Ha egy másik táblázatban további adatokat, például a vásárlásait is tárolni szeretnéd, az új táblázatban létrehozol egy oszlopot a felhasználó azonosítójának. Ha megkeresel egy felhasználót, az azonosítójával lekérheted az egyik táblázatból a személyes adatait, a másikból pedig a vásárlásait.

Az SQL-adatbázisok ideálisak strukturált adatok tárolására, illetve akkor, ha biztosítani szeretnéd, hogy az adatok megfeleljenek a sémának.

✅ Ha még nem használtál SQL-t, szánj egy kis időt arra, hogy olvass róla a [Wikipédia SQL-oldalán](https://wikipedia.org/wiki/SQL).

Néhány jól ismert SQL-adatbázis a Microsoft SQL Server, a MySQL és a PostgreSQL.

✅ Nézz utána: Olvass ezekről az SQL-adatbázisokról és a képességeikről.

#### NoSQL-adatbázis

A NoSQL-adatbázisokat azért nevezik NoSQL-nek, mert nincs olyan merev szerkezetük, mint az SQL-adatbázisoknak. Dokumentum-adatbázisoknak is nevezik őket, mivel strukturálatlan adatokat, például dokumentumokat is tárolhatnak.

> 💁 A nevük ellenére egyes NoSQL-adatbázisok lehetővé teszik, hogy SQL segítségével kérdezd le az adatokat.

![Dokumentumok mappákban egy NoSQL-adatbázisban](../../../../../translated_images/hu/noqsl-database.62d24ccf5b73f60d.webp)

A NoSQL-adatbázisoknak nincs előre meghatározott sémájuk, amely korlátozná az adattárolást, ezért bármilyen strukturálatlan adat beszúrható, általában JSON-dokumentumok használatával. Ezek a dokumentumok mappákba rendezhetők, hasonlóan a számítógépeden lévő fájlokhoz. Az egyes dokumentumok mezői eltérhetnek. Ha például a gazdaság járműveiről származó IoT-adatokat tárolnál, egyes dokumentumokban lehetnek gyorsulásmérőre és sebességre vonatkozó mezők, másokban pedig a pótkocsi hőmérsékletét rögzítő mezők. Ha új teherautótípust adnál a flottához, például beépített mérleggel felszerelt járművet a szállított termény súlyának követésére, az IoT-eszközöd hozzáadhatná ezt az új mezőt, és az adatbázis módosítása nélkül is tárolható lenne.

Néhány jól ismert NoSQL-adatbázis az Azure CosmosDB, a MongoDB és a CouchDB.

✅ Nézz utána: Olvass ezekről a NoSQL-adatbázisokról és a képességeikről.

Ebben a leckében NoSQL-tárhelyet fogsz használni az IoT-adatok tárolására.

## GPS-adatok küldése egy IoT Hubnak

Az előző leckében GPS-érzékelővel rögzítettél GPS-adatokat az IoT-eszközödön. Ahhoz, hogy ezeket az IoT-adatokat a felhőben tárold, el kell küldened őket egy IoT-szolgáltatásnak. Ismét az Azure IoT Hubot fogod használni, ugyanazt az IoT-felhőszolgáltatást, amelyet az előző projektben is használtál.

![GPS-telemetria küldése IoT-eszközről az IoT Hubnak](../../../../../translated_images/hu/gps-telemetry-iot-hub.8115335d51cd2c12.webp)

### Feladat – GPS-adatok küldése egy IoT Hubnak

1. Hozz létre egy új IoT Hubot az ingyenes csomag használatával.

    > ⚠️ Hivatkozhatsz a következőre: [útmutató IoT Hub létrehozásához a 2. projekt 4. leckéjében](../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/README.md#create-an-iot-service-in-the-cloud) ha szükséges.

    Nevezd el az új erőforráscsoportot `gps-sensor`, az új IoT Hubnak pedig adj egyedi nevet, amely a(z) `gps-sensor`alapján készül, például `gps-sensor-<your name>`.

    > 💁 Ha még megvan az előző projektben létrehozott IoT Hubod, újra felhasználhatod. Más szolgáltatások létrehozásakor ügyelj arra, hogy ennek az IoT Hubnak és az erőforráscsoportjának a nevét használd.

1. Adj hozzá egy új eszközt az IoT Hubhoz. Nevezd el az eszközt így: `gps-sensor`. Keresd meg az eszköz kapcsolati karakterláncát.

1. Frissítsd az eszköz kódját, hogy az előző lépésben kapott eszközkapcsolati karakterlánccal elküldje a GPS-adatokat az új IoT Hubnak.

    > ⚠️ Hivatkozhatsz a következőre: [útmutató az eszköz IoT-hoz való csatlakoztatásához a 2. projekt 4. leckéjében](../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/README.md#connect-your-device-to-the-iot-service) ha szükséges.

1. A GPS-adatokat a következő formátumú JSON-ként küldd el:

    ```json
    {
        "gps" :
        {
            "lat" : <latitude>,
            "lon" : <longitude>
        }
    }
    ```

1. Percenként küldj GPS-adatokat, hogy ne használd fel a napi üzenetkeretedet.

Ha Wio Terminalt használsz, ne felejtsd el hozzáadni az összes szükséges könyvtárat, és beállítani az időt egy NTP-kiszolgáló használatával. A kódodnak az előző leckéből származó meglévő kód használatával azt is biztosítania kell, hogy a GPS-helyzet elküldése előtt beolvassa a soros portról érkező összes adatot. A JSON-dokumentum létrehozásához használd a következő kódot:

```cpp
DynamicJsonDocument doc(1024);
doc["gps"]["lat"] = gps.location.lat();
doc["gps"]["lon"] = gps.location.lng();
```

Ha virtuális IoT-eszközt használsz, ne felejtsd el telepíteni az összes szükséges könyvtárat virtuális környezet használatával.

A Raspberry Pi és a virtuális IoT-eszköz esetében is használd az előző leckéből származó meglévő kódot a szélességi és hosszúsági értékek lekéréséhez, majd küldd el őket a megfelelő JSON-formátumban a következő kóddal:

```python
message_json = { "gps" : { "lat":lat, "lon":lon } }
print("Sending telemetry", message_json)
message = Message(json.dumps(message_json))
```

> 💁 Ezt a kódot a következő helyen találod: [kód/wio-terminal](../../../../../3-transport/lessons/2-store-location-data/code/wio-terminal), [kód/pi](../../../../../3-transport/lessons/2-store-location-data/code/pi) vagy [kód/virtual-device](../../../../../3-transport/lessons/2-store-location-data/code/virtual-device) mappa.

Futtasd az eszköz kódját, és ellenőrizd, hogy az üzenetek beérkeznek-e az IoT Hubba a következő használatával: `az iot hub monitor-events` CLI-parancs.

## Forró, meleg és hideg adatfeldolgozási útvonalak

Az IoT-eszközről a felhőbe áramló adatok feldolgozása nem mindig valós időben történik. Egyes adatokat valós időben kell feldolgozni, mások feldolgozhatók röviddel később, megint mások pedig csak jóval később. Az adatokat különböző időpontokban feldolgozó szolgáltatásokhoz továbbító adatáramlást forró, meleg és hideg útvonalaknak nevezzük.

### Forró útvonal

A forró útvonal olyan adatokra vonatkozik, amelyeket valós időben vagy közel valós időben kell feldolgozni. Ilyen adatokat riasztásokhoz használhatsz, például annak jelzésére, hogy egy jármű közeledik a telephelyhez, vagy hogy túl magas a hőmérséklet egy hűtőkamionban.

A forró útvonal adatainak felhasználásához a kódodnak azonnal reagálnia kell a felhőszolgáltatásokhoz beérkező eseményekre.

### Meleg útvonal

A meleg útvonal olyan adatokra vonatkozik, amelyek a beérkezésük után rövid idővel is feldolgozhatók, például jelentéskészítés vagy rövid távú elemzés céljából. A meleg útvonal adatait a járművek napi futásteljesítményéről szóló jelentésekhez használhatod, az előző nap gyűjtött adatok alapján.

A meleg útvonal adatait a felhőszolgáltatás a beérkezésük után olyan tárhelyre menti, amely gyorsan elérhető.

### Hideg útvonal

A hideg útvonal történeti adatokra vonatkozik: ezek hosszú távú tárolásra kerülnek, és szükség szerint dolgozhatók fel. A hideg útvonalat például a járművek éves futásteljesítményéről szóló jelentések elkészítésére vagy az üzemanyagköltség csökkentését célzó, legoptimálisabb útvonalat kereső elemzések futtatására használhatod.

A hideg útvonal adatait adattárházakban tárolják. Ezek olyan adatbázisok, amelyeket nagy mennyiségű, soha nem változó adat tárolására terveztek, és amelyekben gyorsan és egyszerűen lehet lekérdezéseket futtatni. A felhőalkalmazásodban általában egy rendszeresen, naponta, hetente vagy havonta futó feladat helyezi át az adatokat a meleg útvonal tárhelyéről az adattárházba.

✅ Gondold át, milyen adatokat rögzítettél eddig ezekben a leckékben. Forró, meleg vagy hideg útvonalhoz tartoznak?

## GPS-események kezelése kiszolgáló nélküli kóddal

Amint az adatok beérkeznek az IoT Hubba, írhatunk kiszolgáló nélküli kódot, amely figyeli az Event Hub-kompatibilis végpontra közzétett eseményeket. Ez a meleg útvonal: ezeket az adatokat tároljuk, majd a következő leckében az útvonalról szóló jelentés készítéséhez használjuk fel.

![GPS-telemetria küldése IoT-eszközről az IoT Hubnak, majd onnan az Azure Functionsnek Event Hub-triggeren keresztül](../../../../../translated_images/hu/gps-telemetry-iot-hub-functions.24d3fa5592455e9f.webp)

### Feladat – GPS-események kezelése kiszolgáló nélküli kóddal

1. Hozz létre egy Azure Functions-alkalmazást az Azure Functions CLI használatával. Használd a Python-futtatókörnyezetet, és egy `gps-trigger`nevű mappában hozd létre. A Functions-alkalmazás projektnevének is ugyanezt a nevet add meg. Ügyelj arra, hogy virtuális környezetet is létrehozz hozzá.

    > ⚠️ Hivatkozhatsz a következőre: [útmutató Azure Functions-projekt létrehozásához a 2. projekt 5. leckéjében](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#create-a-serverless-application) ha szükséges.

1. Adj hozzá egy IoT Hub-eseménytriggert, amely az IoT Hub Event Hub-kompatibilis végpontját használja.

    > ⚠️ Hivatkozhatsz a következőre: [útmutató IoT Hub-eseménytrigger létrehozásához a 2. projekt 5. leckéjében](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#create-an-iot-hub-event-trigger) ha szükséges.

1. Állítsd be az Event Hub-kompatibilis végpont kapcsolati karakterláncát ebben a `local.settings.json` fájlban, a bejegyzéshez tartozó kulcsot pedig használd a `function.json` fájlban.

1. Helyi tárhelyemulátorként használd az Azurite alkalmazást

1. Futtasd a Functions-alkalmazást, és ellenőrizd, hogy fogadja-e a GPS-eszközödtől érkező eseményeket. Győződj meg róla, hogy az IoT-eszközöd is fut, és küldi a GPS-adatokat.

    ```output
    Python EventHub trigger processed an event: {"gps": {"lat": 47.73481, "lon": -122.25701}}
    ```

## Azure Storage-fiókok

![Az Azure Storage emblémája](../../../../../translated_images/hu/azure-storage-logo.605c0f602c640d48.webp)

Az Azure Storage egy általános célú tárolási szolgáltatás, amely sokféle módon képes adatokat tárolni. Az adatokat blobokként, üzenetsorokban, táblákban vagy fájlokként is tárolhatja, akár egyszerre mindegyik formában.

### Blobtárolás

A *Blob* szó a bináris nagyméretű objektumok rövidítése, de mára bármilyen strukturálatlan adat megnevezésére használatos. Bármilyen adatot tárolhat blobtárolóban, az IoT-adatokat tartalmazó JSON-dokumentumoktól a kép- és videófájlokig. A blobtárolás a *tárolók*, fogalmát használja; ezek olyan elnevezett gyűjtők, amelyekben adatokat tárolhat, hasonlóan egy relációs adatbázis tábláihoz. Ezek a tárolók egy vagy több mappát tartalmazhatnak a blobok tárolására, és mindegyik mappa további mappákat is tartalmazhat, hasonlóan a számítógép merevlemezén tárolt fájlokhoz.

Ebben a leckében blobtárolót fog használni az IoT-adatok tárolására.

✅ Végezzen kutatást: olvasson utána a következőnek: [Azure Blob Storage](https://docs.microsoft.com/azure/storage/blobs/storage-blobs-overview?WT.mc_id=academic-17441-jabenn)

### Táblatárolás

A táblatárolás lehetővé teszi félig strukturált adatok tárolását. A táblatárolás valójában egy NoSQL-adatbázis, ezért nem szükséges előre meghatározni a táblák készletét, de úgy tervezték, hogy egy vagy több táblában tároljon adatokat, és egyedi kulcsokkal azonosítsa a sorokat.

✅ Végezzen kutatást: olvasson utána a következőnek: [Azure Table Storage](https://docs.microsoft.com/azure/storage/tables/table-storage-overview?WT.mc_id=academic-17441-jabenn)

### Üzenetsortárolás

Az üzenetsortárolás lehetővé teszi legfeljebb 64 KB méretű üzenetek tárolását egy üzenetsorban. Üzeneteket adhat a sor végéhez, és a sor elejéről olvashatja le őket. Az üzenetsorok korlátlan ideig tárolják az üzeneteket, amíg van elegendő tárhely, így hosszú távon is megőrizhetők, majd szükség esetén kiolvashatók. Ha például havonta szeretne GPS-adatokat feldolgozó feladatot futtatni, egy hónapon keresztül minden nap hozzáadhatja az adatokat egy üzenetsorhoz, majd a hónap végén feldolgozhatja az összes üzenetet.

✅ Végezzen kutatást: olvasson utána a következőnek: [Azure Queue Storage](https://docs.microsoft.com/azure/storage/queues/storage-queues-introduction?WT.mc_id=academic-17441-jabenn)

### Fájltárolás

A fájltárolás fájlok felhőbeli tárolását jelenti, amelyekhez bármilyen alkalmazás vagy eszköz csatlakozhat az iparági szabványos protokollok használatával. Fájlokat írhat a fájltárolóba, majd meghajtóként csatlakoztathatja a PC-jén vagy Macjén.

✅ Végezzen kutatást: olvasson utána a következőnek: [Azure File Storage](https://docs.microsoft.com/azure/storage/files/storage-files-introduction?WT.mc_id=academic-17441-jabenn)

## Kapcsolja össze a kiszolgáló nélküli kódot a tárolóval

A függvényalkalmazásnak most csatlakoznia kell a blobtárolóhoz, hogy tárolja az IoT Hubtól érkező üzeneteket. Ezt kétféleképpen teheti meg:

* A függvény kódjában csatlakozzon a blobtárolóhoz a blobtároló Python SDK-jával, és írja az adatokat blobokként
* Használjon kimeneti függvénykötést a függvény visszatérési értékének blobtárolóhoz kötésére, így a blob automatikusan mentésre kerül

Ebben a leckében a Python SDK segítségével ismerkedik meg a blobtároló használatával.

![GPS-telemetria küldése IoT-eszközről az IoT Hubba, majd Azure Functionsbe egy eseményközpont-eseményindítón keresztül, végül mentés blobtárolóba](../../../../../translated_images/hu/save-telemetry-to-storage-from-functions.ed3b1820980097f1.webp)

Az adatok JSON-blobként lesznek mentve, a következő formátumban:

```json
{
    "device_id": <device_id>,
    "timestamp" : <time>,
    "gps" :
    {
        "lat" : <latitude>,
        "lon" : <longitude>
    }
}
```

### Feladat – a kiszolgáló nélküli kód csatlakoztatása a tárolóhoz

1. Hozzon létre egy Azure Storage-fiókot. Adjon neki például ilyen nevet: `gps<your name>`.

    > ⚠️ Szükség esetén hivatkozhat a [2. projekt 5. leckéjében található, tárfiók létrehozására vonatkozó útmutatóra](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---create-the-cloud-resources)  .

    Ha az előző projektből még megvan a tárfiókja, újra felhasználhatja.

    > 💁 Ugyanezt a tárfiókot használhatja az Azure Functions-alkalmazás későbbi, ebben a leckében történő üzembe helyezéséhez is.

1. Futtassa a következő parancsot a tárfiók kapcsolati karakterláncának lekéréséhez:

    ```sh
    az storage account show-connection-string --output table \
                                              --name <storage_name>
    ```

    Cserélje le a `<storage_name>` helyére az előző lépésben létrehozott tárfiók nevét.

1. Adjon hozzá egy új bejegyzést a `local.settings.json` fájlhoz a tárfiók kapcsolati karakterláncával, az előző lépésben kapott értéket használva. A neve legyen `STORAGE_CONNECTION_STRING`

1. Adja hozzá a következőket a `requirements.txt` fájlhoz az Azure Storage Pip-csomagok telepítéséhez:

    ```sh
    azure-storage-blob
    ```

    Telepítse a fájlban felsorolt csomagokat a virtuális környezetbe.

    > If you get an error, then upgrade your Pip version in your virtual environment to the latest version with the following command, then try again:
    >
    > ```sh
    > pip install --upgrade pip
    > ```

1. A(z) `__init__.py` fájlban, a(z `iot-hub-trigger`esetében adja hozzá a következő importálási utasításokat:

    ```python
    import json
    import os
    import uuid
    from azure.storage.blob import BlobServiceClient, PublicAccess
    ```

    A(z) `json` system modullal lehet majd JSON-t olvasni és írni, a(z) `os` system modullal lehet majd beolvasni a kapcsolati karakterláncot, a(z) `uuid` system modullal pedig egyedi azonosítót lehet majd létrehozni a GPS-adathoz.

    The `azure.storage.blob` package contains the Python SDK to work with blob storage.

1. A(z) `main` metódus elé illessze be a következő segédfüggvényt:

    ```python
    def get_or_create_container(name):
        connection_str = os.environ['STORAGE_CONNECTION_STRING']
        blob_service_client = BlobServiceClient.from_connection_string(connection_str)
    
        for container in blob_service_client.list_containers():
            if container.name == name:
                return blob_service_client.get_container_client(container.name)
        
        return blob_service_client.create_container(name, public_access=PublicAccess.Container)
    ```

    A Python blob SDK nem rendelkezik segédmetódussal olyan tároló létrehozásához, amely még nem létezik. Ez a kód beolvassa a kapcsolati karakterláncot a(z) `local.settings.json` fájlból (vagy felhőbeli üzembe helyezés esetén az Application Settingsből), majd létrehoz egy `BlobServiceClient` osztályt, amellyel kommunikálhat a blobtároló-fiókkal. Ezután végiglépked a blobtároló-fiók összes tárolóján, és megkeresi a megadott nevűt. Ha megtalálja, egy olyan `ContainerClient` osztályt ad vissza, amellyel kommunikálhat a tárolóval blobok létrehozásához. Ha nem talál ilyet, létrehozza a tárolót, és visszaadja az új tároló ügyfélobjektumát.

    When the new container is created, public access is granted to query the blobs in the container. This will be used in the next lesson to visualize the GPS data on a map.

1. A talajnedvességgel ellentétben ezzel a kóddal minden eseményt tárolni szeretnénk, ezért adja hozzá a következő kódot a(z) `for event in events:` ciklusba, a(z) `main` függvényben, a(z) `logging` utasítás alá:

    ```python
    device_id = event.iothub_metadata['connection-device-id']
    blob_name = f'{device_id}/{str(uuid.uuid1())}.json'
    ```

    Ez a kód kiolvassa az eszközazonosítót az esemény metaadataiból, majd ezt használja egy blobnév létrehozásához. A blobok mappákban tárolhatók, és az eszközazonosító lesz a mappa neve, így minden eszköz összes GPS-eseménye egyetlen mappába kerül. A blob neve a mappanévből és egy dokumentumnévből áll, amelyeket perjel választ el egymástól, a Linux és a macOS elérési útjaihoz hasonlóan (és a Windowshoz hasonlóan, bár a Windows fordított perjelet használ). A dokumentumnév a Python `uuid` moduljával előállított egyedi azonosító, a fájltípus pedig `json`.

    For example, for the `gps-sensor` device ID, the blob name might be `gps-sensor/a9487ac2-b9cf-11eb-b5cd-1e00621e3648.json`.

1. Adja hozzá az alábbi kódot ez után:

    ```python
    container_client = get_or_create_container('gps-data')
    blob = container_client.get_blob_client(blob_name)
    ```

    Ez a kód a(z) `get_or_create_container` segédosztály segítségével lekéri a tároló ügyfélobjektumát, majd a blobnév használatával létrehoz egy blobügyfél-objektumot. Ezek a blobügyfél-objektumok meglévő blobokra vagy – ahogy ebben az esetben – új blobokra hivatkozhatnak.

1. Adja hozzá a következő kódot ez után:

    ```python
    event_body = json.loads(event.get_body().decode('utf-8'))
    blob_body = {
        'device_id' : device_id,
        'timestamp' : event.iothub_metadata['enqueuedtime'],
        'gps': event_body['gps']
    }
    ```

    Ez állítja össze a blobtörzset, amelyet a rendszer a blobtárolóba ír. Ez egy JSON-dokumentum, amely tartalmazza az eszközazonosítót, azt az időpontot, amikor a telemetria az IoT Hubba érkezett, valamint a telemetriából származó GPS-koordinátákat.

    > 💁 It is important to use the enqueued time of the message as opposed to the current time to get the time that the message was sent. It could be sitting on the hub for a while before being picked up if the Functions App is not running.

1. Adja hozzá a következő kódot ez alá:

    ```python
    logging.info(f'Writing blob to {blob_name} - {blob_body}')
    blob.upload_blob(json.dumps(blob_body).encode('utf-8'))
    ```

    Ez a kód naplózza, hogy egy blob hamarosan írásra kerül, a részleteivel együtt, majd feltölti a blob törzsét az új blob tartalmaként.

1. Futtassa a Functions-alkalmazást. A kimenetben láthatja, hogy minden GPS-eseményhez blobok íródnak:

    ```output
    [2021-05-21T01:31:14.325Z] Python EventHub trigger processed an event: {"gps": {"lat": 47.73092, "lon": -122.26206}}
    ...
    [2021-05-21T01:31:14.351Z] Writing blob to gps-sensor/4b6089fe-ba8d-11eb-bc7b-1e00621e3648.json - {'device_id': 'gps-sensor', 'timestamp': '2021-05-21T00:57:53.878Z', 'gps': {'lat': 47.73092, 'lon': -122.26206}}
    ```

    > 💁 Ügyeljen rá, hogy közben ne fusson az IoT Hub eseményfigyelője.

> 💁 Ezt a kódot megtalálja a következő helyen: [kód/functions](../../../../../3-transport/lessons/2-store-location-data/code/functions) mappa.

### Feladat – a feltöltött blobok ellenőrzése

1. A létrehozott blobokat a következővel tekintheti meg: [Azure Storage Explorer](https://azure.microsoft.com/features/storage-explorer/?WT.mc_id=academic-17441-jabenn), egy ingyenes eszközzel, amellyel megtekintheti és kezelheti a tárfiókokat; vagy használhatja a parancssori felületet.

    1. A parancssori felület használatához először szüksége lesz egy fiókkulcsra. Futtassa a következő parancsot a kulcs lekéréséhez:

        ```sh
        az storage account keys list --output table \
                                     --account-name <storage_name>
        ```

        Cserélje le a `<storage_name>` helyére a tárfiók nevét.

        Copy the value of `key1`.

    1. Run the following command to list the blobs in the container:

        ```sh
        az storage blob list --container-name gps-data \
                             --output table \
                             --account-name <storage_name> \
                             --account-key <key1>
        ```

        Cserélje le a `<storage_name>` helyére a tárfiók nevét, a(z) `<key1>` helyére pedig a(z) `key1` értékét, amelyet az előző lépésben másolt ki.

        This will list out all the blobs in the container:

        ```output
        Name                                                  Blob Type    Blob Tier    Length    Content Type              Last Modified              Snapshot
        ----------------------------------------------------  -----------  -----------  --------  ------------------------  -------------------------  ----------
        gps-sensor/1810d55e-b9cf-11eb-9f5b-1e00621e3648.json  BlockBlob    Hot          45        application/octet-stream  2021-05-21T00:54:27+00:00
        gps-sensor/18293e46-b9cf-11eb-9f5b-1e00621e3648.json  BlockBlob    Hot          45        application/octet-stream  2021-05-21T00:54:28+00:00
        gps-sensor/1844549c-b9cf-11eb-9f5b-1e00621e3648.json  BlockBlob    Hot          45        application/octet-stream  2021-05-21T00:54:28+00:00
        gps-sensor/1894d714-b9cf-11eb-9f5b-1e00621e3648.json  BlockBlob    Hot          45        application/octet-stream  2021-05-21T00:54:28+00:00
        ```

    1. Töltsön le egy blobot a következő paranccsal:

        ```sh
        az storage blob download --container-name gps-data \
                                 --account-name <storage_name> \
                                 --account-key <key1> \
                                 --name <blob_name> \
                                 --file <file_name>
        ```

        Cserélje le a `<storage_name>` helyére a tárfiók nevét, a(z) `<key1>` helyére pedig a(z) `key1` értékét, amelyet egy korábbi lépésben másolt ki.

        Replace `<blob_name>` with the full name from the `Name` column of the output of the last step, including the folder name. Replace `<file_name>` with the name of a local file to save the blob to.

    Once downloaded, you can open the JSON file in VS Code, and you will see the blob containing the GPS location details:

    ```json
    {"device_id": "gps-sensor", "timestamp": "2021-05-21T00:57:53.878Z", "gps": {"lat": 47.73092, "lon": -122.26206}}
    ```

### Feladat – a Functions-alkalmazás üzembe helyezése a felhőben

Most, hogy a függvényalkalmazás működik, üzembe helyezheti a felhőben.

1. Hozzon létre egy új Azure Functions-alkalmazást a korábban létrehozott tárfiók használatával. Adjon neki például ilyen nevet: `gps-sensor-` és egészítse ki egy egyedi azonosítóval, például néhány véletlenszerű szóval vagy a nevével.

    > ⚠️ Szükség esetén hivatkozhat a [2. projekt 5. leckéjében található, Functions-alkalmazás létrehozására vonatkozó útmutatóra](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---create-the-cloud-resources) .

1. Töltse fel a(z) `IOT_HUB_CONNECTION_STRING` és a(z) `STORAGE_CONNECTION_STRING` értékeket az Application Settingsbe.

    > ⚠️ Szükség esetén hivatkozhat a [2. projekt 5. leckéjében található, Application Settings feltöltésére vonatkozó útmutatóra](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---upload-your-application-settings) .

1. Telepítse a helyi Functions-alkalmazást a felhőbe.

    > ⚠️ Szükség esetén hivatkozhat a [2. projekt 5. leckéjében található, Functions-alkalmazás üzembe helyezésére vonatkozó útmutatóra](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---deploy-your-functions-app-to-the-cloud) .

---

## 🚀 Kihívás

A GPS-adatok nem teljesen pontosak, és a meghatározott helyek több méterrel is eltérhetnek a valóságtól, különösen alagutakban és magas épületekkel teli területeken.

Gondolja végig, hogyan tudná ezt a műholdas navigáció kiküszöbölni. Milyen adatokkal rendelkezik a navigációs rendszere, amelyek segítségével pontosabban becsülheti meg az Ön helyzetét?

## Lecke utáni kvíz

[Lecke utáni kvíz](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/24)

## Áttekintés és önálló tanulás

* Olvasson a strukturált adatokról a következőn: [Adatmodell oldal a Wikipédián](https://wikipedia.org/wiki/Data_model)
* Olvasson a félig strukturált adatokról a következőn: [Félig strukturált adatok oldal a Wikipédián](https://wikipedia.org/wiki/Semi-structured_data)
* Olvasson a strukturálatlan adatokról a következőn: [Strukturálatlan adatok oldal a Wikipédián](https://wikipedia.org/wiki/Unstructured_data)
* Olvasson többet az Azure Storage-ról és a különböző tárolási típusokról a következőben: [Azure Storage dokumentáció](https://docs.microsoft.com/azure/storage/?WT.mc_id=academic-17441-jabenn)

## Feladat

[A függvénykötések vizsgálata](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->