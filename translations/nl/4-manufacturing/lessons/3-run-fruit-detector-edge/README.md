# Voer je fruitdetector uit aan de edge

![Een schetsnotitie met een overzicht van deze les](../../../../../translated_images/nl/lesson-17.bc333c3c35ba8e42.webp)

> Schetsnotitie door [Nitya Narasimhan](https://github.com/nitya). Klik op de afbeelding voor een grotere versie.

Deze video geeft een overzicht van het uitvoeren van afbeeldingsclassificatoren op IoT-apparaten, het onderwerp van deze les.

[![Custom Vision AI op Azure IoT Edge](https://img.youtube.com/vi/_K5fqGLO8us/0.jpg)](https://www.youtube.com/watch?v=_K5fqGLO8us)

## Quiz voorafgaand aan de les

[Quiz voorafgaand aan de les](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/33)

## Inleiding

In de vorige les heb je je afbeeldingsclassificator gebruikt om rijp en onrijp fruit te classificeren. Je stuurde een afbeelding die met de camera op je IoT-apparaat was gemaakt via internet naar een cloudservice. Dit soort aanroepen kost tijd en geld en kan, afhankelijk van het soort afbeeldingsgegevens dat je gebruikt, gevolgen hebben voor de privacy.

In deze les leer je hoe je machinelearning- (ML) modellen aan de edge uitvoert: op IoT-apparaten in je eigen netwerk, in plaats van in de cloud. Je leert wat de voordelen en nadelen van edge computing zijn ten opzichte van cloudcomputing, hoe je je AI-model aan de edge implementeert en hoe je het vanaf je IoT-apparaat kunt gebruiken.

In deze les behandelen we:

* [Edge computing](#edge-computing)
* [Azure IoT Edge](#Azure-IoT-Edge)
* [Een IoT Edge-apparaat registreren](#register-an-iot-edge-device)
* [Een IoT Edge-apparaat instellen](#set-up-an-iot-edge-device)
* [Je model exporteren](#export-your-model)
* [Je container voorbereiden op implementatie](#prepare-your-container-for-deployment)
* [Je container implementeren](#deploy-your-container)
* [Je IoT Edge-apparaat gebruiken](#use-your-iot-edge-device)

## Edge computing

Bij edge computing worden computers gebruikt om IoT-gegevens zo dicht mogelijk bij de bron te verwerken. In plaats van deze verwerking in de cloud uit te voeren, wordt deze naar de rand van de cloud verplaatst: je interne netwerk.

![Een architectuurdiagram met internetservices in de cloud en IoT-apparaten op een lokaal netwerk](../../../../../translated_images/nl/cloud-without-edge.b4da641f6022c95e.webp)

In de lessen tot nu toe heb je apparaten gegevens laten verzamelen en naar de cloud laten sturen om ze daar te analyseren en serverloze functies of AI-modellen in de cloud uit te voeren.

![Een architectuurdiagram met IoT-apparaten op een lokaal netwerk die verbinding maken met edge-apparaten, en die edge-apparaten die verbinding maken met de cloud](../../../../../translated_images/nl/cloud-with-edge.1e26462c62c126fe.webp)

Bij edge computing worden sommige cloudservices uit de cloud verplaatst naar computers op hetzelfde netwerk als de IoT-apparaten. Alleen indien nodig communiceren ze met de cloud. Je kunt bijvoorbeeld AI-modellen op edge-apparaten uitvoeren om de rijpheid van fruit te analyseren en alleen analyses naar de cloud sturen, zoals het aantal rijpe tegenover onrijpe stukken fruit.

✅ Denk na over de IoT-toepassingen die je tot nu toe hebt gebouwd. Welke onderdelen daarvan kunnen naar de edge worden verplaatst?

### Voordelen

De voordelen van edge computing zijn:

1. **Snelheid** - edge computing is ideaal voor tijdgevoelige gegevens, omdat acties op hetzelfde netwerk als het apparaat worden uitgevoerd in plaats van via internet. Dit zorgt voor hogere snelheden, omdat interne netwerken aanzienlijk sneller kunnen zijn dan internetverbindingen en de gegevens een veel kortere afstand afleggen.

    > 💁 Hoewel glasvezelkabels internetverbindingen mogelijk maken waarbij gegevens zich met de lichtsnelheid verplaatsen, kan het even duren voordat gegevens de cloudproviders aan de andere kant van de wereld bereiken. Als je bijvoorbeeld gegevens vanuit Europa naar cloudservices in de VS stuurt, duurt het minstens 28 ms voordat de gegevens via een glasvezelkabel de Atlantische Oceaan zijn overgestoken. Daarbij is geen rekening gehouden met de tijd die nodig is om de gegevens naar de trans-Atlantische kabel te sturen, ze om te zetten van elektrische signalen naar lichtsignalen en aan de andere kant weer terug, en ze vervolgens vanuit de glasvezelkabel naar de cloudprovider te sturen.

    Bij edge computing is ook minder netwerkverkeer nodig. Daardoor is de kans kleiner dat je gegevens vertragen door congestie op de beperkte bandbreedte van een internetverbinding.

1. **Toegang op afstand** - edge computing werkt wanneer je weinig of geen verbinding hebt, of wanneer een verbinding te duur is om voortdurend te gebruiken. Bijvoorbeeld bij hulpverlening in rampgebieden met beperkte infrastructuur of in ontwikkelingslanden.

1. **Lagere kosten** - door gegevens op het edge-apparaat te verzamelen, op te slaan en te analyseren en er acties te starten, gebruik je minder cloudservices. Daardoor kunnen de totale kosten van je IoT-toepassing dalen. Er zijn de laatste tijd steeds meer apparaten ontworpen voor edge computing, zoals AI-versnellingsborden zoals de [Jetson Nano van NVIDIA](https://developer.nvidia.com/embedded/jetson-nano-developer-kit), waarop AI-workloads met GPU-hardware kunnen worden uitgevoerd op apparaten die minder dan US$100.

1. **Privacy en beveiliging** - met edge computing blijven gegevens op je netwerk en worden ze niet naar de cloud geüpload. Dit heeft vaak de voorkeur voor gevoelige en persoonlijk identificeerbare informatie, vooral omdat gegevens na analyse niet hoeven te worden opgeslagen. Dat verkleint het risico op datalekken aanzienlijk. Voorbeelden zijn medische gegevens en beelden van beveiligingscamera's.

1. **Onveilige apparaten verwerken** - als je apparaten hebt met bekende beveiligingsproblemen die je niet rechtstreeks met je netwerk of internet wilt verbinden, kun je ze verbinden met een apart netwerk waarop een IoT Edge-gatewayapparaat is aangesloten. Dit edge-apparaat kan vervolgens ook verbinding maken met je bredere netwerk of internet en het gegevensverkeer in beide richtingen beheren.

1. **Ondersteuning voor incompatibele apparaten** - als je apparaten hebt die geen verbinding kunnen maken met IoT Hub, bijvoorbeeld apparaten die alleen HTTP-verbindingen ondersteunen of apparaten die alleen Bluetooth hebben, kun je een IoT Edge-apparaat als gateway gebruiken om berichten door te sturen naar IoT Hub.

✅ Doe wat onderzoek: welke andere voordelen kan edge computing hebben?

### Nadelen

Edge computing heeft ook nadelen; in sommige gevallen heeft de cloud de voorkeur:

1. **Schaalbaarheid en flexibiliteit** - cloudcomputing kan zich in realtime aanpassen aan de netwerk- en gegevensbehoeften door servers en andere resources toe te voegen of te verminderen. Om meer edge-computers toe te voegen, moet je handmatig meer apparaten installeren.

1. **Betrouwbaarheid en veerkracht** - cloudcomputing biedt meerdere servers, vaak op meerdere locaties, voor redundantie en herstel na calamiteiten. Om aan de edge hetzelfde niveau van redundantie te bereiken, zijn grote investeringen en veel configuratiewerk nodig.

1. **Onderhoud** - cloudserviceproviders verzorgen systeemonderhoud en updates.

✅ Doe wat onderzoek: welke andere nadelen kan edge computing hebben?

De nadelen zijn eigenlijk het tegenovergestelde van de voordelen van de cloud: je moet deze apparaten zelf bouwen en beheren, in plaats van te vertrouwen op de expertise en schaal van cloudproviders.

Sommige risico's worden beperkt door de aard van edge computing. Als je bijvoorbeeld een edge-apparaat in een fabriek hebt dat gegevens van machines verzamelt, hoef je niet met bepaalde scenario's voor herstel na calamiteiten rekening te houden. Als de stroom in de fabriek uitvalt, heb je geen reserve-edge-apparaat nodig, omdat de machines die de gegevens genereren die het edge-apparaat verwerkt, ook geen stroom hebben.

Voor IoT-systemen wil je vaak een combinatie van cloud- en edge computing, waarbij je elke dienst inzet op basis van de behoeften van het systeem, de klanten en de beheerders ervan.

## Azure IoT Edge

![Het logo van Azure IoT Edge](../../../../../translated_images/nl/azure-iot-edge-logo.c1c076749b5cba2e.webp)

Azure IoT Edge is een service waarmee je workloads uit de cloud naar de edge kunt verplaatsen. Je stelt een apparaat in als edge-apparaat en kunt vanuit de cloud code naar dat apparaat implementeren. Zo kun je de mogelijkheden van de cloud en de edge combineren.

> 🎓 *Workloads* is een term voor elke service die een bepaalde taak uitvoert, zoals AI-modellen, toepassingen of serverloze functies.

Je kunt bijvoorbeeld een afbeeldingsclassificator in de cloud trainen en die vervolgens vanuit de cloud naar een edge-apparaat implementeren. Je IoT-apparaat stuurt dan afbeeldingen naar het edge-apparaat om ze te classificeren, in plaats van de afbeeldingen via internet te versturen. Als je een nieuwe versie van het model wilt implementeren, kun je het in de cloud trainen en IoT Edge gebruiken om het model op het edge-apparaat bij te werken naar de nieuwe versie.

> 🎓 Software die naar IoT Edge wordt geïmplementeerd, wordt *modules*. genoemd. IoT Edge voert standaard modules uit die communiceren met IoT Hub, zoals de `edgeAgent` en `edgeHub` modules. Wanneer je een afbeeldingsclassificator implementeert, wordt deze als een extra module geïmplementeerd.

IoT Edge is ingebouwd in IoT Hub. Je kunt edge-apparaten dus beheren met dezelfde service die je gebruikt om IoT-apparaten te beheren, met hetzelfde beveiligingsniveau.

IoT Edge voert code uit in *containers* - zelfstandige toepassingen die geïsoleerd van de andere toepassingen op je computer worden uitgevoerd. Wanneer je een container uitvoert, gedraagt deze zich als een aparte computer in je computer, met eigen software, services en toepassingen. Meestal hebben containers geen toegang tot iets op je computer, tenzij je ervoor kiest om bijvoorbeeld een map met de container te delen. De container biedt vervolgens services aan via een open poort waarmee je verbinding kunt maken of die je beschikbaar kunt maken op je netwerk.

![Een webverzoek dat wordt omgeleid naar een container](../../../../../translated_images/nl/container-web-browser.4ee81dd4f0d8838c.webp)

Je kunt bijvoorbeeld een container hebben waarop een website op poort 80 draait, de standaardpoort voor HTTP. Je kunt de website vervolgens ook beschikbaar maken vanaf je computer op poort 80.

✅ Doe wat onderzoek: lees meer over containers en services zoals Docker of Moby.

Je kunt Custom Vision gebruiken om afbeeldingsclassificatoren te downloaden en als containers te implementeren, rechtstreeks op een apparaat of via IoT Edge. Zodra ze in een container draaien, zijn ze toegankelijk via dezelfde REST API als de cloudversie, maar dan met het eindpunt dat verwijst naar het edge-apparaat waarop de container draait.

## Een IoT Edge-apparaat registreren

Om een IoT Edge-apparaat te gebruiken, moet het zijn geregistreerd in IoT Hub.

### Taak - een IoT Edge-apparaat registreren

1. Maak een IoT Hub in de `fruit-quality-detector` resourcegroep. Geef deze een unieke naam die is gebaseerd op `fruit-quality-detector`.

1. Registreer in je IoT Hub een IoT Edge-apparaat met de naam `fruit-quality-detector-edge` De opdracht hiervoor lijkt op de opdracht die wordt gebruikt om een apparaat zonder edge te registreren, behalve dat je de vlag `--edge-enabled` meegeeft.

    ```sh
    az iot hub device-identity create --edge-enabled \
                                      --device-id fruit-quality-detector-edge \
                                      --hub-name <hub_name>
    ```

    Vervang `<hub_name>` door de naam van je IoT Hub.

1. Haal de verbindingsreeks van je apparaat op met de volgende opdracht:

    ```sh
    az iot hub device-identity connection-string show --device-id fruit-quality-detector-edge \
                                                      --output table \
                                                      --hub-name <hub_name>
    ```

    Vervang `<hub_name>` door de naam van je IoT Hub.

    Take a copy of the connection string that is shown in the output.

## Een IoT Edge-apparaat instellen

Nadat je de registratie van het edge-apparaat in IoT Hub hebt aangemaakt, kun je het edge-apparaat instellen.

### Taak - de IoT Edge-runtime installeren en starten

**De IoT Edge-runtime voert alleen Linux-containers uit.** Deze kan op Linux worden uitgevoerd, of op Windows met behulp van Linux-virtuele machines.

* Als je een Raspberry Pi als IoT-apparaat gebruikt, draait daarop een ondersteunde versie van Linux en kan deze de IoT Edge-runtime uitvoeren. Volg de handleiding [Azure IoT Edge voor Linux installeren op Microsoft Docs](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge?WT.mc_id=academic-17441-jabenn) om IoT Edge te installeren en de verbindingsreeks in te stellen.

    > 💁 Vergeet niet dat Raspberry Pi OS een variant van Debian Linux is.

* Als je geen Raspberry Pi gebruikt, maar wel een Linux-computer hebt, kun je de IoT Edge-runtime uitvoeren. Volg de handleiding [Azure IoT Edge voor Linux installeren op Microsoft Docs](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge?WT.mc_id=academic-17441-jabenn) om IoT Edge te installeren en de verbindingsreeks in te stellen.

* Als je Windows gebruikt, kun je de IoT Edge-runtime installeren in een Linux-virtuele machine. Volg hiervoor het onderdeel [De IoT Edge-runtime installeren en starten van de snelstartgids voor het implementeren van je eerste IoT Edge-module op een Windows-apparaat op Microsoft Docs](https://docs.microsoft.com/azure/iot-edge/quickstart?WT.mc_id=academic-17441-jabenn#install-and-start-the-iot-edge-runtime). Je kunt stoppen zodra je bij het onderdeel *Een module implementeren* bent.

* Als je macOS gebruikt, kun je een virtuele machine (VM) in de cloud maken voor gebruik als IoT Edge-apparaat. Dit zijn computers die je in de cloud kunt maken en via internet kunt gebruiken. Je kunt een Linux-VM maken waarop IoT Edge is geïnstalleerd. Volg de handleiding [Een virtuele machine maken waarop IoT Edge draait](vm-iotedge.md) voor instructies.

## Je model exporteren

Om de classificator aan de edge uit te voeren, moet deze uit Custom Vision worden geëxporteerd. Custom Vision kan twee soorten modellen genereren: standaardmodellen en compacte modellen. Compacte modellen gebruiken verschillende technieken om de modelgrootte te verkleinen, zodat ze klein genoeg zijn om te downloaden en op IoT-apparaten te implementeren.

Toen je de afbeeldingsclassificator maakte, gebruikte je het *Voedsel* domein, een modelversie die is geoptimaliseerd voor training met afbeeldingen van voedsel. In Custom Vision kun je het domein van je project wijzigen en je trainingsgegevens gebruiken om een nieuw model met het nieuwe domein te trainen. Alle domeinen die door Custom Vision worden ondersteund, zijn beschikbaar als standaard- en compacte versie.

### Taak - train je model met het compacte domein (compacte) voor voedsel

1. Open de Custom Vision-portal op [CustomVision.ai](https://customvision.ai) en meld je aan als deze nog niet geopend is. Open vervolgens je `fruit-quality-detector` project.

1. Selecteer de knop **Instellingen** (de (-pictogram).)

1. Selecteer in de lijst *Domeinen* de optie *Voedsel (compact)*

1. Selecteer onder *Exportmogelijkheden*, en zorg ervoor dat *Basisplatforms (Tensorflow, CoreML, ONNX, ...)* is geselecteerd.

1. Selecteer onderaan de pagina Instellingen **Wijzigingen opslaan**.

1. Train het model opnieuw met de knop **Train** en selecteer *Snel trainen*.

### Taak - je model exporteren

Zodra het model is getraind, moet het als container worden geëxporteerd.

1. Selecteer het tabblad **Prestaties** en zoek de meest recente iteratie die met het compacte domein is getraind.

1. Selecteer de knop **Exporteren** bovenaan.

1. Selecteer **DockerFile**, en kies vervolgens een versie die overeenkomt met je edge-apparaat:

    * Als je IoT Edge uitvoert op een Linux-computer, een Windows-computer of een virtuele machine, selecteer je de versie *Linux* .
    * Als je IoT Edge uitvoert op een Raspberry Pi, selecteer je de versie *ARM (Raspberry Pi 3)* .

    > 🎓 Docker is een van de populairste hulpmiddelen voor het beheren van containers. Een DockerFile is een reeks instructies voor het instellen van de container.

1. Selecteer **Exporteren** om Custom Vision de relevante bestanden te laten maken, en **Downloaden** om ze als zipbestand te downloaden.

1. Sla de bestanden op je computer op en pak de map uit.

## Je container voorbereiden voor implementatie

![Containers worden gebouwd en vervolgens naar een containerregister gepusht. Daarna worden ze vanuit het containerregister met IoT Edge op een edge-apparaat geïmplementeerd.](../../../../../translated_images/nl/container-edge-flow.c246050dd60ceefd.webp)

Zodra je je model hebt gedownload, moet het in een container worden gebouwd en vervolgens naar een containerregister worden gepusht: een online locatie waar je containers kunt opslaan. IoT Edge kan de container vervolgens uit het register downloaden en naar je apparaat pushen.

![Het logo van Azure Container Registry](../../../../../translated_images/nl/azure-container-registry-logo.09494206991d4b29.webp)

Het containerregister dat je voor deze les gebruikt, is Azure Container Registry. Dit is geen gratis service. Zorg er dus voor dat je [je project opruimt](../../../clean-up.md) wanneer je klaar bent.

> 💁 Je kunt de kosten voor het gebruik van Azure Container Registry bekijken op de [prijspagina van Azure Container Registry](https://azure.microsoft.com/pricing/details/container-registry/?WT.mc_id=academic-17441-jabenn)

### Taak - Docker installeren

Om de classifier te bouwen en te implementeren, moet je mogelijk [Docker](https://www.docker.com/).

installeren. Je hoeft dit alleen te doen als je van plan bent je container te bouwen op een ander apparaat dan het apparaat waarop je IoT Edge hebt geïnstalleerd. Bij de installatie van IoT Edge wordt Docker voor je geïnstalleerd.

1. Als je de Docker-container bouwt op een ander apparaat dan je IoT Edge-apparaat, volg je de installatie-instructies voor Docker op de [installatiepagina van Docker](https://www.docker.com/products/docker-desktop) om Docker Desktop of de Docker-engine te installeren. Zorg er na de installatie voor dat Docker actief is.

### Taak - een containerregisterresource maken

1. Voer de volgende opdracht uit in je terminal of opdrachtprompt om een Azure Container Registry-resource te maken:

    ```sh
    az acr create --resource-group fruit-quality-detector \
                  --sku Basic \
                  --name <Container registry name>
    ```

    Vervang `<Container registry name>` door een unieke naam voor je containerregister, met alleen letters en cijfers. Gebruik `fruitqualitydetector`als uitgangspunt. Deze naam wordt onderdeel van de URL voor toegang tot het containerregister en moet daarom wereldwijd uniek zijn.

1. Meld je met de volgende opdracht aan bij Azure Container Registry:

    ```sh
    az acr login --name <Container registry name>
    ```

    Vervang `<Container registry name>` door de naam die je voor je containerregister hebt gebruikt.

1. Schakel de beheerdersmodus in voor het containerregister, zodat je met de volgende opdracht een wachtwoord kunt genereren:

    ```sh
    az acr update --admin-enabled true \
                 --name <Container registry name>
    ```

    Vervang `<Container registry name>` door de naam die je voor je containerregister hebt gebruikt.

1. Genereer met de volgende opdracht wachtwoorden voor je containerregister:

    ```sh
     az acr credential renew --password-name password \
                             --output table \
                             --name <Container registry name>
    ```

    Vervang `<Container registry name>` door de naam die je voor je containerregister hebt gebruikt.

    Take a copy of the value of `PASSWORD`, as you will need this later.

### Taak - je container bouwen

Wat je van Custom Vision hebt gedownload, is een DockerFile met instructies voor het bouwen van de container, samen met toepassingscode die in de container wordt uitgevoerd. Die code host je Custom Vision-model en biedt een REST API om het aan te roepen. Je kunt Docker gebruiken om vanuit de DockerFile een container met een tag te bouwen en deze vervolgens naar je containerregister te pushen.

> 🎓 Containers krijgen een tag toegewezen die de naam en versie ervan aangeeft. Wanneer je een container moet bijwerken, kun je deze met dezelfde tag maar met een nieuwere versie bouwen.

1. Open je terminal of opdrachtprompt en ga naar het uitgepakte model dat je van Custom Vision hebt gedownload.

1. Voer de volgende opdracht uit om de image te bouwen en van een tag te voorzien:

    ```sh
    docker build --platform <platform> -t <Container registry name>.azurecr.io/classifier:v1 .
    ```

    Vervang `<platform>` door het platform waarop deze container wordt uitgevoerd. Als je IoT Edge op een Raspberry Pi uitvoert, stel je dit in op `linux/armhf`, anders stel je dit in op `linux/amd64`.

    > 💁 If you are running this command from the device you are running IoT Edge from, such as running this from your Raspberry Pi, you can omit the `--platform <platform>` part as it defaults to the current platform.

    Replace `<Container registry name>` with the name you used for your container registry.

    > 💁 If you are running on Linux or Raspberry Pi OS you nay need to use `sudo` to run this command.

    Docker will build the image, configuring all the software needed. The image will then be tagged as `classifier:v1`.

    ```output
    ➜  d4ccc45da0bb478bad287128e1274c3c.DockerFile.Linux docker build --platform linux/amd64 -t  fruitqualitydetectorjimb.azurecr.io/classifier:v1 .
    [+] Building 102.4s (11/11) FINISHED
     => [internal] load build definition from Dockerfile
     => => transferring dockerfile: 131B
     => [internal] load .dockerignore
     => => transferring context: 2B
     => [internal] load metadata for docker.io/library/python:3.7-slim
     => [internal] load build context
     => => transferring context: 905B
     => [1/6] FROM docker.io/library/python:3.7-slim@sha256:b21b91c9618e951a8cbca5b696424fa5e820800a88b7e7afd66bba0441a764d6
     => => resolve docker.io/library/python:3.7-slim@sha256:b21b91c9618e951a8cbca5b696424fa5e820800a88b7e7afd66bba0441a764d6
     => => sha256:b4d181a07f8025e00e0cb28f1cc14613da2ce26450b80c54aea537fa93cf3bda 27.15MB / 27.15MB
     => => sha256:de8ecf497b753094723ccf9cea8a46076e7cb845f333df99a6f4f397c93c6ea9 2.77MB / 2.77MB
     => => sha256:707b80804672b7c5d8f21e37c8396f319151e1298d976186b4f3b76ead9f10c8 10.06MB / 10.06MB
     => => sha256:b21b91c9618e951a8cbca5b696424fa5e820800a88b7e7afd66bba0441a764d6 1.86kB / 1.86kB
     => => sha256:44073386687709c437586676b572ff45128ff1f1570153c2f727140d4a9accad 1.37kB / 1.37kB
     => => sha256:3d94f0f2ca798607808b771a7766f47ae62a26f820e871dd488baeccc69838d1 8.31kB / 8.31kB
     => => sha256:283715715396fd56d0e90355125fd4ec57b4f0773f306fcd5fa353b998beeb41 233B / 233B
     => => sha256:8353afd48f6b84c3603ea49d204bdcf2a1daada15f5d6cad9cc916e186610a9f 2.64MB / 2.64MB
     => => extracting sha256:b4d181a07f8025e00e0cb28f1cc14613da2ce26450b80c54aea537fa93cf3bda
     => => extracting sha256:de8ecf497b753094723ccf9cea8a46076e7cb845f333df99a6f4f397c93c6ea9
     => => extracting sha256:707b80804672b7c5d8f21e37c8396f319151e1298d976186b4f3b76ead9f10c8
     => => extracting sha256:283715715396fd56d0e90355125fd4ec57b4f0773f306fcd5fa353b998beeb41
     => => extracting sha256:8353afd48f6b84c3603ea49d204bdcf2a1daada15f5d6cad9cc916e186610a9f
     => [2/6] RUN pip install -U pip
     => [3/6] RUN pip install --no-cache-dir numpy~=1.17.5 tensorflow~=2.0.2 flask~=1.1.2 pillow~=7.2.0
     => [4/6] RUN pip install --no-cache-dir mscviplib==2.200731.16
     => [5/6] COPY app /app
     => [6/6] WORKDIR /app
     => exporting to image
     => => exporting layers
     => => writing image sha256:1846b6f134431f78507ba7c079358ed66d944c0e185ab53428276bd822400386
     => => naming to fruitqualitydetectorjimb.azurecr.io/classifier:v1
    ```

### Taak - je container naar je containerregister pushen

1. Gebruik de volgende opdracht om je container naar je containerregister te pushen:

    ```sh
    docker push <Container registry name>.azurecr.io/classifier:v1
    ```

    Vervang `<Container registry name>` door de naam die je voor je containerregister hebt gebruikt.

    > 💁 If you are running Linux you nay need to use `sudo` to run this command.

    The container will be pushed to the container registry.

    ```output
    ➜  d4ccc45da0bb478bad287128e1274c3c.DockerFile.Linux docker push fruitqualitydetectorjimb.azurecr.io/classifier:v1
    The push refers to repository [fruitqualitydetectorjimb.azurecr.io/classifier]
    5f70bf18a086: Pushed 
    8a1ba9294a22: Pushed 
    56cf27184a76: Pushed 
    b32154f3f5dd: Pushed 
    36103e9a3104: Pushed 
    e2abb3cacca0: Pushed 
    4213fd357bbe: Pushed 
    7ea163ba4dce: Pushed 
    537313a13d90: Pushed 
    764055ebc9a7: Pushed 
    v1: digest: sha256:ea7894652e610de83a5a9e429618e763b8904284253f4fa0c9f65f0df3a5ded8 size: 2423
    ```

1. Je kunt controleren of het pushen is gelukt door met de volgende opdracht de containers in je register weer te geven:

    ```sh
    az acr repository list --output table \
                           --name <Container registry name> 
    ```

    Vervang `<Container registry name>` door de naam die je voor je containerregister hebt gebruikt.

    ```output
    ➜  d4ccc45da0bb478bad287128e1274c3c.DockerFile.Linux az acr repository list --name fruitqualitydetectorjimb --output table
    Result
    ----------
    classifier
    ```

    Je ziet je classifier in de uitvoer staan.

## Je container implementeren

Je container kan nu op je IoT Edge-apparaat worden geïmplementeerd. Daarvoor moet je een implementatiemanifest definiëren: een JSON-document met een lijst van de modules die op het edge-apparaat worden geïmplementeerd.

### Taak - het implementatiemanifest maken

1. Maak een nieuw bestand met de naam `deployment.json` ergens op je computer.

1. Voeg het volgende toe aan dit bestand:

    ```json
    {
        "content": {
            "modulesContent": {
                "$edgeAgent": {
                    "properties.desired": {
                        "schemaVersion": "1.1",
                        "runtime": {
                            "type": "docker",
                            "settings": {
                                "minDockerVersion": "v1.25",
                                "loggingOptions": "",
                                "registryCredentials": {
                                    "ClassifierRegistry": {
                                        "username": "<Container registry name>",
                                        "password": "<Container registry password>",
                                        "address": "<Container registry name>.azurecr.io"
                                      }
                                }
                            }
                        },
                        "systemModules": {
                            "edgeAgent": {
                                "type": "docker",
                                "settings": {
                                    "image": "mcr.microsoft.com/azureiotedge-agent:1.1",
                                    "createOptions": "{}"
                                }
                            },
                            "edgeHub": {
                                "type": "docker",
                                "status": "running",
                                "restartPolicy": "always",
                                "settings": {
                                    "image": "mcr.microsoft.com/azureiotedge-hub:1.1",
                                    "createOptions": "{\"HostConfig\":{\"PortBindings\":{\"5671/tcp\":[{\"HostPort\":\"5671\"}],\"8883/tcp\":[{\"HostPort\":\"8883\"}],\"443/tcp\":[{\"HostPort\":\"443\"}]}}}"
                                }
                            }
                        },
                        "modules": {
                            "ImageClassifier": {
                                "version": "1.0",
                                "type": "docker",
                                "status": "running",
                                "restartPolicy": "always",
                                "settings": {
                                    "image": "<Container registry name>.azurecr.io/classifier:v1",
                                    "createOptions": "{\"ExposedPorts\": {\"80/tcp\": {}},\"HostConfig\": {\"PortBindings\": {\"80/tcp\": [{\"HostPort\": \"80\"}]}}}"
                                }
                            }
                        }
                    }
                },
                "$edgeHub": {
                    "properties.desired": {
                        "schemaVersion": "1.1",
                        "routes": {
                            "upstream": "FROM /messages/* INTO $upstream"
                        },
                        "storeAndForwardConfiguration": {
                            "timeToLiveSecs": 7200
                        }
                    }
                }
            }
        }
    }
    ```

    > 💁 Je vindt dit bestand in de map [code-deployment/deployment](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-deployment/deployment) .

    Replace the three instances of`<Container registry name>` with the name you used for your container registry. One is in the `ImageClassifier` module section, the other two are in the `registryCredentials` section.

    Replace `<Container registry password>` in the `registryCredentials` section with your container registry password.

1. Voer vanuit de map met je implementatiemanifest de volgende opdracht uit:

    ```sh
    az iot edge set-modules --device-id fruit-quality-detector-edge \
                            --content deployment.json \
                            --hub-name <hub_name>
    ```

    Vervang `<hub_name>` door de naam van je IoT Hub.

    The image classifier module will be deployed to your edge device.

### Taak - controleren of de classifier actief is

1. Maak verbinding met het IoT Edge-apparaat:

    * Als je IoT Edge op een Raspberry Pi uitvoert, maak je verbinding via SSH vanuit je terminal of via een externe SSH-sessie in VS Code.
    * Als je IoT Edge uitvoert in een Linux-container op Windows, volg je de stappen in de handleiding [Configuratie succesvol controleren](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge-on-windows?WT.mc_id=academic-17441-jabenn&view=iotedge-2018-06&tabs=powershell#verify-successful-configuration) om verbinding te maken met het IoT Edge-apparaat.
    * Als je IoT Edge uitvoert op een virtuele machine, kun je via SSH verbinding maken met de machine met `adminUsername` en `password` die je hebt ingesteld bij het maken van de VM, en met het IP-adres of de DNS-naam:

        ```sh
        ssh <adminUsername>@<IP address>
        ```

        Of:

        ```sh
        ssh <adminUsername>@<DNS Name>
        ```

        Voer je wachtwoord in wanneer daarom wordt gevraagd.

1. Zodra je verbinding hebt, voer je de volgende opdracht uit om de lijst met IoT Edge-modules op te halen:

    ```sh
    iotedge list
    ```

    > 💁 Mogelijk moet je deze opdracht uitvoeren met `sudo`.

    You will see the running modules:

    ```output
    jim@fruit-quality-detector-jimb:~$ iotedge list
    NAME             STATUS           DESCRIPTION      CONFIG
    ImageClassifier  running          Up 42 minutes    fruitqualitydetectorjimb.azurecr.io/classifier:v1
    edgeAgent        running          Up 42 minutes    mcr.microsoft.com/azureiotedge-agent:1.1
    edgeHub          running          Up 42 minutes    mcr.microsoft.com/azureiotedge-hub:1.1
    ```

1. Controleer de logboeken van de module Image classifier met de volgende opdracht:

    ```sh
    iotedge logs ImageClassifier
    ```

    > 💁 Mogelijk moet je deze opdracht uitvoeren met `sudo`.

    ```output
    jim@fruit-quality-detector-jimb:~$ iotedge logs ImageClassifier
    2021-07-05 20:30:15.387144: I tensorflow/core/platform/cpu_feature_guard.cc:142] Your CPU supports instructions that this TensorFlow binary was not compiled to use: AVX2 FMA
    2021-07-05 20:30:15.392185: I tensorflow/core/platform/profile_utils/cpu_utils.cc:94] CPU Frequency: 2394450000 Hz
    2021-07-05 20:30:15.392712: I tensorflow/compiler/xla/service/service.cc:168] XLA service 0x55ed9ac83470 executing computations on platform Host. Devices:
    2021-07-05 20:30:15.392806: I tensorflow/compiler/xla/service/service.cc:175]   StreamExecutor device (0): Host, Default Version
    Loading model...Success!
    Loading labels...2 found. Success!
     * Serving Flask app "app" (lazy loading)
     * Environment: production
       WARNING: This is a development server. Do not use it in a production deployment.
       Use a production WSGI server instead.
     * Debug mode: off
     * Running on http://0.0.0.0:80/ (Press CTRL+C to quit)
    ```

### Taak - de imageclassifier testen

1. Je kunt CURL gebruiken om de imageclassifier te testen met het IP-adres of de hostnaam van de computer waarop de IoT Edge-agent wordt uitgevoerd. Zoek het IP-adres op:

    * Als je op dezelfde computer zit waarop IoT Edge wordt uitgevoerd, kun je `localhost` als hostnaam gebruiken.
    * Als je een VM gebruikt, kun je het IP-adres of de DNS-naam van de VM gebruiken.
    * Anders kun je het IP-adres opvragen van de computer waarop IoT Edge wordt uitgevoerd:
      * Volg in Windows 10 de handleiding [Je IP-adres zoeken](https://support.microsoft.com/windows/find-your-ip-address-f21a9bbc-c582-55cd-35e0-73431160a1b9?WT.mc_id=academic-17441-jabenn)
      * Volg op macOS de handleiding [Je IP-adres zoeken op een Mac](https://www.hellotech.com/guide/for/how-to-find-ip-address-on-mac)
      * Volg op Linux het gedeelte over het vinden van je privé-IP-adres in de handleiding [Je IP-adres zoeken in Linux](https://opensource.com/article/18/5/how-find-ip-address-linux)

1. Je kunt de container testen met een lokaal bestand door de volgende curl-opdracht uit te voeren:

    ```sh
    curl --location \
         --request POST 'http://<IP address or name>/image' \
         --header 'Content-Type: image/png' \
         --data-binary '@<file_Name>' 
    ```

    Vervang `<IP address or name>` door het IP-adres of de hostnaam van de computer waarop IoT Edge wordt uitgevoerd. Vervang `<file_Name>` door de naam van het bestand dat je wilt testen.

    You will see the prediction results in the output:

    ```output
    {
        "created": "2021-07-05T21:44:39.573181",
        "id": "",
        "iteration": "",
        "predictions": [
            {
                "boundingBox": null,
                "probability": 0.9995615482330322,
                "tagId": "",
                "tagName": "ripe"
            },
            {
                "boundingBox": null,
                "probability": 0.0004384400090202689,
                "tagId": "",
                "tagName": "unripe"
            }
        ],
        "project": ""
    }
    ```

    > 💁 Je hoeft hier geen voorspellingssleutel op te geven, omdat hierbij geen Azure-resource wordt gebruikt. In plaats daarvan wordt de beveiliging op het interne netwerk afgestemd op de interne beveiligingsbehoeften, in plaats van te vertrouwen op een openbaar eindpunt en een API-sleutel.

## Je IoT Edge-apparaat gebruiken

Nu je Image Classifier op een IoT Edge-apparaat is geïmplementeerd, kun je deze vanaf je IoT-apparaat gebruiken.

### Taak - je IoT Edge-apparaat gebruiken

Volg de relevante handleiding om afbeeldingen te classificeren met de IoT Edge-classifier:

* [Arduino - Wio Terminal](wio-terminal.md)
* [Computer met één printplaat - Raspberry Pi/Virtueel IoT-apparaat](single-board-computer.md)

### Het model opnieuw trainen

Een van de nadelen van het uitvoeren van imageclassifiers op IoT Edge is dat ze niet verbonden zijn met je Custom Vision-project. Als je in Custom Vision naar het tabblad **Voorspellingen** kijkt, zie je daar geen afbeeldingen die met de edge-classifier zijn geclassificeerd.

Dit is te verwachten: afbeeldingen worden niet naar de cloud gestuurd om te worden geclassificeerd en zijn daarom niet beschikbaar in de cloud. Een van de voordelen van IoT Edge is privacy: afbeeldingen verlaten je netwerk niet. Een ander voordeel is dat je offline kunt werken, zonder afhankelijk te zijn van het uploaden van afbeeldingen wanneer het apparaat geen internetverbinding heeft. Het nadeel is dat je je model moeilijker kunt verbeteren: je moet een andere manier implementeren om afbeeldingen op te slaan, zodat ze handmatig opnieuw kunnen worden geclassificeerd om de imageclassifier te verbeteren en opnieuw te trainen.

✅ Bedenk manieren om afbeeldingen te uploaden om de classifier opnieuw te trainen.

---

## 🚀 Uitdaging

AI-modellen uitvoeren op edge-apparaten kan sneller zijn dan in de cloud, omdat de netwerkverbinding korter is. Het kan ook langzamer zijn, omdat de hardware waarop het model wordt uitgevoerd mogelijk niet zo krachtig is als de cloud.

Voer enkele tijdmetingen uit en vergelijk of een aanroep naar je edge-apparaat sneller of langzamer is dan een aanroep naar de cloud. Bedenk mogelijke redenen voor het verschil, of het ontbreken daarvan. Onderzoek manieren om AI-modellen op edge-apparaten sneller uit te voeren met gespecialiseerde hardware.

## Quiz na de les

[Quiz na de les](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/34)

## Herhaling en zelfstudie

* Lees meer over containers op de [Wikipedia-pagina over virtualisatie op besturingssysteemniveau](https://wikipedia.org/wiki/OS-level_virtualization)
* Lees meer over edge computing, met nadruk op hoe 5G kan bijdragen aan de uitbreiding ervan, in het artikel [Wat is edge computing en waarom is het belangrijk? op NetworkWorld](https://www.networkworld.com/article/3224893/what-is-edge-computing-and-how-it-s-changing-the-network.html)
* Bekijk de video [Leer Azure IoT Edge gebruiken met een vooraf gebouwde AI-service op Edge voor taaldetectie](https://channel9.msdn.com/Shows/Learn-Live/Sharpen-Your-AI-Edge-Skills-Episode-4-Learn-How-to-Use-Azure-IoT-Edge-on-a-Pre-Built-AI-Service-on-t?WT.mc_id=academic-17441-jabenn)

## Opdracht

[Andere services op de edge uitvoeren](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dit document is vertaald met behulp van de AI vertaaldienst [Co-op Translator](https://github.com/Azure/co-op-translator). Hoewel we streven naar nauwkeurigheid, dient u er rekening mee te houden dat geautomatiseerde vertalingen fouten of onnauwkeurigheden kunnen bevatten. Het originele document in de oorspronkelijke taal moet worden beschouwd als de gezaghebbende bron. Voor kritieke informatie wordt professionele menselijke vertaling aanbevolen. Wij zijn niet aansprakelijk voor eventuele misverstanden of verkeerde interpretaties die voortvloeien uit het gebruik van deze vertaling.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->