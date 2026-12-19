# Keep location data

![Sketchnote wey show wetin this lesson dey about](../../../../../translated_images/pcm/lesson-12.ca7f53039712a3ec.webp)

> Sketchnote na work of [Nitya Narasimhan](https://github.com/nitya). Click the image make e big pass.

## Quiz before lesson

[Quiz before lesson](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/23)

## Introduction

For the last lesson, you learn how to use GPS sensor take collect location data. To use this data show where truck wey carry food dey and the journey wey e make, you need send am go IoT service for cloud, then store am somewhere.

For this lesson, you go learn different ways to store IoT data, and how to use serverless code store data from your IoT service.

For this lesson, we go talk about:

* [Structured and unstructured data](#structured-and-unstructured-data)
* [Send GPS data go IoT Hub](#send-gps-data-to-an-iot-hub)
* [Hot, warm, and cold paths](#hot-warm-and-cold-paths)
* [Handle GPS events with serverless code](#handle-gps-events-using-serverless-code)
* [Azure Storage Accounts](#azure-storage-accounts)
* [Connect your serverless code to storage](#connect-your-serverless-code-to-storage)

## Structured and unstructured data

Computer systems dey work with data, and this data fit get all kinds of shapes and sizes. E fit be anything from single numbers to plenty text, videos and images, and IoT data. Most times, we fit divide data into one of two groups - *structured* data and *unstructured* data.

* **Structured data** na data wey get clear, strict structure wey no dey change, and e usually match tables of data wey get relationships. One example na person details, including their name, date of birth and address.

* **Unstructured data** na data wey no get clear, strict structure, including data wey fit change structure often. One example na documents like written documents or spreadsheets.

✅ Do small research: You fit think of other examples of structured and unstructured data?

> 💁 Semi-structured data dey too; e get structure but e no fit inside fixed tables of data

Most times, dem dey see IoT data as unstructured data.

Imagine say you dey add IoT devices to vehicles wey big commercial farm dey use. You fit want use different devices for different kinds of vehicles. For example:

* For farm vehicles like tractors, you go want GPS data make sure say dem dey work for the correct fields
* For delivery trucks wey dey carry food go warehouses, you go want GPS data as well as speed and acceleration data make sure say the driver dey drive safely, and driver identity and start/stop data make sure say the driver dey follow local laws about working hours
* For refrigerated trucks, you go also want temperature data make sure say the food no too hot or cold make e no spoil as dem dey carry am

This data fit change all the time. For example, if the IoT device dey inside truck cab, the data wey e send fit change as the trailer change; for example, e fit only send temperature data when dem use refrigerated trailer.

✅ Which other IoT data dem fit collect? Think about the different loads wey trucks fit carry, and maintenance data too.

This data dey different from one vehicle to another, but dem all dey send am to the same IoT service for processing. The IoT service need fit process this unstructured data and store am in a way wey go make am easy to search or analyze, while e still dey work with the different data structures.

### SQL vs NoSQL storage

Databases na services wey let you store and search data. Database dey come in two types - SQL and NoSQL

#### SQL databases

The first databases na Relational Database Management Systems (RDBMS), or relational database. Dem dey also call dem SQL databases because of the Structured Query Language (SQL) wey dem dey use interact with dem to add, remove, update or search data. These databases get schema - a clear set of data tables, similar to spreadsheet. Each table get plenty named columns. When you insert data, you add one row to the table and put values inside each column. This make the data follow strict structure - although you fit leave some columns empty, if you want add new column, you must do am for the database and fill values for the rows wey dey already. These databases dey relational - meaning say one table fit get relationship with another one.

![Relational database wey User table ID dey connect to the user ID column for purchases table, and products table ID dey connect to product ID for purchases table](../../../../../translated_images/pcm/sql-database.be160f12bfccefd3.webp)

For example, if you store person personal details inside table, you go get some kind unique internal ID for each person, and dem go use am for one row inside table wey get the person name and address. If you then want store other details about the person, like the things wey dem buy, inside another table, one column for the new table go hold the person ID. When you search for one person, you fit use their ID get their personal details from one table and their purchases from another one.

SQL databases dey good for storing structured data, and when you want make sure say the data match your schema.

✅ If you never use SQL before, take small time read about am for the [SQL page for Wikipedia](https://wikipedia.org/wiki/SQL).

Some SQL databases wey plenty people sabi na Microsoft SQL Server, MySQL, and PostgreSQL.

✅ Do small research: Read about some of these SQL databases and wetin dem fit do.

#### NoSQL database

Dem dey call NoSQL databases NoSQL because dem no get the same strict structure wey SQL databases get. Dem dey also call dem document databases because dem fit store unstructured data like documents.

> 💁 Even though the name talk so, some NoSQL databases let you use SQL search the data.

![Documents inside folders for NoSQL database](../../../../../translated_images/pcm/noqsl-database.62d24ccf5b73f60d.webp)

NoSQL databases no get schema wey dem define before wey dey limit how dem store data. Instead, you fit insert any unstructured data, usually with JSON documents. You fit arrange these documents inside folders, like files for your computer. Each document fit get different fields from other documents - for example, if you dey store IoT data from your farm vehicles, some fit get fields for accelerometer and speed data, while others fit get fields for temperature inside the trailer. If you add new kind of truck, like one wey get built-in scales to track the weight of produce wey e carry, your IoT device fit add this new field, and dem fit store am without changing the database.

Some NoSQL databases wey plenty people sabi na Azure CosmosDB, MongoDB, and CouchDB.

✅ Do small research: Read about some of these NoSQL databases and wetin dem fit do.

For this lesson, you go use NoSQL storage store IoT data.

## Send GPS data go IoT Hub

For the last lesson, you collect GPS data from GPS sensor wey connect to your IoT device. To store this IoT data for cloud, you need send am go IoT service. Once again, you go use Azure IoT Hub, the same IoT cloud service wey you use for the project before.

![Sending GPS telemetry from IoT device go IoT Hub](../../../../../translated_images/pcm/gps-telemetry-iot-hub.8115335d51cd2c12.webp)

### Task - send GPS data go IoT Hub

1. Create new IoT Hub with the free tier.

    > ⚠️ You fit check the [instructions for creating an IoT Hub from project 2, lesson 4](../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/README.md#create-an-iot-service-in-the-cloud) if you need am.

    Remember make you create new Resource Group. Name the new Resource Group `gps-sensor`, and give the new IoT Hub unique name wey dey based on `gps-sensor`, like `gps-sensor-<your name>`.

    > 💁 If you still get your IoT Hub from the last project, you fit use am again. Remember use the name of this IoT Hub and the Resource Group wey e dey inside when you dey create other services.

1. Add new device to the IoT Hub. Call this device `gps-sensor`. Get the connection string for the device.

1. Update your device code make e send the GPS data go the new IoT Hub, using the device connection string from the step before.

    > ⚠️ You fit check the [instructions for connecting your device to an IoT from project 2, lesson 4](../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/README.md#connect-your-device-to-the-iot-service) if you need am.

1. When you send the GPS data, send am as JSON with this format:

    ```json
    {
        "gps" :
        {
            "lat" : <latitude>,
            "lon" : <longitude>
        }
    }
    ```

1. Send GPS data every minute so you no use all your daily message allocation.

If you dey use Wio Terminal, remember add all the libraries wey you need, and set the time with NTP server. Your code go also need make sure say e don read all the data from the serial port before e send the GPS location, using the code wey you already get from the last lesson. Use this code build the JSON document:

```cpp
DynamicJsonDocument doc(1024);
doc["gps"]["lat"] = gps.location.lat();
doc["gps"]["lon"] = gps.location.lng();
```

If you dey use Virtual IoT device, remember install all the libraries wey you need with virtual environment.

For both Raspberry Pi and Virtual IoT device, use the code wey you already get from the last lesson get the latitude and longitude values, then send dem with the correct JSON format using this code:

```python
message_json = { "gps" : { "lat":lat, "lon":lon } }
print("Sending telemetry", message_json)
message = Message(json.dumps(message_json))
```

> 💁 You fit find this code inside the [code/wio-terminal](../../../../../3-transport/lessons/2-store-location-data/code/wio-terminal), [code/pi](../../../../../3-transport/lessons/2-store-location-data/code/pi) or [code/virtual-device](../../../../../3-transport/lessons/2-store-location-data/code/virtual-device) folder.

Run your device code and make sure say messages dey enter IoT Hub, using the `az iot hub monitor-events` CLI command.

## Hot, warm, and cold paths

Data wey dey move from IoT device go cloud no dey always get processed immediately. Some data need real-time processing, dem fit process other data small time later, and dem fit process some other data much later. Dem dey call the way data move go different services wey process am at different times hot, warm and cold paths.

### Hot path

Hot path mean data wey need get processed in real time or almost real time. You go use hot path data for alerts, like alert say vehicle dey near depot, or say temperature inside refrigerated truck don too high.

To use hot path data, your code go respond to events as soon as your cloud services receive dem.

### Warm path

Warm path mean data wey dem fit process small time after dem receive am, for example, for reports or short-term analytics. You go use warm path data for daily reports about vehicle mileage, using data wey dem collect the day before.

Dem dey store warm path data inside some kind storage as soon as cloud service receive am, so dem fit access am quickly.

### Cold path

Cold path mean old data wey dem dey store for long time and process anytime dem need am. For example, you fit use cold path get annual mileage reports for vehicles, or analyze routes find the best route to reduce fuel costs.

Dem dey store cold path data for data warehouses - databases wey dem design to store plenty data wey no go ever change, and people fit search dem quickly and easily. Normally, you go get regular job for your cloud application wey go run at regular time every day, week, or month to move data from warm path storage go data warehouse.

✅ Think about the data wey you don collect so far for these lessons. Na hot, warm or cold path data?

## Handle GPS events with serverless code

Once data dey enter your IoT Hub, you fit write serverless code wey go listen for events wey dem publish to the Event-Hub compatible endpoint. This na warm path - dem go store this data and use am for the next lesson to report about the journey.

![Sending GPS telemetry from IoT device go IoT Hub, then go Azure Functions through event hub trigger](../../../../../translated_images/pcm/gps-telemetry-iot-hub-functions.24d3fa5592455e9f.webp)

### Task - handle GPS events with serverless code

1. Create Azure Functions app with Azure Functions CLI. Use Python runtime, and create am inside folder wey dem call `gps-trigger`, and use the same name for the Functions App project name. Make sure say you create virtual environment to use for this.

    > ⚠️ You fit check the [instructions for creating an Azure Functions Project from project 2, lesson 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#create-a-serverless-application) if you need am.

1. Add IoT Hub event trigger wey dey use the IoT Hub Event Hub compatible endpoint.

    > ⚠️ You fit check the [instructions for creating an IoT Hub event trigger from project 2, lesson 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#create-an-iot-hub-event-trigger) if you need am.

1. Set the Event Hub compatible endpoint connection string inside the `local.settings.json` file, and use the key for that entry inside the `function.json` file.

1. Use the Azurite app as local storage emulator

1. Run your functions app make sure say e dey receive events from your GPS device. Make sure say your IoT device dey run too and dey send GPS data.

    ```output
    Python EventHub trigger processed an event: {"gps": {"lat": 47.73481, "lon": -122.25701}}
    ```

## Azure Storage Accounts

![Di Azure Storage logo](../../../../../translated_images/pcm/azure-storage-logo.605c0f602c640d48.webp)

Azure Storage Accounts na general-purpose storage service wey fit store data for plenty different ways. You fit store data as blobs, for queues, for tables, or as files, all at di same time.

### Blob storage

Di word *Blob* mean binary large objects, but e don become di name for any unstructured data. You fit store any kind data for blob storage, from JSON documents wey contain IoT data to image and movie files. Blob storage get di idea of *containers*, wey be named buckets wey you fit store data inside, similar to tables for relational database. These containers fit get one or more folders to store blobs, and each folder fit contain other folders, similar to how files dey stored for your computer hard disk.

You go use blob storage for dis lesson to store IoT data.

✅ Do small research: Read about [Azure Blob Storage](https://docs.microsoft.com/azure/storage/blobs/storage-blobs-overview?WT.mc_id=academic-17441-jabenn)

### Table storage

Table storage allow you store semi-structured data. Table storage na actually NoSQL database, so e no need make you define set of tables from di start, but dem design am to store data for one or more tables, with unique keys to identify each row.

✅ Do small research: Read about [Azure Table Storage](https://docs.microsoft.com/azure/storage/tables/table-storage-overview?WT.mc_id=academic-17441-jabenn)

### Queue storage

Queue storage allow you store messages wey fit reach 64KB for one queue. You fit add messages for back of di queue, then read dem from di front. Queues dey store messages indefinitely as long as storage space still dey, so e allow make messages stay stored for long time. Then you fit read dem when you need am. For example, if you wan run monthly job to process GPS data, you fit add am to queue every day for one month, then process all di messages from di queue when month end reach.

✅ Do small research: Read about [Azure Queue Storage](https://docs.microsoft.com/azure/storage/queues/storage-queues-introduction?WT.mc_id=academic-17441-jabenn)

### File storage

File storage na storage of files for cloud, and any apps or devices fit connect using industry-standard protocols. You fit write files to file storage, then mount am as drive for your PC or Mac.

✅ Do small research: Read about [Azure File Storage](https://docs.microsoft.com/azure/storage/files/storage-files-introduction?WT.mc_id=academic-17441-jabenn)

## Connect your serverless code to storage

Your function app now need connect to blob storage to store di messages from IoT Hub. Two ways dey to do dis:

* Inside di function code, connect to blob storage using di blob storage Python SDK and write di data as blobs
* Use output function binding to bind di return value of di function to blob storage, and make di blob save automatically

For dis lesson, you go use di Python SDK to see how to work with blob storage.

![Sending GPS telemetry from IoT device to IoT Hub, then to Azure Functions through event hub trigger, then saving am to blob storage](../../../../../translated_images/pcm/save-telemetry-to-storage-from-functions.ed3b1820980097f1.webp)

Dem go save di data as JSON blob with dis format:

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

### Task - connect your serverless code to storage

1. Create Azure Storage account. Give am name like `gps<your name>`.

    > ⚠️ You fit check di [instructions for creating storage account from project 2, lesson 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---create-the-cloud-resources)  if you need am.

    If you still get storage account from di previous project, you fit use am again.

    > 💁 You go fit use di same storage account to deploy your Azure Functions app later for dis lesson.

1. Run dis command to get di connection string for di storage account:

    ```sh
    az storage account show-connection-string --output table \
                                              --name <storage_name>
    ```

    Replace `<storage_name>` with di name of di storage account wey you create for di previous step.

1. Add new entry to di `local.settings.json` file for your storage account connection string, using di value from di previous step. Name am `STORAGE_CONNECTION_STRING`

1. Add dis to di `requirements.txt` file to install di Azure storage Pip packages:

    ```sh
    azure-storage-blob
    ```

    Install di packages from dis file inside your virtual environment.

    > If you get an error, then upgrade your Pip version in your virtual environment to the latest version with the following command, then try again:
    >
    > ```sh
    > pip install --upgrade pip
    > ```

1. For di `__init__.py` file for di `iot-hub-trigger`, add these import statements:

    ```python
    import json
    import os
    import uuid
    from azure.storage.blob import BlobServiceClient, PublicAccess
    ```

    Di `json` system module go help read and write JSON, di `os` system module go help read di connection string, and di `uuid` system module go help generate unique ID for di GPS reading.

    The `azure.storage.blob` package contains the Python SDK to work with blob storage.

1. Before di `main` method, add dis helper function:

    ```python
    def get_or_create_container(name):
        connection_str = os.environ['STORAGE_CONNECTION_STRING']
        blob_service_client = BlobServiceClient.from_connection_string(connection_str)
    
        for container in blob_service_client.list_containers():
            if container.name == name:
                return blob_service_client.get_container_client(container.name)
        
        return blob_service_client.create_container(name, public_access=PublicAccess.Container)
    ```

    Di Python blob SDK no get helper method to create container if e no dey already. Dis code go load di connection string from di `local.settings.json` file (or from di Application Settings after you deploy am to cloud), then create `BlobServiceClient` class from am to work with di blob storage account. E go then check all di containers for di blob storage account, looking for one wey get di name wey you provide - if e find one, e go return `ContainerClient` class wey fit work with di container to create blobs. If e no find one, e go create di container and return di client for di new container.

    When the new container is created, public access is granted to query the blobs in the container. This will be used in the next lesson to visualize the GPS data on a map.

1. Unlike wetin happen with soil moisture, for dis code we wan store every event, so add dis code inside di `for event in events:` loop for di `main` function, under di `logging` statement:

    ```python
    device_id = event.iothub_metadata['connection-device-id']
    blob_name = f'{device_id}/{str(uuid.uuid1())}.json'
    ```

    Dis code go get di device ID from di event metadata, then use am to create blob name. You fit store blobs inside folders, and dem go use di device ID as folder name, so each device go get all e GPS events inside one folder. Di blob name na dis folder, followed by document name, with forward slashes between dem, similar to Linux and macOS paths (and Windows too, but Windows dey use back slashes). Di document name na unique ID wey di Python `uuid` module generate, with file type of `json`.

    For example, for the `gps-sensor` device ID, the blob name might be `gps-sensor/a9487ac2-b9cf-11eb-b5cd-1e00621e3648.json`.

1. Add dis code under dis:

    ```python
    container_client = get_or_create_container('gps-data')
    blob = container_client.get_blob_client(blob_name)
    ```

    Dis code go get di container client using di `get_or_create_container` helper class, then e go get blob client object using di blob name. These blob clients fit point to blobs wey don dey already, or like dis case, to new blob.

1. Add dis code after dis:

    ```python
    event_body = json.loads(event.get_body().decode('utf-8'))
    blob_body = {
        'device_id' : device_id,
        'timestamp' : event.iothub_metadata['enqueuedtime'],
        'gps': event_body['gps']
    }
    ```

    Dis one dey build di body of di blob wey go write to blob storage. Na JSON document wey contain di device ID, di time wey dem send di telemetry to IoT Hub, and di GPS coordinates from di telemetry.

    > 💁 It is important to use the enqueued time of the message as opposed to the current time to get the time that the message was sent. It could be sitting on the hub for a while before being picked up if the Functions App is not running.

1. Add dis under dis code:

    ```python
    logging.info(f'Writing blob to {blob_name} - {blob_body}')
    blob.upload_blob(json.dumps(blob_body).encode('utf-8'))
    ```

    Dis code dey log say e wan write blob, together with e details, then upload di blob body as di content of di new blob.

1. Run di Functions app. You go see blobs wey e dey write for all di GPS events for di output:

    ```output
    [2021-05-21T01:31:14.325Z] Python EventHub trigger processed an event: {"gps": {"lat": 47.73092, "lon": -122.26206}}
    ...
    [2021-05-21T01:31:14.351Z] Writing blob to gps-sensor/4b6089fe-ba8d-11eb-bc7b-1e00621e3648.json - {'device_id': 'gps-sensor', 'timestamp': '2021-05-21T00:57:53.878Z', 'gps': {'lat': 47.73092, 'lon': -122.26206}}
    ```

    > 💁 Make sure say you no dey run di IoT Hub event monitor for di same time.

> 💁 You fit find dis code for di [code/functions](../../../../../3-transport/lessons/2-store-location-data/code/functions) folder.

### Task - check di blobs wey don upload

1. To see di blobs wey dem create, you fit use either di [Azure Storage Explorer](https://azure.microsoft.com/features/storage-explorer/?WT.mc_id=academic-17441-jabenn), wey be free tool wey allow you view and manage your storage accounts, or use CLI.

    1. To use CLI, first you go need account key. Run dis command to get di key:

        ```sh
        az storage account keys list --output table \
                                     --account-name <storage_name>
        ```

        Replace `<storage_name>` with di name of di storage account.

        Copy the value of `key1`.

    1. Run the following command to list the blobs in the container:

        ```sh
        az storage blob list --container-name gps-data \
                             --output table \
                             --account-name <storage_name> \
                             --account-key <key1>
        ```

        Replace `<storage_name>` with di name of di storage account, and `<key1>` with di value of `key1` wey you copy for di last step.

        This will list out all the blobs in the container:

        ```output
        Name                                                  Blob Type    Blob Tier    Length    Content Type              Last Modified              Snapshot
        ----------------------------------------------------  -----------  -----------  --------  ------------------------  -------------------------  ----------
        gps-sensor/1810d55e-b9cf-11eb-9f5b-1e00621e3648.json  BlockBlob    Hot          45        application/octet-stream  2021-05-21T00:54:27+00:00
        gps-sensor/18293e46-b9cf-11eb-9f5b-1e00621e3648.json  BlockBlob    Hot          45        application/octet-stream  2021-05-21T00:54:28+00:00
        gps-sensor/1844549c-b9cf-11eb-9f5b-1e00621e3648.json  BlockBlob    Hot          45        application/octet-stream  2021-05-21T00:54:28+00:00
        gps-sensor/1894d714-b9cf-11eb-9f5b-1e00621e3648.json  BlockBlob    Hot          45        application/octet-stream  2021-05-21T00:54:28+00:00
        ```

    1. Download one of di blobs with dis command:

        ```sh
        az storage blob download --container-name gps-data \
                                 --account-name <storage_name> \
                                 --account-key <key1> \
                                 --name <blob_name> \
                                 --file <file_name>
        ```

        Replace `<storage_name>` with di name of di storage account, and `<key1>` with di value of `key1` wey you copy for di earlier step.

        Replace `<blob_name>` with the full name from the `Name` column of the output of the last step, including the folder name. Replace `<file_name>` with the name of a local file to save the blob to.

    Once downloaded, you can open the JSON file in VS Code, and you will see the blob containing the GPS location details:

    ```json
    {"device_id": "gps-sensor", "timestamp": "2021-05-21T00:57:53.878Z", "gps": {"lat": 47.73092, "lon": -122.26206}}
    ```

### Task - deploy your Functions App to cloud

Now wey your Function app dey work, you fit deploy am to cloud.

1. Create new Azure Functions app, using di storage account wey you create earlier. Give am name like `gps-sensor-` and add unique identifier for di end, like some random words or your name.

    > ⚠️ You fit check di [instructions for creating Functions app from project 2, lesson 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---create-the-cloud-resources) if you need am.

1. Upload di `IOT_HUB_CONNECTION_STRING` and `STORAGE_CONNECTION_STRING` values to di Application Settings

    > ⚠️ You fit check di [instructions for uploading Application Settings from project 2, lesson 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---upload-your-application-settings) if you need am.

1. Deploy your local Functions app to cloud.

    > ⚠️ You fit check di [instructions for deploying your Functions app from project 2, lesson 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---deploy-your-functions-app-to-the-cloud) if you need am.

---

## 🚀 Challenge

GPS data no dey perfectly accurate, and di locations wey dem detect fit miss by few meters or more, especially inside tunnels and areas wey get tall buildings.

Think about how satellite navigation fit solve dis problem? Wetin data your sat-nav get wey fit help am make better predictions about your location?

## Quiz after lecture

[Quiz after lecture](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/24)

## Review and Self Study

* Read about structured data for di [Data model page for Wikipedia](https://wikipedia.org/wiki/Data_model)
* Read about semi-structured data for di [Semi-structured data page for Wikipedia](https://wikipedia.org/wiki/Semi-structured_data)
* Read about unstructured data for di [Unstructured data page for Wikipedia](https://wikipedia.org/wiki/Unstructured_data)
* Read more about Azure Storage and di different storage types for di [Azure Storage documentation](https://docs.microsoft.com/azure/storage/?WT.mc_id=academic-17441-jabenn)

## Assignment

[Investigate function bindings](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dis document don translate wit AI translation service [Co-op Translator](https://github.com/Azure/co-op-translator). Even tho we dey try make am correct, abeg make you know say automated translation fit get errors or mistakes. Di original document for dia own language na im be di correct source. For important info, make person wey sabi human translation do am. We no go responsible for any misunderstanding or wrong understanding wey fit happen because of dis translation.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->