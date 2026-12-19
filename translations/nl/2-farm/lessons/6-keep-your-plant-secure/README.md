# Houd je plant veilig

![Een schetsnotitie-overzicht van deze les](../../../../../translated_images/nl/lesson-10.829c86b80b9403bb.webp)

> Schetsnotitie van [Nitya Narasimhan](https://github.com/nitya). Klik op de afbeelding voor een grotere versie.

## Quiz voorafgaand aan de les

[Quiz voorafgaand aan de les](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/19)

## Inleiding

In de afgelopen lessen heb je een IoT-apparaat voor bodemmonitoring gemaakt en verbonden met de cloud. Maar wat als hackers die voor een concurrerende boer werken de controle over je IoT-apparaten weten over te nemen? Wat als ze hoge bodemvochtigheidswaarden versturen, zodat je planten nooit water krijgen, of je irrigatiesysteem voortdurend laten draaien, waardoor je planten verdrinken en je een klein fortuin aan water kwijt bent?

In deze les leer je hoe je IoT-apparaten beveiligt. Omdat dit de laatste les van dit project is, leer je ook hoe je je cloudresources opruimt en mogelijke kosten beperkt.

In deze les behandelen we:

* [Waarom moet je IoT-apparaten beveiligen?](#why-do-you-need-to-secure-iot-devices)
* [Cryptografie](#cryptography)
* [Beveilig je IoT-apparaten](#secure-your-iot-devices)
* [Een X.509-certificaat genereren en gebruiken](#generate-and-use-an-x.509-certificates)

> 🗑 Dit is de laatste les van dit project. Vergeet dus niet om na het voltooien van deze les en de opdracht je cloudservices op te ruimen. Je hebt de services nodig om de opdracht te voltooien, dus zorg ervoor dat je dat eerst doet.
>
> Raadpleeg [de handleiding voor het opruimen van je project](../../../clean-up.md) voor instructies over hoe je dit indien nodig doet.

## Waarom moet je IoT-apparaten beveiligen?

IoT-beveiliging houdt in dat je ervoor zorgt dat alleen verwachte apparaten verbinding kunnen maken met je IoT-cloudservice en telemetriegegevens kunnen versturen, en dat alleen je cloudservice opdrachten naar je apparaten kan sturen. IoT-gegevens kunnen ook persoonlijk zijn, zoals medische of intieme gegevens. Daarom moet je bij de beveiliging van je hele toepassing voorkomen dat deze gegevens uitlekken.

Als je IoT-toepassing niet beveiligd is, zijn er verschillende risico's:

* Een nagemaakt apparaat kan onjuiste gegevens versturen, waardoor je toepassing verkeerd reageert. Het kan bijvoorbeeld voortdurend hoge bodemvochtigheidswaarden versturen, waardoor je irrigatiesysteem nooit aangaat en je planten door watergebrek doodgaan
* Onbevoegde gebruikers kunnen gegevens van IoT-apparaten lezen, waaronder persoonlijke of bedrijfskritieke gegevens
* Hackers kunnen opdrachten sturen om een apparaat zo aan te sturen dat het apparaat of aangesloten hardware beschadigd kan raken
* Door verbinding te maken met een IoT-apparaat kunnen hackers toegang krijgen tot andere netwerken en zo privé-systemen bereiken
* Kwaadwillende gebruikers kunnen toegang krijgen tot persoonsgegevens en deze gebruiken voor afpersing

Dit zijn praktijksituaties die voortdurend voorkomen. In eerdere lessen zijn al enkele voorbeelden genoemd, maar hier volgen er nog een paar:

* In 2018 gebruikten hackers een open wifi-toegangspunt op de thermostaat van een aquarium om toegang te krijgen tot het netwerk van een casino en gegevens te stelen. [The Hacker News - Casino gehackt via de internetverbonden aquariumthermometer](https://thehackernews.com/2018/04/iot-hacking-thermometer.html)
* In 2016 voerde het Mirai-botnet een denial-of-serviceaanval uit op Dyn, een internetprovider, waardoor grote delen van het internet uitvielen. Dit botnet gebruikte malware om verbinding te maken met IoT-apparaten zoals DVR's en camera's met standaardgebruikersnamen en -wachtwoorden, en voerde vanaf die apparaten de aanval uit. [The Guardian - DDoS-aanval die het internet verstoorde was volgens experts de grootste in zijn soort ooit](https://www.theguardian.com/technology/2016/oct/26/ddos-attack-dyn-mirai-botnet)
* Spiral Toys had een database met gebruikers van hun met internet verbonden CloudPets-speelgoed openbaar beschikbaar op internet. [Troy Hunt - Gegevens van verbonden CloudPets-knuffels gelekt en afgeperst; spraakberichten van kinderen blootgesteld](https://www.troyhunt.com/data-from-connected-cloudpets-teddy-bears-leaked-and-ransomed-exposing-kids-voice-messages/).
* Strava markeerde hardlopers die je passeerde en toonde hun routes, waardoor vreemden effectief konden zien waar je woont. [Kim Komndo - Fitnessapp kan een vreemde rechtstreeks naar je huis leiden — wijzig deze instelling](https://www.komando.com/security-privacy/strava-fitness-app-privacy/755349/).

✅ Doe wat onderzoek: zoek naar meer voorbeelden van IoT-hacks en datalekken met IoT-gegevens, vooral bij persoonlijke voorwerpen zoals tandenborstels of weegschalen die met internet zijn verbonden. Denk na over de gevolgen die deze hacks voor slachtoffers of klanten kunnen hebben.

> 💁 Beveiliging is een enorm onderwerp en in deze les behandelen we slechts enkele basisprincipes van het verbinden van je apparaat met de cloud. Andere onderwerpen komen niet aan bod, zoals het controleren op wijzigingen in gegevens tijdens het transport, het rechtstreeks hacken van apparaten en wijzigingen in apparaatconfiguraties. IoT-hacking vormt zo'n bedreiging dat er tools zoals [Azure Defender for IoT](https://azure.microsoft.com/services/azure-defender-for-iot/?WT.mc_id=academic-17441-jabenn) zijn ontwikkeld. Deze tools lijken op de antivirus- en beveiligingstools die je misschien op je computer hebt, maar zijn ontworpen voor kleine IoT-apparaten met weinig vermogen.

## Cryptografie

Wanneer een apparaat verbinding maakt met een IoT-service, gebruikt het een ID om zichzelf te identificeren. Het probleem is dat deze ID kan worden gekloond: een hacker kan een schadelijk apparaat instellen dat dezelfde ID gebruikt als een echt apparaat, maar valse gegevens verstuurt.

![Zowel geldige als schadelijke apparaten kunnen dezelfde ID gebruiken om telemetriegegevens te versturen](../../../../../translated_images/nl/iot-device-and-hacked-device-connecting.e0671675df74d6d9.webp)

Je kunt dit voorkomen door de gegevens die worden verstuurd om te zetten in een onleesbare vorm, met behulp van een bepaalde waarde die alleen het apparaat en de cloud kennen. Dit proces heet *versleuteling*, en de waarde die wordt gebruikt om de gegevens te versleutelen heet een *versleutelingssleutel*.

![Als versleuteling wordt gebruikt, worden alleen versleutelde berichten geaccepteerd en worden andere berichten geweigerd](../../../../../translated_images/nl/iot-device-and-hacked-device-connecting-encryption.5941aff601fc978f.webp)

De cloudservice kan de gegevens vervolgens weer omzetten naar een leesbare vorm met behulp van een proces dat *ontsleuteling*, heet. Daarbij wordt dezelfde versleutelingssleutel gebruikt, of een *ontsleutelingssleutel*. Als het versleutelde bericht niet met de sleutel kan worden ontsleuteld, is het apparaat gehackt en wordt het bericht geweigerd.

De techniek voor het versleutelen en ontsleutelen heet *cryptografie*.

### Vroege cryptografie

De vroegste vormen van cryptografie waren substitutieversleutelingen, die al 3.500 jaar geleden werden gebruikt. Bij substitutieversleuteling wordt de ene letter vervangen door een andere. Zo werkt de [Caesarversleuteling](https://wikipedia.org/wiki/Caesar_cipher) waarbij het alfabet een vast aantal plaatsen wordt verschoven. Alleen de afzender van het versleutelde bericht en de beoogde ontvanger weten hoeveel letters de verschuiving bedraagt.

De [Vigenèreversleuteling](https://wikipedia.org/wiki/Vigenère_cipher) ging nog een stap verder door woorden te gebruiken om tekst te versleutelen. Elke letter in de oorspronkelijke tekst werd daardoor een verschillend aantal plaatsen verschoven, in plaats van steeds hetzelfde aantal letters.

Cryptografie werd voor allerlei doeleinden gebruikt, zoals het beschermen van het glazuurrecept van een pottenbakker in het oude Mesopotamië, het schrijven van geheime liefdesbriefjes in India of het geheimhouden van magische spreuken uit het oude Egypte.

### Moderne cryptografie

Moderne cryptografie is veel geavanceerder en daardoor moeilijker te kraken dan vroege methoden. Moderne cryptografie gebruikt ingewikkelde wiskunde om gegevens te versleutelen, met veel te veel mogelijke sleutels om brute-forceaanvallen haalbaar te maken.

Cryptografie wordt op veel verschillende manieren gebruikt voor veilige communicatie. Als je deze pagina op GitHub leest, zie je misschien dat het webadres begint met *HTTPS*, wat betekent dat de communicatie tussen je browser en de webservers van GitHub versleuteld is. Als iemand het internetverkeer tussen je browser en GitHub kon lezen, zou diegene de gegevens niet kunnen begrijpen, omdat ze versleuteld zijn. Je computer kan zelfs alle gegevens op je harde schijf versleutelen, zodat iemand die je computer steelt je gegevens niet kan lezen zonder je wachtwoord.

> 🎓 HTTPS staat voor HyperText Transfer Protocol **Secure**

Helaas is niet alles beveiligd. Sommige apparaten hebben helemaal geen beveiliging, andere zijn beveiligd met sleutels die gemakkelijk te kraken zijn, en soms gebruiken zelfs alle apparaten van hetzelfde type dezelfde sleutel. Er zijn gevallen bekend van zeer persoonlijke IoT-apparaten die allemaal hetzelfde wachtwoord hebben voor verbinding via wifi of Bluetooth. Als je verbinding kunt maken met je eigen apparaat, kun je ook verbinding maken met dat van iemand anders. Eenmaal verbonden kun je zeer privégegevens bekijken of hun apparaat bedienen.

> 💁 Ondanks de complexiteit van moderne cryptografie en beweringen dat het miljarden jaren kan duren om versleuteling te kraken, heeft de opkomst van quantumcomputers de mogelijkheid gecreëerd om alle bekende versleuteling in zeer korte tijd te kraken!

### Symmetrische en asymmetrische sleutels

Er zijn twee soorten versleuteling: symmetrische en asymmetrische.

**Symmetrische** versleuteling gebruikt dezelfde sleutel om gegevens te versleutelen en te ontsleutelen. Zowel de afzender als de ontvanger moeten dezelfde sleutel kennen. Dit is het minst veilige type, omdat de sleutel op de een of andere manier moet worden gedeeld. Voordat een afzender een versleuteld bericht naar een ontvanger kan sturen, moet die de sleutel mogelijk eerst naar de ontvanger sturen.

![Bij symmetrische versleuteling wordt dezelfde sleutel gebruikt om een bericht te versleutelen en te ontsleutelen](../../../../../translated_images/nl/send-message-symmetric-key.a2e8ad0d495896ff.webp)

Als de sleutel tijdens het versturen wordt gestolen, of als de afzender of ontvanger wordt gehackt en de sleutel wordt gevonden, kan de versleuteling worden gekraakt.

![Symmetrische versleuteling is alleen veilig als een hacker de sleutel niet in handen krijgt; anders kan diegene het bericht onderscheppen en ontsleutelen](../../../../../translated_images/nl/send-message-symmetric-key-hacker.e7cb53db1707adfb.webp)

**Asymmetrische** versleuteling gebruikt 2 sleutels: een versleutelingssleutel en een ontsleutelingssleutel, die samen een openbare/en privésleutelpaar worden genoemd. De openbare sleutel wordt gebruikt om het bericht te versleutelen, maar kan niet worden gebruikt om het te ontsleutelen. De privésleutel wordt gebruikt om het bericht te ontsleutelen, maar kan niet worden gebruikt om het te versleutelen.

![Bij asymmetrische versleuteling worden verschillende sleutels gebruikt om gegevens te versleutelen en te ontsleutelen. De versleutelingssleutel wordt naar alle afzenders van berichten gestuurd, zodat zij een bericht kunnen versleutelen voordat ze het naar de ontvanger sturen die de sleutels bezit](../../../../../translated_images/nl/send-message-asymmetric.7abe327c62615b8c.webp)

De ontvanger deelt de openbare sleutel en de afzender gebruikt deze om het bericht te versleutelen. Nadat het bericht is verstuurd, ontsleutelt de ontvanger het met de privésleutel. Asymmetrische versleuteling is veiliger omdat de privésleutel geheim blijft bij de ontvanger en nooit wordt gedeeld. Iedereen mag de openbare sleutel hebben, omdat die alleen kan worden gebruikt om berichten te versleutelen.

Symmetrische versleuteling is sneller dan asymmetrische versleuteling, terwijl asymmetrische versleuteling veiliger is. Sommige systemen gebruiken beide: asymmetrische versleuteling om de symmetrische sleutel te versleutelen en te delen, en vervolgens de symmetrische sleutel om alle gegevens te versleutelen. Zo kan de symmetrische sleutel veiliger tussen afzender en ontvanger worden gedeeld en kunnen gegevens sneller worden versleuteld en ontsleuteld.

## Beveilig je IoT-apparaten

IoT-apparaten kunnen worden beveiligd met symmetrische of asymmetrische versleuteling. Symmetrische versleuteling is eenvoudiger, maar minder veilig.

### Symmetrische sleutels

Toen je je IoT-apparaat instelde om met IoT Hub te communiceren, gebruikte je een verbindingsreeks. Een voorbeeld van een verbindingsreeks is:

```output
HostName=soil-moisture-sensor.azure-devices.net;DeviceId=soil-moisture-sensor;SharedAccessKey=Bhry+ind7kKEIDxubK61RiEHHRTrPl7HUow8cEm/mU0=
```

Deze verbindingsreeks bestaat uit drie delen, gescheiden door puntkomma's. Elk deel bevat een sleutel en een waarde:

| Sleutel | Waarde | Beschrijving |
| --- | ----- | ----------- |
| HostName | `soil-moisture-sensor.azure-devices.net` | De URL van de IoT Hub |
| DeviceId | `soil-moisture-sensor` | De unieke ID van het apparaat |
| SharedAccessKey | `Bhry+ind7kKEIDxubK61RiEHHRTrPl7HUow8cEm/mU0=` | Een symmetrische sleutel die bekend is bij het apparaat en de IoT Hub |

Het laatste deel van deze verbindingsreeks, de `SharedAccessKey`, is de symmetrische sleutel die zowel het apparaat als de IoT Hub kennen. Deze sleutel wordt nooit van het apparaat naar de cloud of van de cloud naar het apparaat gestuurd. In plaats daarvan wordt hij gebruikt om gegevens te versleutelen die worden verzonden of ontvangen.

✅ Voer een experiment uit. Wat denk je dat er gebeurt als je het deel `SharedAccessKey` van de verbindingsreeks wijzigt wanneer je je IoT-apparaat verbindt? Probeer het uit.

Wanneer het apparaat voor het eerst verbinding probeert te maken, stuurt het een shared access signature (SAS) -token dat bestaat uit de URL van de IoT Hub, een tijdstempel waarop de toegangshandtekening verloopt (meestal 1 dag vanaf het huidige tijdstip)en een handtekening. Deze handtekening bestaat uit de URL en de vervaltijd, versleuteld met de gedeelde toegangssleutel uit de verbindingsreeks.

De IoT Hub ontsleutelt deze handtekening met de gedeelde toegangssleutel. Als de ontsleutelde waarde overeenkomt met de URL en de vervaltijd, mag het apparaat verbinding maken. Ook wordt gecontroleerd of de huidige tijd vóór de vervaltijd ligt, zodat een kwaadwillend apparaat niet de SAS-token van een echt apparaat kan onderscheppen en gebruiken.

Dit is een elegante manier om te controleren of de afzender het juiste apparaat is. Door bekende gegevens zowel in ontsleutelde als in versleutelde vorm te versturen, kan de server het apparaat controleren. Hij ontsleutelt de versleutelde gegevens en kijkt of het resultaat overeenkomt met de meegestuurde ontsleutelde versie. Als dat zo is, beschikken zowel de afzender als de ontvanger over dezelfde symmetrische versleutelingssleutel.

> 💁 Vanwege de vervaltijd moet je IoT-apparaat de juiste tijd kennen, die meestal wordt opgehaald bij een [NTP](https://wikipedia.org/wiki/Network_Time_Protocol) -server. Als de tijd niet klopt, mislukt de verbinding.

Na het maken van de verbinding worden alle gegevens die vanaf het apparaat naar de IoT Hub of vanaf de IoT Hub naar het apparaat worden gestuurd, versleuteld met de gedeelde toegangssleutel.

✅ Wat denk je dat er gebeurt als meerdere apparaten dezelfde verbindingsreeks delen?

> 💁 Het is een slechte beveiligingspraktijk om deze sleutel in code op te slaan. Als een hacker je broncode in handen krijgt, kan die ook je sleutel bemachtigen. Het is bovendien lastiger wanneer je code uitbrengt, omdat je die voor elk apparaat opnieuw moet compileren met een bijgewerkte sleutel. Je kunt deze sleutel beter laden vanuit een hardwarebeveiligingsmodule: een chip in het IoT-apparaat die versleutelde waarden opslaat die door je code kunnen worden uitgelezen.
>
> Wanneer je IoT leert, is het vaak eenvoudiger om de sleutel in code op te nemen, zoals je in een eerdere les hebt gedaan. Je moet er dan wel voor zorgen dat deze sleutel niet wordt ingecheckt in openbare broncodebeheeropslag.

Apparaten hebben 2 sleutels en 2 bijbehorende verbindingsreeksen. Zo kun je de sleutels roteren: overschakelen van de ene sleutel naar de andere als de eerste is gecompromitteerd, en de eerste sleutel opnieuw genereren.

### X.509-certificaten

Wanneer je asymmetrische versleuteling gebruikt met een openbare//privésleutelpaar, moet je je openbare sleutel verstrekken aan iedereen die je gegevens wil sturen. Het probleem is: hoe kan de ontvanger van je sleutel zeker weten dat het echt jouw openbare sleutel is, en niet die van iemand anders die zich voordoet als jou? In plaats van een sleutel te verstrekken, kun je je openbare sleutel opnemen in een certificaat dat is geverifieerd door een vertrouwde derde partij, een X.509-certificaat.

X.509-certificaten zijn digitale documenten die het openbare//privédeel van het sleutelpaar bevatten. Ze worden meestal uitgegeven door een van de vertrouwde organisaties die [certificeringsinstanties](https://wikipedia.org/wiki/Certificate_authority) (CA's)worden genoemd, en digitaal ondertekend door de CA om aan te geven dat de sleutel geldig is en van jou afkomstig is. Je vertrouwt het certificaat en dat de openbare sleutel afkomstig is van degene die volgens het certificaat de eigenaar is, omdat je de CA vertrouwt. Dat is vergelijkbaar met het vertrouwen in een paspoort of rijbewijs omdat je het land vertrouwt dat het heeft uitgegeven. Certificaten kosten geld, dus je kunt ze ook 'zelfondertekenen': zelf een certificaat maken dat door jou is ondertekend, voor testdoeleinden.

> 💁 Gebruik nooit een zelfondertekend certificaat voor een productieversie.

Deze certificaten bevatten een aantal velden, waaronder van wie de openbare sleutel afkomstig is, de gegevens van de CA die het certificaat heeft uitgegeven, hoe lang het geldig is en de openbare sleutel zelf. Voordat je een certificaat gebruikt, is het verstandig om het te controleren door na te gaan of het door de oorspronkelijke CA is ondertekend.

✅ Je kunt een volledige lijst met de velden in het certificaat lezen in de [Microsoft-tutorial Inzicht in X.509-certificaten met openbare sleutels](https://docs.microsoft.com/azure/iot-hub/tutorial-x509-certificates?WT.mc_id=academic-17441-jabenn#certificate-fields)

Bij het gebruik van X.509-certificaten hebben zowel de verzender als de ontvanger hun eigen openbare en privésleutels, en beschikken ze allebei over X.509-certificaten met de openbare sleutel. Vervolgens wisselen ze op de een of andere manier X.509-certificaten uit. Ze gebruiken elkaars openbare sleutels om de gegevens die ze versturen te versleutelen, en hun eigen privésleutel om de gegevens die ze ontvangen te ontsleutelen.

![In plaats van een openbare sleutel te delen, kun je een certificaat delen. De gebruiker van het certificaat kan controleren of het van jou afkomstig is door dit na te gaan bij de certificeringsinstantie die het heeft ondertekend.](../../../../../translated_images/nl/send-message-certificate.9cc576ac1e46b76e.webp)

Een groot voordeel van X.509-certificaten is dat ze tussen apparaten kunnen worden gedeeld. Je kunt één certificaat maken, dit uploaden naar IoT Hub en het voor al je apparaten gebruiken. Elk apparaat hoeft dan alleen de privésleutel te kennen om de berichten die het van IoT Hub ontvangt te ontsleutelen.

Het certificaat dat je apparaat gebruikt om berichten te versleutelen die het naar IoT Hub verstuurt, wordt door Microsoft gepubliceerd. Het is hetzelfde certificaat dat veel Azure-services gebruiken en dat soms in de SDK's is ingebouwd.

> 💁 Vergeet niet: een openbare sleutel is openbaar. De openbare Azure-sleutel kan alleen worden gebruikt om gegevens te versleutelen die naar Azure worden verzonden, niet om ze te ontsleutelen. Daarom kan de sleutel overal worden gedeeld, ook in broncode. Je kunt hem bijvoorbeeld vinden in de [broncode van de Azure IoT C SDK](https://github.com/Azure/azure-iot-sdk-c/blob/master/certs/certs.c).

✅ Er is veel jargon rond X.509-certificaten. Je kunt de definities lezen van enkele termen die je kunt tegenkomen in [De begrijpelijke gids voor X.509-certificaatjargon](https://techcommunity.microsoft.com/t5/internet-of-things/the-layman-s-guide-to-x-509-certificate-jargon/ba-p/2203540?WT.mc_id=academic-17441-jabenn)

## Een X.509-certificaat genereren en gebruiken

De stappen voor het genereren van een X.509-certificaat zijn:

1. Maak een openbaar/privésleutelpaar. Een van de meest gebruikte algoritmen voor het genereren van een openbaar/privésleutelpaar heet [Rivest–Shamir–Adleman](https://wikipedia.org/wiki/RSA_(cryptosystem))(RSA).

1. Dien de openbare sleutel met de bijbehorende gegevens in om deze te laten ondertekenen door een CA of door zelfondertekening

De Azure CLI bevat opdrachten om een nieuwe apparaatidentiteit in IoT Hub te maken en automatisch het openbare/privésleutelpaar te genereren en een zelfondertekend certificaat te maken.

> 💁 Als je de stappen in detail wilt bekijken in plaats van de Azure CLI te gebruiken, vind je ze in de [tutorial Een zelfondertekend certificaat maken met OpenSSL in de Microsoft IoT Hub-documentatie](https://docs.microsoft.com/azure/iot-hub/tutorial-x509-self-sign?WT.mc_id=academic-17441-jabenn)

### Taak - een apparaatidentiteit maken met een X.509-certificaat

1. Voer de volgende opdracht uit om de nieuwe apparaatidentiteit te registreren en automatisch de sleutels en certificaten te genereren:

    ```sh
    az iot hub device-identity create --device-id soil-moisture-sensor-x509 \
                                      --am x509_thumbprint \
                                      --output-dir . \
                                      --hub-name <hub_name>
    ```

    Vervang `<hub_name>` door de naam die je voor je IoT Hub hebt gebruikt.

    This will create a device with an ID of `soil-moisture-sensor-x509` to distinguish from the device identity you created in the last lesson. This command will also create 2 files in the current directory:

    * `soil-moisture-sensor-x509-key.pem` - this file contains the private key for the device.
    * `soil-moisture-sensor-x509-cert.pem` - this is the X.509 certificate file for the device.

    Keep these files safe! The private key file should not be checked into public source code control.

### Taak - het X.509-certificaat gebruiken in de code van je apparaat

Volg de relevante handleiding om je IoT-apparaat met behulp van het X.509-certificaat met de cloud te verbinden:

* [Arduino - Wio Terminal](wio-terminal-x509.md)
* [Computer met één printplaat - Raspberry Pi/Virtueel IoT-apparaat](single-board-computer-x509.md)

---

## 🚀 Uitdaging

Er zijn meerdere manieren om Azure-services zoals Resource Groups en IoT Hubs te maken, beheren en verwijderen. Eén manier is de [Azure Portal](https://portal.azure.com?WT.mc_id=academic-17441-jabenn) - een webinterface met een grafische gebruikersinterface waarmee je je Azure-services beheert.

Ga naar [portal.azure.com](https://portal.azure.com?WT.mc_id=academic-17441-jabenn) en verken de portal. Kijk of je met de portal een IoT Hub kunt maken en deze vervolgens kunt verwijderen.

**Tip** - wanneer je services maakt via de portal, hoef je niet vooraf een Resource Group te maken. Je kunt er een maken terwijl je de service aanmaakt. Zorg ervoor dat je deze verwijdert wanneer je klaar bent.!

Je vindt veel documentatie, tutorials en handleidingen over de Azure Portal in de [documentatie over Azure Portal](https://docs.microsoft.com/azure/azure-portal/?WT.mc_id=academic-17441-jabenn).

## Quiz na de les

[Quiz na de les](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/20)

## Herhaling en zelfstudie

* Lees meer over de geschiedenis van cryptografie op de [Wikipedia-pagina over de geschiedenis van cryptografie](https://wikipedia.org/wiki/History_of_cryptography).
* Lees meer over X.509-certificaten op de [Wikipedia-pagina over X.509](https://wikipedia.org/wiki/X.509).

## Opdracht

[Bouw een nieuw IoT-apparaat](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dit document is vertaald met behulp van de AI vertaaldienst [Co-op Translator](https://github.com/Azure/co-op-translator). Hoewel we streven naar nauwkeurigheid, dient u er rekening mee te houden dat geautomatiseerde vertalingen fouten of onnauwkeurigheden kunnen bevatten. Het originele document in de oorspronkelijke taal moet worden beschouwd als de gezaghebbende bron. Voor kritieke informatie wordt professionele menselijke vertaling aanbevolen. Wij zijn niet aansprakelijk voor eventuele misverstanden of verkeerde interpretaties die voortvloeien uit het gebruik van deze vertaling.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->