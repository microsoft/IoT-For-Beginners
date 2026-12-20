# Pohrana podataka o lokaciji

![Pregled lekcije u obliku sketchnotea](../../../../../translated_images/hr/lesson-12.ca7f53039712a3ec.webp)

> Sketchnote izradila [Nitya Narasimhan](https://github.com/nitya). Kliknite sliku za veći prikaz.

## Kviz prije predavanja

[Kviz prije predavanja](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/23)

## Uvod

U prethodnoj lekciji naučili ste kako pomoću GPS senzora prikupiti podatke o lokaciji. Da biste te podatke upotrijebili za vizualizaciju lokacije kamiona natovarenog hranom i njegova kretanja, potrebno ih je poslati IoT usluzi u oblaku, a zatim negdje pohraniti.

U ovoj ćete lekciji saznati više o različitim načinima pohrane IoT podataka i naučiti kako pohraniti podatke iz svoje IoT usluge pomoću koda bez poslužitelja.

U ovoj ćemo lekciji obraditi:

* [strukturirane i nestrukturirane podatke](#structured-and-unstructured-data)
* [slanje GPS podataka u IoT Hub](#send-gps-data-to-an-iot-hub)
* [vruće, tople i hladne putanje](#hot-warm-and-cold-paths)
* [obradu GPS događaja pomoću koda bez poslužitelja](#handle-gps-events-using-serverless-code)
* [račune za pohranu u Azureu](#azure-storage-accounts)
* [povezivanje koda bez poslužitelja s pohranom](#connect-your-serverless-code-to-storage)

## Strukturirani i nestrukturirani podaci

Računalni sustavi rade s podacima, a ti podaci mogu biti različitih oblika i veličina. Mogu se kretati od pojedinačnih brojeva do velikih količina teksta, videozapisa i slika, kao i IoT podataka. Podaci se obično mogu podijeliti u dvije kategorije: *strukturirani* podaci i *nestrukturirani* podaci.

* **Strukturirani podaci** podaci su dobro definirane, krute strukture koja se ne mijenja i obično odgovaraju podatkovnim tablicama s relacijama. Jedan su primjer osobni podaci, uključujući ime, datum rođenja i adresu osobe.

* **Nestrukturirani podaci** podaci su bez dobro definirane, krute strukture, uključujući podatke čija se struktura može često mijenjati. Jedan su primjer dokumenti, poput tekstualnih dokumenata ili proračunskih tablica.

✅ Istražite: Možete li se sjetiti još nekih primjera strukturiranih i nestrukturiranih podataka?

> 💁 Postoje i polustrukturirani podaci koji jesu strukturirani, ali se ne uklapaju u fiksne podatkovne tablice.

IoT podaci obično se smatraju nestrukturiranim podacima.

Zamislite da dodajete IoT uređaje u vozni park vozila za veliko komercijalno poljoprivredno gospodarstvo. Možda biste željeli upotrebljavati različite uređaje za različite vrste vozila. Na primjer:

* Za poljoprivredna vozila poput traktora potrebni su vam GPS podaci kako biste bili sigurni da rade na ispravnim poljima.
* Za dostavne kamione koji prevoze hranu do skladišta potrebni su vam GPS podaci, kao i podaci o brzini i ubrzanju, kako biste bili sigurni da vozač vozi sigurno, te podaci o identitetu vozača i početku/i završetku vožnje kako biste osigurali poštivanje lokalnih zakona o radnom vremenu.
* Za hladnjače su vam potrebni i podaci o temperaturi kako biste bili sigurni da se hrana tijekom prijevoza ne zagrije ili ohladi previše i ne pokvari.

Ti se podaci mogu stalno mijenjati. Primjerice, ako je IoT uređaj u kabini kamiona, podaci koje šalje mogu se mijenjati ovisno o prikolici. Na primjer, podatke o temperaturi šalje samo kada se upotrebljava rashladna prikolica.

✅ Koji bi se još IoT podaci mogli prikupljati? Razmislite o vrstama tereta koje kamioni mogu prevoziti, kao i o podacima o održavanju.

Ti se podaci razlikuju od vozila do vozila, ali svi se šalju istoj IoT usluzi na obradu. IoT usluga mora moći obrađivati te nestrukturirane podatke i pohranjivati ih na način koji omogućuje njihovo pretraživanje ili analizu, a pritom podržava različite strukture podataka.

### SQL i NoSQL pohrana

Baze podataka usluge su koje omogućuju pohranu i postavljanje upita nad podacima. Postoje dvije vrste baza podataka: SQL i NoSQL.

#### SQL baze podataka

Prve baze podataka bile su sustavi za upravljanje relacijskim bazama podataka (RDBMS), odnosno relacijske baze podataka. Poznate su i kao SQL baze podataka, prema jeziku strukturiranih upita (SQL) koji se upotrebljava za interakciju s njima, odnosno za dodavanje, uklanjanje, ažuriranje ili postavljanje upita nad podacima. Te se baze podataka sastoje od sheme – dobro definiranog skupa podatkovnih tablica, sličnog proračunskoj tablici. Svaka tablica ima više imenovanih stupaca. Kada umećete podatke, dodajete redak u tablicu i unosite vrijednosti u svaki stupac. Tako se podaci održavaju u vrlo krutoj strukturi – iako stupce možete ostaviti praznima, ako želite dodati novi stupac, to morate učiniti u bazi podataka i popuniti vrijednosti za postojeće retke. Te su baze podataka relacijske jer jedna tablica može biti povezana s drugom.

![Relacijska baza podataka u kojoj je ID tablice korisnika povezan sa stupcem ID-a korisnika u tablici kupnji, a ID tablice proizvoda sa stupcem ID-a proizvoda u tablici kupnji](../../../../../translated_images/hr/sql-database.be160f12bfccefd3.webp)

Primjerice, ako osobne podatke korisnika pohranite u tablicu, svakom ćete korisniku dodijeliti neku vrstu jedinstvenog internog ID-a koji se upotrebljava u retku tablice s korisnikovim imenom i adresom. Ako zatim želite pohraniti druge podatke o tom korisniku, kao što su njegove kupnje, u drugu tablicu, u novoj ćete tablici imati stupac za ID tog korisnika. Kada potražite korisnika, njegov ID možete upotrijebiti za dohvaćanje osobnih podataka iz jedne tablice, a kupnji iz druge.

SQL baze podataka idealne su za pohranu strukturiranih podataka i za slučajeve kada želite osigurati da podaci odgovaraju vašoj shemi.

✅ Ako se dosad niste koristili SQL-om, odvojite trenutak i pročitajte više o njemu na stranici [SQL na Wikipediji](https://wikipedia.org/wiki/SQL).

Neke poznate SQL baze podataka su Microsoft SQL Server, MySQL i PostgreSQL.

✅ Istražite: Pročitajte više o nekim od ovih SQL baza podataka i njihovim mogućnostima.

#### NoSQL baze podataka

NoSQL baze podataka nazivaju se NoSQL jer nemaju jednako krutu strukturu kao SQL baze podataka. Poznate su i kao baze podataka dokumenata jer mogu pohranjivati nestrukturirane podatke, primjerice dokumente.

> 💁 Unatoč nazivu, neke NoSQL baze podataka omogućuju upotrebu SQL-a za postavljanje upita nad podacima.

![Dokumenti u mapama u NoSQL bazi podataka](../../../../../translated_images/hr/noqsl-database.62d24ccf5b73f60d.webp)

NoSQL baze podataka nemaju unaprijed definiranu shemu koja ograničava način pohrane podataka; umjesto toga možete umetati bilo kakve nestrukturirane podatke, obično u obliku JSON dokumenata. Ti se dokumenti mogu organizirati u mape, slično datotekama na računalu. Svaki dokument može imati druga polja od ostalih dokumenata. Na primjer, ako pohranjujete IoT podatke iz poljoprivrednih vozila, neka mogu sadržavati polja za podatke o akcelerometru i brzini, a druga polja za temperaturu u prikolici. Ako dodate novu vrstu kamiona, primjerice onu s ugrađenim vagama za praćenje težine prevezenih proizvoda, IoT uređaj može dodati to novo polje i ono se može pohraniti bez ikakvih promjena u bazi podataka.

Neke poznate NoSQL baze podataka su Azure CosmosDB, MongoDB i CouchDB.

✅ Istražite: Pročitajte više o nekim od ovih NoSQL baza podataka i njihovim mogućnostima.

U ovoj ćete lekciji upotrebljavati NoSQL pohranu za pohranu IoT podataka.

## Slanje GPS podataka u IoT Hub

U prethodnoj ste lekciji prikupili GPS podatke pomoću GPS senzora povezanog s IoT uređajem. Da biste te IoT podatke pohranili u oblaku, morate ih poslati IoT usluzi. Ponovno ćete upotrijebiti Azure IoT Hub, istu IoT uslugu u oblaku koju ste upotrijebili u prethodnom projektu.

![Slanje GPS telemetrijskih podataka s IoT uređaja u IoT Hub](../../../../../translated_images/hr/gps-telemetry-iot-hub.8115335d51cd2c12.webp)

### Zadatak – slanje GPS podataka u IoT Hub

1. Izradite novi IoT Hub koristeći besplatnu razinu.

    > ⚠️ Ako je potrebno, pogledajte [upute za izradu IoT Huba iz 2. projekta, 4. lekcije](../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/README.md#create-an-iot-service-in-the-cloud) .

    Nazovite novu grupu resursa `gps-sensor`, a novi IoT Hub jedinstvenim nazivom na temelju `gps-sensor`, primjerice `gps-sensor-<your name>`.

    > 💁 Ako još uvijek imate IoT Hub iz prethodnog projekta, možete ga ponovno upotrijebiti. Prilikom izrade drugih usluga upotrijebite naziv tog IoT Huba i grupe resursa kojoj pripada.

1. Dodajte novi uređaj u IoT Hub. Nazovite taj uređaj `gps-sensor`. Preuzmite niz za povezivanje uređaja.

1. Ažurirajte kod uređaja tako da šalje GPS podatke u novi IoT Hub, koristeći niz za povezivanje uređaja iz prethodnog koraka.

    > ⚠️ Možete pogledati [upute za povezivanje uređaja s IoT-om iz 2. projekta, 4. lekcije](../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/README.md#connect-your-device-to-the-iot-service) ako je potrebno.

1. GPS podatke šaljite kao JSON u sljedećem obliku:

    ```json
    {
        "gps" :
        {
            "lat" : <latitude>,
            "lon" : <longitude>
        }
    }
    ```

1. Šaljite GPS podatke svake minute kako ne biste potrošili dnevnu kvotu poruka.

Ako upotrebljavate Wio Terminal, ne zaboravite dodati sve potrebne biblioteke i postaviti vrijeme pomoću NTP poslužitelja. Vaš kod također mora osigurati da su pročitani svi podaci sa serijskog priključka prije slanja GPS lokacije, koristeći postojeći kod iz prethodne lekcije. Za izradu JSON dokumenta upotrijebite sljedeći kod:

```cpp
DynamicJsonDocument doc(1024);
doc["gps"]["lat"] = gps.location.lat();
doc["gps"]["lon"] = gps.location.lng();
```

Ako upotrebljavate virtualni IoT uređaj, ne zaboravite instalirati sve potrebne biblioteke pomoću virtualnog okruženja.

Za Raspberry Pi i virtualni IoT uređaj upotrijebite postojeći kod iz prethodne lekcije za dohvaćanje vrijednosti zemljopisne širine i dužine, a zatim ih pošaljite u ispravnom JSON obliku pomoću sljedećeg koda:

```python
message_json = { "gps" : { "lat":lat, "lon":lon } }
print("Sending telemetry", message_json)
message = Message(json.dumps(message_json))
```

> 💁 Ovaj kod možete pronaći u mapi [koda/wio-terminal](../../../../../3-transport/lessons/2-store-location-data/code/wio-terminal), [koda/pi](../../../../../3-transport/lessons/2-store-location-data/code/pi) ili [koda/virtual-device](../../../../../3-transport/lessons/2-store-location-data/code/virtual-device) .

Pokrenite kod uređaja i provjerite pristižu li poruke u IoT Hub pomoću naredbe `az iot hub monitor-events` CLI-ja.

## Vruće, tople i hladne putanje

Podaci koji putuju s IoT uređaja u oblak ne obrađuju se uvijek u stvarnom vremenu. Neke podatke treba obraditi u stvarnom vremenu, druge se mogu obraditi nešto kasnije, a neke mnogo kasnije. Tok podataka prema različitim uslugama koje ih obrađuju u različito vrijeme naziva se vrućom, toplom i hladnom putanjom.

### Vruća putanja

Vruća putanja odnosi se na podatke koje treba obraditi u stvarnom ili gotovo stvarnom vremenu. Podatke vruće putanje upotrebljavali biste za upozorenja, primjerice za obavijest da se vozilo približava skladištu ili da je temperatura u hladnjači previsoka.

Da biste upotrijebili podatke vruće putanje, vaš bi kod reagirao na događaje čim ih prime vaše usluge u oblaku.

### Topla putanja

Topla putanja odnosi se na podatke koji se mogu obraditi kratko nakon primitka, primjerice za izvješća ili kratkoročnu analitiku. Podatke tople putanje upotrebljavali biste za dnevna izvješća o prijeđenoj kilometraži vozila, na temelju podataka prikupljenih prethodnog dana.

Podaci tople putanje pohranjuju se nakon primitka u uslugu u oblaku, u neku vrstu pohrane kojoj se može brzo pristupiti.

### Hladna putanja

Hladna putanja odnosi se na povijesne podatke koji se dugoročno pohranjuju i obrađuju po potrebi. Primjerice, hladnu putanju možete upotrijebiti za izradu godišnjih izvješća o prijeđenoj kilometraži vozila ili za analizu ruta i pronalaženje najoptimalnije rute radi smanjenja troškova goriva.

Podaci hladne putanje pohranjuju se u skladišta podataka – baze podataka namijenjene pohrani velikih količina podataka koji se nikada neće mijenjati i nad kojima se brzo i jednostavno mogu izvoditi upiti. Uobičajeno je da vaša aplikacija u oblaku ima redoviti zadatak koji se pokreće u određeno vrijeme svakog dana, tjedna ili mjeseca i premješta podatke iz pohrane tople putanje u skladište podataka.

✅ Razmislite o podacima koje ste dosad prikupili u ovim lekcijama. Pripadaju li oni vrućoj, toploj ili hladnoj putanji?

## Obrada GPS događaja pomoću koda bez poslužitelja

Kada podaci počnu pristizati u vaš IoT Hub, možete napisati kod bez poslužitelja koji osluškuje događaje objavljene na krajnjoj točki kompatibilnoj s Event Hubom. To je topla putanja – ti će se podaci pohraniti i upotrijebiti u sljedećoj lekciji za izvješćivanje o putovanju.

![Slanje GPS telemetrijskih podataka s IoT uređaja u IoT Hub, a zatim u Azure Functions putem okidača Event Huba](../../../../../translated_images/hr/gps-telemetry-iot-hub-functions.24d3fa5592455e9f.webp)

### Zadatak – obrada GPS događaja pomoću koda bez poslužitelja

1. Izradite aplikaciju Azure Functions pomoću Azure Functions CLI-ja. Upotrijebite Pythonovo okruženje za izvođenje i izradite je u mapi nazvanoj `gps-trigger`, a isti naziv upotrijebite i za projekt aplikacije Functions. Obavezno izradite virtualno okruženje za tu aplikaciju.

    > ⚠️ Možete pogledati [upute za izradu projekta Azure Functions iz 2. projekta, 5. lekcije](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#create-a-serverless-application) ako je potrebno.

1. Dodajte okidač događaja za IoT Hub koji upotrebljava krajnju točku IoT Huba kompatibilnu s Event Hubom.

    > ⚠️ Možete pogledati [upute za izradu okidača događaja za IoT Hub iz 2. projekta, 5. lekcije](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#create-an-iot-hub-event-trigger) ako je potrebno.

1. Postavite niz za povezivanje s krajnjom točkom kompatibilnom s Event Hubom u `local.settings.json` datoteci i upotrijebite ključ za taj unos u `function.json` datoteci.

1. Upotrijebite aplikaciju Azurite kao lokalni emulator pohrane.

1. Pokrenite aplikaciju Functions i provjerite prima li događaje s GPS uređaja. Provjerite je li IoT uređaj također pokrenut i šalje li GPS podatke.

    ```output
    Python EventHub trigger processed an event: {"gps": {"lat": 47.73481, "lon": -122.25701}}
    ```

## Računi za pohranu Azure

![Logotip usluge Azure Storage](../../../../../translated_images/hr/azure-storage-logo.605c0f602c640d48.webp)

Azure Storage računi su usluga pohrane opće namjene koja može pohranjivati podatke na različite načine. Podatke možete pohraniti kao blobove, u redove čekanja, u tablice ili kao datoteke, i to sve istodobno.

### Pohrana blobova

Riječ *Blob* znači veliki binarni objekt, no postala je naziv za sve nestrukturirane podatke. U pohranu blobova možete pohraniti bilo koje podatke, od JSON dokumenata koji sadrže IoT podatke do slikovnih i filmskih datoteka. Pohrana blobova koristi pojam *spremnici*, koji se nazivaju spremnicima i u koje možete pohraniti podatke, slično tablicama u relacijskoj bazi podataka. Ti spremnici mogu imati jednu mapu ili više njih za pohranu blobova, a svaka mapa može sadržavati druge mape, slično načinu pohrane datoteka na tvrdom disku računala.

U ovoj ćete lekciji upotrebljavati pohranu blobova za pohranu IoT podataka.

✅ Istražite: pročitajte više o usluzi [Azure Blob Storage](https://docs.microsoft.com/azure/storage/blobs/storage-blobs-overview?WT.mc_id=academic-17441-jabenn)

### Pohrana tablica

Pohrana tablica omogućuje pohranu polustrukturiranih podataka. Pohrana tablica zapravo je NoSQL baza podataka, pa unaprijed ne zahtijeva definirani skup tablica. Međutim, osmišljena je za pohranu podataka u jednoj tablici ili više njih, pri čemu jedinstveni ključevi određuju svaki redak.

✅ Istražite: pročitajte više o usluzi [Azure Table Storage](https://docs.microsoft.com/azure/storage/tables/table-storage-overview?WT.mc_id=academic-17441-jabenn)

### Pohrana redova čekanja

Pohrana redova čekanja omogućuje pohranu poruka veličine do 64 KB u red čekanja. Poruke možete dodavati na kraj reda čekanja i čitati ih s početka. Poruke se u redovima čekanja pohranjuju neograničeno dugo, sve dok ima prostora za pohranu, pa se mogu pohraniti na dulje vrijeme, a zatim pročitati po potrebi. Primjerice, ako želite pokrenuti mjesečni zadatak obrade GPS podataka, možete ih svaki dan tijekom mjesec dana dodavati u red čekanja, a zatim na kraju mjeseca obraditi sve poruke iz reda čekanja.

✅ Istražite: pročitajte više o usluzi [Azure Queue Storage](https://docs.microsoft.com/azure/storage/queues/storage-queues-introduction?WT.mc_id=academic-17441-jabenn)

### Pohrana datoteka

Pohrana datoteka omogućuje pohranu datoteka u oblaku, a sve aplikacije i uređaji mogu se povezati pomoću industrijskih standardnih protokola. Datoteke možete zapisivati u pohranu datoteka, a zatim je povezati kao pogon na PC ili Mac računalu.

✅ Istražite: pročitajte više o usluzi [Azure File Storage](https://docs.microsoft.com/azure/storage/files/storage-files-introduction?WT.mc_id=academic-17441-jabenn)

## Povezivanje poslužiteljskog koda bez poslužitelja s pohranom

Aplikacija funkcija sada se mora povezati s pohranom blobova da bi pohranila poruke iz IoT Huba. To se može učiniti na dva načina:

* U kodu funkcije povežite se s pohranom blobova pomoću Python SDK-a za pohranu blobova i zapišite podatke kao blobove
* Upotrijebite izlazno povezivanje funkcije da biste povratnu vrijednost funkcije povezali s pohranom blobova i automatski pohranili blob

U ovoj ćete lekciji upotrijebiti Python SDK da biste vidjeli kako raditi s pohranom blobova.

![Slanje GPS telemetrijskih podataka s IoT uređaja u IoT Hub, zatim u Azure Functions putem okidača središta događaja, a potom njihovo spremanje u pohranu blobova](../../../../../translated_images/hr/save-telemetry-to-storage-from-functions.ed3b1820980097f1.webp)

Podaci će se pohraniti kao JSON blob u sljedećem obliku:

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

### Zadatak – povezivanje poslužiteljskog koda bez poslužitelja s pohranom

1. Stvorite račun za Azure Storage. Nazovite ga, primjerice `gps<your name>`.

    > ⚠️ Po potrebi možete pogledati [upute za stvaranje računa za pohranu iz 5. lekcije 2. projekta](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---create-the-cloud-resources)  ako je potrebno.

    Ako još imate račun za pohranu iz prethodnog projekta, možete ga ponovno upotrijebiti.

    > 💁 Isti račun za pohranu moći ćete upotrijebiti za implementaciju aplikacije Azure Functions kasnije u ovoj lekciji.

1. Pokrenite sljedeću naredbu da biste dohvatili niz za povezivanje s računom za pohranu:

    ```sh
    az storage account show-connection-string --output table \
                                              --name <storage_name>
    ```

    Zamijenite `<storage_name>` nazivom računa za pohranu koji ste stvorili u prethodnom koraku.

1. Dodajte novi unos u datoteku `local.settings.json` , koristeći vrijednost iz prethodnog koraka za niz za povezivanje s računom za pohranu. Nazovite ga `STORAGE_CONNECTION_STRING`

1. Dodajte sljedeće u datoteku `requirements.txt` da biste instalirali Pip pakete za Azure Storage:

    ```sh
    azure-storage-blob
    ```

    Instalirajte pakete iz ove datoteke u svoje virtualno okruženje.

    > If you get an error, then upgrade your Pip version in your virtual environment to the latest version with the following command, then try again:
    >
    > ```sh
    > pip install --upgrade pip
    > ```

1. U datoteku `__init__.py` za `iot-hub-trigger`dodajte sljedeće naredbe za uvoz:

    ```python
    import json
    import os
    import uuid
    from azure.storage.blob import BlobServiceClient, PublicAccess
    ```

    Modul `json` system upotrebljavat će se za čitanje i zapisivanje JSON-a, modul `os` system upotrebljavat će se za čitanje niza za povezivanje, a modul `uuid` system upotrebljavat će se za generiranje jedinstvenog ID-a za GPS očitanje.

    The `azure.storage.blob` package contains the Python SDK to work with blob storage.

1. Prije metode `main` dodajte sljedeću pomoćnu funkciju:

    ```python
    def get_or_create_container(name):
        connection_str = os.environ['STORAGE_CONNECTION_STRING']
        blob_service_client = BlobServiceClient.from_connection_string(connection_str)
    
        for container in blob_service_client.list_containers():
            if container.name == name:
                return blob_service_client.get_container_client(container.name)
        
        return blob_service_client.create_container(name, public_access=PublicAccess.Container)
    ```

    Python SDK za blobove nema pomoćnu metodu za stvaranje spremnika ako ne postoji. Ovaj će kod učitati niz za povezivanje iz datoteke `local.settings.json` ili (iz postavki aplikacije nakon implementacije u oblak), a zatim iz njega stvoriti klasu `BlobServiceClient` za interakciju s računom za pohranu blobova. Potom prolazi kroz sve spremnike računa za pohranu blobova i traži spremnik zadanog naziva. Ako ga pronađe, vraća objekt klase `ContainerClient` koji može komunicirati sa spremnikom i stvarati blobove. Ako ga ne pronađe, spremnik se stvara i vraća se klijent za novi spremnik.

    When the new container is created, public access is granted to query the blobs in the container. This will be used in the next lesson to visualize the GPS data on a map.

1. Za razliku od podataka o vlažnosti tla, ovim kodom želimo pohraniti svaki događaj. Stoga dodajte sljedeći kod unutar petlje `for event in events:` u funkciji `main` , ispod naredbe `logging` :

    ```python
    device_id = event.iothub_metadata['connection-device-id']
    blob_name = f'{device_id}/{str(uuid.uuid1())}.json'
    ```

    Ovaj kod dohvaća ID uređaja iz metapodataka događaja, a zatim ga upotrebljava za stvaranje naziva bloba. Blobovi se mogu pohraniti u mape, a ID uređaja upotrebljavat će se kao naziv mape, tako da svaki uređaj ima sve svoje GPS događaje u jednoj mapi. Naziv bloba sastoji se od te mape i naziva dokumenta, odvojenih kosim crtama, slično putanjama u Linuxu i macOS-u (kao i u sustavu Windows, no Windows upotrebljava obrnute kose crte). Naziv dokumenta jedinstveni je ID generiran pomoću Python modula `uuid` , a vrsta datoteke je `json`.

    For example, for the `gps-sensor` device ID, the blob name might be `gps-sensor/a9487ac2-b9cf-11eb-b5cd-1e00621e3648.json`.

1. Dodajte sljedeći kod ispod ovoga:

    ```python
    container_client = get_or_create_container('gps-data')
    blob = container_client.get_blob_client(blob_name)
    ```

    Ovaj kod dohvaća klijenta spremnika pomoću pomoćne klase `get_or_create_container` , a zatim dohvaća objekt klijenta bloba pomoću naziva bloba. Ti klijenti blobova mogu se odnositi na postojeće blobove ili, kao u ovom slučaju, na novi blob.

1. Nakon toga dodajte sljedeći kod:

    ```python
    event_body = json.loads(event.get_body().decode('utf-8'))
    blob_body = {
        'device_id' : device_id,
        'timestamp' : event.iothub_metadata['enqueuedtime'],
        'gps': event_body['gps']
    }
    ```

    Ovim se sastavlja tijelo bloba koje će se zapisati u pohranu blobova. Riječ je o JSON dokumentu koji sadrži ID uređaja, vrijeme slanja telemetrijskih podataka u IoT Hub i GPS koordinate iz telemetrijskih podataka.

    > 💁 It is important to use the enqueued time of the message as opposed to the current time to get the time that the message was sent. It could be sitting on the hub for a while before being picked up if the Functions App is not running.

1. Ispod ovog koda dodajte sljedeće:

    ```python
    logging.info(f'Writing blob to {blob_name} - {blob_body}')
    blob.upload_blob(json.dumps(blob_body).encode('utf-8'))
    ```

    Ovaj kod zapisuje u zapisnik da će se blob zapisati, zajedno s njegovim pojedinostima, a zatim prenosi tijelo bloba kao sadržaj novog bloba.

1. Pokrenite aplikaciju Functions. U izlazu ćete vidjeti da se blobovi zapisuju za sve GPS događaje:

    ```output
    [2021-05-21T01:31:14.325Z] Python EventHub trigger processed an event: {"gps": {"lat": 47.73092, "lon": -122.26206}}
    ...
    [2021-05-21T01:31:14.351Z] Writing blob to gps-sensor/4b6089fe-ba8d-11eb-bc7b-1e00621e3648.json - {'device_id': 'gps-sensor', 'timestamp': '2021-05-21T00:57:53.878Z', 'gps': {'lat': 47.73092, 'lon': -122.26206}}
    ```

    > 💁 Provjerite da istodobno ne pokrećete nadzornik događaja IoT Huba.

> 💁 Ovaj kod možete pronaći u mapi [code/functions](../../../../../3-transport/lessons/2-store-location-data/code/functions) .

### Zadatak – provjera prenesenih blobova

1. Da biste pregledali stvorene blobove, možete upotrijebiti [Azure Storage Explorer](https://azure.microsoft.com/features/storage-explorer/?WT.mc_id=academic-17441-jabenn), besplatan alat za pregled i upravljanje računima za pohranu, ili sučelje naredbenog retka.

    1. Da biste upotrijebili sučelje naredbenog retka, najprije će vam trebati ključ računa. Pokrenite sljedeću naredbu da biste dohvatili taj ključ:

        ```sh
        az storage account keys list --output table \
                                     --account-name <storage_name>
        ```

        Zamijenite `<storage_name>` nazivom računa za pohranu.

        Copy the value of `key1`.

    1. Run the following command to list the blobs in the container:

        ```sh
        az storage blob list --container-name gps-data \
                             --output table \
                             --account-name <storage_name> \
                             --account-key <key1>
        ```

        Zamijenite `<storage_name>` nazivom računa za pohranu, a `<key1>` vrijednošću od `key1` koju ste kopirali u prethodnom koraku.

        This will list out all the blobs in the container:

        ```output
        Name                                                  Blob Type    Blob Tier    Length    Content Type              Last Modified              Snapshot
        ----------------------------------------------------  -----------  -----------  --------  ------------------------  -------------------------  ----------
        gps-sensor/1810d55e-b9cf-11eb-9f5b-1e00621e3648.json  BlockBlob    Hot          45        application/octet-stream  2021-05-21T00:54:27+00:00
        gps-sensor/18293e46-b9cf-11eb-9f5b-1e00621e3648.json  BlockBlob    Hot          45        application/octet-stream  2021-05-21T00:54:28+00:00
        gps-sensor/1844549c-b9cf-11eb-9f5b-1e00621e3648.json  BlockBlob    Hot          45        application/octet-stream  2021-05-21T00:54:28+00:00
        gps-sensor/1894d714-b9cf-11eb-9f5b-1e00621e3648.json  BlockBlob    Hot          45        application/octet-stream  2021-05-21T00:54:28+00:00
        ```

    1. Preuzmite jedan od blobova pomoću sljedeće naredbe:

        ```sh
        az storage blob download --container-name gps-data \
                                 --account-name <storage_name> \
                                 --account-key <key1> \
                                 --name <blob_name> \
                                 --file <file_name>
        ```

        Zamijenite `<storage_name>` nazivom računa za pohranu, a `<key1>` vrijednošću od `key1` koju ste kopirali u ranijem koraku.

        Replace `<blob_name>` with the full name from the `Name` column of the output of the last step, including the folder name. Replace `<file_name>` with the name of a local file to save the blob to.

    Once downloaded, you can open the JSON file in VS Code, and you will see the blob containing the GPS location details:

    ```json
    {"device_id": "gps-sensor", "timestamp": "2021-05-21T00:57:53.878Z", "gps": {"lat": 47.73092, "lon": -122.26206}}
    ```

### Zadatak – implementacija aplikacije Functions u oblak

Sada kada aplikacija funkcija radi, možete je implementirati u oblak.

1. Stvorite novu aplikaciju Azure Functions pomoću računa za pohranu koji ste ranije stvorili. Nazovite je, primjerice `gps-sensor-` i na kraj dodajte jedinstveni identifikator, kao što su neke nasumične riječi ili vaše ime.

    > ⚠️ Po potrebi možete pogledati [upute za stvaranje aplikacije Functions iz 5. lekcije 2. projekta](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---create-the-cloud-resources) ako je potrebno.

1. Prenesite vrijednosti `IOT_HUB_CONNECTION_STRING` i `STORAGE_CONNECTION_STRING` u postavke aplikacije

    > ⚠️ Po potrebi možete pogledati [upute za prijenos postavki aplikacije iz 5. lekcije 2. projekta](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---upload-your-application-settings) ako je potrebno.

1. Implementirajte lokalnu aplikaciju Functions u oblak.

    > ⚠️ Po potrebi možete pogledati [upute za implementaciju aplikacije Functions iz 5. lekcije 2. projekta](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---deploy-your-functions-app-to-the-cloud) ako je potrebno.

---

## 🚀 Izazov

GPS podaci nisu potpuno precizni, a otkrivene lokacije mogu odstupati nekoliko metara ili više, osobito u tunelima i područjima s visokim zgradama.

Razmislite o tome kako bi se navigacija putem satelita mogla nositi s tim. Koje podatke ima vaš satelitski navigacijski uređaj koji bi mu omogućili da preciznije predvidi vašu lokaciju?

## Kviz nakon predavanja

[Kviz nakon predavanja](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/24)

## Ponavljanje i samostalno učenje

* Pročitajte o strukturiranim podacima na stranici [Model podataka na Wikipediji](https://wikipedia.org/wiki/Data_model)
* Pročitajte o polustrukturiranim podacima na stranici [Polustrukturirani podaci na Wikipediji](https://wikipedia.org/wiki/Semi-structured_data)
* Pročitajte o nestrukturiranim podacima na stranici [Nestrukturirani podaci na Wikipediji](https://wikipedia.org/wiki/Unstructured_data)
* Saznajte više o usluzi Azure Storage i različitim vrstama pohrane u [dokumentaciji za Azure Storage](https://docs.microsoft.com/azure/storage/?WT.mc_id=academic-17441-jabenn)

## Zadatak

[Istražite povezivanja funkcija](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Napomena**:
Ovaj dokument je preveden korištenjem AI prevoditeljskog servisa [Co-op Translator](https://github.com/Azure/co-op-translator). Iako težimo točnosti, imajte na umu da automatski prijevodi mogu sadržavati greške ili netočnosti. Izvorni dokument na izvornom jeziku treba smatrati autoritativnim izvorom. Za važne informacije preporuča se profesionalni ljudski prijevod. Nismo odgovorni za bilo kakva nesporazumevanja ili pogrešne interpretacije koje proizlaze iz korištenja ovog prijevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->