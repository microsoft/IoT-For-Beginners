# Conectați dispozitivul la internet

![O prezentare a acestei lecții sub formă de schiță vizuală](../../../../../translated_images/ro/lesson-4.7344e074ea68fa54.webp)

> Schiță vizuală de [Nitya Narasimhan](https://github.com/nitya). Faceți clic pe imagine pentru a o vedea la dimensiune mai mare.

Această lecție a fost predată în cadrul [seriei Hello IoT](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) de la [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn). Lecția a fost predată în două videoclipuri: o lecție de o oră și o sesiune de întrebări de o oră, în care au fost aprofundate anumite părți ale lecției și s-a răspuns la întrebări.

[![Lecția 4: Conectarea dispozitivului la internet](https://img.youtube.com/vi/O4dd172mZhs/0.jpg)](https://youtu.be/O4dd172mZhs)

[![Lecția 4: Conectarea dispozitivului la internet - sesiunea de întrebări](https://img.youtube.com/vi/j-cVCzRDE2Q/0.jpg)](https://youtu.be/j-cVCzRDE2Q)

> 🎥 Faceți clic pe imaginile de mai sus pentru a viziona videoclipurile

## Test înainte de lecție

[Test înainte de lecție](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/7)

## Introducere

Litera **I** din IoT înseamnă **Internet** - conectivitatea la cloud și serviciile care permit multe dintre funcțiile dispozitivelor IoT, de la colectarea măsurătorilor de la senzorii conectați la dispozitiv până la trimiterea mesajelor pentru controlul actuatoarelor. Dispozitivele IoT se conectează de obicei la un singur serviciu IoT în cloud, folosind un protocol de comunicare standard, iar serviciul respectiv este conectat la restul aplicației tale IoT, de la serviciile AI care iau decizii inteligente pe baza datelor tale până la aplicațiile web pentru control sau raportare.

> 🎓 Datele colectate de la senzori și trimise în cloud se numesc telemetrie.

Dispozitivele IoT pot primi mesaje din cloud. Adesea, mesajele conțin comenzi, adică instrucțiuni pentru efectuarea unei acțiuni fie la nivel intern (cum ar fi repornirea sau actualizarea firmware-ului), fie cu ajutorul unui actuator (cum ar fi aprinderea unei lumini).

În această lecție vei afla despre câteva dintre protocoalele de comunicare pe care dispozitivele IoT le pot folosi pentru a se conecta la cloud și despre tipurile de date pe care le pot trimite sau primi. Vei avea ocazia să le folosești pe amândouă, adăugând control prin internet la veioza ta și mutând logica de control a LED-ului în cod de „server” care rulează local.

În această lecție vom aborda:

* [Protocoale de comunicare](#communication-protocols)
* [Transportul telemetriei prin cozi de mesaje (MQTT)](#message-queueing-telemetry-transport-mqtt)
* [Telemetrie](#telemetry)
* [Comenzi](#commands)

## Protocoale de comunicare

Există o serie de protocoale de comunicare populare, folosite de dispozitivele IoT pentru a comunica prin internet. Cele mai populare se bazează pe mesageria de publicare//abonare, prin intermediul unui anumit tip de broker. Dispozitivele IoT se conectează la broker, publică telemetrie și se abonează la comenzi. Serviciile cloud se conectează, de asemenea, la broker și se abonează la toate mesajele de telemetrie, apoi publică comenzi fie pentru anumite dispozitive, fie pentru grupuri de dispozitive.

![Dispozitivele IoT se conectează la un broker, publică telemetrie și se abonează la comenzi. Serviciile cloud se conectează la broker, se abonează la toate mesajele de telemetrie și trimit comenzi anumitor dispozitive.](../../../../../translated_images/ro/pub-sub.7c7ed43fe9fd15d4.webp)

MQTT este cel mai popular protocol de comunicare pentru dispozitivele IoT și este prezentat în această lecție. Alte protocoale includ AMQP și HTTP/HTTPS.

## Transportul telemetriei prin cozi de mesaje (MQTT)

[MQTT](http://mqtt.org) este un protocol de mesagerie ușor, cu standard deschis, care poate trimite mesaje între dispozitive. A fost conceput în 1999 pentru monitorizarea conductelor de petrol, apoi a fost lansat ca standard deschis de IBM, 15 ani mai târziu.

MQTT are un singur broker și mai mulți clienți. Toți clienții se conectează la broker, iar acesta direcționează mesajele către clienții relevanți. Mesajele sunt direcționate folosind subiecte cu nume, în loc să fie trimise direct unui anumit client. Un client poate publica într-un subiect, iar toți clienții abonați la acel subiect vor primi mesajul.

![Dispozitiv IoT care publică telemetrie pe subiectul de /telemetrie, iar serviciul cloud se abonează la acel subiect](../../../../../translated_images/ro/mqtt.cbf7f21d9adc3e17.webp)

✅ Cercetează. Dacă ai multe dispozitive IoT, cum te poți asigura că brokerul MQTT poate gestiona toate mesajele?

### Conectarea dispozitivului IoT la MQTT

Primul pas pentru a adăuga control prin internet la veioza ta este conectarea acesteia la un broker MQTT.

#### Sarcină

Conectează dispozitivul la un broker MQTT.

În această parte a lecției, vei conecta veioza IoT la internet pentru a-i permite să fie controlată de la distanță. Mai târziu, în această lecție, dispozitivul tău IoT va trimite un mesaj de telemetrie prin MQTT către un broker MQTT public, cu nivelul de lumină. Mesajul va fi preluat de un cod de server pe care îl vei scrie. Codul va verifica nivelul de lumină și va trimite un mesaj de comandă înapoi dispozitivului, cerându-i să aprindă sau să stingă LED-ul.

Un caz real de utilizare a unei astfel de configurații ar putea fi colectarea de date de la mai mulți senzori de lumină înainte de a decide aprinderea luminilor într-o locație cu multe lumini, cum ar fi un stadion. Astfel, s-ar putea evita aprinderea luminilor dacă norii sau o pasăre acoperă un singur senzor, în timp ce ceilalți senzori detectează suficientă lumină.

✅ În ce alte situații ar trebui evaluate datele de la mai mulți senzori înainte de a trimite comenzi?

În loc să te ocupi de complexitatea configurării unui broker MQTT în cadrul acestei teme, poți folosi un server de testare public care rulează [Eclipse Mosquitto](https://www.mosquitto.org), un broker MQTT cu sursă deschisă. Acest broker de testare este disponibil public la [test.mosquitto.org](https://test.mosquitto.org), iar crearea unui cont nu este necesară, ceea ce îl face un instrument excelent pentru testarea clienților și serverelor MQTT.

> 💁 Acest broker de testare este public și nesecurizat. Oricine ar putea asculta ce publici, așa că nu ar trebui folosit cu date care trebuie păstrate private

![Diagramă a temei, care arată citirea și verificarea nivelurilor de lumină și controlul LED-ului](../../../../../translated_images/ro/assignment-1-internet-flow.3256feab5f052fd2.webp)

Urmează pasul relevant de mai jos pentru a conecta dispozitivul la brokerul MQTT:

* [Arduino - Wio Terminal](wio-terminal-mqtt.md)
* [Computer cu o singură placă - Raspberry Pi/Dispozitiv IoT virtual](single-board-computer-mqtt.md)

### O privire mai aprofundată asupra MQTT

Subiectele pot avea o ierarhie, iar clienții se pot abona la diferite niveluri ale ierarhiei folosind caractere joker. De exemplu, poți trimite mesaje de telemetrie privind temperatura către subiectul `/telemetry/temperature` și mesaje privind umiditatea către subiectul `/telemetry/humidity` apoi, în aplicația ta cloud, te poți abona la subiectul `/telemetry/*` pentru a primi atât mesajele de telemetrie privind temperatura, cât și pe cele privind umiditatea.

Mesajele pot fi trimise cu un nivel de calitate a serviciului (QoS), care determină garanția primirii mesajului.

* Cel mult o dată - mesajul este trimis o singură dată, iar clientul și brokerul nu fac nimic în plus pentru a confirma livrarea (fără confirmare).
* Cel puțin o dată - expeditorul retransmite mesajul de mai multe ori până când primește confirmarea (livrare confirmată).
* Exact o dată - expeditorul și destinatarul efectuează un schimb de confirmări în doi pași pentru a garanta că mesajul este primit o singură dată (livrare garantată).

✅ În ce situații ar putea fi necesar un mesaj cu livrare garantată, în locul unuia trimis fără confirmare?

Deși denumirea este Message Queueing (inițialele din MQTT), protocolul nu acceptă de fapt cozi de mesaje. Asta înseamnă că, dacă un client se deconectează și apoi se reconectează, nu va primi mesajele trimise în timpul deconectării, cu excepția mesajelor pe care începuse deja să le proceseze folosind mecanismul QoS. Mesajele pot avea activat un indicator de păstrare. Dacă acesta este activat, brokerul MQTT va stoca ultimul mesaj trimis pe un subiect cu acest indicator activat și îl va trimite clienților care se abonează ulterior la subiect. Astfel, clienții vor primi întotdeauna cel mai recent mesaj.

MQTT acceptă și o funcție de menținere a conexiunii active, care verifică dacă aceasta este încă activă în perioadele lungi dintre mesaje.

> 🦟 [Mosquitto de la Fundația Eclipse](https://mosquitto.org) oferă un broker MQTT gratuit pe care îl poți rula singur pentru a experimenta cu MQTT, precum și un broker MQTT public pe care îl poți folosi pentru a-ți testa codul, găzduit la [test.mosquitto.org](https://test.mosquitto.org).

Conexiunile MQTT pot fi publice și deschise sau criptate și securizate cu nume de utilizator și parole ori certificate.

> 💁 MQTT comunică prin TCP/IP, același protocol de rețea de bază ca HTTP, dar pe un port diferit. Poți folosi MQTT și prin websocket-uri pentru a comunica cu aplicații web care rulează într-un browser sau în situații în care firewall-urile ori alte reguli de rețea blochează conexiunile MQTT standard.

## Telemetrie

Cuvântul „telemetrie” provine din rădăcini grecești care înseamnă măsurare la distanță. Telemetria este procesul de colectare a datelor de la senzori și de trimitere a acestora în cloud.

> 💁 Unul dintre primele dispozitive de telemetrie a fost inventat în Franța, în 1874, și transmitea în timp real informații despre vreme și grosimea stratului de zăpadă de pe Mont Blanc către Paris. Folosea fire fizice, deoarece tehnologiile wireless nu erau disponibile la acea vreme.

Să revenim la exemplul termostatului inteligent din Lecția 1.

![Termostat conectat la internet, cu mai mulți senzori de cameră](../../../../../translated_images/ro/telemetry.21e5d8b97649d2eb.webp)

Termostatul are senzori de temperatură pentru a colecta telemetrie. Cel mai probabil, va avea un senzor de temperatură încorporat și se poate conecta la mai mulți senzori de temperatură externi printr-un protocol wireless, cum ar fi [Bluetooth Low Energy](https://wikipedia.org/wiki/Bluetooth_Low_Energy) (BLE).

Un exemplu de date de telemetrie pe care le-ar trimite ar putea fi:

| Nume | Valoare | Descriere |
| ---- | ----- | ----------- |
| `thermostat_temperature` | 18°C | Temperatura măsurată de senzorul de temperatură încorporat în termostat |
| `livingroom_temperature` | 19°C | Temperatura măsurată de un senzor de temperatură la distanță, căruia i s-a dat numele `livingroom` pentru a identifica încăperea în care se află |
| `bedroom_temperature` | 21°C | Temperatura măsurată de un senzor de temperatură la distanță, căruia i s-a dat numele `bedroom` pentru a identifica încăperea în care se află |

Serviciul cloud poate apoi folosi aceste date de telemetrie pentru a decide ce comenzi să trimită pentru a controla încălzirea.

### Trimiterea telemetriei de la dispozitivul IoT

Următorul pas pentru a adăuga control prin internet la veioza ta este trimiterea telemetriei privind nivelul de lumină către brokerul MQTT, pe un subiect de telemetrie.

#### Sarcină - trimiterea telemetriei de la dispozitivul IoT

Trimite telemetria nivelului de lumină către brokerul MQTT.

Datele sunt trimise codificate în JSON - prescurtarea de la JavaScript Object Notation, un standard pentru codificarea datelor în text folosind perechi/cheie-valoare.

✅ Dacă nu ai mai întâlnit JSON, poți afla mai multe despre acesta în [documentația de pe JSON.org](https://www.json.org/).

Urmează pasul relevant de mai jos pentru a trimite telemetria de la dispozitivul tău către brokerul MQTT:

* [Arduino - Wio Terminal](wio-terminal-telemetry.md)
* [Computer cu o singură placă - Raspberry Pi/Dispozitiv IoT virtual](single-board-computer-telemetry.md)

### Primirea telemetriei de la brokerul MQTT

Nu are rost să trimiți telemetrie dacă nu există nimeni la celălalt capăt care să o asculte. Telemetria nivelului de lumină trebuie ascultată de un program care să proceseze datele. Acest cod de „server” este genul de cod pe care îl vei implementa într-un serviciu cloud, ca parte a unei aplicații IoT mai mari, dar aici îl vei rula local pe computer (sau pe Pi, dacă programezi direct acolo). Codul serverului constă într-o aplicație Python care ascultă mesajele MQTT de telemetrie privind nivelurile de lumină. Mai târziu, în această lecție, o vei face să răspundă cu un mesaj de comandă care îi va indica dispozitivului să aprindă sau să stingă LED-ul.

✅ Cercetează: Ce se întâmplă cu mesajele MQTT dacă nu există niciun ascultător?

#### Instalarea Python și a VS Code

Dacă nu ai Python și VS Code instalate local, va trebui să le instalezi pe amândouă pentru a scrie codul serverului. Dacă folosești un dispozitiv IoT virtual sau lucrezi pe Raspberry Pi, poți sări peste acest pas, deoarece acestea ar trebui să fie deja instalate și configurate.

##### Sarcină - instalarea Python și a VS Code

Instalează Python și VS Code.

1. Instalează Python. Consultă [pagina de descărcări Python](https://www.python.org/downloads/) pentru instrucțiuni despre instalarea celei mai recente versiuni Python.

1. Instalează Visual Studio Code (VS Code). Acesta este editorul pe care îl vei folosi pentru a scrie codul dispozitivului virtual în Python. Consultă [documentația VS Code](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) pentru instrucțiuni despre instalarea VS Code.

    > 💁 Poți folosi orice IDE sau editor Python preferi pentru aceste lecții, dar instrucțiunile lecțiilor se bazează pe utilizarea VS Code.

1. Instalează extensia Pylance pentru VS Code. Aceasta este o extensie pentru VS Code care oferă suport pentru limbajul Python. Consultă [documentația extensiei Pylance](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) pentru instrucțiuni despre instalarea acestei extensii în VS Code.

#### Configurarea unui mediu virtual Python

Una dintre funcțiile puternice ale Python este posibilitatea de a instala [pachete pip](https://pypi.org) - acestea sunt pachete de cod scrise de alte persoane și publicate pe internet. Poți instala un pachet pip pe computer folosind o singură comandă, apoi îl poți utiliza în codul tău. Vei folosi pip pentru a instala un pachet care permite comunicarea prin MQTT.

În mod implicit, când instalezi un pachet, acesta este disponibil oriunde pe computerul tău, iar acest lucru poate duce la probleme cu versiunile pachetelor — de exemplu, o aplicație poate depinde de o versiune a unui pachet care se defectează când instalezi o versiune nouă pentru o altă aplicație. Pentru a evita această problemă, poți folosi un [mediu virtual Python](https://docs.python.org/3/library/venv.html), adică o copie a Python într-un folder dedicat; când instalezi pachete pip, acestea sunt instalate doar în acel folder.

##### Sarcină - configurează un mediu virtual Python

Configurează un mediu virtual Python și instalează pachetele pip MQTT.

1. Din terminalul sau linia de comandă, execută următoarele într-o locație la alegere pentru a crea un director nou și a naviga în el:

    ```sh
    mkdir nightlight-server
    cd nightlight-server
    ```

1. Acum execută următoarea comandă pentru a crea un mediu virtual în `.venv` folder

    ```sh
    python3 -m venv .venv
    ```

    > 💁 Trebuie să apelezi explicit `python3` pentru a crea mediul virtual, în caz că ai Python 2 instalat pe lângă Python 3 (cea mai recentă versiune). Dacă ai instalat Python 2, atunci apelarea `python` va folosi Python 2 în loc de Python 3

1. Activează mediul virtual:

    * Pe Windows:
        * Dacă folosești Command Prompt sau Command Prompt prin Windows Terminal, execută:

            ```cmd
            .venv\Scripts\activate.bat
            ```

        * Dacă folosești PowerShell, execută:

            ```powershell
            .\.venv\Scripts\Activate.ps1
            ```

    * Pe macOS sau Linux, execută:

        ```cmd
        source ./.venv/bin/activate
        ```

    > 💁 Aceste comenzi trebuie executate din aceeași locație în care ai executat comanda pentru a crea mediul virtual. Nu va trebui niciodată să navighezi în `.venv` folder; trebuie să execuți întotdeauna comanda de activare și orice comenzi pentru instalarea pachetelor sau rularea codului din folderul în care te aflai când ai creat mediul virtual.

1. După activarea mediului virtual, comanda implicită `python` va rula versiunea de Python folosită pentru a crea mediul virtual. Execută următoarea comandă pentru a afla versiunea:

    ```sh
    python --version
    ```

    Rezultatul va fi similar cu următorul:

    ```output
    (.venv) ➜  nightlight-server python --version
    Python 3.9.1
    ```

    > 💁 Folosește o versiune de Python care este încă acceptată. Paho-MQTT 2 necesită Python 3.7 sau o versiune mai nouă. Dacă versiunea ta de Python este prea veche, instalează o versiune acceptată și recreează acest mediu virtual.

1. Execută următoarele comenzi pentru a instala pachetul pip pentru [Paho-MQTT](https://pypi.org/project/paho-mqtt/), o bibliotecă MQTT populară.

    ```sh
    pip install "paho-mqtt>=2.1,<3"
    ```

    Acest pachet pip va fi instalat doar în mediul virtual și nu va fi disponibil în afara acestuia.

#### Scrie codul serverului

Acum se poate scrie codul serverului în Python.

##### Sarcină - scrie codul serverului

Scrie codul serverului.

1. Din terminalul sau linia de comandă, execută următoarea comandă în mediul virtual pentru a crea un fișier Python numit `app.py`:

    * În Windows, execută:

        ```cmd
        type nul > app.py
        ```

    * În macOS sau Linux, execută:

        ```cmd
        touch app.py
        ```

1. Deschide folderul curent în VS Code:

    ```sh
    code .
    ```

1. La pornirea VS Code, acesta va activa mediul virtual Python. Acest lucru va fi indicat în bara de stare de jos:

    ![VS Code afișând mediul virtual selectat](../../../../../translated_images/ro/vscode-virtual-env.8ba42e04c3d533cf.webp)

1. Dacă Terminalul din VS Code rulează deja la pornirea VS Code, mediul virtual nu va fi activat în el. Cel mai simplu este să închizi terminalul folosind butonul **Închide instanța activă a terminalului** :

    ![Butonul Închide instanța activă a terminalului din VS Code](../../../../../translated_images/ro/vscode-kill-terminal.1cc4de7c6f25ee08.webp)

1. Deschide un terminal nou în VS Code selectând *Terminal -> New Terminal sau apăsând `` CTRL+` ``. Noul terminal va încărca mediul virtual, iar comanda de activare va apărea în terminal. Numele mediului virtual (`.venv`) va apărea și în prompt:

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

    Înlocuiește `<ID>` de pe linia 6 cu ID-ul unic folosit la crearea codului dispozitivului.

    ⚠️ This **must** be the same ID that you used on your device, or the server code won't subscribe or publish to the right topic.

    This code creates an MQTT client with a unique name using Paho's version 2 callback API, and connects to the *test.mosquitto.org* broker. The `client_id` keyword keeps the client name separate from the callback API version. It then starts a processing loop that runs on a background thread listening for messages on any subscribed topics.

    The client then subscribes to messages on the telemetry topic, and defines a function that is called when a message is received. When a telemetry message is received, the `handle_telemetry` function is called, printing the message received to the console.

    Finally an infinite loop keeps the application running. The MQTT client is listening to messages on a background thread and runs all the time the main application is running.

1. Din terminalul VS Code, execută următoarea comandă pentru a rula aplicația Python:

    ```sh
    python app.py
    ```

    Aplicația va începe să asculte mesajele de la dispozitivul IoT.

1. Asigură-te că dispozitivul rulează și trimite mesaje de telemetrie. Modifică nivelurile de lumină detectate de dispozitivul fizic sau virtual. Mesajele primite vor fi afișate în terminal.

    ```output
    (.venv) ➜  nightlight-server python app.py
    Message received: {'light': 0}
    Message received: {'light': 400}
    ```

    Fișierul app.py din mediul virtual nightlight trebuie să ruleze pentru ca fișierul app.py din mediul virtual nightlight-server să primească mesajele trimise.

> 💁 Poți găsi acest cod în folderul [code-server/server](../../../../../1-getting-started/lessons/4-connect-internet/code-server/server) .

### Cât de des ar trebui trimisă telemetria?

Un aspect important al telemetriei este cât de des trebuie măsurate și trimise datele. Răspunsul este: depinde. Dacă măsori des, poți reacționa mai repede la schimbările măsurătorilor, dar consumi mai multă energie și lățime de bandă, generezi mai multe date și ai nevoie de mai multe resurse cloud pentru a le procesa. Trebuie să măsori suficient de des, dar nu prea des.

Pentru un termostat, măsurarea la câteva minute este probabil mai mult decât suficientă, deoarece temperaturile nu se schimbă prea des. Dacă măsori doar o dată pe zi, s-ar putea să ajungi să-ți încălzești casa pentru temperaturile din timpul nopții în mijlocul unei zile însorite; pe de altă parte, dacă măsori în fiecare secundă, vei avea mii de măsurători de temperatură duplicate și inutile, care vor consuma din viteza și lățimea de bandă a conexiunii la Internet a utilizatorilor (— o problemă pentru persoanele cu planuri de date limitate), vor consuma mai multă energie, ceea ce poate fi o problemă pentru dispozitivele alimentate cu baterii, precum senzorii de la distanță, și vor crește costul resurselor de cloud computing ale furnizorului, folosite pentru procesarea și stocarea datelor.

Dacă monitorizezi datele unei mașini dintr-o fabrică, a cărei defectare ar putea provoca pagube catastrofale și pierderi de venituri de milioane de dolari, poate fi necesară măsurarea de mai multe ori pe secundă. Este mai bine să irosești lățime de bandă decât să ratezi telemetria care indică faptul că o mașină trebuie oprită și reparată înainte să se defecteze.

> 💁 În această situație, ai putea lua în considerare folosirea unui dispozitiv edge pentru a procesa mai întâi telemetria și a reduce dependența de Internet.

### Pierderea conectivității

Conexiunile la Internet pot fi instabile, iar întreruperile sunt frecvente. Ce ar trebui să facă un dispozitiv IoT în aceste situații — să piardă datele sau să le stocheze până la restabilirea conexiunii? Din nou, răspunsul este: depinde.

În cazul unui termostat, datele pot fi probabil eliminate imediat ce s-a efectuat o nouă măsurare a temperaturii. Sistemului de încălzire nu-i pasă că acum 20 de minute erau 20,5 °C dacă acum temperatura este de 19 °C; temperatura din prezent este cea care determină dacă încălzirea trebuie pornită sau oprită.

În cazul mașinilor, este posibil să vrei să păstrezi datele, mai ales dacă sunt folosite pentru identificarea tendințelor. Există modele de învățare automată care pot detecta anomalii în fluxuri de date analizând datele dintr-o perioadă definită (precum ultima oră) și identificând datele anormale. Această metodă este adesea folosită pentru întreținerea predictivă, căutând indicii că ceva s-ar putea defecta în curând, astfel încât să poți repara sau înlocui acel lucru înainte să se întâmple. Poate vrei să trimiți fiecare element de telemetrie al unei mașini, pentru a-l putea procesa în vederea detectării anomaliilor; astfel, când dispozitivul IoT se reconectează, va trimite toată telemetria generată în timpul întreruperii conexiunii la Internet.

Proiectanții dispozitivelor IoT ar trebui să ia în considerare și dacă dispozitivul poate fi folosit în timpul unei întreruperi a conexiunii la Internet sau al pierderii semnalului din cauza locației. Un termostat inteligent ar trebui să poată lua unele decizii limitate pentru a controla încălzirea dacă nu poate trimite telemetrie în cloud din cauza unei întreruperi.

[![Acest Ferrari a fost blocat definitiv deoarece cineva a încercat să-l actualizeze într-un spațiu subteran, unde nu există semnal celular](../../../../../translated_images/ro/bricked-car.dc38f8efadc6c59d.webp)](https://twitter.com/internetofshit/status/1315736960082808832)

Pentru ca MQTT să gestioneze pierderea conectivității, codul dispozitivului și cel al serverului trebuie să asigure livrarea mesajelor, dacă este necesar. De exemplu, se poate solicita ca toate mesajele trimise să primească drept răspuns mesaje suplimentare pe un subiect de răspuns; dacă acest lucru nu se întâmplă, mesajele sunt puse manual în coadă pentru a fi retransmise ulterior.

## Comenzi

Comenzile sunt mesaje trimise de cloud unui dispozitiv, cu instrucțiuni pentru a efectua o anumită acțiune. De cele mai multe ori, aceasta presupune furnizarea unui anumit tip de ieșire printr-un actuator, dar poate fi și o instrucțiune pentru dispozitiv, de exemplu să repornească sau să colecteze telemetrie suplimentară și să o returneze ca răspuns la comandă.

![Un termostat conectat la Internet care primește comanda de a porni încălzirea](../../../../../translated_images/ro/commands.d6c06bbbb3a02cce.webp)

Un termostat ar putea primi din cloud o comandă de pornire a încălzirii. Pe baza datelor de telemetrie de la toți senzorii, dacă serviciul cloud decide că încălzirea trebuie pornită, trimite comanda corespunzătoare.

### Trimite comenzi către brokerul MQTT

Următorul pas pentru lampa noastră de veghe controlată prin Internet este să modificăm codul serverului astfel încât să trimită o comandă dispozitivului IoT pentru a controla lumina în funcție de nivelurile de lumină detectate de acesta.

1. Deschide codul serverului în VS Code

1. Adaugă următoarea linie după declarația lui `client_telemetry_topic` pentru a defini subiectul către care se trimit comenzile:

    ```python
    server_command_topic = id + '/commands'
    ```

1. Adaugă următorul cod la sfârșitul funcției `handle_telemetry` :

    ```python
    command = { 'led_on' : payload['light'] < 300 }
    print("Sending message:", command)
    
    client.publish(server_command_topic, json.dumps(command))
    ```

    Acesta trimite un mesaj JSON către subiectul de comandă, cu valoarea `led_on` setată la true sau false, în funcție de faptul că nivelul luminii este mai mic de 300. Dacă nivelul luminii este mai mic de 300, se trimite true pentru a instrui dispozitivul să aprindă LED-ul.

1. Rulează codul ca mai înainte

1. Modifică nivelurile de lumină detectate de dispozitivul fizic sau virtual. Mesajele primite și comenzile trimise vor fi afișate în terminal:

    ```output
    (.venv) ➜  nightlight-server python app.py
    Message received: {'light': 0}
    Sending message: {'led_on': True}
    Message received: {'light': 400}
    Sending message: {'led_on': False}
    ```

> 💁 Telemetria și comenzile sunt trimise fiecare pe câte un singur subiect. Asta înseamnă că telemetria de la mai multe dispozitive va apărea pe același subiect de telemetrie, iar comenzile pentru mai multe dispozitive vor apărea pe același subiect de comenzi. Dacă ai vrea să trimiți o comandă unui anumit dispozitiv, ai putea folosi mai multe subiecte, denumite cu un ID unic al dispozitivului, de exemplu `/commands/device1`, `/commands/device2`. Astfel, un dispozitiv poate asculta doar mesajele destinate lui.

> 💁 Poți găsi acest cod în folderul [code-commands/server](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/server) .

### Gestionează comenzile pe dispozitivul IoT

Acum că serverul trimite comenzi, poți adăuga cod pe dispozitivul IoT pentru a le gestiona și a controla LED-ul.

Urmează pasul corespunzător de mai jos pentru a asculta comenzile de la brokerul MQTT:

* [Arduino - Wio Terminal](wio-terminal-commands.md)
* [Computer cu o singură placă - Raspberry Pi/Dispozitiv IoT virtual](single-board-computer-commands.md)

După ce scrii și rulezi acest cod, experimentează modificând nivelurile de lumină. Urmărește rezultatul afișat de server și dispozitiv și observă LED-ul pe măsură ce modifici nivelurile de lumină.

### Pierderea conectivității

Ce ar trebui să facă un serviciu cloud dacă trebuie să trimită o comandă unui dispozitiv IoT care este offline? Din nou, răspunsul este: depinde.

Dacă cea mai recentă comandă o înlocuiește pe una anterioară, probabil că cele anterioare pot fi ignorate. Dacă un serviciu cloud trimite o comandă de pornire a încălzirii, apoi trimite o comandă de oprire a acesteia, comanda de pornire poate fi ignorată și nu mai trebuie retrimisă.

Dacă comenzile trebuie procesate în ordine, de exemplu să ridice brațul unui robot, apoi să închidă un dispozitiv de prindere, atunci acestea trebuie trimise în ordine după restabilirea conexiunii.

✅ Cum ar putea codul dispozitivului sau al serverului să se asigure că comenzile sunt întotdeauna trimise și gestionate în ordine prin MQTT, dacă este necesar?

---

## 🚀 Provocare

În ultimele trei lecții, provocarea a fost să enumeri cât mai multe dispozitive IoT din locuința, școala sau locul tău de muncă și să decizi dacă sunt construite în jurul unor microcontrolere, al unor computere cu o singură placă sau chiar al unei combinații între acestea; gândește-te și la senzorii și actuatoarele pe care le folosesc.

Pentru aceste dispozitive, gândește-te ce mesaje ar putea trimite sau primi. Ce telemetrie trimit? Ce mesaje sau comenzi ar putea primi? Crezi că sunt sigure?

## Chestionar de după lecție

[Chestionar de după lecție](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/8)

## Recapitulare și studiu individual

Citește mai multe despre MQTT pe [pagina MQTT de pe Wikipedia](https://wikipedia.org/wiki/MQTT).

Încearcă să rulezi pe cont propriu un broker MQTT folosind [Mosquitto](https://www.mosquitto.org) și conectează-te la acesta de pe dispozitivul IoT și din codul serverului.

> 💁 Sfat - în mod implicit, Mosquitto nu permite conexiuni anonime (adică conectarea fără un nume de utilizator și o parolă), și nu permite conexiuni din afara computerului pe care rulează.
> Poți remedia acest lucru cu un [`mosquitto.conf` fișier de configurare](https://www.mosquitto.org/man/mosquitto-conf-5.html) care conține următoarele:
>
> ```sh
> listener 1883 0.0.0.0
> allow_anonymous true
> ```

## Temă

[Compară și contrastează MQTT cu alte protocoale de comunicare](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Declinare a responsabilității**:
Acest document a fost tradus folosind serviciul de traducere AI [Co-op Translator](https://github.com/Azure/co-op-translator). În timp ce ne străduim pentru acuratețe, vă rugăm să rețineți că traducerile automate pot conține erori sau inexactități. Documentul original în limba sa nativă trebuie considerat sursa autorizată. Pentru informații critice, se recomandă traducerea profesională realizată de un om. Nu ne asumăm responsabilitatea pentru eventualele neînțelegeri sau interpretări greșite care decurg din utilizarea acestei traduceri.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->