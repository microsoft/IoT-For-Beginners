# Ukladanie údajov o polohe

![Prehľad lekcie vo forme sketchnote](../../../../../translated_images/sk/lesson-12.ca7f53039712a3ec.webp)

> Sketchnote vytvorila [Nitya Narasimhan](https://github.com/nitya). Kliknutím na obrázok zobrazíte väčšiu verziu.

## Kvíz pred lekciou

[Kvíz pred lekciou](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/23)

## Úvod

V predchádzajúcej lekcii ste sa naučili používať snímač GPS na zachytávanie údajov o polohe. Ak chcete tieto údaje použiť na znázornenie polohy nákladného vozidla naloženého potravinami a jeho trasy, treba ich odoslať do cloudovej služby IoT a potom niekam uložiť.

V tejto lekcii sa dozviete o rôznych spôsoboch ukladania údajov IoT a naučíte sa ukladať údaje zo svojej služby IoT pomocou bezserverového kódu.

V tejto lekcii sa budeme venovať týmto témam:

* [Štruktúrované a neštruktúrované údaje](#structured-and-unstructured-data)
* [Odosielanie údajov GPS do centra IoT Hub](#send-gps-data-to-an-iot-hub)
* [Horúca, teplá a studená cesta](#hot-warm-and-cold-paths)
* [Spracovanie udalostí GPS pomocou bezserverového kódu](#handle-gps-events-using-serverless-code)
* [Účty Azure Storage](#azure-storage-accounts)
* [Pripojenie bezserverového kódu k úložisku](#connect-your-serverless-code-to-storage)

## Štruktúrované a neštruktúrované údaje

Počítačové systémy pracujú s údajmi, ktoré môžu mať najrôznejšie tvary a veľkosti. Môže ísť o jednotlivé čísla, veľké množstvá textu, videá a obrázky či údaje IoT. Údaje možno zvyčajne rozdeliť do dvoch kategórií – *štruktúrované* údaje a *neštruktúrované* údaje.

* **Štruktúrované údaje** sú údaje s dobre definovanou, pevnou štruktúrou, ktorá sa nemení a zvyčajne zodpovedá tabuľkám údajov so vzájomnými vzťahmi. Príkladom sú osobné údaje človeka vrátane mena, dátumu narodenia a adresy.

* **Neštruktúrované údaje** sú údaje bez dobre definovanej, pevnej štruktúry vrátane údajov, ktorých štruktúra sa môže často meniť. Príkladom sú dokumenty, napríklad textové dokumenty alebo tabuľkové hárky.

✅ Urobte si prieskum: Napadajú vám ďalšie príklady štruktúrovaných a neštruktúrovaných údajov?

> 💁 Existujú aj čiastočne štruktúrované údaje, ktoré majú štruktúru, ale nezapadajú do pevných tabuliek údajov

Údaje IoT sa zvyčajne považujú za neštruktúrované údaje.

Predstavte si, že pridávate zariadenia IoT do vozového parku veľkej komerčnej farmy. Možno budete chcieť používať rôzne zariadenia pre rôzne typy vozidiel. Napríklad:

* V poľnohospodárskych vozidlách, ako sú traktory, potrebujete údaje GPS, aby ste sa uistili, že pracujú na správnych poliach
* V dodávkových vozidlách, ktoré prevážajú potraviny do skladov, potrebujete okrem údajov GPS aj údaje o rýchlosti a zrýchlení, aby ste sa uistili, že vodič jazdí bezpečne, a údaje o totožnosti vodiča a začiatku/a konca jazdy, aby ste zaistili dodržiavanie miestnych zákonov o pracovnom čase
* V chladiarenských vozidlách potrebujete aj údaje o teplote, aby ste sa uistili, že sa potraviny počas prepravy príliš neohrejú ani nevychladnú a nepokazia sa

Tieto údaje sa môžu neustále meniť. Ak sa napríklad zariadenie IoT nachádza v kabíne nákladného vozidla, odosielané údaje sa môžu meniť podľa toho, aký príves je pripojený. Údaje o teplote sa môžu odosielať napríklad iba vtedy, keď sa používa chladiarenský príves.

✅ Aké ďalšie údaje IoT by sa dali zachytávať? Zamyslite sa nad druhmi nákladu, ktoré môžu nákladné vozidlá prevážať, ako aj nad údajmi o údržbe.

Tieto údaje sa v jednotlivých vozidlách líšia, ale všetky sa odosielajú do tej istej služby IoT na spracovanie. Služba IoT musí vedieť tieto neštruktúrované údaje spracovať a uložiť tak, aby sa dali vyhľadávať alebo analyzovať a zároveň aby bolo možné pracovať s ich rôznymi štruktúrami.

### Úložisko SQL a NoSQL

Databázy sú služby, ktoré umožňujú ukladať a vyhľadávať údaje. Databázy sa delia na dva typy – SQL a NoSQL

#### Databázy SQL

Prvé databázy boli systémy na správu relačných databáz (RDBMS), čiže relačné databázy. Nazývajú sa aj databázy SQL podľa jazyka Structured Query Language (SQL) ktorý sa používa na ich ovládanie pri pridávaní, odstraňovaní, aktualizácii alebo vyhľadávaní údajov. Tieto databázy pozostávajú zo schémy – dobre definovanej množiny tabuliek údajov, podobne ako v tabuľkovom hárku. Každá tabuľka má viacero pomenovaných stĺpcov. Pri vkladaní údajov pridáte do tabuľky riadok a do každého stĺpca vložíte hodnotu. Vďaka tomu majú údaje veľmi pevnú štruktúru – stĺpce síce môžete nechať prázdne, no ak chcete pridať nový stĺpec, musíte to urobiť v databáze a doplniť hodnoty do existujúcich riadkov. Tieto databázy sú relačné, čo znamená, že jedna tabuľka môže byť prepojená s inou.

![Relačná databáza, v ktorej ID tabuľky používateľov súvisí so stĺpcom ID používateľa v tabuľke nákupov a ID tabuľky produktov súvisí s ID produktu v tabuľke nákupov](../../../../../translated_images/sk/sql-database.be160f12bfccefd3.webp)

Ak by ste napríklad uložili osobné údaje používateľov do tabuľky, každý používateľ by mal nejaké interné jedinečné ID použité v riadku tabuľky s menom a adresou používateľa. Ak by ste potom chceli uložiť ďalšie údaje o používateľovi, napríklad jeho nákupy, do inej tabuľky, v novej tabuľke by ste mali jeden stĺpec s ID používateľa. Pri vyhľadaní používateľa môžete pomocou jeho ID získať osobné údaje z jednej tabuľky a jeho nákupy z inej tabuľky.

Databázy SQL sú ideálne na ukladanie štruktúrovaných údajov a v prípadoch, keď chcete zaistiť, aby údaje zodpovedali vašej schéme.

✅ Ak ste ešte SQL nepoužívali, nájdite si chvíľu a prečítajte si o ňom na stránke [SQL na Wikipédii](https://wikipedia.org/wiki/SQL).

Medzi známe databázy SQL patria Microsoft SQL Server, MySQL a PostgreSQL.

✅ Urobte si prieskum: Prečítajte si o niektorých z týchto databáz SQL a ich možnostiach.

#### Databázy NoSQL

Databázy NoSQL sa tak nazývajú preto, že nemajú rovnako pevnú štruktúru ako databázy SQL. Nazývajú sa aj dokumentové databázy, pretože dokážu ukladať neštruktúrované údaje, napríklad dokumenty.

> 💁 Napriek svojmu názvu niektoré databázy NoSQL umožňujú na vyhľadávanie údajov používať SQL.

![Dokumenty v priečinkoch databázy NoSQL](../../../../../translated_images/sk/noqsl-database.62d24ccf5b73f60d.webp)

Databázy NoSQL nemajú vopred definovanú schému, ktorá by obmedzovala spôsob ukladania údajov. Namiesto toho môžete vkladať ľubovoľné neštruktúrované údaje, zvyčajne vo forme dokumentov JSON. Tieto dokumenty možno usporiadať do priečinkov podobne ako súbory v počítači. Každý dokument môže obsahovať iné polia než ostatné dokumenty. Ak by ste napríklad ukladali údaje IoT z poľnohospodárskych vozidiel, niektoré dokumenty by mohli obsahovať polia pre údaje z akcelerometra a údaje o rýchlosti, zatiaľ čo iné by mohli obsahovať polia pre teplotu v prívese. Ak by ste pridali nový typ nákladného vozidla, napríklad vozidlo so zabudovanou váhou na sledovanie hmotnosti prevážaných plodín, vaše zariadenie IoT by mohlo pridať toto nové pole a uložiť ho bez akýchkoľvek zmien v databáze.

Medzi známe databázy NoSQL patria Azure CosmosDB, MongoDB a CouchDB.

✅ Urobte si prieskum: Prečítajte si o niektorých z týchto databáz NoSQL a ich možnostiach.

V tejto lekcii budete na ukladanie údajov IoT používať úložisko NoSQL.

## Odosielanie údajov GPS do centra IoT Hub

V predchádzajúcej lekcii ste zachytili údaje GPS zo snímača GPS pripojeného k zariadeniu IoT. Ak chcete tieto údaje IoT uložiť v cloude, musíte ich odoslať do služby IoT. Opäť použijete Azure IoT Hub, tú istú cloudovú službu IoT, ktorú ste používali v predchádzajúcom projekte.

![Odosielanie telemetrie GPS zo zariadenia IoT do centra IoT Hub](../../../../../translated_images/sk/gps-telemetry-iot-hub.8115335d51cd2c12.webp)

### Úloha – odosielanie údajov GPS do centra IoT Hub

1. Vytvorte nové centrum IoT Hub s využitím bezplatnej úrovne.

    > ⚠️ V prípade potreby si môžete pozrieť [pokyny na vytvorenie centra IoT Hub v projekte 2, lekcii 4](../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/README.md#create-an-iot-service-in-the-cloud) .

    Nezabudnite vytvoriť novú skupinu prostriedkov. Pomenujte novú skupinu prostriedkov `gps-sensor`, pričom novému centru IoT Hub dajte jedinečný názov založený na `gps-sensor`, napríklad `gps-sensor-<your name>`.

    > 💁 Ak vám ešte zostalo centrum IoT Hub z predchádzajúceho projektu, môžete ho znova použiť. Pri vytváraní ďalších služieb nezabudnite použiť názov tohto centra IoT Hub a skupiny prostriedkov, v ktorej sa nachádza.

1. Pridajte do centra IoT Hub nové zariadenie. Pomenujte ho `gps-sensor`. Získajte jeho pripojovací reťazec.

1. Aktualizujte kód zariadenia tak, aby odosielal údaje GPS do nového centra IoT Hub pomocou pripojovacieho reťazca zariadenia z predchádzajúceho kroku.

    > ⚠️ V prípade potreby si môžete pozrieť [pokyny na pripojenie zariadenia k centru IoT z projektu 2, lekcie 4](../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/README.md#connect-your-device-to-the-iot-service) .

1. Údaje GPS odosielajte vo formáte JSON podľa tejto štruktúry:

    ```json
    {
        "gps" :
        {
            "lat" : <latitude>,
            "lon" : <longitude>
        }
    }
    ```

1. Údaje GPS odosielajte každú minútu, aby ste nevyčerpali denný limit správ.

Ak používate Wio Terminal, nezabudnite pridať všetky potrebné knižnice a nastaviť čas pomocou servera NTP. Kód musí tiež pred odoslaním polohy GPS zabezpečiť načítanie všetkých údajov zo sériového portu. Použite existujúci kód z predchádzajúcej lekcie. Na vytvorenie dokumentu JSON použite nasledujúci kód:

```cpp
DynamicJsonDocument doc(1024);
doc["gps"]["lat"] = gps.location.lat();
doc["gps"]["lon"] = gps.location.lng();
```

Ak používate virtuálne zariadenie IoT, nezabudnite nainštalovať všetky potrebné knižnice pomocou virtuálneho prostredia.

V prípade Raspberry Pi aj virtuálneho zariadenia IoT použite existujúci kód z predchádzajúcej lekcie na získanie hodnôt zemepisnej šírky a dĺžky a potom ich odošlite v správnom formáte JSON pomocou nasledujúceho kódu:

```python
message_json = { "gps" : { "lat":lat, "lon":lon } }
print("Sending telemetry", message_json)
message = Message(json.dumps(message_json))
```

> 💁 Tento kód nájdete v priečinku [kód/wio-terminal](../../../../../3-transport/lessons/2-store-location-data/code/wio-terminal), [kód/pi](../../../../../3-transport/lessons/2-store-location-data/code/pi) alebo [kód/virtual-device](../../../../../3-transport/lessons/2-store-location-data/code/virtual-device) .

Spustite kód zariadenia a pomocou príkazu `az iot hub monitor-events` CLI

## Horúca, teplá a studená cesta

Údaje prúdiace zo zariadenia IoT do cloudu sa nespracúvajú vždy v reálnom čase. Niektoré údaje treba spracovať v reálnom čase, iné možno spracovať o chvíľu neskôr a ďalšie až oveľa neskôr. Tok údajov do rôznych služieb, ktoré ich spracúvajú v rôznom čase, sa označuje ako horúca, teplá a studená cesta.

### Horúca cesta

Horúca cesta označuje údaje, ktoré treba spracovať v reálnom čase alebo takmer v reálnom čase. Horúcu cestu by ste použili pri údajoch určených na upozornenia, napríklad na upozornenie, že sa vozidlo blíži k depu alebo že je teplota v chladiarenskom vozidle príliš vysoká.

Pri používaní údajov z horúcej cesty by váš kód reagoval na udalosti hneď po ich prijatí cloudovými službami.

### Teplá cesta

Teplá cesta označuje údaje, ktoré možno spracovať krátko po ich prijatí, napríklad na účely vykazovania alebo krátkodobej analýzy. Údaje z teplej cesty by ste použili na denné správy o najazdených kilometroch vozidiel, vytvorené na základe údajov zhromaždených v predchádzajúci deň.

Po prijatí cloudovou službou sa údaje z teplej cesty uložia do úložiska, ku ktorému sa dá rýchlo pristupovať.

### Studená cesta

Studená cesta sa týka historických údajov, ktoré sa ukladajú na dlhodobé uchovanie a spracujú sa podľa potreby. Studenú cestu by ste mohli použiť napríklad na získanie ročných správ o najazdených kilometroch vozidiel alebo na analýzu trás s cieľom nájsť najvhodnejšiu trasu a znížiť náklady na palivo.

Údaje zo studenej cesty sa ukladajú v dátových skladoch – databázach určených na ukladanie veľkého množstva údajov, ktoré sa nikdy nezmenia a dajú sa rýchlo a jednoducho vyhľadávať. V cloudovej aplikácii zvyčajne nastavíte pravidelnú úlohu, ktorá sa spustí v určenom čase každý deň, týždeň alebo mesiac a presunie údaje z úložiska teplej cesty do dátového skladu.

✅ Zamyslite sa nad údajmi, ktoré ste doteraz v týchto lekciách zachytili. Patria k horúcej, teplej alebo studenej ceste?

## Spracovanie udalostí GPS pomocou bezserverového kódu

Keď údaje prúdia do centra IoT Hub, môžete napísať bezserverový kód, ktorý bude počúvať udalosti publikované na koncovom bode kompatibilnom s Event Hubs. Toto je teplá cesta – tieto údaje sa uložia a v nasledujúcej lekcii sa použijú na vytvorenie správy o trase.

![Odosielanie telemetrie GPS zo zariadenia IoT do centra IoT Hub a následne do Azure Functions prostredníctvom spúšťača centra udalostí](../../../../../translated_images/sk/gps-telemetry-iot-hub-functions.24d3fa5592455e9f.webp)

### Úloha – spracovanie udalostí GPS pomocou bezserverového kódu

1. Pomocou Azure Functions CLI vytvorte aplikáciu Azure Functions. Použite prostredie Python a vytvorte ju v priečinku s názvom `gps-trigger`, pričom rovnaký názov použite aj ako názov projektu Functions App. Nezabudnite vytvoriť virtuálne prostredie, ktoré sa na to bude používať.

    > ⚠️ V prípade potreby si môžete pozrieť [pokyny na vytvorenie projektu Azure Functions v projekte 2, lekcii 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#create-a-serverless-application) .

1. Pridajte spúšťač udalostí centra IoT Hub, ktorý používa koncový bod centra IoT Hub kompatibilný s Event Hubs.

    > ⚠️ V prípade potreby si môžete pozrieť [pokyny na vytvorenie spúšťača udalostí centra IoT Hub v projekte 2, lekcii 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#create-an-iot-hub-event-trigger) .

1. Nastavte pripojovací reťazec koncového bodu centra udalostí kompatibilného s Event Hubs v súbore `local.settings.json` a použite kľúč pre túto položku v súbore `function.json` .

1. Ako lokálny emulátor úložiska použite aplikáciu Azurite

1. Spustite aplikáciu Functions a overte, že prijíma udalosti zo zariadenia GPS. Uistite sa, že je zariadenie IoT tiež spustené a odosiela údaje GPS.

    ```output
    Python EventHub trigger processed an event: {"gps": {"lat": 47.73481, "lon": -122.25701}}
    ```

## Účty služby Azure Storage

![Logo Azure Storage](../../../../../translated_images/sk/azure-storage-logo.605c0f602c640d48.webp)

Azure Storage je univerzálna služba úložiska, ktorá dokáže ukladať údaje rôznymi spôsobmi. Údaje môžete ukladať ako objekty blob, do frontov, tabuliek alebo ako súbory, a to všetko súčasne.

### Ukladací priestor objektov blob

Slovo *Blob* znamená veľké binárne objekty, no postupne sa ním začalo označovať akékoľvek neštruktúrované údaje. V ukladacom priestore objektov blob môžete ukladať ľubovoľné údaje, od dokumentov JSON obsahujúcich údaje IoT až po obrázky a videosúbory. Ukladací priestor objektov blob využíva pojem *kontajnery*, nazývané segmenty, do ktorých môžete ukladať údaje, podobne ako do tabuliek v relačnej databáze. Tieto kontajnery môžu obsahovať jeden alebo viac priečinkov na ukladanie objektov blob a každý priečinok môže obsahovať ďalšie priečinky, podobne ako sa súbory ukladajú na pevný disk počítača.

V tejto lekcii budete na ukladanie údajov IoT používať ukladací priestor objektov blob.

✅ Zistite viac: Prečítajte si o [Azure Blob Storage](https://docs.microsoft.com/azure/storage/blobs/storage-blobs-overview?WT.mc_id=academic-17441-jabenn)

### Ukladací priestor tabuliek

Ukladací priestor tabuliek umožňuje ukladať čiastočne štruktúrované údaje. V skutočnosti ide o databázu NoSQL, takže vopred nevyžaduje definovanú množinu tabuliek, ale je navrhnutý na ukladanie údajov do jednej alebo viacerých tabuliek s jedinečnými kľúčmi, ktoré určujú jednotlivé riadky.

✅ Zistite viac: Prečítajte si o [Azure Table Storage](https://docs.microsoft.com/azure/storage/tables/table-storage-overview?WT.mc_id=academic-17441-jabenn)

### Ukladací priestor frontov

Ukladací priestor frontov umožňuje ukladať do frontu správy s veľkosťou až 64 KB. Správy môžete pridávať na koniec frontu a čítať ich z jeho začiatku. Fronty uchovávajú správy neobmedzene dlho, pokiaľ je k dispozícii dostatok úložného priestoru, takže správy možno ukladať dlhodobo a čítať ich až v prípade potreby. Ak by ste napríklad chceli spustiť mesačnú úlohu na spracovanie údajov GPS, mohli by ste ich každý deň počas mesiaca pridať do frontu a na konci mesiaca spracovať všetky správy z frontu.

✅ Zistite viac: Prečítajte si o [Azure Queue Storage](https://docs.microsoft.com/azure/storage/queues/storage-queues-introduction?WT.mc_id=academic-17441-jabenn)

### Ukladací priestor súborov

Ukladací priestor súborov slúži na ukladanie súborov v cloude a všetky aplikácie či zariadenia sa k nemu môžu pripájať pomocou štandardných protokolov v odvetví. Súbory môžete zapisovať do ukladacieho priestoru súborov a potom ho pripojiť ako jednotku v počítači PC alebo Mac.

✅ Zistite viac: Prečítajte si o [Azure File Storage](https://docs.microsoft.com/azure/storage/files/storage-files-introduction?WT.mc_id=academic-17441-jabenn)

## Pripojenie bezserverového kódu k úložisku

Aplikácia funkcií sa teraz musí pripojiť k ukladaciemu priestoru objektov blob, aby ukladala správy z IoT Hubu. Existujú 2 spôsoby:

* V kóde funkcie sa pripojte k ukladaciemu priestoru objektov blob pomocou súpravy Python SDK pre ukladací priestor objektov blob a zapíšte údaje ako objekty blob
* Pomocou výstupnej väzby funkcie naviažte návratovú hodnotu funkcie na ukladací priestor objektov blob a nechajte objekt blob uložiť automaticky

V tejto lekcii použijete súpravu Python SDK a zistíte, ako pracovať s ukladacím priestorom objektov blob.

![Odosielanie telemetrie GPS zo zariadenia IoT do služby IoT Hub, potom do služby Azure Functions prostredníctvom spúšťača centra udalostí a následné uloženie do ukladacieho priestoru objektov blob](../../../../../translated_images/sk/save-telemetry-to-storage-from-functions.ed3b1820980097f1.webp)

Údaje sa uložia ako objekt blob JSON v nasledujúcom formáte:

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

### Úloha – pripojenie bezserverového kódu k úložisku

1. Vytvorte účet Azure Storage. Pomenujte ho napríklad `gps<your name>`.

    > ⚠️ V prípade potreby si môžete pozrieť [pokyny na vytvorenie účtu úložiska z projektu 2, lekcie 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---create-the-cloud-resources)  ak to bude potrebné.

    Ak vám ešte zostal účet úložiska z predchádzajúceho projektu, môžete ho použiť znova.

    > 💁 Ten istý účet úložiska budete môcť použiť aj na nasadenie aplikácie Azure Functions neskôr v tejto lekcii.

1. Spustením nasledujúceho príkazu získate pripájací reťazec účtu úložiska:

    ```sh
    az storage account show-connection-string --output table \
                                              --name <storage_name>
    ```

    Nahraďte `<storage_name>` názvom účtu úložiska, ktorý ste vytvorili v predchádzajúcom kroku.

1. Pridajte nový záznam do súboru `local.settings.json` pre pripájací reťazec účtu úložiska pomocou hodnoty z predchádzajúceho kroku. Pomenujte ho `STORAGE_CONNECTION_STRING`

1. Do súboru `requirements.txt` pridajte nasledujúci obsah, aby sa nainštalovali balíky Pip pre Azure Storage:

    ```sh
    azure-storage-blob
    ```

    Nainštalujte balíky z tohto súboru do svojho virtuálneho prostredia.

    > If you get an error, then upgrade your Pip version in your virtual environment to the latest version with the following command, then try again:
    >
    > ```sh
    > pip install --upgrade pip
    > ```

1. V súbore `__init__.py` pre `iot-hub-trigger`pridajte nasledujúce príkazy import:

    ```python
    import json
    import os
    import uuid
    from azure.storage.blob import BlobServiceClient, PublicAccess
    ```

    Modul `json` je systémový modul, ktorý sa použije na čítanie a zapisovanie JSON. Modul `os` sa použije na čítanie pripájacieho reťazca. Modul `uuid` sa použije na vygenerovanie jedinečného ID pre záznam GPS.

    The `azure.storage.blob` package contains the Python SDK to work with blob storage.

1. Pred metódou `main` pridajte nasledujúcu pomocnú funkciu:

    ```python
    def get_or_create_container(name):
        connection_str = os.environ['STORAGE_CONNECTION_STRING']
        blob_service_client = BlobServiceClient.from_connection_string(connection_str)
    
        for container in blob_service_client.list_containers():
            if container.name == name:
                return blob_service_client.get_container_client(container.name)
        
        return blob_service_client.create_container(name, public_access=PublicAccess.Container)
    ```

    Súprava Python Blob SDK neobsahuje pomocnú metódu na vytvorenie kontajnera, ak neexistuje. Tento kód načíta pripájací reťazec zo súboru `local.settings.json` alebo z nastavení aplikácie (po nasadení do cloudu)a potom z neho vytvorí inštanciu triedy `BlobServiceClient` na prácu s účtom ukladacieho priestoru objektov blob. Následne prejde všetky kontajnery účtu ukladacieho priestoru objektov blob a vyhľadá ten, ktorého názov bol zadaný. Ak ho nájde, vráti triedu `ContainerClient` na prácu s kontajnerom a vytváranie objektov blob. Ak ho nenájde, vytvorí kontajner a vráti klienta nového kontajnera.

    When the new container is created, public access is granted to query the blobs in the container. This will be used in the next lesson to visualize the GPS data on a map.

1. Na rozdiel od prípadu s vlhkosťou pôdy chceme týmto kódom ukladať každú udalosť, preto pridajte nasledujúci kód do `for event in events:` cyklu funkcie `main` pod príkazom `logging` :

    ```python
    device_id = event.iothub_metadata['connection-device-id']
    blob_name = f'{device_id}/{str(uuid.uuid1())}.json'
    ```

    Tento kód získa ID zariadenia z metadát udalosti a potom ho použije na vytvorenie názvu objektu blob. Objekty blob možno ukladať do priečinkov a ID zariadenia sa použije ako názov priečinka, takže každé zariadenie bude mať všetky svoje udalosti GPS v jednom priečinku. Názov objektu blob tvorí tento priečinok, za ktorým nasleduje názov dokumentu oddelený lomkami, podobne ako v cestách v systémoch Linux a macOS (a tiež podobne ako v systéme Windows, ktorý však používa opačné lomky). Názov dokumentu je jedinečné ID vygenerované pomocou modulu Pythonu `uuid` a prípona súboru je `json`.

    For example, for the `gps-sensor` device ID, the blob name might be `gps-sensor/a9487ac2-b9cf-11eb-b5cd-1e00621e3648.json`.

1. Pod tento kód pridajte nasledujúci kód:

    ```python
    container_client = get_or_create_container('gps-data')
    blob = container_client.get_blob_client(blob_name)
    ```

    Tento kód získa klienta kontajnera pomocou pomocnej triedy `get_or_create_container` a potom získa objekt klienta objektu blob pomocou názvu objektu blob. Títo klienti objektov blob môžu odkazovať na existujúce objekty blob alebo, ako v tomto prípade, na nový objekt blob.

1. Potom pridajte nasledujúci kód:

    ```python
    event_body = json.loads(event.get_body().decode('utf-8'))
    blob_body = {
        'device_id' : device_id,
        'timestamp' : event.iothub_metadata['enqueuedtime'],
        'gps': event_body['gps']
    }
    ```

    Týmto sa vytvorí telo objektu blob, ktoré sa zapíše do ukladacieho priestoru objektov blob. Ide o dokument JSON obsahujúci ID zariadenia, čas odoslania telemetrie do služby IoT Hub a súradnice GPS z telemetrie.

    > 💁 It is important to use the enqueued time of the message as opposed to the current time to get the time that the message was sent. It could be sitting on the hub for a while before being picked up if the Functions App is not running.

1. Pod tento kód pridajte nasledujúci kód:

    ```python
    logging.info(f'Writing blob to {blob_name} - {blob_body}')
    blob.upload_blob(json.dumps(blob_body).encode('utf-8'))
    ```

    Tento kód zaznamená, že sa chystá zápis objektu blob, spolu s jeho podrobnosťami, a potom nahrá telo objektu blob ako obsah nového objektu blob.

1. Spustite aplikáciu Functions. Vo výstupe uvidíte zapisovanie objektov blob pre všetky udalosti GPS:

    ```output
    [2021-05-21T01:31:14.325Z] Python EventHub trigger processed an event: {"gps": {"lat": 47.73092, "lon": -122.26206}}
    ...
    [2021-05-21T01:31:14.351Z] Writing blob to gps-sensor/4b6089fe-ba8d-11eb-bc7b-1e00621e3648.json - {'device_id': 'gps-sensor', 'timestamp': '2021-05-21T00:57:53.878Z', 'gps': {'lat': 47.73092, 'lon': -122.26206}}
    ```

    > 💁 Uistite sa, že súčasne nespúšťate monitor udalostí IoT Hubu.

> 💁 Tento kód nájdete v priečinku [kódu/functions](../../../../../3-transport/lessons/2-store-location-data/code/functions) .

### Úloha – overenie nahratých objektov blob

1. Ak chcete zobraziť vytvorené objekty blob, môžete použiť buď [Azure Storage Explorer](https://azure.microsoft.com/features/storage-explorer/?WT.mc_id=academic-17441-jabenn), bezplatný nástroj, ktorý umožňuje zobrazovať a spravovať účty úložiska, alebo rozhranie CLI.

    1. Ak chcete použiť rozhranie CLI, najprv budete potrebovať kľúč účtu. Spustením nasledujúceho príkazu ho získate:

        ```sh
        az storage account keys list --output table \
                                     --account-name <storage_name>
        ```

        Nahraďte `<storage_name>` názvom účtu úložiska.

        Copy the value of `key1`.

    1. Run the following command to list the blobs in the container:

        ```sh
        az storage blob list --container-name gps-data \
                             --output table \
                             --account-name <storage_name> \
                             --account-key <key1>
        ```

        Nahraďte `<storage_name>` názvom účtu úložiska a `<key1>` hodnotou `key1` , ktorú ste skopírovali v predchádzajúcom kroku.

        This will list out all the blobs in the container:

        ```output
        Name                                                  Blob Type    Blob Tier    Length    Content Type              Last Modified              Snapshot
        ----------------------------------------------------  -----------  -----------  --------  ------------------------  -------------------------  ----------
        gps-sensor/1810d55e-b9cf-11eb-9f5b-1e00621e3648.json  BlockBlob    Hot          45        application/octet-stream  2021-05-21T00:54:27+00:00
        gps-sensor/18293e46-b9cf-11eb-9f5b-1e00621e3648.json  BlockBlob    Hot          45        application/octet-stream  2021-05-21T00:54:28+00:00
        gps-sensor/1844549c-b9cf-11eb-9f5b-1e00621e3648.json  BlockBlob    Hot          45        application/octet-stream  2021-05-21T00:54:28+00:00
        gps-sensor/1894d714-b9cf-11eb-9f5b-1e00621e3648.json  BlockBlob    Hot          45        application/octet-stream  2021-05-21T00:54:28+00:00
        ```

    1. Stiahnite jeden z objektov blob pomocou nasledujúceho príkazu:

        ```sh
        az storage blob download --container-name gps-data \
                                 --account-name <storage_name> \
                                 --account-key <key1> \
                                 --name <blob_name> \
                                 --file <file_name>
        ```

        Nahraďte `<storage_name>` názvom účtu úložiska a `<key1>` hodnotou `key1` , ktorú ste skopírovali v skoršom kroku.

        Replace `<blob_name>` with the full name from the `Name` column of the output of the last step, including the folder name. Replace `<file_name>` with the name of a local file to save the blob to.

    Once downloaded, you can open the JSON file in VS Code, and you will see the blob containing the GPS location details:

    ```json
    {"device_id": "gps-sensor", "timestamp": "2021-05-21T00:57:53.878Z", "gps": {"lat": 47.73092, "lon": -122.26206}}
    ```

### Úloha – nasadenie aplikácie Functions do cloudu

Teraz, keď vaša aplikácia Functions funguje, môžete ju nasadiť do cloudu.

1. Vytvorte novú aplikáciu Azure Functions pomocou účtu úložiska, ktorý ste vytvorili predtým. Pomenujte ju napríklad `gps-sensor-` a na koniec pridajte jedinečný identifikátor, napríklad náhodné slovo alebo svoje meno.

    > ⚠️ V prípade potreby si môžete pozrieť [pokyny na vytvorenie aplikácie Functions z projektu 2, lekcie 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---create-the-cloud-resources) ak to bude potrebné.

1. Nahrajte hodnoty `IOT_HUB_CONNECTION_STRING` a `STORAGE_CONNECTION_STRING` do nastavení aplikácie

    > ⚠️ V prípade potreby si môžete pozrieť [pokyny na nahrávanie nastavení aplikácie z projektu 2, lekcie 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---upload-your-application-settings) ak to bude potrebné.

1. Nasaďte lokálnu aplikáciu Functions do cloudu.

    > ⚠️ V prípade potreby si môžete pozrieť [pokyny na nasadenie aplikácie Functions z projektu 2, lekcie 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---deploy-your-functions-app-to-the-cloud) ak to bude potrebné.

---

## 🚀 Výzva

Údaje GPS nie sú úplne presné a zistené polohy sa môžu líšiť o niekoľko metrov, prípadne aj viac, najmä v tuneloch a oblastiach s vysokými budovami.

Zamyslite sa nad tým, ako by satelitná navigácia mohla tento problém prekonať. Aké údaje má vaša navigácia, ktoré jej umožňujú lepšie odhadnúť vašu polohu?

## Kvíz po prednáške

[Kvíz po prednáške](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/24)

## Opakovanie a samoštúdium

* Prečítajte si o štruktúrovaných údajoch na stránke [Model údajov na Wikipédii](https://wikipedia.org/wiki/Data_model)
* Prečítajte si o čiastočne štruktúrovaných údajoch na stránke [Čiastočne štruktúrované údaje na Wikipédii](https://wikipedia.org/wiki/Semi-structured_data)
* Prečítajte si o neštruktúrovaných údajoch na stránke [Neštruktúrované údaje na Wikipédii](https://wikipedia.org/wiki/Unstructured_data)
* Ďalšie informácie o Azure Storage a rôznych typoch úložiska nájdete v [dokumentácii k Azure Storage](https://docs.microsoft.com/azure/storage/?WT.mc_id=academic-17441-jabenn)

## Zadanie

[Preskúmajte väzby funkcií](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vyhlásenie o zodpovednosti**:
Tento dokument bol preložený pomocou AI prekladateľskej služby [Co-op Translator](https://github.com/Azure/co-op-translator). Hoci sa snažíme o presnosť, vezmite prosím na vedomie, že automatické preklady môžu obsahovať chyby alebo nepresnosti. Pôvodný dokument v jeho natívnom jazyku by mal byť považovaný za autoritatívny zdroj. Pre kritické informácie sa odporúča profesionálny ľudský preklad. Nie sme zodpovední za žiadne nedorozumenia alebo nesprávne interpretácie vyplývajúce z použitia tohto prekladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->