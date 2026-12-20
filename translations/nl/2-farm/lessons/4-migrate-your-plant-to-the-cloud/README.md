# Migreer je plant naar de cloud

![Een overzicht van deze les in sketchnote-stijl](../../../../../translated_images/nl/lesson-8.3f21f3c11159e6a0.webp)

> Sketchnote van [Nitya Narasimhan](https://github.com/nitya). Klik op de afbeelding voor een grotere versie.

Deze les werd gegeven als onderdeel van de [IoT for Beginners Project 2 - Digital Agriculture-reeks](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) van de [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![Verbind je apparaat met de cloud met Azure IoT Hub](https://img.youtube.com/vi/bNxjopXkhvk/0.jpg)](https://youtu.be/bNxjopXkhvk)

## Quiz voorafgaand aan de les

[Quiz voorafgaand aan de les](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/15)

## Inleiding

In de vorige les heb je geleerd hoe je je plant met een MQTT-broker verbindt en een relais aanstuurt vanuit servercode die lokaal wordt uitgevoerd. Dit vormt de basis van het soort geautomatiseerd bewateringssysteem met internetverbinding dat wordt gebruikt voor individuele planten thuis tot aan commerciële boerderijen.

Het IoT-apparaat communiceerde met een openbare MQTT-broker om de principes te demonstreren, maar dit is niet de meest betrouwbare of veilige manier. In deze les leer je over de cloud en de IoT-mogelijkheden van openbare cloudservices. Je leert ook hoe je je plant kunt migreren van de openbare MQTT-broker naar een van deze cloudservices.

In deze les behandelen we:

* [Wat is de cloud?](#what-is-the-cloud)
* [Een cloudabonnement aanmaken](#create-a-cloud-subscription)
* [IoT-cloudservices](#cloud-iot-services)
* [Een IoT-service in de cloud aanmaken](#create-an-iot-service-in-the-cloud)
* [Communiceren met IoT Hub](#communicate-with-iot-hub)
* [Je apparaat verbinden met de IoT-service](#connect-your-device-to-the-iot-service)

## Wat is de cloud?

Vóór de cloud, wanneer een bedrijf diensten wilde aanbieden aan zijn werknemers (zoals databases of bestandsopslag), of aan het publiek (zoals websites), bouwde en beheerde het een datacenter. Dat kon variëren van een ruimte met een klein aantal computers tot een gebouw met veel computers. Het bedrijf beheerde alles, waaronder:

* Computers aanschaffen
* Hardwareonderhoud
* Stroomvoorziening en koeling
* Netwerken
* Beveiliging, waaronder de beveiliging van het gebouw en van de software op de computers
* Software installeren en bijwerken

Dit kon erg duur zijn, vereiste een breed scala aan geschoolde medewerkers en was lastig snel aan te passen wanneer dat nodig was. Als een webwinkel bijvoorbeeld rekening wilde houden met een drukke feestdagenperiode, moest het bedrijf maanden van tevoren plannen om meer hardware aan te schaffen, deze te configureren en te installeren, en de software voor het verkoopproces te installeren. Wanneer de feestdagenperiode voorbij was en de verkoop weer terugliep, bleven de computers waarvoor het bedrijf had betaald ongebruikt staan tot het volgende drukke seizoen.

✅ Denk je dat bedrijven hierdoor snel konden handelen? Als een online kledingwinkel plotseling populair werd doordat een beroemdheid in hun kleding werd gezien, zouden ze hun rekenkracht dan snel genoeg kunnen uitbreiden om de plotselinge toestroom van bestellingen aan te kunnen?

### De computer van iemand anders

De cloud wordt vaak voor de grap 'de computer van iemand anders' genoemd. Het oorspronkelijke idee was eenvoudig: in plaats van computers te kopen, huur je de computer van iemand anders. Iemand anders, een cloudprovider, beheert dan enorme datacenters. Die is verantwoordelijk voor de aanschaf en installatie van hardware, het beheer van stroomvoorziening en koeling, netwerken, de beveiliging van gebouwen, hardware- en software-updates, kortom alles. Als klant huur je de computers die je nodig hebt, huur je er meer wanneer de vraag piekt en verminder je het aantal wanneer de vraag afneemt. Deze datacenters van cloudproviders staan overal ter wereld.

![Een Microsoft-clouddatacenter](../../../../../translated_images/nl/azure-region-existing.73f704604f2aa6cb.webp)
![Een geplande uitbreiding van een Microsoft-clouddatacenter](../../../../../translated_images/nl/azure-region-planned-expansion.a5074a1e8af74f15.webp)

Deze datacenters kunnen meerdere vierkante kilometers groot zijn. De bovenstaande afbeeldingen zijn een paar jaar geleden gemaakt bij een Microsoft-clouddatacenter en tonen de oorspronkelijke omvang en een geplande uitbreiding. Het terrein dat voor de uitbreiding is vrijgemaakt, is meer dan 5 vierkante kilometer groot.

> 💁 Deze datacenters verbruiken zoveel stroom dat sommige hun eigen elektriciteitscentrales hebben. Door hun omvang en de grote investeringen van cloudproviders zijn ze doorgaans zeer milieuvriendelijk. Ze zijn efficiënter dan een groot aantal kleine datacenters, draaien grotendeels op hernieuwbare energie en cloudproviders doen hun best om afval te verminderen, het waterverbruik terug te dringen en bossen aan te planten ter compensatie van de bossen die zijn gekapt om ruimte te maken voor datacenters. Lees meer over hoe een cloudprovider aan duurzaamheid werkt op de [Azure-site over duurzaamheid](https://azure.microsoft.com/global-infrastructure/sustainability/?WT.mc_id=academic-17441-jabenn).

✅ Doe wat onderzoek: lees meer over de grote cloudplatforms, zoals [Azure van Microsoft](https://azure.microsoft.com/?WT.mc_id=academic-17441-jabenn) of [GCP van Google](https://cloud.google.com). Hoeveel datacenters hebben ze en waar ter wereld staan die?

Het gebruik van de cloud houdt de kosten voor bedrijven laag en stelt ze in staat zich te richten op waar ze goed in zijn, terwijl de provider de expertise op het gebied van cloudcomputing levert. Bedrijven hoeven niet langer ruimte in een datacenter te huren of te kopen, verschillende providers te betalen voor verbindingen en stroom, of experts in dienst te nemen. In plaats daarvan kunnen ze één maandelijkse rekening aan de cloudprovider betalen, die alles voor hen regelt.

De cloudprovider kan vervolgens schaalvoordelen benutten om de kosten te verlagen: computers in grote hoeveelheden tegen lagere prijzen inkopen, investeren in hulpmiddelen om de onderhoudslast te verminderen en zelfs eigen hardware ontwerpen en bouwen om het cloudaanbod te verbeteren.

### Microsoft Azure

Azure is de ontwikkelaarscloud van Microsoft en dit is de cloud die je voor deze lessen gaat gebruiken. De onderstaande video geeft een kort overzicht van Azure:

[![Video met een overzicht van Azure](../../../../../translated_images/nl/what-is-azure-video-thumbnail.20174db09e03bbb8.webp)](https://www.microsoft.com/videoplayer/embed/RE4Ibng?WT.mc_id=academic-17441-jabenn)

## Een cloudabonnement aanmaken

Om clouddiensten te gebruiken, moet je je aanmelden voor een abonnement bij een cloudprovider. Voor deze les meld je je aan voor een Microsoft Azure-abonnement. Als je al een Azure-abonnement hebt, kun je deze taak overslaan. De abonnementsgegevens die hier worden beschreven, waren correct op het moment van schrijven, maar kunnen veranderen.

> 💁 Als je deze lessen via je school volgt, heb je mogelijk al toegang tot een Azure-abonnement. Vraag het na bij je docent.

Je kunt je aanmelden voor twee verschillende soorten gratis Azure-abonnementen:

* **Azure for Students** - Dit abonnement is bedoeld voor studenten van 18 jaar en ouder. Je hebt geen creditcard nodig om je aan te melden en je gebruikt het e-mailadres van je school om te bevestigen dat je student bent. Wanneer je je aanmeldt, krijg je US$100 om aan cloudresources te besteden, plus gratis services, waaronder een gratis versie van een IoT-service. Dit abonnement is 12 maanden geldig en je kunt het elk jaar verlengen zolang je student bent.

* **Gratis Azure-abonnement** - Dit abonnement is bedoeld voor iedereen die geen student is. Je hebt een creditcard nodig om je aan te melden voor het abonnement, maar er worden geen kosten van je kaart afgeschreven. De kaart wordt alleen gebruikt om te controleren of je een echt persoon bent en geen bot. Je krijgt $200 tegoed om in de eerste 30 dagen aan elke service te besteden, plus gratis versies van Azure-services. Zodra je tegoed op is, worden er geen kosten van je kaart afgeschreven, tenzij je overstapt op een abonnement met betalen naar gebruik.

> 💁 Microsoft biedt ook een Azure for Students Starter-abonnement aan voor studenten jonger dan 18 jaar, maar op het moment van schrijven ondersteunt dit geen IoT-services.

### Taak - meld je aan voor een gratis cloudabonnement

Als je 18 jaar of ouder bent en student bent, kun je je aanmelden voor een Azure for Students-abonnement. Je moet dit bevestigen met een e-mailadres van je school. Dat kan op twee manieren:

* Meld je aan voor het GitHub Student Developer Pack via [education.github.com/pack](https://education.github.com/pack). Hiermee krijg je toegang tot allerlei hulpmiddelen en aanbiedingen, waaronder GitHub en Microsoft Azure. Nadat je je voor het Developer Pack hebt aangemeld, kun je de aanbieding voor Azure for Students activeren.

* Meld je rechtstreeks aan voor een Azure for Students-account via [azure.microsoft.com/free/students](https://azure.microsoft.com/free/students/?WT.mc_id=academic-17441-jabenn).

> ⚠️ Als je e-mailadres van je school niet wordt herkend, maak dan een [issue aan in deze repo](https://github.com/Microsoft/IoT-For-Beginners/issues) en dan kijken we of het kan worden toegevoegd aan de acceptatielijst voor Azure for Students.

Als je geen student bent of geen geldig e-mailadres van je school hebt, kun je je aanmelden voor een gratis Azure-abonnement.

* Meld je aan voor een gratis Azure-abonnement via [azure.microsoft.com/free](https://azure.microsoft.com/free/?WT.mc_id=academic-17441-jabenn)

## IoT-cloudservices

De openbare MQTT-testbroker die je hebt gebruikt, is handig om mee te leren, maar heeft een aantal nadelen voor commercieel gebruik:

* Betrouwbaarheid - het is een gratis dienst zonder garanties en kan op elk moment worden uitgeschakeld
* Beveiliging - de dienst is openbaar, dus iedereen kan naar je telemetrie luisteren of opdrachten sturen om je hardware aan te sturen
* Prestaties - de dienst is ontworpen voor slechts een paar testberichten en kan dus geen grote hoeveelheid berichten verwerken
* Detectie - er is geen manier om te zien welke apparaten verbonden zijn

IoT-services in de cloud lossen deze problemen op. Ze worden beheerd door grote cloudproviders die flink investeren in betrouwbaarheid en klaarstaan om problemen op te lossen. Beveiliging is ingebouwd om te voorkomen dat hackers je gegevens lezen of ongewenste opdrachten versturen. Ze leveren ook hoge prestaties en kunnen dagelijks vele miljoenen berichten verwerken, waarbij ze de schaalbaarheid van de cloud benutten om aan de behoeften te voldoen.

> 💁 Voor deze voordelen betaal je een maandelijks bedrag, maar de meeste cloudproviders bieden een gratis versie van hun IoT-service aan, met een beperkt aantal berichten per dag of een beperkt aantal apparaten dat verbinding kan maken. Deze gratis versie is doorgaans ruim voldoende om als ontwikkelaar met de service te leren werken. In deze les gebruik je een gratis versie.

IoT-apparaten maken verbinding met een cloudservice met behulp van een apparaat-SDK (een bibliotheek met code om met de functies van de service te werken), of rechtstreeks via een communicatieprotocol zoals MQTT of HTTP. De apparaat-SDK is meestal de eenvoudigste optie, omdat die alles voor je regelt, zoals bepalen welke topics je publiceert of waarop je je abonneert en hoe de beveiliging wordt afgehandeld.

![Apparaten maken met een apparaat-SDK verbinding met een service. Servercode maakt ook verbinding met de service via een SDK](../../../../../translated_images/nl/iot-service-connectivity.7e873847921a5d6f.webp)

Je apparaat communiceert vervolgens via deze service met andere onderdelen van je toepassing. Dit werkt vergelijkbaar met hoe je via MQTT telemetrie verstuurde en opdrachten ontving. Meestal gebeurt dit met een service-SDK of een vergelijkbare bibliotheek. Berichten gaan van je apparaat naar de service, waar andere onderdelen van je toepassing ze kunnen lezen. Berichten kunnen vervolgens terug naar je apparaat worden gestuurd.

![Apparaten zonder geldige geheime sleutel kunnen geen verbinding maken met de IoT-service](../../../../../translated_images/nl/iot-service-allowed-denied-connection.818b0063ac213fb8.webp)

Deze services zorgen voor beveiliging door te weten welke apparaten verbinding mogen maken en gegevens mogen verzenden. Ze kunnen apparaten vooraf bij de service registreren, of apparaten geheime sleutels of certificaten geven waarmee ze zich bij de eerste verbinding bij de service kunnen registreren. Onbekende apparaten kunnen geen verbinding maken: als ze dat proberen, weigert de service de verbinding en negeert deze berichten die ze versturen.

✅ Doe wat onderzoek: wat is het nadeel van een open IoT-service waarmee elk apparaat of elke code verbinding kan maken? Kun je concrete voorbeelden vinden van hackers die hier misbruik van maken?

Andere onderdelen van je toepassing kunnen verbinding maken met de IoT-service, zien welke apparaten verbonden of geregistreerd zijn en rechtstreeks met apparaten communiceren, afzonderlijk of in groepen.

> 💁 IoT-services bieden ook aanvullende mogelijkheden, en cloudproviders hebben extra services en toepassingen die je met de service kunt verbinden. Als je bijvoorbeeld alle telemetrieberichten van alle apparaten in een database wilt opslaan, hoef je meestal maar een paar keer te klikken in het configuratiehulpmiddel van de cloudprovider om de service met een database te verbinden en de gegevens ernaartoe te streamen.

## Een IoT-service in de cloud aanmaken

Nu je een Azure-abonnement hebt, kun je je aanmelden voor een IoT-service. De IoT-service van Microsoft heet Azure IoT Hub.

![Het Azure IoT Hub-logo](../../../../../translated_images/nl/azure-iot-hub-logo.28a19de76d0a1932.webp)

De onderstaande video geeft een kort overzicht van Azure IoT Hub:

[![Video met een overzicht van Azure IoT Hub](https://img.youtube.com/vi/smuZaZZXKsU/0.jpg)](https://www.youtube.com/watch?v=smuZaZZXKsU)

> 🎥 Klik op de bovenstaande afbeelding om een video te bekijken

✅ Neem even de tijd om wat onderzoek te doen en het overzicht van IoT Hub te lezen in de [Microsoft IoT Hub-documentatie](https://docs.microsoft.com/azure/iot-hub/about-iot-hub?WT.mc_id=academic-17441-jabenn).

De cloudservices die beschikbaar zijn in Azure kun je configureren via een webportal of via een opdrachtregelinterface (CLI). Voor deze taak gebruik je de CLI.

### Taak - de Azure CLI installeren

Om de Azure CLI te gebruiken, moet je deze eerst installeren op je pc of Mac.

1. Volg de instructies in de [Azure CLI-documentatie](https://docs.microsoft.com/cli/azure/install-azure-cli?WT.mc_id=academic-17441-jabenn) om de CLI te installeren.

1. De Azure CLI ondersteunt een aantal extensies die mogelijkheden toevoegen voor het beheren van allerlei Azure-services. Installeer de IoT-extensie door de volgende opdracht uit te voeren in je opdrachtregel of terminal:

    ```sh
    az extension add --name azure-iot
    ```

1. Voer de volgende opdracht uit in je opdrachtregel of terminal om je vanuit de Azure CLI aan te melden bij je Azure-abonnement.

    ```sh
    az login
    ```

    A web page will be launched in your default browser. Log in using the account you used to sign up for your Azure subscription. Once you are logged in, you can close the browser tab.

1. Als je meerdere Azure-abonnementen hebt, bijvoorbeeld een abonnement dat door je school is verstrekt en je eigen Azure for Students-abonnement, moet je het abonnement selecteren dat je wilt gebruiken. Voer de volgende opdracht uit om alle abonnementen weer te geven waartoe je toegang hebt:

    ```sh
    az account list --output table
    ```

    In de uitvoer zie je de naam van elk abonnement en de bijbehorende `SubscriptionId`.

    ```output
    ➜  ~ az account list --output table
    Name                    CloudName    SubscriptionId                        State    IsDefault
    ----------------------  -----------  ------------------------------------  -------  -----------
    School-subscription     AzureCloud   cb30cde9-814a-42f0-a111-754cb788e4e1  Enabled  True
    Azure for Students      AzureCloud   fa51c31b-162c-4599-add6-781def2e1fbf  Enabled  False
    ```

    Gebruik de volgende opdracht om het abonnement te selecteren dat je wilt gebruiken:

    ```sh
    az account set --subscription <SubscriptionId>
    ```

    Vervang `<SubscriptionId>` door de Id van het abonnement dat je wilt gebruiken. Voer na deze opdracht de opdracht om je accounts weer te geven opnieuw uit. Je ziet dat de kolom `IsDefault` de waarde `True` heeft voor het abonnement dat je zojuist hebt ingesteld.

### Taak - een resourcegroep maken

Azure-services, zoals IoT Hub-instanties, virtuele machines, databases of AI-services, worden **resources**. Elke resource moet deel uitmaken van een **Resourcegroep**, een logische groepering van een of meer resources.

> 💁 Met resourcegroepen kun je meerdere services tegelijk beheren. Zodra je bijvoorbeeld alle lessen voor dit project hebt afgerond, kun je de resourcegroep verwijderen. Alle resources daarin worden dan automatisch verwijderd.

1. Er zijn overal ter wereld meerdere Azure-datacenters, verdeeld over regio's. Wanneer je een Azure-resource of resourcegroep maakt, moet je opgeven waar je deze wilt maken. Voer de volgende opdracht uit om de lijst met locaties op te halen:

    ```sh
    az account list-locations --output table
    ```

    Je ziet een lijst met locaties. Deze lijst is lang.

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

    Noteer de waarde uit de kolom `Name` voor de regio die het dichtst bij je ligt. Je kunt de regio's op een kaart bekijken op de pagina [Azure-geografieën](https://azure.microsoft.com/global-infrastructure/geographies/?WT.mc_id=academic-17441-jabenn).

1. Voer de volgende opdracht uit om een resourcegroep met de naam `soil-moisture-sensor`te maken. Namen van resourcegroepen moeten uniek zijn binnen je abonnement.

    ```sh
    az group create --name soil-moisture-sensor \
                    --location <location>
    ```

    Vervang `<location>` door de locatie die je in de vorige stap hebt geselecteerd.

### Taak - een IoT Hub maken

Je kunt nu een IoT Hub-resource maken in je resourcegroep.

1. Gebruik de volgende opdracht om je IoT Hub-resource te maken:

    ```sh
    az iot hub create --resource-group soil-moisture-sensor \
                      --sku F1 \
                      --partition-count 2 \
                      --name <hub_name>
    ```

    Vervang `<hub_name>` door een naam voor je hub. Deze naam moet wereldwijd uniek zijn: geen enkele andere IoT Hub die iemand heeft gemaakt, mag dezelfde naam hebben. De naam wordt gebruikt in een URL die naar de hub verwijst en moet daarom uniek zijn. Gebruik bijvoorbeeld `soil-moisture-sensor-` en voeg aan het einde een unieke aanduiding toe, zoals een paar willekeurige woorden of je naam.

    The `--sku F1` option tells it to use a free tier. The free tier supports 8,000 messages a day along with most of the features of the full-price tiers.

    > 🎓 Different pricing levels of Azure services are referred to as tiers. Each tier has a different cost and provides different features or data volumes.

    > 💁 If you want to learn more about pricing, you can check out the [Azure IoT Hub pricing guide](https://azure.microsoft.com/pricing/details/iot-hub/?WT.mc_id=academic-17441-jabenn).

    The `--partition-count 2` option defines how many streams of data the IoT Hub supports, more partitions reduce data blocking when multiple things read and write from the IoT Hub. Partitions are outside the scope of these lessons, but this value needs to be set to create a free tier IoT Hub.

    > 💁 You can only have one free tier IoT Hub per subscription.

De IoT Hub wordt gemaakt. Het kan een minuut of zo duren voordat dit is voltooid.

## Communiceren met IoT Hub

In de vorige les heb je MQTT gebruikt en berichten heen en weer gestuurd over verschillende onderwerpen, waarbij elk onderwerp een ander doel had. In plaats van berichten over verschillende onderwerpen te verzenden, biedt IoT Hub een aantal vastgelegde manieren waarop het apparaat met de Hub kan communiceren, of waarop de Hub met het apparaat kan communiceren.

> 💁 Achter de schermen kan deze communicatie tussen IoT Hub en je apparaat gebruikmaken van MQTT, HTTPS of AMQP.

* Van apparaat naar cloud (D2C) berichten - dit zijn berichten die vanaf een apparaat naar IoT Hub worden verzonden, zoals telemetrie. Je toepassingscode kan deze berichten vervolgens uit IoT Hub lezen.

    > 🎓 Achter de schermen gebruikt IoT Hub een Azure-service die [Event Hubs](https://docs.microsoft.com/azure/event-hubs/?WT.mc_id=academic-17441-jabenn)heet. Wanneer je code schrijft om berichten te lezen die naar de hub zijn verzonden, worden deze vaak gebeurtenissen genoemd.

* Van cloud naar apparaat (C2D) berichten - dit zijn berichten die vanuit toepassingscode via een IoT Hub naar een IoT-apparaat worden verzonden

* Aanvragen voor directe methoden - dit zijn berichten die vanuit toepassingscode via een IoT Hub naar een IoT-apparaat worden verzonden om het apparaat iets te laten doen, zoals een actuator bedienen. Deze berichten vereisen een antwoord, zodat je toepassingscode kan vaststellen of de aanvraag succesvol is verwerkt.

* Device twins - dit zijn JSON-documenten die tussen het apparaat en IoT Hub gesynchroniseerd worden gehouden. Ze worden gebruikt om instellingen of andere eigenschappen op te slaan die door het apparaat zijn gemeld of op het apparaat moeten worden ingesteld (die bekendstaan als gewenste eigenschappen) door IoT Hub.

IoT Hub kan berichten en aanvragen voor directe methoden gedurende een configureerbare periode opslaan (standaard één dag). Als een apparaat of toepassingscode dus de verbinding verliest, kunnen berichten die tijdens de offlineperiode zijn verzonden na het opnieuw verbinden alsnog worden opgehaald. Device twins worden permanent bewaard in IoT Hub, zodat een apparaat op elk moment opnieuw verbinding kan maken en de meest recente device twin kan ophalen.

✅ Doe wat onderzoek: lees meer over deze berichttypen in de [richtlijnen voor communicatie van apparaat naar cloud](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-d2c-guidance?WT.mc_id=academic-17441-jabenn)en de [richtlijnen voor communicatie van cloud naar apparaat](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-c2d-guidance?WT.mc_id=academic-17441-jabenn) in de IoT Hub-documentatie.

## Je apparaat verbinden met de IoT-service

Zodra de hub is gemaakt, kan je IoT-apparaat ermee verbinding maken. Alleen geregistreerde apparaten kunnen verbinding maken met een service, dus je moet je apparaat eerst registreren. Bij de registratie krijg je een verbindingsreeks die het apparaat kan gebruiken om verbinding te maken. Deze verbindingsreeks is specifiek voor het apparaat en bevat informatie over de IoT Hub, het apparaat en een geheime sleutel waarmee dit apparaat verbinding kan maken.

> 🎓 Een verbindingsreeks is een algemene term voor een stuk tekst met verbindingsgegevens. Deze worden gebruikt bij het verbinden met IoT Hubs, databases en veel andere services. Ze bestaan meestal uit een identificatie voor de service, zoals een URL, en beveiligingsinformatie, zoals een geheime sleutel. Deze gegevens worden doorgegeven aan SDK's om verbinding te maken met de service.

> ⚠️ Verbindingsreeksen moeten veilig worden bewaard! Beveiliging wordt in een toekomstige les uitgebreider behandeld.

### Taak - je IoT-apparaat registreren

Je kunt het IoT-apparaat bij je IoT Hub registreren met de Azure CLI.

1. Voer de volgende opdracht uit om een apparaat te registreren:

    ```sh
    az iot hub device-identity create --device-id soil-moisture-sensor \
                                      --hub-name <hub_name>
    ```

    Vervang `<hub_name>` door de naam die je voor je IoT Hub hebt gebruikt.

    This will create a device with an ID of `soil-moisture-sensor`.

1. Wanneer je IoT-apparaat met behulp van de SDK verbinding maakt met je IoT Hub, moet het een verbindingsreeks gebruiken met de URL van de hub en een geheime sleutel. Voer de volgende opdracht uit om de verbindingsreeks op te halen:

    ```sh
    az iot hub device-identity connection-string show --device-id soil-moisture-sensor \
                                                      --output table \
                                                      --hub-name <hub_name>
    ```

    Vervang `<hub_name>` door de naam die je voor je IoT Hub hebt gebruikt.

1. Bewaar de verbindingsreeks die in de uitvoer wordt weergegeven; je hebt deze later nodig.

### Taak - je IoT-apparaat verbinden met de cloud

Volg de relevante handleiding om je IoT-apparaat met de cloud te verbinden:

* [Arduino - Wio Terminal](wio-terminal-connect-hub.md)
* [Computer met één board - Raspberry Pi/Virtueel IoT-apparaat](single-board-computer-connect-hub.md)

### Taak - gebeurtenissen bewaken

Voorlopig hoef je je servercode niet bij te werken. In plaats daarvan kun je de Azure CLI gebruiken om gebeurtenissen van je IoT-apparaat te bewaken.

1. Zorg ervoor dat je IoT-apparaat actief is en telemetriewaarden voor bodemvocht verzendt

1. Voer de volgende opdracht uit in de opdrachtprompt of terminal om berichten te bewaken die naar je IoT Hub worden verzonden:

    ```sh
    az iot hub monitor-events --hub-name <hub_name>
    ```

    Vervang `<hub_name>` door de naam die je voor je IoT Hub hebt gebruikt.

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

    De inhoud van `payload` komt overeen met het bericht dat door je IoT-apparaat is verzonden.

    > At the time of writing, the `az iot` extension is not fully working on Apple Silicon. If you are using an Apple Silicon device, you will need to monitor the messages a different way, such as using the [Azure IoT Tools for Visual Studio Code](https://docs.microsoft.com/en-us/azure/iot-hub/iot-hub-vscode-iot-toolkit-cloud-device-messaging).

1. Aan deze berichten worden automatisch verschillende eigenschappen toegevoegd, zoals het tijdstip waarop ze zijn verzonden. Deze staan bekend als *annotaties*. Gebruik de volgende opdracht om alle berichtannotaties te bekijken:

    ```sh
    az iot hub monitor-events --properties anno --hub-name <hub_name>
    ```

    Vervang `<hub_name>` door de naam die je voor je IoT Hub hebt gebruikt.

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

    De tijdwaarden in de annotaties zijn in [UNIX-tijd](https://wikipedia.org/wiki/Unix_time), die het aantal seconden sinds middernacht op 1<sup>januari</sup> 1970 weergeeft.

    Exit the event monitor when you are done.

### Taak - je IoT-apparaat bedienen

Je kunt de Azure CLI ook gebruiken om directe methoden aan te roepen op je IoT-apparaat.

1. Voer de volgende opdracht uit in de opdrachtprompt of terminal om de methode `relay_on` op het IoT-apparaat aan te roepen:

    ```sh
    az iot hub invoke-device-method --device-id soil-moisture-sensor \
                                    --method-name relay_on \
                                    --method-payload '{}' \
                                    --hub-name <hub_name>
    ```

    Vervang `<hub_name>` door de naam die je voor je IoT Hub hebt gebruikt.

    This sends a direct method request for the method specified by `method-name`. Direct methods can take a payload containing data for the method, and this can be specified in the `method-payload` parameter as JSON.

    You will see the relay turn on, and the corresponding output from your IoT device:

    ```output
    Direct method received -  relay_on
    ```

1. Herhaal de bovenstaande stap, maar stel `--method-name` in op `relay_off`. Je ziet het relais uitschakelen en de bijbehorende uitvoer van het IoT-apparaat.

---

## 🚀 Uitdaging

De gratis laag van IoT Hub staat 8.000 berichten per dag toe. De code die je hebt geschreven, verzendt elke 10 seconden een telemetriebericht. Hoeveel berichten per dag zijn dat?

Bedenk hoe vaak bodemvochtmetingen moeten worden verzonden. Hoe kun je je code aanpassen zodat je binnen de gratis laag blijft en zo vaak als nodig, maar niet te vaak, controleert? Wat als je een tweede apparaat wilt toevoegen?

## Kennistoets na de les

[Kennistoets na de les](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/16)

## Evaluatie en zelfstudie

De IoT Hub SDK is open source voor zowel Arduino als Python. In de codeopslagplaatsen op GitHub staan verschillende voorbeelden die laten zien hoe je met uiteenlopende functies van IoT Hub werkt.

* Als je een Wio Terminal gebruikt, bekijk dan de [Arduino-voorbeelden op GitHub](https://github.com/Azure/azure-iot-pal-arduino/tree/master/pal/samples)
* Als je een Raspberry Pi of virtueel apparaat gebruikt, bekijk dan de [Python-voorbeelden op GitHub](https://github.com/Azure/azure-iot-sdk-python/tree/master/azure-iot-hub/samples)

## Opdracht

[Meer leren over cloudservices](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dit document is vertaald met behulp van de AI vertaaldienst [Co-op Translator](https://github.com/Azure/co-op-translator). Hoewel we streven naar nauwkeurigheid, dient u er rekening mee te houden dat geautomatiseerde vertalingen fouten of onnauwkeurigheden kunnen bevatten. Het originele document in de oorspronkelijke taal moet worden beschouwd als de gezaghebbende bron. Voor kritieke informatie wordt professionele menselijke vertaling aanbevolen. Wij zijn niet aansprakelijk voor eventuele misverstanden of verkeerde interpretaties die voortvloeien uit het gebruik van deze vertaling.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->