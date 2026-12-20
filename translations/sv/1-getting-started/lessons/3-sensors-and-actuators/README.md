# Interagera med den fysiska världen med sensorer och aktuatorer

![En översikt över lektionen i sketchnote-format](../../../../../translated_images/sv/lesson-3.cc3b7b4cd646de59.webp)

> Sketchnote av [Nitya Narasimhan](https://github.com/nitya). Klicka på bilden för att se en större version.

Den här lektionen hölls som en del av serien [Hello IoT](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) från [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn). Lektionen hölls som två videor – en lektion på en timme och en frågestund på en timme där vi gick djupare in på delar av lektionen och besvarade frågor.

[![Lektion 3: Interagera med den fysiska världen med sensorer och aktuatorer](https://img.youtube.com/vi/Lqalu1v6aF4/0.jpg)](https://youtu.be/Lqalu1v6aF4)

[![Lektion 3: Interagera med den fysiska världen med sensorer och aktuatorer – frågestund](https://img.youtube.com/vi/qR3ekcMlLWA/0.jpg)](https://youtu.be/qR3ekcMlLWA)

> 🎥 Klicka på bilderna ovan för att titta på videorna

## Quiz före lektionen

[Quiz före lektionen](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/5)

## Introduktion

I den här lektionen får du lära dig om två viktiga begrepp för din IoT-enhet – sensorer och aktuatorer. Du får också prova på båda genom att lägga till en ljussensor i ditt IoT-projekt och sedan lägga till en lysdiod som styrs av ljusnivån, så att du bygger en nattlampa.

I den här lektionen går vi igenom:

* [Vad är sensorer?](#what-are-sensors)
* [Använda en sensor](#use-a-sensor)
* [Sensortyper](#sensor-types)
* [Vad är aktuatorer?](#what-are-actuators)
* [Använda en aktuator](#use-an-actuator)
* [Aktuatortyper](#actuator-types)

## Vad är sensorer?

Sensorer är maskinvaruenheter som känner av den fysiska världen – det vill säga mäter en eller flera egenskaper i sin omgivning och skickar informationen till en IoT-enhet. Det finns ett mycket stort utbud av sensorer, eftersom det finns så många saker att mäta, från naturliga egenskaper som lufttemperatur till fysiska rörelser.

Några vanliga sensorer är:

* Temperatursensorer – de känner av lufttemperaturen eller temperaturen hos det de är nedsänkta i. För hobbyanvändare och utvecklare kombineras de ofta med lufttrycks- och luftfuktighetssensorer i en och samma sensor.
* Knappar – de känner av när de trycks ned.
* Ljussensorer – de känner av ljusnivåer och kan vara avsedda för specifika färger, UV-ljus, IR-ljus eller allmänt synligt ljus.
* Kameror – de känner av en visuell återgivning av världen genom att ta fotografier eller strömma video.
* Accelerometrar – de känner av rörelser i flera riktningar.
* Mikrofoner – de känner av ljud, antingen allmänna ljudnivåer eller ljudets riktning.

✅ Gör lite efterforskningar. Vilka sensorer har din telefon?

Alla sensorer har en sak gemensamt – de omvandlar det de känner av till en elektrisk signal som kan tolkas av en IoT-enhet. Hur den elektriska signalen tolkas beror på sensorn och på kommunikationsprotokollet som används för att kommunicera med IoT-enheten.

## Använda en sensor

Följ den relevanta guiden nedan för att lägga till en sensor till din IoT-enhet:

* [Arduino – Wio Terminal](wio-terminal-sensor.md)
* [Enkortsdator – Raspberry Pi](pi-sensor.md)
* [Enkortsdator – virtuell enhet](virtual-device-sensor.md)

## Sensortyper

Sensorer är antingen analoga eller digitala.

### Analoga sensorer

Några av de enklaste sensorerna är analoga sensorer. IoT-enheten skickar en spänning till sensorn, sensorns komponenter justerar spänningen och spänningen som kommer tillbaka från sensorn mäts för att fastställa sensorvärdet.

> 🎓 Spänning är ett mått på hur stor kraft som driver elektricitet från en plats till en annan, till exempel från batteriets pluspol till minuspol. Ett vanligt AA-batteri har till exempel spänningen 1,5 V (V är symbolen för volt) och kan driva elektricitet med kraften 1,5 V från pluspolen till minuspolen. Olika elektrisk hårdvara kräver olika spänningar för att fungera. En lysdiod kan till exempel lysa med mellan 2 och 3 V, medan en glödlampa på 100 W behöver 240 V. Du kan läsa mer om spänning på [Wikipedia-sidan om spänning](https://wikipedia.org/wiki/Voltage).

Ett exempel på detta är en potentiometer. Det är en ratt som du kan vrida mellan två lägen, och sensorn mäter rotationen.

![En potentiometer inställd på ett mellanläge får 5 volt och ger 3,8 volt tillbaka](../../../../../translated_images/sv/potentiometer.35a348b9ce22f6ec.webp)

IoT-enheten skickar en elektrisk signal med en viss spänning till potentiometern, till exempel (5 V). När potentiometern justeras ändras spänningen som kommer ut på andra sidan. Föreställ dig att potentiometern är märkt som en ratt med ett intervall från 0 till [11](https://wikipedia.org/wiki/Up_to_eleven), ungefär som en volymknapp på en förstärkare. När potentiometern är helt avstängd (0) kommer då 0 V (0 volt) ut. När den är helt påslagen (11), kommer 5 V (5 volt) ut.

> 🎓 Detta är en förenkling. Du kan läsa mer om potentiometrar och variabla motstånd på [Wikipedia-sidan om potentiometrar](https://wikipedia.org/wiki/Potentiometer).

Spänningen som kommer ut från sensorn läses sedan av IoT-enheten, som kan reagera på den. Beroende på sensorn kan spänningen vara ett godtyckligt värde eller motsvara en standardenhet. En analog temperatursensor som bygger på en [termistor](https://wikipedia.org/wiki/Thermistor) ändrar sitt motstånd beroende på temperaturen. Utspänningen kan sedan omvandlas till en temperatur i kelvin och motsvarande °C eller °F med hjälp av beräkningar i kod.

✅ Vad tror du händer om sensorn returnerar en högre spänning än den som skickades (till exempel från en extern strömförsörjning)? ⛔️ TESTA INTE detta.

#### Analog-till-digital-omvandling

IoT-enheter är digitala – de kan inte hantera analoga värden, utan arbetar bara med 0:or och 1:or. Det innebär att analoga sensorvärden måste omvandlas till en digital signal innan de kan bearbetas. Många IoT-enheter har analog-till-digital-omvandlare (ADC:er) som omvandlar analoga insignaler till digitala representationer av deras värden. Sensorer kan också använda ADC:er via ett anslutningskort. I Seeed Grove-ekosystemet med en Raspberry Pi ansluts analoga sensorer till särskilda portar på ett ”hat”-kort som sitter på Pi:n och är anslutet till dess GPIO-stift. Detta kort har en ADC som omvandlar spänningen till en digital signal som kan skickas från Pi:ns GPIO-stift.

Föreställ dig att du har en analog ljussensor ansluten till en IoT-enhet som använder 3,3 V och ger ett värde på 1 V. Detta 1 V betyder ingenting i den digitala världen och måste därför omvandlas. Spänningen omvandlas till ett analogt värde med hjälp av en skala som beror på enheten och sensorn. Ett exempel är Seeed Grove-ljussensorn, som ger värden från 0 till 1 023. För den här sensorn, som körs med 3,3 V, motsvarar en utspänning på 1 V värdet 300. En IoT-enhet kan inte hantera 300 som ett analogt värde, så värdet omvandlas till `0000000100101100`, den binära representationen av 300, av Grove-hat-kortet. Därefter bearbetas värdet av IoT-enheten.

✅ Om du inte kan binära tal kan du läsa på lite om hur tal representeras med 0:or och 1:or. Lektionen [BBC Bitesizes introduktion till binära tal](https://www.bbc.co.uk/bitesize/guides/zwsbwmn/revision/1) är en utmärkt början.

Ur ett kodningsperspektiv hanteras allt detta vanligtvis av bibliotek som följer med sensorerna, så du behöver inte själv bekymra dig om omvandlingen. För Grove-ljussensorn använder du Python-biblioteket och anropar `light` egenskapen, eller använder Arduino-biblioteket och anropar `analogRead` för att få värdet 300.

### Digitala sensorer

Precis som analoga sensorer känner digitala sensorer av världen omkring sig genom förändringar i elektrisk spänning. Skillnaden är att de ger en digital signal, antingen genom att bara mäta två lägen eller genom att använda en inbyggd ADC. Digitala sensorer blir allt vanligare för att slippa använda en ADC, antingen på ett anslutningskort eller direkt på IoT-enheten.

Den enklaste digitala sensorn är en knapp eller strömbrytare. Det är en sensor med två lägen: på eller av.

![En knapp får 5 volt. När den inte är nedtryckt ger den 0 volt tillbaka, och när den är nedtryckt ger den 5 volt tillbaka](../../../../../translated_images/sv/button.eadb560b77ac45e5.webp)

Stift på IoT-enheter, till exempel GPIO-stift, kan mäta den här signalen direkt som en 0:a eller 1:a. Om den skickade spänningen är densamma som den returnerade spänningen blir det avlästa värdet 1, annars blir det 0. Signalen behöver inte omvandlas; den kan bara vara 1 eller 0.

> 💁 Spänningar är aldrig helt exakta, särskilt eftersom komponenterna i en sensor har ett visst motstånd. Därför finns det vanligtvis en tolerans. GPIO-stiften på en Raspberry Pi arbetar till exempel med 3,3 V och läser en returspänning över 1,8 V som 1 och under 1,8 V som 0.

* 3,3 V går in i knappen. Knappen är av, så 0 V kommer ut och ger värdet 0
* 3,3 V går in i knappen. Knappen är på, så 3,3 V kommer ut och ger värdet 1

Mer avancerade digitala sensorer läser analoga värden och omvandlar dem sedan till digitala signaler med hjälp av inbyggda ADC:er. En digital temperatursensor använder till exempel fortfarande ett termoelement på samma sätt som en analog sensor och mäter fortfarande spänningsförändringen som orsakas av termoelementets motstånd vid den aktuella temperaturen. I stället för att ge ett analogt värde och förlita sig på att enheten eller anslutningskortet omvandlar det till en digital signal, omvandlar en inbyggd ADC värdet och skickar det som en serie 0:or och 1:or till IoT-enheten. Dessa 0:or och 1:or skickas på samma sätt som den digitala signalen från en knapp, där 1 motsvarar full spänning och 0 motsvarar 0 V.

![En digital temperatursensor omvandlar en analog avläsning till binärdata, med 0 som 0 volt och 1 som 5 volt, innan den skickar data till en IoT-enhet](../../../../../translated_images/sv/temperature-as-digital.85004491b977bae1.webp)

Genom att skicka digital data kan sensorer bli mer avancerade och skicka mer detaljerade data, till och med krypterade data för säkra sensorer. Ett exempel är en kamera. Den här sensorn tar en bild och skickar den som digital data som innehåller bilden, vanligtvis i ett komprimerat format som JPEG, som IoT-enheten kan läsa. Den kan till och med strömma video genom att ta bilder och skicka antingen hela bildrutor en efter en eller en komprimerad videoström.

## Vad är aktuatorer?

Aktuatorer är motsatsen till sensorer – de omvandlar en elektrisk signal från din IoT-enhet till en interaktion med den fysiska världen, till exempel genom att avge ljus eller ljud eller genom att sätta en motor i rörelse.

Några vanliga aktuatorer är:

* Lysdiod – den avger ljus när den slås på
* Högtalare – de avger ljud utifrån signalen de får, från en enkel summer till en högtalare som kan spela musik
* Stegmotor – den omvandlar en signal till en bestämd rotationsmängd, till exempel genom att vrida en ratt 90°
* Relä – de är brytare som kan slås på eller av med en elektrisk signal. De gör det möjligt för en låg spänning från en IoT-enhet att slå på högre spänningar.
* Skärmar – de är mer avancerade aktuatorer som visar information på en flersegmentsdisplay. Skärmar kan vara allt från enkla LED-displayer till högupplösta videomonitorer.

✅ Gör lite efterforskningar. Vilka aktuatorer har din telefon?

## Använda en aktuator

Följ den relevanta guiden nedan för att lägga till en aktuator till din IoT-enhet, styrd av sensorn, och bygga en IoT-nattlampa. Den läser av ljusnivån med ljussensorn och använder en lysdiod som aktuator för att avge ljus när den uppmätta ljusnivån är för låg.

![Ett flödesschema över uppgiften som visar hur ljusnivåerna läses av och kontrolleras och hur lysdioden styrs](../../../../../translated_images/sv/assignment-1-flow.7552a51acb1a5ec8.webp)

* [Arduino – Wio Terminal](wio-terminal-actuator.md)
* [Enkortsdator – Raspberry Pi](pi-actuator.md)
* [Enkortsdator – virtuell enhet](virtual-device-actuator.md)

## Aktuatortyper

Precis som sensorer är aktuatorer antingen analoga eller digitala.

### Analoga aktuatorer

Analoga aktuatorer tar emot en analog signal och omvandlar den till någon form av interaktion, där interaktionen förändras beroende på den tillförda spänningen.

Ett exempel är en dimbar lampa, som de du kanske har hemma. Spänningen som tillförs lampan avgör hur starkt den lyser.

![En lampa som lyser svagt vid låg spänning och starkare vid högre spänning](../../../../../translated_images/sv/dimmable-light.9ceffeb195dec1a8.webp)

Precis som med sensorer arbetar den faktiska IoT-enheten med digitala signaler, inte analoga. Det innebär att IoT-enheten behöver en digital-till-analog-omvandlare för att skicka en analog signal (DAC), antingen direkt på IoT-enheten eller på ett anslutningskort. Den omvandlar 0:orna och 1:orna från IoT-enheten till en analog spänning som ställdonet kan använda.

✅ Vad tror du händer om IoT-enheten skickar en högre spänning än ställdonet klarar av?
⛔️ TESTA INTE detta.

#### Pulsbreddsmodulering

Ett annat sätt att omvandla digitala signaler från en IoT-enhet till en analog signal är pulsbreddsmodulering. Det innebär att många korta digitala pulser skickas, vilka fungerar som om de vore en analog signal.

Du kan till exempel använda PWM för att styra hastigheten på en motor.

Föreställ dig att du styr en motor med en matningsspänning på 5 V. Du skickar en kort puls till motorn och växlar spänningen till hög (5 V) i två hundradels sekunder (0,02 s). Under den tiden kan motorn rotera en tiondels varv, eller 36°. Signalen pausas sedan i två hundradels sekunder (0,02 s), och skickar en låg signal (0 V). Varje på- och av-cykel varar i 0,04 s. Cykeln upprepas sedan.

![Pulsbreddsmodulering av en motorrotation vid 150 varv/min](../../../../../translated_images/sv/pwm-motor-150rpm.83347ac04ca38482.webp)

Det innebär att du på en sekund har 25 pulser på 5 V som varar i 0,02 s och får motorn att rotera. Varje puls följs av en paus på 0,02 s med 0 V, då motorn inte roterar. Varje puls får motorn att rotera en tiondels varv, vilket innebär att motorn gör 2,5 varv per sekund. Du har använt en digital signal för att få motorn att rotera med 2,5 varv per sekund, eller 150 [varv per minut](https://wikipedia.org/wiki/Revolutions_per_minute) (ett icke-standardiserat mått på rotationshastighet).

```output
25 pulses per second x 0.1 rotations per pulse = 2.5 rotations per second
2.5 rotations per second x 60 seconds in a minute = 150rpm
```

> 🎓 När en PWM-signal är påslagen halva tiden och avstängd halva tiden kallas det en [arbetscykel på 50 %](https://wikipedia.org/wiki/Duty_cycle). Arbetscykler mäts som den procentuella andel av tiden som signalen är i på-läge jämfört med av-läge.

![Pulsbreddsmodulering av en motorrotation vid 75 varv/min](../../../../../translated_images/sv/pwm-motor-75rpm.a5e4c939934b6e14.webp)

Du kan ändra motorns hastighet genom att ändra pulsernas längd. Med samma motor kan du till exempel behålla cykeltiden på 0,04 s, men halvera den påslagna pulsen till 0,01 s och öka den avstängda pulsen till 0,03 s. Du har samma antal pulser per sekund (25), men varje påslagen puls är hälften så lång. En puls med halva längden får motorn att rotera en tjugondels varv, och med 25 pulser per sekund gör motorn 1,25 varv per sekund, eller 75 varv/min. Genom att ändra pulshastigheten hos en digital signal har du halverat hastigheten hos en analog motor.

```output
25 pulses per second x 0.05 rotations per pulse = 1.25 rotations per second
1.25 rotations per second x 60 seconds in a minute = 75rpm
```

✅ Hur skulle du få motorn att rotera jämnt, särskilt vid låga hastigheter? Skulle du använda ett litet antal långa pulser med långa pauser eller många mycket korta pulser med mycket korta pauser?

> 💁 Vissa sensorer använder också PWM för att omvandla analoga signaler till digitala signaler.

> 🎓 Du kan läsa mer om pulsbreddsmodulering på [Wikipedias sida om pulsbreddsmodulering](https://wikipedia.org/wiki/Pulse-width_modulation).

### Digitala ställdon

Digitala ställdon fungerar, precis som digitala sensorer, antingen i två lägen som styrs av en hög eller låg spänning, eller har en inbyggd DAC så att de kan omvandla en digital signal till en analog.

Ett enkelt digitalt ställdon är en LED. När en enhet skickar en digital signal med värdet 1 skickas en hög spänning som tänder LED-lampan. När en digital signal med värdet 0 skickas sjunker spänningen till 0 V och LED-lampan slocknar.

![En LED är släckt vid 0 volt och tänd vid 5 V](../../../../../translated_images/sv/led.ec6d94f66676a174.webp)

✅ Vilka andra enkla ställdon med två lägen kan du komma på? Ett exempel är en solenoid, som är en elektromagnet som kan aktiveras för att till exempel flytta en dörrregel och låsa/låsa upp en dörr.

Mer avancerade digitala ställdon, som skärmar, kräver att digitala data skickas i vissa format. De levereras vanligtvis med bibliotek som gör det enklare att skicka rätt data för att styra dem.

---

## 🚀 Utmaning

Utmaningen under de två senaste lektionerna var att lista så många IoT-enheter som möjligt som finns i ditt hem, din skola eller på din arbetsplats och avgöra om de är byggda kring mikrokontroller, enkortsdatorer eller kanske en blandning av båda.

Vilka sensorer och ställdon är anslutna till varje enhet du listade? Vad är syftet med varje sensor och varje ställdon som är anslutet till dessa enheter?

## Quiz efter föreläsningen

[Quiz efter föreläsningen](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/6)

## Repetition och självstudier

* Läs om elektricitet och kretsar på [ThingLearn](http://thinglearn.jenlooper.com/curriculum/).
* Läs om de olika typerna av temperatursensorer i [Seeed Studios guide till temperatursensorer](https://www.seeedstudio.com/blog/2019/10/14/temperature-sensors-for-arduino-projects/)
* Läs om LED-lampor på [Wikipedias LED-sida](https://wikipedia.org/wiki/Light-emitting_diode)

## Uppgift

[Undersök sensorer och ställdon](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfriskrivning**:
Detta dokument har översatts med hjälp av AI-översättningstjänsten [Co-op Translator](https://github.com/Azure/co-op-translator). Även om vi strävar efter noggrannhet, var vänlig notera att automatiska översättningar kan innehålla fel eller brister. Det ursprungliga dokumentet på dess modersmål bör betraktas som den auktoritativa källan. För kritisk information rekommenderas professionell mänsklig översättning. Vi ansvarar inte för några missförstånd eller feltolkningar som uppstår till följd av användningen av denna översättning.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->