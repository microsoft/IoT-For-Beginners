# Migrați planta în cloud

![O prezentare generală a lecției sub formă de schiță vizuală](../../../../../translated_images/ro/lesson-8.3f21f3c11159e6a0.webp)

> Schiță vizuală realizată de [Nitya Narasimhan](https://github.com/nitya). Faceți clic pe imagine pentru o versiune mai mare.

Această lecție a fost predată în cadrul seriei [IoT pentru începători, proiectul 2 – Agricultura digitală](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) de la [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![Conectați dispozitivul la cloud cu Azure IoT Hub](https://img.youtube.com/vi/bNxjopXkhvk/0.jpg)](https://youtu.be/bNxjopXkhvk)

## Chestionar înainte de lecție

[Chestionar înainte de lecție](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/15)

## Introducere

În lecția precedentă, ați învățat cum să vă conectați planta la un broker MQTT și să controlați un releu din cod de server care rulează local. Acestea constituie baza unui sistem automat de irigare conectat la internet, folosit atât pentru plante individuale de acasă, cât și în ferme comerciale.

Dispozitivul IoT a comunicat cu un broker MQTT public pentru a demonstra principiile, dar aceasta nu este cea mai fiabilă sau sigură metodă. În această lecție veți afla despre cloud și despre capabilitățile IoT oferite de serviciile cloud publice. De asemenea, veți învăța cum să vă migrați planta de la brokerul MQTT public la unul dintre aceste servicii cloud.

În această lecție vom aborda:

* [Ce este cloudul?](#what-is-the-cloud)
* [Creați un abonament cloud](#create-a-cloud-subscription)
* [Servicii IoT în cloud](#cloud-iot-services)
* [Creați un serviciu IoT în cloud](#create-an-iot-service-in-the-cloud)
* [Comunicați cu IoT Hub](#communicate-with-iot-hub)
* [Conectați dispozitivul la serviciul IoT](#connect-your-device-to-the-iot-service)

## Ce este cloudul?

Înainte de apariția cloudului, când o companie dorea să ofere servicii angajaților săi (precum baze de date sau stocare de fișiere), ori publicului (precum site-uri web), construia și administra un centru de date. Acesta putea fi o încăpere cu puține computere sau o clădire cu multe computere. Compania gestiona totul, inclusiv:

* Achiziționarea computerelor
* Întreținerea hardware-ului
* Alimentarea cu energie și răcirea
* Rețelele
* Securitatea, inclusiv securizarea clădirii și a software-ului de pe computere
* Instalarea și actualizarea software-ului

Acest lucru putea fi foarte costisitor, necesita angajați cu o gamă largă de competențe și făcea ca schimbările necesare să fie foarte lente. De exemplu, dacă un magazin online trebuia să se pregătească pentru o perioadă aglomerată de sărbători, era necesar să planifice cu luni înainte achiziționarea mai multor echipamente, configurarea acestora, instalarea lor și instalarea software-ului pentru procesarea vânzărilor. După încheierea sărbătorilor și scăderea vânzărilor, rămâneau cu computerele plătite, nefolosite până la următoarea perioadă aglomerată.

✅ Credeți că acest lucru le-ar permite companiilor să se miște rapid? Dacă un comerciant online de îmbrăcăminte devenea brusc popular după ce o celebritate era văzută purtând hainele sale, ar fi putut să-și mărească suficient de repede puterea de calcul pentru a face față creșterii bruște a comenzilor?

### Computerul altcuiva

Cloudul este adesea numit în glumă „computerul altcuiva”. Ideea inițială era simplă: în loc să cumperi computere, închiriezi computerul altcuiva. Altcineva, un furnizor de servicii de cloud computing, administra centre de date uriașe. Acesta era responsabil de achiziționarea și instalarea hardware-ului, gestionarea alimentării cu energie și a răcirii, a rețelelor, a securității clădirii, a actualizărilor hardware și software — de tot. În calitate de client, închiriezi computerele de care ai nevoie, închiriind mai multe când cererea crește și reducând numărul celor închiriate când cererea scade. Aceste centre de date cloud se află în întreaga lume.

![Un centru de date cloud Microsoft](../../../../../translated_images/ro/azure-region-existing.73f704604f2aa6cb.webp)
![Extinderea planificată a unui centru de date cloud Microsoft](../../../../../translated_images/ro/azure-region-planned-expansion.a5074a1e8af74f15.webp)

Aceste centre de date pot avea o suprafață de câțiva kilometri pătrați. Imaginile de mai sus au fost făcute în urmă cu câțiva ani la un centru de date cloud Microsoft și arată dimensiunea inițială, precum și o extindere planificată. Zona defrișată pentru extindere are peste 5 kilometri pătrați.

> 💁 Aceste centre de date consumă atât de multă energie, încât unele au propriile centrale electrice. Datorită dimensiunii lor și nivelului investițiilor furnizorilor cloud, acestea sunt de obicei foarte prietenoase cu mediul. Sunt mai eficiente decât un număr mare de centre de date mici, funcționează în principal cu energie regenerabilă, iar furnizorii cloud depun eforturi pentru a reduce deșeurile și consumul de apă și pentru a replanta păduri care să compenseze suprafețele defrișate pentru construirea centrelor de date. Puteți citi mai multe despre eforturile unui furnizor cloud în domeniul sustenabilității pe [site-ul Azure despre sustenabilitate](https://azure.microsoft.com/global-infrastructure/sustainability/?WT.mc_id=academic-17441-jabenn).

✅ Faceți câteva cercetări: citiți despre principalii furnizori cloud, precum [Azure de la Microsoft](https://azure.microsoft.com/?WT.mc_id=academic-17441-jabenn) sau [GCP de la Google](https://cloud.google.com). Câte centre de date au și unde sunt amplasate în lume?

Folosirea cloudului reduce costurile companiilor și le permite să se concentreze pe ceea ce fac cel mai bine, lăsând expertiza în cloud computing în seama furnizorului. Companiile nu mai trebuie să închirieze sau să cumpere spațiu în centre de date, să plătească diferiți furnizori pentru conectivitate și energie sau să angajeze experți. În schimb, pot plăti o singură factură lunară furnizorului cloud, care se ocupă de toate.

Furnizorul cloud poate apoi să folosească economiile de scară pentru a reduce costurile: cumpără computere în cantități mari, la prețuri mai mici, investește în instrumente care reduc volumul de muncă pentru întreținere și chiar își proiectează și construiește propriul hardware pentru a-și îmbunătăți oferta cloud.

### Microsoft Azure

Azure este cloudul pentru dezvoltatori oferit de Microsoft și acesta este cloudul pe care îl veți folosi în aceste lecții. Videoclipul de mai jos oferă o scurtă prezentare generală a Azure:

[![Videoclip de prezentare generală a Azure](../../../../../translated_images/ro/what-is-azure-video-thumbnail.20174db09e03bbb8.webp)](https://www.microsoft.com/videoplayer/embed/RE4Ibng?WT.mc_id=academic-17441-jabenn)

## Creați un abonament cloud

Pentru a folosi serviciile cloud, va trebui să vă înregistrați pentru un abonament la un furnizor cloud. Pentru această lecție, vă veți înregistra pentru un abonament Microsoft Azure. Dacă aveți deja un abonament Azure, puteți sări peste această sarcină. Detaliile despre abonamente descrise aici sunt valabile la momentul redactării, dar se pot schimba.

> 💁 Dacă accesați aceste lecții prin intermediul școlii, este posibil să aveți deja la dispoziție un abonament Azure. Verificați cu profesorul.

Există două tipuri diferite de abonamente Azure gratuite la care vă puteți înscrie:

* **Azure pentru studenți** - Acesta este un abonament conceput pentru studenții cu vârsta de cel puțin 18 ani. Nu aveți nevoie de un card de credit pentru a vă înscrie, iar adresa de e-mail a școlii este folosită pentru a vă confirma statutul de student. La înscriere, primiți US$100 de cheltuit pentru resurse cloud, precum și acces la servicii gratuite, inclusiv o versiune gratuită a unui serviciu IoT. Abonamentul este valabil 12 luni și îl puteți reînnoi în fiecare an în care sunteți student.

* **Abonament Azure gratuit** - Acesta este un abonament pentru persoanele care nu sunt studenți. Veți avea nevoie de un card de credit pentru a vă înscrie, dar cardul nu va fi debitat; este folosit doar pentru a verifica faptul că sunteți o persoană reală, nu un bot. Primiți $200 de credit de folosit în primele 30 de zile pentru orice serviciu, precum și acces la nivelurile gratuite ale serviciilor Azure. După ce creditul este epuizat, cardul nu va fi debitat decât dacă treceți la un abonament cu plată în funcție de utilizare.

> 💁 Microsoft oferă și un abonament Azure pentru începători, destinat studenților cu vârsta sub 18 ani, dar la momentul redactării acesta nu acceptă servicii IoT.

### Sarcină – înscrieți-vă pentru un abonament cloud gratuit

Dacă sunteți student și aveți cel puțin 18 ani, vă puteți înscrie pentru un abonament Azure pentru studenți. Va trebui să vă confirmați statutul folosind adresa de e-mail a școlii. Puteți face acest lucru în unul dintre următoarele două moduri:

* Înscrieți-vă pentru pachetul GitHub pentru studenți la adresa [education.github.com/pack](https://education.github.com/pack). Acesta vă oferă acces la o serie de instrumente și oferte, inclusiv GitHub și Microsoft Azure. După ce vă înscrieți pentru pachetul pentru dezvoltatori, puteți activa oferta Azure pentru studenți.

* Înscrieți-vă direct pentru un cont Azure pentru studenți la adresa [azure.microsoft.com/free/students](https://azure.microsoft.com/free/students/?WT.mc_id=academic-17441-jabenn).

> ⚠️ Dacă adresa de e-mail a școlii nu este recunoscută, deschideți o [problemă în acest depozit](https://github.com/Microsoft/IoT-For-Beginners/issues) și vom vedea dacă o putem adăuga pe lista de adrese acceptate pentru Azure pentru studenți.

Dacă nu sunteți student sau nu aveți o adresă de e-mail validă a școlii, vă puteți înscrie pentru un abonament Azure gratuit.

* Înscrieți-vă pentru un abonament Azure gratuit la adresa [azure.microsoft.com/free](https://azure.microsoft.com/free/?WT.mc_id=academic-17441-jabenn)

## Servicii IoT în cloud

Brokerul MQTT public de test pe care l-ați folosit este un instrument excelent pentru învățare, dar are o serie de dezavantaje pentru utilizarea într-un mediu comercial:

* Fiabilitate – este un serviciu gratuit fără garanții și poate fi dezactivat oricând
* Securitate – este public, așadar oricine vă poate asculta telemetria sau poate trimite comenzi pentru a vă controla hardware-ul
* Performanță – este conceput pentru doar câteva mesaje de testare și nu ar face față unui volum mare de mesaje trimise
* Identificare – nu există nicio modalitate de a afla ce dispozitive sunt conectate

Serviciile IoT din cloud rezolvă aceste probleme. Sunt întreținute de furnizori cloud mari, care investesc masiv în fiabilitate și sunt pregătiți să remedieze orice probleme care pot apărea. Au funcții de securitate integrate pentru a împiedica hackerii să vă citească datele sau să trimită comenzi neautorizate. De asemenea, au performanțe ridicate, putând gestiona multe milioane de mesaje în fiecare zi și folosind cloudul pentru a se extinde după cum este necesar.

> 💁 Deși aceste avantaje presupun plata unei taxe lunare, majoritatea furnizorilor cloud oferă o versiune gratuită a serviciului IoT, cu o limită a numărului de mesaje pe zi sau a numărului de dispozitive care se pot conecta. De obicei, această versiune gratuită este mai mult decât suficientă pentru ca un dezvoltator să învețe să folosească serviciul. În această lecție veți folosi o versiune gratuită.

Dispozitivele IoT se conectează la un serviciu cloud fie folosind un SDK pentru dispozitive (o bibliotecă ce oferă cod pentru folosirea funcțiilor serviciului), fie direct, printr-un protocol de comunicație precum MQTT sau HTTP. SDK-ul pentru dispozitive este, de obicei, cea mai simplă variantă, deoarece se ocupă de toate, de exemplu știe ce subiecte să publice sau la care să se aboneze și cum să gestioneze securitatea.

![Dispozitivele se conectează la un serviciu folosind un SDK pentru dispozitive. Codul de server se conectează și el la serviciu printr-un SDK](../../../../../translated_images/ro/iot-service-connectivity.7e873847921a5d6f.webp)

Dispozitivul comunică apoi cu alte componente ale aplicației prin intermediul acestui serviciu — similar modului în care ați trimis telemetrie și ați primit comenzi prin MQTT. De obicei, se folosește un SDK pentru servicii sau o bibliotecă similară. Mesajele sunt trimise de la dispozitiv către serviciu, unde alte componente ale aplicației le pot citi, iar apoi pot fi trimise mesaje înapoi către dispozitiv.

![Dispozitivele fără o cheie secretă validă nu se pot conecta la serviciul IoT](../../../../../translated_images/ro/iot-service-allowed-denied-connection.818b0063ac213fb8.webp)

Aceste servicii implementează securitatea cunoscând toate dispozitivele care se pot conecta și trimite date. Dispozitivele pot fi preînregistrate în serviciu sau pot primi chei secrete ori certificate pe care le folosesc pentru a se înregistra în serviciu la prima conectare. Dispozitivele necunoscute nu se pot conecta; dacă încearcă, serviciul respinge conexiunea și ignoră mesajele trimise de acestea.

✅ Faceți câteva cercetări: Care este dezavantajul unui serviciu IoT deschis, la care se poate conecta orice dispozitiv sau cod? Puteți găsi exemple concrete de hackeri care au profitat de acest lucru?

Alte componente ale aplicației se pot conecta la serviciul IoT, pot afla despre toate dispozitivele conectate sau înregistrate și pot comunica direct cu acestea, individual sau în grup.

> 💁 Serviciile IoT oferă și capabilități suplimentare, iar furnizorii cloud oferă servicii și aplicații suplimentare care pot fi conectate la serviciu. De exemplu, dacă doriți să stocați într-o bază de date toate mesajele de telemetrie trimise de toate dispozitivele, de obicei este suficient să faceți câteva clicuri în instrumentul de configurare al furnizorului cloud pentru a conecta serviciul la o bază de date și a transmite datele.

## Creați un serviciu IoT în cloud

Acum că aveți un abonament Azure, vă puteți înscrie pentru un serviciu IoT. Serviciul IoT de la Microsoft se numește Azure IoT Hub.

![Sigla Azure IoT Hub](../../../../../translated_images/ro/azure-iot-hub-logo.28a19de76d0a1932.webp)

Videoclipul de mai jos oferă o scurtă prezentare generală a Azure IoT Hub:

[![Videoclip de prezentare generală a Azure IoT Hub](https://img.youtube.com/vi/smuZaZZXKsU/0.jpg)](https://www.youtube.com/watch?v=smuZaZZXKsU)

> 🎥 Faceți clic pe imaginea de mai sus pentru a viziona un videoclip

✅ Acordați-vă un moment pentru a cerceta și a citi prezentarea generală a IoT Hub din [documentația Microsoft IoT Hub](https://docs.microsoft.com/azure/iot-hub/about-iot-hub?WT.mc_id=academic-17441-jabenn).

Serviciile cloud disponibile în Azure pot fi configurate printr-un portal web sau printr-o interfață de linie de comandă (CLI). Pentru această sarcină, veți folosi CLI.

### Sarcină – instalați Azure CLI

Pentru a folosi Azure CLI, trebuie mai întâi să o instalați pe PC sau Mac.

1. Urmați instrucțiunile din [documentația Azure CLI](https://docs.microsoft.com/cli/azure/install-azure-cli?WT.mc_id=academic-17441-jabenn) pentru a instala CLI.

1. Azure CLI acceptă o serie de extensii care adaugă capabilități pentru gestionarea unei game largi de servicii Azure. Instalați extensia IoT rulând următoarea comandă din linia de comandă sau din terminal:

    ```sh
    az extension add --name azure-iot
    ```

1. Din linia de comandă sau din terminal, rulați următoarea comandă pentru a vă conecta la abonamentul Azure din Azure CLI.

    ```sh
    az login
    ```

    A web page will be launched in your default browser. Log in using the account you used to sign up for your Azure subscription. Once you are logged in, you can close the browser tab.

1. Dacă aveți mai multe abonamente Azure, de exemplu unul oferit de școală și propriul abonament Azure for Students, va trebui să îl selectați pe cel pe care doriți să îl utilizați. Executați următoarea comandă pentru a lista toate abonamentele la care aveți acces:

    ```sh
    az account list --output table
    ```

    În rezultat, veți vedea numele fiecărui abonament, împreună cu `SubscriptionId`.

    ```output
    ➜  ~ az account list --output table
    Name                    CloudName    SubscriptionId                        State    IsDefault
    ----------------------  -----------  ------------------------------------  -------  -----------
    School-subscription     AzureCloud   cb30cde9-814a-42f0-a111-754cb788e4e1  Enabled  True
    Azure for Students      AzureCloud   fa51c31b-162c-4599-add6-781def2e1fbf  Enabled  False
    ```

    Pentru a selecta abonamentul pe care doriți să îl utilizați, folosiți următoarea comandă:

    ```sh
    az account set --subscription <SubscriptionId>
    ```

    Înlocuiți `<SubscriptionId>` cu ID-ul abonamentului pe care doriți să îl utilizați. După ce executați această comandă, executați din nou comanda pentru a lista conturile. Veți vedea că valoarea din coloana `IsDefault` va fi marcată ca `True` pentru abonamentul pe care tocmai l-ați setat.

### Sarcină - creați un grup de resurse

Serviciile Azure, precum instanțele IoT Hub, mașinile virtuale, bazele de date sau serviciile AI, sunt numite **resurse**. Fiecare resursă trebuie să se afle într-un **grup de resurse**, o grupare logică de una sau mai multe resurse.

> 💁 Grupurile de resurse vă permit să gestionați mai multe servicii simultan. De exemplu, după ce terminați toate lecțiile acestui proiect, puteți șterge grupul de resurse, iar toate resursele din acesta vor fi șterse automat.

1. Există mai multe centre de date Azure în întreaga lume, împărțite în regiuni. Atunci când creați o resursă sau un grup de resurse Azure, trebuie să specificați unde doriți să fie creat. Executați următoarea comandă pentru a obține lista locațiilor:

    ```sh
    az account list-locations --output table
    ```

    Veți vedea o listă de locații. Această listă va fi lungă.

    > 💁 At the time of writing, there are 65 locations you can deploy to.

    ```output
        ➜  ~ az account list-locations --output table
    DisplayName               Name                 RegionalDisplayName
    ------------------------  -------------------  -------------------------------------
    East US                   eastus               (US) East US
    East US 2                 eastus2              (US) East US 2
    South Central US          southcentralus       (US) South Central US
    ...
    ```

    Notați valoarea din coloana `Name` pentru regiunea cea mai apropiată de dvs. Puteți găsi regiunile pe o hartă pe pagina [Geografii Azure](https://azure.microsoft.com/global-infrastructure/geographies/?WT.mc_id=academic-17441-jabenn).

1. Executați următoarea comandă pentru a crea un grup de resurse numit `soil-moisture-sensor`. Numele grupurilor de resurse trebuie să fie unice în cadrul abonamentului dvs.

    ```sh
    az group create --name soil-moisture-sensor \
                    --location <location>
    ```

    Înlocuiți `<location>` cu locația selectată la pasul anterior.

### Sarcină - creați un IoT Hub

Acum puteți crea o resursă IoT Hub în grupul dvs. de resurse.

1. Folosiți următoarea comandă pentru a crea resursa IoT Hub:

    ```sh
    az iot hub create --resource-group soil-moisture-sensor \
                      --sku F1 \
                      --partition-count 2 \
                      --name <hub_name>
    ```

    Înlocuiți `<hub_name>` cu un nume pentru hub. Acest nume trebuie să fie unic la nivel global, adică niciun alt IoT Hub creat de altcineva nu poate avea același nume. Numele este folosit într-un URL care indică spre hub, deci trebuie să fie unic. Folosiți ceva de genul `soil-moisture-sensor-` și adăugați la sfârșit un identificator unic, cum ar fi câteva cuvinte aleatorii sau numele dvs.

    The `--sku F1` option tells it to use a free tier. The free tier supports 8,000 messages a day along with most of the features of the full-price tiers.

    > 🎓 Different pricing levels of Azure services are referred to as tiers. Each tier has a different cost and provides different features or data volumes.

    > 💁 If you want to learn more about pricing, you can check out the [Azure IoT Hub pricing guide](https://azure.microsoft.com/pricing/details/iot-hub/?WT.mc_id=academic-17441-jabenn).

    The `--partition-count 2` option defines how many streams of data the IoT Hub supports, more partitions reduce data blocking when multiple things read and write from the IoT Hub. Partitions are outside the scope of these lessons, but this value needs to be set to create a free tier IoT Hub.

    > 💁 You can only have one free tier IoT Hub per subscription.

IoT Hub va fi creat. Finalizarea acestui proces poate dura aproximativ un minut.

## Comunicați cu IoT Hub

În lecția anterioară, ați folosit MQTT și ați trimis mesaje în ambele sensuri pe subiecte diferite, fiecare cu un scop diferit. În loc să trimită mesaje pe subiecte diferite, IoT Hub oferă mai multe modalități definite prin care dispozitivul poate comunica cu Hub-ul sau Hub-ul poate comunica cu dispozitivul.

> 💁 În culise, această comunicare între IoT Hub și dispozitivul dvs. poate folosi MQTT, HTTPS sau AMQP.

* De la dispozitiv la cloud (D2C) mesaje - acestea sunt mesaje trimise de la un dispozitiv la IoT Hub, de exemplu telemetrie. Apoi, codul aplicației dvs. le poate citi din IoT Hub.

    > 🎓 În culise, IoT Hub folosește un serviciu Azure numit [Event Hubs](https://docs.microsoft.com/azure/event-hubs/?WT.mc_id=academic-17441-jabenn). Atunci când scrieți cod pentru a citi mesajele trimise către hub, acestea sunt adesea numite evenimente.

* De la cloud la dispozitiv (C2D) mesaje - acestea sunt mesaje trimise de codul aplicației printr-un IoT Hub către un dispozitiv IoT

* Cereri de metode directe - acestea sunt mesaje trimise de codul aplicației, printr-un IoT Hub, către un dispozitiv IoT, pentru a-i cere dispozitivului să efectueze o acțiune, cum ar fi controlarea unui actuator. Aceste mesaje necesită un răspuns, astfel încât codul aplicației dvs. să poată afla dacă au fost procesate cu succes.

* Gemeni de dispozitiv - acestea sunt documente JSON sincronizate între dispozitiv și IoT Hub și sunt folosite pentru a stoca setări sau alte proprietăți raportate de dispozitiv ori care trebuie setate pe dispozitiv (cunoscute ca dorite) de către IoT Hub.

IoT Hub poate stoca mesaje și cereri de metode directe pentru o perioadă configurabilă (implicit, o zi), astfel încât, dacă dispozitivul sau codul aplicației pierde conexiunea, să poată prelua mesajele trimise în timp ce era offline după reconectare. Gemenii de dispozitiv sunt păstrați permanent în IoT Hub, astfel încât un dispozitiv se poate reconecta oricând și poate obține cel mai recent geamăn de dispozitiv.

✅ Documentați-vă: citiți mai multe despre aceste tipuri de mesaje în ghidul [Comunicarea de la dispozitiv la cloud](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-d2c-guidance?WT.mc_id=academic-17441-jabenn), precum și în ghidul [Comunicarea de la cloud la dispozitiv](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-c2d-guidance?WT.mc_id=academic-17441-jabenn) din documentația IoT Hub.

## Conectați dispozitivul la serviciul IoT

După crearea hub-ului, dispozitivul dvs. IoT se poate conecta la acesta. Numai dispozitivele înregistrate se pot conecta la un serviciu, așa că va trebui mai întâi să vă înregistrați dispozitivul. La înregistrare, veți primi un șir de conexiune pe care dispozitivul îl poate folosi pentru a se conecta. Acest șir de conexiune este specific dispozitivului și conține informații despre IoT Hub, dispozitiv și o cheie secretă care îi va permite acestui dispozitiv să se conecteze.

> 🎓 Șir de conexiune este un termen generic pentru un fragment de text care conține detaliile conexiunii. Acestea sunt folosite la conectarea la IoT Hub, baze de date și multe alte servicii. De obicei, conțin un identificator al serviciului, cum ar fi un URL, și informații de securitate, precum o cheie secretă. Acestea sunt transmise SDK-urilor pentru a se conecta la serviciu.

> ⚠️ Șirurile de conexiune trebuie păstrate în siguranță! Securitatea va fi tratată mai detaliat într-o lecție viitoare.

### Sarcină - înregistrați dispozitivul IoT

Dispozitivul IoT poate fi înregistrat în IoT Hub folosind Azure CLI.

1. Executați următoarea comandă pentru a înregistra un dispozitiv:

    ```sh
    az iot hub device-identity create --device-id soil-moisture-sensor \
                                      --hub-name <hub_name>
    ```

    Înlocuiți `<hub_name>` cu numele folosit pentru IoT Hub.

    This will create a device with an ID of `soil-moisture-sensor`.

1. Când dispozitivul dvs. IoT se conectează la IoT Hub folosind SDK-ul, trebuie să utilizeze un șir de conexiune care conține URL-ul hub-ului și o cheie secretă. Executați următoarea comandă pentru a obține șirul de conexiune:

    ```sh
    az iot hub device-identity connection-string show --device-id soil-moisture-sensor \
                                                      --output table \
                                                      --hub-name <hub_name>
    ```

    Înlocuiți `<hub_name>` cu numele folosit pentru IoT Hub.

1. Păstrați șirul de conexiune afișat în rezultat, deoarece veți avea nevoie de el mai târziu.

### Sarcină - conectați dispozitivul IoT la cloud

Urmați ghidul corespunzător pentru a conecta dispozitivul IoT la cloud:

* [Arduino - Wio Terminal](wio-terminal-connect-hub.md)
* [Computer cu o singură placă - Raspberry Pi/Dispozitiv IoT virtual](single-board-computer-connect-hub.md)

### Sarcină - monitorizați evenimentele

Deocamdată, nu veți actualiza codul serverului. În schimb, puteți folosi Azure CLI pentru a monitoriza evenimentele de la dispozitivul IoT.

1. Asigurați-vă că dispozitivul IoT funcționează și trimite valori de telemetrie privind umiditatea solului

1. Executați următoarea comandă în linia de comandă sau în terminal pentru a monitoriza mesajele trimise către IoT Hub:

    ```sh
    az iot hub monitor-events --hub-name <hub_name>
    ```

    Înlocuiți `<hub_name>` cu numele folosit pentru IoT Hub.

    You will see messages appear in the console output as they are sent by your IoT device.

    ```output
    Starting event monitor, use ctrl-c to stop...
    {
        "event": {
            "origin": "soil-moisture-sensor",
            "module": "",
            "interface": "",
            "component": "",
            "payload": "{\"soil_moisture\": 376}"
        }
    },
    {
        "event": {
            "origin": "soil-moisture-sensor",
            "module": "",
            "interface": "",
            "component": "",
            "payload": "{\"soil_moisture\": 381}"
        }
    }
    ```

    Conținutul elementului `payload` va corespunde mesajului trimis de dispozitivul dvs. IoT.

    > At the time of writing, the `az iot` extension is not fully working on Apple Silicon. If you are using an Apple Silicon device, you will need to monitor the messages a different way, such as using the [Azure IoT Tools for Visual Studio Code](https://docs.microsoft.com/en-us/azure/iot-hub/iot-hub-vscode-iot-toolkit-cloud-device-messaging).

1. Acestor mesaje li se atașează automat mai multe proprietăți, precum marcajul temporal al trimiterii. Acestea sunt cunoscute ca *adnotări*. Pentru a vizualiza toate adnotările mesajului, folosiți următoarea comandă:

    ```sh
    az iot hub monitor-events --properties anno --hub-name <hub_name>
    ```

    Înlocuiți `<hub_name>` cu numele folosit pentru IoT Hub.

    You will see messages appear in the console output as they are sent by your IoT device.

    ```output
    Starting event monitor, use ctrl-c to stop...
    {
        "event": {
            "origin": "soil-moisture-sensor",
            "module": "",
            "interface": "",
            "component": "",
            "properties": {},
            "annotations": {
                "iothub-connection-device-id": "soil-moisture-sensor",
                "iothub-connection-auth-method": "{\"scope\":\"device\",\"type\":\"sas\",\"issuer\":\"iothub\",\"acceptingIpFilterRule\":null}",
                "iothub-connection-auth-generation-id": "637553997165220462",
                "iothub-enqueuedtime": 1619976150288,
                "iothub-message-source": "Telemetry",
                "x-opt-sequence-number": 1379,
                "x-opt-offset": "550576",
                "x-opt-enqueued-time": 1619976150277
            },
            "payload": "{\"soil_moisture\": 381}"
        }
    }
    ```

    Valorile orei din adnotări sunt exprimate în [timp UNIX](https://wikipedia.org/wiki/Unix_time), reprezentând numărul de secunde de la miezul nopții din 1<sup>ianuarie</sup> 1970.

    Exit the event monitor when you are done.

### Sarcină - controlați dispozitivul IoT

De asemenea, puteți folosi Azure CLI pentru a apela metode directe pe dispozitivul IoT.

1. Executați următoarea comandă în linia de comandă sau în terminal pentru a invoca metoda `relay_on` pe dispozitivul IoT:

    ```sh
    az iot hub invoke-device-method --device-id soil-moisture-sensor \
                                    --method-name relay_on \
                                    --method-payload '{}' \
                                    --hub-name <hub_name>
    ```

    Înlocuiți `<hub_name>` cu numele folosit pentru IoT Hub.

    This sends a direct method request for the method specified by `method-name`. Direct methods can take a payload containing data for the method, and this can be specified in the `method-payload` parameter as JSON.

    You will see the relay turn on, and the corresponding output from your IoT device:

    ```output
    Direct method received -  relay_on
    ```

1. Repetați pasul de mai sus, dar setați `--method-name` la `relay_off`. Veți vedea releul oprindu-se și rezultatul corespunzător de la dispozitivul IoT.

---

## 🚀 Provocare

Nivelul gratuit al IoT Hub permite 8.000 de mesaje pe zi. Codul pe care l-ați scris trimite mesaje de telemetrie la fiecare 10 secunde. Câte mesaje pe zi înseamnă un mesaj la fiecare 10 secunde?

Gândiți-vă cât de des ar trebui trimise măsurătorile umidității solului. Cum puteți modifica codul pentru a vă încadra în nivelul gratuit și a verifica atât de des cât este necesar, dar nu prea des? Ce s-ar întâmpla dacă ați dori să adăugați un al doilea dispozitiv?

## Test după lecție

[Test după lecție](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/16)

## Recapitulare și studiu individual

SDK-ul IoT Hub este open source atât pentru Arduino, cât și pentru Python. În depozitele de cod de pe GitHub există mai multe exemple care arată cum să lucrați cu diferite funcționalități IoT Hub.

* Dacă folosiți un Wio Terminal, consultați [exemplele Arduino de pe GitHub](https://github.com/Azure/azure-iot-pal-arduino/tree/master/pal/samples)
* Dacă folosiți un Raspberry Pi sau un dispozitiv virtual, consultați [exemplele Python de pe GitHub](https://github.com/Azure/azure-iot-sdk-python/tree/master/azure-iot-hub/samples)

## Temă

[Aflați despre serviciile cloud](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Declinare a responsabilității**:
Acest document a fost tradus folosind serviciul de traducere AI [Co-op Translator](https://github.com/Azure/co-op-translator). În timp ce ne străduim pentru acuratețe, vă rugăm să rețineți că traducerile automate pot conține erori sau inexactități. Documentul original în limba sa nativă trebuie considerat sursa autorizată. Pentru informații critice, se recomandă traducerea profesională realizată de un om. Nu ne asumăm responsabilitatea pentru eventualele neînțelegeri sau interpretări greșite care decurg din utilizarea acestei traduceri.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->