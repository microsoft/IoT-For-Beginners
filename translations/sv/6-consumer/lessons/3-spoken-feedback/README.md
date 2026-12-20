# Ställ in en timer och ge talad återkoppling

![En sketchnoteöversikt över den här lektionen](../../../../../translated_images/sv/lesson-23.f38483e1d4df4828.webp)

> Sketchnote av [Nitya Narasimhan](https://github.com/nitya). Klicka på bilden för en större version.

## Förhandsquiz

[Förhandsquiz](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/45)

## Introduktion

Smarta assistenter är inte kommunikationsenheter som bara fungerar åt ett håll. Du pratar med dem och de svarar:

”Alexa, ställ in en timer på 3 minuter”

”Okej, timern är inställd på 3 minuter”

Under de två senaste lektionerna lärde du dig att omvandla tal till text och sedan extrahera en begäran om att ställa in en timer från texten. I den här lektionen får du lära dig hur du ställer in timern på IoT-enheten, svarar användaren med talade ord som bekräftar timern och meddelar användaren när tiden har gått ut.

I den här lektionen går vi igenom:

* [Text till tal](#text-to-speech)
* [Ställa in timern](#set-the-timer)
* [Omvandla text till tal](#convert-text-to-speech)

## Text till tal

Text till tal är, precis som namnet antyder, processen att omvandla text till ljud som innehåller texten som talade ord. Grundprincipen är att dela upp orden i texten i deras beståndsdelar, ljuden (som kallas fonem), och sammanfoga ljud för dessa ljud, antingen med förinspelat ljud eller ljud som genererats av AI-modeller.

![De tre stegen i typiska text-till-tal-system](../../../../../translated_images/sv/tts-overview.193843cf3f5ee09f.webp)

Text-till-tal-system har vanligtvis tre steg:

* Textanalys
* Språklig analys
* Generering av vågform

### Textanalys

Textanalys innebär att ta den angivna texten och omvandla den till ord som kan användas för att generera tal. Om du till exempel omvandlar ”Hello world” behövs ingen textanalys; de två orden kan omvandlas till tal. Om du däremot har ”1234” kan det behöva omvandlas antingen till orden ”One thousand, two hundred thirty four” eller ”One, two, three, four”, beroende på sammanhanget. I ”I have 1234 apples” skulle det bli ”One thousand, two hundred thirty four”, men i ”The child counted 1234” skulle det bli ”One, two, three, four”.

Orden som skapas varierar inte bara mellan olika språk, utan även mellan olika regionala varianter av samma språk. Till exempel heter 120 ”One hundred twenty” på amerikansk engelska och ”One hundred and twenty” på brittisk engelska, där ”and” används efter hundratalet.

✅ Några andra exempel som kräver textanalys är ”in” som kortform för inch och ”st” som kortform för saint och street. Kan du komma på andra exempel på ord i ditt språk som är tvetydiga utan sammanhang?

När orden har fastställts skickas de vidare för språklig analys.

### Språklig analys

Språklig analys delar upp orden i fonem. Fonem bygger inte bara på bokstäverna som används, utan också på de andra bokstäverna i ordet. I engelska låter till exempel ”a” olika i ”car” och ”care”. Engelskan har 44 olika fonem för alfabetets 26 bokstäver, och vissa delas av flera bokstäver, till exempel samma fonem i början av ”circle” och ”serpent”.

✅ Ta reda på: Vilka fonem finns i ditt språk?

När orden har omvandlats till fonem behöver dessa fonem kompletteras med ytterligare data för att hantera intonation och anpassa tonhöjd eller varaktighet efter sammanhanget. Ett exempel på engelska är att tonhöjden kan höjas för att omvandla en mening till en fråga. En höjd ton på det sista ordet antyder att det är en fråga.

Till exempel är meningen ”You have an apple” ett påstående om att du har ett äpple. Om tonhöjden stiger i slutet, särskilt på ordet ”apple”, blir det frågan ”You have an apple?”, där man frågar om du har ett äpple. Den språkliga analysen måste använda frågetecknet i slutet för att avgöra att tonhöjden ska höjas.

När fonemen har genererats kan de skickas vidare för generering av vågform, så att ljudutdata skapas.

### Generering av vågform

De första elektroniska text-till-tal-systemen använde enskilda ljudinspelningar för varje fonem, vilket gav mycket monotona, robotliknande röster. Den språkliga analysen genererade fonem, som sedan hämtades från en ljuddatabas och fogades samman för att skapa ljudet.

✅ Ta reda på: Hitta några ljudinspelningar från tidiga talsyntessystem. Jämför dem med modern talsyntes, till exempel den som används i smarta assistenter.

Modernare generering av vågformer använder ML-modeller som byggts med djupinlärning (mycket stora neurala nätverk som fungerar på ett sätt som liknar nervcellerna i hjärnan) för att skapa röster som låter mer naturliga och inte går att skilja från människors röster.

> 💁 Vissa av dessa ML-modeller kan tränas om med hjälp av överföringsinlärning så att de låter som verkliga personer. Det innebär att det inte längre är en bra idé att använda rösten som ett säkerhetssystem, något som banker i allt större utsträckning försöker göra, eftersom vem som helst med några minuters inspelning av din röst kan imitera dig.

Dessa stora ML-modeller tränas för att kombinera alla tre stegen i talsyntes från början till slut.

## Ställ in timern

För att ställa in timern måste IoT-enheten anropa REST-slutpunkten som du skapade med serverlös kod och sedan använda antalet sekunder som returneras för att ställa in en timer.

### Uppgift – anropa den serverlösa funktionen för att hämta timertiden

Följ den relevanta guiden för att anropa REST-slutpunkten från IoT-enheten och ställa in en timer på önskad tid:

* [Arduino – Wio Terminal](wio-terminal-set-timer.md)
* [Enkorts­dator – Raspberry Pi/Virtuell IoT-enhet](single-board-computer-set-timer.md)

## Omvandla text till tal

Samma tal-tjänst som du använde för att omvandla tal till text kan användas för att omvandla text tillbaka till tal. Talet kan spelas upp via en högtalare på IoT-enheten. Texten som ska omvandlas skickas till tal-tjänsten tillsammans med vilken typ av ljud som krävs (till exempel samplingsfrekvensen), och binärdata som innehåller ljudet returneras.

När du skickar den här begäran använder du *Speech Synthesis Markup Language* (SSML), ett XML-baserat märkspråk för talsyntesprogram. Det anger inte bara texten som ska omvandlas, utan även textens språk och vilken röst som ska användas. Det kan även användas för att ange hastighet, volym och tonhöjd för vissa eller alla ord i texten.

Till exempel anger den här SSML-koden en begäran om att omvandla texten ”Your 3 minute 5 second time has been set” till tal med en brittisk engelskspråkig röst som heter `en-GB-MiaNeural`

```xml
<speak version='1.0' xml:lang='en-GB'>
    <voice xml:lang='en-GB' name='en-GB-MiaNeural'>
        Your 3 minute 5 second time has been set
    </voice>
</speak>
```

> 💁 De flesta text-till-tal-system har flera röster för olika språk, med relevanta accenter, till exempel en brittisk engelskspråkig röst med brittisk accent och en nyzeeländsk engelskspråkig röst med nyzeeländsk accent.

### Uppgift – omvandla text till tal

Följ den relevanta guiden för att omvandla text till tal med IoT-enheten:

* [Arduino – Wio Terminal](wio-terminal-text-to-speech.md)
* [Enkorts­dator – Raspberry Pi](pi-text-to-speech.md)
* [Enkorts­dator – virtuell enhet](virtual-device-text-to-speech.md)

---

## 🚀 Utmaning

SSML innehåller sätt att ändra hur ord uttalas, till exempel genom att betona vissa ord, lägga in pauser eller ändra tonhöjden. Prova några av dessa möjligheter genom att skicka olika SSML-kod från IoT-enheten och jämföra resultatet. Du kan läsa mer om SSML, bland annat hur du ändrar hur ord uttalas, i [Speech Synthesis Markup Language (SSML) specifikationen version 1.1 från World Wide Web Consortium](https://www.w3.org/TR/speech-synthesis11/).

## Efterhandsquiz

[Efterhandsquiz](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/46)

## Repetition och självstudier

* Läs mer om talsyntes på [Wikipedia-sidan om talsyntes](https://wikipedia.org/wiki/Speech_synthesis)
* Läs mer om hur brottslingar använder talsyntes för att stjäla på [BBC News-artikeln om hur falska röster ”hjälper cyberbrottslingar att stjäla pengar”](https://www.bbc.com/news/technology-48908736)
* Läs mer om riskerna för röstskådespelare med syntetiska versioner av deras röster i [Vice-artikeln om hur den här TikTok-rättegången belyser hur AI kör över röstskådespelare](https://www.vice.com/en/article/z3xqwj/this-tiktok-lawsuit-is-highlighting-how-ai-is-screwing-over-voice-actors)

## Uppgift

[Avbryt timern](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfriskrivning**:
Detta dokument har översatts med hjälp av AI-översättningstjänsten [Co-op Translator](https://github.com/Azure/co-op-translator). Även om vi strävar efter noggrannhet, var vänlig notera att automatiska översättningar kan innehålla fel eller brister. Det ursprungliga dokumentet på dess modersmål bör betraktas som den auktoritativa källan. För kritisk information rekommenderas professionell mänsklig översättning. Vi ansvarar inte för några missförstånd eller feltolkningar som uppstår till följd av användningen av denna översättning.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->