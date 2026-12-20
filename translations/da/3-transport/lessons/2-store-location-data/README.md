# Gem placeringsdata

![En sketchnoteoversigt over denne lektion](../../../../../translated_images/da/lesson-12.ca7f53039712a3ec.webp)

> Sketchnote af [Nitya Narasimhan](https://github.com/nitya). Klik på billedet for at se en større version.

## Quiz før lektionen

[Quiz før lektionen](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/23)

## Introduktion

I den forrige lektion lærte du, hvordan du bruger en GPS-sensor til at indsamle placeringsdata. Hvis disse data skal bruges til at visualisere placeringen af en lastbil med mad og dens rute, skal de sendes til en IoT-tjeneste i skyen og derefter gemmes et sted.

I denne lektion lærer du om forskellige måder at gemme IoT-data på, og hvordan du gemmer data fra din IoT-tjeneste ved hjælp af serverløs kode.

I denne lektion gennemgår vi:

* [Strukturerede og ustrukturerede data](#structured-and-unstructured-data)
* [Send GPS-data til en IoT Hub](#send-gps-data-to-an-iot-hub)
* [Varme, lune og kolde dataveje](#hot-warm-and-cold-paths)
* [Håndter GPS-hændelser med serverløs kode](#handle-gps-events-using-serverless-code)
* [Azure Storage-konti](#azure-storage-accounts)
* [Forbind din serverløse kode til lageret](#connect-your-serverless-code-to-storage)

## Strukturerede og ustrukturerede data

Computersystemer håndterer data, og disse data findes i alle mulige forskellige former og størrelser. De kan spænde fra enkelte tal til store mængder tekst, videoer, billeder og IoT-data. Data kan som regel inddeles i en af to kategorier – *strukturerede* data og *ustrukturerede* data.

* **Strukturerede data** er data med en veldefineret, fast struktur, som ikke ændrer sig, og som normalt svarer til datatabeller med relationer. Et eksempel er oplysninger om en person, herunder navn, fødselsdato og adresse.

* **Ustrukturerede data** er data uden en veldefineret, fast struktur, herunder data, hvis struktur ofte kan ændre sig. Et eksempel er dokumenter såsom tekstdokumenter eller regneark.

✅ Undersøg sagen: Kan du komme i tanke om andre eksempler på strukturerede og ustrukturerede data?

> 💁 Der findes også semistrukturerede data, som er strukturerede, men ikke passer ind i faste datatabeller

IoT-data betragtes normalt som ustrukturerede data.

Forestil dig, at du tilføjer IoT-enheder til en vognpark på en stor erhvervsgård. Du vil måske bruge forskellige enheder til forskellige typer køretøjer. For eksempel:

* Til landbrugskøretøjer som traktorer vil du have GPS-data for at sikre, at de arbejder på de rigtige marker
* Til lastbiler, der leverer mad til lagre, vil du have GPS-data samt data om hastighed og acceleration for at sikre, at føreren kører sikkert, samt oplysninger om førerens identitet og start/og stop-data for at sikre, at føreren overholder de lokale regler for arbejdstid
* Til kølebiler vil du også have temperaturdata for at sikre, at maden ikke bliver for varm eller kold og fordærves under transporten

Disse data kan ændre sig hele tiden. Hvis IoT-enheden for eksempel befinder sig i førerhuset på en lastbil, kan de data, den sender, ændre sig, når traileren udskiftes. Den sender for eksempel kun temperaturdata, når der bruges en køletrailer.

✅ Hvilke andre IoT-data kunne indsamles? Tænk over, hvilke typer gods lastbiler kan transportere, samt vedligeholdelsesdata.

Disse data varierer fra køretøj til køretøj, men de sendes alle til den samme IoT-tjeneste til behandling. IoT-tjenesten skal kunne behandle disse ustrukturerede data og gemme dem, så de kan søges i eller analyseres, samtidig med at den kan håndtere forskellige datastrukturer.

### SQL- og NoSQL-lagring

Databaser er tjenester, der gør det muligt at gemme og forespørge på data. Databaser findes i to typer – SQL og NoSQL

#### SQL-databaser

De første databaser var relationelle databasestyringssystemer (RDBMS), eller relationelle databaser. De kaldes også SQL-databaser efter Structured Query Language (SQL) der bruges til at arbejde med dem for at tilføje, fjerne, opdatere eller forespørge på data. Disse databaser består af et skema – et veldefineret sæt datatabeller, der minder om et regneark. Hver tabel har flere navngivne kolonner. Når du indsætter data, tilføjer du en række i tabellen og placerer værdier i hver kolonne. Det holder dataene i en meget fast struktur – selvom du kan lade kolonner være tomme, skal du ændre databasen, hvis du vil tilføje en ny kolonne, og udfylde værdier for de eksisterende rækker. Disse databaser er relationelle, fordi én tabel kan have en relation til en anden.

![En relationel database, hvor ID'et i tabellen User er relateret til kolonnen med bruger-id i tabellen purchases, og ID'et i tabellen products er relateret til produkt-id'et i tabellen purchases](../../../../../translated_images/da/sql-database.be160f12bfccefd3.webp)

Hvis du for eksempel gemmer en brugers personlige oplysninger i en tabel, vil du have en form for internt, unikt ID for hver bruger, som bruges i en række i en tabel med brugerens navn og adresse. Hvis du derefter vil gemme andre oplysninger om brugeren, såsom vedkommendes køb, i en anden tabel, vil du have én kolonne i den nye tabel til brugerens ID. Når du slår en bruger op, kan du bruge vedkommendes ID til at hente personoplysningerne fra én tabel og købshistorikken fra en anden.

SQL-databaser er ideelle til lagring af strukturerede data, og når du vil sikre, at dataene stemmer overens med dit skema.

✅ Hvis du ikke har brugt SQL før, så brug et øjeblik på at læse om det på [Wikipedia-siden om SQL](https://wikipedia.org/wiki/SQL).

Nogle velkendte SQL-databaser er Microsoft SQL Server, MySQL og PostgreSQL.

✅ Undersøg sagen: Læs om nogle af disse SQL-databaser og deres funktioner.

#### NoSQL-database

NoSQL-databaser kaldes NoSQL, fordi de ikke har den samme faste struktur som SQL-databaser. De kaldes også dokumentdatabaser, da de kan gemme ustrukturerede data såsom dokumenter.

> 💁 På trods af navnet kan du bruge SQL til at forespørge på data i nogle NoSQL-databaser.

![Dokumenter i mapper i en NoSQL-database](../../../../../translated_images/da/noqsl-database.62d24ccf5b73f60d.webp)

NoSQL-databaser har ikke et foruddefineret skema, der begrænser, hvordan data gemmes. I stedet kan du indsætte ustrukturerede data, normalt i form af JSON-dokumenter. Disse dokumenter kan organiseres i mapper ligesom filer på din computer. Hvert dokument kan have andre felter end de øvrige dokumenter. Hvis du for eksempel gemmer IoT-data fra dine landbrugskøretøjer, kan nogle dokumenter have felter for accelerometer- og hastighedsdata, mens andre kan have felter for temperaturen i traileren. Hvis du tilføjer en ny type lastbil, f.eks. en med indbyggede vægte til at registrere vægten af det transporterede landbrugsprodukt, kan din IoT-enhed tilføje dette nye felt, og det kan gemmes uden ændringer af databasen.

Nogle velkendte NoSQL-databaser omfatter Azure CosmosDB, MongoDB og CouchDB.

✅ Undersøg sagen: Læs om nogle af disse NoSQL-databaser og deres funktioner.

I denne lektion skal du bruge NoSQL-lagring til at gemme IoT-data.

## Send GPS-data til en IoT Hub

I den forrige lektion indsamlede du GPS-data fra en GPS-sensor, der var tilsluttet din IoT-enhed. For at gemme disse IoT-data i skyen skal du sende dem til en IoT-tjeneste. Igen skal du bruge Azure IoT Hub, den samme IoT-skytjeneste, som du brugte i det forrige projekt.

![Afsendelse af GPS-telemetri fra en IoT-enhed til IoT Hub](../../../../../translated_images/da/gps-telemetry-iot-hub.8115335d51cd2c12.webp)

### Opgave – send GPS-data til en IoT Hub

1. Opret en ny IoT Hub med det gratis abonnement.

    > ⚠️ Du kan se [vejledningen til oprettelse af en IoT Hub fra projekt 2, lektion 4](../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/README.md#create-an-iot-service-in-the-cloud) hvis det er nødvendigt.

    Husk at oprette en ny Resource Group. Giv den nye Resource Group navnet `gps-sensor`, og giv den nye IoT Hub et unikt navn baseret på `gps-sensor`for eksempel `gps-sensor-<your name>`.

    > 💁 Hvis du stadig har din IoT Hub fra det forrige projekt, kan du genbruge den. Husk at bruge navnet på denne IoT Hub og den Resource Group, den tilhører, når du opretter andre tjenester.

1. Tilføj en ny enhed til IoT Hub. Kald enheden `gps-sensor`. Hent enhedens forbindelsesstreng.

1. Opdater enhedens kode, så den sender GPS-data til den nye IoT Hub ved hjælp af enhedens forbindelsesstreng fra det forrige trin.

    > ⚠️ Du kan se [vejledningen til at forbinde din enhed til en IoT Hub fra projekt 2, lektion 4](../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/README.md#connect-your-device-to-the-iot-service) hvis det er nødvendigt.

1. Når du sender GPS-dataene, skal du sende dem som JSON i følgende format:

    ```json
    {
        "gps" :
        {
            "lat" : <latitude>,
            "lon" : <longitude>
        }
    }
    ```

1. Send GPS-data hvert minut, så du ikke bruger hele din daglige meddelelsekvote.

Hvis du bruger Wio Terminal, skal du huske at tilføje alle de nødvendige biblioteker og indstille tiden ved hjælp af en NTP-server. Koden skal også sikre, at alle data er læst fra den serielle port, før GPS-placeringen sendes. Brug den eksisterende kode fra den forrige lektion. Brug følgende kode til at oprette JSON-dokumentet:

```cpp
DynamicJsonDocument doc(1024);
doc["gps"]["lat"] = gps.location.lat();
doc["gps"]["lon"] = gps.location.lng();
```

Hvis du bruger en virtuel IoT-enhed, skal du huske at installere alle nødvendige biblioteker ved hjælp af et virtuelt miljø.

Både til Raspberry Pi og den virtuelle IoT-enhed skal du bruge den eksisterende kode fra den forrige lektion til at hente bredde- og længdegradsværdierne og derefter sende dem i det korrekte JSON-format med følgende kode:

```python
message_json = { "gps" : { "lat":lat, "lon":lon } }
print("Sending telemetry", message_json)
message = Message(json.dumps(message_json))
```

> 💁 Du kan finde denne kode i mappen [kode/wio-terminal](../../../../../3-transport/lessons/2-store-location-data/code/wio-terminal), [kode/pi](../../../../../3-transport/lessons/2-store-location-data/code/pi) eller [kode/virtual-device](../../../../../3-transport/lessons/2-store-location-data/code/virtual-device) .

Kør enhedens kode, og kontrollér, at meddelelser sendes til IoT Hub ved hjælp af `az iot hub monitor-events` CLI-kommandoen.

## Varme, lune og kolde dataveje

Data, der strømmer fra en IoT-enhed til skyen, behandles ikke altid i realtid. Nogle data kræver realtidsbehandling, andre data kan behandles lidt senere, og andre igen kan behandles meget senere. Data, der sendes til forskellige tjenester, hvor de behandles på forskellige tidspunkter, omtales som varme, lune og kolde dataveje.

### Varm datavej

Den varme datavej omfatter data, der skal behandles i realtid eller næsten i realtid. Du vil bruge data fra den varme datavej til alarmer, f.eks. alarmer om, at et køretøj nærmer sig et depot, eller at temperaturen i en kølelastbil er for høj.

For at bruge data fra den varme datavej vil din kode reagere på hændelser, så snart de modtages af dine skytjenester.

### Lun datavej

Den lune datavej omfatter data, der kan behandles et kort stykke tid efter modtagelsen, f.eks. til rapportering eller kortsigtede analyser. Du vil bruge data fra den lune datavej til daglige rapporter om køretøjernes kilometertal baseret på data indsamlet dagen før.

Data fra den lune datavej gemmes, når de modtages af skytjenesten, i en form for lager, der hurtigt kan tilgås.

### Kold datavej

Den kolde datavej omfatter historiske data, som gemmes på lang sigt og behandles, når der er behov for det. Du kan for eksempel bruge den kolde datavej til at hente årlige rapporter om køretøjernes kilometertal eller analysere ruter for at finde den mest optimale rute og reducere brændstofomkostningerne.

Data fra den kolde datavej gemmes i datalagre – databaser, der er designet til at lagre store mængder data, som aldrig ændres, og som hurtigt og nemt kan forespørges på. Normalt har du et tilbagevendende job i din cloudapplikation, der kører på et fast tidspunkt hver dag, uge eller måned for at flytte data fra lageret til den lune datavej over i datalageret.

✅ Tænk over de data, du hidtil har indsamlet i disse lektioner. Er det data fra den varme, lune eller kolde datavej?

## Håndter GPS-hændelser med serverløs kode

Når data strømmer ind i din IoT Hub, kan du skrive serverløs kode, der lytter efter hændelser, som publiceres til det Event Hub-kompatible slutpunkt. Dette er den lune datavej – dataene gemmes og bruges i den næste lektion til rapportering om turen.

![Afsendelse af GPS-telemetri fra en IoT-enhed til IoT Hub og videre til Azure Functions via en Event Hub-trigger](../../../../../translated_images/da/gps-telemetry-iot-hub-functions.24d3fa5592455e9f.webp)

### Opgave – håndter GPS-hændelser med serverløs kode

1. Opret en Azure Functions-app ved hjælp af Azure Functions CLI. Brug Python-runtime, og opret appen i en mappe med navnet `gps-trigger`, og brug det samme navn til Functions App-projektet. Sørg for at oprette et virtuelt miljø til dette.

    > ⚠️ Du kan se [vejledningen til oprettelse af et Azure Functions-projekt fra projekt 2, lektion 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#create-a-serverless-application) hvis det er nødvendigt.

1. Tilføj en IoT Hub-hændelsestrigger, der bruger IoT Hubs Event Hub-kompatible slutpunkt.

    > ⚠️ Du kan se [vejledningen til oprettelse af en IoT Hub-hændelsestrigger fra projekt 2, lektion 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#create-an-iot-hub-event-trigger) hvis det er nødvendigt.

1. Angiv forbindelsesstrengen til det Event Hub-kompatible slutpunkt i filen `local.settings.json` , og brug nøglen til denne post i filen `function.json` .

1. Brug Azurite-appen som lokal lageremulator

1. Kør din Functions-app for at sikre, at den modtager hændelser fra din GPS-enhed. Sørg for, at din IoT-enhed også kører og sender GPS-data.

    ```output
    Python EventHub trigger processed an event: {"gps": {"lat": 47.73481, "lon": -122.25701}}
    ```

## Azure Storage-konti

![Azure Storage-logoet](../../../../../translated_images/da/azure-storage-logo.605c0f602c640d48.webp)

Azure Storage-konti er en lagertjeneste til generelle formål, der kan gemme data på en række forskellige måder. Du kan gemme data som blobs, i køer, i tabeller eller som filer – alt sammen på samme tid.

### Blob-lager

Ordet *Blob* betyder binære store objekter, men er blevet betegnelsen for alle former for ustrukturerede data. Du kan gemme alle slags data i blob-lager, fra JSON-dokumenter med IoT-data til billed- og filmfiler. Blob-lager bruger begrebet *containere*, til navngivne lagerområder, hvor du kan gemme data, på samme måde som tabeller i en relationel database. Disse containere kan have en eller flere mapper til opbevaring af blobs, og hver mappe kan indeholde andre mapper, ligesom filer gemmes på din computers harddisk.

I denne lektion skal du bruge blob-lager til at gemme IoT-data.

✅ Undersøg: Læs om [Azure Blob Storage](https://docs.microsoft.com/azure/storage/blobs/storage-blobs-overview?WT.mc_id=academic-17441-jabenn)

### Tabel-lager

Med tabel-lager kan du gemme semistrukturerede data. Tabel-lager er faktisk en NoSQL-database, så det er ikke nødvendigt at definere et sæt tabeller på forhånd, men den er designet til at gemme data i en eller flere tabeller med unikke nøgler til at identificere hver række.

✅ Undersøg: Læs om [Azure Table Storage](https://docs.microsoft.com/azure/storage/tables/table-storage-overview?WT.mc_id=academic-17441-jabenn)

### Kø-lager

Med kø-lager kan du gemme meddelelser på op til 64 KB i en kø. Du kan føje meddelelser til slutningen af køen og læse dem fra begyndelsen. Køer gemmer meddelelser på ubestemt tid, så længe der stadig er lagerplads, så meddelelser kan gemmes i længere tid og derefter læses, når der er brug for dem. Hvis du for eksempel ville køre et månedligt job til behandling af GPS-data, kunne du føje data til en kø hver dag i en måned og derefter behandle alle meddelelserne fra køen ved månedens slutning.

✅ Undersøg: Læs om [Azure Queue Storage](https://docs.microsoft.com/azure/storage/queues/storage-queues-introduction?WT.mc_id=academic-17441-jabenn)

### Fil-lager

Fil-lager er lagring af filer i skyen, og alle apps eller enheder kan oprette forbindelse ved hjælp af branchestandardprotokoller. Du kan skrive filer til fil-lager og derefter tilknytte det som et drev på din pc eller Mac.

✅ Undersøg: Læs om [Azure File Storage](https://docs.microsoft.com/azure/storage/files/storage-files-introduction?WT.mc_id=academic-17441-jabenn)

## Opret forbindelse mellem din serverløse kode og lageret

Din funktionsapp skal nu oprette forbindelse til blob-lager for at gemme meddelelserne fra IoT Hub. Der er to måder at gøre det på:

* Opret forbindelse til blob-lager i funktionskoden ved hjælp af blob-lagerets Python SDK, og skriv dataene som blobs
* Brug en outputfunktionsbinding til at binde funktionens returværdi til blob-lager, så blobben gemmes automatisk

I denne lektion skal du bruge Python SDK'et til at se, hvordan du arbejder med blob-lager.

![Afsendelse af GPS-telemetri fra en IoT-enhed til IoT Hub og derefter til Azure Functions via en event hub-trigger, hvorefter dataene gemmes i blob-lager](../../../../../translated_images/da/save-telemetry-to-storage-from-functions.ed3b1820980097f1.webp)

Dataene gemmes som en JSON-blob i følgende format:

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

### Opgave – opret forbindelse mellem din serverløse kode og lageret

1. Opret en Azure Storage-konto. Kald den for eksempel `gps<your name>`.

    > ⚠️ Du kan eventuelt se [vejledningen til oprettelse af en lagerkonto i projekt 2, lektion 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---create-the-cloud-resources)  hvis du har brug for det.

    Hvis du stadig har en lagerkonto fra det forrige projekt, kan du genbruge den.

    > 💁 Du kan bruge den samme lagerkonto til at udrulle din Azure Functions-app senere i denne lektion.

1. Kør følgende kommando for at hente lagerkontoens forbindelsesstreng:

    ```sh
    az storage account show-connection-string --output table \
                                              --name <storage_name>
    ```

    Erstat `<storage_name>` med navnet på den lagerkonto, du oprettede i det forrige trin.

1. Føj en ny post til `local.settings.json` filen med forbindelsesstrengen til din lagerkonto ved hjælp af værdien fra det forrige trin. Kald den `STORAGE_CONNECTION_STRING`

1. Føj følgende til `requirements.txt` filen for at installere Azure Storage Pip-pakkerne:

    ```sh
    azure-storage-blob
    ```

    Installér pakkerne fra denne fil i dit virtuelle miljø.

    > If you get an error, then upgrade your Pip version in your virtual environment to the latest version with the following command, then try again:
    >
    > ```sh
    > pip install --upgrade pip
    > ```

1. I `__init__.py` filen til `iot-hub-trigger`skal du tilføje følgende import-sætninger:

    ```python
    import json
    import os
    import uuid
    from azure.storage.blob import BlobServiceClient, PublicAccess
    ```

    Modulet `json` system bruges til at læse og skrive JSON, modulet `os` system bruges til at læse forbindelsesstrengen, og modulet `uuid` system bruges til at generere et unikt ID til GPS-aflæsningen.

    The `azure.storage.blob` package contains the Python SDK to work with blob storage.

1. Før metoden `main` skal du tilføje følgende hjælpefunktion:

    ```python
    def get_or_create_container(name):
        connection_str = os.environ['STORAGE_CONNECTION_STRING']
        blob_service_client = BlobServiceClient.from_connection_string(connection_str)
    
        for container in blob_service_client.list_containers():
            if container.name == name:
                return blob_service_client.get_container_client(container.name)
        
        return blob_service_client.create_container(name, public_access=PublicAccess.Container)
    ```

    Python-blob-SDK'et har ikke en hjælpefunktion til at oprette en container, hvis den ikke findes. Denne kode indlæser forbindelsesstrengen fra `local.settings.json` filen (eller fra Application Settings, når appen er blevet udrullet til skyen), og opretter derefter en `BlobServiceClient` klasse ud fra den, så du kan arbejde med blob-lagerkontoen. Koden gennemgår derefter alle containerne i blob-lagerkontoen for at finde en med det angivne navn. Hvis den finder en, returnerer den en `ContainerClient` klasse, der kan oprette blobs i containeren. Hvis den ikke finder en, oprettes containeren, og klienten til den nye container returneres.

    When the new container is created, public access is granted to query the blobs in the container. This will be used in the next lesson to visualize the GPS data on a map.

1. I modsætning til med jordfugtighed vil vi med denne kode gemme hver eneste hændelse, så tilføj følgende kode i `for event in events:` løkken i `main` funktionen, under `logging` sætningen:

    ```python
    device_id = event.iothub_metadata['connection-device-id']
    blob_name = f'{device_id}/{str(uuid.uuid1())}.json'
    ```

    Denne kode henter enheds-ID'et fra hændelsens metadata og bruger det derefter til at oprette et blobnavn. Blobs kan gemmes i mapper, og enheds-ID'et bruges som mappenavn, så hver enhed får alle sine GPS-hændelser i én mappe. Blobnavnet består af denne mappe efterfulgt af et dokumentnavn, adskilt af skråstreger, ligesom stier i Linux og macOS (og også i Windows, men Windows bruger omvendte skråstreger). Dokumentnavnet er et unikt ID, der genereres ved hjælp af Python-modulet `uuid` med filtypen `json`.

    For example, for the `gps-sensor` device ID, the blob name might be `gps-sensor/a9487ac2-b9cf-11eb-b5cd-1e00621e3648.json`.

1. Tilføj følgende kode nedenunder:

    ```python
    container_client = get_or_create_container('gps-data')
    blob = container_client.get_blob_client(blob_name)
    ```

    Denne kode henter containerklienten ved hjælp af hjælpeklassen `get_or_create_container` og henter derefter et blobklientobjekt ved hjælp af blobnavnet. Disse blobklienter kan henvise til eksisterende blobs eller, som i dette tilfælde, til en ny blob.

1. Tilføj følgende kode efter dette:

    ```python
    event_body = json.loads(event.get_body().decode('utf-8'))
    blob_body = {
        'device_id' : device_id,
        'timestamp' : event.iothub_metadata['enqueuedtime'],
        'gps': event_body['gps']
    }
    ```

    Dette opbygger indholdet af den blob, der skrives til blob-lager. Det er et JSON-dokument med enheds-ID'et, tidspunktet, hvor telemetrien blev sendt til IoT Hub, samt GPS-koordinaterne fra telemetrien.

    > 💁 It is important to use the enqueued time of the message as opposed to the current time to get the time that the message was sent. It could be sitting on the hub for a while before being picked up if the Functions App is not running.

1. Tilføj følgende nedenunder:

    ```python
    logging.info(f'Writing blob to {blob_name} - {blob_body}')
    blob.upload_blob(json.dumps(blob_body).encode('utf-8'))
    ```

    Denne kode logger, at en blob snart skrives, sammen med dens oplysninger, og uploader derefter blobindholdet som indholdet af den nye blob.

1. Kør Functions-appen. Du vil se, at der skrives blobs for alle GPS-hændelserne i outputtet:

    ```output
    [2021-05-21T01:31:14.325Z] Python EventHub trigger processed an event: {"gps": {"lat": 47.73092, "lon": -122.26206}}
    ...
    [2021-05-21T01:31:14.351Z] Writing blob to gps-sensor/4b6089fe-ba8d-11eb-bc7b-1e00621e3648.json - {'device_id': 'gps-sensor', 'timestamp': '2021-05-21T00:57:53.878Z', 'gps': {'lat': 47.73092, 'lon': -122.26206}}
    ```

    > 💁 Sørg for, at du ikke kører IoT Hub-hændelsesovervågningen samtidig.

> 💁 Du kan finde denne kode i mappen [code/functions](../../../../../3-transport/lessons/2-store-location-data/code/functions) .

### Opgave – kontrollér de uploadede blobs

1. Hvis du vil se de oprettede blobs, kan du enten bruge [Azure Storage Explorer](https://azure.microsoft.com/features/storage-explorer/?WT.mc_id=academic-17441-jabenn), et gratis værktøj, der giver dig mulighed for at se og administrere dine lagerkonti, eller bruge CLI'en.

    1. Hvis du vil bruge CLI'en, skal du først have en kontonøgle. Kør følgende kommando for at hente nøglen:

        ```sh
        az storage account keys list --output table \
                                     --account-name <storage_name>
        ```

        Erstat `<storage_name>` med navnet på lagerkontoen.

        Copy the value of `key1`.

    1. Run the following command to list the blobs in the container:

        ```sh
        az storage blob list --container-name gps-data \
                             --output table \
                             --account-name <storage_name> \
                             --account-key <key1>
        ```

        Erstat `<storage_name>` med navnet på lagerkontoen og `<key1>` med værdien af `key1` , som du kopierede i det forrige trin.

        This will list out all the blobs in the container:

        ```output
        Name                                                  Blob Type    Blob Tier    Length    Content Type              Last Modified              Snapshot
        ----------------------------------------------------  -----------  -----------  --------  ------------------------  -------------------------  ----------
        gps-sensor/1810d55e-b9cf-11eb-9f5b-1e00621e3648.json  BlockBlob    Hot          45        application/octet-stream  2021-05-21T00:54:27+00:00
        gps-sensor/18293e46-b9cf-11eb-9f5b-1e00621e3648.json  BlockBlob    Hot          45        application/octet-stream  2021-05-21T00:54:28+00:00
        gps-sensor/1844549c-b9cf-11eb-9f5b-1e00621e3648.json  BlockBlob    Hot          45        application/octet-stream  2021-05-21T00:54:28+00:00
        gps-sensor/1894d714-b9cf-11eb-9f5b-1e00621e3648.json  BlockBlob    Hot          45        application/octet-stream  2021-05-21T00:54:28+00:00
        ```

    1. Download en af blobsene ved hjælp af følgende kommando:

        ```sh
        az storage blob download --container-name gps-data \
                                 --account-name <storage_name> \
                                 --account-key <key1> \
                                 --name <blob_name> \
                                 --file <file_name>
        ```

        Erstat `<storage_name>` med navnet på lagerkontoen og `<key1>` med værdien af `key1` , som du kopierede i et tidligere trin.

        Replace `<blob_name>` with the full name from the `Name` column of the output of the last step, including the folder name. Replace `<file_name>` with the name of a local file to save the blob to.

    Once downloaded, you can open the JSON file in VS Code, and you will see the blob containing the GPS location details:

    ```json
    {"device_id": "gps-sensor", "timestamp": "2021-05-21T00:57:53.878Z", "gps": {"lat": 47.73092, "lon": -122.26206}}
    ```

### Opgave – udrul din Functions-app til skyen

Nu hvor din Function-app fungerer, kan du udrulle den til skyen.

1. Opret en ny Azure Functions-app ved hjælp af den lagerkonto, du oprettede tidligere. Kald den for eksempel `gps-sensor-` og tilføj en unik identifikator til sidst, f.eks. nogle tilfældige ord eller dit navn.

    > ⚠️ Du kan eventuelt se [vejledningen til oprettelse af en Functions-app i projekt 2, lektion 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---create-the-cloud-resources) hvis du har brug for det.

1. Upload værdierne for `IOT_HUB_CONNECTION_STRING` og `STORAGE_CONNECTION_STRING` til Application Settings

    > ⚠️ Du kan eventuelt se [vejledningen til upload af Application Settings i projekt 2, lektion 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---upload-your-application-settings) hvis du har brug for det.

1. Udrul din lokale Functions-app til skyen.

    > ⚠️ Du kan eventuelt se [vejledningen til udrulning af din Functions-app i projekt 2, lektion 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---deploy-your-functions-app-to-the-cloud) hvis du har brug for det.

---

## 🚀 Udfordring

GPS-data er ikke helt nøjagtige, og de registrerede positioner kan afvige med nogle meter eller mere, især i tunneler og områder med høje bygninger.

Tænk over, hvordan satellitnavigation kan overvinde dette. Hvilke data har din GPS-navigator, som kan hjælpe den med at forudsige din position mere præcist?

## Quiz efter lektionen

[Quiz efter lektionen](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/24)

## Gennemgang og selvstudium

* Læs om strukturerede data på [Wikipedias side om datamodeller](https://wikipedia.org/wiki/Data_model)
* Læs om semistrukturerede data på [Wikipedias side om semistrukturerede data](https://wikipedia.org/wiki/Semi-structured_data)
* Læs om ustrukturerede data på [Wikipedias side om ustrukturerede data](https://wikipedia.org/wiki/Unstructured_data)
* Læs mere om Azure Storage og de forskellige lagertyper i [Azure Storage-dokumentationen](https://docs.microsoft.com/azure/storage/?WT.mc_id=academic-17441-jabenn)

## Opgave

[Undersøg funktionsbindinger](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokument er blevet oversat ved hjælp af AI-oversættelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selvom vi bestræber os på nøjagtighed, skal du være opmærksom på, at automatiserede oversættelser kan indeholde fejl eller unøjagtigheder. Det originale dokument på dets oprindelige sprog bør betragtes som den autoritative kilde. For kritisk information anbefales professionel menneskelig oversættelse. Vi påtager os intet ansvar for misforståelser eller fejltolkninger, der opstår som følge af brugen af denne oversættelse.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->