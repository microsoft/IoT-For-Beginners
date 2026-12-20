# Kjør fruktdetektoren din på kanten

![En sketchnote-oversikt over denne leksjonen](../../../../../translated_images/no/lesson-17.bc333c3c35ba8e42.webp)

> Sketchnote av [Nitya Narasimhan](https://github.com/nitya). Klikk på bildet for en større versjon.

Denne videoen gir en oversikt over hvordan bildekategoriserere kjøres på IoT-enheter, temaet som dekkes i denne leksjonen.

[![Custom Vision AI på Azure IoT Edge](https://img.youtube.com/vi/_K5fqGLO8us/0.jpg)](https://www.youtube.com/watch?v=_K5fqGLO8us)

## Quiz før leksjonen

[Quiz før leksjonen](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/33)

## Innledning

I forrige leksjon brukte du bildekategorisereren til å kategorisere moden og umoden frukt. Du sendte et bilde tatt med kameraet på IoT-enheten din over internett til en skytjeneste. Disse kallene tar tid, koster penger, og avhengig av typen bildedata du bruker, kan de også få konsekvenser for personvernet.

I denne leksjonen skal du lære om hvordan du kjører (ML) modeller på kanten – på IoT-enheter som kjører i ditt eget nettverk, i stedet for i skyen. Du lærer om fordelene og ulempene ved kantdatabehandling sammenlignet med skybasert databehandling, hvordan du distribuerer AI-modellen din til kanten, og hvordan du får tilgang til den fra IoT-enheten din.

I denne leksjonen skal vi gå gjennom:

* [Kantdatabehandling](#edge-computing)
* [Azure IoT Edge](#Azure-IoT-Edge)
* [Registrere en IoT Edge-enhet](#register-an-iot-edge-device)
* [Konfigurere en IoT Edge-enhet](#set-up-an-iot-edge-device)
* [Eksportere modellen din](#export-your-model)
* [Klargjøre beholderen for distribusjon](#prepare-your-container-for-deployment)
* [Distribuere beholderen](#deploy-your-container)
* [Bruke IoT Edge-enheten din](#use-your-iot-edge-device)

## Kantdatabehandling

Kantdatabehandling innebærer at datamaskiner behandler IoT-data så nær som mulig stedet der dataene genereres. I stedet for å utføre denne behandlingen i skyen, flyttes den til kanten av skyen – det interne nettverket ditt.

![Et arkitekturdiagram som viser internettjenester i skyen og IoT-enheter i et lokalt nettverk](../../../../../translated_images/no/cloud-without-edge.b4da641f6022c95e.webp)

I leksjonene så langt har du hatt enheter som samler inn data og sender dem til skyen for analyse, der serverløse funksjoner eller AI-modeller kjøres i skyen.

![Et arkitekturdiagram som viser IoT-enheter i et lokalt nettverk som kobler seg til kantenheter, og disse kantenhetene som kobler seg til skyen](../../../../../translated_images/no/cloud-with-edge.1e26462c62c126fe.webp)

Kantdatabehandling innebærer å flytte noen skytjenester ut av skyen og over på datamaskiner som kjører i samme nettverk som IoT-enhetene, og bare kommuniserer med skyen når det er nødvendig. Du kan for eksempel kjøre AI-modeller på kantenheter for å analysere hvor moden frukten er, og bare sende analyseresultater tilbake til skyen, for eksempel antallet modne fruktstykker sammenlignet med umodne.

✅ Tenk på IoT-applikasjonene du har laget så langt. Hvilke deler av dem kunne flyttes ut til kanten?

### Fordeler

Fordelene ved kantdatabehandling er:

1. **Hastighet** – kantdatabehandling passer godt for data som er tidskritiske, siden handlinger utføres på samme nettverk som enheten, i stedet for at det sendes forespørsler over internett. Dette gir høyere hastigheter, ettersom interne nettverk kan være betydelig raskere enn internettforbindelser, og dataene må reise en mye kortere avstand.

    > 💁 Selv om optiske kabler brukes til internettforbindelser, slik at data kan reise med lysets hastighet, kan det ta tid for data å reise rundt jorden til skyleverandører. Hvis du for eksempel sender data fra Europa til skytjenester i USA, tar det minst 28 ms for dataene å krysse Atlanterhavet i en optisk kabel. Da ser vi bort fra tiden det tar å få dataene fram til den transatlantiske kabelen, konvertere dem fra elektriske signaler til lyssignaler og tilbake igjen på den andre siden, og deretter fra den optiske kabelen til skyleverandøren.

    Kantdatabehandling krever også mindre nettverkstrafikk, noe som reduserer risikoen for at dataene dine blir forsinket på grunn av overbelastning av den begrensede båndbredden som er tilgjengelig for en internettforbindelse.

1. **Fjernbruk** – kantdatabehandling fungerer når du har begrenset eller ingen tilkobling, eller når tilkoblingen er for dyr til å brukes kontinuerlig. For eksempel når du arbeider i humanitære katastrofeområder med begrenset infrastruktur, eller i utviklingsland.

1. **Lavere kostnader** – datainnsamling, lagring, analyse og utløsning av handlinger på kantenheten reduserer bruken av skytjenester, noe som kan redusere de samlede kostnadene for IoT-applikasjonen din. I det siste har det kommet flere enheter som er laget for kantdatabehandling, for eksempel AI-akseleratorkort som [Jetson Nano fra NVIDIA](https://developer.nvidia.com/embedded/jetson-nano-developer-kit), som kan kjøre AI-arbeidsbelastninger ved hjelp av GPU-basert maskinvare på enheter som koster mindre enn 100 amerikanske dollar.$100.

1. **Personvern og sikkerhet** – med kantdatabehandling forblir dataene i nettverket ditt og lastes ikke opp til skyen. Dette foretrekkes ofte for sensitive og personidentifiserbare opplysninger, særlig fordi dataene ikke trenger å lagres etter at de er analysert. Det reduserer risikoen for datalekkasjer betydelig. Eksempler er medisinske data og opptak fra overvåkingskameraer.

1. **Håndtering av usikre enheter** – hvis du har enheter med kjente sikkerhetssvakheter som du ikke vil koble direkte til nettverket eller internett, kan du koble dem til et separat nettverk med en IoT Edge-gatewayenhet. Denne kantenheten kan også kobles til det større nettverket eller internett, og håndtere dataflyten begge veier.

1. **Støtte for inkompatible enheter** – hvis du har enheter som ikke kan koble seg til IoT Hub, for eksempel enheter som bare kan koble seg til via HTTP eller enheter som bare har Bluetooth-tilkobling, kan du bruke en IoT Edge-enhet som gateway og videresende meldinger til IoT Hub.

✅ Gjør litt research: Hvilke andre fordeler kan kantdatabehandling ha?

### Ulemper

Kantdatabehandling har også ulemper, og i noen tilfeller kan skyen være et bedre alternativ:

1. **Skalerbarhet og fleksibilitet** – skybasert databehandling kan tilpasses nettverks- og databehov i sanntid ved å legge til eller redusere antallet servere og andre ressurser. Hvis du vil ha flere kantdatamaskiner, må du legge til flere enheter manuelt.

1. **Pålitelighet og robusthet** – skybasert databehandling tilbyr flere servere, ofte på flere steder, for redundans og gjenoppretting etter katastrofer. Det krever store investeringer og mye konfigurasjonsarbeid å oppnå samme grad av redundans på kanten.

1. **Vedlikehold** – skytjenesteleverandører sørger for systemvedlikehold og oppdateringer.

✅ Gjør litt research: Hvilke andre ulemper kan kantdatabehandling ha?

Ulempene er i hovedsak det motsatte av fordelene ved å bruke skyen – du må bygge og administrere disse enhetene selv, i stedet for å basere deg på skyleverandørenes ekspertise og skala.

Noen av risikoene reduseres av selve egenskapene ved kantdatabehandling. Hvis du for eksempel har en kantenhet på en fabrikk som samler inn data fra maskiner, trenger du ikke å tenke på enkelte scenarioer for gjenoppretting etter katastrofer. Hvis strømmen går på fabrikken, trenger du ikke en reservekantenhet, siden maskinene som genererer dataene kantenheten behandler, også vil være uten strøm.

For IoT-systemer vil du ofte ønske en kombinasjon av sky- og kantdatabehandling, der du bruker hver tjeneste ut fra systemets, kundenes og vedlikeholdernes behov.

## Azure IoT Edge

![Azure IoT Edge-logoen](../../../../../translated_images/no/azure-iot-edge-logo.c1c076749b5cba2e.webp)

Azure IoT Edge er en tjeneste som kan hjelpe deg med å flytte arbeidsbelastninger ut av skyen og ut til kanten. Du konfigurerer en enhet som kantenhet, og fra skyen kan du distribuere kode til denne kantenheten. Dette gjør at du kan kombinere funksjonaliteten i skyen og på kanten.

> 🎓 *Arbeidsbelastninger* er et begrep som brukes om enhver tjeneste som utfører en eller annen type arbeid, for eksempel AI-modeller, applikasjoner eller serverløse funksjoner.

Du kan for eksempel lære opp en bildekategoriserer i skyen og deretter distribuere den fra skyen til en kantenhet. IoT-enheten din sender da bilder til kantenheten for kategorisering, i stedet for å sende bildene over internett. Hvis du vil distribuere en ny versjon av modellen, kan du lære den opp i skyen og bruke IoT Edge til å oppdatere modellen på kantenheten til den nye versjonen.

> 🎓 Programvare som distribueres til IoT Edge, kalles *moduler*. Som standard kjører IoT Edge moduler som kommuniserer med IoT Hub, for eksempel `edgeAgent` og `edgeHub` moduler. Når du distribuerer en bildekategoriserer, distribueres den som en ekstra modul.

IoT Edge er innebygd i IoT Hub, så du kan administrere kantenheter med den samme tjenesten som du bruker til å administrere IoT-enheter, og med samme sikkerhetsnivå.

IoT Edge kjører kode fra *beholdere* – selvstendige applikasjoner som kjører isolert fra resten av applikasjonene på datamaskinen din. Når du kjører en beholder, fungerer den som en egen datamaskin inne i datamaskinen din, med sin egen programvare, tjenester og applikasjoner. Som regel kan beholdere ikke få tilgang til noe på datamaskinen din med mindre du velger å dele noe, for eksempel en mappe, med beholderen. Beholderen gjør deretter tjenester tilgjengelige via en åpen port, som du kan koble deg til eller eksponere for nettverket ditt.

![En nettforespørsel som viderekobles til en beholder](../../../../../translated_images/no/container-web-browser.4ee81dd4f0d8838c.webp)

Du kan for eksempel ha en beholder som kjører et nettsted på port 80, standardporten for HTTP, og deretter eksponere den fra datamaskinen din på port 80 også.

✅ Gjør litt research: Les mer om beholdere og tjenester som Docker eller Moby.

Du kan bruke Custom Vision til å laste ned bildekategoriserere og distribuere dem som beholdere, enten direkte på en enhet eller via IoT Edge. Når de kjører i en beholder, kan du få tilgang til dem med det samme REST API-et som brukes for skyversjonen, men med et endepunkt som peker til kantenheten der beholderen kjører.

## Registrere en IoT Edge-enhet

Hvis du vil bruke en IoT Edge-enhet, må den registreres i IoT Hub.

### Oppgave – registrer en IoT Edge-enhet

1. Opprett en IoT Hub i `fruit-quality-detector` ressursgruppen. Gi den et unikt navn basert på `fruit-quality-detector`.

1. Registrer en IoT Edge-enhet med navnet `fruit-quality-detector-edge` i IoT Hub. Kommandoen for å gjøre dette ligner på den som brukes til å registrere en enhet som ikke er en kantenhet, bortsett fra at du sender med flagget `--edge-enabled` .

    ```sh
    az iot hub device-identity create --edge-enabled \
                                      --device-id fruit-quality-detector-edge \
                                      --hub-name <hub_name>
    ```

    Erstatt `<hub_name>` med navnet på IoT Hub-en din.

1. Hent tilkoblingsstrengen for enheten din med følgende kommando:

    ```sh
    az iot hub device-identity connection-string show --device-id fruit-quality-detector-edge \
                                                      --output table \
                                                      --hub-name <hub_name>
    ```

    Erstatt `<hub_name>` med navnet på IoT Hub-en din.

    Take a copy of the connection string that is shown in the output.

## Konfigurere en IoT Edge-enhet

Når du har opprettet en registrering av kantenheten i IoT Hub, kan du konfigurere kantenheten.

### Oppgave – installer og start IoT Edge-kjøretidsmiljøet

**IoT Edge-kjøretidsmiljøet kjører bare Linux-beholdere.** Det kan kjøres på Linux eller på Windows ved hjelp av virtuelle Linux-maskiner.

* Hvis du bruker en Raspberry Pi som IoT-enhet, kjører den en støttet Linux-versjon og kan være vert for IoT Edge-kjøretidsmiljøet. Følg [veiledningen for å installere Azure IoT Edge for Linux i Microsoft Learn](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge?WT.mc_id=academic-17441-jabenn) for å installere IoT Edge og angi tilkoblingsstrengen.

    > 💁 Husk at Raspberry Pi OS er en variant av Debian Linux.

* Hvis du ikke bruker en Raspberry Pi, men har en Linux-datamaskin, kan du kjøre IoT Edge-kjøretidsmiljøet. Følg [veiledningen for å installere Azure IoT Edge for Linux i Microsoft Learn](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge?WT.mc_id=academic-17441-jabenn) for å installere IoT Edge og angi tilkoblingsstrengen.

* Hvis du bruker Windows, kan du installere IoT Edge-kjøretidsmiljøet på en virtuell Linux-maskin ved å følge [delen om å installere og starte IoT Edge-kjøretidsmiljøet i hurtigstartveiledningen for å distribuere den første IoT Edge-modulen til en Windows-enhet i Microsoft Learn](https://docs.microsoft.com/azure/iot-edge/quickstart?WT.mc_id=academic-17441-jabenn#install-and-start-the-iot-edge-runtime). Du kan stoppe når du kommer til delen *Distribuer en modul* .

* Hvis du bruker macOS, kan du opprette en virtuell maskin (VM) i skyen for å bruke som IoT Edge-enhet. Dette er datamaskiner du kan opprette i skyen og få tilgang til over internett. Du kan opprette en Linux-VM der IoT Edge er installert. Følg [veiledningen for å opprette en virtuell maskin som kjører IoT Edge](vm-iotedge.md) for å få instruksjoner om hvordan du gjør dette.

## Eksportere modellen din

Hvis du vil kjøre kategorisereren på kanten, må den eksporteres fra Custom Vision. Custom Vision kan generere to typer modeller – standardmodeller og kompakte modeller. Kompakte modeller bruker ulike teknikker for å redusere størrelsen på modellen, slik at den blir liten nok til å lastes ned og distribueres på IoT-enheter.

Da du opprettet bildekategorisereren, brukte du *Food* domenet, en modellversjon som er optimalisert for å lære opp modellen med matbilder. I Custom Vision kan du endre domenet for prosjektet ditt og bruke treningsdataene til å lære opp en ny modell med det nye domenet. Alle domenene som støttes av Custom Vision, finnes som både standardmodeller og kompakte modeller.

### Oppgave – lær opp modellen din med Food (kompakt) domene

1. Åpne Custom Vision-portalen på [CustomVision.ai](https://customvision.ai) og logg på hvis du ikke allerede har den åpen. Åpne deretter `fruit-quality-detector` prosjektet ditt.

1. Velg **Innstillinger** -knappen (tannhjulikonet ⚙)

1. I listen *Domener* velger du *Food (kompakt)*

1. Under *Eksportfunksjoner*, sørg for at *Grunnleggende plattformer (TensorFlow, CoreML, ONNX, ...)* er valgt.

1. Nederst på Innstillinger-siden velger du **Lagre endringer**.

1. Tren modellen på nytt med **Tren** -knappen, og velg *Hurtigtrening*.

### Oppgave – eksporter modellen

Når modellen er trent, må den eksporteres som en container.

1. Velg fanen **Ytelse** og finn den nyeste iterasjonen som ble trent med det kompakte domenet.

1. Velg **Eksporter** -knappen øverst.

1. Velg **DockerFile**, og velg deretter en versjon som passer til edge-enheten din:

    * Hvis du kjører IoT Edge på en Linux- eller Windows-datamaskin eller en virtuell maskin, velger du *Linux* -versjonen.
    * Hvis du kjører IoT Edge på en Raspberry Pi, velger du *ARM (Raspberry Pi 3)* -versjonen.

    > 🎓 Docker er et av de mest populære verktøyene for å administrere containere, og en DockerFile er et sett med instruksjoner for hvordan containeren skal settes opp.

1. Velg **Eksporter** for å få Custom Vision til å opprette de aktuelle filene, og **Last ned** for å laste dem ned i en ZIP-fil.

1. Lagre filene på datamaskinen, og pakk deretter ut mappen.

## Klargjør containeren for distribusjon

![Containere bygges og sendes deretter til et containerregister. Derfra distribueres de til en edge-enhet ved hjelp av IoT Edge](../../../../../translated_images/no/container-edge-flow.c246050dd60ceefd.webp)

Når du har lastet ned modellen, må den bygges inn i en container og sendes til et containerregister – et nettbasert sted der du kan lagre containere. IoT Edge kan deretter laste ned containeren fra registeret og sende den til enheten din.

![Logoen til Azure Container Registry](../../../../../translated_images/no/azure-container-registry-logo.09494206991d4b29.webp)

Containerregisteret du skal bruke i denne leksjonen, er Azure Container Registry. Dette er ikke en gratis tjeneste, så spar penger ved å sørge for at du [rydder opp i prosjektet](../../../clean-up.md) når du er ferdig.

> 💁 Du kan se kostnadene ved å bruke Azure Container Registry på [prissiden for Azure Container Registry](https://azure.microsoft.com/pricing/details/container-registry/?WT.mc_id=academic-17441-jabenn)

### Oppgave – installer Docker

For å bygge og distribuere klassifisereren må du kanskje installere [Docker](https://www.docker.com/).

Du trenger bare å gjøre dette hvis du planlegger å bygge containeren på en annen enhet enn den du installerte IoT Edge på. Docker installeres når du installerer IoT Edge.

1. Hvis du bygger Docker-containeren på en annen enhet enn IoT Edge-enheten, følger du installasjonsinstruksjonene for Docker på [Docker-installasjonssiden](https://www.docker.com/products/docker-desktop) for å installere Docker Desktop eller Docker Engine. Kontroller at det kjører etter installasjonen.

### Oppgave – opprett en containerregisterressurs

1. Kjør følgende kommando fra terminalen eller ledeteksten for å opprette en Azure Container Registry-ressurs:

    ```sh
    az acr create --resource-group fruit-quality-detector \
                  --sku Basic \
                  --name <Container registry name>
    ```

    Erstatt `<Container registry name>` med et unikt navn på containerregisteret ditt, og bruk bare bokstaver og tall. Ta utgangspunkt i `fruitqualitydetector`. Dette navnet blir en del av URL-adressen du bruker for å få tilgang til containerregisteret, så det må være unikt globalt.

1. Logg på Azure Container Registry med følgende kommando:

    ```sh
    az acr login --name <Container registry name>
    ```

    Erstatt `<Container registry name>` med navnet du brukte for containerregisteret.

1. Sett containerregisteret i administratormodus slik at du kan generere et passord, ved å kjøre følgende kommando:

    ```sh
    az acr update --admin-enabled true \
                 --name <Container registry name>
    ```

    Erstatt `<Container registry name>` med navnet du brukte for containerregisteret.

1. Generer passord for containerregisteret med følgende kommando:

    ```sh
     az acr credential renew --password-name password \
                             --output table \
                             --name <Container registry name>
    ```

    Erstatt `<Container registry name>` med navnet du brukte for containerregisteret.

    Take a copy of the value of `PASSWORD`, as you will need this later.

### Oppgave – bygg containeren

Det du lastet ned fra Custom Vision, var en DockerFile med instruksjoner for hvordan containeren skal bygges, sammen med programkode som skal kjøres inne i containeren for å være vert for Custom Vision-modellen og et REST API for å kalle den. Du kan bruke Docker til å bygge en container med en etikett fra DockerFile, og deretter sende den til containerregisteret ditt.

> 🎓 Containere får en etikett som angir navn og versjon. Når du trenger å oppdatere en container, kan du bygge den med den samme etiketten, men med en nyere versjon.

1. Åpne terminalen eller ledeteksten, og gå til den utpakkede modellen du lastet ned fra Custom Vision.

1. Kjør følgende kommando for å bygge og merke avbildningen:

    ```sh
    docker build --platform <platform> -t <Container registry name>.azurecr.io/classifier:v1 .
    ```

    Erstatt `<platform>` med plattformen containeren skal kjøre på. Hvis du kjører IoT Edge på en Raspberry Pi, setter du dette til `linux/armhf`, ellers setter du dette til `linux/amd64`.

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

### Oppgave – send containeren til containerregisteret

1. Bruk følgende kommando for å sende containeren til containerregisteret:

    ```sh
    docker push <Container registry name>.azurecr.io/classifier:v1
    ```

    Erstatt `<Container registry name>` med navnet du brukte for containerregisteret.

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

1. Du kan kontrollere at containeren ble sendt, ved å vise containerne i registeret med følgende kommando:

    ```sh
    az acr repository list --output table \
                           --name <Container registry name> 
    ```

    Erstatt `<Container registry name>` med navnet du brukte for containerregisteret.

    ```output
    ➜  d4ccc45da0bb478bad287128e1274c3c.DockerFile.Linux az acr repository list --name fruitqualitydetectorjimb --output table
    Result
    ----------
    classifier
    ```

    Klassifisereren vises i resultatet.

## Distribuer containeren

Nå kan containeren distribueres til IoT Edge-enheten din. For å gjøre dette må du definere et distribusjonsmanifest – et JSON-dokument som viser modulene som skal distribueres til edge-enheten.

### Oppgave – opprett distribusjonsmanifestet

1. Opprett en ny fil med navnet `deployment.json` et sted på datamaskinen din.

1. Legg til følgende i denne filen:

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

    > 💁 Du finner denne filen i mappen [code-deployment/deployment](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-deployment/deployment) .

    Replace the three instances of`<Container registry name>` with the name you used for your container registry. One is in the `ImageClassifier` module section, the other two are in the `registryCredentials` section.

    Replace `<Container registry password>` in the `registryCredentials` section with your container registry password.

1. Kjør følgende kommando fra mappen som inneholder distribusjonsmanifestet:

    ```sh
    az iot edge set-modules --device-id fruit-quality-detector-edge \
                            --content deployment.json \
                            --hub-name <hub_name>
    ```

    Erstatt `<hub_name>` med navnet på IoT Hub-en din.

    The image classifier module will be deployed to your edge device.

### Oppgave – kontroller at klassifisereren kjører

1. Koble til IoT Edge-enheten:

    * Hvis du bruker en Raspberry Pi til å kjøre IoT Edge, kobler du til med SSH enten fra terminalen eller via en ekstern SSH-økt i VS Code
    * Hvis du kjører IoT Edge i en Linux-container på Windows, følger du trinnene i [veiledningen for å bekrefte at konfigurasjonen er vellykket](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge-on-windows?WT.mc_id=academic-17441-jabenn&view=iotedge-2018-06&tabs=powershell#verify-successful-configuration) for å koble til IoT Edge-enheten.
    * Hvis du kjører IoT Edge på en virtuell maskin, kan du koble til maskinen via SSH ved hjelp av `adminUsername` og `password` som du angav da du opprettet den virtuelle maskinen, og bruke enten IP-adressen eller DNS-navnet:

        ```sh
        ssh <adminUsername>@<IP address>
        ```

        Eller:

        ```sh
        ssh <adminUsername>@<DNS Name>
        ```

        Skriv inn passordet når du blir bedt om det

1. Når du er tilkoblet, kjører du følgende kommando for å vise listen over IoT Edge-moduler:

    ```sh
    iotedge list
    ```

    > 💁 Du må kanskje kjøre denne kommandoen med `sudo`.

    You will see the running modules:

    ```output
    jim@fruit-quality-detector-jimb:~$ iotedge list
    NAME             STATUS           DESCRIPTION      CONFIG
    ImageClassifier  running          Up 42 minutes    fruitqualitydetectorjimb.azurecr.io/classifier:v1
    edgeAgent        running          Up 42 minutes    mcr.microsoft.com/azureiotedge-agent:1.1
    edgeHub          running          Up 42 minutes    mcr.microsoft.com/azureiotedge-hub:1.1
    ```

1. Kontroller loggene for Image classifier-modulen med følgende kommando:

    ```sh
    iotedge logs ImageClassifier
    ```

    > 💁 Du må kanskje kjøre denne kommandoen med `sudo`.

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

### Oppgave – test bildek klassifisereren

1. Du kan bruke CURL til å teste bildek klassifisereren med IP-adressen eller vertsnavnet til datamaskinen som kjører IoT Edge-agenten. Finn IP-adressen:

    * Hvis du er på samme maskin som IoT Edge kjører på, kan du bruke `localhost` som vertsnavn.
    * Hvis du bruker en virtuell maskin, kan du bruke enten IP-adressen eller DNS-navnet til den virtuelle maskinen
    * Ellers kan du finne IP-adressen til maskinen som kjører IoT Edge:
      * Følg veiledningen for å [finne IP-adressen din](https://support.microsoft.com/windows/find-your-ip-address-f21a9bbc-c582-55cd-35e0-73431160a1b9?WT.mc_id=academic-17441-jabenn)
      * på Windows 10 [Følg veiledningen](https://www.hellotech.com/guide/for/how-to-find-ip-address-on-mac)
      * slik finner du IP-adressen på en Mac [på macOS](https://opensource.com/article/18/5/how-find-ip-address-linux)

1. På Linux følger du avsnittet om å finne den private IP-adressen din i veiledningen

    ```sh
    curl --location \
         --request POST 'http://<IP address or name>/image' \
         --header 'Content-Type: image/png' \
         --data-binary '@<file_Name>' 
    ```

    slik finner du IP-adressen din i Linux `<IP address or name>` Du kan teste containeren med en lokal fil ved å kjøre følgende curl-kommando: `<file_Name>` Erstatt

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

    > med IP-adressen eller vertsnavnet til datamaskinen som kjører IoT Edge. Erstatt

## med navnet på filen du vil teste.

💁 Du trenger ikke oppgi en prediksjonsnøkkel her, siden dette ikke bruker en Azure-ressurs. I stedet konfigureres sikkerheten på det interne nettverket ut fra de interne sikkerhetsbehovene, fremfor å basere seg på et offentlig endepunkt og en API-nøkkel.

### Bruk IoT Edge-enheten din

Nå som bildek klassifisereren er distribuert til en IoT Edge-enhet, kan du bruke den fra IoT-enheten din.

* [Oppgave – bruk IoT Edge-enheten din](wio-terminal.md)
* [Følg den relevante veiledningen for å klassifisere bilder med IoT Edge-klassifisereren:/Arduino – Wio Terminal](single-board-computer.md)

### Enkortsdatamaskin – Raspberry Pi

Virtuell IoT-enhet **Tren modellen på nytt** En av ulempene ved å kjøre bildekklassifiserere på IoT Edge er at de ikke er koblet til Custom Vision-prosjektet ditt. Hvis du ser på fanen

Prediksjoner

i Custom Vision, ser du ikke bildene som ble klassifisert med den Edge-baserte klassifisereren.

---

## Dette er forventet oppførsel – bilder sendes ikke til skyen for klassifisering, så de blir ikke tilgjengelige der. En av fordelene med å bruke IoT Edge er personvern, som sikrer at bildene ikke forlater nettverket ditt. En annen fordel er at du kan arbeide frakoblet, uten å være avhengig av å laste opp bilder når enheten ikke har internettforbindelse. Ulempen er at det blir vanskeligere å forbedre modellen – du må implementere en annen måte å lagre bilder på, slik at de kan klassifiseres manuelt på nytt for å forbedre og trene bildekklassifisereren på nytt.

✅ Tenk over hvordan du kan laste opp bilder for å trene klassifisereren på nytt.

🚀 Utfordring

## Kjøring av AI-modeller på edge-enheter kan være raskere enn i skyen – nettverkshoppet er kortere. De kan også være tregere fordi maskinvaren som kjører modellen, kanskje ikke er like kraftig som maskinvaren i skyen.

[Ta noen tidsmålinger og sammenlign om kallet til edge-enheten din er raskere eller tregere enn kallet til skyen. Tenk over årsakene til forskjellen, eller hvorfor det ikke er noen forskjell. Undersøk hvordan du kan kjøre AI-modeller raskere på edge ved hjelp av spesialisert maskinvare.](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/34)

## Quiz etter forelesningen

* Quiz etter forelesningen [Repetisjon og selvstudium](https://wikipedia.org/wiki/OS-level_virtualization)
* Les mer om containere på [siden om virtualisering på operativsystemnivå på Wikipedia](https://www.networkworld.com/article/3224893/what-is-edge-computing-and-how-it-s-changing-the-network.html)
* Les mer om edge-databehandling, med vekt på hvordan 5G kan bidra til å utvide edge-databehandling, i [artikkelen «Hva er edge-databehandling, og hvorfor er det viktig?» på NetworkWorld](https://channel9.msdn.com/Shows/Learn-Live/Sharpen-Your-AI-Edge-Skills-Episode-4-Learn-How-to-Use-Azure-IoT-Edge-on-a-Pre-Built-AI-Service-on-t?WT.mc_id=academic-17441-jabenn)

## Lær mer om å kjøre AI-tjenester i IoT Edge ved å se

[episoden «Lær hvordan du bruker Azure IoT Edge med en forhåndsbygd AI-tjeneste på edge til språkdeteksjon» fra Learn Live på Microsoft Channel9](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokumentet er oversatt ved hjelp av AI-oversettelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selv om vi streber etter nøyaktighet, vær oppmerksom på at automatiske oversettelser kan inneholde feil eller unøyaktigheter. Det opprinnelige dokumentet på originalspråket skal betraktes som den autoritative kilden. For kritisk informasjon anbefales profesjonell menneskelig oversettelse. Vi er ikke ansvarlige for eventuelle misforståelser eller feiltolkninger som oppstår ved bruk av denne oversettelsen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->