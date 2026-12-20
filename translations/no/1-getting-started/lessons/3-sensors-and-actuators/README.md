# Samhandle med den fysiske verden ved hjelp av sensorer og aktuatorer

![En sketchnote-oversikt over denne leksjonen](../../../../../translated_images/no/lesson-3.cc3b7b4cd646de59.webp)

> Sketchnote av [Nitya Narasimhan](https://github.com/nitya). Klikk på bildet for å se en større versjon.

Denne leksjonen ble undervist som en del av [Hello IoT-serien](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) fra [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn). Leksjonen ble undervist som to videoer – en leksjon på én time og en kontortime på én time, der vi gikk dypere inn i deler av leksjonen og svarte på spørsmål.

[![Leksjon 3: Samhandle med den fysiske verden ved hjelp av sensorer og aktuatorer](https://img.youtube.com/vi/Lqalu1v6aF4/0.jpg)](https://youtu.be/Lqalu1v6aF4)

[![Leksjon 3: Samhandle med den fysiske verden ved hjelp av sensorer og aktuatorer – kontortimer](https://img.youtube.com/vi/qR3ekcMlLWA/0.jpg)](https://youtu.be/qR3ekcMlLWA)

> 🎥 Klikk på bildene ovenfor for å se videoene

## Quiz før leksjonen

[Quiz før leksjonen](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/5)

## Introduksjon

Denne leksjonen introduserer to viktige konsepter for IoT-enheten din – sensorer og aktuatorer. Du får også praktisk erfaring med begge deler: Du legger til en lyssensor i IoT-prosjektet ditt og deretter en LED som styres av lysnivået, slik at du bygger en nattlampe.

I denne leksjonen går vi gjennom:

* [Hva er sensorer?](#what-are-sensors)
* [Bruk en sensor](#use-a-sensor)
* [Sensortyper](#sensor-types)
* [Hva er aktuatorer?](#what-are-actuators)
* [Bruk en aktuator](#use-an-actuator)
* [Aktuatortyper](#actuator-types)

## Hva er sensorer?

Sensorer er maskinvareenheter som registrerer den fysiske verden – det vil si at de måler én eller flere egenskaper i omgivelsene og sender informasjonen til en IoT-enhet. Sensorer dekker et enormt spenn av enheter, siden det finnes så mange ting som kan måles, fra naturlige egenskaper som lufttemperatur til fysiske interaksjoner som bevegelse.

Noen vanlige sensorer er:

* Temperatursensorer – disse måler lufttemperaturen eller temperaturen på det de er nedsenket i. For hobbybrukere og utviklere kombineres de ofte med lufttrykk- og fuktighetssensorer i én enkelt sensor.
* Knapper – disse registrerer når de blir trykket på.
* Lyssensorer – disse registrerer lysnivåer og kan være laget for bestemte farger, UV-lys, IR-lys eller generelt synlig lys.
* Kameraer – disse registrerer en visuell framstilling av verden ved å ta et bilde eller strømme video.
* Akselerometre – disse registrerer bevegelse i flere retninger.
* Mikrofoner – disse registrerer lyd, enten generelle lydnivåer eller lydens retning.

✅ Gjør litt research. Hvilke sensorer har telefonen din?

Alle sensorer har én ting til felles – de omdanner det de registrerer, til et elektrisk signal som kan tolkes av en IoT-enhet. Hvordan dette elektriske signalet tolkes, avhenger av sensoren og kommunikasjonsprotokollen som brukes til å kommunisere med IoT-enheten.

## Bruk en sensor

Følg den aktuelle veiledningen nedenfor for å legge til en sensor i IoT-enheten din:

* [Arduino – Wio Terminal](wio-terminal-sensor.md)
* [Enkortsdatamaskin – Raspberry Pi](pi-sensor.md)
* [Enkortsdatamaskin – virtuell enhet](virtual-device-sensor.md)

## Sensortyper

Sensorer er enten analoge eller digitale.

### Analoge sensorer

Noen av de enkleste sensorene er analoge sensorer. IoT-enheten sender en spenning til disse sensorene, og sensorkomponentene justerer spenningen. Spenningen som kommer tilbake fra sensoren, måles for å finne sensorverdien.

> 🎓 Spenning er et mål på hvor stor kraft som brukes til å flytte elektrisitet fra ett sted til et annet, for eksempel fra den positive polen på et batteri til den negative. Et vanlig AA-batteri er for eksempel på 1,5 V (V er symbolet for volt) og kan drive elektrisitet med en spenning på 1,5 V fra den positive polen til den negative polen. Ulike elektriske komponenter trenger ulike spenninger for å fungere. En LED kan for eksempel lyse med mellom 2 og 3 V, mens en glødepære på 100 W trenger 240 V. Du kan lese mer om spenning på [Wikipedia-siden om spenning](https://wikipedia.org/wiki/Voltage).

Et eksempel på dette er et potensiometer. Dette er en dreieknapp som du kan rotere mellom to posisjoner, og sensoren måler rotasjonen.

![Et potensiometer stilt inn på et midtpunkt får 5 volt inn og gir 3,8 volt ut](../../../../../translated_images/no/potentiometer.35a348b9ce22f6ec.webp)

IoT-enheten sender et elektrisk signal med en bestemt spenning, for eksempel 5 volt, til potensiometeret (5 V). Når potensiometeret justeres, endres spenningen som kommer ut på den andre siden. Tenk deg at potensiometeret er merket med en skala fra 0 til [11](https://wikipedia.org/wiki/Up_to_eleven), som en volumknapp på en forsterker. Når potensiometeret er skrudd helt av (0) kommer det da 0 V (0 volt) ut. Når det er skrudd helt på (11), 5 V (5 volt) kommer ut.

> 🎓 Dette er en forenkling. Du kan lese mer om potensiometre og variable motstander på [Wikipedia-siden om potensiometre](https://wikipedia.org/wiki/Potentiometer).

Spenningen som kommer ut av sensoren, leses deretter av IoT-enheten, som kan reagere på den. Avhengig av sensoren kan spenningen være en vilkårlig verdi eller samsvare med en standardenhet. For eksempel vil en analog temperatursensor basert på en [termistor](https://wikipedia.org/wiki/Thermistor) endre motstand avhengig av temperaturen. Utgangsspenningen kan deretter omregnes til temperatur i kelvin, og videre til °C eller °F, ved hjelp av beregninger i kode.

✅ Hva tror du skjer hvis sensoren returnerer en høyere spenning enn den som ble sendt (for eksempel fra en ekstern strømforsyning)? ⛔️ IKKE test dette.

#### Analog-til-digital-konvertering

IoT-enheter er digitale – de kan ikke arbeide med analoge verdier, bare med 0-er og 1-ere. Det betyr at analoge sensorverdier må konverteres til et digitalt signal før de kan behandles. Mange IoT-enheter har analog-til-digital-omformere (ADC-er) for å konvertere analoge inngangssignaler til digitale representasjoner av verdiene. Sensorer kan også bruke ADC-er via et tilkoblingskort. I Seeed Grove-økosystemet med en Raspberry Pi kobles for eksempel analoge sensorer til bestemte porter på et «hat» som sitter på Pi-en og er koblet til GPIO-pinnene. Dette kortet har en ADC som konverterer spenningen til et digitalt signal som kan sendes ut via GPIO-pinnene på Pi-en.

Tenk deg at du har en analog lyssensor koblet til en IoT-enhet som bruker 3,3 V, og at sensoren gir en verdi på 1 V. Denne spenningen på 1 V betyr ingenting i den digitale verdenen, så den må konverteres. Spenningen konverteres til en analog verdi ved hjelp av en skala som avhenger av enheten og sensoren. Seeed Grove-lyssensoren er et eksempel på en sensor som gir verdier fra 0 til 1 023. For denne sensoren, som drives med 3,3 V, tilsvarer en utgang på 1 V en verdi på 300. En IoT-enhet kan ikke håndtere 300 som en analog verdi, så verdien konverteres til `0000000100101100`, den binære representasjonen av 300, av Grove-kortet. Deretter behandles dette av IoT-enheten.

✅ Hvis du ikke kan binærtall, kan du gjøre litt research for å finne ut hvordan tall representeres med 0-er og 1-ere. Denne introduksjonen til binærtall fra [BBC Bitesize](https://www.bbc.co.uk/bitesize/guides/zwsbwmn/revision/1) er et godt sted å begynne.

Fra et kodeperspektiv håndteres alt dette vanligvis av biblioteker som følger med sensorene, så du trenger ikke å bekymre deg for konverteringen selv. For Grove-lyssensoren bruker du Python-biblioteket og kaller `light` egenskapen, eller bruker Arduino-biblioteket og kaller `analogRead` for å få verdien 300.

### Digitale sensorer

Digitale sensorer registrerer, i likhet med analoge sensorer, verden rundt seg ved hjelp av endringer i elektrisk spenning. Forskjellen er at de sender ut et digitalt signal, enten ved bare å måle to tilstander eller ved å bruke en innebygd ADC. Digitale sensorer blir stadig vanligere, slik at man slipper å bruke en ADC enten på et tilkoblingskort eller i selve IoT-enheten.

Den enkleste digitale sensoren er en knapp eller bryter. Dette er en sensor med to tilstander: på eller av.

![En knapp får 5 volt. Når den ikke trykkes på, gir den 0 volt tilbake. Når den trykkes på, gir den 5 volt tilbake.](../../../../../translated_images/no/button.eadb560b77ac45e5.webp)

Pinner på IoT-enheter, for eksempel GPIO-pinner, kan måle dette signalet direkte som 0 eller 1. Hvis den sendte spenningen er den samme som spenningen som kommer tilbake, er den avleste verdien 1. Ellers er den avleste verdien 0. Signalet trenger ikke å konverteres, siden det bare kan være 1 eller 0.

> 💁 Spenninger er aldri helt nøyaktige, særlig fordi komponentene i en sensor har en viss motstand. Derfor finnes det som regel en toleranse. GPIO-pinnene på en Raspberry Pi bruker for eksempel 3,3 V og leser et retursignal over 1,8 V som 1 og under 1,8 V som 0.

* 3,3 V går inn i knappen. Knappen er av, så 0 V kommer ut, og verdien blir 0
* 3,3 V går inn i knappen. Knappen er på, så 3,3 V kommer ut, og verdien blir 1

Mer avanserte digitale sensorer leser analoge verdier og konverterer dem deretter til digitale signaler ved hjelp av innebygde ADC-er. En digital temperatursensor bruker for eksempel fortsatt et termoelement på samme måte som en analog sensor, og måler fortsatt spenningsendringen som skyldes motstanden i termoelementet ved den aktuelle temperaturen. I stedet for å returnere en analog verdi og være avhengig av at enheten eller tilkoblingskortet konverterer den til et digitalt signal, konverterer en ADC som er innebygd i sensoren verdien og sender den som en serie med 0-er og 1-ere til IoT-enheten. Disse 0-ene og 1-erne sendes på samme måte som det digitale signalet fra en knapp, der 1 tilsvarer full spenning og 0 tilsvarer 0 V.

![En digital temperatursensor konverterer en analog måling til binære data, der 0 tilsvarer 0 volt og 1 tilsvarer 5 volt, før dataene sendes til en IoT-enhet](../../../../../translated_images/no/temperature-as-digital.85004491b977bae1.webp)

Når sensorer sender digitale data, kan de bli mer avanserte og sende mer detaljerte data, til og med krypterte data for sikkerhetssensorer. Et kamera er ett eksempel. Dette er en sensor som tar et bilde og sender det som digitale data som inneholder bildet, vanligvis i et komprimert format som JPEG, slik at IoT-enheten kan lese det. Kameraet kan til og med strømme video ved å ta bilder og sende enten hele bildet rute for rute eller en komprimert videostrøm.

## Hva er aktuatorer?

Aktuatorer er det motsatte av sensorer – de omdanner et elektrisk signal fra IoT-enheten din til en interaksjon med den fysiske verden, for eksempel ved å sende ut lys eller lyd eller bevege en motor.

Noen vanlige aktuatorer er:

* LED – disse sender ut lys når de slås på
* Høyttaler – disse sender ut lyd basert på signalet de mottar, fra en enkel summer til en høyttaler som kan spille musikk
* Stegmotor – disse omdanner et signal til en bestemt rotasjon, for eksempel ved å dreie en knapp 90°
* Relé – dette er brytere som kan slås av eller på med et elektrisk signal. De gjør det mulig for en lav spenning fra en IoT-enhet å slå på høyere spenninger.
* Skjermer – dette er mer komplekse aktuatorer som viser informasjon på skjermer med flere segmenter. Skjermer varierer fra enkle LED-skjermer til høyoppløselige videoskjermer.

✅ Gjør litt research. Hvilke aktuatorer har telefonen din?

## Bruk en aktuator

Følg den aktuelle veiledningen nedenfor for å legge til en aktuator i IoT-enheten din, styrt av sensoren, og bygge en IoT-nattlampe. Den måler lysnivået med lyssensoren og bruker en LED som aktuator til å sende ut lys når det registrerte lysnivået er for lavt.

![Et flytskjema for oppgaven som viser at lysnivået leses og kontrolleres, og at LED-en slås på](../../../../../translated_images/no/assignment-1-flow.7552a51acb1a5ec8.webp)

* [Arduino – Wio Terminal](wio-terminal-actuator.md)
* [Enkortsdatamaskin – Raspberry Pi](pi-actuator.md)
* [Enkortsdatamaskin – virtuell enhet](virtual-device-actuator.md)

## Aktuatortyper

I likhet med sensorer er aktuatorer enten analoge eller digitale.

### Analoge aktuatorer

Analoge aktuatorer mottar et analogt signal og omdanner det til en form for interaksjon, der interaksjonen endres etter spenningen som tilføres.

Et eksempel er en dimbar lampe, slik du kanskje har hjemme. Hvor mye spenning som tilføres lampen, avgjør hvor sterkt den lyser.

![En lampe som lyser svakt ved lav spenning og sterkere ved høyere spenning](../../../../../translated_images/no/dimmable-light.9ceffeb195dec1a8.webp)

I likhet med sensorer arbeider selve IoT-enheten med digitale signaler, ikke analoge. Det betyr at IoT-enheten trenger en digital-til-analog-omformer for å sende et analogt signal (DAC), enten direkte på IoT-enheten eller på et tilkoblingskort. Denne omformer 0-ene og 1-erne fra IoT-enheten til en analog spenning som aktuatoren kan bruke.

✅ Hva tror du skjer hvis IoT-enheten sender en høyere spenning enn aktuatoren tåler?
⛔️ IKKE test dette.

#### Pulsbreddemodulering

Et annet alternativ for å konvertere digitale signaler fra en IoT-enhet til et analogt signal er pulsbreddemodulering. Dette innebærer å sende mange korte digitale pulser som virker som om de var et analogt signal.

Du kan for eksempel bruke PWM til å styre hastigheten til en motor.

Tenk deg at du styrer en motor med en 5 V-strømforsyning. Du sender en kort puls til motoren og setter spenningen til høy (5 V) i to hundredeler av et sekund (0,02 s). I løpet av den tiden kan motoren rotere en tidel av en omdreining, eller 36°. Signalet pauser deretter i to hundredeler av et sekund (0,02 s), og sender et lavt signal (0 V). Hver på- og av-syklus varer 0,04 s. Syklusen gjentas deretter.

![Rotasjon av en motor med pulsbreddemodulering ved 150 o/min](../../../../../translated_images/no/pwm-motor-150rpm.83347ac04ca38482.webp)

Det betyr at du i løpet av ett sekund har 25 pulser på 5 V som varer 0,02 s og roterer motoren, hver etterfulgt av en pause på 0,02 s med 0 V, der motoren ikke roterer. Hver puls roterer motoren en tidel av en omdreining, noe som betyr at motoren fullfører 2,5 omdreininger per sekund. Du har brukt et digitalt signal til å rotere motoren med 2,5 omdreininger per sekund, eller 150 [omdreininger per minutt](https://wikipedia.org/wiki/Revolutions_per_minute) (et ikke-standardisert mål på rotasjonshastighet).

```output
25 pulses per second x 0.1 rotations per pulse = 2.5 rotations per second
2.5 rotations per second x 60 seconds in a minute = 150rpm
```

> 🎓 Når et PWM-signal er på halvparten av tiden og av resten av tiden, kalles det en [arbeidssyklus på 50 %](https://wikipedia.org/wiki/Duty_cycle). Arbeidssykluser måles som prosentandelen av tiden signalet er på, sammenlignet med tiden det er av.

![Rotasjon av en motor med pulsbreddemodulering ved 75 o/min](../../../../../translated_images/no/pwm-motor-75rpm.a5e4c939934b6e14.webp)

Du kan endre motorhastigheten ved å endre pulsenes lengde. Du kan for eksempel beholde samme syklustid på 0,04 s med den samme motoren, men halvere på-pulsen til 0,01 s og øke av-pulsen til 0,03 s. Du har det samme antallet pulser per sekund (25), men hver på-puls er halvparten så lang. En puls som er halvparten så lang, dreier motoren en tjuendedels omdreining, og med 25 pulser per sekund fullfører den 1,25 omdreininger per sekund, eller 75 o/min. Ved å endre pulshastigheten til et digitalt signal har du halvert hastigheten til en analog motor.

```output
25 pulses per second x 0.05 rotations per pulse = 1.25 rotations per second
1.25 rotations per second x 60 seconds in a minute = 75rpm
```

✅ Hvordan ville du sørget for at motoren roterer jevnt, særlig ved lave hastigheter? Ville du brukt et lite antall lange pulser med lange pauser eller mange svært korte pulser med svært korte pauser?

> 💁 Noen sensorer bruker også PWM til å konvertere analoge signaler til digitale signaler.

> 🎓 Du kan lese mer om pulsbreddemodulering på [Wikipedia-siden om pulsbreddemodulering](https://wikipedia.org/wiki/Pulse-width_modulation).

### Digitale aktuatorer

Digitale aktuatorer, i likhet med digitale sensorer, har enten to tilstander som styres av høy eller lav spenning, eller en innebygd DAC som kan konvertere et digitalt signal til et analogt signal.

En LED er en enkel digital aktuator. Når en enhet sender et digitalt signal med verdien 1, sendes det en høy spenning som får LED-en til å lyse. Når det sendes et digitalt signal med verdien 0, faller spenningen til 0 V, og LED-en slukker.

![En LED er av ved 0 volt og på ved 5 V](../../../../../translated_images/no/led.ec6d94f66676a174.webp)

✅ Hvilke andre enkle aktuatorer med to tilstander kan du komme på? Én mulighet er en solenoid, som er en elektromagnet som kan aktiveres for å gjøre ting som å bevege en dørlås for å låse/eller låse opp en dør.

Mer avanserte digitale aktuatorer, som skjermer, krever at de digitale dataene sendes i bestemte formater. De leveres vanligvis med biblioteker som gjør det enklere å sende riktige data for å styre dem.

---

## 🚀 Utfordring

Utfordringen i de to forrige leksjonene var å liste opp så mange IoT-enheter som du kan, som finnes hjemme, på skolen eller på arbeidsplassen, og avgjøre om de er bygget rundt mikrokontrollere, enkeltkortdatamaskiner eller en blanding av begge deler.

Hvilke sensorer og aktuatorer er hver av enhetene du listet opp, koblet til? Hva er formålet med hver sensor og aktuator som er koblet til disse enhetene?

## Quiz etter forelesningen

[Quiz etter forelesningen](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/6)

## Repetisjon og selvstudium

* Les om elektrisitet og kretser på [ThingLearn](http://thinglearn.jenlooper.com/curriculum/).
* Les om de ulike typene temperatursensorer i [Seeed Studios veiledning om temperatursensorer](https://www.seeedstudio.com/blog/2019/10/14/temperature-sensors-for-arduino-projects/)
* Les om LED-er på [Wikipedias side om LED-er](https://wikipedia.org/wiki/Light-emitting_diode)

## Oppgave

[Undersøk sensorer og aktuatorer](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokumentet er oversatt ved hjelp av AI-oversettelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selv om vi streber etter nøyaktighet, vær oppmerksom på at automatiske oversettelser kan inneholde feil eller unøyaktigheter. Det opprinnelige dokumentet på originalspråket skal betraktes som den autoritative kilden. For kritisk informasjon anbefales profesjonell menneskelig oversettelse. Vi er ikke ansvarlige for eventuelle misforståelser eller feiltolkninger som oppstår ved bruk av denne oversettelsen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->