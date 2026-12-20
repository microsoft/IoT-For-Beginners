# Känna igen tal med en IoT-enhet

![En översikt av lektionen i sketchnote-format](../../../../../translated_images/sv/lesson-21.e34de51354d6606f.webp)

> Sketchnote av [Nitya Narasimhan](https://github.com/nitya). Klicka på bilden för en större version.

Den här videon ger en översikt över Azures tal-tjänst, ett ämne som behandlas i den här lektionen:

[![Så här kommer du igång med din Speech-resurs i Cognitive Services från Microsoft Azures YouTube-kanal](https://img.youtube.com/vi/iW0Fw0l3mrA/0.jpg)](https://www.youtube.com/watch?v=iW0Fw0l3mrA)

> 🎥 Klicka på bilden ovan för att titta på en video

## Kunskapstest före lektionen

[Kunskapstest före lektionen](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/41)

## Introduktion

'Alexa, ställ in en timer på 12 minuter'

'Alexa, timerstatus'

'Alexa, ställ in en timer på 8 minuter som heter ångkoka broccoli'

Smarta enheter blir allt vanligare. Inte bara som smarta högtalare som HomePods, Echos och Google Homes, utan också inbyggda i våra telefoner, klockor och till och med armaturer och termostater.

> 💁 Jag har minst 19 enheter hemma med röstassistenter, och det är bara de jag känner till!

Röststyrning ökar tillgängligheten genom att personer med begränsad rörlighet kan interagera med enheter. Oavsett om det handlar om en permanent funktionsnedsättning, som att födas utan armar, eller tillfälliga funktionsnedsättningar, som brutna armar, eller om att ha händerna fulla med matkassar eller små barn, öppnar möjligheten att styra hemmet med rösten i stället för händerna upp en värld av möjligheter. Att ropa ”Hej Siri, stäng garageporten” samtidigt som man byter blöja på en bebis och hanterar ett bångstyrigt småbarn kan vara en liten men effektiv förbättring av livet.

En av de vanligaste användningarna av röstassistenter är att ställa in timers, särskilt kökstimers. Att kunna ställa in flera timers bara med rösten är till stor hjälp i köket – du behöver inte sluta knåda deg, röra i soppan eller tvätta bort dumplingsfyllning från händerna för att använda en fysisk timer.

I den här lektionen får du lära dig att bygga in röstigenkänning i IoT-enheter. Du får lära dig om mikrofoner som sensorer, hur du fångar upp ljud från en mikrofon som är ansluten till en IoT-enhet och hur du använder AI för att omvandla det som hörs till text. Under resten av det här projektet bygger du en smart kökstimer som kan ställa in timers med rösten på flera språk.

I den här lektionen går vi igenom:

* [Mikrofoner](#microphones)
* [Fånga upp ljud från din IoT-enhet](#capture-audio-from-your-iot-device)
* [Tal till text](#speech-to-text)
* [Omvandla tal till text](#convert-speech-to-text)

## Mikrofoner

Mikrofoner är analoga sensorer som omvandlar ljudvågor till elektriska signaler. Vibrationer i luften får delar av mikrofonen att röra sig en aning, vilket leder till små förändringar i de elektriska signalerna. Dessa förändringar förstärks sedan för att skapa en elektrisk utsignal.

### Mikrofontyper

Det finns flera olika typer av mikrofoner:

* Dynamiska – Dynamiska mikrofoner har en magnet fäst vid ett rörligt membran som rör sig i en trådspole och skapar en elektrisk ström. Det är motsatsen till de flesta högtalare, som använder en elektrisk ström för att flytta en magnet i en trådspole, vilket får ett membran att röra sig och skapa ljud. Det innebär att högtalare kan användas som dynamiska mikrofoner och dynamiska mikrofoner kan användas som högtalare. I enheter som intercomsystem, där en användare antingen lyssnar eller talar men inte gör båda samtidigt, kan en och samma enhet fungera både som högtalare och mikrofon.

    Dynamiska mikrofoner behöver ingen ström för att fungera; den elektriska signalen skapas helt och hållet av mikrofonen.

    ![Patti Smith sjunger i en Shure SM58 (dynamisk mikrofon av kardioidtyp) mikrofon](../../../../../translated_images/sv/dynamic-mic.8babac890a2d80df.webp)

* Bandmikrofoner – Bandmikrofoner liknar dynamiska mikrofoner, men har ett metallband i stället för ett membran. Bandet rör sig i ett magnetfält och genererar en elektrisk ström. Precis som dynamiska mikrofoner behöver bandmikrofoner ingen ström för att fungera.

    ![Edmund Lowe, amerikansk skådespelare, står vid en radiomikrofon (märkt med (NBC) Blue Network), håller ett manus, 1942](../../../../../translated_images/sv/ribbon-mic.eacc8e092c7441ca.webp)

* Kondensatormikrofoner – Kondensatormikrofoner har ett tunt metallmembran och en fast bakplatta av metall. Båda tillförs elektricitet, och när membranet vibrerar förändras den statiska laddningen mellan plattorna, vilket genererar en signal. Kondensatormikrofoner behöver ström för att fungera – det kallas *fantommatning*.

    ![Kondensatormikrofon med litet membran, C451B från AKG Acoustics](../../../../../translated_images/sv/condenser-mic.6f6ed5b76ca19e0e.webp)

* MEMS – Mikrofoner med mikroelektromekaniska system, eller MEMS, är mikrofoner på ett chip. De har ett tryckkänsligt membran som etsats in på ett kiselchip och fungerar på ett sätt som liknar en kondensatormikrofon. De här mikrofonerna kan vara mycket små och integreras i kretsar.

    ![En MEMS-mikrofon på ett kretskort](../../../../../translated_images/sv/mems-microphone.80574019e1f5e4d9.webp)

    På bilden ovan är chippet märkt **LEFT** en MEMS-mikrofon med ett pyttelitet membran som är mindre än en millimeter brett.

✅ Ta reda på mer: Vilka mikrofoner har du omkring dig – i datorn, telefonen, headsetet eller andra enheter? Vilken typ av mikrofoner är det?

### Digitalt ljud

Ljud är en analog signal som innehåller mycket detaljerad information. För att omvandla signalen till digital form måste ljudet samplas många tusen gånger per sekund.

> 🎓 Sampling innebär att ljudsignalen omvandlas till ett digitalt värde som motsvarar signalen vid en viss tidpunkt.

![Ett linjediagram som visar en signal med diskreta punkter vid fasta intervall](../../../../../translated_images/sv/sampling.6f4fadb3f2d9dfe7.webp)

Digitalt ljud samplas med pulskodmodulering, eller PCM. PCM innebär att signalens spänning läses av och att det närmaste diskreta värdet till den spänningen väljs utifrån en definierad storlek.

> 💁 Du kan tänka på PCM som sensormotsvarigheten till pulsbreddsmodulering, eller PWM (PWM behandlades i [lektion 3 i projektet Kom igång](../../../1-getting-started/lessons/3-sensors-and-actuators/README.md#pulse-width-modulation)). PCM innebär att en analog signal omvandlas till digital, medan PWM innebär att en digital signal omvandlas till analog.

De flesta musiktjänster för strömning erbjuder till exempel ljud med 16 eller 24 bitar. Det innebär att de omvandlar spänningen till ett värde som ryms i ett 16- eller 24-bitars heltal. Ljud med 16 bitar representerar värden mellan -32 768 och 32 767, medan 24 bitar ger intervallet −8 388 608 till 8 388 607. Ju fler bitar, desto närmare ligger samplingen det som våra öron faktiskt hör.

> 💁 Du kanske har hört talas om 8-bitarsljud, som ofta kallas LoFi. Det är ljud som samplas med endast 8 bitar, alltså från -128 till 127. Det första datorljudet var begränsat till 8 bitar på grund av hårdvarubegränsningar, så det förekommer ofta i retrospel.

De här samplen tas många tusen gånger per sekund, med väldefinierade samplingsfrekvenser som mäts i kHz (tusentals avläsningar per sekund). Musiktjänster för strömning använder 48 kHz för det mesta ljudet, men en del ”förlustfritt” ljud använder upp till 96 kHz eller till och med 192 kHz. Ju högre samplingsfrekvens, desto närmare kommer ljudet originalet, upp till en viss gräns. Det råder delade meningar om huruvida människor kan höra skillnad över 48 kHz.

✅ Ta reda på mer: Om du använder en musiktjänst för strömning, vilken samplingsfrekvens och samplingsstorlek använder den? Om du använder CD-skivor, vilken samplingsfrekvens och samplingsstorlek har CD-ljud?

Det finns flera olika format för ljuddata. Du har säkert hört talas om mp3-filer – ljuddata som komprimerats för att ta mindre plats utan att förlora kvalitet. Okkomprimerat ljud lagras ofta som en WAV-fil – en fil med 44 byte med rubrikinformation följda av råa ljuddata. Rubriken innehåller information som samplingsfrekvensen (till exempel 16000 för 16 kHz) och samplingsstorleken (16 för 16 bitar), samt antalet kanaler. Efter rubriken innehåller WAV-filen de råa ljuddata som samlats in.

> 🎓 Kanaler anger hur många olika ljudströmmar som ingår i ljudet. För stereoljud med vänster och höger kanal finns det till exempel 2 kanaler. För 7.1-surroundljud i ett hemmabiosystem blir det 8 kanaler.

### Ljuddatans storlek

Ljuddata tar relativt mycket plats. Om man till exempel spelar in okomprimerat ljud med 16 bitar vid 16 kHz (en tillräckligt bra frekvens för att använda med en tal-till-text-modell), krävs 32 kB data för varje sekund ljud:

* 16 bitar innebär 2 byte per sampel (1 byte är 8 bitar).
* 16 kHz är 16 000 sampel per sekund.
* 16 000 x 2 byte = 32 000 byte per sekund.

Det här låter som en liten mängd data, men om du använder en mikrokontroller med begränsat minne kan det vara mycket. Wio Terminal har till exempel 192 kB minne, som dessutom ska rymma programkod och variabler. Även om programkoden var mycket liten skulle du inte kunna spela in mer än 5 sekunder ljud.

Mikrokontroller kan använda extra lagring, till exempel SD-kort eller flashminne. När du bygger en IoT-enhet som spelar in ljud måste du se till att det inte bara finns extra lagringsutrymme, utan också att koden skriver ljudet från mikrofonen direkt till lagringsutrymmet. När ljudet skickas till molnet strömmar du det från lagringsutrymmet till webbförfrågan. På så sätt undviker du att minnet tar slut när du försöker hålla hela ljuddatablocket i minnet samtidigt.

## Fånga upp ljud från din IoT-enhet

Du kan ansluta en mikrofon till din IoT-enhet för att spela in ljud som sedan kan omvandlas till text. Du kan även ansluta högtalare för att spela upp ljud. I senare lektioner används de för att ge ljudåterkoppling, men det är bra att installera högtalarna redan nu för att testa mikrofonen.

### Uppgift – konfigurera mikrofonen och högtalarna

Följ den relevanta guiden för att konfigurera mikrofonen och högtalarna för din IoT-enhet:

* [Arduino – Wio Terminal](wio-terminal-microphone.md)
* [Enkortsdator – Raspberry Pi](pi-microphone.md)
* [Enkortsdator – virtuell enhet](virtual-device-microphone.md)

### Uppgift – spela in ljud

Följ den relevanta guiden för att spela in ljud på din IoT-enhet:

* [Arduino – Wio Terminal](wio-terminal-audio.md)
* [Enkortsdator – Raspberry Pi](pi-audio.md)
* [Enkortsdator – virtuell enhet](virtual-device-audio.md)

## Tal till text

Tal till text, eller taligenkänning, innebär att AI används för att omvandla ord i en ljudsignal till text.

### Taligenkänningsmodeller

För att omvandla tal till text grupperas samplen från ljudsignalen och matas in i en maskininlärningsmodell som bygger på ett återkommande neuralt nätverk (RNN). Det här är en typ av maskininlärningsmodell som kan använda tidigare data för att fatta beslut om inkommande data. RNN-nätverket skulle till exempel kunna identifiera ett block med ljudsamplar som ljudet ”Hej”, och när det tar emot ytterligare ett block som det tror låter som ”då”, kan det kombinera det med det föregående ljudet, komma fram till att ”hejdå” är ett giltigt ord och välja det som resultat.

ML-modeller tar alltid emot data av samma storlek. Bildklassificeraren som du byggde i en tidigare lektion ändrar storlek på bilderna till en fast storlek och bearbetar dem. Talmodeller fungerar på samma sätt och måste bearbeta ljudblock med fast storlek. Talmodellerna måste kunna kombinera resultaten från flera förutsägelser för att få fram svaret, så att de kan skilja mellan ”hej” och ”hejdå”, eller ”flock” och ”floccinaucinihilipilification”.

Talmodeller är också tillräckligt avancerade för att förstå sammanhang och kan korrigera orden de identifierar när fler ljud bearbetas. Om du till exempel säger ”I went to the shops to get two bananas and an apple too” använder du tre ord som låter likadant men stavas olika – to, two och too. Talmodeller kan förstå sammanhanget och välja rätt stavning av ordet.

> 💁 Vissa taltjänster kan anpassas så att de fungerar bättre i bullriga miljöer, som fabriker, eller med branschspecifika ord, som kemikalienamn. Anpassningen tränas med exempel på ljud och tillhörande transkriptioner, och använder överföringsinlärning på samma sätt som när du tränade en bildklassificerare med bara några få bilder i en tidigare lektion.

### Integritet

När tal till text används i en konsumentinriktad IoT-enhet är integriteten oerhört viktig. Enheterna lyssnar hela tiden på ljud, så som konsument vill du inte att allt du säger skickas till molnet och omvandlas till text. Det använder inte bara mycket internetbandbredd, utan har också stora konsekvenser för integriteten, särskilt när vissa tillverkare av smarta enheter slumpmässigt väljer ut ljud för att [människor ska kontrollera det mot den genererade texten och hjälpa till att förbättra modellen](https://www.theverge.com/2019/4/10/18305378/amazon-alexa-ai-voice-assistant-annotation-listen-private-recordings).

Du vill bara att din smarta enhet ska skicka ljud till molnet för bearbetning när du använder den, inte när den hör ljud i hemmet – ljud som kan innehålla privata möten eller intima stunder. De flesta smarta enheter fungerar med ett *aktiveringsord*, en nyckelfras som ”Alexa”, ”Hej Siri” eller ”OK Google” som får enheten att ”vakna” och lyssna på det du säger tills den upptäcker en paus i talet, vilket visar att du har pratat färdigt med enheten.

> Detektering av aktiveringsord kallas också *nyckelordsdetektering* eller *igenkänning av nyckelord*.

Dessa aktiveringsord detekteras på enheten, inte i molnet. De här smarta enheterna har små AI-modeller som körs på enheten och lyssnar efter aktiveringsordet. När det detekteras börjar de strömma ljudet till molnet för igenkänning. Modellerna är mycket specialiserade och lyssnar bara efter aktiveringsordet.

> 💁 Vissa teknikföretag lägger till fler sekretessfunktioner i sina enheter och utför en del av tal-till-text-konverteringen på enheten. Apple har meddelat att de som en del av sina uppdateringar för iOS och macOS från 2021 kommer att stödja tal-till-text-konvertering på enheten och kunna hantera många förfrågningar utan att behöva använda molnet. Detta är möjligt tack vare kraftfulla processorer i deras enheter som kan köra ML-modeller.

✅ Vilka konsekvenser för integritet och etik tycker du att det får att lagra ljudet som skickas till molnet? Bör ljudet lagras, och i så fall hur? Tycker du att det är en bra kompromiss att använda inspelningar för brottsbekämpning, trots förlusten av integritet?

Detektering av aktiveringsord använder vanligtvis en teknik som kallas TinyML, där ML-modeller omvandlas så att de kan köras på mikrokontroller. Modellerna är små och förbrukar mycket lite ström när de körs.

För att slippa komplexiteten med att träna och använda en modell för aktiveringsord kommer den smarta timer som du bygger i den här lektionen att använda en knapp för att aktivera taligenkänning.

> 💁 Om du vill prova att skapa en modell för detektering av aktiveringsord som körs på Wio Terminal eller Raspberry Pi kan du ta en titt på den här [handledningen från Edge Impulse om hur du får enheten att reagera på din röst](https://docs.edgeimpulse.com/docs/responding-to-your-voice). Om du vill använda datorn för detta kan du prova [snabbstartsguiden Kom igång med anpassade nyckelord i Microsofts dokumentation](https://docs.microsoft.com/azure/cognitive-services/speech-service/keyword-recognition-overview?WT.mc_id=academic-17441-jabenn).

## Konvertera tal till text

![Logotyp för Speech Services](../../../../../translated_images/sv/azure-speech-logo.a1f08c4befb0159f.webp)

Precis som med bildklassificering i ett tidigare projekt finns det färdigbyggda AI-tjänster som kan ta emot tal som en ljudfil och konvertera det till text. En sådan tjänst är Speech Service, som ingår i Cognitive Services och består av färdigbyggda AI-tjänster som du kan använda i dina appar.

### Uppgift – konfigurera en AI-resurs för tal

1. Skapa en resursgrupp för det här projektet med namnet `smart-timer`

1. Använd följande kommando för att skapa en kostnadsfri talresurs:

    ```sh
    az cognitiveservices account create --name smart-timer \
                                        --resource-group smart-timer \
                                        --kind SpeechServices \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    Ersätt `<location>` med den plats som du använde när du skapade resursgruppen.

1. Du behöver en API-nyckel för att komma åt talresursen från koden. Kör följande kommando för att hämta nyckeln:

    ```sh
    az cognitiveservices account keys list --name smart-timer \
                                           --resource-group smart-timer \
                                           --output table
    ```

    Kopiera en av nycklarna.

### Uppgift – konvertera tal till text

Följ den relevanta guiden för att konvertera tal till text på din IoT-enhet:

* [Arduino – Wio Terminal](wio-terminal-speech-to-text.md)
* [Enkortsdator – Raspberry Pi](pi-speech-to-text.md)
* [Enkortsdator – virtuell enhet](virtual-device-speech-to-text.md)

---

## 🚀 Utmaning

Taligenkänning har funnits länge och förbättras ständigt. Undersök de aktuella möjligheterna och jämför hur de har utvecklats över tid, bland annat hur träffsäkra maskinella transkriptioner är jämfört med mänskliga transkriptioner.

Vad tror du väntar taligenkänning i framtiden?

## Quiz efter lektionen

[Quiz efter lektionen](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/42)

## Repetition och självstudier

* Läs om de olika mikrofontyperna och hur de fungerar i artikeln [Vad är skillnaden mellan dynamiska mikrofoner och kondensatormikrofoner? på Musician's HQ](https://musicianshq.com/whats-the-difference-between-dynamic-and-condenser-microphones/).
* Läs mer om taligenkänningstjänsten i Cognitive Services i [dokumentationen för Speech Service på Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/?WT.mc_id=academic-17441-jabenn)
* Läs om nyckelordsdetektering i [dokumentationen om igenkänning av nyckelord på Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/keyword-recognition-overview?WT.mc_id=academic-17441-jabenn)

## Uppgift

[](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfriskrivning**:
Detta dokument har översatts med hjälp av AI-översättningstjänsten [Co-op Translator](https://github.com/Azure/co-op-translator). Även om vi strävar efter noggrannhet, var vänlig notera att automatiska översättningar kan innehålla fel eller brister. Det ursprungliga dokumentet på dess modersmål bör betraktas som den auktoritativa källan. För kritisk information rekommenderas professionell mänsklig översättning. Vi ansvarar inte för några missförstånd eller feltolkningar som uppstår till följd av användningen av denna översättning.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->