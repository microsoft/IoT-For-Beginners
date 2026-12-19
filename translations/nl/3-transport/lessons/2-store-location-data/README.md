# Locatiegegevens opslaan

![Een sketchnote-overzicht van deze les](../../../../../translated_images/nl/lesson-12.ca7f53039712a3ec.webp)

> Sketchnote door [Nitya Narasimhan](https://github.com/nitya). Klik op de afbeelding voor een grotere versie.

## Quiz voorafgaand aan de les

[Quiz voorafgaand aan de les](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/23)

## Inleiding

In de vorige les heb je geleerd hoe je een GPS-sensor gebruikt om locatiegegevens vast te leggen. Om deze gegevens te gebruiken voor een visualisatie van de locatie van een vrachtwagen vol voedsel en de bijbehorende route, moeten ze naar een IoT-service in de cloud worden verzonden en ergens worden opgeslagen.

In deze les leer je over de verschillende manieren om IoT-gegevens op te slaan en hoe je gegevens van je IoT-service opslaat met serverloze code.

In deze les behandelen we:

* [Gestructureerde en ongestructureerde gegevens](#structured-and-unstructured-data)
* [GPS-gegevens naar een IoT Hub verzenden](#send-gps-data-to-an-iot-hub)
* [Hot-, warm- en cold paths](#hot-warm-and-cold-paths)
* [GPS-gebeurtenissen verwerken met serverloze code](#handle-gps-events-using-serverless-code)
* [Azure Storage-accounts](#azure-storage-accounts)
* [Je serverloze code met opslag verbinden](#connect-your-serverless-code-to-storage)

## Gestructureerde en ongestructureerde gegevens

Computersystemen verwerken gegevens, en die gegevens kunnen allerlei vormen en groottes hebben. Ze kunnen variëren van losse getallen tot grote hoeveelheden tekst, video's en afbeeldingen, en IoT-gegevens. Gegevens kunnen doorgaans worden onderverdeeld in een van twee categorieën: *gestructureerde* gegevens en *ongestructureerde* gegevens.

* **Gestructureerde gegevens** zijn gegevens met een goed gedefinieerde, vaste structuur die niet verandert en doorgaans overeenkomt met gegevenstabellen met onderlinge relaties. Een voorbeeld zijn de gegevens van een persoon, zoals naam, geboortedatum en adres.

* **Ongestructureerde gegevens** zijn gegevens zonder een goed gedefinieerde, vaste structuur, waaronder gegevens waarvan de structuur vaak kan veranderen. Een voorbeeld zijn documenten, zoals tekstdocumenten of spreadsheets.

✅ Doe wat onderzoek: kun je nog andere voorbeelden bedenken van gestructureerde en ongestructureerde gegevens?

> 💁 Er bestaan ook semi-gestructureerde gegevens: die zijn gestructureerd, maar passen niet in vaste gegevenstabellen

IoT-gegevens worden doorgaans beschouwd als ongestructureerde gegevens.

Stel dat je IoT-apparaten toevoegt aan een wagenpark van een grote commerciële boerderij. Misschien wil je verschillende apparaten gebruiken voor verschillende soorten voertuigen. Bijvoorbeeld:

* Voor landbouwvoertuigen zoals tractoren wil je GPS-gegevens gebruiken om te controleren of ze op de juiste velden werken
* Voor bestelwagens die voedsel naar magazijnen vervoeren, wil je naast GPS-gegevens ook snelheids- en acceleratiegegevens gebruiken om te controleren of de bestuurder veilig rijdt, en gegevens over de identiteit van de bestuurder en het begin en/einde van ritten om te controleren of de bestuurder zich aan de lokale regels voor werkuren houdt
* Voor gekoelde vrachtwagens wil je ook temperatuurgegevens gebruiken om ervoor te zorgen dat het voedsel onderweg niet te warm of te koud wordt en bederft

Deze gegevens kunnen voortdurend veranderen. Als het IoT-apparaat zich bijvoorbeeld in de cabine van een vrachtwagen bevindt, kunnen de verzonden gegevens veranderen wanneer de aanhanger wordt verwisseld. Zo worden er bijvoorbeeld alleen temperatuurgegevens verzonden wanneer er een gekoelde aanhanger wordt gebruikt.

✅ Welke andere IoT-gegevens zouden kunnen worden vastgelegd? Denk na over de soorten ladingen die vrachtwagens kunnen vervoeren en over onderhoudsgegevens.

Deze gegevens verschillen per voertuig, maar worden allemaal naar dezelfde IoT-service verzonden om te worden verwerkt. De IoT-service moet deze ongestructureerde gegevens kunnen verwerken en opslaan op een manier waarop ze kunnen worden doorzocht of geanalyseerd, en die tegelijkertijd met verschillende gegevensstructuren werkt.

### SQL- versus NoSQL-opslag

Databases zijn services waarmee je gegevens kunt opslaan en opvragen. Er zijn twee soorten databases: SQL en NoSQL

#### SQL-databases

De eerste databases waren relationele databasebeheersystemen (RDBMS), of relationele databases. Deze worden ook SQL-databases genoemd, naar de Structured Query Language (SQL) die wordt gebruikt om ermee te communiceren en gegevens toe te voegen, te verwijderen, bij te werken of op te vragen. Deze databases bestaan uit een schema: een goed gedefinieerde verzameling gegevenstabellen, vergelijkbaar met een spreadsheet. Elke tabel bevat meerdere benoemde kolommen. Wanneer je gegevens invoegt, voeg je een rij aan de tabel toe en plaats je waarden in de kolommen. Hierdoor blijven de gegevens in een zeer vaste structuur, hoewel je kolommen leeg kunt laten. Als je een nieuwe kolom wilt toevoegen, moet je dat in de database doen en waarden invullen voor de bestaande rijen. Deze databases zijn relationeel: de ene tabel kan een relatie hebben met een andere tabel.

![Een relationele database waarin de ID van de gebruikerstabel is gekoppeld aan de kolom met gebruikers-ID's in de aankooptabel, en de ID van de productentabel aan de product-ID in de aankooptabel](../../../../../translated_images/nl/sql-database.be160f12bfccefd3.webp)

Als je bijvoorbeeld de persoonlijke gegevens van gebruikers in een tabel opslaat, heeft elke gebruiker een unieke interne ID die wordt gebruikt in een rij met de naam en het adres van de gebruiker. Als je vervolgens andere gegevens over die gebruiker wilt opslaan, zoals aankopen, gebruik je in een andere tabel een kolom voor de ID van die gebruiker. Wanneer je een gebruiker opzoekt, kun je diens ID gebruiken om de persoonlijke gegevens uit de ene tabel en de aankopen uit een andere tabel op te halen.

SQL-databases zijn ideaal voor het opslaan van gestructureerde gegevens en wanneer je ervoor wilt zorgen dat de gegevens overeenkomen met je schema.

✅ Als je SQL nog niet eerder hebt gebruikt, neem dan even de tijd om er meer over te lezen op de [Wikipedia-pagina over SQL](https://wikipedia.org/wiki/SQL).

Bekende SQL-databases zijn Microsoft SQL Server, MySQL en PostgreSQL.

✅ Doe wat onderzoek: lees meer over enkele van deze SQL-databases en hun mogelijkheden.

#### NoSQL-database

NoSQL-databases heten NoSQL omdat ze niet dezelfde vaste structuur hebben als SQL-databases. Ze worden ook documentdatabases genoemd, omdat ze ongestructureerde gegevens zoals documenten kunnen opslaan.

> 💁 Ondanks hun naam kun je bij sommige NoSQL-databases SQL gebruiken om gegevens op te vragen.

![Documenten in mappen in een NoSQL-database](../../../../../translated_images/nl/noqsl-database.62d24ccf5b73f60d.webp)

NoSQL-databases hebben geen vooraf gedefinieerd schema dat bepaalt hoe gegevens worden opgeslagen. In plaats daarvan kun je willekeurige ongestructureerde gegevens invoegen, meestal met JSON-documenten. Deze documenten kunnen in mappen worden ingedeeld, net als bestanden op je computer. Elk document kan andere velden bevatten dan andere documenten. Als je bijvoorbeeld IoT-gegevens van je landbouwvoertuigen opslaat, kunnen sommige documenten velden bevatten voor accelerometer- en snelheidsgegevens, terwijl andere velden bevatten voor de temperatuur in de aanhanger. Als je een nieuw type vrachtwagen toevoegt, bijvoorbeeld een vrachtwagen met ingebouwde weegschalen om het gewicht van de vervoerde producten bij te houden, kan je IoT-apparaat dit nieuwe veld toevoegen en kan het worden opgeslagen zonder wijzigingen aan de database.

Bekende NoSQL-databases zijn onder andere Azure CosmosDB, MongoDB en CouchDB.

✅ Doe wat onderzoek: lees meer over enkele van deze NoSQL-databases en hun mogelijkheden.

In deze les gebruik je NoSQL-opslag om IoT-gegevens op te slaan.

## GPS-gegevens naar een IoT Hub verzenden

In de vorige les heb je GPS-gegevens vastgelegd met een GPS-sensor die op je IoT-apparaat is aangesloten. Om deze IoT-gegevens in de cloud op te slaan, moet je ze naar een IoT-service verzenden. Ook nu gebruik je Azure IoT Hub, dezelfde IoT-cloudservice die je in het vorige project hebt gebruikt.

![GPS-telemetrie van een IoT-apparaat naar IoT Hub verzenden](../../../../../translated_images/nl/gps-telemetry-iot-hub.8115335d51cd2c12.webp)

### Taak - GPS-gegevens naar een IoT Hub verzenden

1. Maak een nieuwe IoT Hub met de gratis laag.

    > ⚠️ Je kunt de [instructies voor het maken van een IoT Hub uit project 2, les 4](../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/README.md#create-an-iot-service-in-the-cloud) raadplegen als dat nodig is.

    Vergeet niet een nieuwe resourcegroep te maken. Geef de nieuwe resourcegroep de naam `gps-sensor`, en geef de nieuwe IoT Hub een unieke naam op basis van `gps-sensor`, bijvoorbeeld `gps-sensor-<your name>`.

    > 💁 Als je de IoT Hub uit het vorige project nog hebt, kun je die opnieuw gebruiken. Gebruik de naam van deze IoT Hub en de resourcegroep waarin deze zich bevindt wanneer je andere services maakt.

1. Voeg een nieuw apparaat toe aan de IoT Hub. Noem dit apparaat `gps-sensor`. Haal de verbindingsreeks van het apparaat op.

1. Werk de code van je apparaat bij zodat GPS-gegevens naar de nieuwe IoT Hub worden verzonden met de verbindingsreeks van het apparaat uit de vorige stap.

    > ⚠️ Je kunt de [instructies voor het verbinden van je apparaat met een IoT Hub uit project 2, les 4](../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/README.md#connect-your-device-to-the-iot-service) raadplegen als dat nodig is.

1. Verzend de GPS-gegevens als JSON in de volgende indeling:

    ```json
    {
        "gps" :
        {
            "lat" : <latitude>,
            "lon" : <longitude>
        }
    }
    ```

1. Verzend elke minuut GPS-gegevens, zodat je je dagelijkse berichtlimiet niet opgebruikt.

Als je de Wio Terminal gebruikt, vergeet dan niet alle benodigde bibliotheken toe te voegen en de tijd in te stellen met een NTP-server. Je code moet er ook voor zorgen dat alle gegevens van de seriële poort zijn gelezen voordat de GPS-locatie wordt verzonden. Gebruik hiervoor de bestaande code uit de vorige les. Gebruik de volgende code om het JSON-document samen te stellen:

```cpp
DynamicJsonDocument doc(1024);
doc["gps"]["lat"] = gps.location.lat();
doc["gps"]["lon"] = gps.location.lng();
```

Als je een virtueel IoT-apparaat gebruikt, vergeet dan niet alle benodigde bibliotheken te installeren met behulp van een virtuele omgeving.

Gebruik voor zowel de Raspberry Pi als het virtuele IoT-apparaat de bestaande code uit de vorige les om de breedte- en lengtegraad op te halen en verstuur deze vervolgens in de juiste JSON-indeling met de volgende code:

```python
message_json = { "gps" : { "lat":lat, "lon":lon } }
print("Sending telemetry", message_json)
message = Message(json.dumps(message_json))
```

> 💁 Je vindt deze code in de map [code/wio-terminal](../../../../../3-transport/lessons/2-store-location-data/code/wio-terminal), [code/pi](../../../../../3-transport/lessons/2-store-location-data/code/pi) of [code/virtual-device](../../../../../3-transport/lessons/2-store-location-data/code/virtual-device) .

Voer de code op je apparaat uit en controleer met de `az iot hub monitor-events` CLI-opdracht

## Hot-, warm- en cold paths

Gegevens die van een IoT-apparaat naar de cloud worden verzonden, worden niet altijd in realtime verwerkt. Sommige gegevens moeten in realtime worden verwerkt, andere kunnen korte tijd later worden verwerkt en nog andere pas veel later. De gegevensstroom naar verschillende services die de gegevens op verschillende momenten verwerken, wordt aangeduid met hot, warm en cold paths.

### Hot path

De hot path verwijst naar gegevens die in realtime of vrijwel in realtime moeten worden verwerkt. Je gebruikt hot-pathgegevens voor waarschuwingen, bijvoorbeeld om een melding te krijgen wanneer een voertuig een depot nadert of wanneer de temperatuur in een gekoelde vrachtwagen te hoog is.

Om hot-pathgegevens te gebruiken, reageert je code op gebeurtenissen zodra deze door je cloudservices worden ontvangen.

### Warm path

De warm path verwijst naar gegevens die korte tijd na ontvangst kunnen worden verwerkt, bijvoorbeeld voor rapportages of kortetermijnanalyses. Je gebruikt warm-pathgegevens voor dagelijkse rapportages over de gereden kilometers van voertuigen, op basis van gegevens die de vorige dag zijn verzameld.

Warm-pathgegevens worden na ontvangst door de cloudservice opgeslagen in een soort opslag waartoe snel toegang kan worden verkregen.

### Cold path

De cold path verwijst naar historische gegevens: gegevens die langdurig worden opgeslagen en zo nodig worden verwerkt. Je kunt de cold path bijvoorbeeld gebruiken om jaarlijkse rapportages te maken over de gereden kilometers van voertuigen of om routes te analyseren en de meest optimale route te vinden, zodat de brandstofkosten dalen.

Cold-pathgegevens worden opgeslagen in datawarehouses: databases die zijn ontworpen voor het opslaan van grote hoeveelheden gegevens die nooit veranderen en snel en eenvoudig kunnen worden opgevraagd. Gewoonlijk heb je in je cloudtoepassing een terugkerende taak die elke dag, week of maand op een vast tijdstip wordt uitgevoerd om gegevens uit warm-pathopslag naar het datawarehouse te verplaatsen.

✅ Denk na over de gegevens die je tot nu toe in deze lessen hebt vastgelegd. Gaat het om hot-, warm- of cold-pathgegevens?

## GPS-gebeurtenissen verwerken met serverloze code

Zodra er gegevens naar je IoT Hub worden verzonden, kun je serverloze code schrijven die luistert naar gebeurtenissen die naar het Event Hub-compatibele eindpunt worden gepubliceerd. Dit is de warm path: deze gegevens worden opgeslagen en in de volgende les gebruikt voor rapportages over de route.

![GPS-telemetrie van een IoT-apparaat naar IoT Hub en vervolgens via een Event Hub-trigger naar Azure Functions verzenden](../../../../../translated_images/nl/gps-telemetry-iot-hub-functions.24d3fa5592455e9f.webp)

### Taak - GPS-gebeurtenissen verwerken met serverloze code

1. Maak een Azure Functions-app met de Azure Functions CLI. Gebruik de Python-runtime en maak de app in een map met de naam `gps-trigger`, en gebruik dezelfde naam voor de projectnaam van de Functions-app. Zorg ervoor dat je hiervoor een virtuele omgeving maakt.

    > ⚠️ Je kunt de [instructies voor het maken van een Azure Functions-project uit project 2, les 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#create-a-serverless-application) raadplegen als dat nodig is.

1. Voeg een IoT Hub-gebeurtenistrigger toe die het Event Hub-compatibele eindpunt van de IoT Hub gebruikt.

    > ⚠️ Je kunt de [instructies voor het maken van een IoT Hub-gebeurtenistrigger uit project 2, les 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#create-an-iot-hub-event-trigger) raadplegen als dat nodig is.

1. Stel de verbindingsreeks voor het Event Hub-compatibele eindpunt in het `local.settings.json` bestand in en gebruik de sleutel voor die vermelding in het `function.json` bestand.

1. Gebruik de Azurite-app als lokale opslagemulator

1. Voer je Functions-app uit om te controleren of deze gebeurtenissen van je GPS-apparaat ontvangt. Zorg ervoor dat je IoT-apparaat ook actief is en GPS-gegevens verzendt.

    ```output
    Python EventHub trigger processed an event: {"gps": {"lat": 47.73481, "lon": -122.25701}}
    ```

## Azure Storage-accounts

![Het Azure Storage-logo](../../../../../translated_images/nl/azure-storage-logo.605c0f602c640d48.webp)

Azure Storage-accounts zijn een algemene opslagservice waarmee je gegevens op allerlei verschillende manieren kunt opslaan. Je kunt gegevens opslaan als blobs, in wachtrijen, in tabellen of als bestanden, en dat allemaal tegelijk.

### Blobopslag

Het woord *Blob* betekent binaire grote objecten, maar is de term geworden voor alle ongestructureerde gegevens. Je kunt alle soorten gegevens opslaan in blobopslag, van JSON-documenten met IoT-gegevens tot afbeeldings- en filmbestanden. Bij blobopslag wordt gewerkt met *containers*, die je kunt vergelijken met benoemde buckets waarin je gegevens kunt opslaan, net als tabellen in een relationele database. Deze containers kunnen een of meer mappen bevatten om blobs op te slaan. Elke map kan andere mappen bevatten, vergelijkbaar met de manier waarop bestanden op de harde schijf van je computer worden opgeslagen.

In deze les gebruik je blobopslag om IoT-gegevens op te slaan.

✅ Doe wat onderzoek: lees meer over [Azure Blob Storage](https://docs.microsoft.com/azure/storage/blobs/storage-blobs-overview?WT.mc_id=academic-17441-jabenn)

### Tabelopslag

Met tabelopslag kun je semi-gestructureerde gegevens opslaan. Tabelopslag is eigenlijk een NoSQL-database en vereist dus niet vooraf een vaste set tabellen. De opslag is wel ontworpen om gegevens in een of meer tabellen op te slaan, met unieke sleutels om elke rij te identificeren.

✅ Doe wat onderzoek: lees meer over [Azure Table Storage](https://docs.microsoft.com/azure/storage/tables/table-storage-overview?WT.mc_id=academic-17441-jabenn)

### Wachtrijopslag

Met wachtrijopslag kun je berichten van maximaal 64 KB in een wachtrij opslaan. Je kunt berichten achteraan de wachtrij toevoegen en ze vooraan uitlezen. Berichten blijven onbeperkt in de wachtrij staan zolang er opslagruimte beschikbaar is. Zo kunnen berichten langdurig worden opgeslagen en later, wanneer nodig, worden uitgelezen. Als je bijvoorbeeld een maandelijkse taak wilt uitvoeren om GPS-gegevens te verwerken, kun je een maand lang elke dag gegevens aan een wachtrij toevoegen en aan het einde van de maand alle berichten uit de wachtrij verwerken.

✅ Doe wat onderzoek: lees meer over [Azure Queue Storage](https://docs.microsoft.com/azure/storage/queues/storage-queues-introduction?WT.mc_id=academic-17441-jabenn)

### Bestandsopslag

Bestandsopslag is opslag van bestanden in de cloud. Apps en apparaten kunnen er verbinding mee maken via industriestandaardprotocollen. Je kunt bestanden naar bestandsopslag schrijven en deze vervolgens als station koppelen op je pc of Mac.

✅ Doe wat onderzoek: lees meer over [Azure File Storage](https://docs.microsoft.com/azure/storage/files/storage-files-introduction?WT.mc_id=academic-17441-jabenn)

## Verbind je serverloze code met opslag

Je functie-app moet nu verbinding maken met blobopslag om de berichten van de IoT Hub op te slaan. Er zijn twee manieren om dit te doen:

* Maak in de functiecode met de Python-SDK voor blobopslag verbinding met blobopslag en schrijf de gegevens als blobs weg
* Gebruik een uitvoerfunctiebinding om de retourwaarde van de functie aan blobopslag te koppelen, zodat de blob automatisch wordt opgeslagen

In deze les gebruik je de Python-SDK om te zien hoe je met blobopslag werkt.

![GPS-telemetrie van een IoT-apparaat naar IoT Hub verzenden, vervolgens via een eventhubtrigger naar Azure Functions en daarna opslaan in blobopslag](../../../../../translated_images/nl/save-telemetry-to-storage-from-functions.ed3b1820980097f1.webp)

De gegevens worden als JSON-blob opgeslagen met de volgende indeling:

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

### Taak - verbind je serverloze code met opslag

1. Maak een Azure Storage-account. Geef het een naam zoals `gps<your name>`.

    > ⚠️ Je kunt de [instructies voor het maken van een Storage-account in project 2, les 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---create-the-cloud-resources)  raadplegen als dat nodig is.

    Als je nog een Storage-account van het vorige project hebt, kun je dat opnieuw gebruiken.

    > 💁 Je kunt hetzelfde Storage-account gebruiken om later in deze les je Azure Functions-app te implementeren.

1. Voer de volgende opdracht uit om de verbindingsreeks voor het Storage-account op te halen:

    ```sh
    az storage account show-connection-string --output table \
                                              --name <storage_name>
    ```

    Vervang `<storage_name>` door de naam van het Storage-account dat je in de vorige stap hebt gemaakt.

1. Voeg een nieuwe vermelding toe aan het `local.settings.json` bestand voor de verbindingsreeks van je Storage-account, met de waarde uit de vorige stap. Noem deze `STORAGE_CONNECTION_STRING`

1. Voeg het volgende toe aan het `requirements.txt` bestand om de Azure Storage-Pip-pakketten te installeren:

    ```sh
    azure-storage-blob
    ```

    Installeer de pakketten uit dit bestand in je virtuele omgeving.

    > If you get an error, then upgrade your Pip version in your virtual environment to the latest version with the following command, then try again:
    >
    > ```sh
    > pip install --upgrade pip
    > ```

1. Voeg in het `__init__.py` bestand voor de `iot-hub-trigger`de volgende importinstructies toe:

    ```python
    import json
    import os
    import uuid
    from azure.storage.blob import BlobServiceClient, PublicAccess
    ```

    De `json` systeemmodule wordt gebruikt om JSON te lezen en te schrijven, de `os` systeemmodule wordt gebruikt om de verbindingsreeks te lezen en de `uuid` systeemmodule wordt gebruikt om een unieke ID voor de GPS-meting te genereren.

    The `azure.storage.blob` package contains the Python SDK to work with blob storage.

1. Voeg vóór de `main` methode de volgende hulpfunctie toe:

    ```python
    def get_or_create_container(name):
        connection_str = os.environ['STORAGE_CONNECTION_STRING']
        blob_service_client = BlobServiceClient.from_connection_string(connection_str)
    
        for container in blob_service_client.list_containers():
            if container.name == name:
                return blob_service_client.get_container_client(container.name)
        
        return blob_service_client.create_container(name, public_access=PublicAccess.Container)
    ```

    De Python-blob-SDK heeft geen hulpfunctie om een container te maken als die nog niet bestaat. Deze code laadt de verbindingsreeks uit het `local.settings.json` bestand (of uit de toepassingsinstellingen zodra de app in de cloud is geïmplementeerd)en maakt vervolgens een `BlobServiceClient` klasse aan om met het Blob Storage-account te werken. Daarna doorloopt de code alle containers van het Blob Storage-account en zoekt naar een container met de opgegeven naam. Als die wordt gevonden, retourneert de code een `ContainerClient` klasse waarmee blobs in de container kunnen worden gemaakt. Als de container niet wordt gevonden, wordt deze gemaakt en wordt de client voor de nieuwe container geretourneerd.

    When the new container is created, public access is granted to query the blobs in the container. This will be used in the next lesson to visualize the GPS data on a map.

1. In tegenstelling tot bij bodemvocht willen we met deze code elke gebeurtenis opslaan. Voeg daarom de volgende code toe binnen de `for event in events:` lus in de `main` functie, onder de `logging` instructie:

    ```python
    device_id = event.iothub_metadata['connection-device-id']
    blob_name = f'{device_id}/{str(uuid.uuid1())}.json'
    ```

    Deze code haalt de apparaat-ID op uit de gebeurtenismetagegevens en gebruikt deze om een blobnaam te maken. Blobs kunnen in mappen worden opgeslagen. De apparaat-ID wordt gebruikt als mapnaam, zodat elk apparaat al zijn GPS-gebeurtenissen in één map heeft. De blobnaam bestaat uit deze map, gevolgd door een documentnaam, gescheiden door schuine strepen, net als bij paden in Linux en macOS (en ook in Windows. Windows gebruikt echter omgekeerde schuine strepen). De documentnaam is een unieke ID die met de Python-module `uuid` wordt gegenereerd, met als bestandstype `json`.

    For example, for the `gps-sensor` device ID, the blob name might be `gps-sensor/a9487ac2-b9cf-11eb-b5cd-1e00621e3648.json`.

1. Voeg de volgende code hieronder toe:

    ```python
    container_client = get_or_create_container('gps-data')
    blob = container_client.get_blob_client(blob_name)
    ```

    Deze code haalt de containerclient op met de `get_or_create_container` hulpprogrammaklasse en haalt vervolgens met de blobnaam een blobclientobject op. Deze blobclients kunnen verwijzen naar bestaande blobs, of, zoals in dit geval, naar een nieuwe blob.

1. Voeg de volgende code hierna toe:

    ```python
    event_body = json.loads(event.get_body().decode('utf-8'))
    blob_body = {
        'device_id' : device_id,
        'timestamp' : event.iothub_metadata['enqueuedtime'],
        'gps': event_body['gps']
    }
    ```

    Hiermee wordt de hoofdtekst van de blob samengesteld die naar blobopslag wordt geschreven. Het is een JSON-document met de apparaat-ID, het tijdstip waarop de telemetrie naar IoT Hub is verzonden en de GPS-coördinaten uit de telemetrie.

    > 💁 It is important to use the enqueued time of the message as opposed to the current time to get the time that the message was sent. It could be sitting on the hub for a while before being picked up if the Functions App is not running.

1. Voeg de volgende code hieronder toe:

    ```python
    logging.info(f'Writing blob to {blob_name} - {blob_body}')
    blob.upload_blob(json.dumps(blob_body).encode('utf-8'))
    ```

    Deze code registreert dat er een blob wordt geschreven, samen met de bijbehorende gegevens, en uploadt vervolgens de hoofdtekst van de blob als inhoud van de nieuwe blob.

1. Voer de Functions-app uit. In de uitvoer zie je dat er blobs worden geschreven voor alle GPS-gebeurtenissen:

    ```output
    [2021-05-21T01:31:14.325Z] Python EventHub trigger processed an event: {"gps": {"lat": 47.73092, "lon": -122.26206}}
    ...
    [2021-05-21T01:31:14.351Z] Writing blob to gps-sensor/4b6089fe-ba8d-11eb-bc7b-1e00621e3648.json - {'device_id': 'gps-sensor', 'timestamp': '2021-05-21T00:57:53.878Z', 'gps': {'lat': 47.73092, 'lon': -122.26206}}
    ```

    > 💁 Zorg ervoor dat de IoT Hub-gebeurtenismonitor niet tegelijk actief is.

> 💁 Je vindt deze code in de map [code/functions](../../../../../3-transport/lessons/2-store-location-data/code/functions) .

### Taak - controleer de geüploade blobs

1. Als je de gemaakte blobs wilt bekijken, kun je de [Azure Storage Explorer](https://azure.microsoft.com/features/storage-explorer/?WT.mc_id=academic-17441-jabenn)gebruiken, een gratis hulpprogramma waarmee je Storage-accounts kunt bekijken en beheren, of de CLI gebruiken.

    1. Als je de CLI wilt gebruiken, heb je eerst een accountsleutel nodig. Voer de volgende opdracht uit om deze sleutel op te halen:

        ```sh
        az storage account keys list --output table \
                                     --account-name <storage_name>
        ```

        Vervang `<storage_name>` door de naam van het Storage-account.

        Copy the value of `key1`.

    1. Run the following command to list the blobs in the container:

        ```sh
        az storage blob list --container-name gps-data \
                             --output table \
                             --account-name <storage_name> \
                             --account-key <key1>
        ```

        Vervang `<storage_name>` door de naam van het Storage-account en `<key1>` door de waarde van `key1` die je in de vorige stap hebt gekopieerd.

        This will list out all the blobs in the container:

        ```output
        Name                                                  Blob Type    Blob Tier    Length    Content Type              Last Modified              Snapshot
        ----------------------------------------------------  -----------  -----------  --------  ------------------------  -------------------------  ----------
        gps-sensor/1810d55e-b9cf-11eb-9f5b-1e00621e3648.json  BlockBlob    Hot          45        application/octet-stream  2021-05-21T00:54:27+00:00
        gps-sensor/18293e46-b9cf-11eb-9f5b-1e00621e3648.json  BlockBlob    Hot          45        application/octet-stream  2021-05-21T00:54:28+00:00
        gps-sensor/1844549c-b9cf-11eb-9f5b-1e00621e3648.json  BlockBlob    Hot          45        application/octet-stream  2021-05-21T00:54:28+00:00
        gps-sensor/1894d714-b9cf-11eb-9f5b-1e00621e3648.json  BlockBlob    Hot          45        application/octet-stream  2021-05-21T00:54:28+00:00
        ```

    1. Download een van de blobs met de volgende opdracht:

        ```sh
        az storage blob download --container-name gps-data \
                                 --account-name <storage_name> \
                                 --account-key <key1> \
                                 --name <blob_name> \
                                 --file <file_name>
        ```

        Vervang `<storage_name>` door de naam van het Storage-account en `<key1>` door de waarde van `key1` die je in de eerdere stap hebt gekopieerd.

        Replace `<blob_name>` with the full name from the `Name` column of the output of the last step, including the folder name. Replace `<file_name>` with the name of a local file to save the blob to.

    Once downloaded, you can open the JSON file in VS Code, and you will see the blob containing the GPS location details:

    ```json
    {"device_id": "gps-sensor", "timestamp": "2021-05-21T00:57:53.878Z", "gps": {"lat": 47.73092, "lon": -122.26206}}
    ```

### Taak - implementeer je Functions-app in de cloud

Nu je Function-app werkt, kun je deze in de cloud implementeren.

1. Maak een nieuwe Azure Functions-app met het Storage-account dat je eerder hebt gemaakt. Geef de app een naam zoals `gps-sensor-` en voeg aan het einde een unieke aanduiding toe, bijvoorbeeld een paar willekeurige woorden of je naam.

    > ⚠️ Je kunt de [instructies voor het maken van een Functions-app in project 2, les 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---create-the-cloud-resources) raadplegen als dat nodig is.

1. Upload de waarden voor `IOT_HUB_CONNECTION_STRING` en `STORAGE_CONNECTION_STRING` naar de toepassingsinstellingen

    > ⚠️ Je kunt de [instructies voor het uploaden van toepassingsinstellingen in project 2, les 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---upload-your-application-settings) raadplegen als dat nodig is.

1. Implementeer je lokale Functions-app in de cloud.

    > ⚠️ Je kunt de [instructies voor het implementeren van je Functions-app in project 2, les 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---deploy-your-functions-app-to-the-cloud) raadplegen als dat nodig is.

---

## 🚀 Uitdaging

GPS-gegevens zijn niet volledig nauwkeurig. De gedetecteerde locaties kunnen er enkele meters naast zitten, of zelfs meer, vooral in tunnels en gebieden met hoge gebouwen.

Bedenk hoe satellietnavigatie dit probleem kan oplossen. Over welke gegevens beschikt je navigatiesysteem waarmee het je locatie beter kan voorspellen?

## Quiz na de les

[Quiz na de les](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/24)

## Herhaling en zelfstudie

* Lees over gestructureerde gegevens op de [Wikipedia-pagina over het datamodel](https://wikipedia.org/wiki/Data_model)
* Lees over semi-gestructureerde gegevens op de [Wikipedia-pagina over semi-gestructureerde gegevens](https://wikipedia.org/wiki/Semi-structured_data)
* Lees over ongestructureerde gegevens op de [Wikipedia-pagina over ongestructureerde gegevens](https://wikipedia.org/wiki/Unstructured_data)
* Lees meer over Azure Storage en de verschillende opslagtypen in de [Azure Storage-documentatie](https://docs.microsoft.com/azure/storage/?WT.mc_id=academic-17441-jabenn)

## Opdracht

[Onderzoek functiebindingen](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dit document is vertaald met behulp van de AI vertaaldienst [Co-op Translator](https://github.com/Azure/co-op-translator). Hoewel we streven naar nauwkeurigheid, dient u er rekening mee te houden dat geautomatiseerde vertalingen fouten of onnauwkeurigheden kunnen bevatten. Het originele document in de oorspronkelijke taal moet worden beschouwd als de gezaghebbende bron. Voor kritieke informatie wordt professionele menselijke vertaling aanbevolen. Wij zijn niet aansprakelijk voor eventuele misverstanden of verkeerde interpretaties die voortvloeien uit het gebruik van deze vertaling.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->