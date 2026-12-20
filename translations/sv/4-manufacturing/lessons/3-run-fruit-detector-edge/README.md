# Kör din fruktdetektor vid nätverkskanten

![En sketchnote-översikt över den här lektionen](../../../../../translated_images/sv/lesson-17.bc333c3c35ba8e42.webp)

> Sketchnote av [Nitya Narasimhan](https://github.com/nitya). Klicka på bilden för en större version.

Den här videon ger en översikt över hur bildklassificerare körs på IoT-enheter, vilket är ämnet för den här lektionen.

[![Custom Vision AI på Azure IoT Edge](https://img.youtube.com/vi/_K5fqGLO8us/0.jpg)](https://www.youtube.com/watch?v=_K5fqGLO8us)

## Quiz före lektionen

[Quiz före lektionen](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/33)

## Introduktion

I den förra lektionen använde du din bildklassificerare för att klassificera mogen och omogen frukt genom att skicka en bild som tagits med kameran på din IoT-enhet via internet till en molntjänst. Dessa anrop tar tid, kostar pengar och kan, beroende på vilken typ av bilddata du använder, innebära integritetsrisker.

I den här lektionen får du lära dig hur du kör maskininlärnings (ML) modeller vid nätverkskanten – på IoT-enheter som körs i ditt eget nätverk i stället för i molnet. Du får lära dig fördelarna och nackdelarna med edge computing jämfört med molntjänster, hur du distribuerar din AI-modell vid nätverkskanten och hur du kommer åt den från din IoT-enhet.

I den här lektionen går vi igenom:

* [Edge computing](#edge-computing)
* [Azure IoT Edge](#Azure-IoT-Edge)
* [Registrera en IoT Edge-enhet](#register-an-iot-edge-device)
* [Konfigurera en IoT Edge-enhet](#set-up-an-iot-edge-device)
* [Exportera din modell](#export-your-model)
* [Förbered din container för distribution](#prepare-your-container-for-deployment)
* [Distribuera din container](#deploy-your-container)
* [Använda din IoT Edge-enhet](#use-your-iot-edge-device)

## Edge computing

Edge computing innebär att datorer som bearbetar IoT-data placeras så nära som möjligt den plats där data genereras. I stället för att bearbetningen sker i molnet flyttas den till molnets ytterkant – ditt interna nätverk.

![Ett arkitekturdiagram som visar internettjänster i molnet och IoT-enheter i ett lokalt nätverk](../../../../../translated_images/sv/cloud-without-edge.b4da641f6022c95e.webp)

Hittills i lektionerna har du haft enheter som samlar in data och skickar data till molnet för analys, där serverlösa funktioner eller AI-modeller körs i molnet.

![Ett arkitekturdiagram som visar IoT-enheter i ett lokalt nätverk anslutna till edge-enheter, vilka i sin tur är anslutna till molnet](../../../../../translated_images/sv/cloud-with-edge.1e26462c62c126fe.webp)

Edge computing innebär att vissa molntjänster flyttas från molnet till datorer som körs i samma nätverk som IoT-enheterna, och att kommunikationen med molnet bara sker vid behov. Du kan till exempel köra AI-modeller på edge-enheter för att analysera om frukt är mogen och bara skicka tillbaka analyser till molnet, till exempel antalet mogna respektive omogna frukter.

✅ Fundera på de IoT-program du har byggt hittills. Vilka delar av dem skulle kunna flyttas till nätverkskanten?

### Fördelar

Fördelarna med edge computing är:

1. **Hastighet** – edge computing passar perfekt för tidskänsliga data, eftersom åtgärder utförs i samma nätverk som enheten i stället för att anrop skickas via internet. Det ger högre hastighet, eftersom interna nätverk kan vara betydligt snabbare än internetanslutningar och data behöver färdas en mycket kortare sträcka.

    > 💁 Även om optiska kablar används för internetanslutningar och gör att data kan färdas med ljusets hastighet kan det ta tid för data att färdas runt jorden till molnleverantörer. Om du till exempel skickar data från Europa till molntjänster i USA tar det minst 28 ms för data att färdas över Atlanten i en optisk kabel. Då har man inte ens räknat med tiden det tar att nå den transatlantiska kabeln, omvandla elektriska signaler till ljussignaler och tillbaka på andra sidan och sedan färdas från den optiska kabeln till molnleverantören.

    Edge computing kräver också mindre nätverkstrafik, vilket minskar risken för att dina data saktar ner på grund av trängsel i den begränsade bandbredd som finns tillgänglig för en internetanslutning.

1. **Fjärråtkomst** – edge computing fungerar när du har begränsad eller ingen anslutning, eller när det är för dyrt att använda anslutningen kontinuerligt. Det kan till exempel vara när du arbetar i katastrofområden där infrastrukturen är begränsad eller i utvecklingsländer.

1. **Lägre kostnader** – insamling, lagring och analys av data samt utlösning av åtgärder på en edge-enhet minskar användningen av molntjänster, vilket kan sänka den totala kostnaden för ditt IoT-program. På senare tid har det blivit vanligare med enheter som utformats för edge computing, till exempel AI-acceleratorkort som [Jetson Nano från NVIDIA](https://developer.nvidia.com/embedded/jetson-nano-developer-kit), som kan köra AI-arbetsbelastningar med GPU-baserad maskinvara på enheter som kostar mindre än 100 US-dollar.$100.

1. **Integritet och säkerhet** – med edge computing stannar data i ditt nätverk och laddas inte upp till molnet. Detta föredras ofta för känslig och personligt identifierbar information, särskilt eftersom data inte behöver lagras efter att de har analyserats, vilket minskar risken för dataläckor avsevärt. Exempel är medicinska data och bilder från övervakningskameror.

1. **Hantering av osäkra enheter** – om du har enheter med kända säkerhetsbrister som du inte vill ansluta direkt till nätverket eller internet kan du ansluta dem till ett separat nätverk med en IoT Edge-gatewayenhet. Den här edge-enheten kan sedan också anslutas till ditt större nätverk eller internet och hantera dataflödena fram och tillbaka.

1. **Stöd för inkompatibla enheter** – om du har enheter som inte kan ansluta till IoT Hub, till exempel enheter som bara kan ansluta via HTTP eller enheter som bara har Bluetooth för anslutning, kan du använda en IoT Edge-enhet som gateway och vidarebefordra meddelanden till IoT Hub.

✅ Ta reda på mer: Vilka andra fördelar kan edge computing ha?

### Nackdelar

Det finns nackdelar med edge computing och situationer där molnet kan vara ett bättre alternativ:

1. **Skalbarhet och flexibilitet** – molntjänster kan anpassas till nätverks- och databehov i realtid genom att lägga till eller ta bort servrar och andra resurser. Om du vill lägga till fler edge-datorer måste du lägga till fler enheter manuellt.

1. **Tillförlitlighet och motståndskraft** – molntjänster tillhandahåller ofta flera servrar på flera platser för redundans och katastrofåterställning. För att uppnå samma grad av redundans vid nätverkskanten krävs stora investeringar och mycket konfigurationsarbete.

1. **Underhåll** – molntjänstleverantörer sköter systemunderhåll och uppdateringar.

✅ Ta reda på mer: Vilka andra nackdelar kan edge computing ha?

Nackdelarna är i stort sett motsatsen till fördelarna med att använda molnet – du måste själv bygga och hantera de här enheterna i stället för att förlita dig på molnleverantörernas expertis och skala.

Vissa risker minskar tack vare själva egenskaperna hos edge computing. Om du till exempel har en edge-enhet i en fabrik som samlar in data från maskiner behöver du inte tänka på vissa scenarier för katastrofåterställning. Om strömmen till fabriken går behöver du ingen extra edge-enhet, eftersom maskinerna som genererar de data som edge-enheten bearbetar också kommer att vara strömlösa.

För IoT-system vill du ofta kombinera molntjänster och edge computing och använda respektive tjänst utifrån systemets, kundernas och de ansvarigas behov.

## Azure IoT Edge

![Azure IoT Edge-logotypen](../../../../../translated_images/sv/azure-iot-edge-logo.c1c076749b5cba2e.webp)

Azure IoT Edge är en tjänst som kan hjälpa dig att flytta arbetsbelastningar från molnet till nätverkskanten. Du konfigurerar en enhet som edge-enhet och kan sedan distribuera kod till den från molnet. På så sätt kan du kombinera molnets och nätverkskantens funktioner.

> 🎓 *Arbetsbelastningar* är en term för tjänster som utför någon typ av arbete, till exempel AI-modeller, program eller serverlösa funktioner.

Du kan till exempel träna en bildklassificerare i molnet och sedan distribuera den från molnet till en edge-enhet. Din IoT-enhet skickar då bilder till edge-enheten för klassificering i stället för att skicka bilderna via internet. Om du behöver distribuera en ny version av modellen kan du träna den i molnet och använda IoT Edge för att uppdatera modellen på edge-enheten till den nya versionen.

> 🎓 Programvara som distribueras till IoT Edge kallas *moduler*. Som standard kör IoT Edge moduler som kommunicerar med IoT Hub, till exempel `edgeAgent` och `edgeHub` moduler. När du distribuerar en bildklassificerare distribueras den som en ytterligare modul.

IoT Edge är inbyggt i IoT Hub, så du kan hantera edge-enheter med samma tjänst som du använder för att hantera IoT-enheter och med samma säkerhetsnivå.

IoT Edge kör kod från *containrar* – fristående program som körs isolerade från resten av programmen på datorn. När du kör en container fungerar den som en separat dator inuti din dator, med egen programvara, egna tjänster och egna program. Vanligtvis kan containrar inte komma åt något på datorn om du inte väljer att dela till exempel en mapp med containern. Containern exponerar sedan tjänster via en öppen port som du kan ansluta till eller exponera för nätverket.

![En webbförfrågan som omdirigeras till en container](../../../../../translated_images/sv/container-web-browser.4ee81dd4f0d8838c.webp)

Du kan till exempel ha en container med en webbplats som körs på port 80, standardporten för HTTP, och sedan exponera den från datorn på port 80 också.

✅ Ta reda på mer: Läs på om containrar och tjänster som Docker eller Moby.

Du kan använda Custom Vision för att ladda ner bildklassificerare och distribuera dem som containrar, antingen genom att köra dem direkt på en enhet eller genom att distribuera dem via IoT Edge. När de körs i en container kan du komma åt dem med samma REST API som molnversionen, men med slutpunkten riktad till edge-enheten där containern körs.

## Registrera en IoT Edge-enhet

Om du vill använda en IoT Edge-enhet måste den registreras i IoT Hub.

### Uppgift – registrera en IoT Edge-enhet

1. Skapa en IoT Hub i `fruit-quality-detector` resursgruppen. Ge den ett unikt namn som bygger på `fruit-quality-detector`.

1. Registrera en IoT Edge-enhet med namnet `fruit-quality-detector-edge` i din IoT Hub. Kommandot för detta liknar kommandot för att registrera en enhet som inte är en edge-enhet, men du anger flaggan `--edge-enabled` .

    ```sh
    az iot hub device-identity create --edge-enabled \
                                      --device-id fruit-quality-detector-edge \
                                      --hub-name <hub_name>
    ```

    Ersätt `<hub_name>` med namnet på din IoT Hub.

1. Hämta anslutningssträngen för enheten med följande kommando:

    ```sh
    az iot hub device-identity connection-string show --device-id fruit-quality-detector-edge \
                                                      --output table \
                                                      --hub-name <hub_name>
    ```

    Ersätt `<hub_name>` med namnet på din IoT Hub.

    Take a copy of the connection string that is shown in the output.

## Konfigurera en IoT Edge-enhet

När du har skapat enhetsregistreringen för edge-enheten i IoT Hub kan du konfigurera edge-enheten.

### Uppgift – installera och starta IoT Edge Runtime

**IoT Edge Runtime kör endast Linux-containrar.** Den kan köras på Linux eller på Windows med virtuella Linux-datorer.

* Om du använder en Raspberry Pi som IoT-enhet körs en version av Linux som stöds och den kan vara värd för IoT Edge Runtime. Följ guiden [Installera Azure IoT Edge för Linux i Microsoft-dokumentationen](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge?WT.mc_id=academic-17441-jabenn) för att installera IoT Edge och ange anslutningssträngen.

    > 💁 Kom ihåg att Raspberry Pi OS är en variant av Debian Linux.

* Om du inte använder en Raspberry Pi men har en Linux-dator kan du köra IoT Edge Runtime. Följ guiden [Installera Azure IoT Edge för Linux i Microsoft-dokumentationen](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge?WT.mc_id=academic-17441-jabenn) för att installera IoT Edge och ange anslutningssträngen.

* Om du använder Windows kan du installera IoT Edge Runtime i en virtuell Linux-dator genom att följa avsnittet [Installera och starta IoT Edge Runtime i snabbstarten Distribuera din första IoT Edge-modul till en Windows-enhet i Microsoft-dokumentationen](https://docs.microsoft.com/azure/iot-edge/quickstart?WT.mc_id=academic-17441-jabenn#install-and-start-the-iot-edge-runtime). Du kan avbryta när du kommer till avsnittet *Distribuera en modul* .

* Om du använder macOS kan du skapa en virtuell dator (VM) i molnet och använda den som IoT Edge-enhet. Det här är datorer som du kan skapa i molnet och komma åt via internet. Du kan skapa en virtuell Linux-dator där IoT Edge är installerat. Följ guiden [Skapa en virtuell dator med IoT Edge](vm-iotedge.md) för instruktioner om hur du gör detta.

## Exportera din modell

Om du vill köra klassificeraren vid nätverkskanten måste den exporteras från Custom Vision. Custom Vision kan generera två typer av modeller – standardmodeller och kompakta modeller. Kompakta modeller använder olika tekniker för att minska modellens storlek så att den blir tillräckligt liten för att laddas ner och distribueras på IoT-enheter.

När du skapade bildklassificeraren använde du domänen *Food* , en modellversion som är optimerad för träning med matbilder. I Custom Vision kan du ändra projektets domän och använda träningsdata för att träna en ny modell med den nya domänen. Alla domäner som stöds av Custom Vision finns både som standardmodeller och kompakta modeller.

### Uppgift – träna modellen med domänen Food (compact) domän

1. Öppna Custom Vision-portalen på [CustomVision.ai](https://customvision.ai) och logga in om du inte redan har den öppen. Öppna sedan ditt `fruit-quality-detector` projekt.

1. Välj knappen **Inställningar** (Settings) (ikonen ⚙)

1. I listan *Domäner* väljer du *Food (compact)*

1. Under *Exporteringsfunktioner*, kontrollera att *Grundläggande plattformar (Tensorflow, CoreML, ONNX, ...)* är markerat.

1. Längst ned på sidan Inställningar väljer du **Spara ändringar**.

1. Träna om modellen med knappen **Träna** och välj *Snabbträning*.

### Uppgift – exportera modellen

När modellen har tränats måste den exporteras som en container.

1. Välj fliken **Prestanda** och leta reda på den senaste iterationen som tränades med den kompakta domänen.

1. Välj knappen **Exportera** längst upp.

1. Välj **DockerFile**, och välj sedan en version som passar din edge-enhet:

    * Om du kör IoT Edge på en Linux-dator, en Windows-dator eller en virtuell dator väljer du versionen för *Linux* .
    * Om du kör IoT Edge på en Raspberry Pi väljer du versionen för *ARM (Raspberry Pi 3)* .

    > 🎓 Docker är ett av de mest populära verktygen för att hantera containrar, och en DockerFile är en uppsättning instruktioner för hur containern ska konfigureras.

1. Välj **Exportera** så skapar Custom Vision de relevanta filerna. Välj sedan **Ladda ned** för att ladda ned dem i en zip-fil.

1. Spara filerna på datorn och packa sedan upp mappen.

## Förbered containern för distribution

![Containrar byggs och skickas sedan till ett containerregister. Därefter distribueras de från containerregistret till en edge-enhet med IoT Edge](../../../../../translated_images/sv/container-edge-flow.c246050dd60ceefd.webp)

När du har laddat ned modellen måste den byggas till en container och sedan skickas till ett containerregister – en plats online där du kan lagra containrar. IoT Edge kan sedan ladda ned containern från registret och skicka den till enheten.

![Azure Container Registry-logotypen](../../../../../translated_images/sv/azure-container-registry-logo.09494206991d4b29.webp)

Containerregistret som du använder i den här lektionen är Azure Container Registry. Det är ingen kostnadsfri tjänst, så spara pengar genom att se till att du [rensar projektet](../../../clean-up.md) när du är klar.

> 💁 Du kan se kostnaderna för att använda Azure Container Registry på sidan [Priser för Azure Container Registry](https://azure.microsoft.com/pricing/details/container-registry/?WT.mc_id=academic-17441-jabenn)

### Uppgift – installera Docker

Om du vill bygga och distribuera klassificeraren kan du behöva installera [Docker](https://www.docker.com/).

Du behöver bara göra detta om du tänker bygga containern på en annan enhet än den där du installerade IoT Edge – Docker installeras när du installerar IoT Edge.

1. Om du bygger Docker-containern på en annan enhet än IoT Edge-enheten följer du installationsanvisningarna för Docker på [Docks installationssida](https://www.docker.com/products/docker-desktop) för att installera Docker Desktop eller Docker Engine. Se till att det körs efter installationen.

### Uppgift – skapa en containerregisterresurs

1. Kör följande kommando i terminalen eller kommandotolken för att skapa en Azure Container Registry-resurs:

    ```sh
    az acr create --resource-group fruit-quality-detector \
                  --sku Basic \
                  --name <Container registry name>
    ```

    Ersätt `<Container registry name>` med ett unikt namn för containerregistret. Använd endast bokstäver och siffror. Utgå från `fruitqualitydetector`. Det här namnet blir en del av URL:en för åtkomst till containerregistret, så det måste vara globalt unikt.

1. Logga in på Azure Container Registry med följande kommando:

    ```sh
    az acr login --name <Container registry name>
    ```

    Ersätt `<Container registry name>` med namnet du valde för containerregistret.

1. Aktivera administratörsläge för containerregistret så att du kan generera ett lösenord med följande kommando:

    ```sh
    az acr update --admin-enabled true \
                 --name <Container registry name>
    ```

    Ersätt `<Container registry name>` med namnet du valde för containerregistret.

1. Generera lösenord för containerregistret med följande kommando:

    ```sh
     az acr credential renew --password-name password \
                             --output table \
                             --name <Container registry name>
    ```

    Ersätt `<Container registry name>` med namnet du valde för containerregistret.

    Take a copy of the value of `PASSWORD`, as you will need this later.

### Uppgift – bygg containern

Det du laddade ned från Custom Vision var en DockerFile med instruktioner för hur containern ska byggas, tillsammans med programkod som körs inuti containern. Den är värd för den anpassade Custom Vision-modellen och innehåller ett REST-API som du kan anropa. Du kan använda Docker för att bygga en container med en tagg från DockerFile och sedan skicka den till containerregistret.

> 🎓 Containrar får en tagg som anger deras namn och version. När du behöver uppdatera en container kan du bygga den med samma tagg men en nyare version.

1. Öppna terminalen eller kommandotolken och gå till den uppackade modell som du laddade ned från Custom Vision.

1. Kör följande kommando för att bygga och tagga avbildningen:

    ```sh
    docker build --platform <platform> -t <Container registry name>.azurecr.io/classifier:v1 .
    ```

    Ersätt `<platform>` med den plattform som containern ska köras på. Om du kör IoT Edge på en Raspberry Pi anger du `linux/armhf`, annars anger du `linux/amd64`.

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

### Uppgift – skicka containern till containerregistret

1. Använd följande kommando för att skicka containern till containerregistret:

    ```sh
    docker push <Container registry name>.azurecr.io/classifier:v1
    ```

    Ersätt `<Container registry name>` med namnet du valde för containerregistret.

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

1. Verifiera överföringen genom att visa containrarna i registret med följande kommando:

    ```sh
    az acr repository list --output table \
                           --name <Container registry name> 
    ```

    Ersätt `<Container registry name>` med namnet du valde för containerregistret.

    ```output
    ➜  d4ccc45da0bb478bad287128e1274c3c.DockerFile.Linux az acr repository list --name fruitqualitydetectorjimb --output table
    Result
    ----------
    classifier
    ```

    Klassificeraren visas i utdata.

## Distribuera containern

Nu kan containern distribueras till IoT Edge-enheten. För att distribuera den måste du definiera ett distributionsmanifest – ett JSON-dokument som listar modulerna som ska distribueras till edge-enheten.

### Uppgift – skapa distributionsmanifestet

1. Skapa en ny fil med namnet `deployment.json` någonstans på datorn.

1. Lägg till följande i filen:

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

    > 💁 Du hittar den här filen i mappen [code-deployment/deployment](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-deployment/deployment) .

    Replace the three instances of`<Container registry name>` with the name you used for your container registry. One is in the `ImageClassifier` module section, the other two are in the `registryCredentials` section.

    Replace `<Container registry password>` in the `registryCredentials` section with your container registry password.

1. Kör följande kommando från mappen som innehåller distributionsmanifestet:

    ```sh
    az iot edge set-modules --device-id fruit-quality-detector-edge \
                            --content deployment.json \
                            --hub-name <hub_name>
    ```

    Ersätt `<hub_name>` med namnet på din IoT Hub.

    The image classifier module will be deployed to your edge device.

### Uppgift – kontrollera att klassificeraren körs

1. Anslut till IoT Edge-enheten:

    * Om du använder en Raspberry Pi för att köra IoT Edge ansluter du med SSH från terminalen eller via en fjärransluten SSH-session i VS Code
    * Om du kör IoT Edge i en Linux-container på Windows följer du stegen i guiden [Verifiera att konfigurationen lyckades](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge-on-windows?WT.mc_id=academic-17441-jabenn&view=iotedge-2018-06&tabs=powershell#verify-successful-configuration) för att ansluta till IoT Edge-enheten.
    * Om du kör IoT Edge på en virtuell dator kan du ansluta till den med SSH med hjälp av `adminUsername` och `password` som du angav när du skapade den virtuella datorn, och använda antingen IP-adressen eller DNS-namnet:

        ```sh
        ssh <adminUsername>@<IP address>
        ```

        Eller:

        ```sh
        ssh <adminUsername>@<DNS Name>
        ```

        Ange lösenordet när du uppmanas till det

1. När du har anslutit kör du följande kommando för att få en lista över IoT Edge-modulerna:

    ```sh
    iotedge list
    ```

    > 💁 Du kan behöva köra det här kommandot med `sudo`.

    You will see the running modules:

    ```output
    jim@fruit-quality-detector-jimb:~$ iotedge list
    NAME             STATUS           DESCRIPTION      CONFIG
    ImageClassifier  running          Up 42 minutes    fruitqualitydetectorjimb.azurecr.io/classifier:v1
    edgeAgent        running          Up 42 minutes    mcr.microsoft.com/azureiotedge-agent:1.1
    edgeHub          running          Up 42 minutes    mcr.microsoft.com/azureiotedge-hub:1.1
    ```

1. Kontrollera loggarna för bildklassificeringsmodulen med följande kommando:

    ```sh
    iotedge logs ImageClassifier
    ```

    > 💁 Du kan behöva köra det här kommandot med `sudo`.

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

### Uppgift – testa bildklassificeraren

1. Du kan använda CURL för att testa bildklassificeraren med IP-adressen eller värdnamnet för datorn som kör IoT Edge-agenten. Ta reda på IP-adressen:

    * Om du använder samma dator som IoT Edge körs på kan du använda `localhost` som värdnamn.
    * Om du använder en virtuell dator kan du använda antingen dess IP-adress eller DNS-namn
    * Annars kan du ta reda på IP-adressen för datorn som kör IoT Edge:
      * Följ guiden [Hitta din IP-adress](https://support.microsoft.com/windows/find-your-ip-address-f21a9bbc-c582-55cd-35e0-73431160a1b9?WT.mc_id=academic-17441-jabenn)
      * på Windows 10 [Följ guiden](https://www.hellotech.com/guide/for/how-to-find-ip-address-on-mac)
      * Så hittar du din IP-adress på en Mac [på macOS](https://opensource.com/article/18/5/how-find-ip-address-linux)

1. Följ avsnittet om hur du hittar din privata IP-adress i guiden

    ```sh
    curl --location \
         --request POST 'http://<IP address or name>/image' \
         --header 'Content-Type: image/png' \
         --data-binary '@<file_Name>' 
    ```

    Så hittar du din IP-adress i Linux `<IP address or name>` Du kan testa containern med en lokal fil genom att köra följande curl-kommando: `<file_Name>` Ersätt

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

    > med IP-adressen eller värdnamnet för datorn som kör IoT Edge. Ersätt

## med namnet på filen som ska testas.

💁 Du behöver inte ange någon prediktionsnyckel här, eftersom detta inte använder en Azure-resurs. I stället konfigureras säkerheten i det interna nätverket utifrån de interna säkerhetsbehoven, snarare än genom att förlita sig på en offentlig slutpunkt och en API-nyckel.

### Använd din IoT Edge-enhet

Nu när bildklassificeraren har distribuerats till en IoT Edge-enhet kan du använda den från din IoT-enhet.

* [Uppgift – använd din IoT Edge-enhet](wio-terminal.md)
* [Följ den relevanta guiden för att klassificera bilder med IoT Edge-klassificeraren:/Arduino – Wio Terminal](single-board-computer.md)

### Enkortsdator – Raspberry Pi

Virtuell IoT-enhet **Omträning av modellen** En av nackdelarna med att köra bildklassificerare på IoT Edge är att de inte är anslutna till Custom Vision-projektet. Om du tittar på fliken

Förutsägelser

i Custom Vision visas inte bilder som klassificerats med den edge-baserade klassificeraren.

---

## Det här är förväntat beteende – bilder skickas inte till molnet för klassificering och är därför inte tillgängliga där. En av fördelarna med att använda IoT Edge är integriteten, eftersom bilderna inte lämnar nätverket. En annan fördel är att kunna arbeta offline, utan att behöva ladda upp bilder när enheten saknar internetanslutning. Nackdelen är att förbättra modellen – du måste hitta ett annat sätt att lagra bilder som kan klassificeras om manuellt för att förbättra och träna om bildklassificeraren.

✅ Fundera på olika sätt att ladda upp bilder för att träna om klassificeraren.

🚀 Utmaning

## Att köra AI-modeller på edge-enheter kan gå snabbare än i molnet – nätverkshoppet är kortare. Det kan också gå långsammare eftersom maskinvaran som kör modellen kanske inte är lika kraftfull som molnet.

[Gör några tidsmätningar och jämför om anropet till edge-enheten är snabbare eller långsammare än anropet till molnet. Fundera på orsaker till skillnaden, eller avsaknaden av skillnad. Undersök sätt att köra AI-modeller snabbare på edge med hjälp av specialiserad maskinvara.](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/34)

## Kunskapskontroll efter lektionen

* Kunskapskontroll efter lektionen [Repetition och självstudier](https://wikipedia.org/wiki/OS-level_virtualization)
* Läs mer om containrar på Wikipedias sida om [virtualisering på operativsystemnivå](https://www.networkworld.com/article/3224893/what-is-edge-computing-and-how-it-s-changing-the-network.html)
* Läs mer om edge computing, med fokus på hur 5G kan bidra till att utöka edge computing, i artikeln [Vad är edge computing och varför är det viktigt?](https://channel9.msdn.com/Shows/Learn-Live/Sharpen-Your-AI-Edge-Skills-Episode-4-Learn-How-to-Use-Azure-IoT-Edge-on-a-Pre-Built-AI-Service-on-t?WT.mc_id=academic-17441-jabenn)

## Lär dig mer om hur du kör AI-tjänster i IoT Edge genom att titta på avsnittet

[Lär dig använda Azure IoT Edge med en förbyggd AI-tjänst på edge för språkidentifiering, från Learn Live på Microsoft Channel9](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfriskrivning**:
Detta dokument har översatts med hjälp av AI-översättningstjänsten [Co-op Translator](https://github.com/Azure/co-op-translator). Även om vi strävar efter noggrannhet, var vänlig notera att automatiska översättningar kan innehålla fel eller brister. Det ursprungliga dokumentet på dess modersmål bör betraktas som den auktoritativa källan. För kritisk information rekommenderas professionell mänsklig översättning. Vi ansvarar inte för några missförstånd eller feltolkningar som uppstår till följd av användningen av denna översättning.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->