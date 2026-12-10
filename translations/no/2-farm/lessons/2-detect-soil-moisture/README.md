# Registrer jordfuktighet

![En sketchnote-oversikt over denne leksjonen](../../../../../translated_images/no/lesson-6.3e493b60eee85adc.webp)

> Sketchnote av [Nitya Narasimhan](https://github.com/nitya). Klikk på bildet for en større versjon.

Denne leksjonen ble undervist som en del av [IoT for Beginners Project 2 - Digital Agriculture-serien](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) fra [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![Jordfuktighetssensorer og digitalt landbruk](https://img.youtube.com/vi/ZzpTu3x4c6M/0.jpg)](https://youtu.be/ZzpTu3x4c6M)

## Quiz før leksjonen

[Quiz før leksjonen](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/11)

## Introduksjon

I forrige leksjon så vi på å måle en omgivelsesegenskap og bruke den til å forutsi plantevekst. Temperaturen kan kontrolleres, men det er dyrt å gjøre det, siden det krever kontrollerte miljøer. Den enkleste omgivelsesegenskapen å kontrollere for planter er vann – noe som kontrolleres hver dag, fra storskala vanningssystemer til små barn som vanner hagene sine med vannkanner.

![Et barn vanner en hage](../../../../../translated_images/no/child-watering-garden.9a5d3f1bfe6d0d8d.webp)

I denne leksjonen lærer du om måling av jordfuktighet, og i neste leksjon lærer du hvordan du styrer et automatisert vanningssystem. Denne leksjonen introduserer en tredje sensor. Du har allerede brukt en lyssensor og en temperatursensor, så i denne leksjonen lærer du også mer om hvordan sensorer og aktuatorer kommuniserer med IoT-enheter, slik at du bedre kan forstå hvordan en jordfuktighetssensor kan sende data til en IoT-enhet.

I denne leksjonen skal vi gå gjennom:

* [Jordfuktighet](#soil-moisture)
* [Hvordan sensorer kommuniserer med IoT-enheter](#how-sensors-communicate-with-iot-devices)
* [Mål fuktighetsnivået i jorda](#measure-the-moisture-levels-in-soil)
* [Sensorkalibrering](#sensor-calibration)

## Jordfuktighet

Planter trenger vann for å vokse. De absorberer vann gjennom hele planten, og mesteparten absorberes av rotsystemet. Vann brukes av planten til tre ting:

* [Fotosyntese](https://wikipedia.org/wiki/Photosynthesis) – planter skaper en kjemisk reaksjon med vann, karbondioksid og lys for å produsere karbohydrater og oksygen.
* [Transpirasjon](https://wikipedia.org/wiki/Transpiration) – planter bruker vann til å spre karbondioksid fra lufta inn i planten gjennom porer i bladene. Denne prosessen frakter også næringsstoffer rundt i planten og kjøler den ned, på samme måte som mennesker svetter.
* Struktur – planter trenger også vann for å opprettholde strukturen sin – de består av 90 % vann (sammenlignet med mennesker, som bare består av 60 % vann), og dette vannet holder cellene stive. Hvis en plante ikke får nok vann, vil den visne og til slutt dø.

![Vann absorberes gjennom planterøttene og fraktes deretter rundt i planten, der det brukes til fotosyntese og plantens struktur](../../../../../translated_images/no/transpiration.b735aa34e4372e65.webp)

✅ Gjør litt research: hvor mye vann går tapt gjennom transpirasjon?

Rotsystemet henter vann fra fuktigheten i jorda der planten vokser. Hvis det er for lite vann i jorda, kan ikke planten absorbere nok til å vokse. Hvis det er for mye vann, kan ikke røttene absorbere nok oksygen til å fungere. Dette fører til at røttene dør, og at planten ikke klarer å få nok næringsstoffer til å overleve.

For at en bonde skal oppnå best mulig plantevekst, må jorda verken være for våt eller for tørr. IoT-enheter kan hjelpe med dette ved å måle jordfuktigheten, slik at bonden bare vanner når det er nødvendig.

### Måter å måle jordfuktighet på

Det finnes en rekke forskjellige sensortyper du kan bruke til å måle jordfuktighet:

* Resistiv – en resistiv sensor har 2 prober som stikkes ned i jorda. En elektrisk strøm sendes til den ene proben og mottas av den andre. Sensoren måler deretter motstanden i jorda – hvor mye strømmen blir redusert ved den andre proben. Vann leder strøm godt, så jo høyere vanninnhold jorda har, desto lavere blir motstanden.

    ![En resistiv jordfuktighetssensor](../../../../../translated_images/no/resistive-soil-moisture-sensor.728a138a3d109e06.webp)

    > 💁 Du kan bygge en resistiv jordfuktighetssensor ved å bruke to metallbiter, for eksempel spikre, med noen centimeters avstand mellom dem, og måle motstanden mellom dem med et multimeter.

* Kapasitiv – en kapasitiv fuktighetssensor måler mengden elektrisk ladning som kan lagres mellom en positiv og en negativ elektrisk plate, eller [kapasitansen](https://wikipedia.org/wiki/Capacitance). Kapasitansen i jorda endres når fuktighetsnivået endres. Dette kan konverteres til en spenning som kan måles av en IoT-enhet. Jo våtere jorda er, desto lavere blir spenningen som kommer ut.

    ![En kapasitiv jordfuktighetssensor](../../../../../translated_images/no/grove-capacitive-soil-moisture-sensor.e7f0776cce30e78b.webp)

Dette er begge analoge sensorer som sender ut en spenning for å indikere jordfuktigheten. Så hvordan kommer denne spenningen fram til koden din? Før vi går videre med disse sensorene, skal vi se på hvordan sensorer og aktuatorer kommuniserer med IoT-enheter.

## Hvordan sensorer kommuniserer med IoT-enheter

Så langt i disse leksjonene har du lært om en rekke sensorer og aktuatorer, og disse har kommunisert med IoT-utviklingssettet ditt hvis du har gjort de fysiske maskinvarelaboratoriene. Men hvordan fungerer denne kommunikasjonen? Hvordan blir en motstandsmåling fra en jordfuktighetssensor til et tall du kan bruke i kode?

For å kommunisere med de fleste sensorer og aktuatorer trenger du maskinvare og en kommunikasjonsprotokoll – altså en veldefinert måte å sende og motta data på. Ta for eksempel en kapasitiv jordfuktighetssensor:

* Hvordan kobles denne sensoren til IoT-enheten?
* Hvis den måler en spenning som er et analogt signal, trenger den en ADC for å opprette en digital representasjon av verdien. Denne verdien sendes som en vekslende spenning for å sende 0-er og 1-ere – men hvor lenge sendes hver bit?
* Hvis sensoren returnerer en digital verdi, vil den være en strøm av 0-er og 1-ere. Hvor lenge sendes hver bit?
* Hvis spenningen er høy i 0,1 sekunder, er det én enkelt 1-bit, eller 2 påfølgende 1-biter, eller 10?
* På hvilket tidspunkt begynner tallet? Er `00001101` 25, eller er de første 5 bitene slutten på den forrige verdien?

Maskinvaren sørger for den fysiske tilkoblingen som dataene sendes gjennom. De ulike kommunikasjonsprotokollene sørger for at dataene sendes eller mottas på riktig måte, slik at de kan tolkes.

### Generelle inngangs-/utgangspinner (GPIO)

GPIO er et sett med pinner du kan bruke til å koble maskinvare til IoT-enheten din. De er ofte tilgjengelige på IoT-utviklingssett som Raspberry Pi eller Wio Terminal. Du kan bruke de ulike kommunikasjonsprotokollene som dekkes i denne delen, over GPIO-pinnene. Noen GPIO-pinner gir en spenning, vanligvis 3.3V eller 5V, noen pinner er jord, og andre kan programmeres til enten å sende ut en spenning (utgang) eller motta en spenning (inngang).

> 💁 En elektrisk krets må koble en spenning til jord gjennom kretsen du bruker. Du kan tenke på spenning som den positive (+ve) polen på et batteri og jord som den negative (-ve) polen.

Du kan bruke GPIO-pinner direkte med enkelte digitale sensorer og aktuatorer når du bare er interessert i verdier for på eller av – på kalles høy, av kalles lav. Noen eksempler er:

* Knapp. Du kan koble en knapp mellom en 5V-pinne og en pinne som er satt til inngang. Når du trykker på knappen, slutter den en krets mellom 5V-pinnen og inngangspinnen via knappen. I kode kan du lese spenningen ved inngangspinnen. Hvis den er høy (5V), er knappen trykket inn. Hvis den er lav (0v), er knappen ikke trykket inn. Husk at den faktiske spenningen ikke leses av. I stedet får du et digitalt signal på 1 eller 0, avhengig av om spenningen er over en terskel eller ikke.

    ![En knapp får 5 volt. Når den ikke trykkes inn, returnerer den 0 volt, eller 0. Når den trykkes inn, returnerer den 5 volt, eller 1](../../../../../translated_images/no/button-with-digital.3749edea8eb885af.webp)

* LED. Du kan koble en LED mellom en utgangspin og en jordpinne (ved hjelp av en motstand, ellers brenner du ut LED-en). I kode kan du sette utgangspinnen til høy, så sender den 3.3V og oppretter en krets fra 3.3V-pinnen, gjennom LED-en og til jordpinnen. Dette får LED-en til å lyse.

    ![En LED mottar et signal på 0 (3.3V), som får LED-en til å lyse. Hvis den mottar 0 (0v), lyser ikke LED-en.](../../../../../translated_images/no/led-digital-control.13b9be14077ea49f.webp)

For mer avanserte sensorer kan du bruke GPIO-pinner til å sende og motta digitale data direkte med digitale sensorer og aktuatorer, eller via kontrollerkort med ADC-er og DAC-er for å kommunisere med analoge sensorer og aktuatorer.

> 💁 Hvis du bruker en Raspberry Pi til disse laboratoriene, har Grove Base Hat maskinvare som konverterer analoge sensorsignaler til digitale signaler som sendes over GPIO.

✅ Hvis du har en IoT-enhet med GPIO-pinner, finn disse pinnene og finn et diagram som viser hvilke pinner som er spenning, jord eller programmerbare.

### Analoge pinner

Noen enheter, for eksempel Arduino-enheter, har analoge pinner. Disse er som GPIO-pinner, men i stedet for bare å støtte et digitalt signal har de en ADC som konverterer spenningsområder til tallverdier. Vanligvis har ADC-en en oppløsning på 10 biter, noe som betyr at den konverterer spenninger til verdier fra 0 til 1,023.

På et kort med 3.3V vil for eksempel verdien som returneres, være 1,023 hvis sensoren returnerer 3.3V. Hvis den returnerte spenningen var 1.65v, ville verdien som returneres, være 511.

![En jordfuktighetssensor mottar 3.3V og returnerer 1.65v, eller en avlesning på 511](../../../../../translated_images/no/analog-sensor-voltage.3b6f315392247399.webp)

> 💁 I nattlyset – leksjon 3 – returnerte lyssensoren en verdi fra 0 til 1,023. Hvis du bruker en Wio Terminal, var sensoren koblet til en analog pinne. Hvis du bruker en Raspberry Pi, var sensoren koblet til en analog pinne på Base Hat, som har en integrert ADC for å kommunisere over GPIO-pinnene. Den virtuelle enheten var konfigurert til å sende en verdi fra 0 til 1,023 for å simulere en analog pinne.

Jordfuktighetssensorer baserer seg på spenninger, så de bruker analoge pinner og gir verdier fra 0 til 1,023.

### Inter Integrated Circuit  (I<sup>2</sup>C)

I<sup>2</sup>C, uttalt *I-kvadrert-C*, er en protokoll med flere kontrollere og flere periferenheter, der alle tilkoblede enheter kan fungere som kontroller eller periferenhet og kommunisere over I<sup>2</sup>C-bussen (navnet på et kommunikasjonssystem som overfører data). Data sendes som adresserte pakker, der hver pakke inneholder adressen til den tilkoblede enheten den er beregnet for.

> 💁 Denne modellen ble tidligere omtalt som master/slave, men denne terminologien fases ut på grunn av tilknytningen til slaveri. [Open Source Hardware Association har tatt i bruk controller/peripheral](https://www.oshwa.org/a-resolution-to-redefine-spi-signal-names/), men du kan fortsatt se henvisninger til den gamle terminologien.

Enhetene har en adresse som brukes når de kobles til I<sup>2</sup>C-bussen, og som vanligvis er hardkodet i enheten. For eksempel har hver type Grove-sensor fra Seeed samme adresse. Alle lyssensorene har altså samme adresse, og alle knappene har samme adresse, som er forskjellig fra adressen til lyssensorene. Noen enheter har muligheter for å endre adressen ved å endre jumperinnstillinger eller lodde pinner sammen.

I<sup>2</sup>C har en buss som består av 2 hovedledninger og 2 strømledninger:

| Ledning | Navn | Beskrivelse |
| ---- | --------- | ----------- |
| SDA | Seriedata | Denne ledningen brukes til å sende data mellom enheter. |
| SCL | Serielle klokkesignaler | Denne ledningen sender et klokkesignal med en hastighet som bestemmes av kontrolleren. |
| VCC | Felles spenningskollektor | Strømforsyningen til enhetene. Denne er koblet til SDA- og SCL-ledningene for å gi dem strøm via en opptrekksmotstand som slår av signalet når ingen enhet er kontrolleren. |
| GND | Jord | Dette gir en felles jord for den elektriske kretsen. |

![I2C-buss med 3 enheter koblet til SDA- og SCL-ledningene, med en felles jordledning](../../../../../translated_images/no/i2c.83da845dde02256b.webp)

For å sende data sender en enhet en startbetingelse for å vise at den er klar til å sende data. Den blir deretter kontrolleren. Kontrolleren sender så adressen til enheten den vil kommunisere med, og angir om den vil lese eller skrive data. Når dataene er overført, sender kontrolleren en stoppbetingelse for å angi at den er ferdig. Etter dette kan en annen enhet bli kontroller og sende eller motta data.

I<sup>2</sup>C har hastighetsbegrensninger og 3 forskjellige moduser som kjører med faste hastigheter. Den raskeste er High Speed-modus med en maksimal hastighet på 3.4Mbps (megabit per sekund), selv om svært få enheter støtter denne hastigheten. Raspberry Pi er for eksempel begrenset til Fast Mode på 400Kbps (kilobit per sekund). Standard Mode kjører på 100Kbps.

> 💁 Hvis du bruker en Raspberry Pi med et Grove Base-hat som IoT-maskinvaren din, kan du se en rekke I<sup>2</sup>C-kontakter på kortet som du kan bruke til å kommunisere med I<sup>2</sup>C-sensorer. Analoge Grove-sensorer bruker også I<sup>2</sup>C med en ADC for å sende analoge verdier som digitale data, så lyssensoren du brukte simulerte en analog pinne, med verdien sendt over I<sup>2</sup>C, siden Raspberry Pi bare støtter digitale pinner.

### Universal asynchronous receiver-transmitter (UART)

UART innebærer fysisk kretsløp som gjør at to enheter kan kommunisere. Hver enhet har 2 kommunikasjonspinner – send (Tx) og motta (Rx), der Tx-pinnen på den første enheten er koblet til Rx-pinnen på den andre, og Tx-pinnen på den andre enheten er koblet til Rx-pinnen på den første. Dette gjør at data kan sendes i begge retninger.

* Enhet 1 sender data fra Tx-pinnen sin, som mottas av enhet 2 på Rx-pinnen sin
* Enhet 1 mottar data på Rx-pinnen sin som sendes av enhet 2 fra Tx-pinnen sin

![UART med Tx-pinnen på én brikke koblet til Rx-pinnen på en annen, og omvendt](../../../../../translated_images/no/uart.d0dbd3fb9e3728c6.webp)

> 🎓 Data sendes én bit om gangen, og dette kalles *seriell* kommunikasjon. De fleste operativsystemer og mikrokontrollere har *serieporter*, det vil si tilkoblinger som kan sende og motta serielle data som er tilgjengelige for koden din.

UART-enheter har en [baudrate](https://wikipedia.org/wiki/Symbol_rate) (også kjent som symbolrate), som er hastigheten data sendes og mottas med, målt i bit per sekund. En vanlig baudrate er 9 600, som betyr at 9 600 databiter (0-er og 1-ere) sendes hvert sekund.

UART bruker start- og stoppbiter – det vil si at den sender en startbit for å angi at den skal sende en byte (8 bit) med data, og deretter en stoppbit etter at den har sendt de 8 bitene.

UART-hastigheten avhenger av maskinvaren, men selv de raskeste implementasjonene overskrider ikke 6,5 Mbps (megabit per sekund, eller millioner av biter, 0 eller 1, sendt per sekund).

Du kan bruke UART over GPIO-pinner – du kan angi én pinne som Tx og en annen som Rx, og deretter koble disse til en annen enhet.

> 💁 Hvis du bruker en Raspberry Pi med et Grove Base-hat som IoT-maskinvaren din, kan du se en UART-kontakt på kortet som du kan bruke til å kommunisere med sensorer som bruker UART-protokollen.

### Serial Peripheral Interface (SPI)

SPI er utformet for kommunikasjon over korte avstander, for eksempel når en mikrokontroller skal kommunisere med en lagringsenhet som flashminne. Den er basert på en kontroller-/periferimodell, der én kontroller (vanligvis prosessoren i IoT-enheten) samhandler med flere periferienheter. Kontrolleren styrer alt ved å velge en periferienhet og sende eller be om data.

> 💁 I<sup>2</sup>C har nylig gått over til betegnelsene kontroller og periferienhet, så du kan fortsatt se de eldre betegnelsene brukt.

SPI-kontrollere bruker 3 ledninger, pluss 1 ekstra ledning per periferienhet. Periferienheter bruker 4 ledninger. Disse ledningene er:

| Ledning | Navn | Beskrivelse |
| ---- | --------- | ----------- |
| COPI | Kontrollerutgang, periferienhetsinngang | Denne ledningen brukes til å sende data fra kontrolleren til periferienheten. |
| CIPO | Kontrollerinngang, periferienhetsutgang | Denne ledningen brukes til å sende data fra periferienheten til kontrolleren. |
| SCLK | Serielle klokke | Denne ledningen sender et klokkesignal med en hastighet som kontrolleren bestemmer. |
| CS   | Brikkevalg | Kontrolleren har flere ledninger, én per periferienhet, og hver ledning kobles til CS-ledningen på den tilhørende periferienheten. |

![SPI med én kontroller og to periferienheter](../../../../../translated_images/no/spi.297431d6f98b386b.webp)

CS-ledningen brukes til å aktivere én periferienhet om gangen, som kommuniserer over COPI- og CIPO-ledningene. Når kontrolleren må bytte periferienhet, deaktiverer den CS-ledningen som er koblet til den aktive periferienheten, og aktiverer deretter ledningen som er koblet til periferienheten den vil kommunisere med neste gang.

SPI er *full-dupleks*, som betyr at kontrolleren kan sende og motta data samtidig fra den samme periferienheten ved hjelp av COPI- og CIPO-ledningene. SPI bruker et klokkesignal på SCLK-ledningen for å holde enhetene synkroniserte, så i motsetning til når man sender direkte over UART, trenger den ikke start- og stoppbiter.

Det er ingen definerte hastighetsgrenser for SPI, og implementasjoner kan ofte overføre flere megabyte data per sekund.

IoT-utviklersett støtter ofte SPI over noen av GPIO-pinnene. På en Raspberry Pi kan du for eksempel bruke GPIO-pinnene 19, 21, 23, 24 og 26 for SPI.

### Trådløst

Noen sensorer kan kommunisere over vanlige trådløse protokoller, som Bluetooth (hovedsakelig Bluetooth Low Energy, eller BLE), LoRaWAN (en nettverksprotokoll med lavt strømforbruk og **lo**ng **ra**nge) eller WiFi. Disse gjør det mulig å bruke eksterne sensorer som ikke er fysisk koblet til en IoT-enhet.

Et eksempel er kommersielle sensorer for jordfuktighet. De måler jordfuktigheten på et jorde og sender deretter dataene over LoRaWan til en hub-enhet, som behandler dataene eller sender dem over Internett. Dermed kan sensoren være et stykke unna IoT-enheten som håndterer dataene, noe som reduserer strømforbruket og behovet for store WiFi-nettverk eller lange kabler.

BLE er populært for avanserte sensorer som treningsmålere som bæres på håndleddet. Disse kombinerer flere sensorer og sender sensordataene til en IoT-enhet i form av telefonen din via BLE.

✅ Har du noen Bluetooth-sensorer på deg, hjemme eller på skolen? Dette kan være temperatursensorer, tilstedeværelsessensorer, enhetssporere eller treningsenheter.

En populær måte for kommersielle enheter å koble seg til på er Zigbee. Zigbee bruker WiFi til å danne mesh-nettverk mellom enheter, der hver enhet kobler seg til så mange enheter i nærheten som mulig, slik at det dannes et stort antall forbindelser som i et edderkoppnett. Når en enhet vil sende en melding til Internett, kan den sende den til de nærmeste enhetene. Disse videresender den til andre enheter i nærheten, og slik fortsetter det til meldingen når en koordinator og kan sendes til Internett.

> 🐝 Navnet Zigbee viser til honningbienes vagledans etter at de har kommet tilbake til bikuben.

## Mål fuktighetsnivået i jorda

Du kan måle fuktighetsnivået i jorda ved hjelp av en jordfuktighetssensor, en IoT-enhet og en potteplante eller en nærliggende jordflekk.

### Oppgave – mål jordfuktighet

Følg den aktuelle veiledningen for å måle jordfuktighet med IoT-enheten din:

* [Arduino – Wio Terminal](wio-terminal-soil-moisture.md)
* [Enkeltkortsdatamaskin – Raspberry Pi](pi-soil-moisture.md)
* [Enkeltkortsdatamaskin – virtuell enhet](virtual-device-soil-moisture.md)

## Sensor kalibrering

Sensorer baserer seg på måling av elektriske egenskaper som motstand eller kapasitans.

> 🎓 Motstand, målt i ohm (Ω), angir hvor stor motstand det er mot elektrisk strøm som går gjennom noe. Når en spenning tilføres et materiale, avhenger mengden strøm som går gjennom det av materialets motstand. Du kan lese mer på [Wikipedia-siden om elektrisk motstand](https://wikipedia.org/wiki/Electrical_resistance_and_conductance).

> 🎓 Kapasitans, målt i farad (F), er en komponent eller krets sin evne til å samle opp og lagre elektrisk energi. Du kan lese mer om kapasitans på [Wikipedia-siden om kapasitans](https://wikipedia.org/wiki/Capacitance).

Disse målingene er ikke alltid nyttige – tenk deg en temperatursensor som ga deg en måling på 22.5KΩ! I stedet må den målte verdien konverteres til en nyttig enhet ved å kalibreres – det vil si at de målte verdiene tilpasses den målte størrelsen, slik at nye målinger kan konverteres til riktig enhet.

Noen sensorer leveres ferdig kalibrert. For eksempel var temperatursensoren du brukte i forrige leksjon allerede kalibrert, slik at den kan returnere en temperaturmåling i °C. På fabrikken ville den første sensoren som ble laget, blitt utsatt for en rekke kjente temperaturer, og motstanden ville blitt målt. Dette ville deretter blitt brukt til å lage en beregning som kan konvertere den målte verdien i Ω (motstandsenheten) til °C.

> 💁 Formelen for å beregne motstand ut fra temperatur kalles [Steinhart–Hart-ligningen](https://wikipedia.org/wiki/Steinhart–Hart_equation).

### Kalibrering av jordfuktighetssensor

Jordfuktighet måles ved hjelp av gravimetrisk eller volumetrisk vanninnhold.

* Gravimetrisk er vekten av vann i en målt vektenhet jord, uttrykt som antall kilo vann per kilo tørr jord
* Volumetrisk er volumet av vann i en målt volumenhet jord, uttrykt som antall kubikkmeter vann per kubikkmeter tørr jord

> 🇺🇸 For amerikanere: På grunn av enhetenes konsistens kan dette måles i pund i stedet for kilo, eller kubikkfot i stedet for kubikkmeter.

Jordfuktighetssensorer måler elektrisk motstand eller kapasitans – dette varierer ikke bare med jordfuktigheten, men også med jordtypen, siden bestanddelene i jorda kan endre dens elektriske egenskaper. Ideelt sett bør sensorer kalibreres – det vil si at sensoravlesninger sammenlignes med målinger som er tatt med en mer vitenskapelig metode. For eksempel kan et laboratorium beregne den gravimetriske jordfuktigheten ved hjelp av prøver fra et bestemt jorde som tas noen ganger i året. Disse tallene kan deretter brukes til å kalibrere sensoren ved å tilpasse sensoravlesningen til den gravimetriske jordfuktigheten.

![En graf over spenning mot jordfuktighetsinnhold](../../../../../translated_images/no/soil-moisture-to-voltage.df86d80cda158700.webp)

Grafen ovenfor viser hvordan en sensor kalibreres. Spenningen registreres for en jordprøve som deretter måles i et laboratorium ved å sammenligne våtvekten med tørrvekten (ved å veie prøven våt, tørke den i en ovn og veie den tørr). Når noen målinger er tatt, kan de plottes i en graf, og en linje tilpasses punktene. Denne linjen kan deretter brukes til å konvertere avlesninger fra jordfuktighetssensorer som er tatt av en IoT-enhet, til faktiske målinger av jordfuktighet.

💁 For resistive jordfuktighetssensorer øker spenningen når jordfuktigheten øker. For kapasitive jordfuktighetssensorer synker spenningen når jordfuktigheten øker, så grafene for disse ville helle nedover, ikke oppover.

![En jordfuktighetsverdi interpolert fra grafen](../../../../../translated_images/no/soil-moisture-to-voltage-with-reading.681cb3e1f8b68caf.webp)

Grafen ovenfor viser en spenningsavlesning fra en jordfuktighetssensor. Ved å følge den bort til linjen i grafen kan den faktiske jordfuktigheten beregnes.

Denne framgangsmåten betyr at bonden bare trenger å få noen laboratoriemålinger for et jorde. Deretter kan IoT-enheter brukes til å måle jordfuktigheten – noe som reduserer tiden det tar å foreta målinger betraktelig.

---

## 🚀 Utfordring

Resistive og kapasitive jordfuktighetssensorer har flere forskjeller. Hva er disse forskjellene, og hvilken type (om noen) er best for en bonde å bruke? Endrer svaret seg mellom utviklingsland og utviklede land?

## Quiz etter forelesningen

[Quiz etter forelesningen](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/12)

## Gjennomgang og selvstudium

Les om maskinvaren og protokollene som brukes av sensorer og aktuatorer:

* [GPIO Wikipedia-side](https://wikipedia.org/wiki/General-purpose_input/output)
* [UART Wikipedia-side](https://wikipedia.org/wiki/Universal_asynchronous_receiver-transmitter)
* [SPI Wikipedia-side](https://wikipedia.org/wiki/Serial_Peripheral_Interface)
* [I<sup>2</sup>C Wikipedia-side](https://wikipedia.org/wiki/I²C)
* [Zigbee Wikipedia-side](https://wikipedia.org/wiki/Zigbee)

## Oppgave

[Kalibrer sensoren din](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokumentet er oversatt ved hjelp av AI-oversettelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selv om vi streber etter nøyaktighet, vær oppmerksom på at automatiske oversettelser kan inneholde feil eller unøyaktigheter. Det opprinnelige dokumentet på originalspråket skal betraktes som den autoritative kilden. For kritisk informasjon anbefales profesjonell menneskelig oversettelse. Vi er ikke ansvarlige for eventuelle misforståelser eller feiltolkninger som oppstår ved bruk av denne oversettelsen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->