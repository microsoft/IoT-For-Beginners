# Flytta din växt till molnet

![En översikt över lektionen som sketchnote](../../../../../translated_images/sv/lesson-8.3f21f3c11159e6a0.webp)

> Sketchnote av [Nitya Narasimhan](https://github.com/nitya). Klicka på bilden för en större version.

Den här lektionen hölls som en del av [IoT for Beginners Project 2 - Digital Agriculture-serien](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) från [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![Anslut enheten till molnet med Azure IoT Hub](https://img.youtube.com/vi/bNxjopXkhvk/0.jpg)](https://youtu.be/bNxjopXkhvk)

## Quiz före lektionen

[Quiz före lektionen](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/15)

## Introduktion

I den förra lektionen lärde du dig hur du ansluter din växt till en MQTT-broker och styr ett relä från serverkod som körs lokalt. Det här utgör grunden för den typ av internetanslutna, automatiserade bevattningssystem som används för allt från enskilda växter i hemmet till kommersiella jordbruk.

IoT-enheten kommunicerade med en offentlig MQTT-broker för att demonstrera principerna, men det här är inte det mest tillförlitliga eller säkra sättet. I den här lektionen får du lära dig om molnet och de IoT-funktioner som offentliga molntjänster erbjuder. Du får också lära dig hur du flyttar din växt från den offentliga MQTT-brokern till en av dessa molntjänster.

I den här lektionen går vi igenom:

* [Vad är molnet?](#what-is-the-cloud)
* [Skapa en molnprenumeration](#create-a-cloud-subscription)
* [Molnbaserade IoT-tjänster](#cloud-iot-services)
* [Skapa en IoT-tjänst i molnet](#create-an-iot-service-in-the-cloud)
* [Kommunicera med IoT Hub](#communicate-with-iot-hub)
* [Anslut enheten till IoT-tjänsten](#connect-your-device-to-the-iot-service)

## Vad är molnet?

Innan molnet, när ett företag ville tillhandahålla tjänster till sina anställda (som databaser eller fillagring), eller till allmänheten (som webbplatser), byggde och drev företaget ett datacenter. Det kunde vara allt från ett rum med ett fåtal datorer till en byggnad med många datorer. Företaget hanterade allt, inklusive:

* Inköp av datorer
* Underhåll av maskinvara
* El och kylning
* Nätverk
* Säkerhet, inklusive att säkra byggnaden och programvaran på datorerna
* Installation och uppdatering av programvara

Det här kunde bli mycket dyrt, kräva en bred uppsättning kompetenta medarbetare och vara mycket långsamt att anpassa vid behov. Om en nätbutik till exempel behövde planera inför en hektisk julhandel, var den tvungen att planera flera månader i förväg för att köpa mer maskinvara, konfigurera den, installera den och installera programvaran som skulle hantera försäljningen. När julhandeln var över och försäljningen sjönk igen stod företaget kvar med datorer som det hade betalat för, men som stod oanvända fram till nästa högsäsong.

✅ Tror du att det här skulle göra det möjligt för företag att agera snabbt? Om en nätbutik för kläder plötsligt blev populär för att en kändis syntes i deras kläder, skulle de då kunna öka sin datorkapacitet tillräckligt snabbt för att hantera den plötsliga ökningen av beställningar?

### Någon annans dator

Molnet beskrivs ofta skämtsamt som ”någon annans dator”. Grundidén var enkel – i stället för att köpa datorer hyr du någon annans dator. Någon annan, en molntjänstleverantör, skulle hantera enorma datacenter. De ansvarade för att köpa och installera maskinvaran, hantera el och kylning, nätverk, byggnadssäkerhet, uppdateringar av maskinvara och programvara – allt. Som kund hyr du de datorer du behöver, hyr fler när efterfrågan ökar och minskar sedan antalet du hyr när efterfrågan sjunker. Dessa molndatacenter finns över hela världen.

![Ett datacenter i Microsofts moln](../../../../../translated_images/sv/azure-region-existing.73f704604f2aa6cb.webp)
![En planerad utbyggnad av ett datacenter i Microsofts moln](../../../../../translated_images/sv/azure-region-planned-expansion.a5074a1e8af74f15.webp)

Dessa datacenter kan vara flera kvadratkilometer stora. Bilderna ovan togs för några år sedan vid ett datacenter i Microsofts moln och visar den ursprungliga storleken samt en planerad utbyggnad. Området som röjts för utbyggnaden är över 5 kvadratkilometer stort.

> 💁 Dessa datacenter kräver så mycket el att vissa har egna kraftverk. Tack vare sin storlek och molnleverantörernas stora investeringar är de vanligtvis mycket miljövänliga. De är effektivare än ett stort antal små datacenter, drivs till största delen med förnybar energi och molnleverantörerna arbetar hårt för att minska avfall och vattenförbrukning samt plantera nya skogar som kompensation för dem som fälls för att ge plats åt datacenter. Du kan läsa mer om hur en molnleverantör arbetar med hållbarhet på [Azures webbplats om hållbarhet](https://azure.microsoft.com/global-infrastructure/sustainability/?WT.mc_id=academic-17441-jabenn).

✅ Gör lite efterforskningar: Läs på om de stora molnplattformarna, till exempel [Azure från Microsoft](https://azure.microsoft.com/?WT.mc_id=academic-17441-jabenn) eller [GCP från Google](https://cloud.google.com). Hur många datacenter har de, och var i världen finns de?

Genom att använda molnet kan företag hålla kostnaderna nere och fokusera på det de gör bäst, samtidigt som de överlåter expertisen inom molntjänster till leverantören. Företag behöver inte längre hyra eller köpa plats i datacenter, betala olika leverantörer för anslutning och el eller anställa experter. I stället kan de betala en enda månadsfaktura till molnleverantören för att få allt omhändertaget.

Molnleverantören kan sedan dra nytta av stordriftsfördelar för att sänka kostnaderna: köpa datorer i stora mängder till lägre priser, investera i verktyg för att minska arbetsbördan för underhåll och till och med utforma och bygga egen maskinvara för att förbättra sitt molnerbjudande.

### Microsoft Azure

Azure är Microsofts molnplattform för utvecklare, och det är den molnplattform du kommer att använda i de här lektionerna. Videon nedan ger en kort översikt över Azure:

[![Video med en översikt över Azure](../../../../../translated_images/sv/what-is-azure-video-thumbnail.20174db09e03bbb8.webp)](https://www.microsoft.com/videoplayer/embed/RE4Ibng?WT.mc_id=academic-17441-jabenn)

## Skapa en molnprenumeration

För att använda molntjänster måste du registrera dig för en prenumeration hos en molnleverantör. I den här lektionen registrerar du dig för en Microsoft Azure-prenumeration. Om du redan har en Azure-prenumeration kan du hoppa över den här uppgiften. Prenumerationsinformationen som beskrivs här stämmer när detta skrivs, men kan ändras.

> 💁 Om du går de här lektionerna via din skola kanske du redan har tillgång till en Azure-prenumeration. Fråga din lärare.

Det finns två olika typer av kostnadsfria Azure-prenumerationer som du kan registrera dig för:

* **Azure for Students** – Det här är en prenumeration för studenter som är 18 år eller äldre. Du behöver inget kreditkort för att registrera dig, och du använder din e-postadress från skolan för att bekräfta att du är student. När du registrerar dig får du US$$100 att använda på molnresurser, samt kostnadsfria tjänster, däribland en kostnadsfri version av en IoT-tjänst. Prenumerationen gäller i 12 månader och du kan förnya den varje år så länge du är student.

* **Kostnadsfri Azure-prenumeration** – Det här är en prenumeration för alla som inte är studenter. Du behöver ett kreditkort för att registrera dig för prenumerationen, men kortet debiteras inte. Det används bara för att verifiera att du är en riktig person och inte en bot. Du får $200 i tillgodohavande att använda för valfri tjänst under de första 30 dagarna, samt kostnadsfria nivåer av Azure-tjänster. När tillgodohavandet är förbrukat debiteras inte kortet, såvida du inte byter till en prenumeration med betalning efter användning.

> 💁 Microsoft erbjuder en Azure for Students Starter-prenumeration för studenter under 18 år, men när detta skrivs stöder den inte några IoT-tjänster.

### Uppgift – registrera dig för en kostnadsfri molnprenumeration

Om du är student och är 18 år eller äldre kan du registrera dig för en Azure for Students-prenumeration. Du måste verifiera dig med en e-postadress från skolan. Du kan göra det på ett av två sätt:

* Registrera dig för GitHubs Student Developer Pack på [education.github.com/pack](https://education.github.com/pack). Det ger dig tillgång till en rad verktyg och erbjudanden, däribland GitHub och Microsoft Azure. När du har registrerat dig för Developer Pack kan du aktivera erbjudandet Azure for Students.

* Registrera dig direkt för ett Azure for Students-konto på [azure.microsoft.com/free/students](https://azure.microsoft.com/free/students/?WT.mc_id=academic-17441-jabenn).

> ⚠️ Om din e-postadress från skolan inte känns igen kan du skapa ett [ärende i det här repot](https://github.com/Microsoft/IoT-For-Beginners/issues) så undersöker vi om den kan läggas till i tillåtelselistan för Azure for Students.

Om du inte är student eller inte har en giltig e-postadress från skolan kan du registrera dig för en kostnadsfri Azure-prenumeration.

* Registrera dig för en kostnadsfri Azure-prenumeration på [azure.microsoft.com/free](https://azure.microsoft.com/free/?WT.mc_id=academic-17441-jabenn)

## Molnbaserade IoT-tjänster

Den offentliga MQTT-testbroker som du har använt är ett utmärkt verktyg när du lär dig, men den har flera nackdelar om den används kommersiellt:

* Tillförlitlighet – det är en kostnadsfri tjänst utan garantier, och den kan stängas av när som helst
* Säkerhet – den är offentlig, så vem som helst kan lyssna på din telemetri eller skicka kommandon för att styra din maskinvara
* Prestanda – den är utformad för bara ett fåtal testmeddelanden och skulle därför inte klara av att hantera ett stort antal meddelanden
* Identifiering – det finns inget sätt att veta vilka enheter som är anslutna

Molnbaserade IoT-tjänster löser dessa problem. De underhålls av stora molnleverantörer som investerar kraftigt i tillförlitlighet och kan snabbt åtgärda eventuella problem. De har inbyggda säkerhetsfunktioner som hindrar hackare från att läsa dina data eller skicka skadliga kommandon. De har också hög prestanda och kan hantera många miljoner meddelanden varje dag genom att utnyttja molnet för att skala efter behov.

> 💁 Även om du betalar en månadsavgift för dessa fördelar erbjuder de flesta molnleverantörer en kostnadsfri version av sin IoT-tjänst med ett begränsat antal meddelanden per dag eller ett begränsat antal anslutna enheter. Den kostnadsfria versionen räcker vanligtvis mer än väl för att en utvecklare ska kunna lära sig tjänsten. I den här lektionen använder du en kostnadsfri version.

IoT-enheter ansluter till en molntjänst antingen med hjälp av ett enhets-SDK (ett bibliotek med kod för att använda tjänstens funktioner), eller direkt via ett kommunikationsprotokoll som MQTT eller HTTP. Enhets-SDK:t är vanligtvis det enklaste alternativet, eftersom det hanterar allt åt dig, till exempel vilka ämnen du ska publicera eller prenumerera på och hur säkerheten ska hanteras.

![Enheter ansluter till en tjänst med ett enhets-SDK. Serverkod ansluter också till tjänsten via ett SDK](../../../../../translated_images/sv/iot-service-connectivity.7e873847921a5d6f.webp)

Din enhet kommunicerar sedan med andra delar av programmet via den här tjänsten – ungefär som när du skickade telemetri och tog emot kommandon via MQTT. Vanligtvis används ett tjänste-SDK eller ett liknande bibliotek. Meddelanden skickas från enheten till tjänsten, där andra programkomponenter kan läsa dem, och meddelanden kan sedan skickas tillbaka till enheten.

![Enheter utan en giltig hemlig nyckel kan inte ansluta till IoT-tjänsten](../../../../../translated_images/sv/iot-service-allowed-denied-connection.818b0063ac213fb8.webp)

Dessa tjänster skyddar sig genom att känna till alla enheter som får ansluta och skicka data. Enheterna kan antingen förregistreras hos tjänsten eller få hemliga nycklar eller certifikat som de kan använda för att registrera sig hos tjänsten första gången de ansluter. Okända enheter kan inte ansluta. Om de försöker avvisar tjänsten anslutningen och ignorerar meddelanden från dem.

✅ Gör lite efterforskningar: Vad är nackdelen med att ha en öppen IoT-tjänst där vilken enhet eller kod som helst kan ansluta? Kan du hitta konkreta exempel på hackare som utnyttjat detta?

Andra komponenter i programmet kan ansluta till IoT-tjänsten, ta reda på vilka enheter som är anslutna eller registrerade och kommunicera direkt med dem, antingen alla på en gång eller en i taget.

> 💁 IoT-tjänster har också ytterligare funktioner, och molnleverantörerna erbjuder fler tjänster och program som kan anslutas till tjänsten. Om du till exempel vill lagra alla telemetrimeddelanden från alla enheter i en databas krävs det vanligtvis bara några klick i molnleverantörens konfigurationsverktyg för att ansluta tjänsten till en databas och strömma in data.

## Skapa en IoT-tjänst i molnet

Nu när du har en Azure-prenumeration kan du registrera dig för en IoT-tjänst. Microsofts IoT-tjänst heter Azure IoT Hub.

![Logotypen för Azure IoT Hub](../../../../../translated_images/sv/azure-iot-hub-logo.28a19de76d0a1932.webp)

Videon nedan ger en kort översikt över Azure IoT Hub:

[![Video med en översikt över Azure IoT Hub](https://img.youtube.com/vi/smuZaZZXKsU/0.jpg)](https://www.youtube.com/watch?v=smuZaZZXKsU)

> 🎥 Klicka på bilden ovan för att titta på en video

✅ Ta dig en stund att läsa på och läsa översikten över IoT Hub i [Microsofts dokumentation om IoT Hub](https://docs.microsoft.com/azure/iot-hub/about-iot-hub?WT.mc_id=academic-17441-jabenn).

Molntjänsterna i Azure kan konfigureras via en webbaserad portal eller via ett kommandoradsgränssnitt (CLI). I den här uppgiften använder du CLI.

### Uppgift – installera Azure CLI

För att använda Azure CLI måste det först installeras på din PC eller Mac.

1. Följ instruktionerna i [Azure CLI-dokumentationen](https://docs.microsoft.com/cli/azure/install-azure-cli?WT.mc_id=academic-17441-jabenn) för att installera CLI.

1. Azure CLI har stöd för flera tillägg som ger funktioner för att hantera ett brett utbud av Azure-tjänster. Installera IoT-tillägget genom att köra följande kommando från kommandoraden eller terminalen:

    ```sh
    az extension add --name azure-iot
    ```

1. Kör följande kommando från kommandoraden eller terminalen för att logga in på din Azure-prenumeration med Azure CLI.

    ```sh
    az login
    ```

    A web page will be launched in your default browser. Log in using the account you used to sign up for your Azure subscription. Once you are logged in, you can close the browser tab.

1. Om du har flera Azure-prenumerationer, till exempel en som tillhandahållits av en skola och en egen Azure for Students-prenumeration, måste du välja vilken du vill använda. Kör följande kommando för att visa alla prenumerationer du har åtkomst till:

    ```sh
    az account list --output table
    ```

    I utdata ser du namnet på varje prenumeration tillsammans med dess `SubscriptionId`.

    ```output
    ➜  ~ az account list --output table
    Name                    CloudName    SubscriptionId                        State    IsDefault
    ----------------------  -----------  ------------------------------------  -------  -----------
    School-subscription     AzureCloud   cb30cde9-814a-42f0-a111-754cb788e4e1  Enabled  True
    Azure for Students      AzureCloud   fa51c31b-162c-4599-add6-781def2e1fbf  Enabled  False
    ```

    Använd följande kommando för att välja den prenumeration du vill använda:

    ```sh
    az account set --subscription <SubscriptionId>
    ```

    Ersätt `<SubscriptionId>` med ID:t för den prenumeration du vill använda. När du har kört det här kommandot kör du kommandot för att visa dina konton igen. Du ser att kolumnen `IsDefault` kommer att vara markerad som `True` för den prenumeration du just har valt.

### Uppgift – skapa en resursgrupp

Azure-tjänster, till exempel IoT Hub-instanser, virtuella datorer, databaser eller AI-tjänster, kallas **resurser**. Varje resurs måste finnas i en **resursgrupp**, en logisk gruppering av en eller flera resurser.

> 💁 Med resursgrupper kan du hantera flera tjänster samtidigt. När du till exempel har slutfört alla lektioner i det här projektet kan du ta bort resursgruppen, så tas alla resurser i den bort automatiskt.

1. Det finns flera Azure-datacenter runt om i världen, indelade i regioner. När du skapar en Azure-resurs eller resursgrupp måste du ange var du vill att den ska skapas. Kör följande kommando för att få en lista över platser:

    ```sh
    az account list-locations --output table
    ```

    Du ser en lista över platser. Listan är lång.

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

    Anteckna värdet från `Name` kolumnen för den region som ligger närmast dig. Du hittar regionerna på en karta på sidan [Azure-geografier](https://azure.microsoft.com/global-infrastructure/geographies/?WT.mc_id=academic-17441-jabenn).

1. Kör följande kommando för att skapa en resursgrupp med namnet `soil-moisture-sensor`. Resursgruppens namn måste vara unikt i din prenumeration.

    ```sh
    az group create --name soil-moisture-sensor \
                    --location <location>
    ```

    Ersätt `<location>` med den plats du valde i föregående steg.

### Uppgift – skapa en IoT Hub

Nu kan du skapa en IoT Hub-resurs i din resursgrupp.

1. Använd följande kommando för att skapa din IoT Hub-resurs:

    ```sh
    az iot hub create --resource-group soil-moisture-sensor \
                      --sku F1 \
                      --partition-count 2 \
                      --name <hub_name>
    ```

    Ersätt `<hub_name>` med ett namn för din hubb. Namnet måste vara unikt globalt – det får alltså inte finnas någon annan IoT Hub som skapats av någon annan med samma namn. Namnet används i en URL som pekar på hubben, så det måste vara unikt. Använd något i stil med `soil-moisture-sensor-` och lägg till en unik identifierare i slutet, till exempel några slumpmässiga ord eller ditt namn.

    The `--sku F1` option tells it to use a free tier. The free tier supports 8,000 messages a day along with most of the features of the full-price tiers.

    > 🎓 Different pricing levels of Azure services are referred to as tiers. Each tier has a different cost and provides different features or data volumes.

    > 💁 If you want to learn more about pricing, you can check out the [Azure IoT Hub pricing guide](https://azure.microsoft.com/pricing/details/iot-hub/?WT.mc_id=academic-17441-jabenn).

    The `--partition-count 2` option defines how many streams of data the IoT Hub supports, more partitions reduce data blocking when multiple things read and write from the IoT Hub. Partitions are outside the scope of these lessons, but this value needs to be set to create a free tier IoT Hub.

    > 💁 You can only have one free tier IoT Hub per subscription.

IoT Hub skapas. Det kan ta någon minut innan det är klart.

## Kommunicera med IoT Hub

I föregående lektion använde du MQTT och skickade meddelanden fram och tillbaka på olika ämnen, där de olika ämnena hade olika syften. I stället för att skicka meddelanden via olika ämnen har IoT Hub ett antal definierade sätt för enheten att kommunicera med hubben, eller för hubben att kommunicera med enheten.

> 💁 Under huven kan kommunikationen mellan IoT Hub och din enhet använda MQTT, HTTPS eller AMQP.

* Enhet till moln (D2C) meddelanden – det här är meddelanden som skickas från en enhet till IoT Hub, till exempel telemetri. Programkoden kan sedan läsa dem från IoT Hub.

    > 🎓 Under huven använder IoT Hub en Azure-tjänst som heter [Event Hubs](https://docs.microsoft.com/azure/event-hubs/?WT.mc_id=academic-17441-jabenn). När du skriver kod för att läsa meddelanden som skickas till hubben kallas de ofta för händelser.

* Moln till enhet (C2D) meddelanden – det här är meddelanden som skickas från programkod via en IoT Hub till en IoT-enhet

* Begäranden om direktmetoder – det här är meddelanden som skickas från programkod via en IoT Hub till en IoT-enhet för att be enheten att göra något, till exempel styra ett ställdon. Dessa meddelanden kräver ett svar så att programkoden kan avgöra om begäran behandlades korrekt.

* Enhetstvillingar – det här är JSON-dokument som hålls synkroniserade mellan enheten och IoT Hub och används för att lagra inställningar eller andra egenskaper som antingen rapporteras av enheten eller ska ställas in på enheten (som kallas önskade) av IoT Hub.

IoT Hub kan lagra meddelanden och begäranden om direktmetoder under en konfigurerbar tidsperiod (som standard en dag), så om en enhet eller programkod tappar anslutningen kan den ändå hämta meddelanden som skickades medan den var offline när den ansluter igen. Enhetstvillingar lagras permanent i IoT Hub, så en enhet kan när som helst ansluta igen och hämta den senaste enhetstvillingen.

✅ Ta reda på mer: Läs mer om dessa meddelandetyper i [vägledningen om kommunikation från enhet till moln](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-d2c-guidance?WT.mc_id=academic-17441-jabenn), och i [vägledningen om kommunikation från moln till enhet](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-c2d-guidance?WT.mc_id=academic-17441-jabenn) i dokumentationen för IoT Hub.

## Anslut din enhet till IoT-tjänsten

När hubben har skapats kan din IoT-enhet ansluta till den. Endast registrerade enheter kan ansluta till en tjänst, så du måste först registrera enheten. När du registrerar den får du en anslutningssträng som enheten kan använda för att ansluta. Anslutningssträngen är specifik för enheten och innehåller information om IoT Hub, enheten och en hemlig nyckel som gör att enheten kan ansluta.

> 🎓 Anslutningssträng är en generell benämning på en text som innehåller anslutningsinformation. Sådana strängar används vid anslutning till IoT Hub, databaser och många andra tjänster. De består vanligtvis av en identifierare för tjänsten, till exempel en URL, och säkerhetsinformation, till exempel en hemlig nyckel. Dessa skickas till SDK:er för att ansluta till tjänsten.

> ⚠️ Anslutningssträngar ska hållas hemliga! Säkerhet behandlas mer ingående i en kommande lektion.

### Uppgift – registrera din IoT-enhet

IoT-enheten kan registreras med din IoT Hub med hjälp av Azure CLI.

1. Kör följande kommando för att registrera en enhet:

    ```sh
    az iot hub device-identity create --device-id soil-moisture-sensor \
                                      --hub-name <hub_name>
    ```

    Ersätt `<hub_name>` med namnet du använde för din IoT Hub.

    This will create a device with an ID of `soil-moisture-sensor`.

1. När din IoT-enhet ansluter till din IoT Hub med hjälp av SDK:n måste den använda en anslutningssträng som innehåller hubbens URL och en hemlig nyckel. Kör följande kommando för att hämta anslutningssträngen:

    ```sh
    az iot hub device-identity connection-string show --device-id soil-moisture-sensor \
                                                      --output table \
                                                      --hub-name <hub_name>
    ```

    Ersätt `<hub_name>` med namnet du använde för din IoT Hub.

1. Spara anslutningssträngen som visas i utdata, eftersom du behöver den senare.

### Uppgift – anslut din IoT-enhet till molnet

Följ den relevanta guiden för att ansluta din IoT-enhet till molnet:

* [Arduino – Wio Terminal](wio-terminal-connect-hub.md)
* [Enkortsdator – Raspberry Pi/Virtuell IoT-enhet](single-board-computer-connect-hub.md)

### Uppgift – övervaka händelser

Just nu behöver du inte uppdatera serverkoden. I stället kan du använda Azure CLI för att övervaka händelser från din IoT-enhet.

1. Kontrollera att din IoT-enhet körs och skickar telemetrivärden för markfuktighet

1. Kör följande kommando i kommandotolken eller terminalen för att övervaka meddelanden som skickas till din IoT Hub:

    ```sh
    az iot hub monitor-events --hub-name <hub_name>
    ```

    Ersätt `<hub_name>` med namnet du använde för din IoT Hub.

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

    Innehållet i `payload` motsvarar meddelandet som skickades av din IoT-enhet.

    > At the time of writing, the `az iot` extension is not fully working on Apple Silicon. If you are using an Apple Silicon device, you will need to monitor the messages a different way, such as using the [Azure IoT Tools for Visual Studio Code](https://docs.microsoft.com/en-us/azure/iot-hub/iot-hub-vscode-iot-toolkit-cloud-device-messaging).

1. Dessa meddelanden får automatiskt flera egenskaper, till exempel tidsstämpeln då de skickades. Dessa kallas *kommentarer*. Använd följande kommando för att visa alla meddelandekommentarer:

    ```sh
    az iot hub monitor-events --properties anno --hub-name <hub_name>
    ```

    Ersätt `<hub_name>` med namnet du använde för din IoT Hub.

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

    Tidsvärdena i kommentarerna anges i [UNIX-tid](https://wikipedia.org/wiki/Unix_time), vilket anger antalet sekunder sedan midnatt den 1<sup>:a</sup> januari 1970.

    Exit the event monitor when you are done.

### Uppgift – styr din IoT-enhet

Du kan också använda Azure CLI för att anropa direktmetoder på din IoT-enhet.

1. Kör följande kommando i kommandotolken eller terminalen för att anropa metoden `relay_on` på IoT-enheten:

    ```sh
    az iot hub invoke-device-method --device-id soil-moisture-sensor \
                                    --method-name relay_on \
                                    --method-payload '{}' \
                                    --hub-name <hub_name>
    ```

    Ersätt `<hub_name>` med namnet du använde för din IoT Hub.

    This sends a direct method request for the method specified by `method-name`. Direct methods can take a payload containing data for the method, and this can be specified in the `method-payload` parameter as JSON.

    You will see the relay turn on, and the corresponding output from your IoT device:

    ```output
    Direct method received -  relay_on
    ```

1. Upprepa steget ovan, men ange `--method-name` till `relay_off`. Du ser att reläet stängs av och motsvarande utdata från IoT-enheten.

---

## 🚀 Utmaning

Den kostnadsfria nivån för IoT Hub tillåter 8 000 meddelanden per dag. Koden du skrev skickar telemetrimeddelanden var tionde sekund. Hur många meddelanden per dag blir det om ett meddelande skickas var tionde sekund?

Fundera på hur ofta mätningar av markfuktighet bör skickas. Hur kan du ändra koden så att du håller dig inom den kostnadsfria nivån och kontrollerar så ofta som behövs, men inte för ofta? Vad händer om du vill lägga till en andra enhet?

## Kunskapskontroll efter lektionen

[Kunskapskontroll efter lektionen](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/16)

## Repetition och självstudier

IoT Hub SDK är öppen källkod för både Arduino och Python. I kodarkiven på GitHub finns flera exempel som visar hur du arbetar med olika IoT Hub-funktioner.

* Om du använder en Wio Terminal kan du titta på [Arduino-exempel på GitHub](https://github.com/Azure/azure-iot-pal-arduino/tree/master/pal/samples)
* Om du använder en Raspberry Pi eller en virtuell enhet kan du titta på [Python-exempel på GitHub](https://github.com/Azure/azure-iot-sdk-python/tree/master/azure-iot-hub/samples)

## Uppgift

[Läs om molntjänster](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfriskrivning**:
Detta dokument har översatts med hjälp av AI-översättningstjänsten [Co-op Translator](https://github.com/Azure/co-op-translator). Även om vi strävar efter noggrannhet, var vänlig notera att automatiska översättningar kan innehålla fel eller brister. Det ursprungliga dokumentet på dess modersmål bör betraktas som den auktoritativa källan. För kritisk information rekommenderas professionell mänsklig översättning. Vi ansvarar inte för några missförstånd eller feltolkningar som uppstår till följd av användningen av denna översättning.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->