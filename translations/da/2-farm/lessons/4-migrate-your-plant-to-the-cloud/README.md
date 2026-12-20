# Flyt din plante til skyen

![En sketchnote-oversigt over denne lektion](../../../../../translated_images/da/lesson-8.3f21f3c11159e6a0.webp)

> Sketchnote af [Nitya Narasimhan](https://github.com/nitya). Klik på billedet for at se en større version.

Denne lektion blev undervist som en del af serien [IoT for begyndere, projekt 2 – digitalt landbrug](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) fra [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![Forbind din enhed til skyen med Azure IoT Hub](https://img.youtube.com/vi/bNxjopXkhvk/0.jpg)](https://youtu.be/bNxjopXkhvk)

## Quiz før lektionen

[Quiz før lektionen](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/15)

## Introduktion

I den forrige lektion lærte du, hvordan du forbinder din plante til en MQTT-broker og styrer et relæ fra serverkode, der kører lokalt. Dette er grundlaget for den type internetforbundne automatiske vandingssystem, der bruges til alt fra enkelte planter i hjemmet til kommercielle landbrug.

IoT-enheden kommunikerede med en offentlig MQTT-broker for at demonstrere principperne, men det er ikke den mest pålidelige eller sikre måde. I denne lektion lærer du om skyen og de IoT-funktioner, som offentlige cloudtjenester tilbyder. Du lærer også, hvordan du flytter din plante fra den offentlige MQTT-broker til en af disse cloudtjenester.

I denne lektion gennemgår vi:

* [Hvad er skyen?](#what-is-the-cloud)
* [Opret et cloudabonnement](#create-a-cloud-subscription)
* [Cloudtjenester til IoT](#cloud-iot-services)
* [Opret en IoT-tjeneste i skyen](#create-an-iot-service-in-the-cloud)
* [Kommunikér med IoT Hub](#communicate-with-iot-hub)
* [Forbind din enhed til IoT-tjenesten](#connect-your-device-to-the-iot-service)

## Hvad er skyen?

Før skyen ville en virksomhed, der ønskede at levere tjenester til sine medarbejdere (såsom databaser eller fillagring), eller til offentligheden (såsom websteder), bygge og drive et datacenter. Det kunne være alt fra et rum med nogle få computere til en bygning med mange computere. Virksomheden skulle stå for alt, herunder:

* Køb af computere
* Vedligeholdelse af hardware
* Strøm og køling
* Netværk
* Sikkerhed, herunder sikring af bygningen og softwaren på computerne
* Installation og opdatering af software

Det kunne være meget dyrt, kræve mange forskellige medarbejdere med særlige kompetencer og være meget langsomt at ændre efter behov. Hvis en netbutik for eksempel skulle forberede sig på en travl julesæson, måtte den planlægge flere måneder i forvejen for at købe mere hardware, konfigurere den, installere den og installere den software, der skulle bruges til salget. Når julesæsonen var ovre, og salget faldt igen, ville de stå tilbage med computere, de havde betalt for, men som stod ubrugte hen indtil næste travle sæson.

✅ Tror du, det ville gøre det muligt for virksomheder at handle hurtigt? Hvis en onlinebutik med tøj pludselig blev populær, fordi en kendis blev set i deres tøj, ville den så hurtigt nok kunne øge sin computerkapacitet til at håndtere den pludselige strøm af ordrer?

### En andens computer

Skyen omtales ofte spøgefuldt som »en andens computer«. Den oprindelige idé var enkel – i stedet for at købe computere lejer man en andens computer. En anden part, en cloududbyder, skulle drive enorme datacentre. Udbyderen ville stå for at købe og installere hardwaren, håndtere strøm og køling, netværk, bygningssikkerhed, hardware- og softwareopdateringer – alt. Som kunde kunne du leje de computere, du havde brug for, leje flere når efterspørgslen steg og derefter reducere antallet, du lejede, når efterspørgslen faldt. Disse cloud-datacentre findes over hele verden.

![Et Microsoft-cloud-datacenter](../../../../../translated_images/da/azure-region-existing.73f704604f2aa6cb.webp)
![Planlagt udvidelse af et Microsoft-cloud-datacenter](../../../../../translated_images/da/azure-region-planned-expansion.a5074a1e8af74f15.webp)

Disse datacentre kan være flere kvadratkilometer store. Billederne ovenfor blev taget for nogle år siden ved et Microsoft-cloud-datacenter og viser den oprindelige størrelse samt en planlagt udvidelse. Det ryddede område til udvidelsen er på over 5 kvadratkilometer.

> 💁 Disse datacentre kræver så store mængder strøm, at nogle af dem har deres egne kraftværker. På grund af deres størrelse og cloududbydernes investeringer er de som regel meget miljøvenlige. De er mere effektive end et stort antal små datacentre, de kører for det meste på vedvarende energi, og cloududbyderne arbejder hårdt på at reducere spild, mindske vandforbruget og genplante skove som kompensation for dem, der fældes for at skabe plads til datacentrene. Du kan læse mere om, hvordan en cloududbyder arbejder med bæredygtighed, på [Azures websted om bæredygtighed](https://azure.microsoft.com/global-infrastructure/sustainability/?WT.mc_id=academic-17441-jabenn).

✅ Undersøg det: Læs om de største cloudplatforme, såsom [Azure fra Microsoft](https://azure.microsoft.com/?WT.mc_id=academic-17441-jabenn) eller [GCP fra Google](https://cloud.google.com). Hvor mange datacentre har de, og hvor i verden ligger de?

Brug af skyen holder virksomhedernes omkostninger nede og gør det muligt for dem at fokusere på det, de er bedst til, mens cloududbyderen står for ekspertisen inden for cloud computing. Virksomheder behøver ikke længere at leje eller købe plads i datacentre, betale forskellige udbydere for forbindelser og strøm eller ansætte eksperter. I stedet kan de betale én månedlig regning til cloududbyderen, som tager sig af det hele.

Cloududbyderen kan derefter udnytte stordriftsfordele til at sænke omkostningerne ved at købe computere i større mængder til lavere priser, investere i værktøjer, der reducerer arbejdsbyrden ved vedligeholdelse, og endda designe og bygge sin egen hardware for at forbedre sit cloudtilbud.

### Microsoft Azure

Azure er Microsofts udviklercloud, og det er denne cloud, du skal bruge i disse lektioner. Videoen nedenfor giver en kort oversigt over Azure:

[![Video med en oversigt over Azure](../../../../../translated_images/da/what-is-azure-video-thumbnail.20174db09e03bbb8.webp)](https://www.microsoft.com/videoplayer/embed/RE4Ibng?WT.mc_id=academic-17441-jabenn)

## Opret et cloudabonnement

For at bruge tjenester i skyen skal du tilmelde dig et abonnement hos en cloududbyder. I denne lektion tilmelder du dig et Microsoft Azure-abonnement. Hvis du allerede har et Azure-abonnement, kan du springe denne opgave over. Oplysningerne om abonnementerne her er korrekte på tidspunktet for udarbejdelsen, men kan ændre sig.

> 💁 Hvis du følger disse lektioner gennem din skole, har du muligvis allerede adgang til et Azure-abonnement. Spørg din lærer.

Der findes to forskellige typer gratis Azure-abonnementer, du kan tilmelde dig:

* **Azure for Students** – Dette abonnement er beregnet til studerende på 18 år og derover. Du behøver ikke et kreditkort for at tilmelde dig, og du bruger din skole-e-mailadresse til at bekræfte, at du er studerende. Når du tilmelder dig, får du US$100 til brug på cloudressourcer samt gratis tjenester, herunder en gratis version af en IoT-tjeneste. Abonnementet gælder i 12 måneder, og du kan forny det hvert år, så længe du er studerende.

* **Gratis Azure-abonnement** – Dette abonnement er for alle, der ikke er studerende. Du skal bruge et kreditkort for at tilmelde dig, men kortet bliver ikke debiteret. Det bruges blot til at bekræfte, at du er et rigtigt menneske og ikke en bot. Du får $200 i kredit, som kan bruges på enhver tjeneste i de første 30 dage, samt gratis niveauer af Azure-tjenester. Når kreditten er brugt op, bliver dit kort ikke debiteret, medmindre du skifter til et abonnement med betaling efter forbrug.

> 💁 Microsoft tilbyder også et Azure for Students Starter-abonnement til studerende under 18 år, men på tidspunktet for udarbejdelsen understøtter det ikke IoT-tjenester.

### Opgave – tilmeld dig et gratis cloudabonnement

Hvis du er studerende på 18 år eller derover, kan du tilmelde dig et Azure for Students-abonnement. Du skal bekræfte din status med en skole-e-mailadresse. Du kan gøre det på én af to måder:

* Tilmeld dig en GitHub Student Developer Pack på [education.github.com/pack](https://education.github.com/pack). Så får du adgang til en række værktøjer og tilbud, herunder GitHub og Microsoft Azure. Når du har tilmeldt dig udviklerpakken, kan du aktivere Azure for Students-tilbuddet.

* Tilmeld dig direkte til en Azure for Students-konto på [azure.microsoft.com/free/students](https://azure.microsoft.com/free/students/?WT.mc_id=academic-17441-jabenn).

> ⚠️ Hvis din skole-e-mailadresse ikke genkendes, skal du oprette en [sag i dette repo](https://github.com/Microsoft/IoT-For-Beginners/issues) så undersøger vi, om den kan føjes til listen over godkendte adresser til Azure for Students.

Hvis du ikke er studerende, eller ikke har en gyldig skole-e-mailadresse, kan du tilmelde dig et gratis Azure-abonnement.

* Tilmeld dig et gratis Azure-abonnement på [azure.microsoft.com/free](https://azure.microsoft.com/free/?WT.mc_id=academic-17441-jabenn)

## Cloudtjenester til IoT

Den offentlige MQTT-testbroker, du har brugt, er et godt værktøj til læring, men den har en række ulemper som værktøj i en kommerciel sammenhæng:

* Pålidelighed – det er en gratis tjeneste uden garantier, og den kan lukkes når som helst
* Sikkerhed – den er offentlig, så alle kan lytte til dine telemetridata eller sende kommandoer for at styre din hardware
* Ydeevne – den er kun beregnet til et lille antal testmeddelelser og kan derfor ikke håndtere en stor mængde meddelelser
* Enhedsoversigt – der er ingen måde at vide, hvilke enheder der er tilsluttet

IoT-tjenester i skyen løser disse problemer. De vedligeholdes af store cloududbydere, der investerer massivt i pålidelighed og står klar til at løse eventuelle problemer. Sikkerhed er indbygget for at forhindre hackere i at læse dine data eller sende uautoriserede kommandoer. Tjenesterne har også høj ydeevne og kan håndtere mange millioner meddelelser hver dag ved at udnytte skyen til at skalere efter behov.

> 💁 Selvom du betaler et månedligt gebyr for disse fordele, tilbyder de fleste cloududbydere en gratis version af deres IoT-tjeneste med et begrænset antal meddelelser om dagen eller et begrænset antal enheder, der kan tilsluttes. Denne gratis version er som regel mere end tilstrækkelig for en udvikler, der vil lære tjenesten at kende. I denne lektion bruger du en gratis version.

IoT-enheder opretter forbindelse til en cloudtjeneste enten ved hjælp af et enheds-SDK (et bibliotek med kode, der gør det muligt at bruge tjenestens funktioner), eller direkte via en kommunikationsprotokol såsom MQTT eller HTTP. Enheds-SDK'et er som regel den nemmeste løsning, da det håndterer alt for dig, f.eks. hvilke emner der skal publiceres eller abonneres på, og hvordan sikkerheden håndteres.

![Enheder opretter forbindelse til en tjeneste ved hjælp af et enheds-SDK. Serverkode opretter også forbindelse til tjenesten via et SDK](../../../../../translated_images/da/iot-service-connectivity.7e873847921a5d6f.webp)

Din enhed kommunikerer derefter med andre dele af din applikation via denne tjeneste – på samme måde som du sendte telemetridata og modtog kommandoer via MQTT. Det sker som regel ved hjælp af et tjeneste-SDK eller et tilsvarende bibliotek. Meddelelser sendes fra din enhed til tjenesten, hvor andre komponenter i din applikation kan læse dem, og meddelelser kan derefter sendes tilbage til din enhed.

![Enheder uden en gyldig hemmelig nøgle kan ikke oprette forbindelse til IoT-tjenesten](../../../../../translated_images/da/iot-service-allowed-denied-connection.818b0063ac213fb8.webp)

Disse tjenester implementerer sikkerhed ved at holde styr på alle enheder, der kan oprette forbindelse og sende data. Enhederne kan enten være forhåndsregistreret hos tjenesten, eller også kan de få hemmelige nøgler eller certifikater, som de kan bruge til at registrere sig hos tjenesten første gang, de opretter forbindelse. Ukendte enheder kan ikke oprette forbindelse. Hvis de forsøger, afviser tjenesten forbindelsen og ignorerer de meddelelser, de sender.

✅ Undersøg det: Hvad er ulempen ved at have en åben IoT-tjeneste, hvor enhver enhed eller kode kan oprette forbindelse? Kan du finde konkrete eksempler på hackere, der har udnyttet dette?

Andre komponenter i din applikation kan oprette forbindelse til IoT-tjenesten, få oplysninger om alle tilsluttede eller registrerede enheder og kommunikere direkte med dem, enten samlet eller enkeltvis.

> 💁 IoT-tjenester har også yderligere funktioner, og cloududbyderne tilbyder ekstra tjenester og applikationer, der kan forbindes til tjenesten. Hvis du for eksempel vil gemme alle telemetrimeddelelser, der sendes af alle enheder, i en database, kræver det som regel kun nogle få klik i cloududbyderens konfigurationsværktøj at forbinde tjenesten til en database og overføre dataene.

## Opret en IoT-tjeneste i skyen

Nu hvor du har et Azure-abonnement, kan du tilmelde dig en IoT-tjeneste. Microsofts IoT-tjeneste hedder Azure IoT Hub.

![Azure IoT Hub-logoet](../../../../../translated_images/da/azure-iot-hub-logo.28a19de76d0a1932.webp)

Videoen nedenfor giver en kort oversigt over Azure IoT Hub:

[![Video med en oversigt over Azure IoT Hub](https://img.youtube.com/vi/smuZaZZXKsU/0.jpg)](https://www.youtube.com/watch?v=smuZaZZXKsU)

> 🎥 Klik på billedet ovenfor for at se en video

✅ Brug et øjeblik på at undersøge emnet og læse oversigten over IoT Hub i [Microsoft IoT Hub-dokumentationen](https://docs.microsoft.com/azure/iot-hub/about-iot-hub?WT.mc_id=academic-17441-jabenn).

De cloudtjenester, der er tilgængelige i Azure, kan konfigureres via en webportal eller en kommandolinjegrænseflade (CLI). I denne opgave skal du bruge CLI.

### Opgave – installér Azure CLI

For at bruge Azure CLI skal den først installeres på din pc eller Mac.

1. Følg vejledningen i [Azure CLI-dokumentationen](https://docs.microsoft.com/cli/azure/install-azure-cli?WT.mc_id=academic-17441-jabenn) for at installere CLI.

1. Azure CLI understøtter en række udvidelser, der tilføjer funktioner til administration af mange forskellige Azure-tjenester. Installér IoT-udvidelsen ved at køre følgende kommando fra kommandolinjen eller terminalen:

    ```sh
    az extension add --name azure-iot
    ```

1. Kør følgende kommando fra kommandolinjen eller terminalen for at logge på dit Azure-abonnement fra Azure CLI.

    ```sh
    az login
    ```

    A web page will be launched in your default browser. Log in using the account you used to sign up for your Azure subscription. Once you are logged in, you can close the browser tab.

1. Hvis du har flere Azure-abonnementer, f.eks. et, du har fået gennem din skole, og dit eget Azure for Students-abonnement, skal du vælge det, du vil bruge. Kør følgende kommando for at få vist alle de abonnementer, du har adgang til:

    ```sh
    az account list --output table
    ```

    I outputtet kan du se navnet på hvert abonnement sammen med dets `SubscriptionId`.

    ```output
    ➜  ~ az account list --output table
    Name                    CloudName    SubscriptionId                        State    IsDefault
    ----------------------  -----------  ------------------------------------  -------  -----------
    School-subscription     AzureCloud   cb30cde9-814a-42f0-a111-754cb788e4e1  Enabled  True
    Azure for Students      AzureCloud   fa51c31b-162c-4599-add6-781def2e1fbf  Enabled  False
    ```

    Brug følgende kommando for at vælge det abonnement, du vil bruge:

    ```sh
    az account set --subscription <SubscriptionId>
    ```

    Erstat `<SubscriptionId>` med id'et for det abonnement, du vil bruge. Når du har kørt denne kommando, skal du køre kommandoen for at få vist dine konti igen. Du vil se, at kolonnen `IsDefault` er markeret som `True` for det abonnement, du lige har valgt.

### Opgave – opret en ressourcegruppe

Azure-tjenester såsom IoT Hub-instanser, virtuelle maskiner, databaser eller AI-tjenester kaldes **ressourcer**. Alle ressourcer skal ligge i en **ressourcegruppe**, en logisk gruppering af en eller flere ressourcer.

> 💁 Med ressourcegrupper kan du administrere flere tjenester på én gang. Når du f.eks. er færdig med alle lektionerne i dette projekt, kan du slette ressourcegruppen, hvorefter alle ressourcerne i den automatisk bliver slettet.

1. Der er flere Azure-datacentre rundt om i verden, som er opdelt i regioner. Når du opretter en Azure-ressource eller -ressourcegruppe, skal du angive, hvor den skal oprettes. Kør følgende kommando for at få en liste over placeringer:

    ```sh
    az account list-locations --output table
    ```

    Du får vist en liste over placeringer. Listen er lang.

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

    Notér værdien fra kolonnen `Name` for den region, der er nærmest dig. Du kan se regionerne på et kort på siden [Azure-geografier](https://azure.microsoft.com/global-infrastructure/geographies/?WT.mc_id=academic-17441-jabenn).

1. Kør følgende kommando for at oprette en ressourcegruppe med navnet `soil-moisture-sensor`. Navne på ressourcegrupper skal være unikke i dit abonnement.

    ```sh
    az group create --name soil-moisture-sensor \
                    --location <location>
    ```

    Erstat `<location>` med den placering, du valgte i det foregående trin.

### Opgave – opret en IoT Hub

Du kan nu oprette en IoT Hub-ressource i din ressourcegruppe.

1. Brug følgende kommando til at oprette din IoT Hub-ressource:

    ```sh
    az iot hub create --resource-group soil-moisture-sensor \
                      --sku F1 \
                      --partition-count 2 \
                      --name <hub_name>
    ```

    Erstat `<hub_name>` med et navn til din hub. Navnet skal være globalt unikt – det vil sige, at ingen anden IoT Hub, der er oprettet af nogen, må have det samme navn. Navnet bruges i en URL, der peger på hubben, så det skal være unikt. Brug f.eks. `soil-moisture-sensor-` og tilføj en unik identifikator til sidst, f.eks. nogle tilfældige ord eller dit navn.

    The `--sku F1` option tells it to use a free tier. The free tier supports 8,000 messages a day along with most of the features of the full-price tiers.

    > 🎓 Different pricing levels of Azure services are referred to as tiers. Each tier has a different cost and provides different features or data volumes.

    > 💁 If you want to learn more about pricing, you can check out the [Azure IoT Hub pricing guide](https://azure.microsoft.com/pricing/details/iot-hub/?WT.mc_id=academic-17441-jabenn).

    The `--partition-count 2` option defines how many streams of data the IoT Hub supports, more partitions reduce data blocking when multiple things read and write from the IoT Hub. Partitions are outside the scope of these lessons, but this value needs to be set to create a free tier IoT Hub.

    > 💁 You can only have one free tier IoT Hub per subscription.

IoT Hub bliver oprettet. Det kan tage et minut eller deromkring.

## Kommunikation med IoT Hub

I den forrige lektion brugte du MQTT og sendte beskeder frem og tilbage på forskellige emner, hvor de forskellige emner havde forskellige formål. I stedet for at sende beskeder på forskellige emner har IoT Hub flere definerede måder, hvorpå enheden kan kommunikere med hubben, eller hubben kan kommunikere med enheden.

> 💁 Bag kulisserne kan denne kommunikation mellem IoT Hub og din enhed bruge MQTT, HTTPS eller AMQP.

* Fra enhed til sky (D2C) -beskeder – det er beskeder, der sendes fra en enhed til IoT Hub, f.eks. telemetridata. Din programkode kan derefter læse dem fra IoT Hub.

    > 🎓 Bag kulisserne bruger IoT Hub en Azure-tjeneste, der hedder [Event Hubs](https://docs.microsoft.com/azure/event-hubs/?WT.mc_id=academic-17441-jabenn). Når du skriver kode til at læse beskeder, der sendes til hubben, kaldes de ofte hændelser.

* Fra sky til enhed (C2D) -beskeder – det er beskeder, der sendes fra programkode via en IoT Hub til en IoT-enhed

* Direkte metodeanmodninger – det er beskeder, der sendes fra programkode via en IoT Hub til en IoT-enhed for at anmode om, at enheden gør noget, f.eks. styrer en aktuator. Disse beskeder kræver et svar, så programkoden kan se, om anmodningen blev behandlet korrekt.

* Enhedstvillinger – det er JSON-dokumenter, der holdes synkroniserede mellem enheden og IoT Hub. De bruges til at gemme indstillinger eller andre egenskaber, som enten rapporteres af enheden eller skal indstilles på enheden (kendt som ønsket) af IoT Hub.

IoT Hub kan gemme beskeder og direkte metodeanmodninger i en konfigurerbar periode (som som standard er én dag), så hvis en enhed eller programkode mister forbindelsen, kan den stadig hente beskeder, der blev sendt, mens den var offline, efter at den har oprettet forbindelse igen. Enhedstvillinger gemmes permanent i IoT Hub, så en enhed kan til enhver tid oprette forbindelse igen og hente den nyeste enhedstvilling.

✅ Undersøg: Læs mere om disse beskedtyper i vejledningerne [Vejledning om kommunikation fra enhed til sky](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-d2c-guidance?WT.mc_id=academic-17441-jabenn)og [Vejledning om kommunikation fra sky til enhed](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-c2d-guidance?WT.mc_id=academic-17441-jabenn) i IoT Hub-dokumentationen.

## Tilslut din enhed til IoT-tjenesten

Når hubben er oprettet, kan din IoT-enhed oprette forbindelse til den. Kun registrerede enheder kan oprette forbindelse til en tjeneste, så du skal først registrere din enhed. Når du registrerer den, får du en forbindelsesstreng, som enheden kan bruge til at oprette forbindelse. Denne forbindelsesstreng er specifik for enheden og indeholder oplysninger om IoT Hub, enheden og en hemmelig nøgle, der gør det muligt for denne enhed at oprette forbindelse.

> 🎓 En forbindelsesstreng er en generisk betegnelse for et stykke tekst, der indeholder forbindelsesoplysninger. De bruges ved oprettelse af forbindelse til IoT Hubs, databaser og mange andre tjenester. De består normalt af en identifikator for tjenesten, f.eks. en URL, og sikkerhedsoplysninger, f.eks. en hemmelig nøgle. Disse gives til SDK'er, så de kan oprette forbindelse til tjenesten.

> ⚠️ Forbindelsesstrenge skal opbevares sikkert! Sikkerhed bliver gennemgået mere detaljeret i en senere lektion.

### Opgave – registrer din IoT-enhed

IoT-enheden kan registreres i din IoT Hub ved hjælp af Azure CLI.

1. Kør følgende kommando for at registrere en enhed:

    ```sh
    az iot hub device-identity create --device-id soil-moisture-sensor \
                                      --hub-name <hub_name>
    ```

    Erstat `<hub_name>` med det navn, du brugte til din IoT Hub.

    This will create a device with an ID of `soil-moisture-sensor`.

1. Når din IoT-enhed opretter forbindelse til din IoT Hub ved hjælp af SDK'et, skal den bruge en forbindelsesstreng, der angiver hubbens URL sammen med en hemmelig nøgle. Kør følgende kommando for at hente forbindelsesstrengen:

    ```sh
    az iot hub device-identity connection-string show --device-id soil-moisture-sensor \
                                                      --output table \
                                                      --hub-name <hub_name>
    ```

    Erstat `<hub_name>` med det navn, du brugte til din IoT Hub.

1. Gem forbindelsesstrengen, der vises i outputtet, da du får brug for den senere.

### Opgave – tilslut din IoT-enhed til skyen

Følg den relevante vejledning for at tilslutte din IoT-enhed til skyen:

* [Arduino – Wio Terminal](wio-terminal-connect-hub.md)
* [Enkeltkortscomputer – Raspberry Pi/Virtuel IoT-enhed](single-board-computer-connect-hub.md)

### Opgave – overvåg hændelser

Indtil videre skal du ikke opdatere din serverkode. I stedet kan du bruge Azure CLI til at overvåge hændelser fra din IoT-enhed.

1. Sørg for, at din IoT-enhed kører og sender telemetriværdier for jordfugtighed

1. Kør følgende kommando i din kommandoprompt eller terminal for at overvåge beskeder, der sendes til din IoT Hub:

    ```sh
    az iot hub monitor-events --hub-name <hub_name>
    ```

    Erstat `<hub_name>` med det navn, du brugte til din IoT Hub.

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

    Indholdet af `payload` svarer til den besked, der sendes af din IoT-enhed.

    > At the time of writing, the `az iot` extension is not fully working on Apple Silicon. If you are using an Apple Silicon device, you will need to monitor the messages a different way, such as using the [Azure IoT Tools for Visual Studio Code](https://docs.microsoft.com/en-us/azure/iot-hub/iot-hub-vscode-iot-toolkit-cloud-device-messaging).

1. Disse beskeder får automatisk tilknyttet en række egenskaber, f.eks. tidspunktet, hvor de blev sendt. Disse kaldes *annoteringer*. Brug følgende kommando for at se alle beskedannoteringerne:

    ```sh
    az iot hub monitor-events --properties anno --hub-name <hub_name>
    ```

    Erstat `<hub_name>` med det navn, du brugte til din IoT Hub.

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

    Tidsværdierne i annoteringerne er angivet som [UNIX-tid](https://wikipedia.org/wiki/Unix_time), der angiver antallet af sekunder siden midnat den 1.<sup>.</sup> januar 1970.

    Exit the event monitor when you are done.

### Opgave – styr din IoT-enhed

Du kan også bruge Azure CLI til at kalde direkte metoder på din IoT-enhed.

1. Kør følgende kommando i din kommandoprompt eller terminal for at kalde metoden `relay_on` på IoT-enheden:

    ```sh
    az iot hub invoke-device-method --device-id soil-moisture-sensor \
                                    --method-name relay_on \
                                    --method-payload '{}' \
                                    --hub-name <hub_name>
    ```

    Erstat `<hub_name>` med det navn, du brugte til din IoT Hub.

    This sends a direct method request for the method specified by `method-name`. Direct methods can take a payload containing data for the method, and this can be specified in the `method-payload` parameter as JSON.

    You will see the relay turn on, and the corresponding output from your IoT device:

    ```output
    Direct method received -  relay_on
    ```

1. Gentag det foregående trin, men indstil `--method-name` til `relay_off`. Du vil se relæet slukke og det tilsvarende output fra IoT-enheden.

---

## 🚀 Udfordring

Det gratis niveau af IoT Hub tillader 8.000 beskeder om dagen. Den kode, du skrev, sender telemetribeskeder hvert 10. sekund. Hvor mange beskeder om dagen svarer én besked hvert 10. sekund til?

Tænk over, hvor ofte målinger af jordfugtighed bør sendes. Hvordan kan du ændre din kode, så den holder sig inden for det gratis niveau og måler så ofte, som det er nødvendigt, men ikke for ofte? Hvad hvis du ville tilføje en enhed mere?

## Quiz efter lektionen

[Quiz efter lektionen](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/16)

## Gennemgang og selvstudium

IoT Hub SDK'et er open source til både Arduino og Python. I kodelagrene på GitHub findes der flere eksempler, der viser, hvordan man arbejder med forskellige IoT Hub-funktioner.

* Hvis du bruger en Wio Terminal, kan du se [Arduino-eksemplerne på GitHub](https://github.com/Azure/azure-iot-pal-arduino/tree/master/pal/samples)
* Hvis du bruger en Raspberry Pi eller en virtuel enhed, kan du se [Python-eksemplerne på GitHub](https://github.com/Azure/azure-iot-sdk-python/tree/master/azure-iot-hub/samples)

## Opgave

[Læs om skytjenester](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokument er blevet oversat ved hjælp af AI-oversættelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selvom vi bestræber os på nøjagtighed, skal du være opmærksom på, at automatiserede oversættelser kan indeholde fejl eller unøjagtigheder. Det originale dokument på dets oprindelige sprog bør betragtes som den autoritative kilde. For kritisk information anbefales professionel menneskelig oversættelse. Vi påtager os intet ansvar for misforståelser eller fejltolkninger, der opstår som følge af brugen af denne oversættelse.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->