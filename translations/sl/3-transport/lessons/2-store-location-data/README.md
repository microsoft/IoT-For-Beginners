# Shranjevanje lokacijskih podatkov

![Pregledna sketchnote ilustracija te lekcije](../../../../../translated_images/sl/lesson-12.ca7f53039712a3ec.webp)

> Sketchnote je ustvarila [Nitya Narasimhan](https://github.com/nitya). Kliknite sliko za večjo različico.

## Kviz pred lekcijo

[Kviz pred lekcijo](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/23)

## Uvod

V prejšnji lekciji ste se naučili uporabljati senzor GPS za zajemanje lokacijskih podatkov. Če želimo te podatke uporabiti za prikaz lokacije tovornjaka, naloženega s hrano, in njegove poti, jih je treba poslati storitvi IoT v oblaku in nato nekam shraniti.

V tej lekciji boste spoznali različne načine shranjevanja podatkov IoT in se naučili shranjevati podatke iz storitve IoT s pomočjo brezstrežniške kode.

V tej lekciji bomo obravnavali:

* [strukturirane in nestrukturirane podatke](#structured-and-unstructured-data)
* [pošiljanje podatkov GPS v IoT Hub](#send-gps-data-to-an-iot-hub)
* [vroče, tople in hladne poti](#hot-warm-and-cold-paths)
* [obravnavo dogodkov GPS z brezstrežniško kodo](#handle-gps-events-using-serverless-code)
* [račune za shranjevanje Azure](#azure-storage-accounts)
* [povezovanje brezstrežniške kode s shrambo](#connect-your-serverless-code-to-storage)

## Strukturirani in nestrukturirani podatki

Računalniški sistemi obdelujejo podatke, ki so lahko najrazličnejših oblik in velikosti. Segajo od posameznih števil do velikih količin besedila, videoposnetkov in slik ter podatkov IoT. Podatke lahko običajno razdelimo v dve kategoriji – *strukturirane* podatke in *nestrukturirane* podatke.

* **Strukturirani podatki** so podatki z dobro določeno, togo strukturo, ki se ne spreminja in običajno ustreza podatkovnim tabelam z relacijami. Primer so osebni podatki, kot so ime, datum rojstva in naslov.

* **Nestrukturirani podatki** so podatki brez dobro določene, toge strukture, vključno s podatki, katerih struktura se lahko pogosto spreminja. Primer so dokumenti, kot so besedilni dokumenti ali preglednice.

✅ Malo raziščite: Se lahko spomnite še kakšnih primerov strukturiranih in nestrukturiranih podatkov?

> 💁 Obstajajo tudi polstrukturirani podatki, ki so strukturirani, vendar ne ustrezajo fiksnim podatkovnim tabelam

Podatki IoT običajno veljajo za nestrukturirane podatke.

Predstavljajte si, da bi vozni park velike komercialne kmetije opremili z napravami IoT. Za različne vrste vozil bi morda želeli uporabiti različne naprave. Na primer:

* Za kmetijska vozila, kot so traktorji, bi želeli podatke GPS, da bi zagotovili, da delajo na ustreznih poljih
* Za dostavne tovornjake, ki prevažajo hrano v skladišča, bi poleg podatkov GPS želeli tudi podatke o hitrosti in pospešku, da bi zagotovili varno vožnjo, ter podatke o identiteti voznika in začetku/ter koncu vožnje, da bi zagotovili skladnost z lokalnimi predpisi o delovnem času
* Za hladilne tovornjake bi želeli tudi podatke o temperaturi, da se hrana med prevozom ne bi preveč segrela ali ohladila in pokvarila

Ti podatki se lahko nenehno spreminjajo. Če je na primer naprava IoT v kabini tovornjaka, se lahko podatki, ki jih pošilja, spreminjajo ob menjavi prikolice. Temperaturne podatke bi na primer pošiljala le ob uporabi hladilne prikolice.

✅ Katere druge podatke IoT bi lahko zajemali? Razmislite o vrstah tovora, ki ga lahko prevažajo tovornjaki, pa tudi o podatkih o vzdrževanju.

Ti podatki se razlikujejo od vozila do vozila, vendar se vsi pošiljajo isti storitvi IoT v obdelavo. Storitev IoT mora znati obdelovati te nestrukturirane podatke in jih shraniti tako, da jih je mogoče iskati ali analizirati, hkrati pa podpirati različne strukture podatkov.

### Shramba SQL in NoSQL

Podatkovne zbirke so storitve, ki omogočajo shranjevanje in poizvedovanje po podatkih. Poznamo dve vrsti podatkovnih zbirk – SQL in NoSQL.

#### Podatkovne zbirke SQL

Prve podatkovne zbirke so bile relacijski sistemi za upravljanje podatkovnih zbirk (RDBMS), oziroma relacijske podatkovne zbirke. Znane so tudi kot podatkovne zbirke SQL, po jeziku Structured Query Language (SQL) ki se uporablja za njihovo upravljanje ter dodajanje, odstranjevanje, posodabljanje ali poizvedovanje po podatkih. Te podatkovne zbirke imajo shemo – dobro določen nabor podatkovnih tabel, podobno kot preglednica. Vsaka tabela ima več poimenovanih stolpcev. Ko vstavite podatke, v tabelo dodate vrstico in vrednosti vnesete v posamezne stolpce. Tako so podatki shranjeni v zelo togi strukturi – stolpce sicer lahko pustite prazne, če pa želite dodati nov stolpec, morate to storiti v podatkovni zbirki in določiti vrednosti za obstoječe vrstice. Te podatkovne zbirke so relacijske, saj je lahko ena tabela povezana z drugo.

![Relacijska podatkovna zbirka, v kateri je ID v tabeli User povezan s stolpcem ID-ja uporabnika v tabeli purchases, ID v tabeli products pa z ID-jem izdelka v tabeli purchases](../../../../../translated_images/sl/sql-database.be160f12bfccefd3.webp)

Če bi na primer osebne podatke uporabnikov shranili v tabelo, bi imel vsak uporabnik neko enolično interno ID-številko, ki bi bila v vrstici tabele z njegovim imenom in naslovom. Če bi nato želeli shraniti še druge podatke o tem uporabniku, na primer njegove nakupe, bi v novi tabeli dodali stolpec z ID-jem uporabnika. Ko poiščete uporabnika, lahko njegov ID uporabite za pridobitev osebnih podatkov iz ene tabele in podatkov o nakupih iz druge.

Podatkovne zbirke SQL so idealne za shranjevanje strukturiranih podatkov in za primere, ko želite zagotoviti, da se podatki ujemajo z vašo shemo.

✅ Če še niste uporabljali SQL, si vzemite trenutek in preberite več o njem na strani [SQL v Wikipediji](https://wikipedia.org/wiki/SQL).

Nekatere znane podatkovne zbirke SQL so Microsoft SQL Server, MySQL in PostgreSQL.

✅ Malo raziščite: Preberite več o nekaterih od teh podatkovnih zbirk SQL in njihovih zmogljivostih.

#### Podatkovne zbirke NoSQL

Podatkovne zbirke NoSQL se tako imenujejo, ker nimajo enako toge strukture kot podatkovne zbirke SQL. Znane so tudi kot dokumentne podatkovne zbirke, saj lahko shranjujejo nestrukturirane podatke, na primer dokumente.

> 💁 Kljub imenu nekatere podatkovne zbirke NoSQL omogočajo uporabo SQL za poizvedovanje po podatkih.

![Dokumenti v mapah v podatkovni zbirki NoSQL](../../../../../translated_images/sl/noqsl-database.62d24ccf5b73f60d.webp)

Podatkovne zbirke NoSQL nimajo vnaprej določene sheme, ki bi omejevala način shranjevanja podatkov. Namesto tega lahko vanje vstavite poljubne nestrukturirane podatke, običajno v obliki dokumentov JSON. Te dokumente je mogoče urediti v mape, podobno kot datoteke v računalniku. Dokumenti imajo lahko različna polja – če bi na primer shranjevali podatke IoT s kmetijskih vozil, bi nekateri lahko vsebovali polja s podatki merilnika pospeška in hitrosti, drugi pa podatke o temperaturi v prikolici. Če bi dodali nov tip tovornjaka, na primer tovornjak z vgrajenimi tehtnicami za spremljanje teže prepeljanih pridelkov, bi lahko naprava IoT dodala to novo polje, podatke pa bi lahko shranili brez kakršnih koli sprememb podatkovne zbirke.

Nekatere znane podatkovne zbirke NoSQL so Azure CosmosDB, MongoDB in CouchDB.

✅ Malo raziščite: Preberite več o nekaterih od teh podatkovnih zbirk NoSQL in njihovih zmogljivostih.

V tej lekciji boste za shranjevanje podatkov IoT uporabljali shrambo NoSQL.

## Pošiljanje podatkov GPS v IoT Hub

V prejšnji lekciji ste zajeli podatke GPS s senzorjem GPS, povezanim z napravo IoT. Če želite te podatke IoT shraniti v oblaku, jih morate poslati storitvi IoT. Tudi tokrat boste uporabljali Azure IoT Hub, isto storitev IoT v oblaku, kot ste jo uporabljali v prejšnjem projektu.

![Pošiljanje telemetrije GPS iz naprave IoT v IoT Hub](../../../../../translated_images/sl/gps-telemetry-iot-hub.8115335d51cd2c12.webp)

### Naloga – pošljite podatke GPS v IoT Hub

1. Ustvarite nov IoT Hub z uporabo brezplačne ravni.

    > ⚠️ Po potrebi si lahko ogledate [navodila za ustvarjanje IoT Hub v 4. lekciji 2. projekta](../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/README.md#create-an-iot-service-in-the-cloud) .

    Ustvarite novo skupino virov. Novo skupino virov poimenujte `gps-sensor`, novi IoT Hub pa dajte enolično ime na podlagi `gps-sensor`, na primer `gps-sensor-<your name>`.

    > 💁 Če še vedno imate IoT Hub iz prejšnjega projekta, ga lahko znova uporabite. Pri ustvarjanju drugih storitev uporabite ime tega IoT Hub in skupine virov, v kateri je.

1. V IoT Hub dodajte novo napravo. Poimenujte jo `gps-sensor`. Pridobite povezovalni niz naprave.

1. Posodobite kodo naprave tako, da bo podatke GPS pošiljala v novi IoT Hub z uporabo povezovalnega niza naprave iz prejšnjega koraka.

    > ⚠️ Po potrebi si lahko ogledate [navodila za povezavo naprave z IoT v 4. lekciji 2. projekta](../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/README.md#connect-your-device-to-the-iot-service) .

1. Podatke GPS pošljite v obliki JSON po naslednjem formatu:

    ```json
    {
        "gps" :
        {
            "lat" : <latitude>,
            "lon" : <longitude>
        }
    }
    ```

1. Podatke GPS pošiljajte vsako minuto, da ne porabite dnevne kvote sporočil.

Če uporabljate Wio Terminal, ne pozabite dodati vseh potrebnih knjižnic in nastaviti časa s strežnikom NTP. Pred pošiljanjem lokacije GPS mora koda prebrati tudi vse podatke iz zaporednih vrat; uporabite obstoječo kodo iz prejšnje lekcije. Za sestavo dokumenta JSON uporabite naslednjo kodo:

```cpp
DynamicJsonDocument doc(1024);
doc["gps"]["lat"] = gps.location.lat();
doc["gps"]["lon"] = gps.location.lng();
```

Če uporabljate navidezno napravo IoT, ne pozabite namestiti vseh potrebnih knjižnic z uporabo navideznega okolja.

Za Raspberry Pi in navidezno napravo IoT uporabite obstoječo kodo iz prejšnje lekcije za pridobitev vrednosti zemljepisne širine in dolžine, nato pa jih pošljite v pravilni obliki JSON z naslednjo kodo:

```python
message_json = { "gps" : { "lat":lat, "lon":lon } }
print("Sending telemetry", message_json)
message = Message(json.dumps(message_json))
```

> 💁 To kodo najdete v mapi [code/wio-terminal](../../../../../3-transport/lessons/2-store-location-data/code/wio-terminal), [code/pi](../../../../../3-transport/lessons/2-store-location-data/code/pi) ali [code/virtual-device](../../../../../3-transport/lessons/2-store-location-data/code/virtual-device) .

Zaženite kodo naprave in preverite, ali sporočila prihajajo v IoT Hub, tako da uporabite ukaz `az iot hub monitor-events` CLI.

## Vroče, tople in hladne poti

Podatki, ki se pretakajo iz naprave IoT v oblak, niso vedno obdelani sproti. Nekatere podatke je treba obdelati v realnem času, druge je mogoče obdelati nekoliko pozneje, tretje pa precej pozneje. Pretakanje podatkov do različnih storitev, ki jih obdelujejo ob različnih časih, imenujemo vroča, topla in hladna pot.

### Vroča pot

Vroča pot se nanaša na podatke, ki jih je treba obdelati v realnem času ali skoraj v realnem času. Podatke vroče poti bi uporabili za opozorila, na primer za obvestilo, da se vozilo približuje skladišču ali da je temperatura v hladilnem tovornjaku previsoka.

Za uporabo podatkov vroče poti bi se vaša koda odzvala na dogodke takoj, ko jih prejmejo storitve v oblaku.

### Topla pot

Topla pot se nanaša na podatke, ki jih je mogoče obdelati kmalu po prejemu, na primer za poročanje ali kratkoročno analitiko. Podatke tople poti bi uporabili za dnevna poročila o prevoženi razdalji vozil na podlagi podatkov, zbranih prejšnji dan.

Podatki tople poti se po prejemu shranijo v storitvi v oblaku, in sicer v neki vrsti shrambe, do katere je mogoče hitro dostopati.

### Hladna pot

Hladna pot se nanaša na zgodovinske podatke, ki se dolgoročno shranjujejo za obdelavo po potrebi. Hladno pot bi lahko na primer uporabili za pripravo letnih poročil o prevoženi razdalji vozil ali za analizo poti z namenom iskanja najprimernejše poti in zmanjšanja stroškov goriva.

Podatki hladne poti se shranjujejo v podatkovnih skladiščih – podatkovnih zbirkah, zasnovanih za shranjevanje velikih količin podatkov, ki se nikoli ne spremenijo in jih je mogoče hitro ter preprosto poizvedovati. V aplikaciji v oblaku bi običajno imeli redno opravilo, ki bi se izvajalo ob določenem času vsak dan, teden ali mesec ter podatke iz shrambe tople poti prenašalo v podatkovno skladišče.

✅ Razmislite o podatkih, ki ste jih do zdaj zajeli v teh lekcijah. Ali gre za podatke vroče, tople ali hladne poti?

## Obravnava dogodkov GPS z brezstrežniško kodo

Ko podatki začnejo pritekati v vaš IoT Hub, lahko napišete brezstrežniško kodo, ki posluša dogodke, objavljene na končni točki, združljivi z Event Hub. To je topla pot – ti podatki bodo shranjeni in uporabljeni v naslednji lekciji za poročanje o poti.

![Pošiljanje telemetrije GPS iz naprave IoT v IoT Hub in nato prek sprožilca Event Hub v Azure Functions](../../../../../translated_images/sl/gps-telemetry-iot-hub-functions.24d3fa5592455e9f.webp)

### Naloga – obravnava dogodkov GPS z brezstrežniško kodo

1. S pomočjo Azure Functions CLI ustvarite aplikacijo Azure Functions. Uporabite izvajalno okolje Python in jo ustvarite v mapi z imenom `gps-trigger`, za ime projekta aplikacije Functions pa uporabite isto ime. Ustvarite tudi navidezno okolje za njeno uporabo.

    > ⚠️ Po potrebi si lahko ogledate [navodila za ustvarjanje projekta Azure Functions v 5. lekciji 2. projekta](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#create-a-serverless-application) .

1. Dodajte sprožilec dogodkov IoT Hub, ki uporablja končno točko IoT Hub, združljivo z Event Hub.

    > ⚠️ Po potrebi si lahko ogledate [navodila za ustvarjanje sprožilca dogodkov IoT Hub v 5. lekciji 2. projekta](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#create-an-iot-hub-event-trigger) .

1. Nastavite povezovalni niz končne točke Event Hub, združljive z IoT Hub, v datoteki `local.settings.json` in uporabite ključ za ta vnos v datoteki `function.json` .

1. Kot lokalni emulator shrambe uporabite aplikacijo Azurite.

1. Zaženite aplikacijo Functions in preverite, ali prejema dogodke iz naprave GPS. Prepričajte se, da naprava IoT prav tako deluje in pošilja podatke GPS.

    ```output
    Python EventHub trigger processed an event: {"gps": {"lat": 47.73481, "lon": -122.25701}}
    ```

## Računi za shrambo Azure

![Logotip Azure Storage](../../../../../translated_images/sl/azure-storage-logo.605c0f602c640d48.webp)

Azure Storage Accounts je večnamenska storitev za shranjevanje, v kateri lahko podatke shranjujete na različne načine. Hkrati lahko podatke shranjujete kot blob-e, v čakalne vrste, tabele ali datoteke.

### Shramba blobov

Beseda *Blob* pomeni velike binarne objekte, vendar se je uveljavila kot izraz za vse nestrukturirane podatke. V shrambi blobov lahko shranite poljubne podatke, od dokumentov JSON s podatki IoT do slikovnih in filmskih datotek. Shramba blobov uporablja koncept *vsebnikov*, z imenom vsebniki, v katere lahko shranjujete podatke, podobno kot v tabele v relacijski zbirki podatkov. Ti vsebniki lahko vsebujejo eno ali več map za shranjevanje blobov, vsaka mapa pa lahko vsebuje druge mape, podobno kot so datoteke shranjene na trdem disku računalnika.

V tej lekciji boste za shranjevanje podatkov IoT uporabili shrambo blobov.

✅ Raziščite: Preberite več o [Azure Blob Storage](https://docs.microsoft.com/azure/storage/blobs/storage-blobs-overview?WT.mc_id=academic-17441-jabenn)

### Shramba tabel

Shramba tabel omogoča shranjevanje delno strukturiranih podatkov. Shramba tabel je pravzaprav zbirka podatkov NoSQL, zato vnaprej ne zahteva določene množice tabel, vendar je zasnovana za shranjevanje podatkov v eni ali več tabelah, pri čemer so za določanje posameznih vrstic uporabljeni enolični ključi.

✅ Raziščite: Preberite več o [Azure Table Storage](https://docs.microsoft.com/azure/storage/tables/table-storage-overview?WT.mc_id=academic-17441-jabenn)

### Shramba čakalnih vrst

Shramba čakalnih vrst omogoča shranjevanje sporočil velikosti do 64 KB v čakalni vrsti. Sporočila lahko dodajate na konec čakalne vrste in jih berete z začetka. Čakalne vrste shranjujejo sporočila za nedoločen čas, dokler je na voljo prostor za shranjevanje, zato omogočajo dolgotrajno hrambo sporočil, ki jih lahko preberete, ko jih potrebujete. Če bi na primer želeli enkrat mesečno zagnati opravilo za obdelavo podatkov GPS, bi lahko vsak dan en mesec dodajali sporočila v čakalno vrsto, nato pa ob koncu meseca obdelali vsa sporočila iz nje.

✅ Raziščite: Preberite več o [Azure Queue Storage](https://docs.microsoft.com/azure/storage/queues/storage-queues-introduction?WT.mc_id=academic-17441-jabenn)

### Shramba datotek

Shramba datotek omogoča shranjevanje datotek v oblaku, z njo pa se lahko povežejo poljubne aplikacije ali naprave prek industrijskih standardnih protokolov. Datoteke lahko zapišete v shrambo datotek in jo nato priklopite kot pogon v računalniku PC ali Mac.

✅ Raziščite: Preberite več o [Azure File Storage](https://docs.microsoft.com/azure/storage/files/storage-files-introduction?WT.mc_id=academic-17441-jabenn)

## Povežite kodo brez strežnika s shrambo

Aplikacija funkcij se mora zdaj povezati s shrambo blobov, da vanjo shrani sporočila iz središča IoT Hub. To lahko naredite na dva načina:

* V kodi funkcije se povežite s shrambo blobov s pomočjo kompleta SDK za Python za shrambo blobov in podatke zapišite kot blobe
* Uporabite izhodno vezavo funkcije, da povežete vrnjeno vrednost funkcije s shrambo blobov in samodejno shranite blob

V tej lekciji boste s kompletom SDK za Python spoznali delo s shrambo blobov.

![Pošiljanje telemetrijskih podatkov GPS iz naprave IoT v središče IoT Hub, nato v Azure Functions prek sprožilca event hub, nato pa shranjevanje v shrambo blobov](../../../../../translated_images/sl/save-telemetry-to-storage-from-functions.ed3b1820980097f1.webp)

Podatki bodo shranjeni kot blob JSON v tej obliki:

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

### Naloga – povežite kodo brez strežnika s shrambo

1. Ustvarite račun Azure Storage. Poimenujte ga na primer `gps<your name>`.

    > ⚠️ Po potrebi si lahko ogledate [navodila za ustvarjanje računa za shrambo iz projekta 2, lekcije 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---create-the-cloud-resources)  če jih potrebujete.

    Če imate še vedno račun za shrambo iz prejšnjega projekta, ga lahko znova uporabite.

    > 💁 Isti račun za shrambo boste lahko pozneje v tej lekciji uporabili tudi za uvedbo aplikacije Azure Functions.

1. Zaženite ta ukaz, da pridobite povezovalni niz za račun za shrambo:

    ```sh
    az storage account show-connection-string --output table \
                                              --name <storage_name>
    ```

    Zamenjajte `<storage_name>` z imenom računa za shrambo, ki ste ga ustvarili v prejšnjem koraku.

1. Dodajte nov vnos v datoteko `local.settings.json` za povezovalni niz računa za shrambo in uporabite vrednost iz prejšnjega koraka. Poimenujte ga `STORAGE_CONNECTION_STRING`

1. V datoteko `requirements.txt` dodajte naslednje za namestitev paketov Azure Storage za Pip:

    ```sh
    azure-storage-blob
    ```

    Namestite pakete iz te datoteke v svoje navidezno okolje.

    > If you get an error, then upgrade your Pip version in your virtual environment to the latest version with the following command, then try again:
    >
    > ```sh
    > pip install --upgrade pip
    > ```

1. V datoteko `__init__.py` za `iot-hub-trigger`dodajte naslednje stavke za uvoz:

    ```python
    import json
    import os
    import uuid
    from azure.storage.blob import BlobServiceClient, PublicAccess
    ```

    Modul `json` system bo uporabljen za branje in zapisovanje JSON, modul `os` system bo uporabljen za branje povezovalnega niza, modul `uuid` system pa bo uporabljen za ustvarjanje enoličnega ID-ja za odčitek GPS.

    The `azure.storage.blob` package contains the Python SDK to work with blob storage.

1. Pred metodo `main` dodajte naslednjo pomožno funkcijo:

    ```python
    def get_or_create_container(name):
        connection_str = os.environ['STORAGE_CONNECTION_STRING']
        blob_service_client = BlobServiceClient.from_connection_string(connection_str)
    
        for container in blob_service_client.list_containers():
            if container.name == name:
                return blob_service_client.get_container_client(container.name)
        
        return blob_service_client.create_container(name, public_access=PublicAccess.Container)
    ```

    SDK za blob-e v Pythonu nima pomožne metode za ustvarjanje vsebnika, če ta še ne obstaja. Ta koda bo naložila povezovalni niz iz datoteke `local.settings.json` , (ali iz nastavitev aplikacije po uvedbi v oblak), nato pa bo iz njega ustvarila razred `BlobServiceClient` za interakcijo z računom za shrambo blobov. Nato pregleda vse vsebnike v računu za shrambo blobov in poišče tistega z navedenim imenom. Če ga najde, vrne razred `ContainerClient` za interakcijo z vsebnikom in ustvarjanje blobov. Če ga ne najde, ustvari vsebnik in vrne odjemalca za novi vsebnik.

    When the new container is created, public access is granted to query the blobs in the container. This will be used in the next lesson to visualize the GPS data on a map.

1. Za razliko od podatkov o vlažnosti tal želimo s to kodo shraniti vsak dogodek, zato dodajte naslednjo kodo znotraj zanke `for event in events:` v funkciji `main` , pod stavkom `logging` :

    ```python
    device_id = event.iothub_metadata['connection-device-id']
    blob_name = f'{device_id}/{str(uuid.uuid1())}.json'
    ```

    Ta koda pridobi ID naprave iz metapodatkov dogodka in ga uporabi za ustvarjanje imena bloba. Blobe je mogoče shranjevati v mape; ID naprave bo uporabljen kot ime mape, tako da bodo vsi dogodki GPS posamezne naprave v isti mapi. Ime bloba je sestavljeno iz te mape in imena dokumenta, ločenih s poševnicami naprej, podobno kot poti v sistemih Linux in macOS (pa tudi v sistemu Windows, le da ta uporablja poševnice nazaj). Ime dokumenta je enolični ID, ustvarjen z uporabo modula za Python `uuid` , vrsta datoteke pa je `json`.

    For example, for the `gps-sensor` device ID, the blob name might be `gps-sensor/a9487ac2-b9cf-11eb-b5cd-1e00621e3648.json`.

1. Spodaj dodajte to kodo:

    ```python
    container_client = get_or_create_container('gps-data')
    blob = container_client.get_blob_client(blob_name)
    ```

    Ta koda pridobi odjemalca vsebnika s pomočjo pomožnega razreda `get_or_create_container` in nato z uporabo imena bloba pridobi objekt odjemalca bloba. Ti odjemalci blobov se lahko nanašajo na obstoječe blobe ali, kot v tem primeru, na nov blob.

1. Za tem dodajte naslednjo kodo:

    ```python
    event_body = json.loads(event.get_body().decode('utf-8'))
    blob_body = {
        'device_id' : device_id,
        'timestamp' : event.iothub_metadata['enqueuedtime'],
        'gps': event_body['gps']
    }
    ```

    S tem sestavite telo bloba, ki bo zapisan v shrambo blobov. Gre za dokument JSON, ki vsebuje ID naprave, čas pošiljanja telemetrije v središče IoT Hub in koordinate GPS iz telemetrije.

    > 💁 It is important to use the enqueued time of the message as opposed to the current time to get the time that the message was sent. It could be sitting on the hub for a while before being picked up if the Functions App is not running.

1. Pod to kodo dodajte naslednje:

    ```python
    logging.info(f'Writing blob to {blob_name} - {blob_body}')
    blob.upload_blob(json.dumps(blob_body).encode('utf-8'))
    ```

    Ta koda zabeleži, da bo blob zapisan, skupaj z njegovimi podrobnostmi, nato pa naloži telo bloba kot vsebino novega bloba.

1. Zaženite aplikacijo Functions. V izpisu boste videli, da se zapisujejo blobi za vse dogodke GPS:

    ```output
    [2021-05-21T01:31:14.325Z] Python EventHub trigger processed an event: {"gps": {"lat": 47.73092, "lon": -122.26206}}
    ...
    [2021-05-21T01:31:14.351Z] Writing blob to gps-sensor/4b6089fe-ba8d-11eb-bc7b-1e00621e3648.json - {'device_id': 'gps-sensor', 'timestamp': '2021-05-21T00:57:53.878Z', 'gps': {'lat': 47.73092, 'lon': -122.26206}}
    ```

    > 💁 Pazite, da hkrati ne izvajate nadzornika dogodkov središča IoT Hub.

> 💁 To kodo najdete v mapi [code/functions](../../../../../3-transport/lessons/2-store-location-data/code/functions) .

### Naloga – preverite naložene blobe

1. Ustvarjene blobe si lahko ogledate z orodjem [Azure Storage Explorer](https://azure.microsoft.com/features/storage-explorer/?WT.mc_id=academic-17441-jabenn), brezplačnim orodjem za ogled in upravljanje računov za shrambo, ali pa prek vmesnika ukazne vrstice.

    1. Če želite uporabiti vmesnik ukazne vrstice, boste najprej potrebovali ključ računa. Zaženite naslednji ukaz, da ga pridobite:

        ```sh
        az storage account keys list --output table \
                                     --account-name <storage_name>
        ```

        Zamenjajte `<storage_name>` z imenom računa za shrambo.

        Copy the value of `key1`.

    1. Run the following command to list the blobs in the container:

        ```sh
        az storage blob list --container-name gps-data \
                             --output table \
                             --account-name <storage_name> \
                             --account-key <key1>
        ```

        Zamenjajte `<storage_name>` z imenom računa za shrambo, `<key1>` z vrednostjo `key1` , ki ste jo kopirali v zadnjem koraku.

        This will list out all the blobs in the container:

        ```output
        Name                                                  Blob Type    Blob Tier    Length    Content Type              Last Modified              Snapshot
        ----------------------------------------------------  -----------  -----------  --------  ------------------------  -------------------------  ----------
        gps-sensor/1810d55e-b9cf-11eb-9f5b-1e00621e3648.json  BlockBlob    Hot          45        application/octet-stream  2021-05-21T00:54:27+00:00
        gps-sensor/18293e46-b9cf-11eb-9f5b-1e00621e3648.json  BlockBlob    Hot          45        application/octet-stream  2021-05-21T00:54:28+00:00
        gps-sensor/1844549c-b9cf-11eb-9f5b-1e00621e3648.json  BlockBlob    Hot          45        application/octet-stream  2021-05-21T00:54:28+00:00
        gps-sensor/1894d714-b9cf-11eb-9f5b-1e00621e3648.json  BlockBlob    Hot          45        application/octet-stream  2021-05-21T00:54:28+00:00
        ```

    1. Prenesite enega od blobov z naslednjim ukazom:

        ```sh
        az storage blob download --container-name gps-data \
                                 --account-name <storage_name> \
                                 --account-key <key1> \
                                 --name <blob_name> \
                                 --file <file_name>
        ```

        Zamenjajte `<storage_name>` z imenom računa za shrambo, `<key1>` z vrednostjo `key1` , ki ste jo kopirali v prejšnjem koraku.

        Replace `<blob_name>` with the full name from the `Name` column of the output of the last step, including the folder name. Replace `<file_name>` with the name of a local file to save the blob to.

    Once downloaded, you can open the JSON file in VS Code, and you will see the blob containing the GPS location details:

    ```json
    {"device_id": "gps-sensor", "timestamp": "2021-05-21T00:57:53.878Z", "gps": {"lat": 47.73092, "lon": -122.26206}}
    ```

### Naloga – uvedite aplikacijo Functions v oblak

Zdaj, ko aplikacija Functions deluje, jo lahko uvedete v oblak.

1. Ustvarite novo aplikacijo Azure Functions z računom za shrambo, ki ste ga ustvarili prej. Poimenujte jo na primer `gps-sensor-` in na koncu dodajte enolični identifikator, na primer nekaj naključnih besed ali svoje ime.

    > ⚠️ Po potrebi si lahko ogledate [navodila za ustvarjanje aplikacije Functions iz projekta 2, lekcije 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---create-the-cloud-resources) če jih potrebujete.

1. Naložite vrednosti `IOT_HUB_CONNECTION_STRING` in `STORAGE_CONNECTION_STRING` v nastavitve aplikacije.

    > ⚠️ Po potrebi si lahko ogledate [navodila za nalaganje nastavitev aplikacije iz projekta 2, lekcije 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---upload-your-application-settings) če jih potrebujete.

1. Uvedite lokalno aplikacijo Functions v oblak.

    > ⚠️ Po potrebi si lahko ogledate [navodila za uvedbo aplikacije Functions iz projekta 2, lekcije 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---deploy-your-functions-app-to-the-cloud) če jih potrebujete.

---

## 🚀 Izziv

Podatki GPS niso povsem natančni, zaznane lokacije pa lahko odstopajo za nekaj metrov ali še več, zlasti v predorih in na območjih z visokimi stavbami.

Razmislite, kako bi lahko satelitska navigacija to težavo odpravila. Katere podatke ima vaš satelitski navigacijski sistem, ki bi mu omogočili natančnejše napovedi vaše lokacije?

## Preverjanje znanja po predavanju

[Preverjanje znanja po predavanju](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/24)

## Ponovitev in samostojno učenje

* Preberite o strukturiranih podatkih na strani [Podatkovni model na Wikipediji](https://wikipedia.org/wiki/Data_model)
* Preberite o delno strukturiranih podatkih na strani [Delno strukturirani podatki na Wikipediji](https://wikipedia.org/wiki/Semi-structured_data)
* Preberite o nestrukturiranih podatkih na strani [Nestrukturirani podatki na Wikipediji](https://wikipedia.org/wiki/Unstructured_data)
* Več o shrambi Azure Storage in različnih vrstah shrambe preberite v dokumentaciji [Azure Storage](https://docs.microsoft.com/azure/storage/?WT.mc_id=academic-17441-jabenn)

## Naloga

[Raziščite vezave funkcij](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Omejitev odgovornosti**:
Ta dokument je bil preveden z uporabo AI prevajalske storitve [Co-op Translator](https://github.com/Azure/co-op-translator). Čeprav si prizadevamo za natančnost, vas prosimo, da upoštevate, da avtomatizirani prevodi lahko vsebujejo napake ali netočnosti. Izvirni dokument v njegovem izvirnem jeziku je treba obravnavati kot avtoritativni vir. Za kritične informacije je priporočljiv strokovni človeški prevod. Ne odgovarjamo za morebitna nesporazume ali napačne interpretacije, ki izhajajo iz uporabe tega prevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->