# Kør din frugtdetektor på kanten

![En sketchnote-oversigt over denne lektion](../../../../../translated_images/da/lesson-17.bc333c3c35ba8e42.webp)

> Sketchnote af [Nitya Narasimhan](https://github.com/nitya). Klik på billedet for at se en større version.

Denne video giver et overblik over, hvordan man kører billedklassifikatorer på IoT-enheder, hvilket er emnet for denne lektion.

[![Custom Vision AI på Azure IoT Edge](https://img.youtube.com/vi/_K5fqGLO8us/0.jpg)](https://www.youtube.com/watch?v=_K5fqGLO8us)

## Quiz før lektionen

[Quiz før lektionen](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/33)

## Introduktion

I den sidste lektion brugte du din billedklassifikator til at klassificere moden og umoden frugt. Et billede taget med kameraet på din IoT-enhed blev sendt over internettet til en skytjeneste. Disse kald tager tid, koster penge og kan, afhængigt af den type billeddata, du bruger, have konsekvenser for privatlivets fred.

I denne lektion lærer du, hvordan du kører maskinlærings (ML) modeller på kanten – på IoT-enheder, der kører på dit eget netværk, i stedet for i skyen. Du lærer om fordelene og ulemperne ved edge computing sammenlignet med cloud computing, hvordan du udruller din AI-model på kanten, og hvordan du får adgang til den fra din IoT-enhed.

I denne lektion gennemgår vi:

* [Edge computing](#edge-computing)
* [Azure IoT Edge](#Azure-IoT-Edge)
* [Registrer en IoT Edge-enhed](#register-an-iot-edge-device)
* [Konfigurer en IoT Edge-enhed](#set-up-an-iot-edge-device)
* [Eksportér din model](#export-your-model)
* [Klargør din container til udrulning](#prepare-your-container-for-deployment)
* [Udrul din container](#deploy-your-container)
* [Brug din IoT Edge-enhed](#use-your-iot-edge-device)

## Edge computing

Edge computing går ud på at have computere, der behandler IoT-data så tæt som muligt på det sted, hvor dataene genereres. I stedet for at behandle dataene i skyen flyttes behandlingen ud til skyens kant – dit interne netværk.

![Et arkitekturdiagram, der viser internettjenester i skyen og IoT-enheder på et lokalt netværk](../../../../../translated_images/da/cloud-without-edge.b4da641f6022c95e.webp)

I de hidtidige lektioner har du haft enheder, der indsamlede data og sendte dem til skyen til analyse, hvor serverløse funktioner eller AI-modeller blev kørt i skyen.

![Et arkitekturdiagram, der viser IoT-enheder på et lokalt netværk, som opretter forbindelse til edge-enheder, og disse edge-enheder opretter forbindelse til skyen](../../../../../translated_images/da/cloud-with-edge.1e26462c62c126fe.webp)

Edge computing går ud på at flytte nogle af skytjenesterne ud af skyen og over på computere, der kører på samme netværk som IoT-enhederne, og kun kommunikere med skyen, når det er nødvendigt. Du kan for eksempel køre AI-modeller på edge-enheder for at analysere, om frugt er moden, og kun sende analyseresultater tilbage til skyen, f.eks. antallet af modne frugter sammenlignet med umodne.

✅ Tænk over de IoT-programmer, du har bygget indtil videre. Hvilke dele af dem kunne flyttes ud til kanten?

### Fordele

Fordelene ved edge computing er:

1. **Hastighed** – edge computing er ideelt til tidsfølsomme data, da handlinger udføres på samme netværk som enheden i stedet for at foretage kald over internettet. Det giver højere hastigheder, fordi interne netværk kan køre betydeligt hurtigere end internetforbindelser, og dataene skal rejse en meget kortere afstand.

    > 💁 Selvom optiske kabler bruges til internetforbindelser, så data kan rejse med lysets hastighed, kan det tage tid for data at rejse rundt om jorden til cloududbydere. Hvis du f.eks. sender data fra Europa til skytjenester i USA, tager det mindst 28 ms for dataene at krydse Atlanterhavet i et optisk kabel. Det tager ikke højde for den tid, det tager at få dataene frem til det transatlantiske kabel, konvertere dem fra elektriske signaler til lyssignaler og tilbage igen i den anden ende og derefter sende dem fra det optiske kabel til cloududbyderen.

    Edge computing kræver også mindre netværkstrafik, hvilket mindsker risikoen for, at dine data bliver langsommere på grund af overbelastning af den begrænsede båndbredde, der er til rådighed for en internetforbindelse.

1. **Fjernadgang** – edge computing fungerer, når du har begrænset eller ingen forbindelse, eller når det er for dyrt at bruge forbindelsen hele tiden. Det kan f.eks. være i katastrofeområder, hvor infrastrukturen er begrænset, eller i udviklingslande.

1. **Lavere omkostninger** – indsamling, lagring og analyse af data samt udløsning af handlinger på en edge-enhed mindsker brugen af skytjenester, hvilket kan reducere de samlede omkostninger ved din IoT-applikation. På det seneste er der kommet flere enheder, der er designet til edge computing, såsom AI-acceleratorkort som [Jetson Nano fra NVIDIA](https://developer.nvidia.com/embedded/jetson-nano-developer-kit), der kan køre AI-arbejdsbelastninger ved hjælp af GPU-baseret hardware på enheder, der koster mindre end US$100.

1. **Privatliv og sikkerhed** – med edge computing forbliver dataene på dit netværk og uploades ikke til skyen. Dette foretrækkes ofte for følsomme og personhenførbare oplysninger, især fordi dataene ikke behøver at blive gemt, efter at de er blevet analyseret, hvilket i høj grad mindsker risikoen for datalæk. Det kan f.eks. være medicinske data og optagelser fra overvågningskameraer.

1. **Håndtering af usikre enheder** – hvis du har enheder med kendte sikkerhedsfejl, som du ikke vil forbinde direkte til dit netværk eller internettet, kan du forbinde dem til et separat netværk sammen med en IoT Edge-gatewayenhed. Denne edge-enhed kan derefter også have forbindelse til dit bredere netværk eller internettet og administrere dataflowet frem og tilbage.

1. **Understøttelse af inkompatible enheder** – hvis du har enheder, der ikke kan oprette forbindelse til IoT Hub, f.eks. enheder, der kun kan oprette forbindelse via HTTP, eller enheder, der kun kan oprette forbindelse via Bluetooth, kan du bruge en IoT Edge-enhed som gateway og videresende meddelelser til IoT Hub.

✅ Undersøg det: Hvilke andre fordele kan der være ved edge computing?

### Ulemper

Edge computing har også ulemper, og i nogle tilfælde kan skyen være et bedre valg:

1. **Skalerbarhed og fleksibilitet** – cloud computing kan tilpasse sig netværks- og databehov i realtid ved at tilføje eller reducere servere og andre ressourcer. Hvis du vil tilføje flere edge-computere, skal du tilføje flere enheder manuelt.

1. **Pålidelighed og robusthed** – cloud computing tilbyder flere servere, ofte på flere forskellige placeringer, for at sikre redundans og katastrofeberedskab. Det kræver store investeringer og meget konfigurationsarbejde at opnå samme niveau af redundans på kanten.

1. **Vedligeholdelse** – cloudtjenesteudbydere sørger for vedligeholdelse og opdateringer af systemet.

✅ Undersøg det: Hvilke andre ulemper kan der være ved edge computing?

Ulemperne er i virkeligheden det modsatte af fordelene ved at bruge skyen – du skal selv opbygge og administrere disse enheder i stedet for at støtte dig til cloududbydernes ekspertise og skala.

Nogle af risiciene afbødes af selve edge computing. Hvis du f.eks. har en edge-enhed på en fabrik, der indsamler data fra maskiner, behøver du ikke tænke på visse scenarier for katastrofeberedskab. Hvis strømmen går på fabrikken, behøver du ikke en ekstra edge-enhed, da de maskiner, der genererer de data, som edge-enheden behandler, også vil være uden strøm.

I IoT-systemer vil du ofte have en blanding af cloud computing og edge computing, hvor du udnytter de enkelte tjenester efter systemets, kundernes og de ansvarliges behov.

## Azure IoT Edge

![Azure IoT Edge-logoet](../../../../../translated_images/da/azure-iot-edge-logo.c1c076749b5cba2e.webp)

Azure IoT Edge er en tjeneste, der kan hjælpe dig med at flytte arbejdsbelastninger ud af skyen og ud til kanten. Du konfigurerer en enhed som en edge-enhed og kan derefter udrulle kode til den fra skyen. Det giver dig mulighed for at kombinere skyens og kantens funktioner.

> 🎓 *Arbejdsbelastninger* er en betegnelse for enhver tjeneste, der udfører en form for arbejde, f.eks. AI-modeller, applikationer eller serverløse funktioner.

Du kan f.eks. træne en billedklassifikator i skyen og derefter udrulle den fra skyen til en edge-enhed. Din IoT-enhed sender derefter billeder til edge-enheden til klassificering i stedet for at sende billederne over internettet. Hvis du vil udrulle en ny version af modellen, kan du træne den i skyen og bruge IoT Edge til at opdatere modellen på edge-enheden til den nye version.

> 🎓 Software, der udrulles til IoT Edge, kaldes *moduler*. IoT Edge kører som standard moduler, der kommunikerer med IoT Hub, f.eks. `edgeAgent` og `edgeHub` moduler. Når du udruller en billedklassifikator, udrulles den som et ekstra modul.

IoT Edge er indbygget i IoT Hub, så du kan administrere edge-enheder med den samme tjeneste, som du bruger til at administrere IoT-enheder, og med samme sikkerhedsniveau.

IoT Edge kører kode fra *containere* – selvstændige applikationer, der kører isoleret fra resten af applikationerne på din computer. Når du kører en container, fungerer den som en separat computer, der kører inde i din computer, med sin egen software, sine egne tjenester og applikationer. Det meste af tiden kan containere ikke få adgang til noget på din computer, medmindre du vælger at dele noget, f.eks. en mappe, med containeren. Containeren eksponerer derefter tjenester via en åben port, som du kan oprette forbindelse til eller eksponere for dit netværk.

![En webanmodning, der omdirigeres til en container](../../../../../translated_images/da/container-web-browser.4ee81dd4f0d8838c.webp)

Du kan f.eks. have en container med et websted, der kører på port 80, som er standardporten for HTTP, og derefter eksponere det fra din computer på port 80.

✅ Undersøg det: Læs om containere og tjenester som Docker eller Moby.

Du kan bruge Custom Vision til at downloade billedklassifikatorer og udrulle dem som containere, enten direkte på en enhed eller via IoT Edge. Når de kører i en container, kan du få adgang til dem via den samme REST API som cloudversionen, men med slutpunktet rettet mod den edge-enhed, der kører containeren.

## Registrer en IoT Edge-enhed

Hvis du vil bruge en IoT Edge-enhed, skal den registreres i IoT Hub.

### Opgave – registrer en IoT Edge-enhed

1. Opret en IoT Hub i `fruit-quality-detector` . Giv den et unikt navn baseret på `fruit-quality-detector`.

1. Registrer en IoT Edge-enhed med navnet `fruit-quality-detector-edge` i din IoT Hub. Kommandoen til dette ligner den, der bruges til at registrere en enhed, som ikke er en edge-enhed, bortset fra at du angiver flaget `--edge-enabled` .

    ```sh
    az iot hub device-identity create --edge-enabled \
                                      --device-id fruit-quality-detector-edge \
                                      --hub-name <hub_name>
    ```

    Erstat `<hub_name>` med navnet på din IoT Hub.

1. Hent forbindelsesstrengen til din enhed med følgende kommando:

    ```sh
    az iot hub device-identity connection-string show --device-id fruit-quality-detector-edge \
                                                      --output table \
                                                      --hub-name <hub_name>
    ```

    Erstat `<hub_name>` med navnet på din IoT Hub.

    Take a copy of the connection string that is shown in the output.

## Konfigurer en IoT Edge-enhed

Når du har oprettet registreringen af edge-enheden i din IoT Hub, kan du konfigurere edge-enheden.

### Opgave – installér og start IoT Edge Runtime

**IoT Edge Runtime kører kun Linux-containere.** Den kan køres på Linux eller på Windows ved hjælp af Linux-virtuelle maskiner.

* Hvis du bruger en Raspberry Pi som din IoT-enhed, kører den en understøttet version af Linux og kan være vært for IoT Edge Runtime. Følg vejledningen [Installér Azure IoT Edge til Linux i Microsofts dokumentation](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge?WT.mc_id=academic-17441-jabenn) for at installere IoT Edge og angive forbindelsesstrengen.

    > 💁 Husk, at Raspberry Pi OS er en variant af Debian Linux.

* Hvis du ikke bruger en Raspberry Pi, men har en Linux-computer, kan du køre IoT Edge Runtime. Følg vejledningen [Installér Azure IoT Edge til Linux i Microsofts dokumentation](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge?WT.mc_id=academic-17441-jabenn) for at installere IoT Edge og angive forbindelsesstrengen.

* Hvis du bruger Windows, kan du installere IoT Edge Runtime på en Linux-virtuel maskine ved at følge afsnittet [Installér og start IoT Edge Runtime i hurtigstartvejledningen Udrul dit første IoT Edge-modul på en Windows-enhed i Microsofts dokumentation](https://docs.microsoft.com/azure/iot-edge/quickstart?WT.mc_id=academic-17441-jabenn#install-and-start-the-iot-edge-runtime). Du kan stoppe, når du når til afsnittet *Udrul et modul* .

* Hvis du bruger macOS, kan du oprette en virtuel maskine (VM) i skyen, som du kan bruge til din IoT Edge-enhed. Det er computere, du kan oprette i skyen og få adgang til over internettet. Du kan oprette en Linux-VM, hvor IoT Edge er installeret. Følg vejledningen [Opret en virtuel maskine med IoT Edge](vm-iotedge.md) for at få vejledning i, hvordan du gør dette.

## Eksportér din model

Hvis du vil køre klassifikatoren på kanten, skal den eksporteres fra Custom Vision. Custom Vision kan generere to typer modeller – standardmodeller og kompakte modeller. Kompakte modeller bruger forskellige teknikker til at reducere modellens størrelse, så den bliver lille nok til at kunne downloades og udrulles på IoT-enheder.

Da du oprettede billedklassifikatoren, brugte du *Food* -domænet, som er en version af modellen, der er optimeret til træning på billeder af mad. I Custom Vision kan du ændre projektets domæne og bruge dine træningsdata til at træne en ny model med det nye domæne. Alle de domæner, der understøttes af Custom Vision, findes både som standardmodeller og kompakte modeller.

### Opgave – træn din model med Food-domænet (kompakt) domæne

1. Åbn Custom Vision-portalen på [CustomVision.ai](https://customvision.ai) og log på, hvis du ikke allerede har den åben. Åbn derefter dit `fruit-quality-detector` projekt.

1. Vælg knappen **Indstillinger** -knappen (⚙-ikonet)

1. På listen *Domæner* skal du vælge *Food (kompakt)*

1. Under *Eksportfunktioner*, skal du sørge for, at *Grundlæggende platforme (Tensorflow, CoreML, ONNX, ...)* er valgt.

1. Nederst på siden Indstillinger skal du vælge **Gem ændringer**.

1. Træn modellen igen med knappen **Træn** og vælg *Hurtig træning*.

### Opgave – eksportér din model

Når modellen er trænet, skal den eksporteres som en container.

1. Vælg fanen **Ydeevne** og find din seneste iteration, der blev trænet med det kompakte domæne.

1. Vælg knappen **Eksportér** øverst.

1. Vælg **DockerFile**, og vælg derefter en version, der passer til din edge-enhed:

    * Hvis du kører IoT Edge på en Linux-computer, en Windows-computer eller en virtuel maskine, skal du vælge versionen *Linux* .
    * Hvis du kører IoT Edge på en Raspberry Pi, skal du vælge versionen *ARM (Raspberry Pi 3)* .

    > 🎓 Docker er et af de mest populære værktøjer til håndtering af containere, og en DockerFile er et sæt instruktioner til opsætning af containeren.

1. Vælg **Eksportér** for at få Custom Vision til at oprette de relevante filer, og **Download** for at hente dem i en zip-fil.

1. Gem filerne på din computer, og pak derefter mappen ud.

## Klargør din container til udrulning

![Containere bygges og sendes derefter til et containerregister. Derfra udrulles de til en edge-enhed ved hjælp af IoT Edge](../../../../../translated_images/da/container-edge-flow.c246050dd60ceefd.webp)

Når du har downloadet din model, skal den bygges ind i en container og derefter sendes til et containerregister – en onlineplacering, hvor du kan gemme containere. IoT Edge kan derefter hente containeren fra registeret og sende den til din enhed.

![Azure Container Registry-logoet](../../../../../translated_images/da/azure-container-registry-logo.09494206991d4b29.webp)

Det containerregister, du skal bruge til denne lektion, er Azure Container Registry. Det er ikke en gratis tjeneste, så spar penge ved at sørge for at [rydde op i dit projekt](../../../clean-up.md) når du er færdig.

> 💁 Du kan se omkostningerne ved at bruge Azure Container Registry på [siden med priser for Azure Container Registry](https://azure.microsoft.com/pricing/details/container-registry/?WT.mc_id=academic-17441-jabenn)

### Opgave – installér Docker

For at bygge og udrulle klassificeringsmodellen skal du muligvis installere [Docker](https://www.docker.com/).

Du behøver kun at gøre dette, hvis du planlægger at bygge din container på en anden enhed end den, hvor du installerede IoT Edge. Docker installeres automatisk som en del af installationen af IoT Edge.

1. Hvis du bygger Docker-containeren på en anden enhed end din IoT Edge-enhed, skal du følge installationsvejledningen til Docker på [siden om Docker-installation](https://www.docker.com/products/docker-desktop) for at installere Docker Desktop eller Docker Engine. Sørg for, at programmet kører efter installationen.

### Opgave – opret en containerregisterressource

1. Kør følgende kommando fra din terminal eller kommandoprompt for at oprette en Azure Container Registry-ressource:

    ```sh
    az acr create --resource-group fruit-quality-detector \
                  --sku Basic \
                  --name <Container registry name>
    ```

    Erstat `<Container registry name>` med et unikt navn til dit containerregister, og brug kun bogstaver og tal. Tag udgangspunkt i `fruitqualitydetector`. Dette navn bliver en del af URL-adressen til containerregisteret, så det skal være globalt unikt.

1. Log på Azure Container Registry med følgende kommando:

    ```sh
    az acr login --name <Container registry name>
    ```

    Erstat `<Container registry name>` med det navn, du brugte til dit containerregister.

1. Sæt containerregisteret i administratortilstand, så du kan generere en adgangskode, med følgende kommando:

    ```sh
    az acr update --admin-enabled true \
                 --name <Container registry name>
    ```

    Erstat `<Container registry name>` med det navn, du brugte til dit containerregister.

1. Generér adgangskoder til dit containerregister med følgende kommando:

    ```sh
     az acr credential renew --password-name password \
                             --output table \
                             --name <Container registry name>
    ```

    Erstat `<Container registry name>` med det navn, du brugte til dit containerregister.

    Take a copy of the value of `PASSWORD`, as you will need this later.

### Opgave – byg din container

Det, du downloadede fra Custom Vision, var en DockerFile med instruktioner til, hvordan containeren skal bygges, sammen med programkode, der køres inde i containeren for at være vært for din Custom Vision-model og en REST API, der kan kalde den. Du kan bruge Docker til at bygge en tagget container fra DockerFile og derefter sende den til dit containerregister.

> 🎓 Containere får et tag, der angiver deres navn og version. Når du skal opdatere en container, kan du bygge den med det samme tag, men med en nyere version.

1. Åbn din terminal eller kommandoprompt, og gå til den udpakkede model, du har downloadet fra Custom Vision.

1. Kør følgende kommando for at bygge og tagge imaget:

    ```sh
    docker build --platform <platform> -t <Container registry name>.azurecr.io/classifier:v1 .
    ```

    Erstat `<platform>` med den platform, containeren skal køre på. Hvis du kører IoT Edge på en Raspberry Pi, skal du sætte dette til `linux/armhf`, ellers skal du sætte det til `linux/amd64`.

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

### Opgave – send din container til dit containerregister

1. Brug følgende kommando til at sende din container til dit containerregister:

    ```sh
    docker push <Container registry name>.azurecr.io/classifier:v1
    ```

    Erstat `<Container registry name>` med det navn, du brugte til dit containerregister.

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

1. Du kan kontrollere, at overførslen lykkedes, ved at få vist containerne i dit register med følgende kommando:

    ```sh
    az acr repository list --output table \
                           --name <Container registry name> 
    ```

    Erstat `<Container registry name>` med det navn, du brugte til dit containerregister.

    ```output
    ➜  d4ccc45da0bb478bad287128e1274c3c.DockerFile.Linux az acr repository list --name fruitqualitydetectorjimb --output table
    Result
    ----------
    classifier
    ```

    Du kan se din klassificeringsmodel på listen i resultatet.

## Udrul din container

Nu kan din container udrulles til din IoT Edge-enhed. Før udrulningen skal du definere et udrulningsmanifest – et JSON-dokument med en liste over de moduler, der skal udrulles til edge-enheden.

### Opgave – opret udrulningsmanifestet

1. Opret en ny fil med navnet `deployment.json` et sted på din computer.

1. Føj følgende til denne fil:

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

    > 💁 Du kan finde denne fil i mappen [code-deployment/deployment](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-deployment/deployment) .

    Replace the three instances of`<Container registry name>` with the name you used for your container registry. One is in the `ImageClassifier` module section, the other two are in the `registryCredentials` section.

    Replace `<Container registry password>` in the `registryCredentials` section with your container registry password.

1. Kør følgende kommando fra mappen, der indeholder dit udrulningsmanifest:

    ```sh
    az iot edge set-modules --device-id fruit-quality-detector-edge \
                            --content deployment.json \
                            --hub-name <hub_name>
    ```

    Erstat `<hub_name>` med navnet på din IoT Hub.

    The image classifier module will be deployed to your edge device.

### Opgave – kontrollér, at klassificeringsmodellen kører

1. Opret forbindelse til IoT Edge-enheden:

    * Hvis du bruger en Raspberry Pi til at køre IoT Edge, skal du oprette forbindelse via SSH enten fra din terminal eller via en ekstern SSH-session i VS Code
    * Hvis du kører IoT Edge i en Linux-container på Windows, skal du følge trinnene i [vejledningen til at bekræfte, at konfigurationen lykkedes](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge-on-windows?WT.mc_id=academic-17441-jabenn&view=iotedge-2018-06&tabs=powershell#verify-successful-configuration) for at oprette forbindelse til IoT Edge-enheden.
    * Hvis du kører IoT Edge på en virtuel maskine, kan du oprette forbindelse til maskinen via SSH ved hjælp af `adminUsername` og `password` som du angav, da du oprettede VM'en, samt enten IP-adressen eller DNS-navnet:

        ```sh
        ssh <adminUsername>@<IP address>
        ```

        Eller:

        ```sh
        ssh <adminUsername>@<DNS Name>
        ```

        Indtast din adgangskode, når du bliver bedt om det

1. Når du har oprettet forbindelse, skal du køre følgende kommando for at få listen over IoT Edge-moduler:

    ```sh
    iotedge list
    ```

    > 💁 Du skal muligvis køre denne kommando med `sudo`.

    You will see the running modules:

    ```output
    jim@fruit-quality-detector-jimb:~$ iotedge list
    NAME             STATUS           DESCRIPTION      CONFIG
    ImageClassifier  running          Up 42 minutes    fruitqualitydetectorjimb.azurecr.io/classifier:v1
    edgeAgent        running          Up 42 minutes    mcr.microsoft.com/azureiotedge-agent:1.1
    edgeHub          running          Up 42 minutes    mcr.microsoft.com/azureiotedge-hub:1.1
    ```

1. Kontrollér logfilerne for modulet Image classifier med følgende kommando:

    ```sh
    iotedge logs ImageClassifier
    ```

    > 💁 Du skal muligvis køre denne kommando med `sudo`.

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

### Opgave – test billedklassificeringsmodellen

1. Du kan teste billedklassificeringsmodellen med CURL ved hjælp af IP-adressen eller værtsnavnet på den computer, der kører IoT Edge-agenten. Find IP-adressen:

    * Hvis du bruger den samme maskine, som IoT Edge kører på, kan du bruge `localhost` som værtsnavn.
    * Hvis du bruger en VM, kan du bruge enten VM'ens IP-adresse eller DNS-navn
    * Ellers kan du finde IP-adressen på den maskine, der kører IoT Edge:
      * På Windows 10 skal du følge vejledningen [find din IP-adresse](https://support.microsoft.com/windows/find-your-ip-address-f21a9bbc-c582-55cd-35e0-73431160a1b9?WT.mc_id=academic-17441-jabenn)
      * På macOS skal du følge vejledningen [sådan finder du din IP-adresse på en Mac](https://www.hellotech.com/guide/for/how-to-find-ip-address-on-mac)
      * På Linux skal du følge afsnittet om at finde din private IP-adresse i vejledningen [sådan finder du din IP-adresse i Linux](https://opensource.com/article/18/5/how-find-ip-address-linux)

1. Du kan teste containeren med en lokal fil ved at køre følgende curl-kommando:

    ```sh
    curl --location \
         --request POST 'http://<IP address or name>/image' \
         --header 'Content-Type: image/png' \
         --data-binary '@<file_Name>' 
    ```

    Erstat `<IP address or name>` med IP-adressen eller værtsnavnet på den computer, der kører IoT Edge. Erstat `<file_Name>` med navnet på den fil, der skal testes.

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

    > 💁 Du behøver ikke at angive en forudsigelsesnøgle her, da dette ikke bruger en Azure-ressource. I stedet konfigureres sikkerheden på det interne netværk ud fra de interne sikkerhedsbehov frem for at være afhængig af et offentligt slutpunkt og en API-nøgle.

## Brug din IoT Edge-enhed

Nu, hvor din billedklassificeringsmodel er blevet udrullet til en IoT Edge-enhed, kan du bruge den fra din IoT-enhed.

### Opgave – brug din IoT Edge-enhed

Følg den relevante vejledning for at klassificere billeder med IoT Edge-klassificeringsmodellen:

* [Arduino – Wio Terminal](wio-terminal.md)
* [Enkeltkortcomputer – Raspberry Pi/Virtuel IoT-enhed](single-board-computer.md)

### Genoptræning af modellen

En af ulemperne ved at køre billedklassificeringsmodeller på IoT Edge er, at de ikke er forbundet til dit Custom Vision-projekt. Hvis du ser på fanen **Forudsigelser** i Custom Vision, kan du ikke se de billeder, der blev klassificeret med den edge-baserede klassificeringsmodel.

Det er den forventede adfærd – billeder sendes ikke til skyen for at blive klassificeret, så de vil ikke være tilgængelige i skyen. En af fordelene ved at bruge IoT Edge er beskyttelse af personlige oplysninger, fordi billederne ikke forlader dit netværk. En anden fordel er, at du kan arbejde offline uden at være afhængig af at kunne overføre billeder, når enheden ikke har internetforbindelse. Ulempen er, at det er sværere at forbedre modellen – du skal implementere en anden måde at gemme billeder på, så de kan omklassificeres manuelt for at forbedre og genoptræne billedklassificeringsmodellen.

✅ Tænk over, hvordan du kan overføre billeder for at genoptræne klassificeringsmodellen.

---

## 🚀 Udfordring

Det kan være hurtigere at køre AI-modeller på edge-enheder end i skyen, fordi netværksvejen er kortere. Det kan også være langsommere, fordi den hardware, der kører modellen, muligvis ikke er lige så kraftig som skyens hardware.

Tag tid på nogle kørsler, og sammenlign, om kaldet til din edge-enhed er hurtigere eller langsommere end kaldet til skyen. Tænk over, hvad der kan forklare forskellen – eller manglen på forskel. Undersøg, hvordan man kan køre AI-modeller hurtigere på edge-enheder ved hjælp af specialiseret hardware.

## Quiz efter forelæsningen

[Quiz efter forelæsningen](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/34)

## Gennemgang og selvstudium

* Læs mere om containere på [Wikipedias side om virtualisering på operativsystemniveau](https://wikipedia.org/wiki/OS-level_virtualization)
* Læs mere om edge computing med fokus på, hvordan 5G kan bidrage til at udvide edge computing, i [artiklen »Hvad er edge computing, og hvorfor er det vigtigt?« på NetworkWorld](https://www.networkworld.com/article/3224893/what-is-edge-computing-and-how-it-s-changing-the-network.html)
* Se videoen [»Lær at bruge Azure IoT Edge med en forudbygget AI-tjeneste på edge-enheden til sprogdetektion« fra Learn Live på Microsoft Channel9 for at få mere at vide om, hvordan du kører AI-tjenester i IoT Edge](https://channel9.msdn.com/Shows/Learn-Live/Sharpen-Your-AI-Edge-Skills-Episode-4-Learn-How-to-Use-Azure-IoT-Edge-on-a-Pre-Built-AI-Service-on-t?WT.mc_id=academic-17441-jabenn)

## Opgave

[Kør andre tjenester på edge-enheden](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokument er blevet oversat ved hjælp af AI-oversættelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selvom vi bestræber os på nøjagtighed, skal du være opmærksom på, at automatiserede oversættelser kan indeholde fejl eller unøjagtigheder. Det originale dokument på dets oprindelige sprog bør betragtes som den autoritative kilde. For kritisk information anbefales professionel menneskelig oversættelse. Vi påtager os intet ansvar for misforståelser eller fejltolkninger, der opstår som følge af brugen af denne oversættelse.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->