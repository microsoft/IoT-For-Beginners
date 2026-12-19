# Interager med den fysiske verden ved hjælp af sensorer og aktuatorer

![En sketchnote-oversigt over denne lektion](../../../../../translated_images/da/lesson-3.cc3b7b4cd646de59.webp)

> Sketchnote af [Nitya Narasimhan](https://github.com/nitya). Klik på billedet for at se en større version.

Denne lektion blev afholdt som en del af [Hello IoT-serien](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) fra [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn). Lektionen blev afholdt som 2 videoer – en lektion på 1 time og en kontortime på 1 time, hvor vi gik mere i dybden med dele af lektionen og besvarede spørgsmål.

[![Lektion 3: Interager med den fysiske verden ved hjælp af sensorer og aktuatorer](https://img.youtube.com/vi/Lqalu1v6aF4/0.jpg)](https://youtu.be/Lqalu1v6aF4)

[![Lektion 3: Interager med den fysiske verden ved hjælp af sensorer og aktuatorer – kontortime](https://img.youtube.com/vi/qR3ekcMlLWA/0.jpg)](https://youtu.be/qR3ekcMlLWA)

> 🎥 Klik på billederne ovenfor for at se videoerne

## Quiz før lektionen

[Quiz før lektionen](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/5)

## Introduktion

I denne lektion præsenteres to vigtige begreber for din IoT-enhed – sensorer og aktuatorer. Du får også praktisk erfaring med dem begge ved at tilføje en lyssensor til dit IoT-projekt og derefter tilføje en LED, der styres af lysniveauet, så du i praksis bygger en natlampe.

I denne lektion gennemgår vi:

* [Hvad er sensorer?](#what-are-sensors)
* [Brug en sensor](#use-a-sensor)
* [Sensortyper](#sensor-types)
* [Hvad er aktuatorer?](#what-are-actuators)
* [Brug en aktuator](#use-an-actuator)
* [Aktuatortyper](#actuator-types)

## Hvad er sensorer?

Sensorer er hardwareenheder, der registrerer den fysiske verden – det vil sige, at de måler en eller flere egenskaber i deres omgivelser og sender oplysningerne til en IoT-enhed. Sensorer dækker over et meget stort udvalg af enheder, da der er mange ting, der kan måles, lige fra naturlige egenskaber som lufttemperatur til fysiske påvirkninger som bevægelse.

Nogle almindelige sensorer omfatter:

* Temperatursensorer – de registrerer lufttemperaturen eller temperaturen på det, de er nedsænket i. Til hobbybrug og udvikling kombineres de ofte med lufttryk og luftfugtighed i én enkelt sensor.
* Knapper – de registrerer, når der trykkes på dem.
* Lyssensorer – de registrerer lysniveauer og kan være beregnet til bestemte farver, UV-lys, IR-lys eller almindeligt synligt lys.
* Kameraer – de registrerer en visuel gengivelse af verden ved at tage et fotografi eller streame video.
* Accelerometre – de registrerer bevægelse i flere retninger.
* Mikrofoner – de registrerer lyd, enten generelle lydniveauer eller lydens retning.

✅ Undersøg det. Hvilke sensorer har din telefon?

Alle sensorer har én ting til fælles – de omdanner det, de registrerer, til et elektrisk signal, som en IoT-enhed kan fortolke. Hvordan dette elektriske signal fortolkes, afhænger af sensoren samt den kommunikationsprotokol, der bruges til at kommunikere med IoT-enheden.

## Brug en sensor

Følg den relevante vejledning nedenfor for at føje en sensor til din IoT-enhed:

* [Arduino – Wio Terminal](wio-terminal-sensor.md)
* [Enkeltkortscomputer – Raspberry Pi](pi-sensor.md)
* [Enkeltkortscomputer – virtuel enhed](virtual-device-sensor.md)

## Sensortyper

Sensorer er enten analoge eller digitale.

### Analoge sensorer

Nogle af de mest grundlæggende sensorer er analoge sensorer. Disse sensorer modtager en spænding fra IoT-enheden, sensorens komponenter justerer denne spænding, og spændingen, der kommer tilbage fra sensoren, måles for at bestemme sensorværdien.

> 🎓 Spænding er et mål for, hvor stort et skub der skal til for at flytte elektricitet fra ét sted til et andet, f.eks. fra en batteripols positive terminal til den negative. Et almindeligt AA-batteri er f.eks. på 1,5 V (V er symbolet for volt) og kan drive elektricitet med en spænding på 1,5 V fra dens positive terminal til den negative. Forskelligt elektrisk udstyr kræver forskellige spændinger for at fungere. En LED kan f.eks. lyse ved 2-3 V, mens en glødepære på 100 W kræver 240 V. Du kan læse mere om spænding på [spændingssiden på Wikipedia](https://wikipedia.org/wiki/Voltage).

Et eksempel på dette er et potentiometer. Det er en drejeknap, som du kan dreje mellem to positioner, og sensoren måler drejningen.

![Et potentiometer indstillet til midterpositionen, som tilføres 5 volt og afgiver 3,8 volt](../../../../../translated_images/da/potentiometer.35a348b9ce22f6ec.webp)

IoT-enheden sender et elektrisk signal med en bestemt spænding til potentiometeret, f.eks. 5 volt (5 V). Når potentiometeret justeres, ændres spændingen, der kommer ud på den anden side. Forestil dig et potentiometer udformet som en drejeknap, der går fra 0 til [11](https://wikipedia.org/wiki/Up_to_eleven), f.eks. en lydstyrkeknap på en forstærker. Når potentiometeret er helt slukket (0) så kommer der 0 V (0 volt) ud. Når det er helt tændt (11), 5 V (5 volt) kommer der ud.

> 🎓 Dette er en forenkling. Du kan læse mere om potentiometre og variable modstande på [Wikipedias side om potentiometre](https://wikipedia.org/wiki/Potentiometer).

IoT-enheden aflæser derefter den spænding, der kommer ud af sensoren, og kan reagere på den. Afhængigt af sensoren kan denne spænding være en vilkårlig værdi eller svare til en standardenhed. En analog temperatursensor, der er baseret på en [termistor](https://wikipedia.org/wiki/Thermistor) ændrer sin modstand afhængigt af temperaturen. Udgangsspændingen kan derefter omregnes til en temperatur i kelvin og tilsvarende til °C eller °F ved hjælp af beregninger i kode.

✅ Hvad tror du der sker, hvis sensoren afgiver en højere spænding, end den fik tilført (for eksempel fra en ekstern strømforsyning)? ⛔️ AFPRØV DET IKKE.

#### Analog-til-digital-konvertering

IoT-enheder er digitale – de kan ikke arbejde med analoge værdier, men kun med 0'er og 1-taller. Derfor skal analoge sensorværdier konverteres til et digitalt signal, før de kan behandles. Mange IoT-enheder har analog-til-digital-konvertere (ADC'er) til at konvertere analoge input til digitale repræsentationer af deres værdi. Sensorer kan også fungere med ADC'er via et tilslutningskort. I Seeed Grove-økosystemet med en Raspberry Pi forbindes analoge sensorer f.eks. til bestemte porte på et 'hat', der sidder på Pi'en og er forbundet til Pi'ens GPIO-ben. Dette hat har en ADC, der konverterer spændingen til et digitalt signal, som kan sendes ud via Pi'ens GPIO-ben.

Forestil dig, at du har en analog lyssensor forbundet til en IoT-enhed, der bruger 3,3 V, og at sensoren afgiver en værdi på 1 V. Denne 1 V betyder ikke noget i den digitale verden og skal derfor konverteres. Spændingen konverteres til en analog værdi ved hjælp af en skala, der afhænger af enheden og sensoren. Et eksempel er Seeed Grove-lyssensoren, som afgiver værdier fra 0 til 1.023. For denne sensor, der kører ved 3,3 V, svarer en udgang på 1 V til værdien 300. En IoT-enhed kan ikke håndtere 300 som en analog værdi, så værdien konverteres til `0000000100101100`, den binære repræsentation af 300, af Grove-hattet. Derefter behandles den af IoT-enheden.

✅ Hvis du ikke ved, hvad binærtal er, kan du undersøge lidt, hvordan tal repræsenteres med 0'er og 1-taller. En god introduktion er [BBC Bitesizes introduktion til binærtal](https://www.bbc.co.uk/bitesize/guides/zwsbwmn/revision/1) .

Fra et programmeringsperspektiv håndteres alt dette normalt af biblioteker, der følger med sensorerne, så du behøver ikke selv bekymre dig om konverteringen. Til Grove-lyssensoren skal du bruge Python-biblioteket og kalde `light` egenskaben eller bruge Arduino-biblioteket og kalde `analogRead` for at få værdien 300.

### Digitale sensorer

Digitale sensorer registrerer ligesom analoge sensorer verden omkring sig ved hjælp af ændringer i elektrisk spænding. Forskellen er, at de afgiver et digitalt signal, enten ved kun at måle to tilstande eller ved hjælp af en indbygget ADC. Digitale sensorer bliver stadig mere almindelige, så man ikke behøver at bruge en ADC, hverken på et tilslutningskort eller direkte på IoT-enheden.

Den enkleste digitale sensor er en knap eller kontakt. Det er en sensor med to tilstande, tændt eller slukket.

![En knap tilføres 5 volt. Når den ikke er trykket ned, afgiver den 0 volt; når den er trykket ned, afgiver den 5 volt](../../../../../translated_images/da/button.eadb560b77ac45e5.webp)

Ben på IoT-enheder, f.eks. GPIO-ben, kan måle dette signal direkte som 0 eller 1. Hvis den tilførte spænding er den samme som den spænding, der kommer retur, aflæses værdien som 1; ellers aflæses værdien som 0. Signalet behøver ikke at blive konverteret, da det kun kan være 1 eller 0.

> 💁 Spændinger er aldrig helt præcise, især fordi komponenterne i en sensor har en vis modstand, så der er som regel en tolerance. GPIO-benene på en Raspberry Pi fungerer f.eks. ved 3,3 V og aflæser et retursignal over 1,8 V som 1 og under 1,8 V som 0.

* Der tilføres 3,3 V til knappen. Knappen er slukket, så der kommer 0 V ud, hvilket giver værdien 0
* Der tilføres 3,3 V til knappen. Knappen er tændt, så der kommer 3,3 V ud, hvilket giver værdien 1

Mere avancerede digitale sensorer aflæser analoge værdier og konverterer dem derefter til digitale signaler ved hjælp af indbyggede ADC'er. En digital temperatursensor bruger f.eks. stadig et termoelement på samme måde som en analog sensor og måler stadig den ændring i spænding, der skyldes termoelementets modstand ved den aktuelle temperatur. I stedet for at afgive en analog værdi og være afhængig af, at enheden eller tilslutningskortet konverterer den til et digitalt signal, konverterer en ADC, der er indbygget i sensoren, værdien og sender den som en række 0'er og 1-taller til IoT-enheden. Disse 0'er og 1-taller sendes på samme måde som det digitale signal fra en knap, hvor 1 svarer til den fulde spænding, og 0 svarer til 0 V.

![En digital temperatursensor, der konverterer en analog måling til binære data med 0 som 0 volt og 1 som 5 volt, før dataene sendes til en IoT-enhed](../../../../../translated_images/da/temperature-as-digital.85004491b977bae1.webp)

Når sensorer sender digitale data, kan de blive mere avancerede og sende mere detaljerede data, endda krypterede data fra sikre sensorer. Et eksempel er et kamera. Det er en sensor, der optager et billede og sender det som digitale data, der indeholder billedet, normalt i et komprimeret format som JPEG, som IoT-enheden kan læse. Kameraet kan endda streame video ved at optage billeder og sende enten hele billedet billede for billede eller en komprimeret videostream.

## Hvad er aktuatorer?

Aktuatorer er det modsatte af sensorer – de omdanner et elektrisk signal fra din IoT-enhed til en påvirkning af den fysiske verden, f.eks. ved at udsende lys eller lyd eller ved at bevæge en motor.

Nogle almindelige aktuatorer omfatter:

* LED – udsender lys, når den tændes
* Højttaler – udsender lyd på basis af det signal, den modtager, lige fra en simpel summer til en højttaler, der kan afspille musik
* Steppermotor – omdanner et signal til en bestemt rotationsmængde, f.eks. ved at dreje en knap 90°
* Relæ – kontakter, der kan slås til eller fra med et elektrisk signal. De gør det muligt for en lav spænding fra en IoT-enhed at tænde for højere spændinger.
* Skærme – mere komplekse aktuatorer, der viser oplysninger på et display med flere segmenter. Skærme kan være alt fra simple LED-displays til højopløselige videoskærme.

✅ Undersøg det. Hvilke aktuatorer har din telefon?

## Brug en aktuator

Følg den relevante vejledning nedenfor for at føje en aktuator til din IoT-enhed, der styres af sensoren, så du kan bygge en IoT-natlampe. Den indsamler lysniveauer fra lyssensoren og bruger en aktuator i form af en LED til at udsende lys, når det registrerede lysniveau er for lavt.

![Et rutediagram over opgaven, der viser, hvordan lysniveauerne aflæses og kontrolleres, og hvordan LED'en styres](../../../../../translated_images/da/assignment-1-flow.7552a51acb1a5ec8.webp)

* [Arduino – Wio Terminal](wio-terminal-actuator.md)
* [Enkeltkortscomputer – Raspberry Pi](pi-actuator.md)
* [Enkeltkortscomputer – virtuel enhed](virtual-device-actuator.md)

## Aktuatortyper

Ligesom sensorer er aktuatorer enten analoge eller digitale.

### Analoge aktuatorer

Analoge aktuatorer modtager et analogt signal og omdanner det til en form for påvirkning, hvor påvirkningen ændrer sig afhængigt af den tilførte spænding.

Et eksempel er en dæmpbar lampe, som dem du måske har derhjemme. Den spænding, der tilføres lampen, bestemmer, hvor kraftigt den lyser.

![En lampe, der lyser svagt ved lav spænding og kraftigere ved højere spænding](../../../../../translated_images/da/dimmable-light.9ceffeb195dec1a8.webp)

Ligesom med sensorer fungerer den faktiske IoT-enhed med digitale signaler, ikke analoge. Det betyder, at IoT-enheden skal have en digital-til-analog-konverter for at sende et analogt signal (DAC), enten direkte på IoT-enheden eller på et tilslutningskort. Denne konverterer 0'erne og 1'erne fra IoT-enheden til en analog spænding, som aktuatoren kan bruge.

✅ Hvad tror du, der sker, hvis IoT-enheden sender en højere spænding, end aktuatoren kan klare?
⛔️ AFPRØV IKKE dette.

#### Pulsbreddemodulation

En anden mulighed for at konvertere digitale signaler fra en IoT-enhed til et analogt signal er pulsbreddemodulation. Det går ud på at sende mange korte digitale impulser, der fungerer, som om de var et analogt signal.

Du kan for eksempel bruge PWM til at styre en motors hastighed.

Forestil dig, at du styrer en motor med en 5 V-forsyning. Du sender en kort impuls til motoren og skifter spændingen til høj (5 V) i to hundrededele af et sekund (0,02 s). I løbet af den tid kan motoren dreje en tiendedel omgang, eller 36°. Derefter holder signalet pause i to hundrededele af et sekund (0,02 s), og sender et lavt signal (0 V). Hver cyklus med først tændt og derefter slukket varer 0,04 s. Derefter gentages cyklussen.

![Rotation af en motor ved 150 o/min ved hjælp af pulsbreddemodulation](../../../../../translated_images/da/pwm-motor-150rpm.83347ac04ca38482.webp)

Det betyder, at du på ét sekund har 25 impulser på 5 V, som hver varer 0,02 s og får motoren til at dreje. Hver impuls efterfølges af en pause på 0,02 s med 0 V, hvor motoren ikke drejer. Hver impuls får motoren til at dreje en tiendedel omgang, hvilket betyder, at motoren gennemfører 2,5 omdrejninger i sekundet. Du har brugt et digitalt signal til at få motoren til at dreje 2,5 omdrejninger i sekundet, eller 150 [omdrejninger pr. minut](https://wikipedia.org/wiki/Revolutions_per_minute) (et ikke-standardiseret mål for rotationshastighed).

```output
25 pulses per second x 0.1 rotations per pulse = 2.5 rotations per second
2.5 rotations per second x 60 seconds in a minute = 150rpm
```

> 🎓 Når et PWM-signal er tændt halvdelen af tiden og slukket halvdelen af tiden, kaldes det en [duty cycle på 50 %](https://wikipedia.org/wiki/Duty_cycle). Duty cycle måles som den procentdel af tiden, hvor signalet er tændt, sammenlignet med den tid, hvor det er slukket.

![Rotation af en motor ved 75 o/min ved hjælp af pulsbreddemodulation](../../../../../translated_images/da/pwm-motor-75rpm.a5e4c939934b6e14.webp)

Du kan ændre motorens hastighed ved at ændre impulsbredden. Med den samme motor kan du for eksempel beholde cyklustiden på 0,04 s, halvere den tændte impuls til 0,01 s og øge den slukkede impuls til 0,03 s. Du har stadig det samme antal impulser i sekundet (25), men hver tændt impuls er halvt så lang. En impuls med halv længde får kun motoren til at dreje en tyvendedel omgang, og ved 25 impulser i sekundet gennemfører den 1,25 omdrejninger i sekundet eller 75 o/min. Ved at ændre impulshastigheden for et digitalt signal har du halveret hastigheden på en analog motor.

```output
25 pulses per second x 0.05 rotations per pulse = 1.25 rotations per second
1.25 rotations per second x 60 seconds in a minute = 75rpm
```

✅ Hvordan ville du holde motorens rotation jævn, især ved lave hastigheder? Ville du bruge et lille antal lange impulser med lange pauser eller mange meget korte impulser med meget korte pauser?

> 💁 Nogle sensorer bruger også PWM til at konvertere analoge signaler til digitale signaler.

> 🎓 Du kan læse mere om pulsbreddemodulation på [Wikipedias side om pulsbreddemodulation](https://wikipedia.org/wiki/Pulse-width_modulation).

### Digitale aktuatorer

Digitale aktuatorer har ligesom digitale sensorer enten to tilstande, der styres af en høj eller lav spænding, eller en indbygget DAC, så de kan konvertere et digitalt signal til et analogt.

En LED er en enkel digital aktuator. Når en enhed sender et digitalt signal på 1, sendes der en høj spænding, som tænder LED'en. Når der sendes et digitalt signal på 0, falder spændingen til 0 V, og LED'en slukker.

![En LED er slukket ved 0 volt og tændt ved 5 V](../../../../../translated_images/da/led.ec6d94f66676a174.webp)

✅ Hvilke andre enkle aktuatorer med to tilstande kan du komme i tanke om? Et eksempel er en solenoide, som er en elektromagnet, der kan aktiveres til at udføre ting som at flytte en dørlås og låse/låse en dør op.

Mere avancerede digitale aktuatorer, såsom skærme, kræver, at de digitale data sendes i bestemte formater. De leveres normalt med biblioteker, som gør det nemmere at sende de korrekte data til at styre dem.

---

## 🚀 Udfordring

Udfordringen i de to foregående lektioner var at opremse så mange IoT-enheder i dit hjem, på din skole eller på din arbejdsplads, som du kunne, og afgøre, om de er bygget op omkring mikrokontrollere, singleboardcomputere eller måske en blanding af begge dele.

Hvilke sensorer og aktuatorer er hver af de enheder, du har opremset, forbundet til? Hvad er formålet med hver sensor og aktuator, der er forbundet til disse enheder?

## Quiz efter lektionen

[Quiz efter lektionen](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/6)

## Gennemgang og selvstudium

* Læs om elektricitet og kredsløb på [ThingLearn](http://thinglearn.jenlooper.com/curriculum/).
* Læs om de forskellige typer temperatursensorer i [Seeed Studios' vejledning om temperatursensorer](https://www.seeedstudio.com/blog/2019/10/14/temperature-sensors-for-arduino-projects/)
* Læs om LED'er på [Wikipedias side om LED'er](https://wikipedia.org/wiki/Light-emitting_diode)

## Opgave

[Undersøg sensorer og aktuatorer](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokument er blevet oversat ved hjælp af AI-oversættelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selvom vi bestræber os på nøjagtighed, skal du være opmærksom på, at automatiserede oversættelser kan indeholde fejl eller unøjagtigheder. Det originale dokument på dets oprindelige sprog bør betragtes som den autoritative kilde. For kritisk information anbefales professionel menneskelig oversættelse. Vi påtager os intet ansvar for misforståelser eller fejltolkninger, der opstår som følge af brugen af denne oversættelse.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->