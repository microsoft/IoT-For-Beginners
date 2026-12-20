# Lagre posisjonsdata

![En oversikt over denne leksjonen i skissenotatform](../../../../../translated_images/no/lesson-12.ca7f53039712a3ec.webp)

> Skissenotat av [Nitya Narasimhan](https://github.com/nitya). Klikk på bildet for å se en større versjon.

## Førleksjonsquiz

[Førleksjonsquiz](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/23)

## Introduksjon

I forrige leksjon lærte du hvordan du bruker en GPS-sensor til å samle inn posisjonsdata. For å bruke disse dataene til å visualisere hvor en lastebil lastet med mat befinner seg, og hvilken rute den kjører, må dataene sendes til en IoT-tjeneste i skyen og deretter lagres et sted.

I denne leksjonen lærer du om de ulike måtene å lagre IoT-data på, og hvordan du lagrer data fra IoT-tjenesten ved hjelp av serverløs kode.

I denne leksjonen skal vi gå gjennom:

* [Strukturerte og ustrukturerte data](#structured-and-unstructured-data)
* [Send GPS-data til en IoT Hub](#send-gps-data-to-an-iot-hub)
* [Varme, lunkne og kalde datastrømmer](#hot-warm-and-cold-paths)
* [Håndter GPS-hendelser ved hjelp av serverløs kode](#handle-gps-events-using-serverless-code)
* [Azure Storage-kontoer](#azure-storage-accounts)
* [Koble serverløs kode til lagring](#connect-your-serverless-code-to-storage)

## Strukturerte og ustrukturerte data

Datasystemer håndterer data, og data finnes i mange ulike former og størrelser. Det kan dreie seg om alt fra enkelttall til store mengder tekst, videoer og bilder, og IoT-data. Data kan vanligvis deles inn i én av to kategorier – *strukturerte* data og *ustrukturerte* data.

* **Strukturerte data** er data med en veldefinert, fast struktur som ikke endres, og som vanligvis tilsvarer datatabeller med relasjoner. Et eksempel er personopplysninger, som navn, fødselsdato og adresse.

* **Ustrukturerte data** er data uten en veldefinert, fast struktur, inkludert data som ofte kan endre struktur. Et eksempel er dokumenter, for eksempel tekstdokumenter eller regneark.

✅ Gjør litt research: Kommer du på andre eksempler på strukturerte og ustrukturerte data?

> 💁 Det finnes også semistrukturerte data, som har en struktur, men som ikke passer inn i faste datatabeller

IoT-data regnes vanligvis som ustrukturerte data.

Tenk deg at du installerer IoT-enheter i en flåte av kjøretøy på en stor kommersiell gård. Du vil kanskje bruke ulike enheter for ulike kjøretøytyper. For eksempel:

* For gårdskjøretøy som traktorer vil du ha GPS-data for å sikre at de arbeider på de riktige jordene
* For lastebiler som frakter mat til lagerbygninger vil du ha GPS-data samt data om hastighet og akselerasjon, slik at du kan forsikre deg om at sjåføren kjører trygt, i tillegg til identifikasjon av kjøring og start-/stoppdata for å sikre at kjøringen følger lokale lover om arbeidstid
* For kjølebiler vil du også ha temperaturdata for å sikre at maten ikke blir for varm eller kald og blir ødelagt under transport

Disse dataene kan endres hele tiden. Hvis IoT-enheten for eksempel befinner seg i førerhuset på en lastebil, kan dataene den sender endres når tilhengeren byttes ut. Den kan for eksempel bare sende temperaturdata når en kjøletilhenger brukes.

✅ Hvilke andre IoT-data kan samles inn? Tenk på hva slags last lastebiler kan frakte, samt vedlikeholdsdata.

Disse dataene varierer fra kjøretøy til kjøretøy, men alle sendes til den samme IoT-tjenesten for behandling. IoT-tjenesten må kunne behandle disse ustrukturerte dataene og lagre dem på en måte som gjør det mulig å søke i eller analysere dem, samtidig som den håndterer ulike datastrukturer.

### SQL- kontra NoSQL-lagring

Databaser er tjenester som lar deg lagre og spørre etter data. Databaser finnes i to typer – SQL og NoSQL

#### SQL-databaser

De første databasene var relasjonelle databaseadministrasjonssystemer (RDBMS), eller relasjonsdatabaser. Disse kalles også SQL-databaser, etter Structured Query Language (SQL) som brukes til å samhandle med dem for å legge til, fjerne, oppdatere eller spørre etter data. Disse databasene består av et skjema – et veldefinert sett med datatabeller, omtrent som et regneark. Hver tabell har flere navngitte kolonner. Når du setter inn data, legger du til en rad i tabellen og fyller inn verdier i kolonnene. Dette holder dataene i en svært fast struktur – selv om du kan la kolonner stå tomme, må du gjøre endringen i databasen hvis du vil legge til en ny kolonne, og fylle inn verdier for de eksisterende radene. Disse databasene er relasjonelle, ved at én tabell kan ha en relasjon til en annen.

![En relasjonsdatabase der ID-en i tabellen Users er knyttet til kolonnen med bruker-ID i tabellen purchases, og ID-en i tabellen products er knyttet til produkt-ID-en i tabellen purchases](../../../../../translated_images/no/sql-database.be160f12bfccefd3.webp)

Hvis du for eksempel lagrer personopplysninger om brukere i en tabell, vil hver bruker ha en unik intern ID som brukes i en rad i en tabell med brukerens navn og adresse. Hvis du deretter vil lagre andre opplysninger om brukeren, for eksempel kjøpene deres, i en annen tabell, vil du ha én kolonne i den nye tabellen for brukerens ID. Når du slår opp en bruker, kan du bruke ID-en til å hente personopplysningene fra én tabell og kjøpene fra en annen.

SQL-databaser er ideelle for lagring av strukturerte data, og når du vil forsikre deg om at dataene samsvarer med skjemaet ditt.

✅ Hvis du ikke har brukt SQL før, kan du bruke litt tid på å lese om det på [Wikipedia-siden om SQL](https://wikipedia.org/wiki/SQL).

Noen kjente SQL-databaser er Microsoft SQL Server, MySQL og PostgreSQL.

✅ Gjør litt research: Les om noen av disse SQL-databasene og hva de kan gjøre.

#### NoSQL-database

NoSQL-databaser kalles NoSQL fordi de ikke har den samme faste strukturen som SQL-databaser. De kalles også dokumentdatabaser, fordi de kan lagre ustrukturerte data, for eksempel dokumenter.

> 💁 Til tross for navnet lar enkelte NoSQL-databaser deg bruke SQL til å spørre etter data.

![Dokumenter i mapper i en NoSQL-database](../../../../../translated_images/no/noqsl-database.62d24ccf5b73f60d.webp)

NoSQL-databaser har ikke et forhåndsdefinert skjema som begrenser hvordan data lagres. I stedet kan du sette inn ustrukturerte data, vanligvis ved hjelp av JSON-dokumenter. Disse dokumentene kan organiseres i mapper, omtrent som filer på datamaskinen din. Hvert dokument kan ha andre felt enn de øvrige dokumentene. Hvis du for eksempel lagrer IoT-data fra gårdskjøretøyene dine, kan noen dokumenter ha felt for akselerometer- og hastighetsdata, mens andre kan ha felt for temperaturen i tilhengeren. Hvis du legger til en ny lastebiltype, for eksempel en med innebygde vekter for å følge med på vekten av produktene den frakter, kan IoT-enheten legge til dette nye feltet, og det kan lagres uten at databasen må endres.

Noen kjente NoSQL-databaser er Azure CosmosDB, MongoDB og CouchDB.

✅ Gjør litt research: Les om noen av disse NoSQL-databasene og hva de kan gjøre.

I denne leksjonen skal du bruke NoSQL-lagring til å lagre IoT-data.

## Send GPS-data til en IoT Hub

I forrige leksjon samlet du inn GPS-data fra en GPS-sensor som var koblet til IoT-enheten din. For å lagre disse IoT-dataene i skyen må du sende dem til en IoT-tjeneste. Nok en gang skal du bruke Azure IoT Hub, den samme IoT-skytjenesten som du brukte i det forrige prosjektet.

![Sender GPS-telemetri fra en IoT-enhet til IoT Hub](../../../../../translated_images/no/gps-telemetry-iot-hub.8115335d51cd2c12.webp)

### Oppgave – send GPS-data til en IoT Hub

1. Opprett en ny IoT Hub med gratisnivået.

    > ⚠️ Du kan se i [instruksjonene for å opprette en IoT Hub fra prosjekt 2, leksjon 4](../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/README.md#create-an-iot-service-in-the-cloud) hvis du trenger det.

    Husk å opprette en ny ressursgruppe. Gi den nye ressursgruppen navnet `gps-sensor`, og gi den nye IoT Hub et unikt navn basert på `gps-sensor`, for eksempel `gps-sensor-<your name>`.

    > 💁 Hvis du fortsatt har IoT Hub-en fra det forrige prosjektet, kan du bruke den på nytt. Husk å bruke navnet på denne IoT Hub-en og ressursgruppen den tilhører når du oppretter andre tjenester.

1. Legg til en ny enhet i IoT Hub. Kall enheten `gps-sensor`. Hent tilkoblingsstrengen for enheten.

1. Oppdater enhetskoden slik at GPS-dataene sendes til den nye IoT Hub-en ved hjelp av enhetens tilkoblingsstreng fra forrige trinn.

    > ⚠️ Du kan se i [instruksjonene for å koble enheten til en IoT fra prosjekt 2, leksjon 4](../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/README.md#connect-your-device-to-the-iot-service) hvis du trenger det.

1. Når du sender GPS-dataene, skal de være i JSON-format som følger:

    ```json
    {
        "gps" :
        {
            "lat" : <latitude>,
            "lon" : <longitude>
        }
    }
    ```

1. Send GPS-data hvert minutt, slik at du ikke bruker opp den daglige meldingskvoten.

Hvis du bruker Wio Terminal, må du huske å legge til alle nødvendige biblioteker og stille klokken ved hjelp av en NTP-server. Koden må også sørge for at alle dataene fra den serielle porten er lest før GPS-posisjonen sendes, ved hjelp av den eksisterende koden fra forrige leksjon. Bruk følgende kode til å konstruere JSON-dokumentet:

```cpp
DynamicJsonDocument doc(1024);
doc["gps"]["lat"] = gps.location.lat();
doc["gps"]["lon"] = gps.location.lng();
```

Hvis du bruker en virtuell IoT-enhet, må du huske å installere alle nødvendige biblioteker ved hjelp av et virtuelt miljø.

For både Raspberry Pi og den virtuelle IoT-enheten skal du bruke den eksisterende koden fra forrige leksjon til å hente bredde- og lengdegrad, og deretter sende dem i riktig JSON-format med følgende kode:

```python
message_json = { "gps" : { "lat":lat, "lon":lon } }
print("Sending telemetry", message_json)
message = Message(json.dumps(message_json))
```

> 💁 Du finner denne koden i mappen [kode/wio-terminal](../../../../../3-transport/lessons/2-store-location-data/code/wio-terminal), [kode/pi](../../../../../3-transport/lessons/2-store-location-data/code/pi) eller [kode/virtual-device](../../../../../3-transport/lessons/2-store-location-data/code/virtual-device) .

Kjør enhetskoden og kontroller at meldinger sendes til IoT Hub ved hjelp av `az iot hub monitor-events` CLI-kommandoen.

## Varme, lunkne og kalde datastrømmer

Data som sendes fra en IoT-enhet til skyen, behandles ikke alltid i sanntid. Noen data må behandles i sanntid, andre data kan behandles litt senere, og andre igjen kan behandles mye senere. Dataflyten til ulike tjenester som behandler dataene på ulike tidspunkter, omtales som varme, lunkne og kalde datastrømmer.

### Varm datastrøm

Den varme datastrømmen viser til data som må behandles i sanntid eller nesten i sanntid. Du bruker data fra den varme datastrømmen til varsler, for eksempel varsler om at et kjøretøy nærmer seg et depot, eller om at temperaturen i en kjølebil er for høy.

For å bruke data fra den varme datastrømmen reagerer koden din på hendelser så snart de mottas av skytjenestene.

### Lunken datastrøm

Den lunkne datastrømmen viser til data som kan behandles en stund etter at de er mottatt, for eksempel til rapportering eller kortsiktig analyse. Du bruker data fra den lunkne datastrømmen til daglige rapporter om kjøretøykilometer, basert på data som ble samlet inn dagen før.

Data fra den lunkne datastrømmen lagres i en eller annen form for lagring som kan åpnes raskt, etter at skytjenesten har mottatt dem.

### Kald datastrøm

Den kalde datastrømmen viser til historiske data, som lagres på lang sikt og behandles når det er behov for det. Du kan for eksempel bruke den kalde datastrømmen til å hente årlige rapporter over kjøretøykilometer eller analysere ruter for å finne den mest optimale ruten og redusere drivstoffkostnadene.

Data fra den kalde datastrømmen lagres i datavarehus – databaser som er laget for å lagre store mengder data som aldri endres, og som raskt og enkelt kan spørres. Vanligvis har du en regelmessig jobb i skyapplikasjonen som kjøres til et fast tidspunkt hver dag, uke eller måned for å flytte data fra lagring for den lunkne datastrømmen til datavarehuset.

✅ Tenk på dataene du har samlet inn så langt i disse leksjonene. Er de data fra en varm, lunken eller kald datastrøm?

## Håndter GPS-hendelser ved hjelp av serverløs kode

Når data sendes til IoT Hub, kan du skrive serverløs kode som lytter etter hendelser som publiseres til det Event Hub-kompatible endepunktet. Dette er den lunkne datastrømmen – dataene lagres og brukes i neste leksjon til rapportering om ruten.

![Sender GPS-telemetri fra en IoT-enhet til IoT Hub og deretter til Azure Functions via en Event Hub-utløser](../../../../../translated_images/no/gps-telemetry-iot-hub-functions.24d3fa5592455e9f.webp)

### Oppgave – håndter GPS-hendelser ved hjelp av serverløs kode

1. Opprett en Azure Functions-app ved hjelp av Azure Functions CLI. Bruk Python-kjøretidsmiljøet, og opprett appen i en mappe kalt `gps-trigger`, og bruk det samme navnet som prosjektnavn for Functions-appen. Sørg for å opprette et virtuelt miljø som skal brukes til dette.

    > ⚠️ Du kan se i [instruksjonene for å opprette et Azure Functions-prosjekt fra prosjekt 2, leksjon 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#create-a-serverless-application) hvis du trenger det.

1. Legg til en IoT Hub-hendelsesutløser som bruker IoT Hubs Event Hub-kompatible endepunkt.

    > ⚠️ Du kan se i [instruksjonene for å opprette en IoT Hub-hendelsesutløser fra prosjekt 2, leksjon 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#create-an-iot-hub-event-trigger) hvis du trenger det.

1. Angi tilkoblingsstrengen for det Event Hub-kompatible endepunktet i `local.settings.json` filen, og bruk nøkkelen for denne oppføringen i `function.json` filen.

1. Bruk Azurite-appen som en lokal lagringsemulator

1. Kjør Functions-appen for å kontrollere at den mottar hendelser fra GPS-enheten. Kontroller at IoT-enheten også kjører og sender GPS-data.

    ```output
    Python EventHub trigger processed an event: {"gps": {"lat": 47.73481, "lon": -122.25701}}
    ```

## Azure Storage-kontoer

![Azure Storage-logoen](../../../../../translated_images/no/azure-storage-logo.605c0f602c640d48.webp)

Azure Storage-kontoer er en lagringstjeneste for generelle formål som kan lagre data på en rekke forskjellige måter. Du kan lagre data som blobber, i køer, i tabeller eller som filer, og alt samtidig.

### Bloblagring

Ordet *Blob* betyr store binære objekter, men har blitt betegnelsen på alle typer ustrukturerte data. Du kan lagre alle slags data i bloblagring, fra JSON-dokumenter som inneholder IoT-data, til bilde- og filmfiler. Bloblagring bruker begrepet *beholdere*, om navngitte bøtter som du kan lagre data i, omtrent som tabeller i en relasjonsdatabase. Disse beholderne kan ha én eller flere mapper for lagring av blobber, og hver mappe kan inneholde andre mapper, på samme måte som filer lagres på harddisken på datamaskinen din.

Du skal bruke bloblagring i denne leksjonen til å lagre IoT-data.

✅ Gjør litt research: Les om [Azure Blob Storage](https://docs.microsoft.com/azure/storage/blobs/storage-blobs-overview?WT.mc_id=academic-17441-jabenn)

### Tabellagring

Tabellagring lar deg lagre semistrukturerte data. Tabellagring er egentlig en NoSQL-database, så du trenger ikke å definere et sett med tabeller på forhånd. Den er imidlertid utformet for å lagre data i én eller flere tabeller, med unike nøkler som identifiserer hver rad.

✅ Gjør litt research: Les om [Azure Table Storage](https://docs.microsoft.com/azure/storage/tables/table-storage-overview?WT.mc_id=academic-17441-jabenn)

### Kølagring

Kølagring lar deg lagre meldinger på opptil 64 KB i en kø. Du kan legge til meldinger bakerst i køen og lese dem fra fronten. Køer lagrer meldinger på ubestemt tid så lenge det fortsatt er lagringsplass, slik at meldinger kan lagres lenge og leses når det er behov for dem. Hvis du for eksempel vil kjøre en månedlig jobb for å behandle GPS-data, kan du legge dem til i en kø hver dag i en måned og deretter behandle alle meldingene i køen ved månedens slutt.

✅ Gjør litt research: Les om [Azure Queue Storage](https://docs.microsoft.com/azure/storage/queues/storage-queues-introduction?WT.mc_id=academic-17441-jabenn)

### Fillagring

Fillagring betyr lagring av filer i skyen, og alle apper eller enheter kan koble til ved hjelp av bransjestandardprotokoller. Du kan skrive filer til fillagring og deretter montere den som en stasjon på PC-en eller Mac-en din.

✅ Gjør litt research: Les om [Azure File Storage](https://docs.microsoft.com/azure/storage/files/storage-files-introduction?WT.mc_id=academic-17441-jabenn)

## Koble den serverløse koden til lagring

Funksjonsappen må nå koble til bloblagring for å lagre meldingene fra IoT Hub. Det finnes to måter å gjøre dette på:

* Koble til bloblagring fra funksjonskoden ved hjelp av bloblagringens Python SDK, og skriv dataene som blobber
* Bruk en utgående funksjonsbinding for å binde returverdien fra funksjonen til bloblagring, slik at blobben lagres automatisk

I denne leksjonen skal du bruke Python SDK for å se hvordan du samhandler med bloblagring.

![Sender GPS-telemetri fra en IoT-enhet til IoT Hub, deretter til Azure Functions via en event hub-utløser, og lagrer den så i bloblagring](../../../../../translated_images/no/save-telemetry-to-storage-from-functions.ed3b1820980097f1.webp)

Dataene lagres som en JSON-blob med følgende format:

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

### Oppgave – koble den serverløse koden til lagring

1. Opprett en Azure Storage-konto. Gi den et navn som `gps<your name>`.

    > ⚠️ Du kan se på [instruksjonene for å opprette en lagringskonto fra prosjekt 2, leksjon 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---create-the-cloud-resources)  hvis nødvendig.

    Hvis du fortsatt har en lagringskonto fra det forrige prosjektet, kan du bruke den på nytt.

    > 💁 Du kan bruke den samme lagringskontoen til å distribuere Azure Functions-appen senere i denne leksjonen.

1. Kjør følgende kommando for å hente tilkoblingsstrengen for lagringskontoen:

    ```sh
    az storage account show-connection-string --output table \
                                              --name <storage_name>
    ```

    Erstatt `<storage_name>` med navnet på lagringskontoen du opprettet i forrige trinn.

1. Legg til en ny oppføring i `local.settings.json` filen for tilkoblingsstrengen til lagringskontoen, ved å bruke verdien fra forrige trinn. Gi den navnet `STORAGE_CONNECTION_STRING`

1. Legg til følgende i `requirements.txt` filen for å installere Azure Storage Pip-pakkene:

    ```sh
    azure-storage-blob
    ```

    Installer pakkene fra denne filen i det virtuelle miljøet ditt.

    > If you get an error, then upgrade your Pip version in your virtual environment to the latest version with the following command, then try again:
    >
    > ```sh
    > pip install --upgrade pip
    > ```

1. I `__init__.py` filen for `iot-hub-trigger`legger du til følgende import-setninger:

    ```python
    import json
    import os
    import uuid
    from azure.storage.blob import BlobServiceClient, PublicAccess
    ```

    Modulen `json` system brukes til å lese og skrive JSON, modulen `os` system brukes til å lese tilkoblingsstrengen, og modulen `uuid` system brukes til å generere en unik ID for GPS-avlesningen.

    The `azure.storage.blob` package contains the Python SDK to work with blob storage.

1. Før metoden `main` legger du til følgende hjelpefunksjon:

    ```python
    def get_or_create_container(name):
        connection_str = os.environ['STORAGE_CONNECTION_STRING']
        blob_service_client = BlobServiceClient.from_connection_string(connection_str)
    
        for container in blob_service_client.list_containers():
            if container.name == name:
                return blob_service_client.get_container_client(container.name)
        
        return blob_service_client.create_container(name, public_access=PublicAccess.Container)
    ```

    Python-blob-SDK-et har ikke en hjelpefunksjon for å opprette en beholder hvis den ikke finnes. Denne koden laster inn tilkoblingsstrengen fra `local.settings.json` filen (eller fra Application Settings når den er distribuert til skyen), og oppretter deretter en `BlobServiceClient` klasse for å samhandle med bloblagringskontoen. Deretter går den gjennom alle beholderne for bloblagringskontoen og leter etter en med det angitte navnet. Hvis den finner en, returnerer den en `ContainerClient` klasse som kan samhandle med beholderen for å opprette blobber. Hvis den ikke finner en, opprettes beholderen, og klienten for den nye beholderen returneres.

    When the new container is created, public access is granted to query the blobs in the container. This will be used in the next lesson to visualize the GPS data on a map.

1. I motsetning til for jordfuktighet ønsker vi med denne koden å lagre hver hendelse. Legg derfor til følgende kode i `for event in events:` løkken i `main` funksjonen, under `logging` setningen:

    ```python
    device_id = event.iothub_metadata['connection-device-id']
    blob_name = f'{device_id}/{str(uuid.uuid1())}.json'
    ```

    Denne koden henter enhets-ID-en fra hendelsesmetadataene og bruker den til å opprette et blobnavn. Blobber kan lagres i mapper, og enhets-ID-en brukes som mappenavn, slik at hver enhet får alle GPS-hendelsene sine i én mappe. Blobnavnet består av denne mappen etterfulgt av et dokumentnavn, atskilt med skråstreker, på samme måte som baner i Linux og macOS (og Windows, men Windows bruker omvendte skråstreker). Dokumentnavnet er en unik ID som genereres ved hjelp av Python-modulen `uuid` , med filtypen `json`.

    For example, for the `gps-sensor` device ID, the blob name might be `gps-sensor/a9487ac2-b9cf-11eb-b5cd-1e00621e3648.json`.

1. Legg til følgende kode nedenfor:

    ```python
    container_client = get_or_create_container('gps-data')
    blob = container_client.get_blob_client(blob_name)
    ```

    Denne koden henter beholderklienten ved hjelp av `get_or_create_container` hjelpeklassen, og henter deretter et blobklientobjekt ved hjelp av blobnavnet. Disse blobklientene kan vise til eksisterende blobber eller, som i dette tilfellet, en ny blob.

1. Legg til følgende kode etter dette:

    ```python
    event_body = json.loads(event.get_body().decode('utf-8'))
    blob_body = {
        'device_id' : device_id,
        'timestamp' : event.iothub_metadata['enqueuedtime'],
        'gps': event_body['gps']
    }
    ```

    Dette bygger innholdet i blobben som skal skrives til bloblagring. Det er et JSON-dokument som inneholder enhets-ID-en, tidspunktet da telemetrien ble sendt til IoT Hub, og GPS-koordinatene fra telemetrien.

    > 💁 It is important to use the enqueued time of the message as opposed to the current time to get the time that the message was sent. It could be sitting on the hub for a while before being picked up if the Functions App is not running.

1. Legg til følgende under denne koden:

    ```python
    logging.info(f'Writing blob to {blob_name} - {blob_body}')
    blob.upload_blob(json.dumps(blob_body).encode('utf-8'))
    ```

    Denne koden logger at en blob snart skal skrives, sammen med detaljene om den, og laster deretter opp blobinnholdet som innholdet i den nye blobben.

1. Kjør Functions-appen. Du vil se at det skrives blobber for alle GPS-hendelsene i utdataene:

    ```output
    [2021-05-21T01:31:14.325Z] Python EventHub trigger processed an event: {"gps": {"lat": 47.73092, "lon": -122.26206}}
    ...
    [2021-05-21T01:31:14.351Z] Writing blob to gps-sensor/4b6089fe-ba8d-11eb-bc7b-1e00621e3648.json - {'device_id': 'gps-sensor', 'timestamp': '2021-05-21T00:57:53.878Z', 'gps': {'lat': 47.73092, 'lon': -122.26206}}
    ```

    > 💁 Pass på at du ikke kjører IoT Hub-hendelsesovervåkeren samtidig.

> 💁 Du finner denne koden i mappen [code/functions](../../../../../3-transport/lessons/2-store-location-data/code/functions) .

### Oppgave – bekreft de opplastede blobbene

1. Hvis du vil vise blobbene som er opprettet, kan du bruke enten [Azure Storage Explorer](https://azure.microsoft.com/features/storage-explorer/?WT.mc_id=academic-17441-jabenn), et gratis verktøy som lar deg vise og administrere lagringskontoene dine, eller CLI.

    1. Hvis du vil bruke CLI, trenger du først en kontonøkkel. Kjør følgende kommando for å hente nøkkelen:

        ```sh
        az storage account keys list --output table \
                                     --account-name <storage_name>
        ```

        Erstatt `<storage_name>` med navnet på lagringskontoen.

        Copy the value of `key1`.

    1. Run the following command to list the blobs in the container:

        ```sh
        az storage blob list --container-name gps-data \
                             --output table \
                             --account-name <storage_name> \
                             --account-key <key1>
        ```

        Erstatt `<storage_name>` med navnet på lagringskontoen, og `<key1>` med verdien for `key1` som du kopierte i forrige trinn.

        This will list out all the blobs in the container:

        ```output
        Name                                                  Blob Type    Blob Tier    Length    Content Type              Last Modified              Snapshot
        ----------------------------------------------------  -----------  -----------  --------  ------------------------  -------------------------  ----------
        gps-sensor/1810d55e-b9cf-11eb-9f5b-1e00621e3648.json  BlockBlob    Hot          45        application/octet-stream  2021-05-21T00:54:27+00:00
        gps-sensor/18293e46-b9cf-11eb-9f5b-1e00621e3648.json  BlockBlob    Hot          45        application/octet-stream  2021-05-21T00:54:28+00:00
        gps-sensor/1844549c-b9cf-11eb-9f5b-1e00621e3648.json  BlockBlob    Hot          45        application/octet-stream  2021-05-21T00:54:28+00:00
        gps-sensor/1894d714-b9cf-11eb-9f5b-1e00621e3648.json  BlockBlob    Hot          45        application/octet-stream  2021-05-21T00:54:28+00:00
        ```

    1. Last ned én av blobbene med følgende kommando:

        ```sh
        az storage blob download --container-name gps-data \
                                 --account-name <storage_name> \
                                 --account-key <key1> \
                                 --name <blob_name> \
                                 --file <file_name>
        ```

        Erstatt `<storage_name>` med navnet på lagringskontoen, og `<key1>` med verdien for `key1` som du kopierte i et tidligere trinn.

        Replace `<blob_name>` with the full name from the `Name` column of the output of the last step, including the folder name. Replace `<file_name>` with the name of a local file to save the blob to.

    Once downloaded, you can open the JSON file in VS Code, and you will see the blob containing the GPS location details:

    ```json
    {"device_id": "gps-sensor", "timestamp": "2021-05-21T00:57:53.878Z", "gps": {"lat": 47.73092, "lon": -122.26206}}
    ```

### Oppgave – distribuer Functions-appen til skyen

Nå som Functions-appen fungerer, kan du distribuere den til skyen.

1. Opprett en ny Azure Functions-app med lagringskontoen du opprettet tidligere. Gi den et navn som `gps-sensor-` og legg til en unik identifikator til slutt, for eksempel noen tilfeldige ord eller navnet ditt.

    > ⚠️ Du kan se på [instruksjonene for å opprette en Functions-app fra prosjekt 2, leksjon 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---create-the-cloud-resources) hvis nødvendig.

1. Last opp `IOT_HUB_CONNECTION_STRING` og `STORAGE_CONNECTION_STRING` verdiene til Application Settings

    > ⚠️ Du kan se på [instruksjonene for å laste opp Application Settings fra prosjekt 2, leksjon 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---upload-your-application-settings) hvis nødvendig.

1. Distribuer den lokale Functions-appen til skyen.

    > ⚠️ Du kan se på [instruksjonene for å distribuere Functions-appen fra prosjekt 2, leksjon 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---deploy-your-functions-app-to-the-cloud) hvis nødvendig.

---

## 🚀 Utfordring

GPS-data er ikke helt nøyaktige, og de registrerte posisjonene kan avvike med flere meter, eller enda mer, særlig i tunneler og områder med høye bygninger.

Tenk over hvordan satellittnavigasjon kan løse dette. Hvilke data har navigasjonsenheten din som kan gjøre det mulig å forutsi posisjonen din mer nøyaktig?

## Quiz etter forelesningen

[Quiz etter forelesningen](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/24)

## Repetisjon og selvstudium

* Les om strukturerte data på [Wikipedia-siden om datamodeller](https://wikipedia.org/wiki/Data_model)
* Les om semistrukturerte data på [Wikipedia-siden om semistrukturerte data](https://wikipedia.org/wiki/Semi-structured_data)
* Les om ustrukturerte data på [Wikipedia-siden om ustrukturerte data](https://wikipedia.org/wiki/Unstructured_data)
* Les mer om Azure Storage og de ulike lagringstypene i [Azure Storage-dokumentasjonen](https://docs.microsoft.com/azure/storage/?WT.mc_id=academic-17441-jabenn)

## Oppgave

[Undersøk funksjonsbindinger](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokumentet er oversatt ved hjelp av AI-oversettelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selv om vi streber etter nøyaktighet, vær oppmerksom på at automatiske oversettelser kan inneholde feil eller unøyaktigheter. Det opprinnelige dokumentet på originalspråket skal betraktes som den autoritative kilden. For kritisk informasjon anbefales profesjonell menneskelig oversettelse. Vi er ikke ansvarlige for eventuelle misforståelser eller feiltolkninger som oppstår ved bruk av denne oversettelsen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->