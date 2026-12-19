# Hold planten din trygg

![En sketchnote-oversikt over denne leksjonen](../../../../../translated_images/no/lesson-10.829c86b80b9403bb.webp)

> Sketchnote av [Nitya Narasimhan](https://github.com/nitya). Klikk på bildet for å se en større versjon.

## Quiz før leksjonen

[Quiz før leksjonen](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/19)

## Innledning

I de siste leksjonene har du laget en IoT-enhet for jordovervåking og koblet den til skyen. Men hva om hackere som jobber for en konkurrerende bonde klarte å ta kontroll over IoT-enhetene dine? Hva om de sendte høye målinger av jordfuktigheten, slik at plantene dine aldri ble vannet, eller slo på vanningssystemet og lot det gå hele tiden, slik at plantene døde av overvanning og vannregningen kostet deg en liten formue?

I denne leksjonen lærer du om hvordan du sikrer IoT-enheter. Siden dette er den siste leksjonen i prosjektet, lærer du også hvordan du rydder opp i skyressursene dine og reduserer eventuelle kostnader.

I denne leksjonen skal vi gå gjennom:

* [Hvorfor må du sikre IoT-enheter?](#why-do-you-need-to-secure-iot-devices)
* [Kryptografi](#cryptography)
* [Sikre IoT-enhetene dine](#secure-your-iot-devices)
* [Generer og bruk et X.509-sertifikat](#generate-and-use-an-x.509-certificates)

> 🗑 Dette er den siste leksjonen i prosjektet. Når du har fullført leksjonen og oppgaven, må du derfor huske å rydde opp i skytjenestene dine. Du trenger tjenestene for å fullføre oppgaven, så sørg for å gjøre den først.
>
> Se [veiledningen for å rydde opp i prosjektet](../../../clean-up.md) hvis du trenger instruksjoner om hvordan du gjør dette.

## Hvorfor må du sikre IoT-enheter?

IoT-sikkerhet handler om å sørge for at bare forventede enheter kan koble seg til IoT-tjenesten i skyen og sende telemetridata til den, og at bare skytjenesten kan sende kommandoer til enhetene dine. IoT-data kan også være personlige, inkludert medisinske eller intime data, så hele applikasjonen må ta hensyn til sikkerhet for å hindre at disse dataene kommer på avveie.

Hvis IoT-applikasjonen din ikke er sikker, finnes det flere risikoer:

* En falsk enhet kan sende uriktige data og få applikasjonen til å reagere feil. Den kan for eksempel sende stadige høye målinger av jordfuktigheten, slik at vanningssystemet aldri slås på og plantene dør på grunn av vannmangel
* Uautoriserte brukere kan lese data fra IoT-enheter, blant annet personlige eller forretningskritiske data
* Hackere kan sende kommandoer for å kontrollere en enhet på en måte som kan skade enheten eller tilkoblet maskinvare
* Ved å koble seg til en IoT-enhet kan hackere bruke den til å få tilgang til andre nettverk og derfra til private systemer
* Ondsinnede brukere kan få tilgang til personopplysninger og bruke dem til utpressing

Dette skjer i virkeligheten, og det skjer hele tiden. Noen eksempler ble nevnt i tidligere leksjoner, men her er noen flere:

* I 2018 brukte hackere et åpent Wi-Fi-tilgangspunkt på en termostat i et akvarium for å få tilgang til nettverket til et kasino og stjele data. [The Hacker News – Kasino hacket gjennom internettilkoblet akvarietermometer](https://thehackernews.com/2018/04/iot-hacking-thermometer.html)
* I 2016 startet Mirai-botnettet et tjenestenektangrep mot internettleverandøren Dyn og slo ut store deler av Internett. Botnettet brukte skadevare til å koble seg til IoT-enheter som DVR-er og kameraer med standard brukernavn og passord, og startet deretter angrepet. [The Guardian – Eksperter sier at tjenestenektangrepet som forstyrret Internett, var det største i sitt slag i historien](https://www.theguardian.com/technology/2016/oct/26/ddos-attack-dyn-mirai-botnet)
* Spiral Toys hadde en database med brukere av de internettilkoblede CloudPets-lekene sine åpent tilgjengelig på Internett. [Troy Hunt – Data fra tilkoblede CloudPets-bamser lekket og ble utsatt for løsepengekrav, og barnas talemeldinger ble eksponert](https://www.troyhunt.com/data-from-connected-cloudpets-teddy-bears-leaked-and-ransomed-exposing-kids-voice-messages/).
* Strava merket løpere som du løp forbi og viste rutene deres, slik at fremmede i praksis kunne se hvor du bor. [Kim Komndo – Treningsappen kan lede en fremmed rett hjem til deg – endre denne innstillingen](https://www.komando.com/security-privacy/strava-fitness-app-privacy/755349/).

✅ Gjør litt research: Søk etter flere eksempler på IoT-hacking og datainnbrudd knyttet til IoT, særlig med personlige gjenstander som internettilkoblede tannbørster eller badevekter. Tenk over hvilken påvirkning slike angrep kan ha på ofrene eller kundene.

> 💁 Sikkerhet er et omfattende tema, og denne leksjonen tar bare for seg noen av de grunnleggende aspektene ved å koble enheten til skyen. Andre temaer som ikke blir dekket, er overvåking av dataendringer under overføring, direkte hacking av enheter og endringer i enhetskonfigurasjoner. IoT-hacking er en så stor trussel at verktøy som [Azure Defender for IoT](https://azure.microsoft.com/services/azure-defender-for-iot/?WT.mc_id=academic-17441-jabenn) er utviklet. Disse verktøyene ligner på antivirus- og sikkerhetsverktøyene du kanskje har på datamaskinen, men er laget for små IoT-enheter med lavt strømforbruk.

## Kryptografi

Når en enhet kobler seg til en IoT-tjeneste, bruker den en ID til å identifisere seg. Problemet er at denne ID-en kan klones – en hacker kan sette opp en ondsinnet enhet som bruker samme ID som en ekte enhet, men sender falske data.

![Både gyldige og ondsinnede enheter kan bruke samme ID til å sende telemetridata](../../../../../translated_images/no/iot-device-and-hacked-device-connecting.e0671675df74d6d9.webp)

Løsningen er å gjøre dataene som sendes om til et forvrengt format ved hjelp av en verdi som bare enheten og skyen kjenner til, for å forvrenge dataene. Denne prosessen kalles *kryptering*, og verdien som brukes til å kryptere dataene, kalles en *krypteringsnøkkel*.

![Hvis kryptering brukes, godtas bare krypterte meldinger; andre meldinger avvises](../../../../../translated_images/no/iot-device-and-hacked-device-connecting-encryption.5941aff601fc978f.webp)

Skytjenesten kan deretter gjøre dataene om til et lesbart format igjen ved hjelp av en prosess som kalles *dekryptering*, med enten den samme krypteringsnøkkelen eller en *dekrypteringsnøkkel*. Hvis meldingen ikke kan dekrypteres med nøkkelen, har enheten blitt hacket, og meldingen avvises.

Teknikken for å kryptere og dekryptere kalles *kryptografi*.

### Tidlig kryptografi

De tidligste formene for kryptografi var substitusjonschiffer, som kan dateres 3500 år tilbake i tid. Med substitusjonschiffer erstattes én bokstav med en annen. For eksempel innebærer [Cæsarchifferet](https://wikipedia.org/wiki/Caesar_cipher) å forskyve alfabetet et bestemt antall plasser. Bare avsenderen av den krypterte meldingen og den tiltenkte mottakeren vet hvor mange bokstaver alfabetet skal forskyves.

Chifferet [Vigenère-chifferet](https://wikipedia.org/wiki/Vigenère_cipher) videreutviklet dette ved å bruke ord til å kryptere tekst. Hver bokstav i den opprinnelige teksten ble da forskjøvet et ulikt antall plasser, i stedet for alltid å forskyve den med samme antall bokstaver.

Kryptografi ble brukt til mange ulike formål, for eksempel til å beskytte en pottemakerglasuroppskrift i oldtidens Mesopotamia, skrive hemmelige kjærlighetsbrev i India eller holde magiske besvergelser fra oldtidens Egypt hemmelige.

### Moderne kryptografi

Moderne kryptografi er langt mer avansert og vanskeligere å knekke enn de tidlige metodene. Moderne kryptografi bruker komplisert matematikk til å kryptere data med så mange mulige nøkler at brute force-angrep blir umulige.

Kryptografi brukes på mange ulike måter for å sikre kommunikasjon. Hvis du leser denne siden på GitHub, legger du kanskje merke til at nettadressen begynner med *HTTPS*, noe som betyr at kommunikasjonen mellom nettleseren din og GitHubs webservere er kryptert. Hvis noen kunne lese internettrafikken som går mellom nettleseren din og GitHub, ville de ikke kunne lese dataene, fordi de er kryptert. Datamaskinen din kan til og med kryptere alle dataene på harddisken, slik at ingen kan lese dem uten passordet ditt hvis noen stjeler den.

> 🎓 HTTPS står for HyperText Transfer Protocol **Secure**

Dessverre er ikke alt sikkert. Noen enheter har ingen sikkerhet, andre er sikret med nøkler som er enkle å knekke, og noen ganger bruker alle enheter av samme type til og med den samme nøkkelen. Det finnes eksempler på svært personlige IoT-enheter som alle har samme passord for tilkobling via Wi-Fi eller Bluetooth. Hvis du kan koble deg til din egen enhet, kan du også koble deg til noen andres. Når du først er tilkoblet, kan du få tilgang til svært private data eller ta kontroll over enheten deres.

> 💁 Til tross for kompleksiteten i moderne kryptografi og påstander om at det kan ta milliarder av år å bryte kryptering, har fremveksten av kvantedatamaskiner gjort det mulig å bryte all kjent kryptering på svært kort tid!

### Symmetriske og asymmetriske nøkler

Kryptering finnes i to typer – symmetrisk og asymmetrisk.

**Symmetrisk** kryptering bruker den samme nøkkelen til å kryptere og dekryptere dataene. Både avsenderen og mottakeren må kjenne til den samme nøkkelen. Dette er den minst sikre typen, siden nøkkelen må deles på en eller annen måte. For å sende en kryptert melding til en mottaker må avsenderen kanskje først sende nøkkelen til mottakeren.

![Symmetrisk nøkkelkryptering bruker den samme nøkkelen til å kryptere og dekryptere en melding](../../../../../translated_images/no/send-message-symmetric-key.a2e8ad0d495896ff.webp)

Hvis nøkkelen blir stjålet under overføring, eller avsenderen eller mottakeren blir hacket og nøkkelen blir funnet, kan krypteringen knekkes.

![Symmetrisk nøkkelkryptering er bare sikker hvis en hacker ikke får tak i nøkkelen – ellers kan hackeren fange opp og dekryptere meldingen](../../../../../translated_images/no/send-message-symmetric-key-hacker.e7cb53db1707adfb.webp)

**Asymmetrisk** kryptering bruker to nøkler – en krypteringsnøkkel og en dekrypteringsnøkkel, omtalt som et offentlig/og privat nøkkelpar. Den offentlige nøkkelen brukes til å kryptere meldingen, men kan ikke brukes til å dekryptere den. Den private nøkkelen brukes til å dekryptere meldingen, men kan ikke brukes til å kryptere den.

![Asymmetrisk kryptering bruker ulike nøkler til å kryptere og dekryptere. Krypteringsnøkkelen sendes til alle som skal sende meldinger, slik at de kan kryptere en melding før de sender den til mottakeren som har nøkkelparet](../../../../../translated_images/no/send-message-asymmetric.7abe327c62615b8c.webp)

Mottakeren deler den offentlige nøkkelen sin, og avsenderen bruker den til å kryptere meldingen. Når meldingen er sendt, dekrypterer mottakeren den med den private nøkkelen sin. Asymmetrisk kryptering er sikrere fordi mottakeren holder den private nøkkelen hemmelig og aldri deler den. Alle kan ha den offentlige nøkkelen, siden den bare kan brukes til å kryptere meldinger.

Symmetrisk kryptering er raskere enn asymmetrisk kryptering, mens asymmetrisk kryptering er sikrere. Noen systemer bruker begge deler: De bruker asymmetrisk kryptering til å kryptere og dele den symmetriske nøkkelen, og deretter brukes den symmetriske nøkkelen til å kryptere alle dataene. Dette gjør det sikrere å dele den symmetriske nøkkelen mellom avsender og mottaker, og raskere å kryptere og dekryptere data.

## Sikre IoT-enhetene dine

IoT-enheter kan sikres med symmetrisk eller asymmetrisk kryptering. Symmetrisk kryptering er enklere, men mindre sikker.

### Symmetriske nøkler

Da du konfigurerte IoT-enheten til å samhandle med IoT Hub, brukte du en tilkoblingsstreng. Et eksempel på en tilkoblingsstreng er:

```output
HostName=soil-moisture-sensor.azure-devices.net;DeviceId=soil-moisture-sensor;SharedAccessKey=Bhry+ind7kKEIDxubK61RiEHHRTrPl7HUow8cEm/mU0=
```

Denne tilkoblingsstrengen består av tre deler som er skilt med semikolon. Hver del består av en nøkkel og en verdi:

| Nøkkel | Verdi | Beskrivelse |
| --- | ----- | ----------- |
| HostName | `soil-moisture-sensor.azure-devices.net` | URL-en til IoT Hub |
| DeviceId | `soil-moisture-sensor` | Enhetens unike ID |
| SharedAccessKey | `Bhry+ind7kKEIDxubK61RiEHHRTrPl7HUow8cEm/mU0=` | En symmetrisk nøkkel som enheten og IoT Hub kjenner til |

Den siste delen av denne tilkoblingsstrengen, `SharedAccessKey`, er den symmetriske nøkkelen som både enheten og IoT Hub kjenner til. Denne nøkkelen sendes aldri fra enheten til skyen eller fra skyen til enheten. I stedet brukes den til å kryptere data som sendes eller mottas.

✅ Gjør et eksperiment. Hva tror du skjer hvis du endrer `SharedAccessKey` delen av tilkoblingsstrengen når du kobler til IoT-enheten? Prøv det.

Når enheten først prøver å koble seg til, sender den et delt tilgangssignatur (SAS) -token som består av URL-en til IoT Hub, et tidsstempel for når tilgangssignaturen utløper (vanligvis én dag fra gjeldende tidspunkt)og en signatur. Denne signaturen består av URL-en og utløpstiden, kryptert med den delte tilgangsnøkkelen fra tilkoblingsstrengen.

IoT Hub dekrypterer denne signaturen med den delte tilgangsnøkkelen. Hvis den dekrypterte verdien samsvarer med URL-en og utløpstiden, får enheten koble seg til. IoT Hub kontrollerer også at gjeldende tidspunkt er før utløpstiden, for å hindre at en ondsinnet enhet fanger opp SAS-tokenet til en ekte enhet og bruker det.

Dette er en elegant måte å kontrollere at avsenderen er riktig enhet på. Ved å sende noen kjente data både i dekryptert og kryptert form kan serveren kontrollere enheten ved å forsikre seg om at resultatet samsvarer med den dekrypterte versjonen som ble sendt, når den dekrypterer de krypterte dataene. Hvis de samsvarer, har både avsenderen og mottakeren den samme symmetriske krypteringsnøkkelen.

> 💁 På grunn av utløpstiden må IoT-enheten din vite nøyaktig hva klokken er. Vanligvis hentes tiden fra en [NTP](https://wikipedia.org/wiki/Network_Time_Protocol) -server. Hvis tiden ikke er riktig, mislykkes tilkoblingen.

Etter tilkoblingen krypteres alle data som sendes fra enheten til IoT Hub, eller fra IoT Hub til enheten, med den delte tilgangsnøkkelen.

✅ Hva tror du skjer hvis flere enheter deler den samme tilkoblingsstrengen?

> 💁 Det er dårlig sikkerhetspraksis å lagre denne nøkkelen i kode. Hvis en hacker får tak i kildekoden din, kan vedkommende få tak i nøkkelen din. Det blir også vanskeligere når du skal gi ut kode, siden du må kompilere på nytt med en oppdatert nøkkel for hver enhet. Det er bedre å laste inn denne nøkkelen fra en maskinvaresikkerhetsmodul – en brikke på IoT-enheten som lagrer krypterte verdier som koden din kan lese.
>
> Når du lærer om IoT, er det ofte enklere å legge nøkkelen i koden, slik du gjorde i en tidligere leksjon, men du må passe på at denne nøkkelen ikke sjekkes inn i offentlig kildekodekontroll.

Enheter har to nøkler og to tilhørende tilkoblingsstrenger. Dette gjør det mulig å rotere nøklene – det vil si bytte fra én nøkkel til en annen hvis den første blir kompromittert, og generere den første nøkkelen på nytt.

### X.509-sertifikater

Når du bruker asymmetrisk kryptering med et offentlig/privat nøkkelpar, må du oppgi den offentlige nøkkelen din til alle som vil sende deg data. Problemet er: Hvordan kan mottakeren av nøkkelen være sikker på at det faktisk er den offentlige nøkkelen din, og ikke noen andre som utgir seg for å være deg? I stedet for å oppgi en nøkkel kan du oppgi den offentlige nøkkelen inne i et sertifikat som er verifisert av en betrodd tredjepart, kalt et X.509-sertifikat.

X.509-sertifikater er digitale dokumenter som inneholder den offentlige nøkkeldelen av det offentlige/private nøkkelparet. De utstedes vanligvis av en av flere betrodde organisasjoner som kalles [sertifikatutstedere](https://wikipedia.org/wiki/Certificate_authority) (CA-er), og signeres digitalt av CA-en for å vise at nøkkelen er gyldig og kommer fra deg. Du stoler på sertifikatet og at den offentlige nøkkelen tilhører den sertifikatet sier at den tilhører, fordi du stoler på CA-en, på samme måte som du stoler på et pass eller førerkort fordi du stoler på landet som utsteder det. Sertifikater koster penger, så du kan også «egensignere», det vil si opprette et sertifikat selv som du signerer, for testformål.

> 💁 Du bør aldri bruke et egensignert sertifikat i en produksjonsutgivelse.

Disse sertifikatene inneholder en rekke felt, blant annet hvem den offentlige nøkkelen tilhører, opplysningene om CA-en som utstedte sertifikatet, hvor lenge det er gyldig, og selve den offentlige nøkkelen. Før du bruker et sertifikat, er det god praksis å verifisere det ved å kontrollere at det ble signert av den opprinnelige CA-en.

✅ Du kan lese en fullstendig liste over feltene i sertifikatet i [Microsofts veiledning om forståelse av X.509-sertifikater med offentlig nøkkel](https://docs.microsoft.com/azure/iot-hub/tutorial-x509-certificates?WT.mc_id=academic-17441-jabenn#certificate-fields)

Når du bruker X.509-sertifikater, har både avsenderen og mottakeren sine egne offentlige og private nøkler, og begge har også X.509-sertifikater som inneholder den offentlige nøkkelen. Deretter utveksler de X.509-sertifikater på en eller annen måte, bruker hverandres offentlige nøkler til å kryptere dataene de sender, og sin egen private nøkkel til å dekryptere dataene de mottar.

![I stedet for å dele en offentlig nøkkel kan du dele et sertifikat. Brukeren av sertifikatet kan kontrollere at det kommer fra deg ved å kontakte sertifikatutstederen som signerte det.](../../../../../translated_images/no/send-message-certificate.9cc576ac1e46b76e.webp)

En stor fordel med å bruke X.509-sertifikater er at de kan deles mellom enheter. Du kan opprette ett sertifikat, laste det opp til IoT Hub og bruke det for alle enhetene dine. Hver enhet trenger da bare å kjenne den private nøkkelen for å dekryptere meldingene den mottar fra IoT Hub.

Sertifikatet som enheten din bruker til å kryptere meldinger den sender til IoT Hub, publiseres av Microsoft. Det er det samme sertifikatet som mange Azure-tjenester bruker, og det er noen ganger innebygd i SDK-ene

> 💁 Husk at en offentlig nøkkel er nettopp det – offentlig. Den offentlige Azure-nøkkelen kan bare brukes til å kryptere data som sendes til Azure, ikke til å dekryptere dem, så den kan deles overalt, også i kildekode. Du kan for eksempel se den i [kildekoden til Azure IoT C SDK](https://github.com/Azure/azure-iot-sdk-c/blob/master/certs/certs.c).

✅ Det er mye sjargong knyttet til X.509-sertifikater. Du kan lese definisjonene av noen av uttrykkene du kan støte på i [En enkel guide til X.509-sertifikatsjargong](https://techcommunity.microsoft.com/t5/internet-of-things/the-layman-s-guide-to-x-509-certificate-jargon/ba-p/2203540?WT.mc_id=academic-17441-jabenn)

## Generer og bruk et X.509-sertifikat

Fremgangsmåten for å generere et X.509-sertifikat er:

1. Opprett et offentlig/privat nøkkelpar. En av de mest brukte algoritmene for å generere et offentlig/privat nøkkelpar kalles [Rivest–Shamir–Adleman](https://wikipedia.org/wiki/RSA_(cryptosystem))(RSA).

1. Send inn den offentlige nøkkelen med tilhørende data for signering, enten av en CA eller ved egensignering

Azure CLI har kommandoer for å opprette en ny enhetsidentitet i IoT Hub og automatisk generere det offentlige/private nøkkelparet og opprette et egensignert sertifikat.

> 💁 Hvis du vil se fremgangsmåten i detalj, i stedet for å bruke Azure CLI, finner du den i [veiledningen om bruk av OpenSSL til å opprette egensignerte sertifikater i Microsofts IoT Hub-dokumentasjon](https://docs.microsoft.com/azure/iot-hub/tutorial-x509-self-sign?WT.mc_id=academic-17441-jabenn)

### Oppgave – opprett en enhetsidentitet med et X.509-sertifikat

1. Kjør følgende kommando for å registrere den nye enhetsidentiteten og automatisk generere nøklene og sertifikatene:

    ```sh
    az iot hub device-identity create --device-id soil-moisture-sensor-x509 \
                                      --am x509_thumbprint \
                                      --output-dir . \
                                      --hub-name <hub_name>
    ```

    Erstatt `<hub_name>` med navnet du brukte for IoT Hub.

    This will create a device with an ID of `soil-moisture-sensor-x509` to distinguish from the device identity you created in the last lesson. This command will also create 2 files in the current directory:

    * `soil-moisture-sensor-x509-key.pem` - this file contains the private key for the device.
    * `soil-moisture-sensor-x509-cert.pem` - this is the X.509 certificate file for the device.

    Keep these files safe! The private key file should not be checked into public source code control.

### Oppgave – bruk X.509-sertifikatet i enhetskoden

Følg den relevante veiledningen for å koble IoT-enheten din til skyen ved hjelp av X.509-sertifikatet:

* [Arduino – Wio Terminal](wio-terminal-x509.md)
* [Enkortsdatamaskin – Raspberry Pi/Virtuell IoT-enhet](single-board-computer-x509.md)

---

## 🚀 Utfordring

Det finnes flere måter å opprette, administrere og slette Azure-tjenester som ressursgrupper og IoT Hub på. En måte er å bruke [Azure-portalen](https://portal.azure.com?WT.mc_id=academic-17441-jabenn) – et nettbasert grensesnitt med et grafisk brukergrensesnitt for å administrere Azure-tjenestene dine.

Gå til [portal.azure.com](https://portal.azure.com?WT.mc_id=academic-17441-jabenn) og undersøk portalen. Se om du kan opprette en IoT Hub ved hjelp av portalen, og deretter slette den.

**Tips** – når du oppretter tjenester gjennom portalen, trenger du ikke å opprette en ressursgruppe på forhånd. Du kan opprette en når du oppretter tjenesten. Pass på at du sletter den når du er ferdig!

Du finner mye dokumentasjon, opplæringsmateriell og veiledninger om Azure-portalen i [dokumentasjonen for Azure-portalen](https://docs.microsoft.com/azure/azure-portal/?WT.mc_id=academic-17441-jabenn).

## Quiz etter forelesningen

[Quiz etter forelesningen](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/20)

## Repetisjon og selvstudium

* Les om kryptografiens historie på [Wikipedia-siden om kryptografiens historie](https://wikipedia.org/wiki/History_of_cryptography).
* Les om X.509-sertifikater på [Wikipedia-siden om X.509](https://wikipedia.org/wiki/X.509).

## Oppgave

[Bygg en ny IoT-enhet](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokumentet er oversatt ved hjelp av AI-oversettelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selv om vi streber etter nøyaktighet, vær oppmerksom på at automatiske oversettelser kan inneholde feil eller unøyaktigheter. Det opprinnelige dokumentet på originalspråket skal betraktes som den autoritative kilden. For kritisk informasjon anbefales profesjonell menneskelig oversettelse. Vi er ikke ansvarlige for eventuelle misforståelser eller feiltolkninger som oppstår ved bruk av denne oversettelsen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->