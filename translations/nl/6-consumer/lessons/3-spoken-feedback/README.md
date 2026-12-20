# Stel een timer in en geef gesproken feedback

![Een sketchnote-overzicht van deze les](../../../../../translated_images/nl/lesson-23.f38483e1d4df4828.webp)

> Sketchnote door [Nitya Narasimhan](https://github.com/nitya). Klik op de afbeelding voor een grotere versie.

## Quiz voorafgaand aan de les

[Quiz voorafgaand aan de les](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/45)

## Inleiding

Slimme assistenten zijn geen apparaten voor eenrichtingscommunicatie. Je spreekt tegen ze en ze reageren:

"Alexa, stel een timer van 3 minuten in"

"Oké, je timer is ingesteld op 3 minuten"

In de afgelopen 2 lessen heb je geleerd hoe je spraak omzet in tekst en vervolgens uit die tekst een verzoek haalt om een timer in te stellen. In deze les leer je hoe je de timer instelt op het IoT-apparaat, hoe je de gebruiker met gesproken woorden bevestigt dat de timer is ingesteld en hoe je diegene waarschuwt wanneer de timer is afgelopen.

In deze les behandelen we:

* [Tekst-naar-spraak](#text-to-speech)
* [De timer instellen](#set-the-timer)
* [Tekst omzetten naar spraak](#convert-text-to-speech)

## Tekst-naar-spraak

Tekst-naar-spraak is, zoals de naam al aangeeft, het proces waarbij tekst wordt omgezet in audio waarin de tekst als gesproken woorden te horen is. Het basisprincipe is om de woorden in de tekst op te splitsen in de afzonderlijke klanken (die fonemen worden genoemd), en audio voor die klanken aan elkaar te plakken, met behulp van vooraf opgenomen audio of audio die door AI-modellen is gegenereerd.

![De drie fasen van gebruikelijke tekst-naar-spraaksystemen](../../../../../translated_images/nl/tts-overview.193843cf3f5ee09f.webp)

Tekst-naar-spraaksystemen bestaan doorgaans uit 3 fasen:

* Tekstanalyse
* Taalkundige analyse
* Golfvormgeneratie

### Tekstanalyse

Bij tekstanalyse wordt de aangeleverde tekst omgezet in woorden die kunnen worden gebruikt om spraak te genereren. Als je bijvoorbeeld "Hello world" omzet, is er geen tekstanalyse nodig: de twee woorden kunnen direct worden omgezet in spraak. Als je echter "1234" hebt, moet dit mogelijk worden omgezet in de woorden "One thousand, two hundred thirty four" of "One, two, three, four", afhankelijk van de context. Bij "I have 1234 apples" wordt het "One thousand, two hundred thirty four", maar bij "The child counted 1234" wordt het "One, two, three, four".

De woorden die worden gevormd, verschillen niet alleen per taal, maar ook per regio waarin die taal wordt gesproken. In Amerikaans Engels is 120 bijvoorbeeld "One hundred twenty", terwijl het in Brits Engels "One hundred and twenty" is, met "and" na de honderdtallen.

✅ Enkele andere voorbeelden die tekstanalyse vereisen, zijn "in" als afkorting van inch en "st" als afkorting van saint en street. Kun je in jouw taal andere voorbeelden bedenken van woorden die zonder context dubbelzinnig zijn?

Zodra de woorden zijn bepaald, worden ze doorgestuurd voor taalkundige analyse.

### Taalkundige analyse

Bij taalkundige analyse worden de woorden opgesplitst in fonemen. Fonemen zijn niet alleen gebaseerd op de gebruikte letters, maar ook op de andere letters in het woord. In het Engels klinkt de 'a' in 'car' bijvoorbeeld anders dan in 'care'. Het Engels heeft 44 verschillende fonemen voor de 26 letters van het alfabet; sommige letters delen een foneem, zoals het foneem aan het begin van 'circle' en 'serpent'.

✅ Doe wat onderzoek: wat zijn de fonemen in jouw taal?

Zodra de woorden zijn omgezet in fonemen, hebben deze fonemen aanvullende gegevens nodig om de intonatie te bepalen, waarbij toonhoogte of duur afhankelijk van de context wordt aangepast. In het Engels kan een stijgende toonhoogte bijvoorbeeld worden gebruikt om van een zin een vraag te maken; een hogere toonhoogte bij het laatste woord duidt op een vraag.

De zin "You have an apple" is bijvoorbeeld een mededeling dat je een appel hebt. Als de toonhoogte aan het einde stijgt en bij het woord apple hoger wordt, verandert de zin in de vraag "You have an apple?", waarmee wordt gevraagd of je een appel hebt. De taalkundige analyse moet het vraagteken aan het einde gebruiken om te bepalen dat de toonhoogte moet stijgen.

Zodra de fonemen zijn gegenereerd, kunnen ze worden doorgestuurd voor golfvormgeneratie om de audio-uitvoer te produceren.

### Golfvormgeneratie

De eerste elektronische tekst-naar-spraaksystemen gebruikten afzonderlijke audio-opnamen voor elk foneem, wat leidde tot zeer monotone, robotachtig klinkende stemmen. De taalkundige analyse leverde fonemen op, die vervolgens uit een geluidsdatabase werden geladen en aan elkaar geplakt om audio te maken.

✅ Doe wat onderzoek: zoek audio-opnamen van vroege spraaksynthesesystemen. Vergelijk die met moderne spraaksynthese, zoals die in slimme assistenten wordt gebruikt.

Bij modernere golfvormgeneratie worden ML-modellen gebruikt die zijn gebouwd met deep learning (zeer grote neurale netwerken die op een vergelijkbare manier werken als neuronen in de hersenen) om natuurlijker klinkende stemmen te produceren die niet van menselijke stemmen te onderscheiden zijn.

> 💁 Sommige van deze ML-modellen kunnen met transfer learning opnieuw worden getraind om als echte mensen te klinken. Dat betekent dat stem als beveiligingssysteem geen goed idee meer is — iets wat banken steeds vaker proberen toe te passen — omdat iedereen met een opname van een paar minuten van je stem zich als jou kan voordoen.

Deze grote ML-modellen worden getraind om alle drie de stappen te combineren in end-to-end spraaksynthesizers.

## De timer instellen

Om de timer in te stellen, moet je IoT-apparaat het REST-eindpunt aanroepen dat je met serverless code hebt gemaakt en vervolgens het verkregen aantal seconden gebruiken om een timer in te stellen.

### Opdracht - de serverless functie aanroepen om de timerduur op te halen

Volg de relevante handleiding om het REST-eindpunt vanaf je IoT-apparaat aan te roepen en een timer voor de benodigde tijd in te stellen:

* [Arduino - Wio Terminal](wio-terminal-set-timer.md)
* [Computer met één printplaat - Raspberry Pi/Virtueel IoT-apparaat](single-board-computer-set-timer.md)

## Tekst omzetten naar spraak

Dezelfde spraakservice die je hebt gebruikt om spraak naar tekst om te zetten, kan ook worden gebruikt om tekst weer naar spraak om te zetten. Die spraak kan vervolgens via een luidspreker op je IoT-apparaat worden afgespeeld. De om te zetten tekst wordt samen met het gewenste type audio naar de spraakservice gestuurd (zoals de samplefrequentie), waarna binaire gegevens met de audio worden teruggestuurd.

Wanneer je dit verzoek verstuurt, gebruik je *Speech Synthesis Markup Language* (SSML), een op XML gebaseerde opmaaktaal voor spraaksynthesetoepassingen. Hiermee bepaal je niet alleen de tekst die moet worden omgezet, maar ook de taal van de tekst en de te gebruiken stem. Je kunt er zelfs de snelheid, het volume en de toonhoogte van sommige of alle woorden in de tekst mee instellen.

In dit voorbeeld definieert deze SSML een verzoek om de tekst "Your 3 minute 5 second time has been set" om te zetten naar spraak met een Brits-Engelse stem genaamd `en-GB-MiaNeural`

```xml
<speak version='1.0' xml:lang='en-GB'>
    <voice xml:lang='en-GB' name='en-GB-MiaNeural'>
        Your 3 minute 5 second time has been set
    </voice>
</speak>
```

> 💁 De meeste tekst-naar-spraaksystemen hebben meerdere stemmen voor verschillende talen, met bijbehorende accenten, zoals een Brits-Engelse stem met een Engels accent en een Nieuw-Zeelands-Engelse stem met een Nieuw-Zeelands accent.

### Opdracht - tekst omzetten naar spraak

Volg de relevante handleiding om met je IoT-apparaat tekst om te zetten naar spraak:

* [Arduino - Wio Terminal](wio-terminal-text-to-speech.md)
* [Computer met één printplaat - Raspberry Pi](pi-text-to-speech.md)
* [Computer met één printplaat - virtueel apparaat](virtual-device-text-to-speech.md)

---

## 🚀 Uitdaging

Met SSML kun je veranderen hoe woorden worden uitgesproken, bijvoorbeeld door bepaalde woorden te benadrukken, pauzes toe te voegen of de toonhoogte te veranderen. Probeer dit eens uit door verschillende SSML-verzoeken vanaf je IoT-apparaat te versturen en de uitvoer te vergelijken. Meer over SSML en over hoe je de uitspraak van woorden kunt aanpassen, lees je in de [Speech Synthesis Markup Language (SSML) specificatie versie 1.1 van het World Wide Web Consortium](https://www.w3.org/TR/speech-synthesis11/).

## Quiz na afloop van de les

[Quiz na afloop van de les](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/46)

## Herhaling en zelfstudie

* Lees meer over spraaksynthese op de [Wikipedia-pagina over spraaksynthese](https://wikipedia.org/wiki/Speech_synthesis)
* Lees meer over manieren waarop criminelen spraaksynthese gebruiken om geld te stelen in het [BBC News-artikel 'fake voices help cyber crooks steal cash'](https://www.bbc.com/news/technology-48908736)
* Lees meer over de risico's voor stemacteurs van gesynthetiseerde versies van hun stemmen in het [Vice-artikel 'this TikTok lawsuit is highlighting how AI is screwing over voice actors'](https://www.vice.com/en/article/z3xqwj/this-tiktok-lawsuit-is-highlighting-how-ai-is-screwing-over-voice-actors)

## Opdracht

[De timer annuleren](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dit document is vertaald met behulp van de AI vertaaldienst [Co-op Translator](https://github.com/Azure/co-op-translator). Hoewel we streven naar nauwkeurigheid, dient u er rekening mee te houden dat geautomatiseerde vertalingen fouten of onnauwkeurigheden kunnen bevatten. Het originele document in de oorspronkelijke taal moet worden beschouwd als de gezaghebbende bron. Voor kritieke informatie wordt professionele menselijke vertaling aanbevolen. Wij zijn niet aansprakelijk voor eventuele misverstanden of verkeerde interpretaties die voortvloeien uit het gebruik van deze vertaling.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->