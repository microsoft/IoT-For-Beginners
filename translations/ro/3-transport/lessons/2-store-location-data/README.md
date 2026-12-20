# Stocarea datelor de localizare

![O schiță de ansamblu a acestei lecții](../../../../../translated_images/ro/lesson-12.ca7f53039712a3ec.webp)

> Schiță realizată de [Nitya Narasimhan](https://github.com/nitya). Faceți clic pe imagine pentru a vedea o versiune mai mare.

## Chestionar înainte de lecție

[Chestionar înainte de lecție](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/23)

## Introducere

În lecția precedentă, ați învățat cum să folosiți un senzor GPS pentru a colecta date de localizare. Pentru a folosi aceste date ca să vizualizați locația unui camion încărcat cu alimente și traseul acestuia, trebuie să le trimiteți către un serviciu IoT din cloud, apoi să le stocați undeva.

În această lecție, veți afla despre diferitele modalități de stocare a datelor IoT și veți învăța cum să stocați date de la serviciul IoT folosind cod fără server.

În această lecție vom aborda:

* [Date structurate și nestructurate](#structured-and-unstructured-data)
* [Trimiterea datelor GPS către un IoT Hub](#send-gps-data-to-an-iot-hub)
* [Fluxuri fierbinți, calde și reci](#hot-warm-and-cold-paths)
* [Gestionarea evenimentelor GPS folosind cod fără server](#handle-gps-events-using-serverless-code)
* [Conturi Azure Storage](#azure-storage-accounts)
* [Conectarea codului fără server la spațiul de stocare](#connect-your-serverless-code-to-storage)

## Date structurate și nestructurate

Sistemele informatice lucrează cu date, iar acestea pot avea tot felul de forme și dimensiuni diferite. Pot varia de la numere individuale la cantități mari de text, videoclipuri și imagini, precum și date IoT. De obicei, datele pot fi împărțite în două categorii: *structurate* date și *nestructurate* date.

* **Datele structurate** sunt date cu o structură bine definită și rigidă, care nu se schimbă și se organizează de obicei în tabele de date cu relații între ele. Un exemplu îl reprezintă datele personale ale unei persoane, inclusiv numele, data nașterii și adresa.

* **Datele nestructurate** sunt date fără o structură bine definită și rigidă, inclusiv date a căror structură se poate schimba frecvent. Un exemplu îl reprezintă documentele, cum ar fi documentele scrise sau foile de calcul.

✅ Faceți câteva cercetări: vă puteți gândi la alte exemple de date structurate și nestructurate?

> 💁 Există și date semistructurate, care sunt structurate, dar nu se încadrează în tabele de date fixe

Datele IoT sunt de obicei considerate nestructurate.

Imaginați-vă că adăugați dispozitive IoT la o flotă de vehicule pentru o fermă comercială mare. Poate doriți să folosiți dispozitive diferite pentru tipuri diferite de vehicule. De exemplu:

* Pentru vehicule agricole precum tractoarele, doriți date GPS pentru a vă asigura că acestea lucrează pe terenurile potrivite
* Pentru camioanele de livrare care transportă alimente la depozite, doriți date GPS, precum și date despre viteză și accelerație, pentru a vă asigura că șoferul conduce în siguranță, precum și date despre identitatea șoferului și începerea/și oprirea activității, pentru a asigura respectarea de către șofer a legislației locale privind programul de lucru
* Pentru camioanele frigorifice, doriți și date despre temperatură, pentru a vă asigura că alimentele nu se încălzesc sau răcesc prea mult și nu se alterează în timpul transportului

Aceste date se pot schimba constant. De exemplu, dacă dispozitivul IoT se află în cabina unui camion, datele pe care le trimite se pot schimba odată cu schimbarea remorcii; de pildă, poate trimite date despre temperatură doar când este folosită o remorcă frigorifică.

✅ Ce alte date IoT ar putea fi colectate? Gândiți-vă la tipurile de încărcături pe care le pot transporta camioanele, precum și la datele de întreținere.

Aceste date diferă de la un vehicul la altul, dar toate sunt trimise către același serviciu IoT pentru procesare. Serviciul IoT trebuie să poată procesa aceste date nestructurate și să le stocheze într-un mod care permite căutarea sau analiza lor, dar care funcționează cu structuri de date diferite.

### Stocare SQL vs. NoSQL

Bazele de date sunt servicii care vă permit să stocați și să interogați date. Bazele de date sunt de două tipuri: SQL și NoSQL

#### Baze de date SQL

Primele baze de date au fost sistemele de gestionare a bazelor de date relaționale (RDBMS), sau baze de date relaționale. Acestea sunt cunoscute și ca baze de date SQL, după limbajul de interogare structurat (SQL) folosit pentru a interacționa cu ele, pentru a adăuga, elimina, actualiza sau interoga date. Aceste baze de date au o schemă, adică un set bine definit de tabele de date, asemănător unei foi de calcul. Fiecare tabel are mai multe coloane denumite. Când inserați date, adăugați un rând în tabel și introduceți valori în fiecare coloană. Astfel, datele sunt păstrate într-o structură foarte rigidă, deși puteți lăsa coloane necompletate. Dacă doriți să adăugați o coloană nouă, trebuie să faceți acest lucru în baza de date și să completați valori pentru rândurile existente. Aceste baze de date sunt relaționale, în sensul că un tabel poate avea o relație cu altul.

![O bază de date relațională în care ID-ul tabelului User este asociat cu coloana ID utilizator din tabelul purchases, iar ID-ul tabelului products este asociat cu ID-ul produsului din tabelul purchases](../../../../../translated_images/ro/sql-database.be160f12bfccefd3.webp)

De exemplu, dacă stocați datele personale ale utilizatorilor într-un tabel, veți avea un fel de ID unic intern pentru fiecare utilizator, folosit într-un rând dintr-un tabel care conține numele și adresa acestuia. Dacă apoi doriți să stocați alte detalii despre utilizator, cum ar fi achizițiile sale, într-un alt tabel, veți avea o coloană în tabelul nou pentru ID-ul utilizatorului. Când căutați un utilizator, puteți folosi ID-ul său pentru a obține datele personale dintr-un tabel și achizițiile din altul.

Bazele de date SQL sunt ideale pentru stocarea datelor structurate și atunci când doriți să vă asigurați că datele respectă schema.

✅ Dacă nu ați mai folosit SQL, acordați-vă un moment pentru a citi despre acest subiect pe [pagina SQL de pe Wikipedia](https://wikipedia.org/wiki/SQL).

Printre bazele de date SQL cunoscute se numără Microsoft SQL Server, MySQL și PostgreSQL.

✅ Faceți câteva cercetări: citiți despre unele dintre aceste baze de date SQL și despre capabilitățile lor.

#### Baze de date NoSQL

Bazele de date NoSQL se numesc astfel deoarece nu au aceeași structură rigidă ca bazele de date SQL. Sunt cunoscute și ca baze de date de documente, deoarece pot stoca date nestructurate, precum documentele.

> 💁 În ciuda numelui, unele baze de date NoSQL vă permit să folosiți SQL pentru a interoga datele.

![Documente în foldere într-o bază de date NoSQL](../../../../../translated_images/ro/noqsl-database.62d24ccf5b73f60d.webp)

Bazele de date NoSQL nu au o schemă predefinită care să limiteze modul de stocare a datelor; în schimb, puteți insera orice date nestructurate, de obicei folosind documente JSON. Aceste documente pot fi organizate în foldere, la fel ca fișierele de pe computer. Fiecare document poate avea câmpuri diferite față de celelalte documente. De exemplu, dacă stocați date IoT de la vehiculele fermei, unele documente pot avea câmpuri pentru datele accelerometrului și vitezei, iar altele pot avea câmpuri pentru temperatura din remorcă. Dacă adăugați un nou tip de camion, de exemplu unul cu cântare încorporate pentru a urmări greutatea produselor transportate, dispozitivul IoT poate adăuga acest câmp nou, care poate fi stocat fără nicio modificare a bazei de date.

Printre bazele de date NoSQL cunoscute se numără Azure CosmosDB, MongoDB și CouchDB.

✅ Faceți câteva cercetări: citiți despre unele dintre aceste baze de date NoSQL și despre capabilitățile lor.

În această lecție, veți folosi stocarea NoSQL pentru a stoca date IoT.

## Trimiterea datelor GPS către un IoT Hub

În lecția precedentă, ați colectat date GPS de la un senzor GPS conectat la dispozitivul IoT. Pentru a stoca aceste date IoT în cloud, trebuie să le trimiteți către un serviciu IoT. Din nou, veți folosi Azure IoT Hub, același serviciu IoT din cloud pe care l-ați folosit în proiectul anterior.

![Trimiterea telemetriei GPS de la un dispozitiv IoT către IoT Hub](../../../../../translated_images/ro/gps-telemetry-iot-hub.8115335d51cd2c12.webp)

### Sarcină - trimiterea datelor GPS către un IoT Hub

1. Creați un IoT Hub nou folosind nivelul gratuit.

    > ⚠️ Puteți consulta [instrucțiunile pentru crearea unui IoT Hub din proiectul 2, lecția 4](../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/README.md#create-an-iot-service-in-the-cloud) dacă este necesar.

    Nu uitați să creați un nou grup de resurse. Denumiți noul grup de resurse `gps-sensor`și dați noului IoT Hub un nume unic bazat pe `gps-sensor`cum ar fi `gps-sensor-<your name>`.

    > 💁 Dacă mai aveți IoT Hub-ul din proiectul anterior, îl puteți reutiliza. Nu uitați să folosiți numele acestui IoT Hub și al grupului de resurse în care se află atunci când creați alte servicii.

1. Adăugați un dispozitiv nou la IoT Hub. Denumiți acest dispozitiv `gps-sensor`. Copiați șirul de conexiune al dispozitivului.

1. Actualizați codul dispozitivului pentru a trimite datele GPS către noul IoT Hub folosind șirul de conexiune al dispozitivului din pasul anterior.

    > ⚠️ Puteți consulta [instrucțiunile pentru conectarea dispozitivului la un IoT din proiectul 2, lecția 4](../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/README.md#connect-your-device-to-the-iot-service) dacă este necesar.

1. Când trimiteți datele GPS, transmiteți-le ca JSON în următorul format:

    ```json
    {
        "gps" :
        {
            "lat" : <latitude>,
            "lon" : <longitude>
        }
    }
    ```

1. Trimiteți datele GPS în fiecare minut, pentru a nu vă consuma alocarea zilnică de mesaje.

Dacă folosiți Wio Terminal, nu uitați să adăugați toate bibliotecile necesare și să setați ora folosind un server NTP. Codul va trebui, de asemenea, să se asigure că a citit toate datele de la portul serial înainte de a trimite locația GPS, folosind codul existent din lecția precedentă. Folosiți următorul cod pentru a construi documentul JSON:

```cpp
DynamicJsonDocument doc(1024);
doc["gps"]["lat"] = gps.location.lat();
doc["gps"]["lon"] = gps.location.lng();
```

Dacă folosiți un dispozitiv IoT virtual, nu uitați să instalați toate bibliotecile necesare folosind un mediu virtual.

Atât pentru Raspberry Pi, cât și pentru dispozitivul IoT virtual, folosiți codul existent din lecția precedentă pentru a obține valorile latitudinii și longitudinii, apoi trimiteți-le în formatul JSON corect cu următorul cod:

```python
message_json = { "gps" : { "lat":lat, "lon":lon } }
print("Sending telemetry", message_json)
message = Message(json.dumps(message_json))
```

> 💁 Puteți găsi acest cod în folderul [cod/wio-terminal](../../../../../3-transport/lessons/2-store-location-data/code/wio-terminal), [cod/pi](../../../../../3-transport/lessons/2-store-location-data/code/pi) sau [cod/virtual-device](../../../../../3-transport/lessons/2-store-location-data/code/virtual-device) .

Rulați codul dispozitivului și asigurați-vă că mesajele ajung în IoT Hub folosind comanda `az iot hub monitor-events` CLI.

## Fluxuri fierbinți, calde și reci

Datele care circulă de la un dispozitiv IoT către cloud nu sunt întotdeauna procesate în timp real. Unele date trebuie procesate în timp real, altele pot fi procesate puțin mai târziu, iar altele pot fi procesate mult mai târziu. Fluxul de date către diferite servicii care le procesează la momente diferite este denumit flux fierbinte, cald și rece.

### Flux fierbinte

Fluxul fierbinte se referă la datele care trebuie procesate în timp real sau aproape în timp real. Ați folosi datele din fluxul fierbinte pentru alerte, de exemplu pentru a primi alerte când un vehicul se apropie de un depozit sau când temperatura dintr-un camion frigorific este prea ridicată.

Pentru a folosi datele din fluxul fierbinte, codul răspunde la evenimente imediat ce sunt primite de serviciile cloud.

### Flux cald

Fluxul cald se referă la datele care pot fi procesate la scurt timp după primire, de exemplu pentru raportare sau analize pe termen scurt. Ați folosi datele din fluxul cald pentru rapoarte zilnice privind kilometrajul vehiculelor, pe baza datelor colectate în ziua precedentă.

Datele din fluxul cald sunt stocate după ce sunt primite de serviciul cloud, într-un fel de spațiu de stocare care poate fi accesat rapid.

### Flux rece

Fluxul rece se referă la date istorice, stocate pe termen lung pentru a fi procesate ori de câte ori este nevoie. De exemplu, puteți folosi fluxul rece pentru a obține rapoarte anuale privind kilometrajul vehiculelor sau pentru a analiza trasee și a găsi ruta optimă care reduce costurile cu combustibilul.

Datele din fluxul rece sunt stocate în depozite de date, baze de date concepute pentru stocarea unor cantități mari de date care nu se vor schimba niciodată și care pot fi interogate rapid și ușor. În mod normal, ați avea o sarcină periodică în aplicația cloud, care rulează la o oră stabilită în fiecare zi, săptămână sau lună pentru a muta datele din spațiul de stocare al fluxului cald în depozitul de date.

✅ Gândiți-vă la datele pe care le-ați colectat până acum în aceste lecții. Sunt date dintr-un flux fierbinte, cald sau rece?

## Gestionarea evenimentelor GPS folosind cod fără server

După ce datele ajung în IoT Hub, puteți scrie cod fără server pentru a asculta evenimentele publicate la punctul final compatibil cu Event Hub. Acesta este fluxul cald: datele vor fi stocate și folosite în lecția următoare pentru raportarea traseului.

![Trimiterea telemetriei GPS de la un dispozitiv IoT către IoT Hub, apoi către Azure Functions printr-un declanșator Event Hub](../../../../../translated_images/ro/gps-telemetry-iot-hub-functions.24d3fa5592455e9f.webp)

### Sarcină - gestionarea evenimentelor GPS folosind cod fără server

1. Creați o aplicație Azure Functions folosind Azure Functions CLI. Folosiți mediul de execuție Python și creați-o într-un folder numit `gps-trigger`, apoi folosiți același nume pentru numele proiectului Functions App. Asigurați-vă că creați un mediu virtual pentru acesta.

    > ⚠️ Puteți consulta [instrucțiunile pentru crearea unui proiect Azure Functions din proiectul 2, lecția 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#create-a-serverless-application) dacă este necesar.

1. Adăugați un declanșator de evenimente IoT Hub care folosește punctul final compatibil cu Event Hub al IoT Hub-ului.

    > ⚠️ Puteți consulta [instrucțiunile pentru crearea unui declanșator de evenimente IoT Hub din proiectul 2, lecția 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#create-an-iot-hub-event-trigger) dacă este necesar.

1. Setați șirul de conexiune al punctului final compatibil cu Event Hub în fișierul `local.settings.json` și folosiți cheia pentru acea intrare în fișierul `function.json` .

1. Folosiți aplicația Azurite ca emulator local de stocare

1. Rulați aplicația functions pentru a vă asigura că primește evenimente de la dispozitivul GPS. Asigurați-vă că dispozitivul IoT este și el pornit și trimite date GPS.

    ```output
    Python EventHub trigger processed an event: {"gps": {"lat": 47.73481, "lon": -122.25701}}
    ```

## Conturi Azure Storage

![Sigla Azure Storage](../../../../../translated_images/ro/azure-storage-logo.605c0f602c640d48.webp)

Azure Storage Accounts este un serviciu de stocare de uz general, care poate stoca date în mai multe moduri diferite. Puteți stoca date ca bloburi, în cozi, în tabele sau ca fișiere, toate în același timp.

### Stocare de bloburi

Cuvântul *blob* înseamnă obiecte binare mari, dar a devenit termenul folosit pentru orice date nestructurate. Puteți stoca orice fel de date în stocarea de bloburi, de la documente JSON care conțin date IoT până la fișiere imagine și video. Stocarea de bloburi folosește *containere*, numite compartimente, în care puteți stoca date, similar tabelelor dintr-o bază de date relațională. Aceste containere pot avea unul sau mai multe dosare în care să stocheze bloburi, iar fiecare dosar poate conține alte dosare, la fel ca fișierele stocate pe hard diskul computerului.

În această lecție, veți folosi stocarea de bloburi pentru a stoca date IoT.

✅ Cercetați: citiți despre [Azure Blob Storage](https://docs.microsoft.com/azure/storage/blobs/storage-blobs-overview?WT.mc_id=academic-17441-jabenn)

### Stocare de tabele

Stocarea de tabele vă permite să stocați date semistructurate. Stocarea de tabele este, de fapt, o bază de date NoSQL, așa că nu necesită definirea prealabilă a unui set de tabele, dar este concepută pentru a stoca date în unul sau mai multe tabele, cu chei unice care identifică fiecare rând.

✅ Cercetați: citiți despre [Azure Table Storage](https://docs.microsoft.com/azure/storage/tables/table-storage-overview?WT.mc_id=academic-17441-jabenn)

### Stocare de cozi

Stocarea de cozi vă permite să stocați într-o coadă mesaje cu o dimensiune de până la 64 KB. Puteți adăuga mesaje la capătul cozii și le puteți citi de la începutul acesteia. Cozile stochează mesajele pe termen nelimitat, atât timp cât mai există spațiu de stocare, permițând păstrarea mesajelor pe termen lung, apoi citirea lor atunci când este nevoie. De exemplu, dacă ați dori să rulați o activitate lunară de procesare a datelor GPS, ați putea adăuga datele într-o coadă în fiecare zi, timp de o lună, apoi, la sfârșitul lunii, ați putea procesa toate mesajele din coadă.

✅ Cercetați: citiți despre [Azure Queue Storage](https://docs.microsoft.com/azure/storage/queues/storage-queues-introduction?WT.mc_id=academic-17441-jabenn)

### Stocare de fișiere

Stocarea de fișiere înseamnă păstrarea fișierelor în cloud, iar orice aplicație sau dispozitiv se poate conecta folosind protocoale standard din industrie. Puteți scrie fișiere în stocarea de fișiere, apoi o puteți monta ca unitate pe PC sau Mac.

✅ Cercetați: citiți despre [Azure File Storage](https://docs.microsoft.com/azure/storage/files/storage-files-introduction?WT.mc_id=academic-17441-jabenn)

## Conectați codul fără server la stocare

Aplicația dvs. de funcții trebuie acum să se conecteze la stocarea de bloburi pentru a stoca mesajele din IoT Hub. Există 2 moduri de a face acest lucru:

* În codul funcției, conectați-vă la stocarea de bloburi folosind SDK-ul Python pentru stocarea de bloburi și scrieți datele ca bloburi
* Folosiți o legare de ieșire a funcției pentru a lega valoarea returnată de funcție la stocarea de bloburi și pentru a salva automat blobul

În această lecție, veți folosi SDK-ul Python pentru a vedea cum se interacționează cu stocarea de bloburi.

![Trimiterea datelor GPS de telemetrie de la un dispozitiv IoT la IoT Hub, apoi la Azure Functions printr-un declanșator de hub de evenimente, iar apoi salvarea lor în stocarea de bloburi](../../../../../translated_images/ro/save-telemetry-to-storage-from-functions.ed3b1820980097f1.webp)

Datele vor fi salvate ca blob JSON în următorul format:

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

### Sarcină - conectați codul fără server la stocare

1. Creați un cont Azure Storage. Dați-i un nume precum `gps<your name>`.

    > ⚠️ Dacă este necesar, puteți consulta [instrucțiunile pentru crearea unui cont de stocare din proiectul 2, lecția 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---create-the-cloud-resources)  .

    Dacă mai aveți contul de stocare din proiectul anterior, îl puteți reutiliza.

    > 💁 Veți putea folosi același cont de stocare pentru a vă implementa aplicația Azure Functions mai târziu în această lecție.

1. Rulați următoarea comandă pentru a obține șirul de conexiune pentru contul de stocare:

    ```sh
    az storage account show-connection-string --output table \
                                              --name <storage_name>
    ```

    Înlocuiți `<storage_name>` cu numele contului de stocare creat la pasul anterior.

1. Adăugați o intrare nouă în fișierul `local.settings.json` pentru șirul de conexiune al contului de stocare, folosind valoarea de la pasul anterior. Denumiți-o `STORAGE_CONNECTION_STRING`

1. Adăugați următoarele în fișierul `requirements.txt` pentru a instala pachetele Pip Azure Storage:

    ```sh
    azure-storage-blob
    ```

    Instalați pachetele din acest fișier în mediul virtual.

    > If you get an error, then upgrade your Pip version in your virtual environment to the latest version with the following command, then try again:
    >
    > ```sh
    > pip install --upgrade pip
    > ```

1. În fișierul `__init__.py` pentru `iot-hub-trigger`, adăugați următoarele instrucțiuni de import:

    ```python
    import json
    import os
    import uuid
    from azure.storage.blob import BlobServiceClient, PublicAccess
    ```

    Modulul `json` va fi folosit pentru a citi și scrie JSON, modulul `os` va fi folosit pentru a citi șirul de conexiune, iar modulul `uuid` va fi folosit pentru a genera un ID unic pentru citirea GPS.

    The `azure.storage.blob` package contains the Python SDK to work with blob storage.

1. Înaintea metodei `main` , adăugați următoarea funcție auxiliară:

    ```python
    def get_or_create_container(name):
        connection_str = os.environ['STORAGE_CONNECTION_STRING']
        blob_service_client = BlobServiceClient.from_connection_string(connection_str)
    
        for container in blob_service_client.list_containers():
            if container.name == name:
                return blob_service_client.get_container_client(container.name)
        
        return blob_service_client.create_container(name, public_access=PublicAccess.Container)
    ```

    SDK-ul Python pentru bloburi nu are o metodă auxiliară pentru a crea un container dacă acesta nu există. Acest cod va încărca șirul de conexiune din fișierul `local.settings.json` fișier (sau din Application Settings, după implementarea în cloud), apoi va crea un obiect de tip `BlobServiceClient` din această clasă pentru a interacționa cu contul de stocare a bloburilor. Apoi parcurge toate containerele contului de stocare a bloburilor, căutând unul cu numele furnizat. Dacă găsește unul, va returna o instanță a clasei `ContainerClient` care poate interacționa cu containerul pentru a crea bloburi. Dacă nu găsește unul, containerul este creat, iar clientul pentru noul container este returnat.

    When the new container is created, public access is granted to query the blobs in the container. This will be used in the next lesson to visualize the GPS data on a map.

1. Spre deosebire de cazul umidității solului, cu acest cod vrem să stocăm fiecare eveniment, așa că adăugați următorul cod în interiorul buclei `for event in events:` din funcția `main` , sub instrucțiunea `logging` :

    ```python
    device_id = event.iothub_metadata['connection-device-id']
    blob_name = f'{device_id}/{str(uuid.uuid1())}.json'
    ```

    Acest cod obține ID-ul dispozitivului din metadatele evenimentului, apoi îl folosește pentru a crea un nume de blob. Bloburile pot fi stocate în dosare, iar ID-ul dispozitivului va fi folosit ca nume al dosarului, astfel încât fiecare dispozitiv să aibă toate evenimentele GPS într-un singur dosar. Numele blobului este format din acest dosar, urmat de numele unui document, separate prin bare oblice, la fel ca în căile Linux și macOS (și Windows, deși Windows folosește bare oblice inversate). Numele documentului este un ID unic generat folosind modulul Python `uuid` , cu tipul de fișier `json`.

    For example, for the `gps-sensor` device ID, the blob name might be `gps-sensor/a9487ac2-b9cf-11eb-b5cd-1e00621e3648.json`.

1. Adăugați codul următor mai jos:

    ```python
    container_client = get_or_create_container('gps-data')
    blob = container_client.get_blob_client(blob_name)
    ```

    Acest cod obține clientul containerului folosind clasa auxiliară `get_or_create_container` , apoi obține un obiect client blob folosind numele blobului. Acești clienți blob pot face referire la bloburi existente sau, ca în acest caz, la un blob nou.

1. Adăugați codul următor după acesta:

    ```python
    event_body = json.loads(event.get_body().decode('utf-8'))
    blob_body = {
        'device_id' : device_id,
        'timestamp' : event.iothub_metadata['enqueuedtime'],
        'gps': event_body['gps']
    }
    ```

    Acest cod construiește corpul blobului care va fi scris în stocarea de bloburi. Este un document JSON care conține ID-ul dispozitivului, ora la care telemetria a fost trimisă la IoT Hub și coordonatele GPS din telemetrie.

    > 💁 It is important to use the enqueued time of the message as opposed to the current time to get the time that the message was sent. It could be sitting on the hub for a while before being picked up if the Functions App is not running.

1. Adăugați următorul cod sub acesta:

    ```python
    logging.info(f'Writing blob to {blob_name} - {blob_body}')
    blob.upload_blob(json.dumps(blob_body).encode('utf-8'))
    ```

    Acest cod înregistrează faptul că un blob urmează să fie scris, împreună cu detaliile acestuia, apoi încarcă corpul blobului ca și conținut al noului blob.

1. Rulați aplicația Functions. În rezultat, veți vedea că se scriu bloburi pentru toate evenimentele GPS:

    ```output
    [2021-05-21T01:31:14.325Z] Python EventHub trigger processed an event: {"gps": {"lat": 47.73092, "lon": -122.26206}}
    ...
    [2021-05-21T01:31:14.351Z] Writing blob to gps-sensor/4b6089fe-ba8d-11eb-bc7b-1e00621e3648.json - {'device_id': 'gps-sensor', 'timestamp': '2021-05-21T00:57:53.878Z', 'gps': {'lat': 47.73092, 'lon': -122.26206}}
    ```

    > 💁 Asigurați-vă că nu rulați în același timp monitorul de evenimente IoT Hub.

> 💁 Puteți găsi acest cod în dosarul [code/functions](../../../../../3-transport/lessons/2-store-location-data/code/functions) .

### Sarcină - verificați bloburile încărcate

1. Pentru a vedea bloburile create, puteți folosi fie [Azure Storage Explorer](https://azure.microsoft.com/features/storage-explorer/?WT.mc_id=academic-17441-jabenn), un instrument gratuit care vă permite să vizualizați și să gestionați conturile de stocare, fie CLI-ul.

    1. Pentru a folosi CLI-ul, mai întâi aveți nevoie de o cheie de cont. Rulați următoarea comandă pentru a obține această cheie:

        ```sh
        az storage account keys list --output table \
                                     --account-name <storage_name>
        ```

        Înlocuiți `<storage_name>` cu numele contului de stocare.

        Copy the value of `key1`.

    1. Run the following command to list the blobs in the container:

        ```sh
        az storage blob list --container-name gps-data \
                             --output table \
                             --account-name <storage_name> \
                             --account-key <key1>
        ```

        Înlocuiți `<storage_name>` cu numele contului de stocare, iar `<key1>` cu valoarea lui `key1` pe care ați copiat-o la pasul anterior.

        This will list out all the blobs in the container:

        ```output
        Name                                                  Blob Type    Blob Tier    Length    Content Type              Last Modified              Snapshot
        ----------------------------------------------------  -----------  -----------  --------  ------------------------  -------------------------  ----------
        gps-sensor/1810d55e-b9cf-11eb-9f5b-1e00621e3648.json  BlockBlob    Hot          45        application/octet-stream  2021-05-21T00:54:27+00:00
        gps-sensor/18293e46-b9cf-11eb-9f5b-1e00621e3648.json  BlockBlob    Hot          45        application/octet-stream  2021-05-21T00:54:28+00:00
        gps-sensor/1844549c-b9cf-11eb-9f5b-1e00621e3648.json  BlockBlob    Hot          45        application/octet-stream  2021-05-21T00:54:28+00:00
        gps-sensor/1894d714-b9cf-11eb-9f5b-1e00621e3648.json  BlockBlob    Hot          45        application/octet-stream  2021-05-21T00:54:28+00:00
        ```

    1. Descărcați unul dintre bloburi folosind următoarea comandă:

        ```sh
        az storage blob download --container-name gps-data \
                                 --account-name <storage_name> \
                                 --account-key <key1> \
                                 --name <blob_name> \
                                 --file <file_name>
        ```

        Înlocuiți `<storage_name>` cu numele contului de stocare, iar `<key1>` cu valoarea lui `key1` pe care ați copiat-o la pasul anterior.

        Replace `<blob_name>` with the full name from the `Name` column of the output of the last step, including the folder name. Replace `<file_name>` with the name of a local file to save the blob to.

    Once downloaded, you can open the JSON file in VS Code, and you will see the blob containing the GPS location details:

    ```json
    {"device_id": "gps-sensor", "timestamp": "2021-05-21T00:57:53.878Z", "gps": {"lat": 47.73092, "lon": -122.26206}}
    ```

### Sarcină - implementați aplicația Functions în cloud

Acum că aplicația Function funcționează, o puteți implementa în cloud.

1. Creați o aplicație Azure Functions nouă, folosind contul de stocare creat anterior. Dați-i un nume precum `gps-sensor-` și adăugați la sfârșit un identificator unic, cum ar fi câteva cuvinte alese la întâmplare sau numele dvs.

    > ⚠️ Dacă este necesar, puteți consulta [instrucțiunile pentru crearea unei aplicații Functions din proiectul 2, lecția 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---create-the-cloud-resources) .

1. Încărcați valorile `IOT_HUB_CONNECTION_STRING` și `STORAGE_CONNECTION_STRING` în Application Settings

    > ⚠️ Dacă este necesar, puteți consulta [instrucțiunile pentru încărcarea Application Settings din proiectul 2, lecția 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---upload-your-application-settings) .

1. Implementați aplicația Functions locală în cloud.

    > ⚠️ Dacă este necesar, puteți consulta [instrucțiunile pentru implementarea aplicației Functions din proiectul 2, lecția 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---deploy-your-functions-app-to-the-cloud) .

---

## 🚀 Provocare

Datele GPS nu sunt perfect precise, iar locațiile detectate pot avea o abatere de câțiva metri sau chiar mai mult, în special în tuneluri și în zonele cu clădiri înalte.

Gândiți-vă cum ar putea navigația prin satelit să depășească această problemă. Ce date are sistemul dvs. de navigație prin satelit care i-ar permite să facă predicții mai bune despre locația dvs.?

## Chestionar de după lecție

[Chestionar de după lecție](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/24)

## Recapitulare și studiu individual

* Citiți despre datele structurate pe pagina [Model de date de pe Wikipedia](https://wikipedia.org/wiki/Data_model)
* Citiți despre datele semistructurate pe pagina [Date semistructurate de pe Wikipedia](https://wikipedia.org/wiki/Semi-structured_data)
* Citiți despre datele nestructurate pe pagina [Date nestructurate de pe Wikipedia](https://wikipedia.org/wiki/Unstructured_data)
* Citiți mai multe despre Azure Storage și diferitele tipuri de stocare în [documentația Azure Storage](https://docs.microsoft.com/azure/storage/?WT.mc_id=academic-17441-jabenn)

## Temă

[Investigați legările funcțiilor](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Declinare a responsabilității**:
Acest document a fost tradus folosind serviciul de traducere AI [Co-op Translator](https://github.com/Azure/co-op-translator). În timp ce ne străduim pentru acuratețe, vă rugăm să rețineți că traducerile automate pot conține erori sau inexactități. Documentul original în limba sa nativă trebuie considerat sursa autorizată. Pentru informații critice, se recomandă traducerea profesională realizată de un om. Nu ne asumăm responsabilitatea pentru eventualele neînțelegeri sau interpretări greșite care decurg din utilizarea acestei traduceri.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->