# Conectează-ți dispozitivul la Internet

![O prezentare de ansamblu a lecției sub formă de schiță](../../../../../translated_images/ro/lesson-4.7344e074ea68fa54.webp)

> Schiță realizată de [Nitya Narasimhan](https://github.com/nitya). Fă clic pe imagine pentru o versiune mai mare.

Această lecție a fost predată în cadrul seriei [Hello IoT](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) de la [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn). Lecția a fost predată în două videoclipuri: o lecție de o oră și o oră de consultații, în care s-au aprofundat anumite părți ale lecției și s-a răspuns la întrebări.

[![Lecția 4: Conectează-ți dispozitivul la Internet](https://img.youtube.com/vi/O4dd172mZhs/0.jpg)](https://youtu.be/O4dd172mZhs)

[![Lecția 4: Conectează-ți dispozitivul la Internet — sesiune de consultații](https://img.youtube.com/vi/j-cVCzRDE2Q/0.jpg)](https://youtu.be/j-cVCzRDE2Q)

> 🎥 Fă clic pe imaginile de mai sus pentru a viziona videoclipurile

## Test înainte de lecție

[Test înainte de lecție](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/7)

## Introducere

Litera **I** din IoT înseamnă **Internet** — conectivitatea și serviciile cloud care activează multe dintre funcțiile dispozitivelor IoT, de la colectarea măsurătorilor de la senzorii conectați la dispozitiv până la trimiterea mesajelor pentru controlul actuatoarelor. De obicei, dispozitivele IoT se conectează la un singur serviciu IoT cloud folosind un protocol de comunicații standard, iar serviciul respectiv este conectat la restul aplicației tale IoT, de la servicii AI care iau decizii inteligente pe baza datelor tale până la aplicații web pentru control sau raportare.

> 🎓 Datele colectate de la senzori și trimise în cloud se numesc telemetrie.

Dispozitivele IoT pot primi mesaje din cloud. Adesea, mesajele conțin comenzi — adică instrucțiuni pentru efectuarea unei acțiuni, fie la nivel intern (cum ar fi repornirea sau actualizarea firmware-ului)fie folosind un actuator (cum ar fi aprinderea unei lumini).

Această lecție prezintă câteva dintre protocoalele de comunicații pe care dispozitivele IoT le pot folosi pentru a se conecta la cloud, precum și tipurile de date pe care le pot trimite sau primi. Vei lucra practic și cu acestea, adăugând control prin Internet la lumina ta de veghe și mutând logica de control a LED-ului în cod de „server” care rulează local.

În această lecție vom aborda:

* [Protocoale de comunicații](#communication-protocols)
* [Transportul telemetriei prin cozi de mesaje (MQTT)](#message-queueing-telemetry-transport-mqtt)
* [Telemetrie](#telemetry)
* [Comenzi](#commands)

## Protocoale de comunicații

Există mai multe protocoale de comunicații populare pe care dispozitivele IoT le folosesc pentru a comunica prin Internet. Cele mai populare se bazează pe mesageria de tip publicare/abonare, prin intermediul unui broker. Dispozitivele IoT se conectează la broker, publică date de telemetrie și se abonează la comenzi. Serviciile cloud se conectează, de asemenea, la broker, se abonează la toate mesajele de telemetrie și publică comenzi fie către dispozitive specifice, fie către grupuri de dispozitive.

![Dispozitivele IoT se conectează la un broker, publică date de telemetrie și se abonează la comenzi. Serviciile cloud se conectează la broker, se abonează la toate datele de telemetrie și trimit comenzi către dispozitive specifice.](../../../../../translated_images/ro/pub-sub.7c7ed43fe9fd15d4.webp)

MQTT este cel mai popular protocol de comunicații pentru dispozitivele IoT și este prezentat în această lecție. Alte protocoale includ AMQP și HTTP/HTTPS.

## Transportul telemetriei prin cozi de mesaje (MQTT)

[MQTT](http://mqtt.org) este un protocol de mesagerie ușor, cu standard deschis, care poate trimite mesaje între dispozitive. A fost proiectat în 1999 pentru monitorizarea conductelor de petrol, apoi a fost publicat ca standard deschis 15 ani mai târziu de IBM.

MQTT are un singur broker și mai mulți clienți. Toți clienții se conectează la broker, iar acesta direcționează mesajele către clienții relevanți. Mesajele sunt direcționate folosind subiecte cu nume, în loc să fie trimise direct unui anumit client. Un client poate publica într-un subiect, iar toți clienții abonați la acel subiect vor primi mesajul.

![Dispozitiv IoT care publică date de telemetrie pe subiectul /de telemetrie, iar serviciul cloud se abonează la acel subiect](../../../../../translated_images/ro/mqtt.cbf7f21d9adc3e17.webp)

✅ Fă puțină cercetare. Dacă ai multe dispozitive IoT, cum te poți asigura că brokerul tău MQTT poate gestiona toate mesajele?

### Conectează-ți dispozitivul IoT la MQTT

Primul pas pentru a adăuga control prin Internet la lumina ta de veghe este conectarea acesteia la un broker MQTT.

#### Sarcină

Conectează-ți dispozitivul la un broker MQTT.

În această parte a lecției, îți vei conecta lumina de veghe IoT la Internet, pentru a permite controlul acesteia de la distanță. Mai târziu, în această lecție, dispozitivul tău IoT va trimite prin MQTT un mesaj de telemetrie cu nivelul de lumină către un broker MQTT public, unde va fi preluat de un cod de server pe care îl vei scrie. Acest cod va verifica nivelul de lumină și va trimite un mesaj de comandă dispozitivului, cerându-i să aprindă sau să stingă LED-ul.

Un posibil caz de utilizare reală pentru o astfel de configurație ar fi colectarea datelor de la mai mulți senzori de lumină înainte de a decide aprinderea luminilor într-un loc cu multe corpuri de iluminat, cum ar fi un stadion. Astfel, luminile nu s-ar aprinde dacă norii sau o pasăre ar acoperi un singur senzor, dar ceilalți senzori ar detecta suficientă lumină.

✅ În ce alte situații ar trebui evaluate datele de la mai mulți senzori înainte de a trimite comenzi?

În loc să te ocupi de complexitatea configurării unui broker MQTT ca parte a acestei sarcini, poți folosi un server public de testare care rulează [Eclipse Mosquitto](https://www.mosquitto.org), un broker MQTT cu sursă deschisă. Acest broker de testare este disponibil public la [test.mosquitto.org](https://test.mosquitto.org)și nu necesită crearea unui cont, ceea ce îl face un instrument excelent pentru testarea clienților și serverelor MQTT.

> 💁 Acest broker de testare este public și nesecurizat. Oricine ar putea asculta ce publici, așa că nu ar trebui folosit cu date care trebuie păstrate private

![Diagramă a sarcinii care arată citirea și verificarea nivelurilor de lumină, precum și controlul LED-ului](../../../../../translated_images/ro/assignment-1-internet-flow.3256feab5f052fd2.webp)

Urmează pasul corespunzător de mai jos pentru a-ți conecta dispozitivul la brokerul MQTT:

* [Arduino — Wio Terminal](wio-terminal-mqtt.md)
* [Computer cu o singură placă — Raspberry Pi/Dispozitiv IoT virtual](single-board-computer-mqtt.md)

### O analiză mai aprofundată a MQTT

Subiectele pot avea o structură ierarhică, iar clienții se pot abona la diferite niveluri ale ierarhiei folosind caractere joker. De exemplu, poți trimite mesaje de telemetrie despre temperatură pe subiectul `/telemetry/temperature` și mesaje despre umiditate pe subiectul `/telemetry/humidity` apoi, în aplicația ta cloud, te poți abona la subiectul `/telemetry/*` pentru a primi atât mesajele de telemetrie despre temperatură, cât și pe cele despre umiditate.

Mesajele pot fi trimise cu un nivel de calitate a serviciului (QoS), care determină garanția privind primirea mesajului.

* Cel mult o dată — mesajul este trimis o singură dată, iar clientul și brokerul nu iau măsuri suplimentare pentru a confirma livrarea (transmitere fără confirmare).
* Cel puțin o dată — expeditorul retrimite mesajul de mai multe ori până când primește confirmarea (livrare confirmată).
* Exact o dată — expeditorul și destinatarul efectuează o sincronizare în doi pași pentru a se asigura că se primește o singură copie a mesajului (livrare garantată).

✅ În ce situații ar putea fi necesar un mesaj cu livrare garantată în locul unuia transmis fără confirmare?

Deși numele este Transportul telemetriei prin cozi de mesaje (inițialele din MQTT), acesta nu acceptă de fapt cozile de mesaje. Asta înseamnă că, dacă un client se deconectează și apoi se reconectează, nu va primi mesajele trimise în timpul deconectării, cu excepția mesajelor a căror procesare o începuse deja folosind mecanismul QoS. Mesajele pot avea activat un indicator de păstrare. Dacă acesta este activat, brokerul MQTT va stoca ultimul mesaj trimis pe un subiect cu acest indicator și îl va trimite oricărui client care se abonează ulterior la subiect. Astfel, clienții vor primi întotdeauna cel mai recent mesaj.

MQTT acceptă și o funcție de menținere a conexiunii active, care verifică dacă aceasta este încă funcțională în perioadele lungi dintre mesaje.

> 🦟 [Mosquitto de la Eclipse Foundation](https://mosquitto.org) oferă un broker MQTT gratuit pe care îl poți rula singur pentru a experimenta cu MQTT, precum și un broker MQTT public pe care îl poți folosi pentru a-ți testa codul, găzduit la [test.mosquitto.org](https://test.mosquitto.org).

Conexiunile MQTT pot fi publice și deschise sau criptate și securizate folosind nume de utilizator și parole ori certificate.

> 💁 MQTT comunică prin TCP/IP, același protocol de rețea de bază ca HTTP, dar pe un alt port. Poți folosi și MQTT prin websockets pentru a comunica cu aplicații web care rulează într-un browser sau în situații în care firewallurile ori alte reguli de rețea blochează conexiunile MQTT standard.

## Telemetrie

Cuvântul telemetrie provine din rădăcini grecești care înseamnă „a măsura de la distanță”. Telemetria constă în colectarea datelor de la senzori și trimiterea acestora în cloud.

> 💁 Unul dintre primele dispozitive de telemetrie a fost inventat în Franța în 1874 și transmitea în timp real date despre vreme și grosimea zăpezii de pe Mont Blanc la Paris. Folosea fire fizice, deoarece tehnologiile wireless nu erau disponibile la acea vreme.

Să revenim la exemplul termostatului inteligent din Lecția 1.

![Un termostat conectat la Internet, care folosește mai mulți senzori de cameră](../../../../../translated_images/ro/telemetry.21e5d8b97649d2eb.webp)

Termostatul are senzori de temperatură pentru colectarea datelor de telemetrie. Cel mai probabil, are un senzor de temperatură încorporat și se poate conecta la mai mulți senzori de temperatură externi printr-un protocol wireless precum [Bluetooth Low Energy](https://wikipedia.org/wiki/Bluetooth_Low_Energy) (BLE).

Un exemplu de date de telemetrie pe care le-ar trimite ar putea fi:

| Nume | Valoare | Descriere |
| ---- | ----- | ----------- |
| `thermostat_temperature` | 18 °C | Temperatura măsurată de senzorul de temperatură încorporat în termostat |
| `livingroom_temperature` | 19 °C | Temperatura măsurată de un senzor de temperatură la distanță, căruia i s-a dat numele `livingroom` pentru a identifica încăperea în care se află |
| `bedroom_temperature` | 21 °C | Temperatura măsurată de un senzor de temperatură la distanță, căruia i s-a dat numele `bedroom` pentru a identifica încăperea în care se află |

Serviciul cloud poate apoi folosi aceste date de telemetrie pentru a decide ce comenzi să trimită pentru a controla încălzirea.

### Trimite date de telemetrie de pe dispozitivul tău IoT

Următorul pas pentru a adăuga control prin Internet la lumina ta de veghe este trimiterea datelor de telemetrie privind nivelul de lumină către brokerul MQTT, pe un subiect de telemetrie.

#### Sarcină — trimite date de telemetrie de pe dispozitivul tău IoT

Trimite date de telemetrie privind nivelul de lumină către brokerul MQTT.

Datele sunt trimise codificate ca JSON — prescurtare de la JavaScript Object Notation, un standard pentru codificarea datelor în text folosind perechi/cheie-valoare.

✅ Dacă nu ai mai întâlnit JSON, poți afla mai multe despre acesta în [documentația JSON.org](https://www.json.org/).

Urmează pasul corespunzător de mai jos pentru a trimite date de telemetrie de pe dispozitivul tău către brokerul MQTT:

* [Arduino — Wio Terminal](wio-terminal-telemetry.md)
* [Computer cu o singură placă — Raspberry Pi/Dispozitiv IoT virtual](single-board-computer-telemetry.md)

### Primește date de telemetrie de la brokerul MQTT

Nu are rost să trimiți date de telemetrie dacă nu există nimic la celălalt capăt care să le asculte. Cineva trebuie să asculte datele de telemetrie despre nivelul de lumină pentru a le procesa. Acest cod de „server” este genul de cod pe care îl vei implementa într-un serviciu cloud ca parte a unei aplicații IoT mai mari, dar aici îl vei rula local pe computerul tău (sau pe Pi, dacă scrii codul direct acolo). Codul de server constă într-o aplicație Python care ascultă prin MQTT mesajele de telemetrie cu nivelurile de lumină. Mai târziu, în această lecție, îl vei face să răspundă cu un mesaj de comandă care conține instrucțiuni pentru aprinderea sau stingerea LED-ului.

✅ Fă puțină cercetare: Ce se întâmplă cu mesajele MQTT dacă nu există niciun ascultător?

#### Instalează Python și VS Code

Dacă nu ai Python și VS Code instalate local, va trebui să le instalezi pe amândouă pentru a scrie codul serverului. Dacă folosești un dispozitiv IoT virtual sau lucrezi pe Raspberry Pi, poți sări peste acest pas, deoarece ar trebui să fie deja instalate și configurate.

##### Sarcină — instalează Python și VS Code

Instalează Python și VS Code.

1. Instalează Python. Consultă [pagina de descărcare Python](https://www.python.org/downloads/) pentru instrucțiuni privind instalarea celei mai recente versiuni de Python.

1. Instalează Visual Studio Code (VS Code). Acesta este editorul pe care îl vei folosi pentru a scrie codul dispozitivului virtual în Python. Consultă [documentația VS Code](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) pentru instrucțiuni privind instalarea VS Code.

    > 💁 Poți folosi orice IDE sau editor Python preferi pentru aceste lecții, însă instrucțiunile din lecții se bazează pe utilizarea VS Code.

1. Instalează extensia Pylance pentru VS Code. Aceasta este o extensie pentru VS Code care oferă suport pentru limbajul Python. Consultă [documentația extensiei Pylance](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) pentru instrucțiuni privind instalarea acestei extensii în VS Code.

#### Configurează un mediu virtual Python

Una dintre funcțiile puternice ale Python este posibilitatea de a instala [pachete pip](https://pypi.org) — pachete de cod scrise de alte persoane și publicate pe Internet. Poți instala un pachet pip pe computer cu o singură comandă, apoi îl poți folosi în codul tău. Vei folosi pip pentru a instala un pachet care permite comunicarea prin MQTT.

În mod implicit, atunci când instalezi un pachet, acesta este disponibil peste tot pe computerul tău, ceea ce poate duce la probleme legate de versiunile pachetelor — de exemplu, o aplicație poate depinde de o versiune a unui pachet care nu mai funcționează după ce instalezi o versiune nouă pentru o altă aplicație. Pentru a evita această problemă, poți folosi un [mediu virtual Python](https://docs.python.org/3/library/venv.html), adică o copie a Python într-un folder dedicat; pachetele pip pe care le instalezi vor fi instalate doar în acel folder.

##### Sarcină — configurarea unui mediu virtual Python

Configurează un mediu virtual Python și instalează pachetele pip pentru MQTT.

1. În terminal sau în linia de comandă, rulează următoarea comandă într-o locație aleasă de tine pentru a crea și a accesa un director nou:

    ```sh
    mkdir nightlight-server
    cd nightlight-server
    ```

1. Acum rulează următoarea comandă pentru a crea un mediu virtual în folderul `.venv` folder

    ```sh
    python3 -m venv .venv
    ```

    > 💁 Trebuie să apelezi explicit `python3` pentru a crea mediul virtual, în cazul în care ai instalat Python 2 pe lângă Python 3 (cea mai recentă versiune). Dacă ai instalat Python2, atunci apelarea `python` va folosi Python 2 în loc de Python 3

1. Activează mediul virtual:

    * Pe Windows:
        * Dacă folosești Command Prompt sau Command Prompt din Windows Terminal, rulează:

            ```cmd
            .venv\Scripts\activate.bat
            ```

        * Dacă folosești PowerShell, rulează:

            ```powershell
            .\.venv\Scripts\Activate.ps1
            ```

    * Pe macOS sau Linux, rulează:

        ```cmd
        source ./.venv/bin/activate
        ```

    > 💁 Aceste comenzi trebuie rulate din aceeași locație în care ai rulat comanda de creare a mediului virtual. Nu va trebui niciodată să accesezi folderul `.venv` ; trebuie să rulezi întotdeauna comanda de activare și orice comandă pentru instalarea pachetelor sau rularea codului din folderul în care te aflai când ai creat mediul virtual.

1. După ce mediul virtual este activat, comanda implicită `python` va rula versiunea de Python folosită la crearea mediului virtual. Rulează următoarea comandă pentru a afla versiunea:

    ```sh
    python --version
    ```

    Rezultatul va fi asemănător cu următorul:

    ```output
    (.venv) ➜  nightlight-server python --version
    Python 3.9.1
    ```

    > 💁 Folosește o versiune de Python care este încă acceptată. Paho-MQTT 2 necesită Python 3.7 sau o versiune mai nouă. Dacă versiunea ta de Python este prea veche, instalează o versiune acceptată și recreează acest mediu virtual.

1. Rulează următoarele comenzi pentru a instala pachetul pip pentru [Paho-MQTT](https://pypi.org/project/paho-mqtt/), o bibliotecă MQTT populară.

    ```sh
    pip install "paho-mqtt>=2.1,<3"
    ```

    Acest pachet pip va fi instalat doar în mediul virtual și nu va fi disponibil în afara acestuia.

#### Scrierea codului serverului

Acum poți scrie codul serverului în Python.

##### Sarcină — scrierea codului serverului

Scrie codul serverului.

1. În terminal sau în linia de comandă, rulează următoarea comandă în mediul virtual pentru a crea un fișier Python numit `app.py`:

    * În Windows, rulează:

        ```cmd
        type nul > app.py
        ```

    * Pe macOS sau Linux, rulează:

        ```cmd
        touch app.py
        ```

1. Deschide folderul curent în VS Code:

    ```sh
    code .
    ```

1. La pornire, VS Code va activa mediul virtual Python. Acest lucru va fi afișat în bara de stare din partea de jos:

    ![VS Code afișând mediul virtual selectat](../../../../../translated_images/ro/vscode-virtual-env.8ba42e04c3d533cf.webp)

1. Dacă terminalul VS Code era deja pornit când ai lansat VS Code, mediul virtual nu va fi activat în el. Cel mai simplu este să închizi terminalul folosind butonul **Închide instanța activă a terminalului** :

    ![Butonul „Închide instanța activă a terminalului” din VS Code](../../../../../translated_images/ro/vscode-kill-terminal.1cc4de7c6f25ee08.webp)

1. Deschide un terminal nou în VS Code selectând *Terminal -> Terminal nou sau apăsând `` CTRL+` ``. Noul terminal va încărca mediul virtual, iar apelul de activare va apărea în terminal. Numele mediului virtual (`.venv`) va apărea și în prompt:

    ```output
    ➜  nightlight-server source .venv/bin/activate
    (.venv) ➜  nightlight 
    ```

1. Deschide fișierul `app.py` din exploratorul VS Code și adaugă următorul cod:

    ```python
    import json
    import time
    
    import paho.mqtt.client as mqtt
    
    id = '<ID>'
    
    client_telemetry_topic = id + '/telemetry'
    client_name = id + 'nightlight_server'
    
    mqtt_client = mqtt.Client(mqtt.CallbackAPIVersion.VERSION2, client_id=client_name)
    mqtt_client.connect('test.mosquitto.org')
    
    mqtt_client.loop_start()
    
    def handle_telemetry(client, userdata, message):
        payload = json.loads(message.payload.decode())
        print("Message received:", payload)
    
    mqtt_client.subscribe(client_telemetry_topic)
    mqtt_client.on_message = handle_telemetry
    
    while True:
        time.sleep(2)
    ```

    Înlocuiește `<ID>` de pe linia 6 cu ID-ul unic pe care l-ai folosit la crearea codului dispozitivului.

    ⚠️ This **must** be the same ID that you used on your device, or the server code won't subscribe or publish to the right topic.

    This code creates an MQTT client with a unique name using Paho's version 2 callback API, and connects to the *test.mosquitto.org* broker. The `client_id` keyword keeps the client name separate from the callback API version. It then starts a processing loop that runs on a background thread listening for messages on any subscribed topics.

    The client then subscribes to messages on the telemetry topic, and defines a function that is called when a message is received. When a telemetry message is received, the `handle_telemetry` function is called, printing the message received to the console.

    Finally an infinite loop keeps the application running. The MQTT client is listening to messages on a background thread and runs all the time the main application is running.

1. Din terminalul VS Code, rulează următoarea comandă pentru a porni aplicația Python:

    ```sh
    python app.py
    ```

    Aplicația va începe să asculte mesajele de la dispozitivul IoT.

1. Asigură-te că dispozitivul funcționează și trimite mesaje de telemetrie. Modifică nivelurile de lumină detectate de dispozitivul fizic sau virtual. Mesajele recepționate vor fi afișate în terminal.

    ```output
    (.venv) ➜  nightlight-server python app.py
    Message received: {'light': 0}
    Message received: {'light': 400}
    ```

    Fișierul app.py din mediul virtual nightlight trebuie să ruleze pentru ca fișierul app.py din mediul virtual nightlight-server să poată primi mesajele trimise.

> 💁 Poți găsi acest cod în folderul [code-server/server](../../../../../1-getting-started/lessons/4-connect-internet/code-server/server) .

### Cât de des trebuie trimisă telemetria?

Un aspect important al telemetriei este frecvența cu care trebuie măsurate și trimise datele. Răspunsul este: depinde. Dacă măsori des, poți reacționa mai rapid la schimbările măsurătorilor, dar folosești mai multă energie și lățime de bandă, generezi mai multe date și ai nevoie de mai multe resurse cloud pentru a le procesa. Trebuie să măsori suficient de des, dar nu prea des.

În cazul unui termostat, măsurarea la câteva minute este probabil mai mult decât suficientă, deoarece temperatura nu se schimbă atât de des. Dacă măsori doar o dată pe zi, ai putea ajunge să-ți încălzești casa pentru temperaturile nocturne în mijlocul unei zile însorite; pe de altă parte, dacă măsori în fiecare secundă, vei avea mii de măsurători de temperatură duplicate și inutile, care vor consuma viteza și lățimea de bandă de internet ale utilizatorilor (— o problemă pentru cei cu abonamente cu lățime de bandă limitată), vor consuma mai multă energie, ceea ce poate fi o problemă pentru dispozitivele alimentate cu baterii, precum senzorii la distanță, și vor crește costul resurselor de calcul în cloud ale furnizorului pentru procesarea și stocarea lor.

Dacă monitorizezi datele unei utilaje dintr-o fabrică, a cărei defectare ar putea provoca daune catastrofale și pierderi de milioane de dolari, poate fi necesară măsurarea de mai multe ori pe secundă. Este mai bine să irosești lățime de bandă decât să ratezi date de telemetrie care indică faptul că o mașină trebuie oprită și reparată înainte să se defecteze.

> 💁 În această situație, ai putea lua în considerare folosirea unui dispozitiv edge pentru a procesa mai întâi telemetria și a reduce dependența de internet.

### Pierderea conectivității

Conexiunile la internet pot fi nesigure, iar întreruperile sunt frecvente. Ce ar trebui să facă un dispozitiv IoT în astfel de situații — să piardă datele sau să le stocheze până la restabilirea conectivității? Și de data aceasta, răspunsul este: depinde.

În cazul unui termostat, datele pot fi probabil eliminate imediat ce se efectuează o nouă măsurare a temperaturii. Sistemului de încălzire nu-i pasă că acum 20 de minute temperatura era de 20,5°C, dacă acum este de 19°C; temperatura actuală determină dacă încălzirea trebuie pornită sau oprită.

În cazul utilajelor, poate vrei să păstrezi datele, mai ales dacă sunt folosite pentru identificarea tendințelor. Există modele de învățare automată care pot detecta anomalii în fluxurile de date analizând datele dintr-o perioadă definită (cum ar fi ultima oră) și identificând datele anormale. Această metodă este folosită adesea pentru mentenanța predictivă, căutând indicii că ceva s-ar putea defecta în curând, astfel încât să poți repara sau înlocui acel lucru înainte să se întâmple. Poate vrei ca fiecare fragment de telemetrie al unei mașini să fie trimis pentru a putea fi procesat în vederea detectării anomaliilor; astfel, de îndată ce dispozitivul IoT se reconectează, va trimite toată telemetria generată în timpul întreruperii internetului.

Proiectanții dispozitivelor IoT ar trebui să ia în considerare și dacă dispozitivul IoT poate fi folosit în timpul unei întreruperi a internetului sau al pierderii semnalului din cauza locației. Un termostat inteligent ar trebui să poată lua unele decizii limitate pentru controlul încălzirii dacă nu poate trimite telemetrie către cloud din cauza unei întreruperi.

[![Acest Ferrari a devenit inutilizabil deoarece cineva a încercat să-l actualizeze într-un loc subteran, unde nu există semnal mobil](../../../../../translated_images/ro/bricked-car.dc38f8efadc6c59d.webp)](https://twitter.com/internetofshit/status/1315736960082808832)

Pentru ca MQTT să gestioneze pierderea conectivității, codul dispozitivului și cel al serverului trebuie să asigure livrarea mesajelor atunci când este necesar. De exemplu, se poate cere ca toate mesajele trimise să primească răspunsuri prin mesaje suplimentare pe un subiect de răspuns; dacă răspunsul nu sosește, mesajele sunt puse manual în coadă pentru a fi retrimise ulterior.

## Comenzi

Comenzile sunt mesaje trimise de cloud către un dispozitiv, prin care i se cere să facă ceva. De cele mai multe ori, aceasta presupune transmiterea unui anumit tip de ieșire printr-un actuator, dar poate fi și o instrucțiune pentru dispozitivul însuși, cum ar fi să repornească sau să colecteze telemetrie suplimentară și să o trimită ca răspuns la comandă.

![Un termostat conectat la internet primește o comandă de pornire a încălzirii](../../../../../translated_images/ro/commands.d6c06bbbb3a02cce.webp)

Un termostat ar putea primi din cloud o comandă de pornire a încălzirii. Pe baza datelor de telemetrie de la toți senzorii, dacă serviciul cloud decide că încălzirea trebuie pornită, trimite comanda corespunzătoare.

### Trimiterea comenzilor către brokerul MQTT

Următorul pas pentru veioza noastră controlată prin internet este ca serverul să trimită o comandă înapoi dispozitivului IoT, pentru a controla lumina în funcție de nivelurile de lumină detectate.

1. Deschide codul serverului în VS Code

1. Adaugă următoarea linie după declarația `client_telemetry_topic` pentru a defini subiectul către care se vor trimite comenzile:

    ```python
    server_command_topic = id + '/commands'
    ```

1. Adaugă următorul cod la sfârșitul funcției `handle_telemetry` :

    ```python
    command = { 'led_on' : payload['light'] < 300 }
    print("Sending message:", command)
    
    client.publish(server_command_topic, json.dumps(command))
    ```

    Aceasta trimite un mesaj JSON către subiectul comenzilor, cu valoarea `led_on` setată la true sau false, în funcție de faptul că nivelul de lumină este mai mic de 300 sau nu. Dacă nivelul de lumină este mai mic de 300, se trimite true pentru a instrui dispozitivul să aprindă LED-ul.

1. Rulează codul ca mai înainte

1. Modifică nivelurile de lumină detectate de dispozitivul fizic sau virtual. Mesajele recepționate și comenzile trimise vor fi afișate în terminal:

    ```output
    (.venv) ➜  nightlight-server python app.py
    Message received: {'light': 0}
    Sending message: {'led_on': True}
    Message received: {'light': 400}
    Sending message: {'led_on': False}
    ```

> 💁 Telemetria și comenzile sunt trimise fiecare pe un singur subiect. Asta înseamnă că telemetria de la mai multe dispozitive va apărea pe același subiect de telemetrie, iar comenzile pentru mai multe dispozitive vor apărea pe același subiect de comenzi. Dacă ai vrea să trimiți o comandă unui anumit dispozitiv, ai putea folosi mai multe subiecte, denumite cu un ID unic al dispozitivului, cum ar fi `/commands/device1`, `/commands/device2`. Astfel, un dispozitiv poate asculta mesajele destinate doar lui.

> 💁 Poți găsi acest cod în folderul [code-commands/server](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/server) .

### Gestionarea comenzilor pe dispozitivul IoT

Acum că serverul trimite comenzi, poți adăuga cod pe dispozitivul IoT pentru a le gestiona și a controla LED-ul.

Urmează pasul corespunzător de mai jos pentru a asculta comenzile de la brokerul MQTT:

* [Arduino — Wio Terminal](wio-terminal-commands.md)
* [Computer cu o singură placă — Raspberry Pi/Dispozitiv IoT virtual](single-board-computer-commands.md)

După ce ai scris și pornit acest cod, experimentează modificând nivelurile de lumină. Urmărește rezultatele afișate de server și dispozitiv și observă LED-ul în timp ce schimbi nivelurile de lumină.

### Pierderea conectivității

Ce ar trebui să facă un serviciu cloud dacă trebuie să trimită o comandă către un dispozitiv IoT care este offline? Și de data aceasta, răspunsul este: depinde.

Dacă cea mai recentă comandă o înlocuiește pe cea anterioară, probabil că cele anterioare pot fi ignorate. Dacă un serviciu cloud trimite o comandă de pornire a încălzirii, apoi trimite o comandă de oprire, comanda de pornire poate fi ignorată și nu trebuie retrimisă.

Dacă comenzile trebuie procesate în ordine — de exemplu, ridicarea brațului unui robot, apoi închiderea cleștelui — ele trebuie trimise în ordine după restabilirea conectivității.

✅ Cum ar putea codul dispozitivului sau al serverului să asigure, dacă este necesar, că comenzile sunt întotdeauna trimise și gestionate în ordine prin MQTT?

---

## 🚀 Provocare

Provocarea din ultimele trei lecții a fost să enumeri cât mai multe dispozitive IoT pe care le ai acasă, la școală sau la serviciu și să decizi dacă sunt construite în jurul unor microcontrolere, al unor computere cu o singură placă sau chiar al unei combinații a celor două; gândește-te și la senzorii și actuatoarele pe care le folosesc.

Pentru aceste dispozitive, gândește-te ce mesaje ar putea trimite sau primi. Ce telemetrie trimit? Ce mesaje sau comenzi ar putea primi? Crezi că sunt sigure?

## Chestionar de după lecție

[Chestionar de după lecție](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/8)

## Recapitulare și studiu individual

Citește mai multe despre MQTT pe [pagina MQTT de pe Wikipedia](https://wikipedia.org/wiki/MQTT).

Încearcă să rulezi chiar tu un broker MQTT folosind [Mosquitto](https://www.mosquitto.org) și conectează-te la acesta de pe dispozitivul tău IoT și din codul serverului.

> 💁 Sfat - în mod implicit, Mosquitto nu permite conexiuni anonime (adică conectarea fără un nume de utilizator și o parolă), și nu permite conexiuni din afara computerului pe care rulează.
> Poți rezolva acest lucru cu un [`mosquitto.conf` fișier de configurare](https://www.mosquitto.org/man/mosquitto-conf-5.html) care conține următoarele:
>
> ```sh
> listener 1883 0.0.0.0
> allow_anonymous true
> ```

## Temă

[Compară MQTT cu alte protocoale de comunicare, evidențiind asemănările și deosebirile](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Declinare a responsabilității**:
Acest document a fost tradus folosind serviciul de traducere AI [Co-op Translator](https://github.com/Azure/co-op-translator). În timp ce ne străduim pentru acuratețe, vă rugăm să rețineți că traducerile automate pot conține erori sau inexactități. Documentul original în limba sa nativă trebuie considerat sursa autorizată. Pentru informații critice, se recomandă traducerea profesională realizată de un om. Nu ne asumăm responsabilitatea pentru eventualele neînțelegeri sau interpretări greșite care decurg din utilizarea acestei traduceri.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->