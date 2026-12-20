# Flytt planten din til skyen

![En sketchnote-oversikt over denne leksjonen](../../../../../translated_images/no/lesson-8.3f21f3c11159e6a0.webp)

> Sketchnote av [Nitya Narasimhan](https://github.com/nitya). Klikk på bildet for å se en større versjon.

Denne leksjonen ble undervist som en del av [IoT for nybegynnere, prosjekt 2 – digitalt landbruk-serien](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) fra [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![Koble enheten din til skyen med Azure IoT Hub](https://img.youtube.com/vi/bNxjopXkhvk/0.jpg)](https://youtu.be/bNxjopXkhvk)

## Quiz før leksjonen

[Quiz før leksjonen](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/15)

## Introduksjon

I forrige leksjon lærte du hvordan du kobler planten din til en MQTT-megler og styrer et relé fra serverkode som kjører lokalt. Dette er kjernen i typen internettkoblet, automatisert vanningssystem som brukes for alt fra enkeltplanter hjemme til kommersielle gårder.

IoT-enheten kommuniserte med en offentlig MQTT-megler for å demonstrere prinsippene, men dette er ikke den mest pålitelige eller sikre måten å gjøre det på. I denne leksjonen lærer du om skyen og IoT-funksjonene som tilbys av offentlige skytjenester. Du lærer også hvordan du flytter planten din fra den offentlige MQTT-megleren til en av disse skytjenestene.

I denne leksjonen skal vi gå gjennom:

* [Hva er skyen?](#what-is-the-cloud)
* [Opprett et skyabonnement](#create-a-cloud-subscription)
* [IoT-tjenester i skyen](#cloud-iot-services)
* [Opprett en IoT-tjeneste i skyen](#create-an-iot-service-in-the-cloud)
* [Kommuniser med IoT Hub](#communicate-with-iot-hub)
* [Koble enheten din til IoT-tjenesten](#connect-your-device-to-the-iot-service)

## Hva er skyen?

Før skyen, når et selskap ønsket å tilby tjenester til de ansatte (som databaser eller fillagring), eller til offentligheten (som nettsteder), bygde og drev de et datasenter. Dette kunne være alt fra et rom med noen få datamaskiner til en bygning med mange datamaskiner. Selskapet administrerte alt, inkludert:

* Kjøp av datamaskiner
* Vedlikehold av maskinvare
* Strøm og kjøling
* Nettverk
* Sikkerhet, inkludert sikring av bygningen og programvaren på datamaskinene
* Programvareinstallasjon og oppdateringer

Dette kunne være svært kostbart, kreve mange ulike kvalifiserte medarbeidere og være svært tregt å endre ved behov. Hvis for eksempel en nettbutikk måtte planlegge for en travel høytidssesong, måtte de planlegge flere måneder i forveien for å kjøpe mer maskinvare, konfigurere den, installere den og installere programvaren som skulle håndtere salget. Når høytidssesongen var over og salget gikk ned igjen, ville datamaskinene de hadde betalt for bli stående ubrukt fram til neste travle sesong.

✅ Tror du dette ville gjort det mulig for selskaper å snu seg raskt? Hvis en nettbutikk for klær plutselig ble populær fordi en kjendis ble sett i klærne deres, ville de klart å øke datakraften raskt nok til å håndtere den plutselige økningen i bestillinger?

### En annens datamaskin

Skyen omtales ofte spøkefullt som «en annens datamaskin». Den opprinnelige ideen var enkel – i stedet for å kjøpe datamaskiner leier du en annens datamaskin. En annen aktør, en leverandør av skytjenester, skulle administrere enorme datasentre. De hadde ansvaret for å kjøpe og installere maskinvaren, administrere strøm og kjøling, nettverk, sikkerhet for bygningene, oppdateringer av maskinvare og programvare – alt. Som kunde leide du datamaskinene du trengte, leide flere når etterspørselen økte og reduserte antallet du leide når etterspørselen sank. Disse skybaserte datasentrene finnes over hele verden.

![Et Microsoft-skybasert datasenter](../../../../../translated_images/no/azure-region-existing.73f704604f2aa6cb.webp)
![En planlagt utvidelse av et Microsoft-skybasert datasenter](../../../../../translated_images/no/azure-region-planned-expansion.a5074a1e8af74f15.webp)

Disse datasentrene kan dekke flere kvadratkilometer. Bildene ovenfor ble tatt for noen år siden ved et Microsoft-skybasert datasenter, og viser både den opprinnelige størrelsen og en planlagt utvidelse. Området som er ryddet for utvidelsen, er på over 5 kvadratkilometer.

> 💁 Disse datasentrene krever så mye strøm at noen av dem har egne kraftverk. På grunn av størrelsen og investeringene fra leverandørene av skytjenester er de vanligvis svært miljøvennlige. De er mer effektive enn et stort antall små datasentre, drives for det meste av fornybar energi, og leverandørene av skytjenester jobber hardt for å redusere avfall, kutte vannforbruket og plante nye skoger for å erstatte dem som ble hugget ned for å gi plass til datasentrene. Du kan lese mer om hvordan en leverandør av skytjenester jobber med bærekraft på [Azure-nettstedet om bærekraft](https://azure.microsoft.com/global-infrastructure/sustainability/?WT.mc_id=academic-17441-jabenn).

✅ Gjør litt research: Les om de største skytjenestene, som [Azure fra Microsoft](https://azure.microsoft.com/?WT.mc_id=academic-17441-jabenn) eller [GCP fra Google](https://cloud.google.com). Hvor mange datasentre har de, og hvor i verden ligger de?

Bruk av skyen holder kostnadene nede for selskaper og gjør at de kan fokusere på det de er best til, mens leverandøren tar seg av ekspertisen innen skytjenester. Selskaper trenger ikke lenger å leie eller kjøpe plass i datasentre, betale ulike leverandører for nettverkstilkobling og strøm eller ansette eksperter. I stedet kan de betale én månedlig regning til leverandøren av skytjenester for at alt skal bli tatt hånd om.

Leverandøren av skytjenester kan dermed utnytte stordriftsfordeler for å redusere kostnadene, kjøpe datamaskiner i store kvanta til lavere priser, investere i verktøy som reduserer vedlikeholdsarbeidet og til og med utforme og bygge sin egen maskinvare for å forbedre skytjenestene.

### Microsoft Azure

Azure er utviklerskyen fra Microsoft, og det er denne skyen du skal bruke i disse leksjonene. Videoen nedenfor gir en kort oversikt over Azure:

[![Video med en oversikt over Azure](../../../../../translated_images/no/what-is-azure-video-thumbnail.20174db09e03bbb8.webp)](https://www.microsoft.com/videoplayer/embed/RE4Ibng?WT.mc_id=academic-17441-jabenn)

## Opprett et skyabonnement

For å bruke tjenester i skyen må du registrere deg for et abonnement hos en leverandør av skytjenester. I denne leksjonen skal du registrere deg for et Microsoft Azure-abonnement. Hvis du allerede har et Azure-abonnement, kan du hoppe over denne oppgaven. Opplysningene om abonnementet som beskrives her, var riktige da teksten ble skrevet, men kan endre seg.

> 💁 Hvis du følger disse leksjonene gjennom skolen din, kan det hende at du allerede har tilgang til et Azure-abonnement. Sjekk med læreren din.

Det finnes to ulike typer gratis Azure-abonnement du kan registrere deg for:

* **Azure for Students** – Dette abonnementet er laget for studenter som er 18 år eller eldre. Du trenger ikke kredittkort for å registrere deg, og du bruker e-postadressen fra skolen din for å bekrefte at du er student. Når du registrerer deg, får du US$100 å bruke på skyressurser, i tillegg til gratistjenester, inkludert en gratisversjon av en IoT-tjeneste. Abonnementet varer i 12 måneder, og du kan fornye det hvert år så lenge du er student.

* **Gratis Azure-abonnement** – Dette abonnementet er for alle som ikke er studenter. Du trenger et kredittkort for å registrere deg for abonnementet, men kortet ditt blir ikke belastet. Det brukes bare for å bekrefte at du er et ekte menneske, ikke en bot. Du får $200 i kreditt som kan brukes på hvilken som helst tjeneste de første 30 dagene, i tillegg til gratisnivåer for Azure-tjenester. Når kreditten er brukt opp, blir kortet ditt ikke belastet med mindre du går over til et abonnement med løpende betaling.

> 💁 Microsoft tilbyr også et Azure for Students Starter-abonnement for studenter under 18 år, men da dette ble skrevet, støttet det ingen IoT-tjenester.

### Oppgave – registrer deg for et gratis skyabonnement

Hvis du er student og er 18 år eller eldre, kan du registrere deg for et Azure for Students-abonnement. Du må bekrefte dette med en e-postadresse fra skolen din. Du kan gjøre dette på én av to måter:

* Registrer deg for en GitHub Student Developer Pack på [education.github.com/pack](https://education.github.com/pack). Dette gir deg tilgang til en rekke verktøy og tilbud, inkludert GitHub og Microsoft Azure. Når du har registrert deg for Developer Pack, kan du aktivere Azure for Students-tilbudet.

* Registrer deg direkte for en Azure for Students-konto på [azure.microsoft.com/free/students](https://azure.microsoft.com/free/students/?WT.mc_id=academic-17441-jabenn).

> ⚠️ Hvis e-postadressen fra skolen din ikke blir gjenkjent, kan du opprette en [sak i dette repositoriet](https://github.com/Microsoft/IoT-For-Beginners/issues) så undersøker vi om den kan legges til på tillatelseslisten for Azure for Students.

Hvis du ikke er student, eller ikke har en gyldig e-postadresse fra skolen din, kan du registrere deg for et gratis Azure-abonnement.

* Registrer deg for et gratis Azure-abonnement på [azure.microsoft.com/free](https://azure.microsoft.com/free/?WT.mc_id=academic-17441-jabenn)

## IoT-tjenester i skyen

Den offentlige MQTT-megleren du har brukt til testing, er et flott verktøy når du skal lære, men den har flere ulemper hvis den skal brukes i en kommersiell sammenheng:

* Pålitelighet – det er en gratistjeneste uten garantier, og den kan slås av når som helst
* Sikkerhet – den er offentlig, så hvem som helst kan lytte til telemetrien din eller sende kommandoer for å styre maskinvaren din
* Ytelse – den er laget for bare noen få testmeldinger, og vil derfor ikke håndtere et stort antall meldinger
* Oversikt – det finnes ingen måte å vite hvilke enheter som er tilkoblet

IoT-tjenester i skyen løser disse problemene. De vedlikeholdes av store leverandører av skytjenester som investerer tungt i pålitelighet, og som er klare til å løse eventuelle problemer. Sikkerhet er innebygd for å hindre hackere i å lese dataene dine eller sende uautoriserte kommandoer. De har også høy ytelse og kan håndtere mange millioner meldinger hver dag, samtidig som de utnytter skyen til å skalere etter behov.

> 💁 Selv om du betaler en månedlig avgift for disse fordelene, tilbyr de fleste leverandører av skytjenester en gratisversjon av IoT-tjenesten sin, med et begrenset antall meldinger per dag eller et begrenset antall enheter som kan koble seg til. Denne gratisversjonen er vanligvis mer enn nok for en utvikler som vil lære om tjenesten. I denne leksjonen skal du bruke en gratisversjon.

IoT-enheter kobler seg til en skytjeneste enten ved hjelp av et enhets-SDK (et bibliotek som inneholder kode for å bruke funksjonene i tjenesten), eller direkte via en kommunikasjonsprotokoll som MQTT eller HTTP. Enhets-SDK-et er vanligvis den enkleste løsningen, siden det håndterer alt for deg, for eksempel å vite hvilke emner som skal publiseres eller abonneres på, og hvordan sikkerheten skal håndteres.

![Enheter kobler seg til en tjeneste ved hjelp av et enhets-SDK. Serverkode kobler seg også til tjenesten via et SDK](../../../../../translated_images/no/iot-service-connectivity.7e873847921a5d6f.webp)

Enheten din kommuniserer deretter med andre deler av programmet via denne tjenesten – omtrent slik som da du sendte telemetri og mottok kommandoer over MQTT. Dette gjøres vanligvis ved hjelp av et tjeneste-SDK eller et lignende bibliotek. Meldinger går fra enheten din til tjenesten, der andre komponenter i programmet kan lese dem, og meldinger kan deretter sendes tilbake til enheten din.

![Enheter uten en gyldig hemmelig nøkkel kan ikke koble seg til IoT-tjenesten](../../../../../translated_images/no/iot-service-allowed-denied-connection.818b0063ac213fb8.webp)

Disse tjenestene ivaretar sikkerheten ved å ha oversikt over alle enhetene som kan koble seg til og sende data. Dette gjøres enten ved å forhåndsregistrere enhetene i tjenesten, eller ved å gi enhetene hemmelige nøkler eller sertifikater som de kan bruke til å registrere seg i tjenesten første gang de kobler seg til. Ukjente enheter kan ikke koble seg til. Hvis de prøver, avviser tjenesten tilkoblingen og ignorerer meldingene de sender.

✅ Gjør litt research: Hva er ulempen ved å ha en åpen IoT-tjeneste der alle enheter eller all kode kan koble seg til? Finner du konkrete eksempler på hackere som har utnyttet dette?

Andre komponenter i programmet ditt kan koble seg til IoT-tjenesten, få oversikt over alle enhetene som er tilkoblet eller registrert, og kommunisere direkte med dem, samlet eller enkeltvis.

> 💁 IoT-tjenester har også flere funksjoner, og leverandørene av skytjenester tilbyr andre tjenester og programmer som kan kobles til tjenesten. Hvis du for eksempel vil lagre alle telemetrimeldingene som sendes fra alle enhetene, trenger du vanligvis bare noen få klikk i konfigurasjonsverktøyet til leverandøren av skytjenester for å koble tjenesten til en database og strømme dataene dit.

## Opprett en IoT-tjeneste i skyen

Nå som du har et Azure-abonnement, kan du registrere deg for en IoT-tjeneste. IoT-tjenesten fra Microsoft heter Azure IoT Hub.

![Logoen til Azure IoT Hub](../../../../../translated_images/no/azure-iot-hub-logo.28a19de76d0a1932.webp)

Videoen nedenfor gir en kort oversikt over Azure IoT Hub:

[![Video med en oversikt over Azure IoT Hub](https://img.youtube.com/vi/smuZaZZXKsU/0.jpg)](https://www.youtube.com/watch?v=smuZaZZXKsU)

> 🎥 Klikk på bildet ovenfor for å se en video

✅ Bruk litt tid på å undersøke og lese oversikten over IoT Hub i [Microsoft IoT Hub-dokumentasjonen](https://docs.microsoft.com/azure/iot-hub/about-iot-hub?WT.mc_id=academic-17441-jabenn).

Skytjenestene som er tilgjengelige i Azure, kan konfigureres via en nettbasert portal eller via et kommandolinjegrensesnitt (CLI). I denne oppgaven skal du bruke CLI.

### Oppgave – installer Azure CLI

For å bruke Azure CLI må det først installeres på PC-en eller Mac-en din.

1. Følg instruksjonene i [Azure CLI-dokumentasjonen](https://docs.microsoft.com/cli/azure/install-azure-cli?WT.mc_id=academic-17441-jabenn) for å installere CLI.

1. Azure CLI støtter en rekke utvidelser som legger til funksjoner for administrasjon av mange ulike Azure-tjenester. Installer IoT-utvidelsen ved å kjøre følgende kommando i kommandolinjen eller terminalen:

    ```sh
    az extension add --name azure-iot
    ```

1. Kjør følgende kommando i kommandolinjen eller terminalen for å logge på Azure-abonnementet ditt fra Azure CLI.

    ```sh
    az login
    ```

    A web page will be launched in your default browser. Log in using the account you used to sign up for your Azure subscription. Once you are logged in, you can close the browser tab.

1. Hvis du har flere Azure-abonnementer, for eksempel et du har fått gjennom skolen og ditt eget Azure for Students-abonnement, må du velge hvilket du vil bruke. Kjør følgende kommando for å vise alle abonnementene du har tilgang til:

    ```sh
    az account list --output table
    ```

    I utdataene ser du navnet på hvert abonnement sammen med dets `SubscriptionId`.

    ```output
    ➜  ~ az account list --output table
    Name                    CloudName    SubscriptionId                        State    IsDefault
    ----------------------  -----------  ------------------------------------  -------  -----------
    School-subscription     AzureCloud   cb30cde9-814a-42f0-a111-754cb788e4e1  Enabled  True
    Azure for Students      AzureCloud   fa51c31b-162c-4599-add6-781def2e1fbf  Enabled  False
    ```

    Bruk følgende kommando for å velge abonnementet du vil bruke:

    ```sh
    az account set --subscription <SubscriptionId>
    ```

    Erstatt `<SubscriptionId>` med ID-en til abonnementet du vil bruke. Når du har kjørt denne kommandoen, kjører du kommandoen for å vise kontoene dine på nytt. Du vil se at kolonnen `IsDefault` er merket som `True` for abonnementet du nettopp valgte.

### Oppgave – opprett en ressursgruppe

Azure-tjenester, som IoT Hub-instanser, virtuelle maskiner, databaser eller AI-tjenester, kalles **ressurser**. Hver ressurs må ligge i en **ressursgruppe**, en logisk gruppering av én eller flere ressurser.

> 💁 Med ressursgrupper kan du administrere flere tjenester samtidig. Når du for eksempel er ferdig med alle leksjonene i dette prosjektet, kan du slette ressursgruppen, og alle ressursene i den blir slettet automatisk.

1. Det finnes flere Azure-datasentre rundt om i verden, fordelt på regioner. Når du oppretter en Azure-ressurs eller ressursgruppe, må du angi hvor den skal opprettes. Kjør følgende kommando for å hente listen over plasseringer:

    ```sh
    az account list-locations --output table
    ```

    Du får se en liste over plasseringer. Listen er lang.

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

    Noter deg verdien i `Name` kolonnen for regionen nærmest deg. Du finner regionene på et kart på siden [Azure-geografiske områder](https://azure.microsoft.com/global-infrastructure/geographies/?WT.mc_id=academic-17441-jabenn).

1. Kjør følgende kommando for å opprette en ressursgruppe med navnet `soil-moisture-sensor`. Navn på ressursgrupper må være unike i abonnementet ditt.

    ```sh
    az group create --name soil-moisture-sensor \
                    --location <location>
    ```

    Erstatt `<location>` med plasseringen du valgte i forrige trinn.

### Oppgave – opprett en IoT Hub

Nå kan du opprette en IoT Hub-ressurs i ressursgruppen din.

1. Bruk følgende kommando for å opprette IoT Hub-ressursen din:

    ```sh
    az iot hub create --resource-group soil-moisture-sensor \
                      --sku F1 \
                      --partition-count 2 \
                      --name <hub_name>
    ```

    Erstatt `<hub_name>` med et navn på huben din. Dette navnet må være unikt globalt – ingen andre kan opprette en IoT Hub med det samme navnet. Navnet brukes i en URL som peker til huben, så det må være unikt. Bruk for eksempel noe slikt som `soil-moisture-sensor-` og legg til en unik identifikator til slutt, for eksempel noen tilfeldige ord eller navnet ditt.

    The `--sku F1` option tells it to use a free tier. The free tier supports 8,000 messages a day along with most of the features of the full-price tiers.

    > 🎓 Different pricing levels of Azure services are referred to as tiers. Each tier has a different cost and provides different features or data volumes.

    > 💁 If you want to learn more about pricing, you can check out the [Azure IoT Hub pricing guide](https://azure.microsoft.com/pricing/details/iot-hub/?WT.mc_id=academic-17441-jabenn).

    The `--partition-count 2` option defines how many streams of data the IoT Hub supports, more partitions reduce data blocking when multiple things read and write from the IoT Hub. Partitions are outside the scope of these lessons, but this value needs to be set to create a free tier IoT Hub.

    > 💁 You can only have one free tier IoT Hub per subscription.

IoT Hub blir opprettet. Det kan ta omtrent ett minutt før dette er fullført.

## Kommuniser med IoT Hub

I forrige leksjon brukte du MQTT og sendte meldinger fram og tilbake på ulike emner, der de ulike emnene hadde forskjellige formål. I stedet for å sende meldinger via ulike emner har IoT Hub flere definerte måter enheten kan kommunisere med huben på, eller huben kan kommunisere med enheten på.

> 💁 Bak kulissene kan kommunikasjonen mellom IoT Hub og enheten bruke MQTT, HTTPS eller AMQP.

* Fra enhet til sky (D2C) meldinger – dette er meldinger som sendes fra en enhet til IoT Hub, for eksempel telemetridata. Programkoden din kan deretter lese dem fra IoT Hub.

    > 🎓 Bak kulissene bruker IoT Hub en Azure-tjeneste som heter [Event Hubs](https://docs.microsoft.com/azure/event-hubs/?WT.mc_id=academic-17441-jabenn). Når du skriver kode for å lese meldinger som sendes til huben, kalles disse ofte hendelser.

* Fra sky til enhet (C2D) meldinger – dette er meldinger som sendes fra programkode via en IoT Hub til en IoT-enhet

* Forespørsler om direkte metoder – dette er meldinger som sendes fra programkode via en IoT Hub til en IoT-enhet for å be enheten om å gjøre noe, for eksempel styre en aktuator. Disse meldingene krever et svar, slik at programkoden din kan se om forespørselen ble behandlet.

* Enhetstvillinger – dette er JSON-dokumenter som holdes synkronisert mellom enheten og IoT Hub, og som brukes til å lagre innstillinger eller andre egenskaper som rapporteres av enheten, eller som skal angis på enheten (som ønskede) av IoT Hub.

IoT Hub kan lagre meldinger og forespørsler om direkte metoder i en konfigurerbar tidsperiode (som standard én dag), slik at en enhet eller programkode som mister forbindelsen, fortsatt kan hente meldinger som ble sendt mens den var frakoblet, etter at forbindelsen er gjenopprettet. Enhetstvillinger lagres permanent i IoT Hub, slik at en enhet når som helst kan koble til igjen og hente den nyeste enhetstvillingen.

✅ Gjør litt research: Les mer om disse meldingstypene i veiledningen for [kommunikasjon fra enhet til sky](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-d2c-guidance?WT.mc_id=academic-17441-jabenn)og veiledningen for [kommunikasjon fra sky til enhet](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-c2d-guidance?WT.mc_id=academic-17441-jabenn) i dokumentasjonen for IoT Hub.

## Koble enheten til IoT-tjenesten

Når huben er opprettet, kan IoT-enheten din koble til den. Bare registrerte enheter kan koble til en tjeneste, så du må registrere enheten først. Når du registrerer den, får du en tilkoblingsstreng som enheten kan bruke til å koble til. Denne tilkoblingsstrengen er spesifikk for enheten og inneholder informasjon om IoT Hub, enheten og en hemmelig nøkkel som lar denne enheten koble til.

> 🎓 En tilkoblingsstreng er en generell betegnelse på en tekststreng som inneholder tilkoblingsdetaljer. Slike strenger brukes ved tilkobling til IoT Hubs, databaser og mange andre tjenester. De består vanligvis av en identifikator for tjenesten, for eksempel en URL, og sikkerhetsinformasjon, for eksempel en hemmelig nøkkel. Disse oppgis til SDK-er for å koble til tjenesten.

> ⚠️ Tilkoblingsstrenger må oppbevares sikkert! Sikkerhet blir behandlet grundigere i en senere leksjon.

### Oppgave – registrer IoT-enheten din

Du kan registrere IoT-enheten din med IoT Hub ved hjelp av Azure CLI.

1. Kjør følgende kommando for å registrere en enhet:

    ```sh
    az iot hub device-identity create --device-id soil-moisture-sensor \
                                      --hub-name <hub_name>
    ```

    Erstatt `<hub_name>` med navnet du brukte for IoT Hub.

    This will create a device with an ID of `soil-moisture-sensor`.

1. Når IoT-enheten din kobler til IoT Hub ved hjelp av SDK-en, må den bruke en tilkoblingsstreng som inneholder hubens URL og en hemmelig nøkkel. Kjør følgende kommando for å hente tilkoblingsstrengen:

    ```sh
    az iot hub device-identity connection-string show --device-id soil-moisture-sensor \
                                                      --output table \
                                                      --hub-name <hub_name>
    ```

    Erstatt `<hub_name>` med navnet du brukte for IoT Hub.

1. Lagre tilkoblingsstrengen som vises i utdataene, siden du trenger den senere.

### Oppgave – koble IoT-enheten din til skyen

Følg den aktuelle veiledningen for å koble IoT-enheten din til skyen:

* [Arduino – Wio Terminal](wio-terminal-connect-hub.md)
* [Enkeltkortsdatamaskin – Raspberry Pi/Virtuell IoT-enhet](single-board-computer-connect-hub.md)

### Oppgave – overvåk hendelser

Foreløpig skal du ikke oppdatere serverkoden. I stedet kan du bruke Azure CLI til å overvåke hendelser fra IoT-enheten din.

1. Kontroller at IoT-enheten din kjører og sender telemetriverdier for jordfuktighet

1. Kjør følgende kommando i ledeteksten eller terminalen for å overvåke meldinger som sendes til IoT Hub:

    ```sh
    az iot hub monitor-events --hub-name <hub_name>
    ```

    Erstatt `<hub_name>` med navnet du brukte for IoT Hub.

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

    Innholdet i `payload` vil samsvare med meldingen som ble sendt av IoT-enheten din.

    > At the time of writing, the `az iot` extension is not fully working on Apple Silicon. If you are using an Apple Silicon device, you will need to monitor the messages a different way, such as using the [Azure IoT Tools for Visual Studio Code](https://docs.microsoft.com/en-us/azure/iot-hub/iot-hub-vscode-iot-toolkit-cloud-device-messaging).

1. Disse meldingene har flere egenskaper som legges til automatisk, for eksempel tidspunktet de ble sendt. Disse kalles *annoteringer*. Bruk følgende kommando for å vise alle meldingsannoteringene:

    ```sh
    az iot hub monitor-events --properties anno --hub-name <hub_name>
    ```

    Erstatt `<hub_name>` med navnet du brukte for IoT Hub.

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

    Tidsverdiene i annoteringene er i [UNIX-tid](https://wikipedia.org/wiki/Unix_time), som angir antall sekunder siden midnatt 1.<sup>januar</sup> 1970.

    Exit the event monitor when you are done.

### Oppgave – styr IoT-enheten din

Du kan også bruke Azure CLI til å kalle direkte metoder på IoT-enheten din.

1. Kjør følgende kommando i ledeteksten eller terminalen for å kalle `relay_on` metoden på IoT-enheten:

    ```sh
    az iot hub invoke-device-method --device-id soil-moisture-sensor \
                                    --method-name relay_on \
                                    --method-payload '{}' \
                                    --hub-name <hub_name>
    ```

    Erstatt `<hub_name>` med navnet du brukte for IoT Hub.

    This sends a direct method request for the method specified by `method-name`. Direct methods can take a payload containing data for the method, and this can be specified in the `method-payload` parameter as JSON.

    You will see the relay turn on, and the corresponding output from your IoT device:

    ```output
    Direct method received -  relay_on
    ```

1. Gjenta trinnet ovenfor, men sett `--method-name` til `relay_off`. Du vil se at reléet slår seg av, og at IoT-enheten viser tilsvarende utdata.

---

## 🚀 Utfordring

Gratisnivået for IoT Hub tillater 8 000 meldinger om dagen. Koden du skrev, sender telemetrimeldinger hvert 10. sekund. Hvor mange meldinger blir det per dag hvis du sender én melding hvert 10. sekund?

Tenk over hvor ofte målinger av jordfuktighet bør sendes. Hvordan kan du endre koden slik at du holder deg innenfor gratisnivået og kontrollerer så ofte som nødvendig, men ikke for ofte? Hva om du ville legge til en enhet til?

## Quiz etter forelesningen

[Quiz etter forelesningen](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/16)

## Repetisjon og selvstudium

IoT Hub SDK-en er åpen kildekode for både Arduino og Python. I kodelagrene på GitHub finnes det flere eksempler som viser hvordan du kan bruke ulike funksjoner i IoT Hub.

* Hvis du bruker en Wio Terminal, kan du se på [Arduino-eksemplene på GitHub](https://github.com/Azure/azure-iot-pal-arduino/tree/master/pal/samples)
* Hvis du bruker en Raspberry Pi eller en virtuell enhet, kan du se på [Python-eksemplene på GitHub](https://github.com/Azure/azure-iot-sdk-python/tree/master/azure-iot-hub/samples)

## Oppgave

[Lær om skytjenester](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokumentet er oversatt ved hjelp av AI-oversettelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selv om vi streber etter nøyaktighet, vær oppmerksom på at automatiske oversettelser kan inneholde feil eller unøyaktigheter. Det opprinnelige dokumentet på originalspråket skal betraktes som den autoritative kilden. For kritisk informasjon anbefales profesjonell menneskelig oversettelse. Vi er ikke ansvarlige for eventuelle misforståelser eller feiltolkninger som oppstår ved bruk av denne oversettelsen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->