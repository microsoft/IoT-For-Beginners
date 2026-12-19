# Sett en timer og gi muntlig tilbakemelding

![En sketchnote-oversikt over denne leksjonen](../../../../../translated_images/no/lesson-23.f38483e1d4df4828.webp)

> Sketchnote av [Nitya Narasimhan](https://github.com/nitya). Klikk på bildet for en større versjon.

## Quiz før leksjonen

[Quiz før leksjonen](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/45)

## Innledning

Smarte assistenter er ikke enheter for enveiskommunikasjon. Du snakker til dem, og de svarer:

«Alexa, sett en timer på 3 minutter»

«Greit, timeren er satt på 3 minutter»

I de to forrige leksjonene lærte du hvordan du kan ta tale og gjøre den om til tekst, og deretter hente ut en forespørsel om å sette en timer fra teksten. I denne leksjonen lærer du hvordan du stiller inn timeren på IoT-enheten, svarer brukeren med en muntlig bekreftelse på timeren og varsler brukeren når tiden er ute.

I denne leksjonen går vi gjennom:

* [Tekst-til-tale](#text-to-speech)
* [Still inn timeren](#set-the-timer)
* [Konverter tekst til tale](#convert-text-to-speech)

## Tekst-til-tale

Tekst-til-tale er, som navnet antyder, prosessen med å konvertere tekst til lyd som inneholder teksten som talte ord. Grunnprinsippet er å dele opp ordene i teksten i de enkelte lydene (kjent som fonemer), og sette sammen lyd for disse lydene, enten ved hjelp av forhåndsinnspilt lyd eller lyd generert av KI-modeller.

![De tre trinnene i typiske tekst-til-tale-systemer](../../../../../translated_images/no/tts-overview.193843cf3f5ee09f.webp)

Tekst-til-tale-systemer har vanligvis tre trinn:

* Tekstanalyse
* Språklig analyse
* Bølgeformgenerering

### Tekstanalyse

Tekstanalyse innebærer å ta teksten som er oppgitt, og gjøre den om til ord som kan brukes til å generere tale. Hvis du for eksempel konverterer «Hello world», er det ikke nødvendig med tekstanalyse; de to ordene kan konverteres til tale. Hvis teksten derimot er «1234», må den kanskje gjøres om enten til ordene «One thousand, two hundred thirty four» eller «One, two, three, four», avhengig av sammenhengen. I «I have 1234 apples» blir det «One thousand, two hundred thirty four», men i «The child counted 1234» blir det «One, two, three, four».

Ordene som brukes, varierer ikke bare med språket, men også med språkvarianten. For eksempel heter 120 «One hundred twenty» på amerikansk engelsk og «One hundred and twenty» på britisk engelsk, der «and» brukes etter hundretallet.

✅ Andre eksempler som krever tekstanalyse, er «in» som kortform for inch og «st» som kortform for saint og street. Kommer du på andre eksempler på ord på ditt språk som kan være tvetydige uten sammenheng?

Når ordene er fastsatt, sendes de videre til språklig analyse.

### Språklig analyse

Språklig analyse deler ordene opp i fonemer. Fonemer bestemmes ikke bare av bokstavene som brukes, men også av de andre bokstavene i ordet. For eksempel uttales «a»-lyden i «car» annerledes enn i «care» på engelsk. Engelsk har 44 forskjellige fonemer for alfabetets 26 bokstaver, og noen deles av flere bokstaver, for eksempel det samme fonemet i begynnelsen av «circle» og «serpent».

✅ Gjør litt research: Hvilke fonemer finnes i språket ditt?

Når ordene er gjort om til fonemer, trenger fonemene tilleggsdata for å støtte intonasjonen, det vil si justering av tonehøyde eller varighet etter sammenhengen. På engelsk kan for eksempel stigende tonehøyde brukes til å gjøre en setning om til et spørsmål. En stigende tonehøyde på det siste ordet antyder at det er et spørsmål.

For eksempel er setningen «You have an apple» en påstand om at du har et eple. Hvis tonehøyden stiger mot slutten, med en økning på ordet «apple», blir setningen til spørsmålet «You have an apple?», der man spør om du har et eple. Den språklige analysen må bruke spørsmålstegnet på slutten til å avgjøre at tonehøyden skal stige.

Når fonemene er generert, kan de sendes videre til bølgeformgenerering for å produsere lydutdataene.

### Bølgeformgenerering

De første elektroniske tekst-til-tale-systemene brukte enkeltstående lydopptak for hvert fonem, noe som førte til svært monotone, robotaktige stemmer. Den språklige analysen produserte fonemer, som ble hentet fra en database med lyder og satt sammen til lyd.

✅ Gjør litt research: Finn noen lydopptak fra tidlige talesyntesesystemer. Sammenlign dem med moderne talesyntese, for eksempel den som brukes i smarte assistenter.

Moderne bølgeformgenerering bruker maskinlæringsmodeller bygget med dyp læring (svært store nevrale nettverk som fungerer på en lignende måte som nevroner i hjernen) for å produsere mer naturlig klingende stemmer som kan være umulige å skille fra menneskestemmer.

> 💁 Noen av disse maskinlæringsmodellene kan trenes på nytt ved hjelp av overføringslæring, slik at de høres ut som virkelige personer. Det betyr at det ikke lenger er lurt å bruke stemmen som sikkerhetssystem – noe banker i stadig større grad prøver å gjøre – fordi hvem som helst kan etterligne deg med et opptak av noen få minutter av stemmen din.

Disse store maskinlæringsmodellene trenes opp til å kombinere alle tre trinnene i ende-til-ende-talesyntesere.

## Still inn timeren

For å stille inn timeren må IoT-enheten din kalle REST-endepunktet du opprettet med serverløs kode, og deretter bruke antallet sekunder som returneres til å stille inn en timer.

### Oppgave – kall den serverløse funksjonen for å hente timerens varighet

Følg den aktuelle veiledningen for å kalle REST-endepunktet fra IoT-enheten din og stille inn en timer med ønsket varighet:

* [Arduino – Wio Terminal](wio-terminal-set-timer.md)
* [Enkortsdatamaskin – Raspberry Pi/Virtuell IoT-enhet](single-board-computer-set-timer.md)

## Konverter tekst til tale

Den samme taletjenesten som du brukte til å konvertere tale til tekst, kan brukes til å konvertere tekst tilbake til tale, som kan spilles av gjennom en høyttaler på IoT-enheten din. Teksten som skal konverteres, sendes til taletjenesten sammen med typen lyd som kreves (for eksempel samplingsfrekvensen), og binærdata som inneholder lyden, returneres.

Når du sender denne forespørselen, bruker du *Speech Synthesis Markup Language* (SSML), et XML-basert markeringsspråk for talesynteseprogrammer. Det definerer ikke bare teksten som skal konverteres, men også tekstens språk og hvilken stemme som skal brukes. Det kan til og med brukes til å definere hastighet, volum og tonehøyde for noen eller alle ordene i teksten.

Denne SSML-en definerer for eksempel en forespørsel om å konvertere teksten «Your 3 minute 5 second time has been set» til tale med en britisk engelsk stemme kalt `en-GB-MiaNeural`

```xml
<speak version='1.0' xml:lang='en-GB'>
    <voice xml:lang='en-GB' name='en-GB-MiaNeural'>
        Your 3 minute 5 second time has been set
    </voice>
</speak>
```

> 💁 De fleste tekst-til-tale-systemer har flere stemmer for ulike språk, med relevante aksenter, for eksempel en britisk engelsk stemme med engelsk aksent og en newzealandsk engelsk stemme med newzealandsk aksent.

### Oppgave – konverter tekst til tale

Følg den aktuelle veiledningen for å konvertere tekst til tale ved hjelp av IoT-enheten din:

* [Arduino – Wio Terminal](wio-terminal-text-to-speech.md)
* [Enkortsdatamaskin – Raspberry Pi](pi-text-to-speech.md)
* [Enkortsdatamaskin – virtuell enhet](virtual-device-text-to-speech.md)

---

## 🚀 Utfordring

SSML kan brukes til å endre hvordan ord uttales, for eksempel ved å legge trykk på bestemte ord, legge inn pauser eller endre tonehøyden. Prøv noen av disse funksjonene ved å sende forskjellig SSML fra IoT-enheten din og sammenligne resultatet. Du kan lese mer om SSML, blant annet om hvordan du endrer måten ord uttales på, i [Speech Synthesis Markup Language (SSML) versjon 1.1 av spesifikasjonen fra World Wide Web Consortium](https://www.w3.org/TR/speech-synthesis11/).

## Quiz etter leksjonen

[Quiz etter leksjonen](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/46)

## Repetisjon og selvstudium

* Les mer om talesyntese på [Wikipedia-siden om talesyntese](https://wikipedia.org/wiki/Speech_synthesis)
* Les mer om hvordan kriminelle bruker talesyntese til å stjele, i [BBC News-artikkelen «Falske stemmer hjelper nettkriminelle med å stjele penger»](https://www.bbc.com/news/technology-48908736)
* Finn ut mer om risikoen stemmeskuespillere står overfor når syntetiserte versjoner av stemmene deres brukes, i [Vice-artikkelen «Dette TikTok-søksmålet viser hvordan KI ødelegger for stemmeskuespillere»](https://www.vice.com/en/article/z3xqwj/this-tiktok-lawsuit-is-highlighting-how-ai-is-screwing-over-voice-actors)

## Oppgave

[Avbryt timeren](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokumentet er oversatt ved hjelp av AI-oversettelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selv om vi streber etter nøyaktighet, vær oppmerksom på at automatiske oversettelser kan inneholde feil eller unøyaktigheter. Det opprinnelige dokumentet på originalspråket skal betraktes som den autoritative kilden. For kritisk informasjon anbefales profesjonell menneskelig oversettelse. Vi er ikke ansvarlige for eventuelle misforståelser eller feiltolkninger som oppstår ved bruk av denne oversettelsen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->