# Lagra platsdata

![En sketchnote-översikt över den här lektionen](../../../../../translated_images/sv/lesson-12.ca7f53039712a3ec.webp)

> Sketchnote av [Nitya Narasimhan](https://github.com/nitya). Klicka på bilden för en större version.

## Quiz före lektionen

[Quiz före lektionen](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/23)

## Introduktion

I den förra lektionen lärde du dig hur du använder en GPS-sensor för att samla in platsdata. För att använda dessa data till att visualisera var en lastbil lastad med mat befinner sig och hur den färdas, måste de skickas till en IoT-tjänst i molnet och sedan lagras någonstans.

I den här lektionen får du lära dig om olika sätt att lagra IoT-data och hur du lagrar data från din IoT-tjänst med hjälp av serverlös kod.

I den här lektionen går vi igenom:

* [Strukturerade och ostrukturerade data](#structured-and-unstructured-data)
* [Skicka GPS-data till en IoT Hub](#send-gps-data-to-an-iot-hub)
* [Varma, ljumma och kalla dataflöden](#hot-warm-and-cold-paths)
* [Hantera GPS-händelser med serverlös kod](#handle-gps-events-using-serverless-code)
* [Azure Storage-konton](#azure-storage-accounts)
* [Anslut din serverlösa kod till lagring](#connect-your-serverless-code-to-storage)

## Strukturerade och ostrukturerade data

Datorsystem hanterar data, och dessa data finns i alla möjliga former och storlekar. De kan variera från enstaka tal till stora mängder text, videor och bilder samt IoT-data. Data kan vanligtvis delas in i två kategorier – *strukturerade* data och *ostrukturerade* data.

* **Strukturerade data** är data med en väldefinierad, rigid struktur som inte ändras och som vanligtvis motsvarar datatabeller med relationer. Ett exempel är en persons uppgifter, inklusive namn, födelsedatum och adress.

* **Ostrukturerade data** är data utan en väldefinierad, rigid struktur, inklusive data vars struktur kan ändras ofta. Ett exempel är dokument, till exempel textdokument eller kalkylblad.

✅ Gör lite efterforskningar: Kan du komma på några andra exempel på strukturerade och ostrukturerade data?

> 💁 Det finns även halvstrukturerade data. De är strukturerade, men passar inte in i fasta datatabeller

IoT-data betraktas vanligtvis som ostrukturerade data.

Föreställ dig att du utrustar en fordonsflotta på en stor kommersiell gård med IoT-enheter. Du kanske vill använda olika enheter för olika typer av fordon. Till exempel:

* För jordbruksfordon som traktorer vill du ha GPS-data för att säkerställa att de arbetar på rätt fält
* För lastbilar som transporterar mat till lager vill du ha GPS-data samt data om hastighet och acceleration för att säkerställa att föraren kör säkert, samt uppgifter om förarens identitet och start-/och stopptider för att säkerställa att föraren följer lokala arbetstidslagar
* För kylbilar vill du även ha temperaturdata för att säkerställa att maten inte blir för varm eller kall och förstörs under transporten

Dessa data kan förändras hela tiden. Om IoT-enheten till exempel sitter i lastbilshytten kan de data den skickar ändras när släpet byts ut. Den kanske till exempel bara skickar temperaturdata när ett kylsläp används.

✅ Vilka andra IoT-data skulle kunna samlas in? Tänk på vilka typer av laster lastbilar kan transportera samt underhållsdata.

Dessa data varierar från fordon till fordon, men skickas alla till samma IoT-tjänst för bearbetning. IoT-tjänsten måste kunna bearbeta dessa ostrukturerade data och lagra dem på ett sätt som gör att de kan sökas igenom eller analyseras, samtidigt som den kan hantera olika datastrukturer.

### SQL- kontra NoSQL-lagring

Databaser är tjänster där du kan lagra och fråga efter data. Det finns två typer av databaser – SQL och NoSQL

#### SQL-databaser

De första databaserna var relationsdatabashanteringssystem (RDBMS), eller relationsdatabaser. De kallas även SQL-databaser efter Structured Query Language (SQL) som används för att interagera med dem för att lägga till, ta bort, uppdatera eller fråga efter data. Dessa databaser består av ett schema – en väldefinierad uppsättning datatabeller, ungefär som i ett kalkylblad. Varje tabell har flera namngivna kolumner. När du infogar data lägger du till en rad i tabellen och placerar värden i var och en av kolumnerna. Detta håller data i en mycket rigid struktur – även om du kan lämna kolumner tomma måste du ändra databasen om du vill lägga till en ny kolumn och fylla i värden för de befintliga raderna. Dessa databaser är relationella, eftersom en tabell kan ha en relation till en annan.

![En relationsdatabas där ID:t i tabellen User relaterar till kolumnen för användar-ID i tabellen purchases, och ID:t i tabellen products relaterar till produkt-ID:t i tabellen purchases](../../../../../translated_images/sv/sql-database.be160f12bfccefd3.webp)

Om du till exempel lagrade personuppgifter om användare i en tabell skulle varje användare ha ett unikt internt ID som används i en rad i en tabell med användarens namn och adress. Om du sedan ville lagra andra uppgifter om användaren, till exempel hens köp, i en annan tabell, skulle du ha en kolumn i den nya tabellen för användarens ID. När du slår upp en användare kan du använda hens ID för att hämta personuppgifterna från en tabell och köpen från en annan.

SQL-databaser passar utmärkt för att lagra strukturerade data och när du vill säkerställa att data följer ditt schema.

✅ Om du inte har använt SQL tidigare kan du ta en stund och läsa om det på [SQL-sidan på Wikipedia](https://wikipedia.org/wiki/SQL).

Några välkända SQL-databaser är Microsoft SQL Server, MySQL och PostgreSQL.

✅ Gör lite efterforskningar: Läs om några av dessa SQL-databaser och deras funktioner.

#### NoSQL-databaser

NoSQL-databaser kallas NoSQL eftersom de inte har samma rigida struktur som SQL-databaser. De kallas även dokumentdatabaser eftersom de kan lagra ostrukturerade data, till exempel dokument.

> 💁 Trots namnet kan du använda SQL för att fråga efter data i vissa NoSQL-databaser.

![Dokument i mappar i en NoSQL-databas](../../../../../translated_images/sv/noqsl-database.62d24ccf5b73f60d.webp)

NoSQL-databaser har inget fördefinierat schema som begränsar hur data lagras. I stället kan du infoga vilka ostrukturerade data som helst, vanligtvis med hjälp av JSON-dokument. Dessa dokument kan organiseras i mappar, ungefär som filer på datorn. Varje dokument kan ha andra fält än de övriga dokumenten. Om du till exempel lagrade IoT-data från gårdens fordon kan vissa dokument ha fält för accelerometer- och hastighetsdata, medan andra kan ha fält för temperaturen i släpet. Om du lade till en ny lastbilstyp, till exempel en med inbyggda vågar för att hålla reda på vikten av de transporterade varorna, skulle IoT-enheten kunna lägga till det nya fältet och det skulle kunna lagras utan några ändringar i databasen.

Några välkända NoSQL-databaser är Azure CosmosDB, MongoDB och CouchDB.

✅ Gör lite efterforskningar: Läs om några av dessa NoSQL-databaser och deras funktioner.

I den här lektionen använder du NoSQL-lagring för att lagra IoT-data.

## Skicka GPS-data till en IoT Hub

I den förra lektionen samlade du in GPS-data från en GPS-sensor som var ansluten till din IoT-enhet. För att lagra dessa IoT-data i molnet måste du skicka dem till en IoT-tjänst. Även den här gången använder du Azure IoT Hub, samma IoT-molntjänst som du använde i det föregående projektet.

![Skicka GPS-telemetri från en IoT-enhet till IoT Hub](../../../../../translated_images/sv/gps-telemetry-iot-hub.8115335d51cd2c12.webp)

### Uppgift – skicka GPS-data till en IoT Hub

1. Skapa en ny IoT Hub med den kostnadsfria nivån.

    > ⚠️ Du kan hänvisa till [instruktionerna för att skapa en IoT Hub i projekt 2, lektion 4](../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/README.md#create-an-iot-service-in-the-cloud) om det behövs.

    Kom ihåg att skapa en ny resursgrupp. Ge den nya resursgruppen namnet `gps-sensor`, och ge den nya IoT Hub ett unikt namn baserat på `gps-sensor`, till exempel `gps-sensor-<your name>`.

    > 💁 Om du fortfarande har kvar din IoT Hub från det föregående projektet kan du återanvända den. Kom ihåg att använda namnet på den här IoT Hub och resursgruppen den tillhör när du skapar andra tjänster.

1. Lägg till en ny enhet i IoT Hub. Kalla enheten `gps-sensor`. Hämta enhetens anslutningssträng.

1. Uppdatera enhetskoden så att den skickar GPS-data till den nya IoT Hub med hjälp av enhetens anslutningssträng från föregående steg.

    > ⚠️ Du kan hänvisa till [instruktionerna för att ansluta enheten till en IoT från projekt 2, lektion 4](../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/README.md#connect-your-device-to-the-iot-service) om det behövs.

1. När du skickar GPS-data ska du skicka dem som JSON i följande format:

    ```json
    {
        "gps" :
        {
            "lat" : <latitude>,
            "lon" : <longitude>
        }
    }
    ```

1. Skicka GPS-data varje minut så att du inte förbrukar din dagliga meddelandekvot.

Om du använder Wio Terminal ska du komma ihåg att lägga till alla nödvändiga bibliotek och ställa in tiden med en NTP-server. Koden måste också säkerställa att alla data har lästs från serieporten innan GPS-positionen skickas. Använd den befintliga koden från föregående lektion. Använd följande kod för att skapa JSON-dokumentet:

```cpp
DynamicJsonDocument doc(1024);
doc["gps"]["lat"] = gps.location.lat();
doc["gps"]["lon"] = gps.location.lng();
```

Om du använder en virtuell IoT-enhet ska du komma ihåg att installera alla nödvändiga bibliotek med en virtuell miljö.

För både Raspberry Pi och den virtuella IoT-enheten använder du den befintliga koden från föregående lektion för att hämta värdena för latitud och longitud. Skicka dem sedan i rätt JSON-format med följande kod:

```python
message_json = { "gps" : { "lat":lat, "lon":lon } }
print("Sending telemetry", message_json)
message = Message(json.dumps(message_json))
```

> 💁 Du hittar den här koden i mappen [kod/wio-terminal](../../../../../3-transport/lessons/2-store-location-data/code/wio-terminal), [kod/pi](../../../../../3-transport/lessons/2-store-location-data/code/pi) eller [kod/virtual-device](../../../../../3-transport/lessons/2-store-location-data/code/virtual-device) .

Kör enhetskoden och kontrollera att meddelanden skickas till IoT Hub med hjälp av CLI-kommandot `az iot hub monitor-events` .

## Varma, ljumma och kalla dataflöden

Data som flödar från en IoT-enhet till molnet bearbetas inte alltid i realtid. Vissa data måste bearbetas i realtid, andra kan bearbetas en liten stund senare och ytterligare andra kan bearbetas långt senare. Dataflöden till olika tjänster som bearbetar data vid olika tidpunkter kallas varma, ljumma och kalla dataflöden.

### Varmt dataflöde

Ett varmt dataflöde avser data som måste bearbetas i realtid eller nästan i realtid. Du använder varma dataflöden för aviseringar, till exempel för att få en avisering när ett fordon närmar sig en depå eller när temperaturen i en kylbil är för hög.

För att använda varma dataflöden låter du koden reagera på händelser så snart de tas emot av dina molntjänster.

### Ljumt dataflöde

Ett ljumt dataflöde avser data som kan bearbetas en kort stund efter att de har tagits emot, till exempel för rapportering eller kortsiktig analys. Du använder ljumma dataflöden för dagliga rapporter om fordons körsträcka, baserade på data som samlats in föregående dag.

Ljumma data lagras i någon typ av lagring i molntjänsten så snart de har tagits emot, så att de snabbt kan hämtas.

### Kallt dataflöde

Ett kallt dataflöde avser historiska data som lagras långsiktigt och bearbetas när det behövs. Du kan till exempel använda kalla dataflöden för att ta fram årliga rapporter om fordonens körsträcka eller analysera rutter för att hitta den mest optimala rutten och minska bränslekostnaderna.

Kalla data lagras i datalager – databaser som är utformade för att lagra stora mängder data som aldrig ändras och som snabbt och enkelt kan efterfrågas. Vanligtvis har du ett regelbundet jobb i molnprogrammet som körs vid en bestämd tid varje dag, vecka eller månad för att flytta data från lagring för ljumma dataflöden till datalagret.

✅ Fundera på de data du har samlat in hittills i de här lektionerna. Är de data från ett varmt, ljumt eller kallt dataflöde?

## Hantera GPS-händelser med serverlös kod

När data flödar in i din IoT Hub kan du skriva serverlös kod som lyssnar efter händelser som publiceras till den Event Hub-kompatibla slutpunkten. Detta är det ljumma dataflödet – dessa data lagras och används i nästa lektion för att rapportera om resan.

![Skicka GPS-telemetri från en IoT-enhet till IoT Hub och sedan till Azure Functions via en Event Hub-utlösare](../../../../../translated_images/sv/gps-telemetry-iot-hub-functions.24d3fa5592455e9f.webp)

### Uppgift – hantera GPS-händelser med serverlös kod

1. Skapa en Azure Functions-app med Azure Functions CLI. Använd Python-körmiljön och skapa appen i en mapp som heter `gps-trigger`, och använd samma namn som projektnamn för Functions-appen. Se till att du skapar en virtuell miljö för detta.

    > ⚠️ Du kan hänvisa till [instruktionerna för att skapa ett Azure Functions-projekt i projekt 2, lektion 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#create-a-serverless-application) om det behövs.

1. Lägg till en IoT Hub-händelseutlösare som använder IoT Hubs Event Hub-kompatibla slutpunkt.

    > ⚠️ Du kan hänvisa till [instruktionerna för att skapa en IoT Hub-händelseutlösare i projekt 2, lektion 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#create-an-iot-hub-event-trigger) om det behövs.

1. Ange anslutningssträngen för den Event Hub-kompatibla slutpunkten i filen `local.settings.json` och använd nyckeln för den posten i filen `function.json` .

1. Använd Azurite-appen som lokal lagringsemulator

1. Kör Functions-appen och kontrollera att den tar emot händelser från GPS-enheten. Se till att IoT-enheten också körs och skickar GPS-data.

    ```output
    Python EventHub trigger processed an event: {"gps": {"lat": 47.73481, "lon": -122.25701}}
    ```

## Azure Storage-konton

![Azure Storage-logotypen](../../../../../translated_images/sv/azure-storage-logo.605c0f602c640d48.webp)

Azure Storage Accounts är en lagringstjänst för allmänt bruk som kan lagra data på många olika sätt. Du kan lagra data som blobbar, i köer, i tabeller eller som filer – och allt samtidigt.

### Bloblagring

Ordet *blob* betyder stora binära objekt, men har kommit att beteckna alla typer av ostrukturerade data. Du kan lagra alla slags data i bloblagring, från JSON-dokument som innehåller IoT-data till bild- och filmfiler. Bloblagring använder sig av *containrar*, som är namngivna behållare där du kan lagra data, ungefär som tabeller i en relationsdatabas. Dessa containrar kan innehålla en eller flera mappar för blobbar, och varje mapp kan innehålla andra mappar, på samma sätt som filer lagras på datorns hårddisk.

I den här lektionen använder du bloblagring för att lagra IoT-data.

✅ Läs på: Läs om [Azure Blob Storage](https://docs.microsoft.com/azure/storage/blobs/storage-blobs-overview?WT.mc_id=academic-17441-jabenn)

### Tabellagring

Med tabellagring kan du lagra halvstrukturerade data. Tabellagring är egentligen en NoSQL-databas, så det krävs inte att en uppsättning tabeller definieras i förväg. Den är däremot utformad för att lagra data i en eller flera tabeller, med unika nycklar som identifierar varje rad.

✅ Läs på: Läs om [Azure Table Storage](https://docs.microsoft.com/azure/storage/tables/table-storage-overview?WT.mc_id=academic-17441-jabenn)

### Kölager

Med kölagring kan du lagra meddelanden på upp till 64 KB i en kö. Du kan lägga till meddelanden längst bak i kön och läsa dem från köns främre ände. Meddelanden lagras i köer så länge det finns lagringsutrymme kvar, vilket gör det möjligt att lagra meddelanden under lång tid och sedan läsa dem när det behövs. Om du till exempel vill köra ett månadsjobb för att bearbeta GPS-data kan du lägga till data i en kö varje dag under en månad och sedan bearbeta alla meddelanden i kön i slutet av månaden.

✅ Läs på: Läs om [Azure Queue Storage](https://docs.microsoft.com/azure/storage/queues/storage-queues-introduction?WT.mc_id=academic-17441-jabenn)

### Fillagring

Fillagring innebär att filer lagras i molnet. Appar och enheter kan ansluta med branschstandardiserade protokoll. Du kan skriva filer till fillagring och sedan montera den som en enhet på din PC eller Mac.

✅ Läs på: Läs om [Azure File Storage](https://docs.microsoft.com/azure/storage/files/storage-files-introduction?WT.mc_id=academic-17441-jabenn)

## Anslut din serverlösa kod till lagring

Din funktionsapp behöver nu ansluta till bloblagring för att lagra meddelandena från IoT Hub. Det finns två sätt att göra detta:

* Anslut till bloblagring inifrån funktionskoden med bloblagringens Python-SDK och skriv data som blobbar
* Använd en funktionsbindning för utdata för att binda funktionens returvärde till bloblagring och låta blobben sparas automatiskt

I den här lektionen använder du Python-SDK:n för att se hur du interagerar med bloblagring.

![Skicka GPS-telemetri från en IoT-enhet till IoT Hub, sedan till Azure Functions via en händelsehubbutlösare och därefter spara den i bloblagring](../../../../../translated_images/sv/save-telemetry-to-storage-from-functions.ed3b1820980097f1.webp)

Data sparas som en JSON-blob med följande format:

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

### Uppgift – anslut din serverlösa kod till lagring

1. Skapa ett Azure Storage-konto. Ge det ett namn i stil med `gps<your name>`.

    > ⚠️ Du kan vid behov följa [anvisningarna för att skapa ett lagringskonto i projekt 2, lektion 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---create-the-cloud-resources)  om det behövs.

    Om du fortfarande har ett lagringskonto från det föregående projektet kan du återanvända det.

    > 💁 Du kan använda samma lagringskonto för att distribuera din Azure Functions-app senare i den här lektionen.

1. Kör följande kommando för att hämta anslutningssträngen för lagringskontot:

    ```sh
    az storage account show-connection-string --output table \
                                              --name <storage_name>
    ```

    Ersätt `<storage_name>` med namnet på lagringskontot som du skapade i föregående steg.

1. Lägg till en ny post i `local.settings.json` filen för anslutningssträngen till lagringskontot med värdet från föregående steg. Döp den till `STORAGE_CONNECTION_STRING`

1. Lägg till följande i `requirements.txt` filen för att installera Azure Storage-Pip-paketen:

    ```sh
    azure-storage-blob
    ```

    Installera paketen från den här filen i din virtuella miljö.

    > If you get an error, then upgrade your Pip version in your virtual environment to the latest version with the following command, then try again:
    >
    > ```sh
    > pip install --upgrade pip
    > ```

1. I `__init__.py` filen för `iot-hub-trigger`lägger du till följande importinstruktioner:

    ```python
    import json
    import os
    import uuid
    from azure.storage.blob import BlobServiceClient, PublicAccess
    ```

    Modulen `json` system används för att läsa och skriva JSON, modulen `os` system används för att läsa anslutningssträngen och modulen `uuid` system används för att generera ett unikt ID för GPS-avläsningen.

    The `azure.storage.blob` package contains the Python SDK to work with blob storage.

1. Lägg till följande hjälpfunktion före metoden `main` :

    ```python
    def get_or_create_container(name):
        connection_str = os.environ['STORAGE_CONNECTION_STRING']
        blob_service_client = BlobServiceClient.from_connection_string(connection_str)
    
        for container in blob_service_client.list_containers():
            if container.name == name:
                return blob_service_client.get_container_client(container.name)
        
        return blob_service_client.create_container(name, public_access=PublicAccess.Container)
    ```

    Pythons blob-SDK har ingen hjälpfunktion för att skapa en container om den inte finns. Den här koden läser in anslutningssträngen från `local.settings.json` filen (eller från programinställningarna när den distribuerats till molnet)och skapar sedan en klass av den här typen för att interagera med bloblagringskontot. Därefter går den igenom alla containrar i bloblagringskontot och letar efter en med det angivna namnet. Om den hittar en returnerar den en `BlobServiceClient` klass som kan interagera med containern för att skapa blobbar. Om ingen container hittas skapas den, och klienten för den nya containern returneras. `ContainerClient` klass som kan interagera med containern för att skapa blobbar. Om ingen container hittas skapas den, och klienten för den nya containern returneras.

    When the new container is created, public access is granted to query the blobs in the container. This will be used in the next lesson to visualize the GPS data on a map.

1. Till skillnad från fukthalten i jorden vill vi med den här koden lagra varje händelse. Lägg därför till följande kod i `for event in events:` loopen i `main` funktionen, nedanför `logging` satsen:

    ```python
    device_id = event.iothub_metadata['connection-device-id']
    blob_name = f'{device_id}/{str(uuid.uuid1())}.json'
    ```

    Den här koden hämtar enhets-ID:t från händelsens metadata och använder det sedan för att skapa ett blobnamn. Blobbar kan lagras i mappar, och enhets-ID:t används som mappnamn så att varje enhet får alla sina GPS-händelser i en egen mapp. Blobnamnet består av den här mappen följd av ett dokumentnamn, avgränsade med snedstreck, på samma sätt som sökvägar i Linux och macOS (och även Windows, men i Windows används omvända snedstreck). Dokumentnamnet är ett unikt ID som genereras med Pythons `uuid` modul, och filtypen är `json`.

    For example, for the `gps-sensor` device ID, the blob name might be `gps-sensor/a9487ac2-b9cf-11eb-b5cd-1e00621e3648.json`.

1. Lägg till följande kod nedanför detta:

    ```python
    container_client = get_or_create_container('gps-data')
    blob = container_client.get_blob_client(blob_name)
    ```

    Den här koden hämtar containerklienten med hjälp av hjälpklassen `get_or_create_container` och hämtar sedan ett blobklientobjekt med blobnamnet. Dessa blobklienter kan referera till befintliga blobbar eller, som i det här fallet, en ny blob.

1. Lägg till följande kod efter detta:

    ```python
    event_body = json.loads(event.get_body().decode('utf-8'))
    blob_body = {
        'device_id' : device_id,
        'timestamp' : event.iothub_metadata['enqueuedtime'],
        'gps': event_body['gps']
    }
    ```

    Detta skapar innehållet i blobben som ska skrivas till bloblagringen. Det är ett JSON-dokument som innehåller enhets-ID:t, tidpunkten då telemetrin skickades till IoT Hub och GPS-koordinaterna från telemetrin.

    > 💁 It is important to use the enqueued time of the message as opposed to the current time to get the time that the message was sent. It could be sitting on the hub for a while before being picked up if the Functions App is not running.

1. Lägg till följande kod nedanför detta:

    ```python
    logging.info(f'Writing blob to {blob_name} - {blob_body}')
    blob.upload_blob(json.dumps(blob_body).encode('utf-8'))
    ```

    Den här koden loggar att en blob snart ska skrivas, tillsammans med dess uppgifter, och laddar sedan upp blobinnehållet som innehåll i den nya blobben.

1. Kör Functions-appen. Du ser blobbar skapas för alla GPS-händelser i utdata:

    ```output
    [2021-05-21T01:31:14.325Z] Python EventHub trigger processed an event: {"gps": {"lat": 47.73092, "lon": -122.26206}}
    ...
    [2021-05-21T01:31:14.351Z] Writing blob to gps-sensor/4b6089fe-ba8d-11eb-bc7b-1e00621e3648.json - {'device_id': 'gps-sensor', 'timestamp': '2021-05-21T00:57:53.878Z', 'gps': {'lat': 47.73092, 'lon': -122.26206}}
    ```

    > 💁 Se till att IoT Hub-händelseövervakaren inte körs samtidigt.

> 💁 Du hittar den här koden i mappen [kod/funktioner](../../../../../3-transport/lessons/2-store-location-data/code/functions) .

### Uppgift – verifiera de uppladdade blobbarna

1. Om du vill visa de skapade blobbarna kan du använda antingen [Azure Storage Explorer](https://azure.microsoft.com/features/storage-explorer/?WT.mc_id=academic-17441-jabenn), ett kostnadsfritt verktyg som låter dig visa och hantera dina lagringskonton, eller CLI:n.

    1. Om du vill använda CLI:n behöver du först en kontonyckel. Kör följande kommando för att hämta den här nyckeln:

        ```sh
        az storage account keys list --output table \
                                     --account-name <storage_name>
        ```

        Ersätt `<storage_name>` med namnet på lagringskontot.

        Copy the value of `key1`.

    1. Run the following command to list the blobs in the container:

        ```sh
        az storage blob list --container-name gps-data \
                             --output table \
                             --account-name <storage_name> \
                             --account-key <key1>
        ```

        Ersätt `<storage_name>` med namnet på lagringskontot och `<key1>` med värdet för `key1` som du kopierade i föregående steg.

        This will list out all the blobs in the container:

        ```output
        Name                                                  Blob Type    Blob Tier    Length    Content Type              Last Modified              Snapshot
        ----------------------------------------------------  -----------  -----------  --------  ------------------------  -------------------------  ----------
        gps-sensor/1810d55e-b9cf-11eb-9f5b-1e00621e3648.json  BlockBlob    Hot          45        application/octet-stream  2021-05-21T00:54:27+00:00
        gps-sensor/18293e46-b9cf-11eb-9f5b-1e00621e3648.json  BlockBlob    Hot          45        application/octet-stream  2021-05-21T00:54:28+00:00
        gps-sensor/1844549c-b9cf-11eb-9f5b-1e00621e3648.json  BlockBlob    Hot          45        application/octet-stream  2021-05-21T00:54:28+00:00
        gps-sensor/1894d714-b9cf-11eb-9f5b-1e00621e3648.json  BlockBlob    Hot          45        application/octet-stream  2021-05-21T00:54:28+00:00
        ```

    1. Ladda ned en av blobbarna med följande kommando:

        ```sh
        az storage blob download --container-name gps-data \
                                 --account-name <storage_name> \
                                 --account-key <key1> \
                                 --name <blob_name> \
                                 --file <file_name>
        ```

        Ersätt `<storage_name>` med namnet på lagringskontot och `<key1>` med värdet för `key1` som du kopierade i ett tidigare steg.

        Replace `<blob_name>` with the full name from the `Name` column of the output of the last step, including the folder name. Replace `<file_name>` with the name of a local file to save the blob to.

    Once downloaded, you can open the JSON file in VS Code, and you will see the blob containing the GPS location details:

    ```json
    {"device_id": "gps-sensor", "timestamp": "2021-05-21T00:57:53.878Z", "gps": {"lat": 47.73092, "lon": -122.26206}}
    ```

### Uppgift – distribuera din Functions-app till molnet

Nu när funktionsappen fungerar kan du distribuera den till molnet.

1. Skapa en ny Azure Functions-app med det lagringskonto du skapade tidigare. Ge den ett namn i stil med `gps-sensor-` och lägg till en unik identifierare i slutet, till exempel några slumpmässiga ord eller ditt namn.

    > ⚠️ Du kan vid behov följa [anvisningarna för att skapa en Functions-app i projekt 2, lektion 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---create-the-cloud-resources) om det behövs.

1. Ladda upp värdena för `IOT_HUB_CONNECTION_STRING` och `STORAGE_CONNECTION_STRING` till programinställningarna

    > ⚠️ Du kan vid behov följa [anvisningarna för att ladda upp programinställningar i projekt 2, lektion 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---upload-your-application-settings) om det behövs.

1. Distribuera din lokala Functions-app till molnet.

    > ⚠️ Du kan vid behov följa [anvisningarna för att distribuera din Functions-app i projekt 2, lektion 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---deploy-your-functions-app-to-the-cloud) om det behövs.

---

## 🚀 Utmaning

GPS-data är inte helt exakta, och de upptäckta platserna kan avvika med flera meter eller mer, särskilt i tunnlar och områden med höga byggnader.

Fundera på hur satellitnavigering skulle kunna lösa detta. Vilka data har din GPS-navigator som gör att den kan göra bättre förutsägelser om din position?

## Kunskapsquiz efter lektionen

[Kunskapsquiz efter lektionen](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/24)

## Repetition och självstudier

* Läs om strukturerade data på [Wikipedia-sidan om datamodeller](https://wikipedia.org/wiki/Data_model)
* Läs om halvstrukturerade data på [Wikipedia-sidan om halvstrukturerade data](https://wikipedia.org/wiki/Semi-structured_data)
* Läs om ostrukturerade data på [Wikipedia-sidan om ostrukturerade data](https://wikipedia.org/wiki/Unstructured_data)
* Läs mer om Azure Storage och de olika lagringstyperna i [Azure Storage-dokumentationen](https://docs.microsoft.com/azure/storage/?WT.mc_id=academic-17441-jabenn)

## Uppgift

[Undersök funktionsbindningar](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfriskrivning**:
Detta dokument har översatts med hjälp av AI-översättningstjänsten [Co-op Translator](https://github.com/Azure/co-op-translator). Även om vi strävar efter noggrannhet, var vänlig notera att automatiska översättningar kan innehålla fel eller brister. Det ursprungliga dokumentet på dess modersmål bör betraktas som den auktoritativa källan. För kritisk information rekommenderas professionell mänsklig översättning. Vi ansvarar inte för några missförstånd eller feltolkningar som uppstår till följd av användningen av denna översättning.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->