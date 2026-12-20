# Mag-imbak ng data ng lokasyon

![Isang pangkalahatang sketchnote ng araling ito](../../../../../translated_images/tl/lesson-12.ca7f53039712a3ec.webp)

> Sketchnote ni [Nitya Narasimhan](https://github.com/nitya). I-click ang larawan para makita ito nang mas malaki.

## Pagsusulit bago ang aralin

[Pagsusulit bago ang aralin](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/23)

## Panimula

Sa nakaraang aralin, natutuhan mo kung paano gumamit ng GPS sensor para kumuha ng data ng lokasyon. Para magamit ang data na ito sa pag-visualize ng lokasyon ng trak na may kargang pagkain at ng ruta nito, kailangan itong ipadala sa isang IoT service sa cloud at pagkatapos ay iimbak sa isang lugar.

Sa araling ito, malalaman mo ang tungkol sa iba't ibang paraan ng pag-iimbak ng IoT data at matututuhan mong mag-imbak ng data mula sa iyong IoT service gamit ang serverless code.

Tatalakayin natin sa araling ito ang:

* [Structured at unstructured na data](#structured-and-unstructured-data)
* [Magpadala ng GPS data sa isang IoT Hub](#send-gps-data-to-an-iot-hub)
* [Mga hot, warm, at cold path](#hot-warm-and-cold-paths)
* [Pangasiwaan ang mga GPS event gamit ang serverless code](#handle-gps-events-using-serverless-code)
* [Mga Azure Storage Account](#azure-storage-accounts)
* [Ikonekta ang iyong serverless code sa storage](#connect-your-serverless-code-to-storage)

## Structured at unstructured na data

Humahawak ng data ang mga computer system, at nagmumula ang data na ito sa iba't ibang hugis at laki. Maaari itong mula sa mga iisang numero hanggang sa napakaraming teksto, video at larawan, at IoT data. Karaniwang nahahati ang data sa dalawang kategorya — *structured* na data at *unstructured* na data.

* **Structured na data** ay data na may malinaw at mahigpit na estrukturang hindi nagbabago at karaniwang nakaayos sa mga talahanayan ng data na may mga ugnayan. Halimbawa nito ang mga detalye ng isang tao, kabilang ang pangalan, petsa ng kapanganakan at address.

* **Unstructured na data** ay data na walang malinaw at mahigpit na estruktura, kabilang ang data na maaaring madalas magbago ng estruktura. Halimbawa nito ang mga dokumento, gaya ng mga nakasulat na dokumento o spreadsheet.

✅ Magsaliksik: May naiisip ka bang iba pang halimbawa ng structured at unstructured na data?

> 💁 Mayroon ding semi-structured na data na may estruktura ngunit hindi umaakma sa mga nakapirming talahanayan ng data

Karaniwang itinuturing na unstructured na data ang IoT data.

Isipin na nagdaragdag ka ng mga IoT device sa isang pangkat ng mga sasakyan para sa isang malaking komersyal na sakahan. Maaaring gusto mong gumamit ng iba't ibang device para sa iba't ibang uri ng sasakyan. Halimbawa:

* Para sa mga sasakyang pangsakahan gaya ng mga traktora, kailangan mo ng GPS data para matiyak na nagtatrabaho ang mga ito sa tamang mga bukid
* Para sa mga delivery truck na nagdadala ng pagkain sa mga bodega, kailangan mo ng GPS data pati na rin ng data tungkol sa bilis at pagbilis para matiyak na ligtas magmaneho ang drayber, at ng pagkakakilanlan ng drayber at data ng pagsisimula at/paghinto para matiyak ang pagsunod ng drayber sa mga lokal na batas sa oras ng pagtatrabaho
* Para sa mga refrigerated truck, kailangan mo rin ng data ng temperatura para matiyak na hindi masyadong iinit o lalamig ang pagkain at masisira habang dinadala

Maaaring patuloy na magbago ang data na ito. Halimbawa, kung nasa cab ng trak ang IoT device, maaaring magbago ang ipinapadala nitong data kapag nagpapalit ng trailer; halimbawa, temperatura lang ang ipapadala kapag gumagamit ng refrigerated trailer.

✅ Anong iba pang IoT data kaya ang maaaring makuha? Isipin ang mga uri ng kargang maaaring dalhin ng mga trak, pati na rin ang data sa pagpapanatili.

Nagkakaiba-iba ang data na ito sa bawat sasakyan, ngunit ipinapadala ang lahat ng ito sa iisang IoT service para maproseso. Kailangang maproseso ng IoT service ang unstructured na data na ito at maiimbak ito sa paraang mahahanap o masusuri, habang sinusuportahan ang iba't ibang estruktura ng data na ito.

### SQL kumpara sa NoSQL storage

Mga service ang database na nagbibigay-daan sa pag-iimbak at pagtatanong sa data. May dalawang uri ang mga database — SQL at NoSQL

#### Mga SQL database

Ang mga unang database ay mga Relational Database Management System (RDBMS), o mga relational database. Kilala rin ang mga ito bilang SQL database, batay sa Structured Query Language (SQL) na ginagamit para makipag-ugnayan sa mga ito upang magdagdag, mag-alis, mag-update o mag-query ng data. Binubuo ang mga database na ito ng schema — isang malinaw na tinukoy na pangkat ng mga talahanayan ng data, katulad ng spreadsheet. Maraming pinangalanang column ang bawat talahanayan. Kapag nagpasok ka ng data, nagdaragdag ka ng row sa talahanayan at naglalagay ng mga value sa bawat column. Dahil dito, nananatili ang data sa isang napakahigpit na estruktura — maaari mong iwang walang laman ang mga column kung gusto mo, ngunit kung magdaragdag ka ng bagong column, kailangan mo itong gawin sa database at lagyan ng mga value ang mga umiiral nang row. Relational ang mga database na ito dahil maaaring magkaroon ng ugnayan ang isang talahanayan sa isa pa.

![Isang relational database kung saan iniuugnay ang ID ng talahanayang User sa column ng user ID ng talahanayang purchases, at iniuugnay ang ID ng talahanayang products sa product ID ng talahanayang purchases](../../../../../translated_images/tl/sql-database.be160f12bfccefd3.webp)

Halimbawa, kung mag-iimbak ka ng mga personal na detalye ng mga user sa isang talahanayan, magkakaroon ka ng natatanging panloob na ID para sa bawat user na ginagamit sa isang row sa talahanayang naglalaman ng pangalan at address ng mga user. Kung gusto mong mag-imbak ng iba pang detalye tungkol sa user na iyon, gaya ng mga binili niya, sa isa pang talahanayan, magkakaroon ka ng isang column sa bagong talahanayan para sa ID ng user na iyon. Kapag hinanap mo ang isang user, magagamit mo ang ID niya para makuha ang mga personal niyang detalye mula sa isang talahanayan at ang mga binili niya mula sa isa pa.

Mainam ang mga SQL database sa pag-iimbak ng structured na data at kapag gusto mong matiyak na tumutugma ang data sa iyong schema.

✅ Kung hindi ka pa nakagamit ng SQL, maglaan ng sandali para magbasa tungkol dito sa [pahina ng SQL sa Wikipedia](https://wikipedia.org/wiki/SQL).

Kabilang sa mga kilalang SQL database ang Microsoft SQL Server, MySQL, at PostgreSQL.

✅ Magsaliksik: Magbasa tungkol sa ilan sa mga SQL database na ito at sa mga kakayahan ng mga ito.

#### NoSQL database

Tinatawag na NoSQL ang mga NoSQL database dahil wala ang mga ito ng kaparehong mahigpit na estruktura ng mga SQL database. Kilala rin ang mga ito bilang mga document database dahil nakakapag-imbak ang mga ito ng unstructured na data gaya ng mga dokumento.

> 💁 Sa kabila ng pangalan ng mga ito, pinapayagan ng ilang NoSQL database ang paggamit ng SQL para mag-query ng data.

![Mga dokumento sa mga folder sa isang NoSQL database](../../../../../translated_images/tl/noqsl-database.62d24ccf5b73f60d.webp)

Walang paunang itinakdang schema ang mga NoSQL database na naglilimita sa paraan ng pag-iimbak ng data. Sa halip, maaari kang magpasok ng anumang unstructured na data, karaniwan gamit ang mga JSON document. Maaaring ayusin ang mga dokumentong ito sa mga folder, gaya ng mga file sa iyong computer. Maaaring magkaiba ang mga field ng bawat dokumento — halimbawa, kung nag-iimbak ka ng IoT data mula sa mga sasakyang pangsakahan, maaaring may field ang ilan para sa data ng accelerometer at bilis, samantalang ang iba naman ay may field para sa temperatura sa trailer. Kung magdaragdag ka ng bagong uri ng trak, gaya ng trak na may nakapaloob na timbangan para subaybayan ang bigat ng mga ani, maaaring idagdag ng IoT device mo ang bagong field na ito at maiimbak ito nang hindi binabago ang database.

Kabilang sa mga kilalang NoSQL database ang Azure CosmosDB, MongoDB, at CouchDB.

✅ Magsaliksik: Magbasa tungkol sa ilan sa mga NoSQL database na ito at sa mga kakayahan ng mga ito.

Sa araling ito, gagamit ka ng NoSQL storage para mag-imbak ng IoT data.

## Magpadala ng GPS data sa isang IoT Hub

Sa nakaraang aralin, kumuha ka ng GPS data mula sa GPS sensor na nakakonekta sa iyong IoT device. Para maiimbak ang IoT data na ito sa cloud, kailangan mo itong ipadala sa isang IoT service. Gagamitin mo ulit ang Azure IoT Hub, ang kaparehong IoT cloud service na ginamit mo sa nakaraang proyekto.

![Pagpapadala ng GPS telemetry mula sa IoT device papunta sa IoT Hub](../../../../../translated_images/tl/gps-telemetry-iot-hub.8115335d51cd2c12.webp)

### Gawain — magpadala ng GPS data sa isang IoT Hub

1. Gumawa ng bagong IoT Hub gamit ang libreng tier.

    > ⚠️ Maaari mong sanggunian ang [mga tagubilin sa paggawa ng IoT Hub mula sa proyekto 2, aralin 4](../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/README.md#create-an-iot-service-in-the-cloud) kung kinakailangan.

    Tandaang gumawa ng bagong Resource Group. Pangalanan ang bagong Resource Group na `gps-sensor`, at bigyan ang bagong IoT Hub ng natatanging pangalan batay sa `gps-sensor`, gaya ng `gps-sensor-<your name>`.

    > 💁 Kung mayroon ka pa ng IoT Hub mula sa nakaraang proyekto, maaari mo itong gamitin muli. Tandaang gamitin ang pangalan ng IoT Hub na ito at ang Resource Group kung saan ito naroroon kapag gumagawa ng iba pang service.

1. Magdagdag ng bagong device sa IoT Hub. Pangalanan ang device na ito ng `gps-sensor`. Kunin ang connection string ng device.

1. I-update ang code ng iyong device para ipadala ang GPS data sa bagong IoT Hub gamit ang connection string ng device mula sa naunang hakbang.

    > ⚠️ Maaari mong sanggunian ang [mga tagubilin sa pagkonekta ng iyong device sa isang IoT mula sa proyekto 2, aralin 4](../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/README.md#connect-your-device-to-the-iot-service) kung kinakailangan.

1. Kapag ipinapadala ang GPS data, ipadala ito bilang JSON sa sumusunod na format:

    ```json
    {
        "gps" :
        {
            "lat" : <latitude>,
            "lon" : <longitude>
        }
    }
    ```

1. Ipadala ang GPS data kada minuto para hindi maubos ang pang-araw-araw mong nakalaang mensahe.

Kung gumagamit ka ng Wio Terminal, tandaan na idagdag ang lahat ng kinakailangang library at itakda ang oras gamit ang NTP server. Kailangan ding tiyakin ng code mo na nabasa na nito ang lahat ng data mula sa serial port bago ipadala ang lokasyon ng GPS, gamit ang umiiral na code mula sa nakaraang aralin. Gamitin ang sumusunod na code para buuin ang JSON document:

```cpp
DynamicJsonDocument doc(1024);
doc["gps"]["lat"] = gps.location.lat();
doc["gps"]["lon"] = gps.location.lng();
```

Kung gumagamit ka ng Virtual IoT device, tandaan na i-install ang lahat ng kinakailangang library gamit ang virtual environment.

Para sa Raspberry Pi at Virtual IoT device, gamitin ang umiiral na code mula sa nakaraang aralin para kunin ang mga value ng latitude at longitude, at pagkatapos ay ipadala ang mga ito sa tamang JSON format gamit ang sumusunod na code:

```python
message_json = { "gps" : { "lat":lat, "lon":lon } }
print("Sending telemetry", message_json)
message = Message(json.dumps(message_json))
```

> 💁 Makikita mo ang code na ito sa [code/wio-terminal](../../../../../3-transport/lessons/2-store-location-data/code/wio-terminal), [code/pi](../../../../../3-transport/lessons/2-store-location-data/code/pi) o [code/virtual-device](../../../../../3-transport/lessons/2-store-location-data/code/virtual-device) folder.

Patakbuhin ang code ng iyong device at tiyaking pumapasok ang mga mensahe sa IoT Hub gamit ang `az iot hub monitor-events` CLI command.

## Mga hot, warm, at cold path

Hindi palaging napoproseso nang real time ang data na dumadaloy mula sa IoT device papunta sa cloud. May data na kailangang iproseso nang real time, may ibang data na maaaring iproseso pagkaraan ng maikling panahon, at may data namang maaaring iproseso nang mas matagal pa. Ang daloy ng data papunta sa iba't ibang service na nagpoproseso nito sa magkakaibang panahon ay tinatawag na hot, warm, at cold path.

### Hot path

Tumutukoy ang hot path sa data na kailangang iproseso nang real time o halos real time. Gagamitin mo ang hot path data para sa mga alerto, gaya ng pag-alerto kapag papalapit na ang sasakyan sa depot o kapag masyadong mataas ang temperatura sa refrigerated truck.

Para magamit ang hot path data, tutugon ang code mo sa mga event sa sandaling matanggap ang mga ito ng iyong cloud service.

### Warm path

Tumutukoy ang warm path sa data na maaaring iproseso ilang sandali matapos matanggap, halimbawa para sa pag-uulat o panandaliang analytics. Gagamitin mo ang warm path data para sa pang-araw-araw na ulat tungkol sa milyaheng tinakbo ng sasakyan, batay sa data na nakalap noong nakaraang araw.

Iniimbak ang warm path data kapag natanggap na ito ng cloud service, sa isang uri ng storage na mabilis ma-access.

### Cold path

Tumutukoy ang cold path sa makasaysayang data, na iniimbak nang pangmatagalan at pinoproseso kung kinakailangan. Halimbawa, maaari mong gamitin ang cold path para gumawa ng taunang ulat tungkol sa milyaheng tinakbo ng mga sasakyan o magpatakbo ng analytics sa mga ruta para mahanap ang pinakamainam na rutang makababawas sa gastos sa gasolina.

Iniimbak ang cold path data sa mga data warehouse — mga database na idinisenyo para mag-imbak ng malalaking dami ng data na hindi kailanman magbabago at maaaring i-query nang mabilis at madali. Karaniwang may regular na job sa iyong cloud application na tumatakbo sa takdang oras araw-araw, linggo-linggo o buwan-buwan para ilipat ang data mula sa warm path storage papunta sa data warehouse.

✅ Pag-isipan ang data na nakalap mo sa mga araling ito hanggang ngayon. Hot, warm, o cold path data ba ito?

## Pangasiwaan ang mga GPS event gamit ang serverless code

Kapag dumadaloy na ang data papasok sa iyong IoT Hub, maaari kang sumulat ng serverless code para makinig sa mga event na inilalathala sa endpoint na tugma sa Event Hub. Ito ang warm path — iimbak ang data na ito at gagamitin sa susunod na aralin para mag-ulat tungkol sa ruta.

![Pagpapadala ng GPS telemetry mula sa IoT device papunta sa IoT Hub, at pagkatapos ay sa Azure Functions sa pamamagitan ng event hub trigger](../../../../../translated_images/tl/gps-telemetry-iot-hub-functions.24d3fa5592455e9f.webp)

### Gawain — pangasiwaan ang mga GPS event gamit ang serverless code

1. Gumawa ng Azure Functions app gamit ang Azure Functions CLI. Gamitin ang Python runtime at gawin ito sa isang folder na tinatawag na `gps-trigger`, at gamitin ang parehong pangalan bilang pangalan ng proyekto ng Functions App. Tiyaking gagawa ka ng virtual environment na gagamitin dito.

    > ⚠️ Maaari mong sanggunian ang [mga tagubilin sa paggawa ng Azure Functions Project mula sa proyekto 2, aralin 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#create-a-serverless-application) kung kinakailangan.

1. Magdagdag ng IoT Hub event trigger na gumagamit ng endpoint ng IoT Hub na tugma sa Event Hub.

    > ⚠️ Maaari mong sanggunian ang [mga tagubilin sa paggawa ng IoT Hub event trigger mula sa proyekto 2, aralin 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#create-an-iot-hub-event-trigger) kung kinakailangan.

1. Itakda ang connection string ng endpoint na tugma sa Event Hub sa `local.settings.json` file, at gamitin ang key para sa entry na iyon sa `function.json` file.

1. Gamitin ang Azurite app bilang lokal na storage emulator

1. Patakbuhin ang iyong functions app para matiyak na tumatanggap ito ng mga event mula sa GPS device mo. Tiyaking tumatakbo rin ang IoT device mo at nagpapadala ito ng GPS data.

    ```output
    Python EventHub trigger processed an event: {"gps": {"lat": 47.73481, "lon": -122.25701}}
    ```

## Mga Azure Storage Account

![Ang logo ng Azure Storage](../../../../../translated_images/tl/azure-storage-logo.605c0f602c640d48.webp)

Pangkalahatang serbisyo sa pag-iimbak ang Azure Storage Accounts na makakapag-imbak ng data sa iba't ibang paraan. Maaari kang mag-imbak ng data bilang mga blob, sa mga queue, sa mga table, o bilang mga file, at magamit ang lahat ng paraang ito nang sabay-sabay.

### Imbakan ng blob

Ang salitang *Blob* ay nangangahulugang binary large object, pero naging tawag na ito sa anumang hindi nakabalangkas na data. Maaari kang mag-imbak ng anumang data sa blob storage, mula sa mga JSON na dokumentong naglalaman ng data ng IoT hanggang sa mga image at movie file. Ginagamit sa blob storage ang konsepto ng *mga container*, na pinangalanang mga bucket kung saan ka makakapag-imbak ng data, katulad ng mga table sa relational database. Maaaring maglaman ang mga container na ito ng isa o higit pang folder para sa pag-iimbak ng mga blob, at maaaring maglaman ang bawat folder ng iba pang folder, katulad ng pag-iimbak ng mga file sa hard disk ng iyong computer.

Gagamit ka ng blob storage sa araling ito para mag-imbak ng data ng IoT.

✅ Magsaliksik: Magbasa tungkol sa [Azure Blob Storage](https://docs.microsoft.com/azure/storage/blobs/storage-blobs-overview?WT.mc_id=academic-17441-jabenn)

### Imbakan ng table

Nagbibigay-daan sa iyo ang table storage na mag-imbak ng bahagyang nakabalangkas na data. NoSQL database talaga ang table storage, kaya hindi nito kailangan ng paunang itinakdang hanay ng mga table. Gayunman, idinisenyo ito para mag-imbak ng data sa isa o higit pang table, na may mga natatanging key para matukoy ang bawat row.

✅ Magsaliksik: Magbasa tungkol sa [Azure Table Storage](https://docs.microsoft.com/azure/storage/tables/table-storage-overview?WT.mc_id=academic-17441-jabenn)

### Imbakan ng queue

Nagbibigay-daan sa iyo ang queue storage na mag-imbak ng mga mensaheng hanggang 64 KB ang laki sa isang queue. Maaari kang magdagdag ng mga mensahe sa hulihan ng queue at magbasa ng mga ito mula sa unahan. Iniimbak ng mga queue ang mga mensahe nang walang takdang panahon hangga't may natitirang espasyo sa storage, kaya nagbibigay-daan itong mag-imbak ng mga mensahe nang pangmatagalan at basahin ang mga ito kapag kailangan. Halimbawa, kung gusto mong magpatakbo ng buwanang trabaho para iproseso ang data ng GPS, maaari mo itong idagdag sa isang queue araw-araw sa loob ng isang buwan, at pagkatapos ay iproseso ang lahat ng mensahe mula sa queue sa katapusan ng buwan.

✅ Magsaliksik: Magbasa tungkol sa [Azure Queue Storage](https://docs.microsoft.com/azure/storage/queues/storage-queues-introduction?WT.mc_id=academic-17441-jabenn)

### Imbakan ng file

Ang file storage ay pag-iimbak ng mga file sa cloud, at maaaring kumonekta rito ang anumang app o device gamit ang mga pamantayang protocol ng industriya. Maaari kang magsulat ng mga file sa file storage at pagkatapos ay i-mount ito bilang drive sa iyong PC o Mac.

✅ Magsaliksik: Magbasa tungkol sa [Azure File Storage](https://docs.microsoft.com/azure/storage/files/storage-files-introduction?WT.mc_id=academic-17441-jabenn)

## Ikonekta ang iyong serverless code sa storage

Kailangan nang kumonekta ng iyong function app sa blob storage para maimbak ang mga mensahe mula sa IoT Hub. May 2 paraan para gawin ito:

* Sa loob ng function code, kumonekta sa blob storage gamit ang blob storage Python SDK at isulat ang data bilang mga blob
* Gumamit ng output function binding para itali ang return value ng function sa blob storage at awtomatikong ma-save ang blob

Sa araling ito, gagamitin mo ang Python SDK para makita kung paano makipag-ugnayan sa blob storage.

![Pagpapadala ng telemetry ng GPS mula sa isang IoT device papunta sa IoT Hub, at pagkatapos ay sa Azure Functions sa pamamagitan ng event hub trigger, bago ito i-save sa blob storage](../../../../../translated_images/tl/save-telemetry-to-storage-from-functions.ed3b1820980097f1.webp)

Isi-save ang data bilang JSON blob na may sumusunod na format:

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

### Gawain - ikonekta ang iyong serverless code sa storage

1. Gumawa ng Azure Storage account. Pangalanan ito ng tulad ng `gps<your name>`.

    > ⚠️ Maaari mong tingnan ang [mga tagubilin sa paggawa ng storage account mula sa proyekto 2, aralin 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---create-the-cloud-resources)  kung kinakailangan.

    Kung mayroon ka pa ring storage account mula sa nakaraang proyekto, maaari mo itong gamitin muli.

    > 💁 Magagamit mo rin ang storage account na ito para i-deploy ang iyong Azure Functions app sa susunod sa araling ito.

1. Patakbuhin ang sumusunod na command para makuha ang connection string ng storage account:

    ```sh
    az storage account show-connection-string --output table \
                                              --name <storage_name>
    ```

    Palitan ang `<storage_name>` ng pangalan ng storage account na ginawa mo sa nakaraang hakbang.

1. Magdagdag ng bagong entry sa `local.settings.json` file para sa connection string ng iyong storage account, gamit ang value mula sa nakaraang hakbang. Pangalanan ito ng `STORAGE_CONNECTION_STRING`

1. Idagdag ang sumusunod sa `requirements.txt` file para i-install ang mga Azure storage Pip package:

    ```sh
    azure-storage-blob
    ```

    I-install ang mga package mula sa file na ito sa iyong virtual environment.

    > If you get an error, then upgrade your Pip version in your virtual environment to the latest version with the following command, then try again:
    >
    > ```sh
    > pip install --upgrade pip
    > ```

1. Sa `__init__.py` file para sa `iot-hub-trigger`, idagdag ang sumusunod na mga pahayag na import:

    ```python
    import json
    import os
    import uuid
    from azure.storage.blob import BlobServiceClient, PublicAccess
    ```

    Gagamitin ang `json` system module para magbasa at magsulat ng JSON, gagamitin ang `os` system module para basahin ang connection string, at gagamitin ang `uuid` system module para gumawa ng natatanging ID para sa GPS reading.

    The `azure.storage.blob` package contains the Python SDK to work with blob storage.

1. Bago ang `main` method, idagdag ang sumusunod na helper function:

    ```python
    def get_or_create_container(name):
        connection_str = os.environ['STORAGE_CONNECTION_STRING']
        blob_service_client = BlobServiceClient.from_connection_string(connection_str)
    
        for container in blob_service_client.list_containers():
            if container.name == name:
                return blob_service_client.get_container_client(container.name)
        
        return blob_service_client.create_container(name, public_access=PublicAccess.Container)
    ```

    Walang helper method ang Python blob SDK para gumawa ng container kung wala pa ito. Ilo-load ng code na ito ang connection string mula sa `local.settings.json` file (o mula sa Application Settings kapag na-deploy na sa cloud), at pagkatapos ay gagawa ng `BlobServiceClient` class mula rito para makipag-ugnayan sa blob storage account. Pagkatapos, iikot ito sa lahat ng container ng blob storage account at hahanapin ang may ibinigay na pangalan. Kung makita nito ang isa, magbabalik ito ng `ContainerClient` class na makakaugnayan sa container para gumawa ng mga blob. Kung hindi nito makita ang container, gagawin ito at ibabalik ang client para sa bagong container.

    When the new container is created, public access is granted to query the blobs in the container. This will be used in the next lesson to visualize the GPS data on a map.

1. Di tulad ng ginawa natin sa soil moisture, gusto nating iimbak ang bawat event gamit ang code na ito, kaya idagdag ang sumusunod na code sa loob ng `for event in events:` loop sa `main` function, sa ibaba ng `logging` statement:

    ```python
    device_id = event.iothub_metadata['connection-device-id']
    blob_name = f'{device_id}/{str(uuid.uuid1())}.json'
    ```

    Kinukuha ng code na ito ang device ID mula sa event metadata, at ginagamit ito para gumawa ng pangalan ng blob. Maaaring iimbak ang mga blob sa mga folder, at gagamitin ang device ID bilang pangalan ng folder para mapunta sa iisang folder ang lahat ng GPS event ng bawat device. Binubuo ang pangalan ng blob ng folder na ito at ng pangalan ng dokumento, na pinaghihiwalay ng mga forward slash, katulad ng mga path sa Linux at macOS (at pati sa Windows, bagaman back slash ang ginagamit ng Windows). Natatanging ID ang pangalan ng dokumento na ginawa gamit ang Python `uuid` module, at ang uri ng file nito ay `json`.

    For example, for the `gps-sensor` device ID, the blob name might be `gps-sensor/a9487ac2-b9cf-11eb-b5cd-1e00621e3648.json`.

1. Idagdag ang sumusunod na code sa ibaba nito:

    ```python
    container_client = get_or_create_container('gps-data')
    blob = container_client.get_blob_client(blob_name)
    ```

    Kinukuha ng code na ito ang container client gamit ang `get_or_create_container` helper class, at pagkatapos ay kumukuha ng blob client object gamit ang pangalan ng blob. Maaaring tumukoy ang mga blob client na ito sa mga umiiral na blob o, gaya sa kasong ito, sa isang bagong blob.

1. Idagdag ang sumusunod na code pagkatapos nito:

    ```python
    event_body = json.loads(event.get_body().decode('utf-8'))
    blob_body = {
        'device_id' : device_id,
        'timestamp' : event.iothub_metadata['enqueuedtime'],
        'gps': event_body['gps']
    }
    ```

    Binubuo nito ang body ng blob na isusulat sa blob storage. Isa itong JSON na dokumentong naglalaman ng device ID, oras kung kailan ipinadala ang telemetry sa IoT Hub, at mga coordinate ng GPS mula sa telemetry.

    > 💁 It is important to use the enqueued time of the message as opposed to the current time to get the time that the message was sent. It could be sitting on the hub for a while before being picked up if the Functions App is not running.

1. Idagdag ang sumusunod sa ibaba ng code na ito:

    ```python
    logging.info(f'Writing blob to {blob_name} - {blob_body}')
    blob.upload_blob(json.dumps(blob_body).encode('utf-8'))
    ```

    Itinatala ng code na ito na isusulat na ang isang blob, kasama ang mga detalye nito, at pagkatapos ay ina-upload ang body ng blob bilang nilalaman ng bagong blob.

1. Patakbuhin ang Functions app. Makikita mo sa output na isinusulat ang mga blob para sa lahat ng GPS event:

    ```output
    [2021-05-21T01:31:14.325Z] Python EventHub trigger processed an event: {"gps": {"lat": 47.73092, "lon": -122.26206}}
    ...
    [2021-05-21T01:31:14.351Z] Writing blob to gps-sensor/4b6089fe-ba8d-11eb-bc7b-1e00621e3648.json - {'device_id': 'gps-sensor', 'timestamp': '2021-05-21T00:57:53.878Z', 'gps': {'lat': 47.73092, 'lon': -122.26206}}
    ```

    > 💁 Tiyaking hindi mo pinapatakbo nang sabay ang IoT Hub event monitor.

> 💁 Makikita mo ang code na ito sa [code/functions](../../../../../3-transport/lessons/2-store-location-data/code/functions) folder.

### Gawain - tiyaking na-upload ang mga blob

1. Para makita ang mga nagawang blob, maaari mong gamitin ang [Azure Storage Explorer](https://azure.microsoft.com/features/storage-explorer/?WT.mc_id=academic-17441-jabenn), isang libreng tool na nagbibigay-daan sa iyong tingnan at pamahalaan ang mga storage account, o gamitin ang CLI.

    1. Para gamitin ang CLI, kakailanganin mo muna ng account key. Patakbuhin ang sumusunod na command para makuha ang key na ito:

        ```sh
        az storage account keys list --output table \
                                     --account-name <storage_name>
        ```

        Palitan ang `<storage_name>` ng pangalan ng storage account.

        Copy the value of `key1`.

    1. Run the following command to list the blobs in the container:

        ```sh
        az storage blob list --container-name gps-data \
                             --output table \
                             --account-name <storage_name> \
                             --account-key <key1>
        ```

        Palitan ang `<storage_name>` ng pangalan ng storage account, at ang `<key1>` ng value ng `key1` na kinopya mo sa nakaraang hakbang.

        This will list out all the blobs in the container:

        ```output
        Name                                                  Blob Type    Blob Tier    Length    Content Type              Last Modified              Snapshot
        ----------------------------------------------------  -----------  -----------  --------  ------------------------  -------------------------  ----------
        gps-sensor/1810d55e-b9cf-11eb-9f5b-1e00621e3648.json  BlockBlob    Hot          45        application/octet-stream  2021-05-21T00:54:27+00:00
        gps-sensor/18293e46-b9cf-11eb-9f5b-1e00621e3648.json  BlockBlob    Hot          45        application/octet-stream  2021-05-21T00:54:28+00:00
        gps-sensor/1844549c-b9cf-11eb-9f5b-1e00621e3648.json  BlockBlob    Hot          45        application/octet-stream  2021-05-21T00:54:28+00:00
        gps-sensor/1894d714-b9cf-11eb-9f5b-1e00621e3648.json  BlockBlob    Hot          45        application/octet-stream  2021-05-21T00:54:28+00:00
        ```

    1. Mag-download ng isa sa mga blob gamit ang sumusunod na command:

        ```sh
        az storage blob download --container-name gps-data \
                                 --account-name <storage_name> \
                                 --account-key <key1> \
                                 --name <blob_name> \
                                 --file <file_name>
        ```

        Palitan ang `<storage_name>` ng pangalan ng storage account, at ang `<key1>` ng value ng `key1` na kinopya mo sa naunang hakbang.

        Replace `<blob_name>` with the full name from the `Name` column of the output of the last step, including the folder name. Replace `<file_name>` with the name of a local file to save the blob to.

    Once downloaded, you can open the JSON file in VS Code, and you will see the blob containing the GPS location details:

    ```json
    {"device_id": "gps-sensor", "timestamp": "2021-05-21T00:57:53.878Z", "gps": {"lat": 47.73092, "lon": -122.26206}}
    ```

### Gawain - i-deploy ang iyong Functions App sa cloud

Ngayong gumagana na ang iyong Function app, maaari mo na itong i-deploy sa cloud.

1. Gumawa ng bagong Azure Functions app gamit ang storage account na ginawa mo kanina. Pangalanan ito ng tulad ng `gps-sensor-` at magdagdag ng natatanging identifier sa dulo, gaya ng ilang salitang pinili nang sapalaran o ng iyong pangalan.

    > ⚠️ Maaari mong tingnan ang [mga tagubilin sa paggawa ng Functions app mula sa proyekto 2, aralin 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---create-the-cloud-resources) kung kinakailangan.

1. I-upload ang `IOT_HUB_CONNECTION_STRING` at ang `STORAGE_CONNECTION_STRING` mga value sa Application Settings

    > ⚠️ Maaari mong tingnan ang [mga tagubilin sa pag-upload ng Application Settings mula sa proyekto 2, aralin 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---upload-your-application-settings) kung kinakailangan.

1. I-deploy ang iyong lokal na Functions app sa cloud.

    > ⚠️ Maaari mong tingnan ang [mga tagubilin sa pag-deploy ng iyong Functions app mula sa proyekto 2, aralin 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---deploy-your-functions-app-to-the-cloud) kung kinakailangan.

---

## 🚀 Hamon

Hindi ganap na tumpak ang data ng GPS, at maaaring magkamali nang ilang metro o higit pa ang mga natutukoy na lokasyon, lalo na sa mga tunnel at lugar na maraming matataas na gusali.

Pag-isipan kung paano ito malalampasan ng satellite navigation. Anong data ang mayroon ang iyong sat-nav na makatutulong para mas mahusay nitong mahulaan ang lokasyon mo?

## Pagsusulit pagkatapos ng lektura

[Pagsusulit pagkatapos ng lektura](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/24)

## Pagbabalik-aral at Sariling Pag-aaral

* Magbasa tungkol sa structured data sa [pahina ng Data model sa Wikipedia](https://wikipedia.org/wiki/Data_model)
* Magbasa tungkol sa semi-structured data sa [pahina ng Semi-structured data sa Wikipedia](https://wikipedia.org/wiki/Semi-structured_data)
* Magbasa tungkol sa unstructured data sa [pahina ng Unstructured data sa Wikipedia](https://wikipedia.org/wiki/Unstructured_data)
* Magbasa pa tungkol sa Azure Storage at sa iba't ibang uri ng storage sa [dokumentasyon ng Azure Storage](https://docs.microsoft.com/azure/storage/?WT.mc_id=academic-17441-jabenn)

## Takdang-aralin

[Siyasatin ang mga function binding](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Pagtatanggi**:
Ang dokumentong ito ay isinalin gamit ang serbisyo ng AI translation na [Co-op Translator](https://github.com/Azure/co-op-translator). Bagama't nagsusumikap kami para sa katumpakan, pakatandaan na ang awtomatikong pagsasalin ay maaaring maglaman ng mga pagkakamali o hindi pagkakatugma. Ang orihinal na dokumento sa orihinal nitong wika ang dapat ituring na pangunahing sanggunian. Para sa mahahalagang impormasyon, inirerekomenda ang propesyonal na pagsasalin ng tao. Hindi kami mananagot sa anumang maling pagkakaintindi o maling interpretasyon na nagmula sa paggamit ng pagsasaling ito.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->