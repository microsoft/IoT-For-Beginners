# Genkend tale med en IoT-enhed

![En sketchnoteoversigt over denne lektion](../../../../../translated_images/da/lesson-21.e34de51354d6606f.webp)

> Sketchnote af [Nitya Narasimhan](https://github.com/nitya). Klik på billedet for at se en større version.

Denne video giver et overblik over Azure-taletjenesten, et emne, der behandles i denne lektion:

[![Sådan kommer du i gang med at bruge din Speech-ressource i Cognitive Services fra Microsoft Azure YouTube-kanalen](https://img.youtube.com/vi/iW0Fw0l3mrA/0.jpg)](https://www.youtube.com/watch?v=iW0Fw0l3mrA)

> 🎥 Klik på billedet ovenfor for at se en video

## Quiz før lektionen

[Quiz før lektionen](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/41)

## Introduktion

'Alexa, sæt en timer på 12 minutter'

'Alexa, hvor lang tid er der tilbage på timeren?'

'Alexa, sæt en timer på 8 minutter, der hedder damp broccoli'

Smartenheder bliver stadig mere udbredte. Ikke kun som smarthøjttalere som HomePods, Echos og Google Homes, men også indbygget i vores telefoner, ure og endda lamper og termostater.

> 💁 Jeg har mindst 19 enheder i mit hjem med stemmeassistenter, og det er kun dem, jeg kender til!

Stemmekontrol øger tilgængeligheden ved at gøre det muligt for personer med begrænset bevægelighed at betjene enheder. Det gælder både permanente funktionsnedsættelser, som at være født uden arme, og midlertidige funktionsnedsættelser, som brækkede arme, eller situationer, hvor man har hænderne fulde af indkøbsposer eller små børn. At kunne styre vores hjem med stemmen i stedet for hænderne åbner for en helt ny verden af muligheder. At råbe »Hej Siri, luk min garageport«, mens man skifter ble på en baby og håndterer et uregerligt lille barn, kan gøre hverdagen en smule nemmere.

En af de mest populære anvendelser af stemmeassistenter er at indstille timere, især køkkentimere. Det er en stor hjælp i køkkenet at kunne indstille flere timere med stemmen – så behøver man ikke stoppe med at ælte dej, røre i suppen eller vaske fyld til dumplings af hænderne for at bruge en fysisk timer.

I denne lektion lærer du om, hvordan du indbygger talegenkendelse i IoT-enheder. Du lærer om mikrofoner som sensorer, hvordan du optager lyd fra en mikrofon, der er tilsluttet en IoT-enhed, og hvordan du bruger AI til at omdanne det, der høres, til tekst. I resten af dette projekt bygger du en smart køkkentimer, der kan indstille timere med stemmen på flere sprog.

I denne lektion gennemgår vi:

* [Mikrofoner](#microphones)
* [Optag lyd fra din IoT-enhed](#capture-audio-from-your-iot-device)
* [Tale til tekst](#speech-to-text)
* [Omdan tale til tekst](#convert-speech-to-text)

## Mikrofoner

Mikrofoner er analoge sensorer, der omdanner lydbølger til elektriske signaler. Vibrationer i luften får komponenter i mikrofonen til at bevæge sig en smule, og det medfører små ændringer i de elektriske signaler. Disse ændringer forstærkes derefter for at skabe et elektrisk output.

### Mikrofontyper

Der findes mange forskellige typer mikrofoner:

* Dynamisk – Dynamiske mikrofoner har en magnet, der er fastgjort til en bevægelig membran, som bevæger sig i en trådspole og danner en elektrisk strøm. Det er det modsatte af de fleste højttalere, hvor en elektrisk strøm får en magnet til at bevæge sig i en trådspole, som bevæger en membran og skaber lyd. Det betyder, at højttalere kan bruges som dynamiske mikrofoner, og at dynamiske mikrofoner kan bruges som højttalere. I enheder som samtaleanlæg, hvor en bruger enten lytter eller taler, men ikke gør begge dele på samme tid, kan én enhed fungere både som højttaler og mikrofon.

    Dynamiske mikrofoner behøver ikke strøm for at fungere; det elektriske signal dannes udelukkende af mikrofonen.

    ![Patti Smith synger ind i en Shure SM58 (dynamisk kardioid-type) mikrofon](../../../../../translated_images/da/dynamic-mic.8babac890a2d80df.webp)

* Båndmikrofoner – Båndmikrofoner minder om dynamiske mikrofoner, men i stedet for en membran har de et metalbånd. Båndet bevæger sig i et magnetfelt og danner en elektrisk strøm. Ligesom dynamiske mikrofoner behøver båndmikrofoner ikke strøm for at fungere.

    ![Den amerikanske skuespiller Edmund Lowe står ved en radiomikrofon (mærket til (NBC) Blue Network), med et manuskript i hånden, 1942](../../../../../translated_images/da/ribbon-mic.eacc8e092c7441ca.webp)

* Kondensatormikrofoner – Kondensatormikrofoner har en tynd metalmembran og en fast metalbagplade. Der tilføres strøm til begge dele, og når membranen vibrerer, ændres den elektriske ladning mellem pladerne, så der dannes et signal. Kondensatormikrofoner skal bruge strøm for at fungere – det kaldes *phantomstrøm*.

    ![C451B-kondensatormikrofon med lille membran fra AKG Acoustics](../../../../../translated_images/da/condenser-mic.6f6ed5b76ca19e0e.webp)

* MEMS – Mikrofoner baseret på mikroelektromekaniske systemer, eller MEMS, er mikrofoner på en chip. De har en trykfølsom membran, der er ætset ind i en siliciumchip, og de fungerer på samme måde som en kondensatormikrofon. Disse mikrofoner kan være meget små og integreres i kredsløb.

    ![En MEMS-mikrofon på et printkort](../../../../../translated_images/da/mems-microphone.80574019e1f5e4d9.webp)

    På billedet ovenfor er chippen mærket **LEFT** en MEMS-mikrofon med en lille membran, der er mindre end en millimeter bred.

✅ Undersøg det: Hvilke mikrofoner har du omkring dig – for eksempel i din computer, telefon, dit headset eller andre enheder? Hvilke typer mikrofoner er det?

### Digital lyd

Lyd er et analogt signal, der indeholder meget detaljerede oplysninger. For at omdanne signalet til digital lyd skal lyden samples mange tusinde gange i sekundet.

> 🎓 Sampling er processen, hvor lydsignalet omdannes til en digital værdi, der repræsenterer signalet på et bestemt tidspunkt.

![Et linjediagram, der viser et signal med diskrete punkter ved faste intervaller](../../../../../translated_images/da/sampling.6f4fadb3f2d9dfe7.webp)

Digital lyd samples ved hjælp af pulskodemodulation, eller PCM. PCM indebærer, at man aflæser signalets spænding og vælger den nærmeste diskrete værdi til denne spænding ud fra en fastsat størrelse.

> 💁 Du kan betragte PCM som sensorudgaven af pulsbreddemodulation, eller PWM (PWM blev gennemgået i [lektion 3 i introduktionsprojektet](../../../1-getting-started/lessons/3-sensors-and-actuators/README.md#pulse-width-modulation)). PCM omdanner et analogt signal til digitalt, mens PWM omdanner et digitalt signal til analogt.

De fleste musiktjenester med streaming tilbyder for eksempel 16-bit- eller 24-bit-lyd. Det betyder, at de omdanner spændingen til en værdi, der passer til et 16-bit-heltal eller et 24-bit-heltal. 16-bit-lyd repræsenterer værdier fra -32.768 til 32.767, mens 24-bit-lyd har værdier fra −8.388.608 til 8.388.607. Jo flere bit, desto tættere er samplingen på det, vores ører faktisk hører.

> 💁 Du har måske hørt om 8-bit-lyd, som ofte kaldes LoFi. Det er lyd, der samples med kun 8 bit, altså fra -128 til 127. Den første computerlyd var begrænset til 8 bit på grund af hardwarebegrænsninger, og derfor ses denne lyd ofte i retrospil.

Disse samples tages mange tusinde gange i sekundet med veldefinerede samplingsfrekvenser målt i KHz (tusind aflæsninger i sekundet). De fleste musiktjenester med streaming bruger 48KHz til lyd, men nogle »tabsfri« lydformater bruger op til 96KHz eller endda 192KHz. Jo højere samplingsfrekvens, desto tættere kommer lyden på originalen – op til et vist punkt. Der er debat om, hvorvidt mennesker kan høre forskel over 48KHz.

✅ Undersøg det: Hvis du bruger en musiktjeneste med streaming, hvilken samplingsfrekvens og bitdybde bruger den? Hvis du bruger cd'er, hvad er så samplingsfrekvensen og bitdybden for cd-lyd?

Der findes flere forskellige formater til lyddata. Du har sikkert hørt om mp3-filer – lyddata, der komprimeres for at fylde mindre uden at miste kvalitet. Ukkomprimeret lyd gemmes ofte som en WAV-fil – en fil med 44 bytes headerinformation efterfulgt af rå lyddata. Headeren indeholder oplysninger som f.eks. samplingsfrekvensen ((for eksempel 16000 for 16KHz)) og samplingsstørrelsen ((16 for 16-bit)), samt antallet af kanaler. Efter headeren indeholder WAV-filen de rå lyddata.

> 🎓 Kanaler henviser til, hvor mange forskellige lydstrømme lyden består af. Stereolyd med venstre og højre kanal har for eksempel 2 kanaler. 7.1-surroundsound til et hjemmebiografsystem har 8 kanaler.

### Lyddataenes størrelse

Lyddata fylder relativt meget. Hvis du for eksempel optager ukomprimeret 16-bit-lyd ved 16KHz ((en tilstrækkelig høj frekvens til brug med en tale-til-tekst-model)), kræver det 32KB data for hvert sekund lyd:

* 16-bit betyder 2 bytes pr. sample (1 byte er 8 bit).
* 16KHz er 16.000 samples i sekundet.
* 16.000 x 2 bytes = 32.000 bytes i sekundet.

Det lyder måske ikke af meget data, men hvis du bruger en mikrocontroller med begrænset hukommelse, kan det være meget. Wio Terminal har for eksempel 192KB hukommelse, som også skal bruges til programkode og variabler. Selv hvis programkoden var meget lille, ville du ikke kunne optage mere end 5 sekunders lyd.

Mikrocontrollere kan få adgang til ekstra lagerplads, f.eks. SD-kort eller flashhukommelse. Når du bygger en IoT-enhed, der optager lyd, skal du sørge for ikke kun at have ekstra lagerplads, men også for, at din kode skriver lyden fra mikrofonen direkte til lageret. Når lyden sendes til skyen, skal du streame den fra lageret til webanmodningen. På den måde undgår du at løbe tør for hukommelse ved at forsøge at opbevare hele lydblokken i hukommelsen på én gang.

## Optag lyd fra din IoT-enhed

Din IoT-enhed kan tilsluttes en mikrofon for at optage lyd, som derefter kan omdannes til tekst. Den kan også tilsluttes højttalere for at afspille lyd. I senere lektioner bruges dette til at give lydfeedback, men det er nyttigt at sætte højttalerne op nu, så du kan teste mikrofonen.

### Opgave – konfigurer mikrofon og højttalere

Følg den relevante vejledning for at konfigurere mikrofonen og højttalerne til din IoT-enhed:

* [Arduino – Wio Terminal](wio-terminal-microphone.md)
* [Enkeltkortscomputer – Raspberry Pi](pi-microphone.md)
* [Enkeltkortscomputer – virtuel enhed](virtual-device-microphone.md)

### Opgave – optag lyd

Følg den relevante vejledning for at optage lyd på din IoT-enhed:

* [Arduino – Wio Terminal](wio-terminal-audio.md)
* [Enkeltkortscomputer – Raspberry Pi](pi-audio.md)
* [Enkeltkortscomputer – virtuel enhed](virtual-device-audio.md)

## Tale til tekst

Tale til tekst, eller talegenkendelse, indebærer brug af AI til at omdanne ord i et lydsignal til tekst.

### Talegenkendelsesmodeller

For at omdanne tale til tekst grupperes samples fra lydsignalet, hvorefter de føres ind i en maskinlæringsmodel baseret på et rekurrent neuralt netværk (RNN). Denne type maskinlæringsmodel kan bruge tidligere data til at træffe beslutninger om indgående data. RNN'et kan for eksempel registrere én blok lydsamples som lyden »Hel« og, når det modtager en anden blok, som det opfatter som lyden »lo«, kombinere den med den foregående lyd, finde ud af, at »Hello« er et gyldigt ord, og vælge det som resultat.

ML-modeller modtager altid data af samme størrelse. Billedklassifikatoren, du byggede i en tidligere lektion, tilpasser billeder til en fast størrelse og behandler dem. Det samme gælder talemodeller: De skal behandle lydstykker med en fast størrelse. Talemodellerne skal kunne kombinere resultaterne af flere forudsigelser for at finde frem til svaret, så de kan skelne mellem »Hi« og »Highway« eller »flock« og »floccinaucinihilipilification«.

Talemodeller er også avancerede nok til at forstå kontekst og kan rette de ord, de registrerer, efterhånden som de behandler flere lyde. Hvis du for eksempel siger »I went to the shops to get two bananas and an apple too«, bruger du tre ord, der lyder ens, men staves forskelligt – to, two og too. Talemodeller kan forstå konteksten og vælge den korrekte stavemåde.

> 💁 Nogle taletjenester kan tilpasses, så de fungerer bedre i støjende miljøer som fabrikker eller med branchespecifikke ord som kemiske navne. Tilpasningerne trænes ved at levere lydprøver og en transskription, og de bygger på transfer learning – på samme måde som du trænede en billedklassifikator med kun få billeder i en tidligere lektion.

### Privatliv

Privatliv er utroligt vigtigt, når man bruger tale til tekst i en IoT-enhed til forbrugere. Disse enheder lytter konstant til lyd, så som forbruger ønsker du ikke, at alt, hvad du siger, sendes til skyen og omdannes til tekst. Det bruger ikke alene meget internetbåndbredde; det har også store konsekvenser for privatlivet, især når nogle producenter af smartenheder tilfældigt udvælger lyd, som [mennesker skal sammenligne med den genererede tekst for at forbedre deres model](https://www.theverge.com/2019/4/10/18305378/amazon-alexa-ai-voice-assistant-annotation-listen-private-recordings).

Du ønsker kun, at din smartenhed sender lyd til skyen til behandling, når du bruger den – ikke når den opfanger lyd i dit hjem, som kan omfatte private møder eller intime samtaler. De fleste smartenheder fungerer ved hjælp af et *aktiveringsord*, en nøglefrase som »Alexa«, »Hej Siri« eller »OK Google«, der får enheden til at »vågne« og lytte til det, du siger, indtil den registrerer en pause i din tale, som angiver, at du er færdig med at tale til enheden.

> 🎓 Registrering af aktiveringsord kaldes også *registrering af nøgleord* eller *genkendelse af aktiveringsord*.

Disse aktiveringsord registreres på enheden, ikke i skyen. Disse smarte enheder har små AI-modeller, der kører på enheden og lytter efter aktiveringsordet. Når det registreres, begynder de at streame lyden til skyen, så den kan genkendes. Disse modeller er meget specialiserede og lytter kun efter aktiveringsordet.

> 💁 Nogle teknologivirksomheder gør deres enheder mere private og udfører noget af tale-til-tekst-konverteringen på enheden. Apple har annonceret, at de som en del af deres opdateringer til iOS og macOS i 2021 vil understøtte tale-til-tekst-konvertering på enheden og kunne håndtere mange anmodninger uden at skulle bruge skyen. Det er muligt takket være kraftige processorer i deres enheder, som kan køre ML-modeller.

✅ Hvad mener du er de privatlivsmæssige og etiske konsekvenser af at gemme den lyd, der sendes til skyen? Bør denne lyd gemmes, og i så fald hvordan? Synes du, at brugen af optagelser til retshåndhævelse er et godt kompromis for tabet af privatliv?

Registrering af aktiveringsord bruger normalt en teknik, der kaldes TinyML, hvor ML-modeller konverteres, så de kan køre på mikrokontrollere. Disse modeller fylder ikke meget og bruger meget lidt strøm, når de kører.

For at undgå kompleksiteten ved at træne og bruge en model til registrering af aktiveringsord bruger den smarte timer, du bygger i denne lektion, en knap til at starte talegenkendelsen.

> 💁 Hvis du vil prøve at oprette en model til registrering af aktiveringsord, der kan køre på Wio Terminal eller Raspberry Pi, kan du se denne [vejledning fra Edge Impulse om at reagere på din stemme](https://docs.edgeimpulse.com/docs/responding-to-your-voice). Hvis du vil bruge din computer til dette, kan du prøve [hurtigstarten Kom godt i gang med brugerdefinerede nøgleord i Microsofts dokumentation](https://docs.microsoft.com/azure/cognitive-services/speech-service/keyword-recognition-overview?WT.mc_id=academic-17441-jabenn).

## Konverter tale til tekst

![Logo for Speech Services](../../../../../translated_images/da/azure-speech-logo.a1f08c4befb0159f.webp)

Ligesom med billedklassificering i et tidligere projekt findes der færdigbyggede AI-tjenester, som kan tage tale i form af en lydfil og konvertere den til tekst. En sådan tjeneste er Speech Service, som er en del af Cognitive Services. Det er en færdigbygget AI-tjeneste, du kan bruge i dine apps.

### Opgave – konfigurer en AI-ressource til tale

1. Opret en ressourcegruppe til dette projekt med navnet `smart-timer`

1. Brug følgende kommando til at oprette en gratis taleressource:

    ```sh
    az cognitiveservices account create --name smart-timer \
                                        --resource-group smart-timer \
                                        --kind SpeechServices \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    Erstat `<location>` med den placering, du brugte, da du oprettede ressourcegruppen.

1. Du skal bruge en API-nøgle for at få adgang til taleressourcen fra din kode. Kør følgende kommando for at hente nøglen:

    ```sh
    az cognitiveservices account keys list --name smart-timer \
                                           --resource-group smart-timer \
                                           --output table
    ```

    Kopiér en af nøglerne.

### Opgave – konverter tale til tekst

Følg den relevante vejledning for at konvertere tale til tekst på din IoT-enhed:

* [Arduino – Wio Terminal](wio-terminal-speech-to-text.md)
* [Enkeltkortscomputer – Raspberry Pi](pi-speech-to-text.md)
* [Enkeltkortscomputer – virtuel enhed](virtual-device-speech-to-text.md)

---

## 🚀 Udfordring

Talegenkendelse har eksisteret længe og bliver hele tiden bedre. Undersøg de nuværende muligheder, og sammenlign, hvordan de har udviklet sig over tid, herunder hvor præcise maskintransskriptioner er sammenlignet med menneskelige transskriptioner.

Hvad tror du, fremtiden bringer for talegenkendelse?

## Quiz efter lektionen

[Quiz efter lektionen](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/42)

## Gennemgang og selvstudium

* Læs om de forskellige mikrofontyper, og hvordan de fungerer, i artiklen på [artiklen om forskellen på dynamiske mikrofoner og kondensatormikrofoner på Musician's HQ](https://musicianshq.com/whats-the-difference-between-dynamic-and-condenser-microphones/).
* Læs mere om taletjenesten Cognitive Services i [dokumentationen til Speech Service på Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/?WT.mc_id=academic-17441-jabenn)
* Læs om registrering af nøgleord i [dokumentationen til genkendelse af nøgleord på Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/keyword-recognition-overview?WT.mc_id=academic-17441-jabenn)

## Opgave

[](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokument er blevet oversat ved hjælp af AI-oversættelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selvom vi bestræber os på nøjagtighed, skal du være opmærksom på, at automatiserede oversættelser kan indeholde fejl eller unøjagtigheder. Det originale dokument på dets oprindelige sprog bør betragtes som den autoritative kilde. For kritisk information anbefales professionel menneskelig oversættelse. Vi påtager os intet ansvar for misforståelser eller fejltolkninger, der opstår som følge af brugen af denne oversættelse.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->