# Gjenkjenne tale med en IoT-enhet

![En sketchnote-oversikt over denne leksjonen](../../../../../translated_images/no/lesson-21.e34de51354d6606f.webp)

> Sketchnote av [Nitya Narasimhan](https://github.com/nitya). Klikk på bildet for å se en større versjon.

Denne videoen gir en oversikt over Azure-taletjenesten, et emne som dekkes i denne leksjonen:

[![Slik kommer du i gang med tale-ressursen din i Cognitive Services fra Microsoft Azure YouTube-kanal](https://img.youtube.com/vi/iW0Fw0l3mrA/0.jpg)](https://www.youtube.com/watch?v=iW0Fw0l3mrA)

> 🎥 Klikk på bildet ovenfor for å se en video

## Quiz før leksjonen

[Quiz før leksjonen](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/41)

## Introduksjon

'Alexa, still inn en timer på 12 minutter'

'Alexa, vis timerstatus'

'Alexa, still inn en timer på 8 minutter kalt dampet brokkoli'

Smartenheter blir stadig mer utbredt. Ikke bare som smarthøyttalere som HomePods, Echos og Google Homes, men også innebygd i telefonene, klokkene og til og med lysarmaturene og termostatene våre.

> 💁 Jeg har minst 19 enheter hjemme hos meg med taleassistenter, og det er bare dem jeg kjenner til!

Talestyring øker tilgjengeligheten ved at personer med begrenset bevegelighet kan samhandle med enheter. Enten det dreier seg om en varig funksjonsnedsettelse, som å være født uten armer, midlertidige funksjonsnedsettelser, som brukne armer, eller å ha hendene fulle av handleposer eller små barn, åpner muligheten til å styre hjemmene våre med stemmen i stedet for hendene for større tilgjengelighet. Å rope «Hei Siri, lukk garasjeporten» mens du skifter på en baby og håndterer en uregjerlig smårolling, kan være en liten, men effektiv forbedring av hverdagen.

En av de mest populære bruksområdene for taleassistenter er å stille inn timere, særlig kjøkkentimere. Det er svært nyttig på kjøkkenet å kunne stille inn flere timere bare med stemmen – du slipper å avbryte eltingen av deigen, røringen i suppen eller å vaske dumplingfyll av hendene for å bruke en fysisk timer.

I denne leksjonen lærer du om å bygge inn talegjenkjenning i IoT-enheter. Du lærer om mikrofoner som sensorer, hvordan du fanger opp lyd fra en mikrofon som er koblet til en IoT-enhet, og hvordan du bruker KI til å konvertere det som høres, til tekst. I resten av dette prosjektet bygger du en smart kjøkkentimer som kan stilles inn med stemmen på flere språk.

I denne leksjonen går vi gjennom:

* [Mikrofoner](#microphones)
* [Fange opp lyd fra IoT-enheten din](#capture-audio-from-your-iot-device)
* [Tale til tekst](#speech-to-text)
* [Konvertere tale til tekst](#convert-speech-to-text)

## Mikrofoner

Mikrofoner er analoge sensorer som konverterer lydbølger til elektriske signaler. Vibrasjoner i luften får komponenter i mikrofonen til å bevege seg litt, og dette fører til små endringer i elektriske signaler. Disse endringene forsterkes deretter for å generere en elektrisk utgang.

### Mikrofontyper

Det finnes en rekke ulike mikrofontyper:

* Dynamiske – Dynamiske mikrofoner har en magnet festet til en bevegelig membran som beveger seg i en spole og skaper elektrisk strøm. Dette er motsatt av hvordan de fleste høyttalere fungerer: Der brukes elektrisk strøm til å bevege en magnet i en spole, som beveger en membran og skaper lyd. Det betyr at høyttalere kan brukes som dynamiske mikrofoner, og at dynamiske mikrofoner kan brukes som høyttalere. I enheter som samtaleanlegg, der en bruker enten lytter eller snakker, men ikke gjør begge deler samtidig, kan én enhet fungere både som høyttaler og mikrofon.

    Dynamiske mikrofoner trenger ikke strøm for å fungere; det elektriske signalet skapes utelukkende av mikrofonen.

    ![Patti Smith synger inn i en Shure SM58 (dynamisk kardioidtype) mikrofon](../../../../../translated_images/no/dynamic-mic.8babac890a2d80df.webp)

* Båndmikrofoner – Båndmikrofoner ligner på dynamiske mikrofoner, men har et metallbånd i stedet for en membran. Båndet beveger seg i et magnetfelt og genererer elektrisk strøm. I likhet med dynamiske mikrofoner trenger båndmikrofoner ikke strøm for å fungere.

    ![Den amerikanske skuespilleren Edmund Lowe står ved en radiomikrofon (merket for (NBC) Blue Network), med manus i hånden, 1942](../../../../../translated_images/no/ribbon-mic.eacc8e092c7441ca.webp)

* Kondensatormikrofoner – Kondensatormikrofoner har en tynn metallmembran og en fast bakplate av metall. Det tilføres strøm til begge disse, og når membranen vibrerer, endres den statiske ladningen mellom platene, noe som genererer et signal. Kondensatormikrofoner trenger strøm for å fungere – dette kalles *fantomstrøm*.

    ![Kondensatormikrofon med liten membran, C451B fra AKG Acoustics](../../../../../translated_images/no/condenser-mic.6f6ed5b76ca19e0e.webp)

* MEMS – Mikrofoner basert på mikromekaniske systemer, eller MEMS, er mikrofoner på en brikke. De har en trykkfølsom membran etset inn i en silisiumbrikke, og fungerer omtrent som en kondensatormikrofon. Disse mikrofonene kan være svært små og integreres i kretser.

    ![En MEMS-mikrofon på et kretskort](../../../../../translated_images/no/mems-microphone.80574019e1f5e4d9.webp)

    På bildet ovenfor er brikken merket **VENSTRE** en MEMS-mikrofon, med en bitteliten membran som er mindre enn én millimeter bred.

✅ Gjør litt research: Hvilke mikrofoner har du rundt deg – i datamaskinen, telefonen, headsettet eller andre enheter? Hvilke typer mikrofoner er det?

### Digital lyd

Lyd er et analogt signal som inneholder svært detaljert informasjon. For å konvertere signalet til digital form må lyden samples mange tusen ganger i sekundet.

> 🎓 Sampling er å konvertere lydsignalet til en digital verdi som representerer signalet på det aktuelle tidspunktet.

![Et linjediagram som viser et signal med diskrete punkter ved faste intervaller](../../../../../translated_images/no/sampling.6f4fadb3f2d9dfe7.webp)

Digital lyd samples ved hjelp av pulskodemodulering, eller PCM. PCM innebærer å lese av spenningen i signalet og velge den nærmeste diskrete verdien til denne spenningen, ved hjelp av en definert bitdybde.

> 💁 Du kan tenke på PCM som sensorversjonen av pulsbreddemodulering, eller PWM (PWM ble gjennomgått i [leksjon 3 i komme i gang-prosjektet](../../../1-getting-started/lessons/3-sensors-and-actuators/README.md#pulse-width-modulation)). PCM innebærer å konvertere et analogt signal til digitalt, mens PWM innebærer å konvertere et digitalt signal til analogt.

De fleste strømmetjenester for musikk tilbyr for eksempel 16-bits- eller 24-bitslyd. Det betyr at de konverterer spenningen til en verdi som får plass i et 16-bits- eller 24-bits heltall. 16-bitslyd lagrer verdien som et tall fra -32 768 til 32 767, mens 24-bitslyd går fra −8 388 608 til 8 388 607. Jo flere bits, desto nærmere er samplingen det ørene våre faktisk hører.

> 💁 Du har kanskje hørt om 8-bitslyd, ofte kalt LoFi. Dette er lyd som samples med bare 8 bits, altså fra -128 til 127. Den første datamaskinlyden var begrenset til 8 bits på grunn av maskinvarebegrensninger, og derfor er slik lyd vanlig i retrospill.

Disse samplene tas mange tusen ganger i sekundet, med veldefinerte samplingsfrekvenser målt i kHz (tusen avlesninger per sekund). Strømmetjenester for musikk bruker 48 kHz for det meste av lyden, men enkelte «tapsfrie» lydformater bruker opptil 96 kHz eller til og med 192 kHz. Jo høyere samplingsfrekvens, desto nærmere kommer lyden originalen, opp til et visst punkt. Det er omdiskutert om mennesker kan høre forskjell over 48 kHz.

✅ Gjør litt research: Hvis du bruker en strømmetjeneste for musikk, hvilken samplingsfrekvens og bitdybde bruker den? Hvis du bruker CD-er, hva er samplingsfrekvensen og bitdybden for CD-lyd?

Det finnes en rekke ulike formater for lyddata. Du har sannsynligvis hørt om mp3-filer – lyddata som er komprimert for å ta mindre plass uten å miste kvalitet. Ukomprimert lyd lagres ofte som en WAV-fil. Denne filen inneholder 44 byte med topptekstinformasjon, etterfulgt av rå lyddata. Toppteksten inneholder informasjon som samplingsfrekvensen (for eksempel 16000 for 16 kHz) og samplingsstørrelsen (16 for 16 bits), og antall kanaler. Etter toppteksten inneholder WAV-filen rå lyddata.

> 🎓 Kanaler viser til hvor mange ulike lydstrømmer lyden består av. Stereolyd med venstre og høyre kanal har for eksempel 2 kanaler. 7.1-surroundlyd for et hjemmekinoanlegg har 8 kanaler.

### Størrelsen på lyddata

Lyddata er relativt store. Hvis du for eksempel fanger opp ukomprimert 16-bitslyd ved 16 kHz (en god nok frekvens for bruk med en tale-til-tekst-modell), kreves det 32 kB data for hvert sekund med lyd:

* 16 bits betyr 2 byte per sample (1 byte er 8 bits).
* 16 kHz er 16 000 samplinger per sekund.
* 16 000 x 2 byte = 32 000 byte per sekund.

Dette høres ut som lite data, men hvis du bruker en mikrokontroller med begrenset minne, kan det være mye. Wio Terminal har for eksempel 192 kB minne, og dette må romme programkode og variabler. Selv om programkoden var svært liten, kunne du ikke tatt opp mer enn 5 sekunder med lyd.

Mikrokontrollere kan bruke ekstra lagringsplass, for eksempel SD-kort eller flashminne. Når du bygger en IoT-enhet som tar opp lyd, må du sørge for at du ikke bare har ekstra lagringsplass, men også at koden skriver lyden fra mikrofonen direkte til denne lagringsplassen. Når lyden sendes til skyen, må den strømmes fra lagringsplassen til webforespørselen. På den måten unngår du å gå tom for minne fordi du prøver å ha hele lydblokken i minnet samtidig.

## Fange opp lyd fra IoT-enheten din

IoT-enheten din kan kobles til en mikrofon for å fange opp lyd som er klar til å konverteres til tekst. Den kan også kobles til høyttalere for å spille av lyd. I senere leksjoner brukes dette til å gi lydtilbakemelding, men det er nyttig å sette opp høyttalerne nå for å teste mikrofonen.

### Oppgave – konfigurer mikrofonen og høyttalerne

Følg den aktuelle veiledningen for å konfigurere mikrofonen og høyttalerne for IoT-enheten din:

* [Arduino – Wio Terminal](wio-terminal-microphone.md)
* [Enkortsdatamaskin – Raspberry Pi](pi-microphone.md)
* [Enkortsdatamaskin – virtuell enhet](virtual-device-microphone.md)

### Oppgave – ta opp lyd

Følg den aktuelle veiledningen for å ta opp lyd på IoT-enheten din:

* [Arduino – Wio Terminal](wio-terminal-audio.md)
* [Enkortsdatamaskin – Raspberry Pi](pi-audio.md)
* [Enkortsdatamaskin – virtuell enhet](virtual-device-audio.md)

## Tale til tekst

Tale til tekst, eller talegjenkjenning, innebærer å bruke KI til å konvertere ord i et lydsignal til tekst.

### Talegjenkjenningsmodeller

For å konvertere tale til tekst grupperes samplene fra lydsignalet og sendes inn i en maskinlæringsmodell basert på et tilbakevendende nevralt nettverk (RNN). Dette er en type maskinlæringsmodell som kan bruke tidligere data til å ta en beslutning om innkommende data. RNN-en kan for eksempel oppfatte én blokk med lydsampler som lyden «Hei», og når den mottar en ny blokk som den tror er lyden «lo», kan den kombinere denne med den forrige lyden, finne ut at «Hello» er et gyldig ord og velge dette som resultat.

ML-modeller godtar alltid data av samme størrelse. Bildefilklassifisereren du bygde i en tidligere leksjon, endrer størrelsen på bilder til en fast størrelse og behandler dem. Det samme gjelder talemodeller; de må behandle lydsegmenter med fast størrelse. Talemodellene må kunne kombinere resultatene fra flere prediksjoner for å finne svaret, slik at de kan skille mellom «Hi» og «Highway», eller «flock» og «floccinaucinihilipilification».

Talemodeller er også avanserte nok til å forstå kontekst, og kan korrigere ordene de gjenkjenner etter hvert som flere lyder behandles. Hvis du for eksempel sier «I went to the shops to get two bananas and an apple too», bruker du tre ord som høres like ut, men staves forskjellig – to, two og too. Talemodeller kan forstå konteksten og bruke riktig stavemåte for ordet.

> 💁 Enkelte taletjenester kan tilpasses slik at de fungerer bedre i støyende omgivelser, som fabrikker, eller med bransjespesifikke ord, som kjemiske navn. Tilpasningene læres ved hjelp av lydprøver og transkripsjoner, og bruker overføringslæring på samme måte som da du trente en bildefilklassifiserer med bare noen få bilder i en tidligere leksjon.

### Personvern

Personvern er svært viktig når tale til tekst brukes i en forbrukerrettet IoT-enhet. Disse enhetene lytter kontinuerlig til lyd, så som forbruker ønsker du ikke at alt du sier, sendes til skyen og konverteres til tekst. Dette vil ikke bare bruke mye internettbåndbredde, det har også store personvernkonsekvenser, særlig når enkelte produsenter av smartenheter tilfeldig velger ut lydopptak som [mennesker skal kontrollere mot teksten som ble generert, for å bidra til å forbedre modellen](https://www.theverge.com/2019/4/10/18305378/amazon-alexa-ai-voice-assistant-annotation-listen-private-recordings).

Du vil bare at smartenheten skal sende lyd til skyen for behandling når du bruker den, ikke når den registrerer lyd hjemme hos deg – lyd som kan omfatte private møter eller intime samspill. De fleste smartenheter fungerer ved hjelp av et *aktiveringsord*, en nøkkelfrase som «Alexa», «Hei Siri» eller «OK Google», som får enheten til å «våkne» og lytte til det du sier helt til den registrerer en pause i talen din, som indikerer at du er ferdig med å snakke til enheten.

> Oppdagelse av aktiveringsord omtales også som *gjenkjenning av nøkkelord* eller *gjenkjenning av nøkkelord*.

Disse aktiveringsordene oppdages på enheten, ikke i skyen. Disse smartenhetene har små AI-modeller som kjører på enheten og lytter etter aktiveringsordet. Når det oppdages, begynner enheten å strømme lyden til skyen for gjenkjenning. Disse modellene er svært spesialiserte og lytter bare etter aktiveringsordet.

> 💁 Noen teknologiselskaper legger til flere personvernfunksjoner i enhetene sine og utfører noe av tale-til-tekst-konverteringen på enheten. Apple har kunngjort at de som en del av oppdateringene til iOS og macOS i 2021 vil støtte tale-til-tekst-konvertering på enheten, og kunne håndtere mange forespørsler uten å bruke skyen. Dette er mulig fordi enhetene deres har kraftige prosessorer som kan kjøre ML-modeller.

✅ Hva tror du er konsekvensene for personvernet og etikken av å lagre lyden som sendes til skyen? Bør denne lyden lagres, og i så fall hvordan? Synes du at bruk av opptak til rettshåndhevelse er et godt kompromiss for tapet av personvern?

Oppdagelse av aktiveringsord bruker vanligvis en teknikk som kalles TinyML, der ML-modeller konverteres slik at de kan kjøre på mikrokontrollere. Disse modellene er små og bruker svært lite strøm.

For å unngå kompleksiteten ved å trene og bruke en modell for aktiveringsord, bruker den smarte timeren du bygger i denne leksjonen en knapp til å slå på talegjenkjenning.

> 💁 Hvis du vil prøve å lage en modell for oppdagelse av aktiveringsord som kan kjøre på Wio Terminal eller Raspberry Pi, kan du ta en titt på denne [veiledningen fra Edge Impulse om hvordan du reagerer på stemmen din](https://docs.edgeimpulse.com/docs/responding-to-your-voice). Hvis du vil bruke datamaskinen din til dette, kan du prøve [hurtigstartveiledningen for å komme i gang med egendefinerte nøkkelord i Microsoft-dokumentasjonen](https://docs.microsoft.com/azure/cognitive-services/speech-service/keyword-recognition-overview?WT.mc_id=academic-17441-jabenn).

## Konverter tale til tekst

![Logo for taletjenester](../../../../../translated_images/no/azure-speech-logo.a1f08c4befb0159f.webp)

Akkurat som med bildeklassifisering i et tidligere prosjekt finnes det ferdigbygde AI-tjenester som kan ta tale som en lydfil og konvertere den til tekst. En slik tjeneste er Speech Service, som er en del av Cognitive Services – ferdigbygde AI-tjenester du kan bruke i appene dine.

### Oppgave – konfigurer en AI-ressurs for tale

1. Opprett en ressursgruppe for dette prosjektet kalt `smart-timer`

1. Bruk følgende kommando til å opprette en gratis taleressurs:

    ```sh
    az cognitiveservices account create --name smart-timer \
                                        --resource-group smart-timer \
                                        --kind SpeechServices \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    Erstatt `<location>` med plasseringen du brukte da du opprettet ressursgruppen.

1. Du trenger en API-nøkkel for å få tilgang til taleressursen fra koden din. Kjør følgende kommando for å hente nøkkelen:

    ```sh
    az cognitiveservices account keys list --name smart-timer \
                                           --resource-group smart-timer \
                                           --output table
    ```

    Ta vare på en kopi av en av nøklene.

### Oppgave – konverter tale til tekst

Følg den relevante veiledningen for å konvertere tale til tekst på IoT-enheten din:

* [Arduino – Wio Terminal](wio-terminal-speech-to-text.md)
* [Enkortsdatamaskin – Raspberry Pi](pi-speech-to-text.md)
* [Enkortsdatamaskin – virtuell enhet](virtual-device-speech-to-text.md)

---

## 🚀 Utfordring

Talegjenkjenning har eksistert lenge og blir stadig bedre. Undersøk dagens muligheter og sammenlign hvordan de har utviklet seg over tid, blant annet hvor nøyaktige maskintranskripsjoner er sammenlignet med menneskelige transkripsjoner.

Hva tror du framtiden vil bringe for talegjenkjenning?

## Quiz etter forelesningen

[Quiz etter forelesningen](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/42)

## Gjennomgang og selvstudium

* Les om de ulike mikrofontypene og hvordan de fungerer i artikkelen på [«Hva er forskjellen mellom dynamiske mikrofoner og kondensatormikrofoner?» på Musician's HQ](https://musicianshq.com/whats-the-difference-between-dynamic-and-condenser-microphones/).
* Les mer om taletjenesten i Cognitive Services i [dokumentasjonen for taletjenesten på Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/?WT.mc_id=academic-17441-jabenn)
* Les om gjenkjenning av nøkkelord i [dokumentasjonen for gjenkjenning av nøkkelord på Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/keyword-recognition-overview?WT.mc_id=academic-17441-jabenn)

## Oppgave

[](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokumentet er oversatt ved hjelp av AI-oversettelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selv om vi streber etter nøyaktighet, vær oppmerksom på at automatiske oversettelser kan inneholde feil eller unøyaktigheter. Det opprinnelige dokumentet på originalspråket skal betraktes som den autoritative kilden. For kritisk informasjon anbefales profesjonell menneskelig oversettelse. Vi er ikke ansvarlige for eventuelle misforståelser eller feiltolkninger som oppstår ved bruk av denne oversettelsen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->