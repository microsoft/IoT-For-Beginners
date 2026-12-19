# Indstil en timer, og giv talebesked

![En sketchnote-oversigt over denne lektion](../../../../../translated_images/da/lesson-23.f38483e1d4df4828.webp)

> Sketchnote af [Nitya Narasimhan](https://github.com/nitya). Klik på billedet for at se en større version.

## Quiz før lektionen

[Quiz før lektionen](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/45)

## Introduktion

Smarte assistenter er ikke envejskommunikationsenheder. Du taler til dem, og de svarer:

"Alexa, indstil en timer på 3 minutter"

"Okay, din timer er indstillet til 3 minutter"

I de sidste 2 lektioner lærte du at omdanne tale til tekst og derefter udtrække en anmodning om at indstille en timer fra teksten. I denne lektion lærer du at indstille timeren på IoT-enheden, svare brugeren med talte ord, der bekræfter timeren, og give brugeren besked, når tiden er gået.

I denne lektion gennemgår vi:

* [Tekst til tale](#text-to-speech)
* [Indstil timeren](#set-the-timer)
* [Konvertér tekst til tale](#convert-text-to-speech)

## Tekst til tale

Tekst til tale er, som navnet antyder, processen med at konvertere tekst til lyd, der indeholder teksten som talte ord. Det grundlæggende princip er at opdele ordene i teksten i deres bestanddele af lyde (kendt som fonemer), og sammensætte lyd for disse lyde, enten ved hjælp af forudindspillet lyd eller lyd genereret af AI-modeller.

![De tre trin i typiske tekst-til-tale-systemer](../../../../../translated_images/da/tts-overview.193843cf3f5ee09f.webp)

Tekst-til-tale-systemer har typisk 3 trin:

* Tekstanalyse
* Sproglig analyse
* Bølgeformgenerering

### Tekstanalyse

Tekstanalyse indebærer, at den angivne tekst omdannes til ord, der kan bruges til at generere tale. Hvis du for eksempel konverterer "Hello world", er der ikke behov for tekstanalyse, da de to ord kan konverteres til tale. Hvis du derimod har "1234", skal det muligvis omdannes enten til ordene "One thousand, two hundred thirty four" eller "One, two, three, four" afhængigt af konteksten. I "I have 1234 apples" ville det være "One thousand, two hundred thirty four", men i "The child counted 1234" ville det være "One, two, three, four".

Ordene, der dannes, varierer ikke kun efter sproget, men også efter sprogets regionale variant. På amerikansk engelsk hedder 120 for eksempel "One hundred twenty", mens det på britisk engelsk hedder "One hundred and twenty", hvor "and" bruges efter hundredetallet.

✅ Andre eksempler, der kræver tekstanalyse, er "in" som en forkortelse for inch og "st" som en forkortelse for saint og street. Kan du komme i tanke om andre ord på dit sprog, der er tvetydige uden kontekst?

Når ordene er blevet fastlagt, sendes de videre til sproglig analyse.

### Sproglig analyse

Sproglig analyse opdeler ordene i fonemer. Fonemer afhænger ikke kun af de anvendte bogstaver, men også af de øvrige bogstaver i ordet. På engelsk er 'a'-lyden i 'car' og 'care' for eksempel forskellig. Det engelske sprog har 44 forskellige fonemer for alfabetets 26 bogstaver, hvoraf nogle deles af forskellige bogstaver, såsom det samme fonem i begyndelsen af 'circle' og 'serpent'.

✅ Undersøg det: Hvilke fonemer findes der i dit sprog?

Når ordene er konverteret til fonemer, skal disse fonemer have yderligere data, der understøtter intonation og justering af tonehøjde eller varighed afhængigt af konteksten. På engelsk kan en stigende tonehøjde for eksempel bruges til at omdanne en sætning til et spørgsmål; en højere tonehøjde på det sidste ord antyder et spørgsmål.

Sætningen "You have an apple" er for eksempel en konstatering af, at du har et æble. Hvis tonehøjden stiger til sidst, så den øges på ordet apple, bliver sætningen til spørgsmålet "You have an apple?", der spørger, om du har et æble. Den sproglige analyse skal bruge spørgsmålstegnet til sidst til at afgøre, at tonehøjden skal øges.

Når fonemerne er blevet genereret, kan de sendes videre til bølgeformgenerering for at producere lydoutputtet.

### Bølgeformgenerering

De første elektroniske tekst-til-tale-systemer brugte enkeltstående lydoptagelser for hvert fonem, hvilket resulterede i meget monotone, robotagtige stemmer. Den sproglige analyse genererede fonemer, som blev hentet fra en lyddatabase og sat sammen til lyd.

✅ Undersøg det: Find nogle lydoptagelser fra tidlige talesyntesesystemer. Sammenlign dem med moderne talesyntese, såsom den, der bruges i smarte assistenter.

Mere moderne bølgeformgenerering bruger ML-modeller, der er bygget ved hjælp af deep learning (meget store neurale netværk, der fungerer på en måde, som minder om neuroner i hjernen) for at skabe mere naturligt klingende stemmer, der ikke kan skelnes fra menneskestemmer.

> 💁 Nogle af disse ML-modeller kan genoplæres ved hjælp af transfer learning, så de lyder som rigtige mennesker. Det betyder, at det ikke længere er en god idé at bruge stemmen som sikkerhedssystem, hvilket banker i stigende grad forsøger, da enhver med en optagelse af et par minutters af din stemme kan efterligne dig.

Disse store ML-modeller trænes til at kombinere alle tre trin i talesyntese fra start til slut.

## Indstil timeren

For at indstille timeren skal din IoT-enhed kalde det REST-endpoint, du oprettede med serverløs kode, og derefter bruge det returnerede antal sekunder til at indstille en timer.

### Opgave – kald den serverløse funktion for at hente timerens varighed

Følg den relevante vejledning for at kalde REST-endpointet fra din IoT-enhed og indstille en timer til den ønskede varighed:

* [Arduino – Wio Terminal](wio-terminal-set-timer.md)
* [Enkeltkortscomputer – Raspberry Pi/Virtuel IoT-enhed](single-board-computer-set-timer.md)

## Konvertér tekst til tale

Den samme taletjeneste, som du brugte til at konvertere tale til tekst, kan bruges til at konvertere tekst tilbage til tale, som kan afspilles gennem en højttaler på din IoT-enhed. Teksten, der skal konverteres, sendes til taletjenesten sammen med den ønskede lydtype (såsom samplingsfrekvensen), hvorefter der returneres binære data med lyden.

Når du sender denne anmodning, bruger du *Speech Synthesis Markup Language* (SSML), et XML-baseret opmærkningssprog til talesynteseprogrammer. Det angiver ikke kun den tekst, der skal konverteres, men også tekstens sprog og den stemme, der skal bruges, og kan endda bruges til at angive hastighed, lydstyrke og tonehøjde for nogle af eller alle ordene i teksten.

Dette SSML definerer for eksempel en anmodning om at konvertere teksten "Your 3 minute 5 second time has been set" til tale med en britisk engelsk stemme, der hedder `en-GB-MiaNeural`

```xml
<speak version='1.0' xml:lang='en-GB'>
    <voice xml:lang='en-GB' name='en-GB-MiaNeural'>
        Your 3 minute 5 second time has been set
    </voice>
</speak>
```

> 💁 De fleste tekst-til-tale-systemer har flere stemmer til forskellige sprog med relevante accenter, såsom en britisk engelsk stemme med engelsk accent og en newzealandsk engelsk stemme med newzealandsk accent.

### Opgave – konvertér tekst til tale

Følg den relevante vejledning for at konvertere tekst til tale ved hjælp af din IoT-enhed:

* [Arduino – Wio Terminal](wio-terminal-text-to-speech.md)
* [Enkeltkortscomputer – Raspberry Pi](pi-text-to-speech.md)
* [Enkeltkortscomputer – virtuel enhed](virtual-device-text-to-speech.md)

---

## 🚀 Udfordring

SSML giver mulighed for at ændre, hvordan ord udtales, for eksempel ved at lægge tryk på bestemte ord, tilføje pauser eller ændre tonehøjden. Prøv nogle af mulighederne ved at sende forskellige SSML-tekster fra din IoT-enhed og sammenligne outputtet. Du kan læse mere om SSML, herunder hvordan man ændrer udtalen af ord, i [Speech Synthesis Markup Language (SSML) specifikationen Version 1.1 fra World Wide Web-konsortiet](https://www.w3.org/TR/speech-synthesis11/).

## Quiz efter lektionen

[Quiz efter lektionen](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/46)

## Gennemgang og selvstudium

* Læs mere om talesyntese på [Wikipedia-siden om talesyntese](https://wikipedia.org/wiki/Speech_synthesis)
* Læs mere om, hvordan kriminelle bruger talesyntese til at stjæle, i [BBC News-artiklen om falske stemmer, der 'hjælper cyberkriminelle med at stjæle penge'](https://www.bbc.com/news/technology-48908736)
* Læs mere om de risici, syntetiske versioner af stemmer indebærer for stemmeskuespillere, i [Vice-artiklen om, hvordan denne TikTok-retssag fremhæver, at AI ødelægger vilkårene for stemmeskuespillere](https://www.vice.com/en/article/z3xqwj/this-tiktok-lawsuit-is-highlighting-how-ai-is-screwing-over-voice-actors)

## Opgave

[Annullér timeren](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokument er blevet oversat ved hjælp af AI-oversættelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selvom vi bestræber os på nøjagtighed, skal du være opmærksom på, at automatiserede oversættelser kan indeholde fejl eller unøjagtigheder. Det originale dokument på dets oprindelige sprog bør betragtes som den autoritative kilde. For kritisk information anbefales professionel menneskelig oversættelse. Vi påtager os intet ansvar for misforståelser eller fejltolkninger, der opstår som følge af brugen af denne oversættelse.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->