# Standortdaten speichern

![Eine Sketchnote-Übersicht zu dieser Lektion](../../../../../translated_images/de/lesson-12.ca7f53039712a3ec.webp)

> Sketchnote von [Nitya Narasimhan](https://github.com/nitya). Klicken Sie auf das Bild, um eine größere Version anzuzeigen.

## Quiz vor der Lektion

[Quiz vor der Lektion](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/23)

## Einführung

In der letzten Lektion haben Sie gelernt, wie Sie mit einem GPS-Sensor Standortdaten erfassen. Damit diese Daten verwendet werden können, um den Standort eines mit Lebensmitteln beladenen Lastwagens und seine Fahrt zu visualisieren, müssen sie an einen IoT-Dienst in der Cloud gesendet und anschließend irgendwo gespeichert werden.

In dieser Lektion lernen Sie verschiedene Möglichkeiten zur Speicherung von IoT-Daten kennen und erfahren, wie Sie Daten aus Ihrem IoT-Dienst mithilfe von serverlosem Code speichern.

In dieser Lektion behandeln wir:

* [Strukturierte und unstrukturierte Daten](#structured-and-unstructured-data)
* [GPS-Daten an einen IoT Hub senden](#send-gps-data-to-an-iot-hub)
* [Hot-, Warm- und Cold-Pfade](#hot-warm-and-cold-paths)
* [GPS-Ereignisse mit serverlosem Code verarbeiten](#handle-gps-events-using-serverless-code)
* [Azure Storage-Konten](#azure-storage-accounts)
* [Serverlosen Code mit Speicher verbinden](#connect-your-serverless-code-to-storage)

## Strukturierte und unstrukturierte Daten

Computersysteme verarbeiten Daten, und diese Daten können ganz unterschiedliche Formen und Größen haben. Sie reichen von einzelnen Zahlen über große Textmengen bis hin zu Videos, Bildern und IoT-Daten. Daten lassen sich üblicherweise in zwei Kategorien einteilen: *strukturierte* Daten und *unstrukturierte* Daten.

* **Strukturierte Daten** sind Daten mit einer klar definierten, starren Struktur, die sich nicht ändert und üblicherweise Tabellen mit Beziehungen zwischen den Daten entspricht. Ein Beispiel sind die persönlichen Angaben einer Person, darunter Name, Geburtsdatum und Adresse.

* **Unstrukturierte Daten** sind Daten ohne klar definierte, starre Struktur. Dazu gehören auch Daten, deren Struktur sich häufig ändern kann. Ein Beispiel sind Dokumente wie Texte oder Tabellenkalkulationen.

✅ Recherchieren Sie: Fallen Ihnen weitere Beispiele für strukturierte und unstrukturierte Daten ein?

> 💁 Es gibt auch semistrukturierte Daten: Sie sind strukturiert, passen aber nicht in feste Datentabellen.

IoT-Daten gelten üblicherweise als unstrukturierte Daten.

Stellen Sie sich vor, Sie würden einem Fuhrpark auf einem großen landwirtschaftlichen Betrieb IoT-Geräte hinzufügen. Vielleicht möchten Sie für verschiedene Fahrzeugtypen unterschiedliche Geräte einsetzen. Zum Beispiel:

* Bei landwirtschaftlichen Fahrzeugen wie Traktoren benötigen Sie GPS-Daten, um sicherzustellen, dass sie auf den richtigen Feldern eingesetzt werden.
* Bei Lieferwagen, die Lebensmittel zu Lagerhäusern transportieren, benötigen Sie neben GPS-Daten auch Geschwindigkeits- und Beschleunigungsdaten, um sicheres Fahren zu gewährleisten, sowie Fahreridentität und Start-/Stoppdaten, um die Einhaltung der örtlichen Gesetze zu Arbeitszeiten sicherzustellen.
* Bei Kühltransportern benötigen Sie außerdem Temperaturdaten, um sicherzustellen, dass die Lebensmittel während des Transports nicht zu warm oder zu kalt werden und verderben.

Diese Daten können sich ständig ändern. Befindet sich das IoT-Gerät beispielsweise in der Fahrerkabine eines Lastwagens, können sich die gesendeten Daten ändern, wenn der Anhänger gewechselt wird. So werden etwa Temperaturdaten nur gesendet, wenn ein Kühlanhänger verwendet wird.

✅ Welche weiteren IoT-Daten könnten erfasst werden? Denken Sie an die Arten von Ladung, die Lastwagen transportieren können, sowie an Wartungsdaten.

Diese Daten unterscheiden sich von Fahrzeug zu Fahrzeug, werden aber alle an denselben IoT-Dienst zur Verarbeitung gesendet. Der IoT-Dienst muss diese unstrukturierten Daten verarbeiten und so speichern können, dass sie durchsucht oder analysiert werden können und zugleich unterschiedliche Datenstrukturen unterstützen.

### SQL- und NoSQL-Speicher

Datenbanken sind Dienste, mit denen Sie Daten speichern und abfragen können. Es gibt zwei Arten von Datenbanken: SQL und NoSQL.

#### SQL-Datenbanken

Bei den ersten Datenbanken handelte es sich um relationale Datenbankmanagementsysteme (RDBMS), auch relationale Datenbanken genannt. Sie werden nach der Structured Query Language auch als SQL-Datenbanken bezeichnet (SQL) , die zum Hinzufügen, Entfernen, Aktualisieren oder Abfragen von Daten verwendet wird. Diese Datenbanken verfügen über ein Schema – eine genau definierte Sammlung von Datentabellen, ähnlich einer Tabellenkalkulation. Jede Tabelle umfasst mehrere benannte Spalten. Wenn Sie Daten einfügen, fügen Sie der Tabelle eine Zeile hinzu und tragen Werte in die einzelnen Spalten ein. Dadurch bleiben die Daten in einer sehr starren Struktur – Sie können zwar Spalten leer lassen, aber wenn Sie eine neue Spalte hinzufügen möchten, müssen Sie dies in der Datenbank tun und Werte für die vorhandenen Zeilen eintragen. Diese Datenbanken sind relational, das heißt, eine Tabelle kann mit einer anderen verknüpft sein.

![Eine relationale Datenbank, in der die ID der Tabelle „User“ mit der Spalte „user ID“ der Tabelle „purchases“ und die ID der Tabelle „products“ mit der Produkt-ID der Tabelle „purchases“ verknüpft ist](../../../../../translated_images/de/sql-database.be160f12bfccefd3.webp)

Wenn Sie beispielsweise die persönlichen Angaben von Benutzern in einer Tabelle speichern, gibt es für jeden Benutzer eine eindeutige interne ID, die in einer Zeile mit dem Namen und der Adresse des Benutzers verwendet wird. Möchten Sie anschließend weitere Angaben zu diesem Benutzer, etwa seine Käufe, in einer anderen Tabelle speichern, enthält die neue Tabelle eine Spalte mit der ID des Benutzers. Wenn Sie einen Benutzer suchen, können Sie seine ID verwenden, um seine persönlichen Angaben aus der einen Tabelle und seine Käufe aus einer anderen Tabelle abzurufen.

SQL-Datenbanken eignen sich ideal zum Speichern strukturierter Daten und wenn Sie sicherstellen möchten, dass die Daten Ihrem Schema entsprechen.

✅ Wenn Sie SQL noch nicht verwendet haben, nehmen Sie sich einen Moment Zeit und lesen Sie die [SQL-Seite auf Wikipedia](https://wikipedia.org/wiki/SQL).

Zu den bekannten SQL-Datenbanken gehören Microsoft SQL Server, MySQL und PostgreSQL.

✅ Recherchieren Sie: Informieren Sie sich über einige dieser SQL-Datenbanken und ihre Funktionen.

#### NoSQL-Datenbanken

NoSQL-Datenbanken heißen NoSQL, weil sie nicht dieselbe starre Struktur wie SQL-Datenbanken haben. Sie werden auch Dokumentdatenbanken genannt, da sie unstrukturierte Daten wie Dokumente speichern können.

> 💁 Trotz ihres Namens können Sie bei einigen NoSQL-Datenbanken SQL zum Abfragen der Daten verwenden.

![Dokumente in Ordnern einer NoSQL-Datenbank](../../../../../translated_images/de/noqsl-database.62d24ccf5b73f60d.webp)

NoSQL-Datenbanken haben kein vordefiniertes Schema, das die Speicherung von Daten einschränkt. Stattdessen können Sie beliebige unstrukturierte Daten einfügen, üblicherweise in Form von JSON-Dokumenten. Diese Dokumente lassen sich ähnlich wie Dateien auf Ihrem Computer in Ordnern organisieren. Jedes Dokument kann andere Felder enthalten als die übrigen Dokumente. Wenn Sie beispielsweise IoT-Daten von Ihren landwirtschaftlichen Fahrzeugen speichern, können einige Dokumente Felder für Beschleunigungsmesser- und Geschwindigkeitsdaten enthalten, andere hingegen Felder für die Temperatur im Anhänger. Wenn Sie einen neuen Lastwagentyp hinzufügen, etwa einen mit integrierten Waagen zur Erfassung des Gewichts der transportierten Erzeugnisse, könnte Ihr IoT-Gerät dieses neue Feld hinzufügen, das dann ohne Änderungen an der Datenbank gespeichert werden kann.

Zu den bekannten NoSQL-Datenbanken gehören Azure CosmosDB, MongoDB und CouchDB.

✅ Recherchieren Sie: Informieren Sie sich über einige dieser NoSQL-Datenbanken und ihre Funktionen.

In dieser Lektion verwenden Sie NoSQL-Speicher, um IoT-Daten zu speichern.

## GPS-Daten an einen IoT Hub senden

In der letzten Lektion haben Sie GPS-Daten von einem GPS-Sensor erfasst, der mit Ihrem IoT-Gerät verbunden ist. Um diese IoT-Daten in der Cloud zu speichern, müssen Sie sie an einen IoT-Dienst senden. Auch hier verwenden Sie Azure IoT Hub, denselben IoT-Cloud-Dienst wie im vorherigen Projekt.

![GPS-Telemetriedaten von einem IoT-Gerät an IoT Hub senden](../../../../../translated_images/de/gps-telemetry-iot-hub.8115335d51cd2c12.webp)

### Aufgabe – GPS-Daten an einen IoT Hub senden

1. Erstellen Sie mit dem kostenlosen Tarif einen neuen IoT Hub.

    > ⚠️ Bei Bedarf können Sie die [Anleitung zum Erstellen eines IoT Hub aus Projekt 2, Lektion 4](../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/README.md#create-an-iot-service-in-the-cloud) heranziehen.

    Denken Sie daran, eine neue Ressourcengruppe zu erstellen. Nennen Sie die neue Ressourcengruppe `gps-sensor`und geben Sie dem neuen IoT Hub einen eindeutigen Namen, der auf `gps-sensor`basiert, zum Beispiel `gps-sensor-<your name>`.

    > 💁 Wenn Sie Ihren IoT Hub aus dem vorherigen Projekt noch haben, können Sie ihn wiederverwenden. Denken Sie daran, beim Erstellen anderer Dienste den Namen dieses IoT Hub und der Ressourcengruppe zu verwenden, zu der er gehört.

1. Fügen Sie dem IoT Hub ein neues Gerät hinzu. Nennen Sie dieses Gerät `gps-sensor`. Rufen Sie die Verbindungszeichenfolge des Geräts ab.

1. Aktualisieren Sie Ihren Gerätecode, damit er die GPS-Daten mithilfe der Geräteverbindungszeichenfolge aus dem vorherigen Schritt an den neuen IoT Hub sendet.

    > ⚠️ Bei Bedarf können Sie die [Anleitung zum Verbinden Ihres Geräts mit einem IoT Hub aus Projekt 2, Lektion 4](../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/README.md#connect-your-device-to-the-iot-service) heranziehen.

1. Senden Sie die GPS-Daten im folgenden Format als JSON:

    ```json
    {
        "gps" :
        {
            "lat" : <latitude>,
            "lon" : <longitude>
        }
    }
    ```

1. Senden Sie die GPS-Daten jede Minute, damit Sie Ihr tägliches Nachrichtenkontingent nicht aufbrauchen.

Wenn Sie das Wio Terminal verwenden, denken Sie daran, alle erforderlichen Bibliotheken hinzuzufügen und die Zeit mithilfe eines NTP-Servers einzustellen. Ihr Code muss außerdem sicherstellen, dass vor dem Senden des GPS-Standorts alle Daten vom seriellen Anschluss gelesen wurden. Verwenden Sie dazu den vorhandenen Code aus der letzten Lektion. Erstellen Sie das JSON-Dokument mit folgendem Code:

```cpp
DynamicJsonDocument doc(1024);
doc["gps"]["lat"] = gps.location.lat();
doc["gps"]["lon"] = gps.location.lng();
```

Wenn Sie ein virtuelles IoT-Gerät verwenden, denken Sie daran, alle benötigten Bibliotheken mithilfe einer virtuellen Umgebung zu installieren.

Verwenden Sie sowohl für den Raspberry Pi als auch für das virtuelle IoT-Gerät den vorhandenen Code aus der letzten Lektion, um die Werte für Breiten- und Längengrad abzurufen. Senden Sie sie anschließend mit folgendem Code im richtigen JSON-Format:

```python
message_json = { "gps" : { "lat":lat, "lon":lon } }
print("Sending telemetry", message_json)
message = Message(json.dumps(message_json))
```

> 💁 Diesen Code finden Sie im Ordner [code/wio-terminal](../../../../../3-transport/lessons/2-store-location-data/code/wio-terminal), [code/pi](../../../../../3-transport/lessons/2-store-location-data/code/pi) oder [code/virtual-device](../../../../../3-transport/lessons/2-store-location-data/code/virtual-device) .

Führen Sie Ihren Gerätecode aus und stellen Sie sicher, dass Nachrichten an IoT Hub gesendet werden, indem Sie den `az iot hub monitor-events` CLI-Befehl verwenden.

## Hot-, Warm- und Cold-Pfade

Daten, die von einem IoT-Gerät in die Cloud übertragen werden, werden nicht immer in Echtzeit verarbeitet. Manche Daten müssen in Echtzeit verarbeitet werden, andere können kurze Zeit später und wieder andere deutlich später verarbeitet werden. Die Übertragung von Daten an verschiedene Dienste, die sie zu unterschiedlichen Zeitpunkten verarbeiten, wird als Hot-, Warm- und Cold-Pfad bezeichnet.

### Hot-Pfad

Der Hot-Pfad bezeichnet Daten, die in Echtzeit oder nahezu in Echtzeit verarbeitet werden müssen. Hot-Pfad-Daten verwenden Sie für Warnmeldungen, etwa wenn ein Fahrzeug sich einem Depot nähert oder die Temperatur in einem Kühltransporter zu hoch ist.

Damit Hot-Pfad-Daten verarbeitet werden, reagiert Ihr Code auf Ereignisse, sobald sie bei Ihren Cloud-Diensten eingehen.

### Warm-Pfad

Der Warm-Pfad bezeichnet Daten, die kurze Zeit nach ihrem Eingang verarbeitet werden können, etwa für Berichte oder kurzfristige Analysen. Warm-Pfad-Daten würden Sie beispielsweise für tägliche Berichte über die Fahrleistung von Fahrzeugen verwenden, die auf den am Vortag erfassten Daten basieren.

Warm-Pfad-Daten werden nach ihrem Eingang beim Cloud-Dienst in einem Speicher abgelegt, auf den schnell zugegriffen werden kann.

### Cold-Pfad

Der Cold-Pfad bezeichnet historische Daten, die langfristig gespeichert und bei Bedarf verarbeitet werden. So könnten Sie den Cold-Pfad beispielsweise verwenden, um jährliche Fahrleistungsberichte für Fahrzeuge zu erstellen oder Strecken zu analysieren und die optimale Route zur Senkung der Kraftstoffkosten zu finden.

Cold-Pfad-Daten werden in Data Warehouses gespeichert – Datenbanken, die für die Speicherung großer Datenmengen ausgelegt sind, die sich nie ändern und schnell und einfach abgefragt werden können. In der Regel läuft in Ihrer Cloud-Anwendung regelmäßig ein Auftrag, der täglich, wöchentlich oder monatlich Daten aus dem Warm-Pfad-Speicher in das Data Warehouse überträgt.

✅ Überlegen Sie, welche Daten Sie in diesen Lektionen bisher erfasst haben. Handelt es sich um Hot-, Warm- oder Cold-Pfad-Daten?

## GPS-Ereignisse mit serverlosem Code verarbeiten

Sobald Daten in Ihren IoT Hub fließen, können Sie serverlosen Code schreiben, der auf Ereignisse lauscht, die an den mit Event Hubs kompatiblen Endpunkt veröffentlicht werden. Dies ist der Warm-Pfad: Die Daten werden gespeichert und in der nächsten Lektion für Berichte über die Fahrt verwendet.

![GPS-Telemetriedaten von einem IoT-Gerät an IoT Hub und anschließend über einen Event-Hub-Trigger an Azure Functions senden](../../../../../translated_images/de/gps-telemetry-iot-hub-functions.24d3fa5592455e9f.webp)

### Aufgabe – GPS-Ereignisse mit serverlosem Code verarbeiten

1. Erstellen Sie mit der Azure Functions CLI eine Azure Functions-App. Verwenden Sie die Python-Laufzeitumgebung und erstellen Sie die App in einem Ordner mit dem Namen `gps-trigger`. Verwenden Sie denselben Namen als Projektnamen der Functions-App. Erstellen Sie dafür eine virtuelle Umgebung.

    > ⚠️ Bei Bedarf können Sie die [Anleitung zum Erstellen eines Azure Functions-Projekts aus Projekt 2, Lektion 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#create-a-serverless-application) heranziehen.

1. Fügen Sie einen IoT Hub-Ereignistrigger hinzu, der den mit Event Hubs kompatiblen Endpunkt des IoT Hub verwendet.

    > ⚠️ Bei Bedarf können Sie die [Anleitung zum Erstellen eines IoT Hub-Ereignistriggers aus Projekt 2, Lektion 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#create-an-iot-hub-event-trigger) heranziehen.

1. Legen Sie die Verbindungszeichenfolge des mit Event Hubs kompatiblen Endpunkts in der `local.settings.json` Datei fest und verwenden Sie den Schlüssel für diesen Eintrag in der `function.json` Datei.

1. Verwenden Sie die Azurite-App als lokalen Speicheremulator.

1. Führen Sie Ihre Functions-App aus und stellen Sie sicher, dass sie Ereignisse von Ihrem GPS-Gerät empfängt. Vergewissern Sie sich außerdem, dass Ihr IoT-Gerät läuft und GPS-Daten sendet.

    ```output
    Python EventHub trigger processed an event: {"gps": {"lat": 47.73481, "lon": -122.25701}}
    ```

## Azure-Speicherkonten

![Das Azure-Speicherlogo](../../../../../translated_images/de/azure-storage-logo.605c0f602c640d48.webp)

Azure Storage Accounts ist ein universeller Speicherdienst, in dem Daten auf verschiedene Arten gespeichert werden können. Sie können Daten als Blobs, in Warteschlangen, in Tabellen oder als Dateien speichern – und das alles gleichzeitig.

### Blob-Speicher

Das Wort *Blob* bedeutet „Binary Large Objects“ (große binäre Objekte), ist aber zum Begriff für alle Arten unstrukturierter Daten geworden. Im Blob-Speicher können Sie beliebige Daten speichern, von JSON-Dokumenten mit IoT-Daten bis hin zu Bild- und Filmdateien. Im Blob-Speicher gibt es *Container*, – benannte Buckets, in denen Sie Daten speichern können, ähnlich wie in Tabellen einer relationalen Datenbank. Diese Container können einen oder mehrere Ordner zum Speichern von Blobs enthalten, und jeder Ordner kann weitere Ordner enthalten – ähnlich wie Dateien auf der Festplatte Ihres Computers gespeichert werden.

In dieser Lektion verwenden Sie Blob-Speicher, um IoT-Daten zu speichern.

✅ Recherchieren Sie: Informieren Sie sich über [Azure Blob Storage](https://docs.microsoft.com/azure/storage/blobs/storage-blobs-overview?WT.mc_id=academic-17441-jabenn)

### Tabellenspeicher

Im Tabellenspeicher können Sie semistrukturierte Daten speichern. Beim Tabellenspeicher handelt es sich tatsächlich um eine NoSQL-Datenbank, daher muss im Voraus keine festgelegte Tabellenmenge definiert werden. Er ist jedoch dafür ausgelegt, Daten in einer oder mehreren Tabellen zu speichern, wobei eindeutige Schlüssel jede Zeile definieren.

✅ Recherchieren Sie: Informieren Sie sich über [Azure Table Storage](https://docs.microsoft.com/azure/storage/tables/table-storage-overview?WT.mc_id=academic-17441-jabenn)

### Warteschlangenspeicher

Im Warteschlangenspeicher können Sie Nachrichten mit einer Größe von bis zu 64 KB in einer Warteschlange speichern. Sie können Nachrichten am Ende der Warteschlange hinzufügen und am Anfang auslesen. Nachrichten bleiben unbegrenzt lange in Warteschlangen gespeichert, solange genügend Speicherplatz vorhanden ist. So können Nachrichten langfristig gespeichert und bei Bedarf ausgelesen werden. Wenn Sie beispielsweise einen monatlichen Auftrag zur Verarbeitung von GPS-Daten ausführen möchten, können Sie einen Monat lang jeden Tag eine Nachricht in eine Warteschlange einfügen und dann am Monatsende alle Nachrichten aus der Warteschlange verarbeiten.

✅ Recherchieren Sie: Informieren Sie sich über [Azure Queue Storage](https://docs.microsoft.com/azure/storage/queues/storage-queues-introduction?WT.mc_id=academic-17441-jabenn)

### Dateispeicher

Dateispeicher ist ein Cloudspeicher für Dateien, auf den sich Apps und Geräte mithilfe branchenüblicher Protokolle verbinden können. Sie können Dateien in den Dateispeicher schreiben und ihn dann als Laufwerk auf Ihrem PC oder Mac einbinden.

✅ Recherchieren Sie: Informieren Sie sich über [Azure File Storage](https://docs.microsoft.com/azure/storage/files/storage-files-introduction?WT.mc_id=academic-17441-jabenn)

## Verbinden Sie Ihren serverlosen Code mit dem Speicher

Ihre Funktions-App muss sich jetzt mit dem Blob-Speicher verbinden, um die Nachrichten aus dem IoT Hub zu speichern. Dafür gibt es zwei Möglichkeiten:

* Stellen Sie im Funktionscode mithilfe des Python SDK für Blob Storage eine Verbindung mit dem Blob-Speicher her und schreiben Sie die Daten als Blobs.
* Verwenden Sie eine Ausgabe-Funktionsbindung, um den Rückgabewert der Funktion an den Blob-Speicher zu binden und das Blob automatisch speichern zu lassen.

In dieser Lektion verwenden Sie das Python SDK, um zu sehen, wie Sie mit dem Blob-Speicher arbeiten.

![GPS-Telemetriedaten von einem IoT-Gerät an den IoT Hub senden, dann über einen Event-Hub-Trigger an Azure Functions weiterleiten und schließlich im Blob-Speicher speichern](../../../../../translated_images/de/save-telemetry-to-storage-from-functions.ed3b1820980097f1.webp)

Die Daten werden als JSON-Blob im folgenden Format gespeichert:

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

### Aufgabe – Verbinden Sie Ihren serverlosen Code mit dem Speicher

1. Erstellen Sie ein Azure-Speicherkonto. Nennen Sie es beispielsweise `gps<your name>`.

    > ⚠️ Sie können bei Bedarf auf die [Anleitung zum Erstellen eines Speicherkontos aus Projekt 2, Lektion 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---create-the-cloud-resources)  zurückgreifen.

    Wenn Sie noch ein Speicherkonto aus dem vorherigen Projekt haben, können Sie dieses wiederverwenden.

    > 💁 Sie können dasselbe Speicherkonto verwenden, um Ihre Azure Functions-App später in dieser Lektion bereitzustellen.

1. Führen Sie den folgenden Befehl aus, um die Verbindungszeichenfolge für das Speicherkonto abzurufen:

    ```sh
    az storage account show-connection-string --output table \
                                              --name <storage_name>
    ```

    Ersetzen Sie `<storage_name>` durch den Namen des Speicherkontos, das Sie im vorherigen Schritt erstellt haben.

1. Fügen Sie in der `local.settings.json` Datei einen neuen Eintrag für die Verbindungszeichenfolge Ihres Speicherkontos hinzu und verwenden Sie dazu den Wert aus dem vorherigen Schritt. Nennen Sie ihn `STORAGE_CONNECTION_STRING`

1. Fügen Sie der `requirements.txt` Datei Folgendes hinzu, um die Azure Storage-Pip-Pakete zu installieren:

    ```sh
    azure-storage-blob
    ```

    Installieren Sie die Pakete aus dieser Datei in Ihrer virtuellen Umgebung.

    > If you get an error, then upgrade your Pip version in your virtual environment to the latest version with the following command, then try again:
    >
    > ```sh
    > pip install --upgrade pip
    > ```

1. Fügen Sie in der `__init__.py` Datei für die `iot-hub-trigger`die folgenden Importanweisungen hinzu:

    ```python
    import json
    import os
    import uuid
    from azure.storage.blob import BlobServiceClient, PublicAccess
    ```

    Das `json` system-Modul wird zum Lesen und Schreiben von JSON verwendet, das `os` system-Modul wird zum Lesen der Verbindungszeichenfolge verwendet und das `uuid` system-Modul wird zum Erzeugen einer eindeutigen ID für den GPS-Messwert verwendet.

    The `azure.storage.blob` package contains the Python SDK to work with blob storage.

1. Fügen Sie vor der `main` Methode die folgende Hilfsfunktion hinzu:

    ```python
    def get_or_create_container(name):
        connection_str = os.environ['STORAGE_CONNECTION_STRING']
        blob_service_client = BlobServiceClient.from_connection_string(connection_str)
    
        for container in blob_service_client.list_containers():
            if container.name == name:
                return blob_service_client.get_container_client(container.name)
        
        return blob_service_client.create_container(name, public_access=PublicAccess.Container)
    ```

    Das Python Blob SDK verfügt über keine Hilfsmethode zum Erstellen eines Containers, falls dieser noch nicht vorhanden ist. Mit diesem Code wird die Verbindungszeichenfolge aus der `local.settings.json` Datei (oder nach der Bereitstellung in der Cloud aus den Anwendungseinstellungen)geladen. Anschließend wird daraus eine `BlobServiceClient` Klasse erstellt, mit der Sie mit dem Blob-Speicherkonto interagieren können. Danach werden alle Container des Blob-Speicherkontos durchlaufen, um nach einem Container mit dem angegebenen Namen zu suchen. Wird ein solcher gefunden, wird eine `ContainerClient` Klasse zurückgegeben, mit der Blobs im Container erstellt werden können. Wird kein Container gefunden, wird einer erstellt und der Client für den neuen Container zurückgegeben.

    When the new container is created, public access is granted to query the blobs in the container. This will be used in the next lesson to visualize the GPS data on a map.

1. Anders als bei der Bodenfeuchtigkeit möchten wir mit diesem Code jedes Ereignis speichern. Fügen Sie daher den folgenden Code in die `for event in events:` Schleife der `main` Funktion ein, unterhalb der `logging` Anweisung:

    ```python
    device_id = event.iothub_metadata['connection-device-id']
    blob_name = f'{device_id}/{str(uuid.uuid1())}.json'
    ```

    Mit diesem Code wird die Geräte-ID aus den Ereignismetadaten abgerufen und anschließend zum Erstellen eines Blobnamens verwendet. Blobs können in Ordnern gespeichert werden. Die Geräte-ID wird als Ordnername verwendet, sodass alle GPS-Ereignisse eines Geräts in einem Ordner liegen. Der Blobname besteht aus diesem Ordner und einem Dokumentnamen, die durch Schrägstriche getrennt sind, ähnlich wie bei Pfaden in Linux und macOS (und auch in Windows ähnlich, allerdings verwendet Windows umgekehrte Schrägstriche). Der Dokumentname ist eine eindeutige ID, die mithilfe des Python- `uuid` Moduls erzeugt wird. Als Dateityp wird `json`.

    For example, for the `gps-sensor` device ID, the blob name might be `gps-sensor/a9487ac2-b9cf-11eb-b5cd-1e00621e3648.json`.

1. Fügen Sie darunter den folgenden Code ein:

    ```python
    container_client = get_or_create_container('gps-data')
    blob = container_client.get_blob_client(blob_name)
    ```

    Mit diesem Code wird der Containerclient mithilfe der `get_or_create_container` Hilfsklasse abgerufen. Anschließend wird mit dem Blobnamen ein Blobclient-Objekt abgerufen. Diese Blobclients können auf vorhandene Blobs oder, wie in diesem Fall, auf ein neues Blob verweisen.

1. Fügen Sie anschließend den folgenden Code ein:

    ```python
    event_body = json.loads(event.get_body().decode('utf-8'))
    blob_body = {
        'device_id' : device_id,
        'timestamp' : event.iothub_metadata['enqueuedtime'],
        'gps': event_body['gps']
    }
    ```

    Damit wird der Inhalt des Blobs erstellt, das in den Blob-Speicher geschrieben wird. Es handelt sich um ein JSON-Dokument mit der Geräte-ID, dem Zeitpunkt, zu dem die Telemetriedaten an den IoT Hub gesendet wurden, und den GPS-Koordinaten aus den Telemetriedaten.

    > 💁 It is important to use the enqueued time of the message as opposed to the current time to get the time that the message was sent. It could be sitting on the hub for a while before being picked up if the Functions App is not running.

1. Fügen Sie unter diesem Code Folgendes ein:

    ```python
    logging.info(f'Writing blob to {blob_name} - {blob_body}')
    blob.upload_blob(json.dumps(blob_body).encode('utf-8'))
    ```

    Mit diesem Code wird protokolliert, dass gleich ein Blob mit den zugehörigen Details geschrieben wird. Anschließend wird der Blobinhalt als Inhalt des neuen Blobs hochgeladen.

1. Führen Sie die Functions-App aus. In der Ausgabe sehen Sie, dass für alle GPS-Ereignisse Blobs geschrieben werden:

    ```output
    [2021-05-21T01:31:14.325Z] Python EventHub trigger processed an event: {"gps": {"lat": 47.73092, "lon": -122.26206}}
    ...
    [2021-05-21T01:31:14.351Z] Writing blob to gps-sensor/4b6089fe-ba8d-11eb-bc7b-1e00621e3648.json - {'device_id': 'gps-sensor', 'timestamp': '2021-05-21T00:57:53.878Z', 'gps': {'lat': 47.73092, 'lon': -122.26206}}
    ```

    > 💁 Achten Sie darauf, dass der Ereignismonitor des IoT Hub nicht gleichzeitig ausgeführt wird.

> 💁 Diesen Code finden Sie im Ordner [code/functions](../../../../../3-transport/lessons/2-store-location-data/code/functions) .

### Aufgabe – Überprüfen der hochgeladenen Blobs

1. Um die erstellten Blobs anzuzeigen, können Sie entweder [Azure Storage Explorer](https://azure.microsoft.com/features/storage-explorer/?WT.mc_id=academic-17441-jabenn)verwenden – ein kostenloses Tool zum Anzeigen und Verwalten Ihrer Speicherkonten – oder die CLI.

    1. Für die Verwendung der CLI benötigen Sie zunächst einen Kontoschlüssel. Führen Sie den folgenden Befehl aus, um diesen Schlüssel abzurufen:

        ```sh
        az storage account keys list --output table \
                                     --account-name <storage_name>
        ```

        Ersetzen Sie `<storage_name>` durch den Namen des Speicherkontos.

        Copy the value of `key1`.

    1. Run the following command to list the blobs in the container:

        ```sh
        az storage blob list --container-name gps-data \
                             --output table \
                             --account-name <storage_name> \
                             --account-key <key1>
        ```

        Ersetzen Sie `<storage_name>` durch den Namen des Speicherkontos und `<key1>` durch den Wert von `key1` , den Sie im letzten Schritt kopiert haben.

        This will list out all the blobs in the container:

        ```output
        Name                                                  Blob Type    Blob Tier    Length    Content Type              Last Modified              Snapshot
        ----------------------------------------------------  -----------  -----------  --------  ------------------------  -------------------------  ----------
        gps-sensor/1810d55e-b9cf-11eb-9f5b-1e00621e3648.json  BlockBlob    Hot          45        application/octet-stream  2021-05-21T00:54:27+00:00
        gps-sensor/18293e46-b9cf-11eb-9f5b-1e00621e3648.json  BlockBlob    Hot          45        application/octet-stream  2021-05-21T00:54:28+00:00
        gps-sensor/1844549c-b9cf-11eb-9f5b-1e00621e3648.json  BlockBlob    Hot          45        application/octet-stream  2021-05-21T00:54:28+00:00
        gps-sensor/1894d714-b9cf-11eb-9f5b-1e00621e3648.json  BlockBlob    Hot          45        application/octet-stream  2021-05-21T00:54:28+00:00
        ```

    1. Laden Sie eines der Blobs mit dem folgenden Befehl herunter:

        ```sh
        az storage blob download --container-name gps-data \
                                 --account-name <storage_name> \
                                 --account-key <key1> \
                                 --name <blob_name> \
                                 --file <file_name>
        ```

        Ersetzen Sie `<storage_name>` durch den Namen des Speicherkontos und `<key1>` durch den Wert von `key1` , den Sie im vorherigen Schritt kopiert haben.

        Replace `<blob_name>` with the full name from the `Name` column of the output of the last step, including the folder name. Replace `<file_name>` with the name of a local file to save the blob to.

    Once downloaded, you can open the JSON file in VS Code, and you will see the blob containing the GPS location details:

    ```json
    {"device_id": "gps-sensor", "timestamp": "2021-05-21T00:57:53.878Z", "gps": {"lat": 47.73092, "lon": -122.26206}}
    ```

### Aufgabe – Bereitstellen Ihrer Functions-App in der Cloud

Da Ihre Funktions-App jetzt funktioniert, können Sie sie in der Cloud bereitstellen.

1. Erstellen Sie eine neue Azure Functions-App unter Verwendung des zuvor erstellten Speicherkontos. Nennen Sie sie beispielsweise `gps-sensor-` und fügen Sie am Ende eine eindeutige Kennung hinzu, etwa ein paar zufällige Wörter oder Ihren Namen.

    > ⚠️ Sie können bei Bedarf auf die [Anleitung zum Erstellen einer Functions-App aus Projekt 2, Lektion 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---create-the-cloud-resources) zurückgreifen.

1. Laden Sie die Werte für `IOT_HUB_CONNECTION_STRING` und `STORAGE_CONNECTION_STRING` in die Anwendungseinstellungen hoch.

    > ⚠️ Sie können bei Bedarf auf die [Anleitung zum Hochladen von Anwendungseinstellungen aus Projekt 2, Lektion 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---upload-your-application-settings) zurückgreifen.

1. Stellen Sie Ihre lokale Functions-App in der Cloud bereit.

    > ⚠️ Sie können bei Bedarf auf die [Anleitung zum Bereitstellen Ihrer Functions-App aus Projekt 2, Lektion 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---deploy-your-functions-app-to-the-cloud) zurückgreifen.

---

## 🚀 Herausforderung

GPS-Daten sind nicht völlig genau. Die ermittelten Standorte können um einige Meter oder sogar mehr abweichen, besonders in Tunneln und in Bereichen mit hohen Gebäuden.

Überlegen Sie, wie die Satellitennavigation damit umgehen könnte. Über welche Daten verfügt Ihr Navigationsgerät, mit denen es Ihren Standort genauer bestimmen kann?

## Quiz nach der Vorlesung

[Quiz nach der Vorlesung](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/24)

## Wiederholung und Selbststudium

* Lesen Sie auf der Seite zum Datenmodell auf Wikipedia mehr über strukturierte Daten: [Wikipedia-Seite zum Datenmodell](https://wikipedia.org/wiki/Data_model)
* Lesen Sie auf der Seite zu semistrukturierten Daten auf Wikipedia mehr über semistrukturierte Daten: [Wikipedia-Seite zu semistrukturierten Daten](https://wikipedia.org/wiki/Semi-structured_data)
* Lesen Sie auf der Seite zu unstrukturierten Daten auf Wikipedia mehr über unstrukturierte Daten: [Wikipedia-Seite zu unstrukturierten Daten](https://wikipedia.org/wiki/Unstructured_data)
* Weitere Informationen zu Azure Storage und den verschiedenen Speichertypen finden Sie in der [Azure Storage-Dokumentation](https://docs.microsoft.com/azure/storage/?WT.mc_id=academic-17441-jabenn)

## Aufgabe

[Funktionsbindungen untersuchen](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Haftungsausschluss**:
Dieses Dokument wurde mit dem KI-Übersetzungsdienst [Co-op Translator](https://github.com/Azure/co-op-translator) übersetzt. Obwohl wir uns um Genauigkeit bemühen, beachten Sie bitte, dass automatisierte Übersetzungen Fehler oder Ungenauigkeiten enthalten können. Das Originaldokument in seiner Ursprungssprache gilt als maßgebliche Quelle. Bei kritischen Informationen wird eine professionelle menschliche Übersetzung empfohlen. Wir übernehmen keine Haftung für Missverständnisse oder Fehlinterpretationen, die aus der Verwendung dieser Übersetzung entstehen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->