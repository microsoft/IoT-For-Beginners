# Asukohaandmete salvestamine

![Selle õppetunni visuaalne kokkuvõte](../../../../../translated_images/et/lesson-12.ca7f53039712a3ec.webp)

> Visuaalsed märkmed, autor: [Nitya Narasimhan](https://github.com/nitya). Suurema versiooni nägemiseks klõpsake pilti.

## Loengueelne test

[Loengueelne test](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/23)

## Sissejuhatus

Eelmises õppetunnis õppisite, kuidas GPS-anduri abil asukohaandmeid koguda. Et nende andmete abil visualiseerida toidukoormaga veoki asukohta ja teekonda, tuleb need saata pilves asuvasse asjade interneti teenusesse ning seejärel kuhugi salvestada.

Selles õppetunnis tutvute asjade interneti andmete salvestamise eri viisidega ning õpite serverita koodi abil salvestama asjade interneti teenusest saadud andmeid.

Selles õppetunnis käsitleme järgmist:

* [Struktureeritud ja struktureerimata andmed](#structured-and-unstructured-data)
* [GPS-andmete saatmine IoT Hubi](#send-gps-data-to-an-iot-hub)
* [Kuumad, soojad ja külmad rajad](#hot-warm-and-cold-paths)
* [GPS-sündmuste käsitlemine serverita koodi abil](#handle-gps-events-using-serverless-code)
* [Azure'i salvestuskontod](#azure-storage-accounts)
* [Serverita koodi ühendamine salvestusruumiga](#connect-your-serverless-code-to-storage)

## Struktureeritud ja struktureerimata andmed

Arvutisüsteemid töötlevad andmeid ning andmeid leidub kõikvõimaliku kuju ja suurusega: üksikutest arvudest suurte tekstikogumite, videote, piltide ja asjade interneti andmeteni. Andmed jagunevad tavaliselt kahte kategooriasse: *struktureeritud* andmed ja *struktureerimata* andmed.

* **Struktureeritud andmed** on kindla ja jäiga struktuuriga andmed, mille struktuur ei muutu ning mis vastavad tavaliselt seostega andmetabelitele. Näiteks inimese andmed, sealhulgas nimi, sünniaeg ja aadress.

* **Struktureerimata andmed** on kindla ja jäiga struktuurita andmed, sealhulgas andmed, mille struktuur võib sageli muutuda. Näiteks dokumendid, nagu tekstidokumendid või arvutustabelid.

✅ Uurige: kas oskate tuua veel näiteid struktureeritud ja struktureerimata andmete kohta?

> 💁 Olemas on ka poolstruktureeritud andmed: need on struktureeritud, kuid ei sobitu fikseeritud andmetabelitesse.

Asjade interneti andmeid peetakse tavaliselt struktureerimata andmeteks.

Kujutage ette, et lisate suure äritalu sõidukiparki asjade interneti seadmeid. Võib-olla soovite kasutada eri tüüpi sõidukite jaoks erinevaid seadmeid. Näiteks:

* Põllutöömasinate, näiteks traktorite puhul soovite GPS-andmeid, et veenduda nende töötamises õigel põllul.
* Ladudesse toitu vedavate tarneveokite puhul soovite lisaks GPS-andmetele ka kiiruse- ja kiirendusandmeid, et veenduda juhi ohutus sõidustiilis, samuti juhi identiteedi ja sõidu alustamise/ja lõpetamise andmeid, et veenduda tööaja kohta kehtivate kohalike seaduste järgimises.
* Külmutusveokite puhul soovite ka temperatuuriandmeid, et veenduda, et toit ei lähe teel olles liiga soojaks ega külmaks ega rikne.

Need andmed võivad pidevalt muutuda. Näiteks kui asjade interneti seade asub veoki kabiinis, võivad saadetavad andmed muutuda haagise vahetamisel. Näiteks saadetakse temperatuuriandmeid ainult külmutushaagise kasutamisel.

✅ Milliseid muid asjade interneti andmeid võiks koguda? Mõelge sellele, millist lasti veokid võivad vedada, ning ka hooldusandmetele.

Need andmed erinevad sõidukiti, kuid kõik saadetakse töötlemiseks samasse asjade interneti teenusesse. Teenus peab suutma neid struktureerimata andmeid töödelda ja salvestada nii, et neid saaks otsida või analüüsida, kuid toetama samal ajal andmete erinevaid struktuure.

### SQL- ja NoSQL-salvestusruum

Andmebaasid on teenused, mis võimaldavad andmeid salvestada ja päringuid teha. Andmebaase on kahte tüüpi: SQL- ja NoSQL-andmebaasid.

#### SQL-andmebaasid

Esimesed andmebaasid olid relatsioonilised andmebaasihaldussüsteemid (RDBMS), ehk relatsiooniandmebaasid. Neid nimetatakse ka SQL-andmebaasideks struktureeritud päringukeele järgi (SQL) , mida kasutatakse nendega andmete lisamiseks, eemaldamiseks, uuendamiseks või päringute tegemiseks. Need andmebaasid koosnevad skeemist ehk täpselt määratletud andmetabelite kogumist, mis sarnaneb arvutustabeliga. Igal tabelil on mitu nimega veergu. Andmete lisamisel lisate tabelisse rea ja sisestate väärtused igasse veergu. Nii püsivad andmed väga jäigas struktuuris. Veerge võib küll tühjaks jätta, kuid uue veeru lisamiseks tuleb seda teha andmebaasis ja määrata väärtused olemasolevatele ridadele. Need andmebaasid on relatsioonilised, sest ühel tabelil võib olla seos teise tabeliga.

![Relatsiooniandmebaas, kus tabeli User ID on seotud tabeli purchases veeruga user ID ning tabeli products ID tabeli purchases veeruga product ID](../../../../../translated_images/et/sql-database.be160f12bfccefd3.webp)

Näiteks kui salvestaksite tabelisse kasutaja isikuandmed, oleks igal kasutajal mingi sisemine kordumatu ID, mida kasutatakse reas kasutaja nime ja aadressi sisaldavas tabelis. Kui sooviksite salvestada teises tabelis ka muid selle kasutaja andmeid, näiteks tema ostud, lisaksite uude tabelisse veeru kasutaja ID jaoks. Kasutaja otsimisel saate ID abil ühest tabelist tema isikuandmed ja teisest tabelist tema ostud.

SQL-andmebaasid sobivad suurepäraselt struktureeritud andmete salvestamiseks ja olukordadeks, kus soovite tagada andmete vastavuse skeemile.

✅ Kui te pole varem SQL-i kasutanud, lugege selle kohta [SQL-i Vikipeedia lehelt](https://wikipedia.org/wiki/SQL).

Tuntud SQL-andmebaaside hulka kuuluvad Microsoft SQL Server, MySQL ja PostgreSQL.

✅ Uurige: tutvuge mõne nimetatud SQL-andmebaasi ja selle võimalustega.

#### NoSQL-andmebaasid

NoSQL-andmebaase nimetatakse nii, sest neil puudub SQL-andmebaaside jäik struktuur. Neid nimetatakse ka dokumendiandmebaasideks, sest neis saab salvestada struktureerimata andmeid, näiteks dokumente.

> 💁 Vaatamata nimele võimaldavad mõned NoSQL-andmebaasid andmetest päringute tegemiseks kasutada SQL-i.

![NoSQL-andmebaasi kaustades olevad dokumendid](../../../../../translated_images/et/noqsl-database.62d24ccf5b73f60d.webp)

NoSQL-andmebaasidel pole eelnevalt määratletud skeemi, mis piiraks andmete salvestamist. Selle asemel saab lisada mis tahes struktureerimata andmeid, tavaliselt JSON-dokumentidena. Neid dokumente saab korraldada kaustadesse, nagu arvutis olevaid faile. Igal dokumendil võivad olla teistest dokumentidest erinevad väljad. Näiteks kui salvestaksite andmeid oma talu sõidukite asjade interneti seadmetest, võivad mõnel dokumendil olla kiirendusmõõturi ja kiiruse väljad, teistel aga haagise temperatuuri väli. Kui lisaksite uut tüüpi veoki, näiteks sisseehitatud kaaludega veoki veetava saaduse massi jälgimiseks, saaks asjade interneti seade lisada selle uue välja ning selle saaks salvestada ilma andmebaasi muutmata.

Tuntud NoSQL-andmebaaside hulka kuuluvad Azure CosmosDB, MongoDB ja CouchDB.

✅ Uurige: tutvuge mõne nimetatud NoSQL-andmebaasi ja selle võimalustega.

Selles õppetunnis kasutate asjade interneti andmete salvestamiseks NoSQL-salvestusruumi.

## GPS-andmete saatmine IoT Hubi

Eelmises õppetunnis kogusite asjade interneti seadmega ühendatud GPS-andurilt GPS-andmeid. Nende asjade interneti andmete pilve salvestamiseks peate need saatma asjade interneti teenusesse. Kasutate taas Azure IoT Hubi – sama asjade interneti pilveteenust, mida kasutasite eelmises projektis.

![GPS-telemeetria saatmine asjade interneti seadmest IoT Hubi](../../../../../translated_images/et/gps-telemetry-iot-hub.8115335d51cd2c12.webp)

### Ülesanne – GPS-andmete saatmine IoT Hubi

1. Looge tasuta paketiga uus IoT Hub.

    > ⚠️ Vajaduse korral võite vaadata [juhiseid IoT Hubi loomiseks projekti 2 õppetunnis 4](../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/README.md#create-an-iot-service-in-the-cloud) .

    Looge uus ressursirühm. Pange uuele ressursirühmale nimeks `gps-sensor`ja uuele IoT Hubile kordumatu nimi, mis põhineb nimel `gps-sensor`, näiteks `gps-sensor-<your name>`.

    > 💁 Kui teil on eelmise projekti IoT Hub veel alles, võite seda uuesti kasutada. Teiste teenuste loomisel kasutage kindlasti selle IoT Hubi nime ja selle ressursirühma nime, kuhu see kuulub.

1. Lisage IoT Hubi uus seade. Pange seadmele nimeks `gps-sensor`. Hankige seadme ühendusstring.

1. Uuendage seadme koodi, et see saadaks GPS-andmed uude IoT Hubi, kasutades eelmises etapis saadud seadme ühendusstringi.

    > ⚠️ Vajaduse korral võite vaadata [juhiseid seadme ühendamiseks IoT-ga projekti 2 õppetunnis 4](../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/README.md#connect-your-device-to-the-iot-service) .

1. Saatke GPS-andmed JSON-vormingus, kasutades järgmist vormingut:

    ```json
    {
        "gps" :
        {
            "lat" : <latitude>,
            "lon" : <longitude>
        }
    }
    ```

1. Saatke GPS-andmeid iga minut, et te ei kasutaks ära oma päevast sõnumikvooti.

Kui kasutate Wio Terminali, lisage kindlasti kõik vajalikud teegid ja seadke kellaaeg NTP-serveri abil. Enne GPS-asukoha saatmist peab kood lugema jadapordist kõik andmed, kasutades eelmise õppetunni olemasolevat koodi. Kasutage JSON-dokumendi koostamiseks järgmist koodi:

```cpp
DynamicJsonDocument doc(1024);
doc["gps"]["lat"] = gps.location.lat();
doc["gps"]["lon"] = gps.location.lng();
```

Kui kasutate virtuaalset asjade interneti seadet, installige kindlasti kõik vajalikud teegid virtuaalkeskkonna abil.

Nii Raspberry Pi kui ka virtuaalse asjade interneti seadme puhul kasutage laius- ja pikkuskraadi saamiseks eelmise õppetunni olemasolevat koodi ning saatke need seejärel õiges JSON-vormingus järgmise koodiga:

```python
message_json = { "gps" : { "lat":lat, "lon":lon } }
print("Sending telemetry", message_json)
message = Message(json.dumps(message_json))
```

> 💁 Selle koodi leiate kaustast [code/wio-terminal](../../../../../3-transport/lessons/2-store-location-data/code/wio-terminal), [code/pi](../../../../../3-transport/lessons/2-store-location-data/code/pi) või [code/virtual-device](../../../../../3-transport/lessons/2-store-location-data/code/virtual-device) .

Käivitage seadme kood ja veenduge, et sõnumid jõuavad IoT Hubi, kasutades `az iot hub monitor-events` CLI-käsku.

## Kuumad, soojad ja külmad rajad

Asjade interneti seadmest pilve liikuvat teavet ei töödelda alati reaalajas. Osa andmeid tuleb töödelda reaalajas, teisi saab töödelda veidi hiljem ning veel teisi palju hiljem. Andmete liikumist eri aegadel andmeid töötlevatesse teenustesse nimetatakse kuumaks, soojaks ja külmaks rajaks.

### Kuum rada

Kuum rada tähistab andmeid, mida tuleb töödelda reaalajas või peaaegu reaalajas. Kuuma raja andmeid kasutatakse hoiatuste jaoks, näiteks teavitamaks, et sõiduk läheneb depoole või et külmutusveoki temperatuur on liiga kõrge.

Kuuma raja andmete kasutamiseks reageerib teie kood sündmustele kohe, kui pilveteenused need kätte saavad.

### Soe rada

Soe rada tähistab andmeid, mida saab töödelda veidi aega pärast nende saabumist, näiteks aruannete või lühiajalise analüüsi jaoks. Sooja raja andmeid kasutaksite sõidukite läbisõidu päevaaruannete koostamiseks, kasutades eelmisel päeval kogutud andmeid.

Sooja raja andmed salvestatakse pärast pilveteenusesse saabumist mingit tüüpi kiiresti juurdepääsetavasse salvestusruumi.

### Külm rada

Külm rada tähistab ajaloolisi andmeid, mida säilitatakse pikaajaliselt ja töödeldakse vajaduse korral. Näiteks võite külma raja abil koostada sõidukite aastase läbisõidu aruande või analüüsida marsruute, et leida kütusekulude vähendamiseks kõige optimaalsem marsruut.

Külma raja andmed salvestatakse andmelaodesse – need on andmebaasid, mis on mõeldud suurte, kunagi muutumatute andmehulkade salvestamiseks ning mille andmetest saab kiiresti ja hõlpsalt päringuid teha. Tavaliselt käivitub teie pilverakenduses korrapärane töö kindlal ajal iga päev, nädal või kuu, et teisaldada andmed sooja raja salvestusruumist andmelattu.

✅ Mõelge nende õppetundide jooksul seni kogutud andmetele. Kas need kuuluvad kuuma, sooja või külma raja juurde?

## GPS-sündmuste käsitlemine serverita koodi abil

Kui andmed liiguvad IoT Hubi, saate kirjutada serverita koodi, mis kuulab Event Hubiga ühilduvasse lõpp-punkti avaldatud sündmusi. See on soe rada: need andmed salvestatakse ja neid kasutatakse järgmises õppetunnis teekonna kohta aruannete koostamiseks.

![GPS-telemeetria saatmine asjade interneti seadmest IoT Hubi ja sealt sündmuskeskuse päästiku kaudu Azure Functionsi](../../../../../translated_images/et/gps-telemetry-iot-hub-functions.24d3fa5592455e9f.webp)

### Ülesanne – GPS-sündmuste käsitlemine serverita koodi abil

1. Looge Azure Functions CLI abil Azure Functionsi rakendus. Kasutage Pythoni käituskeskkonda ja looge rakendus kausta nimega `gps-trigger`ning kasutage sama nime Functions Appi projekti nimena. Looge kindlasti selle jaoks virtuaalkeskkond.

    > ⚠️ Vajaduse korral võite vaadata [juhiseid Azure Functionsi projekti loomiseks projekti 2 õppetunnis 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#create-a-serverless-application) .

1. Lisage IoT Hubi sündmusepäästik, mis kasutab IoT Hubi Event Hubiga ühilduvat lõpp-punkti.

    > ⚠️ Vajaduse korral võite vaadata [juhiseid IoT Hubi sündmusepäästiku loomiseks projekti 2 õppetunnis 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#create-an-iot-hub-event-trigger) .

1. Määrake Event Hubiga ühilduva lõpp-punkti ühendusstring failis `local.settings.json` ning kasutage selle kirje võtit failis `function.json` .

1. Kasutage kohaliku salvestuse emulaatorina Azurite'i rakendust.

1. Käivitage oma Functionsi rakendus ja veenduge, et see võtab vastu teie GPS-seadmest tulevaid sündmusi. Veenduge, et asjade interneti seade samuti töötab ja saadab GPS-andmeid.

    ```output
    Python EventHub trigger processed an event: {"gps": {"lat": 47.73481, "lon": -122.25701}}
    ```

## Azure’i salvestuskontod

![Azure’i salvestusruumi logo](../../../../../translated_images/et/azure-storage-logo.605c0f602c640d48.webp)

Azure Storage Accounts on üldotstarbeline salvestusteenus, mis võimaldab andmeid salvestada mitmel erineval viisil. Andmeid saab salvestada blobidena, järjekordades, tabelites või failidena – ja kõiki neid korraga.

### Blob-salvestusruum

Sõna *Blob* tähendab binaarseid suuri objekte, kuid sellest on saanud igasuguste struktureerimata andmete nimetus. Blob-salvestusruumi saab salvestada mis tahes andmeid, alates IoT-andmeid sisaldavatest JSON-dokumentidest kuni pildi- ja videofailideni. Blob-salvestusruumis kasutatakse *konteinereid*, ehk nimetatud ämbreid, kuhu saab andmeid salvestada. Need sarnanevad relatsioonilise andmebaasi tabelitega. Konteinerites võib olla üks või mitu kausta blobide salvestamiseks ning igas kaustas võib olla omakorda kaustu, nagu failide salvestamisel arvuti kõvakettale.

Selles õppetükis kasutad IoT-andmete salvestamiseks blob-salvestusruumi.

✅ Uuri lähemalt: loe [Azure Blob Storage’i kohta](https://docs.microsoft.com/azure/storage/blobs/storage-blobs-overview?WT.mc_id=academic-17441-jabenn)

### Tabelisalvestusruum

Tabelisalvestusruum võimaldab salvestada poolstruktureeritud andmeid. Tabelisalvestusruum on tegelikult NoSQL-andmebaas, seega ei pea tabelite kogumit ette määrama. See on aga loodud andmete salvestamiseks ühte või mitmesse tabelisse, kus iga rea määratleb kordumatu võti.

✅ Uuri lähemalt: loe [Azure Table Storage’i kohta](https://docs.microsoft.com/azure/storage/tables/table-storage-overview?WT.mc_id=academic-17441-jabenn)

### Järjekorrasalvestusruum

Järjekorras saab salvestada kuni 64 KB suurusi sõnumeid. Sõnumeid saab järjekorra lõppu lisada ja selle algusest lugeda. Järjekorrad säilitavad sõnumeid määramata aja, kuni salvestusruumis jagub ruumi. Nii saab sõnumeid pikka aega talletada ja neid vajaduse korral lugeda. Näiteks kui soovid käivitada igakuise töö GPS-andmete töötlemiseks, saad lisada andmed kuu jooksul iga päev järjekorda ning kuu lõpus kõik sõnumid järjekorrast töödelda.

✅ Uuri lähemalt: loe [Azure Queue Storage’i kohta](https://docs.microsoft.com/azure/storage/queues/storage-queues-introduction?WT.mc_id=academic-17441-jabenn)

### Failisalvestusruum

Failisalvestusruum tähendab failide talletamist pilves. Mis tahes rakendused või seadmed saavad sellega ühenduda tööstusharu standardprotokolle kasutades. Faile saab failisalvestusruumi kirjutada ja seejärel arvutis või Macis kettana ühendada.

✅ Uuri lähemalt: loe [Azure File Storage’i kohta](https://docs.microsoft.com/azure/storage/files/storage-files-introduction?WT.mc_id=academic-17441-jabenn)

## Serverita koodi ühendamine salvestusruumiga

Nüüd peab sinu funktsioonirakendus IoT Hubist pärinevate sõnumite salvestamiseks looma ühenduse blob-salvestusruumiga. Selleks on kaks võimalust:

* Ühenda funktsiooni koodis blob-salvestusruumiga, kasutades blob-salvestusruumi Python SDK-d, ja kirjuta andmed blobidena
* Kasuta väljundfunktsiooni sidumist, et siduda funktsiooni tagastusväärtus blob-salvestusruumiga ja lasta blob automaatselt salvestada

Selles õppetükis kasutad Python SDK-d, et näha, kuidas blob-salvestusruumiga töötada.

![GPS-telemeetria saatmine IoT-seadmest IoT Hubi, sealt sündmuskeskuse päästiku kaudu Azure Functionsisse ja seejärel blob-salvestusruumi salvestamine](../../../../../translated_images/et/save-telemetry-to-storage-from-functions.ed3b1820980097f1.webp)

Andmed salvestatakse JSON-blobina järgmises vormingus:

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

### Ülesanne – serverita koodi ühendamine salvestusruumiga

1. Loo Azure’i salvestuskonto. Pane sellele näiteks nimi `gps<your name>`.

    > ⚠️ Vajaduse korral vaata [salvestuskonto loomise juhiseid projekti 2 õppetükist 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---create-the-cloud-resources)  .

    Kui sul on eelmisest projektist veel salvestuskonto alles, saad seda uuesti kasutada.

    > 💁 Sama salvestuskontot saad kasutada ka Azure Functions rakenduse juurutamiseks hiljem selles õppetükis.

1. Käivita salvestuskonto ühendusstringi hankimiseks järgmine käsk:

    ```sh
    az storage account show-connection-string --output table \
                                              --name <storage_name>
    ```

    Asenda `<storage_name>` eelmises etapis loodud salvestuskonto nimega.

1. Lisa `local.settings.json` faili salvestuskonto ühendusstringi jaoks uus kirje, kasutades eelmises etapis saadud väärtust. Pane sellele nimeks `STORAGE_CONNECTION_STRING`

1. Lisa järgmine `requirements.txt` faili Azure’i salvestusruumi Pipi pakettide installimiseks:

    ```sh
    azure-storage-blob
    ```

    Installi selle faili paketid oma virtuaalkeskkonda.

    > If you get an error, then upgrade your Pip version in your virtual environment to the latest version with the following command, then try again:
    >
    > ```sh
    > pip install --upgrade pip
    > ```

1. Lisa `__init__.py` faili `iot-hub-trigger`järgmised import-laused:

    ```python
    import json
    import os
    import uuid
    from azure.storage.blob import BlobServiceClient, PublicAccess
    ```

    Moodulit `json` kasutatakse JSON-i lugemiseks ja kirjutamiseks, moodulit `os` ühendusstringi lugemiseks ning moodulit `uuid` GPS-näidu kordumatu ID loomiseks.

    The `azure.storage.blob` package contains the Python SDK to work with blob storage.

1. Enne meetodit `main` lisa järgmine abifunktsioon:

    ```python
    def get_or_create_container(name):
        connection_str = os.environ['STORAGE_CONNECTION_STRING']
        blob_service_client = BlobServiceClient.from_connection_string(connection_str)
    
        for container in blob_service_client.list_containers():
            if container.name == name:
                return blob_service_client.get_container_client(container.name)
        
        return blob_service_client.create_container(name, public_access=PublicAccess.Container)
    ```

    Python Blob SDK-l pole abimeetodit, millega luua konteiner, kui seda pole olemas. See kood laadib ühendusstringi failist `local.settings.json` või rakenduse sätetest ((kui rakendus on pilve juurutatud))ja loob seejärel sellest klassi `BlobServiceClient` , mille abil saab blob-salvestuskontoga suhelda. Seejärel käib kood läbi kõik salvestuskonto konteinerid ja otsib etteantud nimega konteinerit. Kui see leitakse, tagastatakse klassi eksemplar `ContainerClient` , mille abil saab konteineriga suhelda ja blobe luua. Kui konteinerit ei leita, luuakse see ning tagastatakse uue konteineri klient.

    When the new container is created, public access is granted to query the blobs in the container. This will be used in the next lesson to visualize the GPS data on a map.

1. Erinevalt mulla niiskuse mõõtmisest soovime selle koodiga salvestada iga sündmuse, seega lisa järgmine kood `for event in events:` tsükli sisse `main` funktsioonis, pärast lauset `logging` :

    ```python
    device_id = event.iothub_metadata['connection-device-id']
    blob_name = f'{device_id}/{str(uuid.uuid1())}.json'
    ```

    See kood hangib sündmuse metaandmetest seadme ID ja kasutab seda blobi nime loomiseks. Blobe saab salvestada kaustadesse ning seadme ID-d kasutatakse kausta nimena, nii et iga seadme kõik GPS-sündmused asuvad ühes kaustas. Blobi nimi koosneb sellest kaustast ja dokumendi nimest, mis on eraldatud kaldkriipsudega, nagu Linuxi ja macOS-i failiteedes (ning ka Windowsis, kuigi Windows kasutab kaldkriipse teises suunas). Dokumendi nimi on kordumatu ID, mille loob Pythoni `uuid` moodul, ja failitüüp on `json`.

    For example, for the `gps-sensor` device ID, the blob name might be `gps-sensor/a9487ac2-b9cf-11eb-b5cd-1e00621e3648.json`.

1. Lisa selle alla järgmine kood:

    ```python
    container_client = get_or_create_container('gps-data')
    blob = container_client.get_blob_client(blob_name)
    ```

    See kood hangib konteineri kliendi, kasutades `get_or_create_container` abiklassi, ja seejärel hangib blobi nime põhjal blobi kliendi objekti. Need blobi kliendid võivad viidata olemasolevatele blobidele või, nagu siin, uuele blobile.

1. Lisa selle järele järgmine kood:

    ```python
    event_body = json.loads(event.get_body().decode('utf-8'))
    blob_body = {
        'device_id' : device_id,
        'timestamp' : event.iothub_metadata['enqueuedtime'],
        'gps': event_body['gps']
    }
    ```

    Sellega koostatakse blob-salvestusruumi kirjutatava blobi sisu. See on JSON-dokument, mis sisaldab seadme ID-d, telemeetria IoT Hubi saatmise aega ja telemeetriast pärinevaid GPS-koordinaate.

    > 💁 It is important to use the enqueued time of the message as opposed to the current time to get the time that the message was sent. It could be sitting on the hub for a while before being picked up if the Functions App is not running.

1. Lisa selle koodi alla järgmine:

    ```python
    logging.info(f'Writing blob to {blob_name} - {blob_body}')
    blob.upload_blob(json.dumps(blob_body).encode('utf-8'))
    ```

    See kood logib blobi üksikasjad vahetult enne selle kirjutamist ja laadib seejärel blobi sisu uue blobi sisuna üles.

1. Käivita Functions rakendus. Väljundis näed, kuidas kõigi GPS-sündmuste jaoks blobe kirjutatakse:

    ```output
    [2021-05-21T01:31:14.325Z] Python EventHub trigger processed an event: {"gps": {"lat": 47.73092, "lon": -122.26206}}
    ...
    [2021-05-21T01:31:14.351Z] Writing blob to gps-sensor/4b6089fe-ba8d-11eb-bc7b-1e00621e3648.json - {'device_id': 'gps-sensor', 'timestamp': '2021-05-21T00:57:53.878Z', 'gps': {'lat': 47.73092, 'lon': -122.26206}}
    ```

    > 💁 Veendu, et sa ei käivita samal ajal IoT Hubi sündmuste jälgimise tööriista.

> 💁 Selle koodi leiad kaustast [code/functions](../../../../../3-transport/lessons/2-store-location-data/code/functions) .

### Ülesanne – üles laaditud blobide kontrollimine

1. Loodud blobide vaatamiseks saad kasutada kas tööriista [Azure Storage Explorer](https://azure.microsoft.com/features/storage-explorer/?WT.mc_id=academic-17441-jabenn), mis on tasuta tööriist salvestuskontode vaatamiseks ja haldamiseks, või käsurida.

    1. Käsurea kasutamiseks vajad esmalt kontovõtit. Käivita võtme hankimiseks järgmine käsk:

        ```sh
        az storage account keys list --output table \
                                     --account-name <storage_name>
        ```

        Asenda `<storage_name>` salvestuskonto nimega.

        Copy the value of `key1`.

    1. Run the following command to list the blobs in the container:

        ```sh
        az storage blob list --container-name gps-data \
                             --output table \
                             --account-name <storage_name> \
                             --account-key <key1>
        ```

        Asenda `<storage_name>` salvestuskonto nimega ja `<key1>` väärtusega `key1` , mille kopeerisid eelmises etapis.

        This will list out all the blobs in the container:

        ```output
        Name                                                  Blob Type    Blob Tier    Length    Content Type              Last Modified              Snapshot
        ----------------------------------------------------  -----------  -----------  --------  ------------------------  -------------------------  ----------
        gps-sensor/1810d55e-b9cf-11eb-9f5b-1e00621e3648.json  BlockBlob    Hot          45        application/octet-stream  2021-05-21T00:54:27+00:00
        gps-sensor/18293e46-b9cf-11eb-9f5b-1e00621e3648.json  BlockBlob    Hot          45        application/octet-stream  2021-05-21T00:54:28+00:00
        gps-sensor/1844549c-b9cf-11eb-9f5b-1e00621e3648.json  BlockBlob    Hot          45        application/octet-stream  2021-05-21T00:54:28+00:00
        gps-sensor/1894d714-b9cf-11eb-9f5b-1e00621e3648.json  BlockBlob    Hot          45        application/octet-stream  2021-05-21T00:54:28+00:00
        ```

    1. Laadi üks blobidest alla järgmise käsuga:

        ```sh
        az storage blob download --container-name gps-data \
                                 --account-name <storage_name> \
                                 --account-key <key1> \
                                 --name <blob_name> \
                                 --file <file_name>
        ```

        Asenda `<storage_name>` salvestuskonto nimega ja `<key1>` väärtusega `key1` , mille kopeerisid eelmises etapis.

        Replace `<blob_name>` with the full name from the `Name` column of the output of the last step, including the folder name. Replace `<file_name>` with the name of a local file to save the blob to.

    Once downloaded, you can open the JSON file in VS Code, and you will see the blob containing the GPS location details:

    ```json
    {"device_id": "gps-sensor", "timestamp": "2021-05-21T00:57:53.878Z", "gps": {"lat": 47.73092, "lon": -122.26206}}
    ```

### Ülesanne – Functions rakenduse pilve juurutamine

Nüüd, kui sinu funktsioonirakendus töötab, saad selle pilve juurutada.

1. Loo uus Azure Functions rakendus, kasutades varem loodud salvestuskontot. Pane sellele näiteks nimi `gps-sensor-` ja lisa lõppu kordumatu tunnus, näiteks juhuslikke sõnu või oma nimi.

    > ⚠️ Vajaduse korral vaata [Functions rakenduse loomise juhiseid projekti 2 õppetükist 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---create-the-cloud-resources) .

1. Laadi üles väärtused `IOT_HUB_CONNECTION_STRING` ja `STORAGE_CONNECTION_STRING` rakenduse sätetesse

    > ⚠️ Vajaduse korral vaata [rakenduse sätete üleslaadimise juhiseid projekti 2 õppetükist 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---upload-your-application-settings) .

1. Juuruta oma kohalik Functions rakendus pilve.

    > ⚠️ Vajaduse korral vaata [Functions rakenduse juurutamise juhiseid projekti 2 õppetükist 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---deploy-your-functions-app-to-the-cloud) .

---

## 🚀 Väljakutse

GPS-andmed ei ole täiesti täpsed ning tuvastatud asukoht võib eksida mõne meetri võrra või rohkemgi, eriti tunnelites ja kõrghoonetega piirkondades.

Mõtle, kuidas satelliitnavigatsioon sellest üle saab. Millised andmed on sinu navigatsiooniseadmel, et see saaks sinu asukohta täpsemalt ennustada?

## Loengujärgne viktoriin

[Loengujärgne viktoriin](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/24)

## Kordamine ja iseseisev õpe

* Loe struktureeritud andmete kohta [Wikipedias andmemudeli lehel](https://wikipedia.org/wiki/Data_model)
* Loe poolstruktureeritud andmete kohta [Wikipedias poolstruktureeritud andmete lehel](https://wikipedia.org/wiki/Semi-structured_data)
* Loe struktureerimata andmete kohta [Wikipedias struktureerimata andmete lehel](https://wikipedia.org/wiki/Unstructured_data)
* Loe Azure Storage’i ja eri salvestustüüpide kohta lisaks [Azure Storage’i dokumentatsioonist](https://docs.microsoft.com/azure/storage/?WT.mc_id=academic-17441-jabenn)

## Kodutöö

[Uuri funktsioonide sidumisi](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Lahtiütlus**:
See dokument on tõlgitud kasutades AI tõlketeenust [Co-op Translator](https://github.com/Azure/co-op-translator). Kuigi me püüdleme täpsuse poole, palun pange tähele, et automatiseeritud tõlgetes võib esineda vigu või ebatäpsusi. Originaaldokument selle emakeeles tuleks pidada autoriteetseks allikaks. Olulise teabe puhul soovitatakse kasutada professionaalset inimtõlget. Me ei vastuta selle tõlkega seotud eksimustest või valesti mõistmistest.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->