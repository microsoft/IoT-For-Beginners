# Hold din plante sikker

![En sketchnote-oversigt over denne lektion](../../../../../translated_images/da/lesson-10.829c86b80b9403bb.webp)

> Sketchnote af [Nitya Narasimhan](https://github.com/nitya). Klik på billedet for at se en større version.

## Quiz før lektionen

[Quiz før lektionen](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/19)

## Introduktion

I de sidste par lektioner har du oprettet en IoT-enhed til overvågning af jorden og forbundet den til skyen. Men hvad nu, hvis hackere, der arbejdede for en konkurrerende landmand, fik kontrol over dine IoT-enheder? Hvad nu, hvis de sendte høje målinger af jordfugtigheden, så dine planter aldrig blev vandet, eller tændte for dit vandingssystem, så det kørte hele tiden, dræbte dine planter ved overvanding og kostede dig en mindre formue i vand?

I denne lektion lærer du om, hvordan du sikrer IoT-enheder. Da dette er den sidste lektion i projektet, lærer du også, hvordan du rydder op i dine cloudressourcer og reducerer eventuelle omkostninger.

I denne lektion gennemgår vi:

* [Hvorfor skal du sikre IoT-enheder?](#why-do-you-need-to-secure-iot-devices)
* [Kryptografi](#cryptography)
* [Sikr dine IoT-enheder](#secure-your-iot-devices)
* [Opret og brug et X.509-certifikat](#generate-and-use-an-x.509-certificates)

> 🗑 Dette er den sidste lektion i projektet, så når du har gennemført denne lektion og opgaven, skal du huske at rydde op i dine cloudtjenester. Du skal bruge tjenesterne for at gennemføre opgaven, så sørg for at gøre det først.
>
> Se [vejledningen til oprydning i dit projekt](../../../clean-up.md) for instruktioner, hvis det er nødvendigt.

## Hvorfor skal du sikre IoT-enheder?

IoT-sikkerhed handler om at sikre, at kun forventede enheder kan oprette forbindelse til din IoT-cloudtjeneste og sende telemetridata til den, og at kun din cloudtjeneste kan sende kommandoer til dine enheder. IoT-data kan også være personlige og omfatte medicinske eller intime data, så hele din applikation skal tage højde for sikkerhed for at forhindre, at disse data lækkes.

Hvis din IoT-applikation ikke er sikker, er der en række risici:

* En falsk enhed kan sende forkerte data og få din applikation til at reagere forkert. Den kan for eksempel sende konstante høje målinger af jordfugtigheden, hvilket betyder, at dit vandingssystem aldrig tænder, og dine planter dør af vandmangel
* Uautoriserede brugere kan læse data fra IoT-enheder, herunder personlige eller forretningskritiske data
* Hackere kan sende kommandoer for at styre en enhed på en måde, der kan beskadige enheden eller tilsluttet hardware
* Ved at oprette forbindelse til en IoT-enhed kan hackere bruge den til at få adgang til yderligere netværk og dermed private systemer
* Ondsindede brugere kan få adgang til personlige data og bruge dem til afpresning

Det er scenarier fra den virkelige verden, og de sker hele tiden. Nogle eksempler blev nævnt i tidligere lektioner, men her er nogle flere:

* I 2018 brugte hackere et åbent Wi-Fi-adgangspunkt på en akvarietermostat til at få adgang til et casinos netværk og stjæle data. [The Hacker News – Casino hacket via internetforbundet akvarietermometer](https://thehackernews.com/2018/04/iot-hacking-thermometer.html)
* I 2016 iværksatte Mirai-botnettet et denial-of-service-angreb mod Dyn, en internetudbyder, og lagde store dele af internettet ned. Botnettet brugte malware til at oprette forbindelse til IoT-enheder som DVR'er og kameraer, der brugte standardbrugernavne og -adgangskoder, og iværksatte derfra angrebet. [The Guardian – DDoS-angrebet, der forstyrrede internettet, var det største af sin slags i historien, siger eksperter](https://www.theguardian.com/technology/2016/oct/26/ddos-attack-dyn-mirai-botnet)
* Spiral Toys havde en database med brugere af deres internetforbundne CloudPets-legetøj, som var offentligt tilgængelig på internettet. [Troy Hunt – Data fra internetforbundne CloudPets-bamser lækket og afpresset, hvilket afslørede børns talebeskeder](https://www.troyhunt.com/data-from-connected-cloudpets-teddy-bears-leaked-and-ransomed-exposing-kids-voice-messages/).
* Strava markerede løbere, du løb forbi, og viste deres ruter, så fremmede i praksis kunne se, hvor du bor. [Kim Komando – Fitnessapp kan føre en fremmed lige hjem til dig – ændr denne indstilling](https://www.komando.com/security-privacy/strava-fitness-app-privacy/755349/).

✅ Undersøg sagen: Søg efter flere eksempler på IoT-hacks og databrud i IoT, især med personlige genstande som internetforbundne tandbørster eller vægte. Tænk over, hvilken indvirkning disse hacks kan have på ofrene eller kunderne.

> 💁 Sikkerhed er et enormt emne, og denne lektion kommer kun ind på nogle af de grundlæggende aspekter ved at forbinde din enhed til skyen. Andre emner, der ikke dækkes, omfatter overvågning af dataændringer under overførsel, direkte hacking af enheder eller ændringer af enhedskonfigurationer. IoT-hacking er en så stor trussel, at værktøjer som [Azure Defender for IoT](https://azure.microsoft.com/services/azure-defender-for-iot/?WT.mc_id=academic-17441-jabenn) er blevet udviklet. Disse værktøjer minder om antivirus- og sikkerhedsværktøjer, du måske har på din computer, men er designet til små IoT-enheder med lavt strømforbrug.

## Kryptografi

Når en enhed opretter forbindelse til en IoT-tjeneste, bruger den et ID til at identificere sig selv. Problemet er, at dette ID kan klones – en hacker kan oprette en ondsindet enhed, der bruger det samme ID som en rigtig enhed, men sender falske data.

![Både gyldige og ondsindede enheder kan bruge det samme ID til at sende telemetridata](../../../../../translated_images/da/iot-device-and-hacked-device-connecting.e0671675df74d6d9.webp)

Løsningen er at omdanne de data, der sendes, til et krypteret format ved hjælp af en eller anden værdi til at kryptere dataene, som kun enheden og skyen kender. Denne proces kaldes *kryptering*, og den værdi, der bruges til at kryptere dataene, kaldes en *krypteringsnøgle*.

![Hvis der bruges kryptering, accepteres kun krypterede meddelelser, mens andre afvises](../../../../../translated_images/da/iot-device-and-hacked-device-connecting-encryption.5941aff601fc978f.webp)

Cloudtjenesten kan derefter konvertere dataene tilbage til et læsbart format ved hjælp af en proces, der kaldes *dekryptering*, med enten den samme krypteringsnøgle eller en *dekrypteringsnøgle*. Hvis meddelelsen ikke kan dekrypteres med nøglen, er enheden blevet hacket, og meddelelsen afvises.

Teknikken til at kryptere og dekryptere kaldes *kryptografi*.

### Tidlig kryptografi

De tidligste former for kryptografi var substitutionschifre, der kan dateres 3.500 år tilbage. Substitutionschifre går ud på at erstatte ét bogstav med et andet. For eksempel går [Cæsarchifferet](https://wikipedia.org/wiki/Caesar_cipher) ud på at forskyde alfabetet et bestemt antal pladser, hvor kun afsenderen af den krypterede meddelelse og den tiltænkte modtager ved, hvor mange bogstaver der skal forskydes.

Det [Vigenère-chiffer](https://wikipedia.org/wiki/Vigenère_cipher) videreudviklede dette ved at bruge ord til at kryptere tekst, så hvert bogstav i den oprindelige tekst blev forskudt med et forskelligt antal pladser i stedet for altid at forskyde det samme antal bogstaver.

Kryptografi blev brugt til mange forskellige formål, såsom at beskytte en pottemagers glasuropskrift i oldtidens Mesopotamien, skrive hemmelige kærlighedsbreve i Indien eller holde oldægyptiske magiske besværgelser hemmelige.

### Moderne kryptografi

Moderne kryptografi er langt mere avanceret, hvilket gør den sværere at bryde end tidligere metoder. Moderne kryptografi bruger kompliceret matematik til at kryptere data med så mange mulige nøgler, at brute force-angreb ikke er praktisk mulige.

Kryptografi bruges på mange forskellige måder til sikker kommunikation. Hvis du læser denne side på GitHub, har du måske bemærket, at webstedets adresse begynder med *HTTPS*, hvilket betyder, at kommunikationen mellem din browser og GitHubs webservere er krypteret. Hvis nogen kunne læse internettrafikken mellem din browser og GitHub, ville de ikke kunne læse dataene, fordi de er krypterede. Din computer krypterer måske endda alle dataene på din harddisk, så hvis nogen stjæler den, kan de ikke læse dine data uden din adgangskode.

> 🎓 HTTPS står for HyperText Transfer Protocol **Secure**

Desværre er ikke alt sikkert. Nogle enheder har ingen sikkerhed, andre er sikret med nøgler, der er nemme at knække, og nogle gange bruger alle enheder af samme type endda den samme nøgle. Der har været eksempler på meget personlige IoT-enheder, som alle havde den samme adgangskode til forbindelse via Wi-Fi eller Bluetooth. Hvis du kan oprette forbindelse til din egen enhed, kan du også oprette forbindelse til en andens. Når du først er forbundet, kan du få adgang til meget private data eller få kontrol over deres enhed.

> 💁 På trods af moderne kryptografis kompleksitet og påstanden om, at det kan tage milliarder af år at bryde kryptering, har fremkomsten af kvantecomputere gjort det muligt, at al kendt kryptering kan brydes på meget kort tid!

### Symmetriske og asymmetriske nøgler

Kryptering findes i to typer – symmetrisk og asymmetrisk.

**Symmetrisk** kryptering bruger den samme nøgle til at kryptere og dekryptere dataene. Både afsenderen og modtageren skal kende den samme nøgle. Det er den mindst sikre type, da nøglen skal deles på en eller anden måde. Før en afsender kan sende en krypteret meddelelse til en modtager, skal afsenderen måske først sende modtageren nøglen.

![Symmetrisk nøglekryptering bruger den samme nøgle til at kryptere og dekryptere en meddelelse](../../../../../translated_images/da/send-message-symmetric-key.a2e8ad0d495896ff.webp)

Hvis nøglen bliver stjålet under overførslen, eller afsenderen eller modtageren bliver hacket, så nøglen bliver fundet, kan krypteringen brydes.

![Symmetrisk nøglekryptering er kun sikker, hvis en hacker ikke får fat i nøglen – ellers kan hackeren opsnappe og dekryptere meddelelsen](../../../../../translated_images/da/send-message-symmetric-key-hacker.e7cb53db1707adfb.webp)

**Asymmetrisk** kryptering bruger to nøgler – en krypteringsnøgle og en dekrypteringsnøgle, der kaldes et offentligt/og privat nøglepar. Den offentlige nøgle bruges til at kryptere meddelelsen, men kan ikke bruges til at dekryptere den. Den private nøgle bruges til at dekryptere meddelelsen, men kan ikke bruges til at kryptere den.

![Asymmetrisk kryptering bruger forskellige nøgler til at kryptere og dekryptere. Krypteringsnøglen sendes til alle afsendere, så de kan kryptere en meddelelse, før de sender den til modtageren, som ejer nøglerne](../../../../../translated_images/da/send-message-asymmetric.7abe327c62615b8c.webp)

Modtageren deler sin offentlige nøgle, og afsenderen bruger den til at kryptere meddelelsen. Når meddelelsen er sendt, dekrypterer modtageren den med sin private nøgle. Asymmetrisk kryptering er mere sikker, fordi modtageren holder den private nøgle hemmelig og aldrig deler den. Alle kan få den offentlige nøgle, da den kun kan bruges til at kryptere meddelelser.

Symmetrisk kryptering er hurtigere end asymmetrisk kryptering, mens asymmetrisk kryptering er mere sikker. Nogle systemer bruger begge dele – de bruger asymmetrisk kryptering til at kryptere og dele den symmetriske nøgle og bruger derefter den symmetriske nøgle til at kryptere alle data. Det gør det mere sikkert at dele den symmetriske nøgle mellem afsender og modtager og hurtigere at kryptere og dekryptere data.

## Sikr dine IoT-enheder

IoT-enheder kan sikres med symmetrisk eller asymmetrisk kryptering. Symmetrisk kryptering er nemmere, men mindre sikker.

### Symmetriske nøgler

Da du konfigurerede din IoT-enhed til at kommunikere med IoT Hub, brugte du en forbindelsesstreng. Et eksempel på en forbindelsesstreng er:

```output
HostName=soil-moisture-sensor.azure-devices.net;DeviceId=soil-moisture-sensor;SharedAccessKey=Bhry+ind7kKEIDxubK61RiEHHRTrPl7HUow8cEm/mU0=
```

Denne forbindelsesstreng består af tre dele adskilt af semikoloner, hvor hver del består af en nøgle og en værdi:

| Nøgle | Værdi | Beskrivelse |
| --- | ----- | ----------- |
| HostName | `soil-moisture-sensor.azure-devices.net` | URL'en til IoT Hub |
| DeviceId | `soil-moisture-sensor` | Enhedens unikke ID |
| SharedAccessKey | `Bhry+ind7kKEIDxubK61RiEHHRTrPl7HUow8cEm/mU0=` | En symmetrisk nøgle, som enheden og IoT Hub kender |

Den sidste del af denne forbindelsesstreng, nemlig `SharedAccessKey`, er den symmetriske nøgle, som både enheden og IoT Hub kender. Denne nøgle sendes aldrig fra enheden til skyen eller fra skyen til enheden. I stedet bruges den til at kryptere data, der sendes eller modtages.

✅ Lav et eksperiment. Hvad tror du, der sker, hvis du ændrer `SharedAccessKey` delen af forbindelsesstrengen, når du forbinder din IoT-enhed? Prøv det.

Når enheden forsøger at oprette forbindelse første gang, sender den en delt adgangssignatur (SAS) token, der består af URL'en til IoT Hub, et tidsstempel for, hvornår adgangssignaturen udløber (normalt 1 dag fra det aktuelle tidspunkt)og en signatur. Signaturen består af URL'en og udløbstidspunktet, krypteret med den delte adgangsnøgle fra forbindelsesstrengen.

IoT Hub dekrypterer denne signatur med den delte adgangsnøgle, og hvis den dekrypterede værdi stemmer overens med URL'en og udløbstidspunktet, får enheden lov til at oprette forbindelse. Tjenesten kontrollerer også, at det aktuelle tidspunkt ligger før udløbstidspunktet, så en ondsindet enhed ikke kan opsnappe en rigtig enheds SAS-token og bruge den.

Dette er en elegant måde at kontrollere, at afsenderen er den rigtige enhed. Ved at sende nogle kendte data både i dekrypteret og krypteret form kan serveren kontrollere enheden ved at sikre, at resultatet af dekrypteringen af de krypterede data stemmer overens med den dekrypterede version, der blev sendt. Hvis de stemmer overens, har både afsenderen og modtageren den samme symmetriske krypteringsnøgle.

> 💁 På grund af udløbstidspunktet skal din IoT-enhed kende det nøjagtige klokkeslæt, som normalt hentes fra en [NTP](https://wikipedia.org/wiki/Network_Time_Protocol) server. Hvis klokkeslættet ikke er nøjagtigt, mislykkes forbindelsen.

Efter forbindelsen krypteres alle data, der sendes fra enheden til IoT Hub eller fra IoT Hub til enheden, med den delte adgangsnøgle.

✅ Hvad tror du, der sker, hvis flere enheder deler den samme forbindelsesstreng?

> 💁 Det er dårlig sikkerhedspraksis at gemme denne nøgle i kode. Hvis en hacker får fat i din kildekode, kan vedkommende få fat i din nøgle. Det gør det også sværere, når du udgiver kode, da du skal kompilere den igen med en opdateret nøgle for hver enhed. Det er bedre at indlæse nøglen fra et hardwaresikkerhedsmodul – en chip på IoT-enheden, der gemmer krypterede værdier, som din kode kan læse.
>
> Når du lærer om IoT, er det ofte nemmere at indsætte nøglen i kode, sådan som du gjorde i en tidligere lektion, men du skal sikre dig, at nøglen ikke indcheckes i et offentligt kildekodearkiv.

Enheder har 2 nøgler og 2 tilsvarende forbindelsesstrenge. Det giver dig mulighed for at skifte nøgler – det vil sige skifte fra den ene nøgle til den anden, hvis den første kompromitteres, og generere den første nøgle igen.

### X.509-certifikater

Når du bruger asymmetrisk kryptering med et offentligt/privat nøglepar, skal du give din offentlige nøgle til alle, der vil sende dig data. Problemet er, hvordan kan modtageren af din nøgle være sikker på, at det faktisk er din offentlige nøgle og ikke en anden, der udgiver sig for at være dig? I stedet for at give en nøgle kan du give din offentlige nøgle i et certifikat, der er verificeret af en betroet tredjepart, kaldet et X.509-certifikat.

X.509-certifikater er digitale dokumenter, der indeholder den offentlige nøgledel af et offentligt/privat nøglepar. De udstedes normalt af en af flere betroede organisationer, der kaldes [certifikatmyndigheder](https://wikipedia.org/wiki/Certificate_authority) (CA'er), og signeres digitalt af CA'en for at angive, at nøglen er gyldig og stammer fra dig. Du har tillid til certifikatet og til, at den offentlige nøgle tilhører den, som certifikatet siger, den tilhører, fordi du har tillid til CA'en. Det svarer til, at du har tillid til et pas eller kørekort, fordi du har tillid til det land, der udsteder det. Certifikater koster penge, så du kan også 'selvsignere', det vil sige selv oprette et certifikat, der er signeret af dig, til testformål.

> 💁 Du bør aldrig bruge et selvsigneret certifikat til en produktionsudgivelse.

Disse certifikater indeholder en række felter, herunder hvem den offentlige nøgle tilhører, oplysninger om den CA, der har udstedt certifikatet, hvor længe det er gyldigt, og selve den offentlige nøgle. Det er god praksis at verificere et certifikat, før du bruger det, ved at kontrollere, at det blev signeret af den oprindelige CA.

✅ Du kan læse en komplet liste over felterne i certifikatet i [Microsofts vejledning til forståelse af X.509-certifikater med offentlige nøgler](https://docs.microsoft.com/azure/iot-hub/tutorial-x509-certificates?WT.mc_id=academic-17441-jabenn#certificate-fields)

Når der bruges X.509-certifikater, har både afsenderen og modtageren deres egne offentlige og private nøgler, og de har begge X.509-certifikater, der indeholder den offentlige nøgle. De udveksler derefter X.509-certifikater på en eller anden måde og bruger hinandens offentlige nøgler til at kryptere de data, de sender, og deres egen private nøgle til at dekryptere de data, de modtager.

![I stedet for at dele en offentlig nøgle kan du dele et certifikat. Brugeren af certifikatet kan kontrollere, at det stammer fra dig, ved at undersøge det hos den certifikatmyndighed, der har signeret det.](../../../../../translated_images/da/send-message-certificate.9cc576ac1e46b76e.webp)

En stor fordel ved at bruge X.509-certifikater er, at de kan deles mellem enheder. Du kan oprette ét certifikat, uploade det til IoT Hub og bruge det til alle dine enheder. Hver enhed skal så blot kende den private nøgle for at dekryptere de meddelelser, den modtager fra IoT Hub.

Certifikatet, som din enhed bruger til at kryptere meddelelser, den sender til IoT Hub, udgives af Microsoft. Det er det samme certifikat, som mange Azure-tjenester bruger, og det er nogle gange indbygget i SDK'erne

> 💁 Husk, at en offentlig nøgle netop er offentlig. Den offentlige Azure-nøgle kan kun bruges til at kryptere data, der sendes til Azure, ikke til at dekryptere dem, så den kan deles overalt, også i kildekode. Du kan for eksempel se den i [kildekoden til Azure IoT C SDK](https://github.com/Azure/azure-iot-sdk-c/blob/master/certs/certs.c).

✅ Der er en masse fagudtryk forbundet med X.509-certifikater. Du kan læse definitioner på nogle af de udtryk, du kan støde på, i [Lægmandsguide til fagudtryk om X.509-certifikater](https://techcommunity.microsoft.com/t5/internet-of-things/the-layman-s-guide-to-x-509-certificate-jargon/ba-p/2203540?WT.mc_id=academic-17441-jabenn)

## Generér og brug et X.509-certifikat

Trinene til at generere et X.509-certifikat er:

1. Opret et offentligt/privat nøglepar. En af de mest anvendte algoritmer til at generere et offentligt/privat nøglepar kaldes [Rivest–Shamir–Adleman](https://wikipedia.org/wiki/RSA_(cryptosystem))(RSA).

1. Indsend den offentlige nøgle med tilhørende data til signering, enten af en CA eller ved selvsignering

Azure CLI indeholder kommandoer til at oprette en ny enhedsidentitet i IoT Hub og automatisk generere et offentligt/privat nøglepar og oprette et selvsigneret certifikat.

> 💁 Hvis du vil se trinnene i detaljer i stedet for at bruge Azure CLI, kan du finde dem i [vejledningen Brug OpenSSL til at oprette selvsignerede certifikater i Microsofts IoT Hub-dokumentation](https://docs.microsoft.com/azure/iot-hub/tutorial-x509-self-sign?WT.mc_id=academic-17441-jabenn)

### Opgave – opret en enhedsidentitet ved hjælp af et X.509-certifikat

1. Kør følgende kommando for at registrere den nye enhedsidentitet og automatisk generere nøgler og certifikater:

    ```sh
    az iot hub device-identity create --device-id soil-moisture-sensor-x509 \
                                      --am x509_thumbprint \
                                      --output-dir . \
                                      --hub-name <hub_name>
    ```

    Erstat `<hub_name>` med det navn, du brugte til din IoT Hub.

    This will create a device with an ID of `soil-moisture-sensor-x509` to distinguish from the device identity you created in the last lesson. This command will also create 2 files in the current directory:

    * `soil-moisture-sensor-x509-key.pem` - this file contains the private key for the device.
    * `soil-moisture-sensor-x509-cert.pem` - this is the X.509 certificate file for the device.

    Keep these files safe! The private key file should not be checked into public source code control.

### Opgave – brug X.509-certifikatet i din enhedskode

Følg den relevante vejledning for at forbinde din IoT-enhed til skyen ved hjælp af X.509-certifikatet:

* [Arduino – Wio Terminal](wio-terminal-x509.md)
* [Singleboardcomputer – Raspberry Pi/Virtuel IoT-enhed](single-board-computer-x509.md)

---

## 🚀 Udfordring

Der er flere måder at oprette, administrere og slette Azure-tjenester på, såsom Ressourcegrupper og IoT Hubs. En måde er at bruge [Azure Portal](https://portal.azure.com?WT.mc_id=academic-17441-jabenn) – en webbaseret grænseflade med en grafisk brugerflade til at administrere dine Azure-tjenester.

Gå til [portal.azure.com](https://portal.azure.com?WT.mc_id=academic-17441-jabenn) og undersøg portalen. Se, om du kan oprette en IoT Hub via portalen og derefter slette den.

**Tip** – når du opretter tjenester via portalen, behøver du ikke oprette en Ressourcegruppe på forhånd; den kan oprettes, mens du opretter tjenesten. Sørg for at slette den, når du er færdig!

Du kan finde masser af dokumentation, vejledninger og guider til Azure Portal i [dokumentationen til Azure Portal](https://docs.microsoft.com/azure/azure-portal/?WT.mc_id=academic-17441-jabenn).

## Quiz efter lektionen

[Quiz efter lektionen](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/20)

## Opsummering og selvstudium

* Læs om kryptografiens historie på [Wikipedia-siden om kryptografiens historie](https://wikipedia.org/wiki/History_of_cryptography).
* Læs om X.509-certifikater på [Wikipedias X.509-side](https://wikipedia.org/wiki/X.509).

## Opgave

[Byg en ny IoT-enhed](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokument er blevet oversat ved hjælp af AI-oversættelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selvom vi bestræber os på nøjagtighed, skal du være opmærksom på, at automatiserede oversættelser kan indeholde fejl eller unøjagtigheder. Det originale dokument på dets oprindelige sprog bør betragtes som den autoritative kilde. For kritisk information anbefales professionel menneskelig oversættelse. Vi påtager os intet ansvar for misforståelser eller fejltolkninger, der opstår som følge af brugen af denne oversættelse.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->