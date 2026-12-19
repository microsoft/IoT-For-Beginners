# Ukládání údajů o poloze

![Přehled této lekce ve formě sketchnote](../../../../../translated_images/cs/lesson-12.ca7f53039712a3ec.webp)

> Sketchnote vytvořila [Nitya Narasimhan](https://github.com/nitya). Kliknutím na obrázek zobrazíte větší verzi.

## Kvíz před lekcí

[Kvíz před lekcí](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/23)

## Úvod

V minulé lekci jste se naučili používat senzor GPS k zachycení údajů o poloze. Aby bylo možné tato data použít k vizualizaci polohy nákladního vozu naloženého potravinami a jeho trasy, je třeba je odeslat do cloudové služby IoT a někam uložit.

V této lekci se seznámíte s různými způsoby ukládání dat IoT a naučíte se ukládat data ze své služby IoT pomocí bezserverového kódu.

V této lekci probereme:

* [Strukturovaná a nestrukturovaná data](#structured-and-unstructured-data)
* [Odesílání dat GPS do služby IoT Hub](#send-gps-data-to-an-iot-hub)
* [Horké, teplé a studené datové cesty](#hot-warm-and-cold-paths)
* [Zpracování událostí GPS pomocí bezserverového kódu](#handle-gps-events-using-serverless-code)
* [Účty služby Azure Storage](#azure-storage-accounts)
* [Propojení bezserverového kódu s úložištěm](#connect-your-serverless-code-to-storage)

## Strukturovaná a nestrukturovaná data

Počítačové systémy pracují s daty, která mohou mít nejrůznější podobu a velikost. Mohou to být jednotlivá čísla, velké objemy textu, videa a obrázky nebo data IoT. Data lze obvykle rozdělit do jedné ze dvou kategorií – *strukturovaná* data a *nestrukturovaná* data.

* **Strukturovaná data** jsou data s přesně definovanou, pevnou strukturou, která se nemění a obvykle odpovídají tabulkám s daty ve vzájemných vztazích. Příkladem jsou osobní údaje člověka, například jméno, datum narození a adresa.

* **Nestrukturovaná data** jsou data bez přesně definované, pevné struktury, včetně dat, jejichž struktura se může často měnit. Příkladem jsou dokumenty, například textové dokumenty nebo tabulky.

✅ Proveďte průzkum: Napadají vás další příklady strukturovaných a nestrukturovaných dat?

> 💁 Existují také částečně strukturovaná data, která sice mají strukturu, ale nehodí se do pevných datových tabulek

Data IoT se obvykle považují za nestrukturovaná data.

Představte si, že do vozového parku velké komerční farmy přidáváte zařízení IoT. Pro různé typy vozidel můžete chtít použít různá zařízení. Například:

* U zemědělských vozidel, jako jsou traktory, potřebujete údaje GPS, abyste měli jistotu, že pracují na správných polích
* U dodávkových nákladních vozů přepravujících potraviny do skladů potřebujete kromě údajů GPS také údaje o rychlosti a zrychlení, abyste se ujistili, že řidič jede bezpečně, a údaje o identitě řidiče a začátku/a konci jízdy, abyste ověřili dodržování místních zákonů týkajících se pracovní doby
* U chladírenských nákladních vozů potřebujete také údaje o teplotě, abyste měli jistotu, že se potraviny během přepravy příliš nezahřejí ani neochladí a nezkazí

Tato data se mohou neustále měnit. Pokud je například zařízení IoT v kabině nákladního vozu, data, která odesílá, se mohou měnit podle toho, jaký přívěs je připojen. Údaje o teplotě může například odesílat pouze tehdy, když se používá chladírenský přívěs.

✅ Jaká další data IoT by se mohla zaznamenávat? Zamyslete se nad tím, jaké náklady mohou nákladní vozy převážet, i nad údaji o údržbě.

Tato data se u jednotlivých vozidel liší, ale všechna se odesílají do stejné služby IoT ke zpracování. Služba IoT musí být schopna tato nestrukturovaná data zpracovat a uložit tak, aby je bylo možné vyhledávat nebo analyzovat a zároveň pracovat s různými strukturami dat.

### Úložiště SQL a NoSQL

Databáze jsou služby, které umožňují ukládat a dotazovat data. Databáze se dělí na dva typy – SQL a NoSQL

#### Databáze SQL

První databáze byly systémy pro správu relačních databází (RDBMS), neboli relační databáze. Označují se také jako databáze SQL podle jazyka Structured Query Language (SQL) používaného k jejich ovládání při přidávání, odebírání, aktualizaci nebo dotazování dat. Tyto databáze se skládají ze schématu – přesně definované sady datových tabulek podobných tabulkovému procesoru. Každá tabulka má několik pojmenovaných sloupců. Při vkládání dat přidáte do tabulky řádek a do jednotlivých sloupců zadáte hodnoty. Data tak mají velmi pevnou strukturu – sloupce sice můžete nechat prázdné, ale chcete-li přidat nový sloupec, musíte to provést v databázi a doplnit hodnoty pro stávající řádky. Tyto databáze jsou relační, protože jedna tabulka může být ve vztahu k jiné.

![Relační databáze, ve které ID tabulky User souvisí se sloupcem ID uživatele v tabulce purchases a ID tabulky products souvisí s ID produktu v tabulce purchases](../../../../../translated_images/cs/sql-database.be160f12bfccefd3.webp)

Pokud byste například uložili osobní údaje uživatelů do tabulky, měli byste pro každého uživatele nějaké interní jedinečné ID, které by bylo uvedeno v řádku tabulky obsahující jeho jméno a adresu. Kdybyste pak chtěli do jiné tabulky uložit další údaje o tomto uživateli, například jeho nákupy, přidali byste do nové tabulky sloupec s ID daného uživatele. Při vyhledání uživatele můžete jeho ID použít k získání osobních údajů z jedné tabulky a nákupů z jiné.

Databáze SQL jsou ideální pro ukládání strukturovaných dat a pro situace, kdy chcete zajistit, aby data odpovídala vašemu schématu.

✅ Pokud jste SQL dosud nepoužívali, věnujte chvíli tomu, abyste si o něm něco přečetli na stránce [SQL na Wikipedii](https://wikipedia.org/wiki/SQL).

Mezi známé databáze SQL patří Microsoft SQL Server, MySQL a PostgreSQL.

✅ Proveďte průzkum: Přečtěte si o některých z těchto databází SQL a jejich možnostech.

#### Databáze NoSQL

Databáze NoSQL se tak nazývají proto, že nemají stejně pevnou strukturu jako databáze SQL. Říká se jim také dokumentové databáze, protože mohou ukládat nestrukturovaná data, například dokumenty.

> 💁 Navzdory svému názvu umožňují některé databáze NoSQL používat k dotazování na data SQL.

![Dokumenty ve složkách v databázi NoSQL](../../../../../translated_images/cs/noqsl-database.62d24ccf5b73f60d.webp)

Databáze NoSQL nemají předem definované schéma, které by omezovalo způsob ukládání dat. Místo toho do nich můžete vkládat libovolná nestrukturovaná data, obvykle ve formě dokumentů JSON. Tyto dokumenty lze uspořádat do složek podobně jako soubory v počítači. Každý dokument může obsahovat jiná pole než ostatní dokumenty – pokud byste například ukládali data IoT ze zemědělských vozidel, některá mohou obsahovat pole pro údaje z akcelerometru a o rychlosti, zatímco jiná mohou obsahovat pole s teplotou v přívěsu. Pokud byste přidali nový typ nákladního vozu, například vůz s vestavěnou váhou pro sledování hmotnosti převážených plodin, vaše zařízení IoT by mohlo přidat toto nové pole a data by bylo možné uložit bez jakýchkoli změn databáze.

Mezi známé databáze NoSQL patří Azure CosmosDB, MongoDB a CouchDB.

✅ Proveďte průzkum: Přečtěte si o některých z těchto databází NoSQL a jejich možnostech.

V této lekci budete k ukládání dat IoT používat úložiště NoSQL.

## Odesílání dat GPS do služby IoT Hub

V minulé lekci jste zachytili data GPS ze senzoru GPS připojeného k vašemu zařízení IoT. Chcete-li tato data IoT uložit v cloudu, musíte je odeslat do služby IoT. Opět budete používat Azure IoT Hub, stejnou cloudovou službu IoT, kterou jste použili v předchozím projektu.

![Odesílání telemetrických dat GPS ze zařízení IoT do služby IoT Hub](../../../../../translated_images/cs/gps-telemetry-iot-hub.8115335d51cd2c12.webp)

### Úkol – odeslání dat GPS do služby IoT Hub

1. Vytvořte nový IoT Hub v rámci bezplatné úrovně.

    > ⚠️ V případě potřeby můžete použít [pokyny k vytvoření služby IoT Hub z projektu 2, lekce 4](../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/README.md#create-an-iot-service-in-the-cloud) .

    Nezapomeňte vytvořit novou skupinu prostředků. Novou skupinu prostředků pojmenujte `gps-sensor`, a novému IoT Hubu přidělte jedinečný název založený na `gps-sensor`například `gps-sensor-<your name>`.

    > 💁 Pokud stále máte IoT Hub z předchozího projektu, můžete ho znovu použít. Při vytváření dalších služeb nezapomeňte použít název tohoto IoT Hubu a skupiny prostředků, ve které se nachází.

1. Přidejte do IoT Hubu nové zařízení. Pojmenujte ho `gps-sensor`. Získejte připojovací řetězec zařízení.

1. Aktualizujte kód zařízení tak, aby odesílal data GPS do nového IoT Hubu. Použijte připojovací řetězec zařízení z předchozího kroku.

    > ⚠️ V případě potřeby můžete použít [pokyny k připojení zařízení k IoT z projektu 2, lekce 4](../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/README.md#connect-your-device-to-the-iot-service) .

1. Data GPS odesílejte ve formátu JSON podle následujícího vzoru:

    ```json
    {
        "gps" :
        {
            "lat" : <latitude>,
            "lon" : <longitude>
        }
    }
    ```

1. Data GPS odesílejte každou minutu, abyste nevyčerpali denní limit zpráv.

Pokud používáte Wio Terminal, nezapomeňte přidat všechny potřebné knihovny a nastavit čas pomocí serveru NTP. Váš kód také musí před odesláním polohy GPS zajistit načtení všech dat ze sériového portu; použijte přitom stávající kód z minulé lekce. K sestavení dokumentu JSON použijte následující kód:

```cpp
DynamicJsonDocument doc(1024);
doc["gps"]["lat"] = gps.location.lat();
doc["gps"]["lon"] = gps.location.lng();
```

Pokud používáte virtuální zařízení IoT, nezapomeňte pomocí virtuálního prostředí nainstalovat všechny potřebné knihovny.

V případě Raspberry Pi i virtuálního zařízení IoT použijte stávající kód z minulé lekce k získání hodnot zeměpisné šířky a délky a poté je odešlete ve správném formátu JSON pomocí následujícího kódu:

```python
message_json = { "gps" : { "lat":lat, "lon":lon } }
print("Sending telemetry", message_json)
message = Message(json.dumps(message_json))
```

> 💁 Tento kód najdete ve složce [code/wio-terminal](../../../../../3-transport/lessons/2-store-location-data/code/wio-terminal), [code/pi](../../../../../3-transport/lessons/2-store-location-data/code/pi) nebo [code/virtual-device](../../../../../3-transport/lessons/2-store-location-data/code/virtual-device) .

Spusťte kód zařízení a pomocí příkazu `az iot hub monitor-events` CLI ověřte, že do služby IoT Hub přicházejí zprávy.

## Horké, teplé a studené datové cesty

Data proudící ze zařízení IoT do cloudu se ne vždy zpracovávají v reálném čase. Některá data je třeba zpracovat v reálném čase, jiná lze zpracovat o něco později a další lze zpracovat mnohem později. Tok dat do různých služeb, které je zpracovávají v různou dobu, se označuje jako horká, teplá a studená datová cesta.

### Horká cesta

Horká cesta se týká dat, která je třeba zpracovat v reálném čase nebo téměř v reálném čase. Horká data se používají například pro upozornění, že se vozidlo blíží k depu nebo že je teplota v chladírenském nákladním voze příliš vysoká.

Při práci s daty horké cesty by váš kód reagoval na události, jakmile je cloudové služby přijmou.

### Teplá cesta

Teplá cesta se týká dat, která lze zpracovat krátce po jejich přijetí, například pro tvorbu sestav nebo krátkodobou analýzu. Data teplé cesty můžete použít pro denní přehledy ujeté vzdálenosti vozidel na základě dat shromážděných předchozí den.

Data teplé cesty se po přijetí cloudovou službou ukládají do nějakého typu úložiště, ke kterému lze rychle přistupovat.

### Studená cesta

Studená cesta se týká historických dat, která se ukládají dlouhodobě a zpracovávají podle potřeby. Studenou cestu můžete například využít k vytváření ročních přehledů ujeté vzdálenosti vozidel nebo k analýze tras a hledání nejvhodnější trasy pro snížení nákladů na palivo.

Data studené cesty se ukládají do datových skladů – databází určených k ukládání velkého množství dat, která se nikdy nezmění a lze je rychle a snadno dotazovat. V cloudové aplikaci obvykle nastavíte pravidelnou úlohu, která se spustí každý den, týden nebo měsíc a přesune data z úložiště teplé cesty do datového skladu.

✅ Zamyslete se nad daty, která jste dosud v těchto lekcích zachytili. Patří na horkou, teplou, nebo studenou datovou cestu?

## Zpracování událostí GPS pomocí bezserverového kódu

Jakmile data začnou proudit do vašeho IoT Hubu, můžete napsat bezserverový kód, který bude naslouchat událostem publikovaným do koncového bodu kompatibilního s Event Hubem. Jde o teplou cestu – tato data se uloží a použijí v následující lekci k sestavení přehledu o trase.

![Odesílání telemetrických dat GPS ze zařízení IoT do služby IoT Hub a následně do Azure Functions pomocí aktivační události Event Hub](../../../../../translated_images/cs/gps-telemetry-iot-hub-functions.24d3fa5592455e9f.webp)

### Úkol – zpracování událostí GPS pomocí bezserverového kódu

1. Pomocí rozhraní příkazového řádku Azure Functions vytvořte aplikaci Azure Functions. Použijte běhové prostředí Python a vytvořte ji ve složce s názvem `gps-trigger`. Pro projekt Functions App použijte stejný název. Nezapomeňte pro něj vytvořit virtuální prostředí.

    > ⚠️ V případě potřeby můžete použít [pokyny k vytvoření projektu Azure Functions z projektu 2, lekce 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#create-a-serverless-application) .

1. Přidejte aktivační událost IoT Hub, která používá koncový bod IoT Hubu kompatibilní s Event Hubem.

    > ⚠️ V případě potřeby můžete použít [pokyny k vytvoření aktivační události IoT Hub z projektu 2, lekce 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#create-an-iot-hub-event-trigger) .

1. Nastavte připojovací řetězec koncového bodu kompatibilního s Event Hubem v souboru `local.settings.json` a použijte klíč této položky v souboru `function.json` .

1. Jako místní emulátor úložiště použijte aplikaci Azurite

1. Spusťte aplikaci Functions a ověřte, že přijímá události ze zařízení GPS. Zkontrolujte také, že je vaše zařízení IoT spuštěné a odesílá data GPS.

    ```output
    Python EventHub trigger processed an event: {"gps": {"lat": 47.73481, "lon": -122.25701}}
    ```

## Účty Azure Storage

![Logo Azure Storage](../../../../../translated_images/cs/azure-storage-logo.605c0f602c640d48.webp)

Azure Storage je univerzální služba úložiště, která dokáže ukládat data různými způsoby. Data můžete ukládat jako objekty blob, do front, tabulek nebo jako soubory, a to vše současně.

### Úložiště objektů blob

Slovo *Blob* znamená velké binární objekty, ale stalo se označením pro jakákoli nestrukturovaná data. V úložišti objektů blob můžete ukládat jakákoli data, od dokumentů JSON obsahujících data IoT až po obrázky a videosoubory. Úložiště objektů blob používá pojem *kontejnery*, pojmenované oddíly, do kterých můžete ukládat data, podobně jako tabulky v relační databázi. Tyto kontejnery mohou obsahovat jednu nebo více složek pro ukládání objektů blob a každá složka může obsahovat další složky, podobně jako se soubory ukládají na pevný disk počítače.

V této lekci použijete úložiště objektů blob k ukládání dat IoT.

✅ Zjistěte si více: Přečtěte si o [Azure Blob Storage](https://docs.microsoft.com/azure/storage/blobs/storage-blobs-overview?WT.mc_id=academic-17441-jabenn)

### Úložiště tabulek

Úložiště tabulek umožňuje ukládat částečně strukturovaná data. Ve skutečnosti jde o databázi NoSQL, takže nevyžaduje předem definovanou sadu tabulek, ale je navrženo pro ukládání dat do jedné nebo více tabulek, přičemž jedinečné klíče určují jednotlivé řádky.

✅ Zjistěte si více: Přečtěte si o [Azure Table Storage](https://docs.microsoft.com/azure/storage/tables/table-storage-overview?WT.mc_id=academic-17441-jabenn)

### Úložiště front

Úložiště front umožňuje ukládat do fronty zprávy o velikosti až 64 kB. Zprávy můžete přidávat na konec fronty a číst je z jejího začátku. Zprávy se ve frontách ukládají neomezeně dlouho, dokud je k dispozici místo, takže je lze uchovávat dlouhodobě a přečíst, až budou potřeba. Pokud byste například chtěli jednou měsíčně zpracovat data GPS, můžete je každý den po dobu jednoho měsíce přidávat do fronty a na konci měsíce zpracovat všechny zprávy ve frontě.

✅ Zjistěte si více: Přečtěte si o [Azure Queue Storage](https://docs.microsoft.com/azure/storage/queues/storage-queues-introduction?WT.mc_id=academic-17441-jabenn)

### Úložiště souborů

Úložiště souborů slouží k ukládání souborů v cloudu. Jakékoli aplikace nebo zařízení se k němu mohou připojit pomocí standardních průmyslových protokolů. Soubory můžete do úložiště zapisovat a pak ho připojit jako jednotku v počítači PC nebo Mac.

✅ Zjistěte si více: Přečtěte si o [Azure File Storage](https://docs.microsoft.com/azure/storage/files/storage-files-introduction?WT.mc_id=academic-17441-jabenn)

## Připojení bezserverového kódu k úložišti

Aplikace funkcí se nyní musí připojit k úložišti objektů blob, aby ukládala zprávy z IoT Hubu. Lze to provést dvěma způsoby:

* Připojit se z kódu funkce k úložišti objektů blob pomocí sady Python SDK pro úložiště objektů blob a zapisovat data jako objekty blob
* Použít výstupní vazbu funkce, která propojí návratovou hodnotu funkce s úložištěm objektů blob a automaticky do něj uloží objekt blob

V této lekci použijete sadu Python SDK a ukážete si, jak pracovat s úložištěm objektů blob.

![Odesílání telemetrie GPS ze zařízení IoT do IoT Hubu, odtud do Azure Functions prostřednictvím spouštěče centra událostí a následné ukládání do úložiště objektů blob](../../../../../translated_images/cs/save-telemetry-to-storage-from-functions.ed3b1820980097f1.webp)

Data se uloží jako objekt blob ve formátu JSON s následující strukturou:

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

### Úkol – připojte bezserverový kód k úložišti

1. Vytvořte účet Azure Storage. Pojmenujte ho například `gps<your name>`.

    > ⚠️ V případě potřeby se můžete podívat na [pokyny k vytvoření účtu úložiště z projektu 2, lekce 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---create-the-cloud-resources)  .

    Pokud vám z předchozího projektu zůstal účet úložiště, můžete ho znovu použít.

    > 💁 Stejný účet úložiště můžete později v této lekci použít také k nasazení aplikace Azure Functions.

1. Spuštěním následujícího příkazu získáte připojovací řetězec účtu úložiště:

    ```sh
    az storage account show-connection-string --output table \
                                              --name <storage_name>
    ```

    Nahraďte `<storage_name>` názvem účtu úložiště, který jste vytvořili v předchozím kroku.

1. Přidejte nový záznam do souboru `local.settings.json` pro připojovací řetězec účtu úložiště a použijte hodnotu z předchozího kroku. Pojmenujte ho `STORAGE_CONNECTION_STRING`

1. Do souboru `requirements.txt` přidejte následující řádek, který nainstaluje balíčky Pip pro Azure Storage:

    ```sh
    azure-storage-blob
    ```

    Nainstalujte balíčky z tohoto souboru do virtuálního prostředí.

    > If you get an error, then upgrade your Pip version in your virtual environment to the latest version with the following command, then try again:
    >
    > ```sh
    > pip install --upgrade pip
    > ```

1. Do souboru `__init__.py` pro `iot-hub-trigger`přidejte následující příkazy importu:

    ```python
    import json
    import os
    import uuid
    from azure.storage.blob import BlobServiceClient, PublicAccess
    ```

    Modul `json` system se použije ke čtení a zápisu JSON, modul `os` system se použije ke čtení připojovacího řetězce a modul `uuid` system se použije k vygenerování jedinečného ID pro záznam GPS.

    The `azure.storage.blob` package contains the Python SDK to work with blob storage.

1. Před metodu `main` přidejte následující pomocnou funkci:

    ```python
    def get_or_create_container(name):
        connection_str = os.environ['STORAGE_CONNECTION_STRING']
        blob_service_client = BlobServiceClient.from_connection_string(connection_str)
    
        for container in blob_service_client.list_containers():
            if container.name == name:
                return blob_service_client.get_container_client(container.name)
        
        return blob_service_client.create_container(name, public_access=PublicAccess.Container)
    ```

    Python SDK pro objekty blob nemá pomocnou metodu pro vytvoření kontejneru, pokud neexistuje. Tento kód načte připojovací řetězec ze souboru `local.settings.json` nebo z nastavení aplikace po nasazení do cloudu (.)a poté vytvoří třídu `BlobServiceClient` pro práci s účtem úložiště objektů blob. Pak projde všechny kontejnery účtu úložiště objektů blob a hledá kontejner se zadaným názvem. Pokud ho najde, vrátí třídu `ContainerClient` která umožňuje pracovat s kontejnerem a vytvářet objekty blob. Pokud ho nenajde, vytvoří kontejner a vrátí klienta nového kontejneru.

    When the new container is created, public access is granted to query the blobs in the container. This will be used in the next lesson to visualize the GPS data on a map.

1. Na rozdíl od dat o vlhkosti půdy chceme tímto kódem ukládat každou událost, proto přidejte následující kód do smyčky `for event in events:` funkce `main` pod příkaz `logging` :

    ```python
    device_id = event.iothub_metadata['connection-device-id']
    blob_name = f'{device_id}/{str(uuid.uuid1())}.json'
    ```

    Tento kód získá ID zařízení z metadat události a použije ho k vytvoření názvu objektu blob. Objekty blob lze ukládat do složek a ID zařízení se použije jako název složky, takže každé zařízení bude mít všechny své události GPS v jedné složce. Název objektu blob tvoří tato složka a za ní název dokumentu, oddělené lomítky, podobně jako cesty v Linuxu a macOS (a také ve Windows, kde se však používají zpětná lomítka). Název dokumentu je jedinečné ID vygenerované pomocí modulu Pythonu `uuid` s typem souboru `json`.

    For example, for the `gps-sensor` device ID, the blob name might be `gps-sensor/a9487ac2-b9cf-11eb-b5cd-1e00621e3648.json`.

1. Níže přidejte následující kód:

    ```python
    container_client = get_or_create_container('gps-data')
    blob = container_client.get_blob_client(blob_name)
    ```

    Tento kód získá klienta kontejneru pomocí pomocné třídy `get_or_create_container` a poté pomocí názvu objektu blob získá objekt klienta objektu blob. Tito klienti objektů blob mohou odkazovat na existující objekty blob nebo, jako v tomto případě, na nový objekt blob.

1. Poté přidejte následující kód:

    ```python
    event_body = json.loads(event.get_body().decode('utf-8'))
    blob_body = {
        'device_id' : device_id,
        'timestamp' : event.iothub_metadata['enqueuedtime'],
        'gps': event_body['gps']
    }
    ```

    Tím se vytvoří tělo objektu blob, které se zapíše do úložiště objektů blob. Jde o dokument JSON obsahující ID zařízení, čas odeslání telemetrie do IoT Hubu a souřadnice GPS z telemetrie.

    > 💁 It is important to use the enqueued time of the message as opposed to the current time to get the time that the message was sent. It could be sitting on the hub for a while before being picked up if the Functions App is not running.

1. Pod tento kód přidejte následující:

    ```python
    logging.info(f'Writing blob to {blob_name} - {blob_body}')
    blob.upload_blob(json.dumps(blob_body).encode('utf-8'))
    ```

    Tento kód zaznamená, že se chystá zápis objektu blob, včetně jeho podrobností, a poté nahraje tělo objektu blob jako obsah nového objektu blob.

1. Spusťte aplikaci Functions. Ve výstupu uvidíte zápisy objektů blob pro všechny události GPS:

    ```output
    [2021-05-21T01:31:14.325Z] Python EventHub trigger processed an event: {"gps": {"lat": 47.73092, "lon": -122.26206}}
    ...
    [2021-05-21T01:31:14.351Z] Writing blob to gps-sensor/4b6089fe-ba8d-11eb-bc7b-1e00621e3648.json - {'device_id': 'gps-sensor', 'timestamp': '2021-05-21T00:57:53.878Z', 'gps': {'lat': 47.73092, 'lon': -122.26206}}
    ```

    > 💁 Ujistěte se, že současně nespouštíte monitor událostí IoT Hubu.

> 💁 Tento kód najdete ve složce [code/functions](../../../../../3-transport/lessons/2-store-location-data/code/functions) .

### Úkol – ověření nahraných objektů blob

1. Vytvořené objekty blob můžete zobrazit pomocí nástroje [Azure Storage Explorer](https://azure.microsoft.com/features/storage-explorer/?WT.mc_id=academic-17441-jabenn), bezplatného nástroje pro prohlížení a správu účtů úložiště, nebo z příkazového řádku.

    1. Chcete-li použít příkazový řádek, nejprve budete potřebovat klíč účtu. Spuštěním následujícího příkazu tento klíč získáte:

        ```sh
        az storage account keys list --output table \
                                     --account-name <storage_name>
        ```

        Nahraďte `<storage_name>` názvem účtu úložiště.

        Copy the value of `key1`.

    1. Run the following command to list the blobs in the container:

        ```sh
        az storage blob list --container-name gps-data \
                             --output table \
                             --account-name <storage_name> \
                             --account-key <key1>
        ```

        Nahraďte `<storage_name>` názvem účtu úložiště a `<key1>` hodnotou `key1` zkopírovanou v posledním kroku.

        This will list out all the blobs in the container:

        ```output
        Name                                                  Blob Type    Blob Tier    Length    Content Type              Last Modified              Snapshot
        ----------------------------------------------------  -----------  -----------  --------  ------------------------  -------------------------  ----------
        gps-sensor/1810d55e-b9cf-11eb-9f5b-1e00621e3648.json  BlockBlob    Hot          45        application/octet-stream  2021-05-21T00:54:27+00:00
        gps-sensor/18293e46-b9cf-11eb-9f5b-1e00621e3648.json  BlockBlob    Hot          45        application/octet-stream  2021-05-21T00:54:28+00:00
        gps-sensor/1844549c-b9cf-11eb-9f5b-1e00621e3648.json  BlockBlob    Hot          45        application/octet-stream  2021-05-21T00:54:28+00:00
        gps-sensor/1894d714-b9cf-11eb-9f5b-1e00621e3648.json  BlockBlob    Hot          45        application/octet-stream  2021-05-21T00:54:28+00:00
        ```

    1. Jeden z objektů blob stáhněte pomocí následujícího příkazu:

        ```sh
        az storage blob download --container-name gps-data \
                                 --account-name <storage_name> \
                                 --account-key <key1> \
                                 --name <blob_name> \
                                 --file <file_name>
        ```

        Nahraďte `<storage_name>` názvem účtu úložiště a `<key1>` hodnotou `key1` zkopírovanou v předchozím kroku.

        Replace `<blob_name>` with the full name from the `Name` column of the output of the last step, including the folder name. Replace `<file_name>` with the name of a local file to save the blob to.

    Once downloaded, you can open the JSON file in VS Code, and you will see the blob containing the GPS location details:

    ```json
    {"device_id": "gps-sensor", "timestamp": "2021-05-21T00:57:53.878Z", "gps": {"lat": 47.73092, "lon": -122.26206}}
    ```

### Úkol – nasaďte aplikaci Functions do cloudu

Aplikace Functions nyní funguje, takže ji můžete nasadit do cloudu.

1. Vytvořte novou aplikaci Azure Functions s použitím účtu úložiště, který jste vytvořili dříve. Pojmenujte ji například `gps-sensor-` a na konec přidejte jedinečný identifikátor, například několik náhodných slov nebo své jméno.

    > ⚠️ V případě potřeby se můžete podívat na [pokyny k vytvoření aplikace Functions z projektu 2, lekce 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---create-the-cloud-resources) .

1. Nahrajte hodnoty `IOT_HUB_CONNECTION_STRING` a `STORAGE_CONNECTION_STRING` do nastavení aplikace

    > ⚠️ V případě potřeby se můžete podívat na [pokyny k nahrání nastavení aplikace z projektu 2, lekce 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---upload-your-application-settings) .

1. Nasaďte místní aplikaci Functions do cloudu.

    > ⚠️ V případě potřeby se můžete podívat na [pokyny k nasazení aplikace Functions z projektu 2, lekce 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---deploy-your-functions-app-to-the-cloud) .

---

## 🚀 Výzva

Data GPS nejsou dokonale přesná a zjištěné polohy se mohou lišit o několik metrů, případně i více, zejména v tunelech a oblastech s vysokými budovami.

Zamyslete se nad tím, jak by se s tím mohla satelitní navigace vypořádat. Jaká data má vaše navigační zařízení k dispozici, aby mohlo lépe odhadnout vaši polohu?

## Kvíz po přednášce

[Kvíz po přednášce](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/24)

## Opakování a samostudium

* Přečtěte si o strukturovaných datech na stránce [Datový model na Wikipedii](https://wikipedia.org/wiki/Data_model)
* Přečtěte si o částečně strukturovaných datech na stránce [Částečně strukturovaná data na Wikipedii](https://wikipedia.org/wiki/Semi-structured_data)
* Přečtěte si o nestrukturovaných datech na stránce [Nestrukturovaná data na Wikipedii](https://wikipedia.org/wiki/Unstructured_data)
* Další informace o Azure Storage a různých typech úložišť najdete v [dokumentaci Azure Storage](https://docs.microsoft.com/azure/storage/?WT.mc_id=academic-17441-jabenn)

## Zadání

[Prozkoumejte vazby funkcí](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Prohlášení o omezení odpovědnosti**:
Tento dokument byl přeložen pomocí AI překladatelské služby [Co-op Translator](https://github.com/Azure/co-op-translator). Přestože usilujeme o co největší přesnost, mějte prosím na paměti, že automatizované překlady mohou obsahovat chyby nebo nepřesnosti. Originální dokument v jeho mateřském jazyce by měl být považován za autoritativní zdroj. Pro kritické informace se doporučuje profesionální lidský překlad. Nejsme odpovědní za jakékoli nedorozumění nebo nesprávné interpretace vzniklé použitím tohoto překladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->