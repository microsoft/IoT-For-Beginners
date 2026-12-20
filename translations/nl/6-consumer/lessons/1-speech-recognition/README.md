# Spraak herkennen met een IoT-apparaat

![Een schetsmatig overzicht van deze les](../../../../../translated_images/nl/lesson-21.e34de51354d6606f.webp)

> Schetsnotitie van [Nitya Narasimhan](https://github.com/nitya). Klik op de afbeelding voor een grotere versie.

Deze video geeft een overzicht van de Azure Speech-service, een onderwerp dat in deze les aan bod komt:

[![Aan de slag met je Cognitive Services Speech-resource van het YouTube-kanaal Microsoft Azure](https://img.youtube.com/vi/iW0Fw0l3mrA/0.jpg)](https://www.youtube.com/watch?v=iW0Fw0l3mrA)

> 🎥 Klik op de afbeelding hierboven om een video te bekijken

## Quiz voorafgaand aan de les

[Quiz voorafgaand aan de les](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/41)

## Inleiding

'Alexa, stel een timer van 12 minuten in'

'Alexa, wat is de status van de timer?'

'Alexa, stel een timer van 8 minuten in met de naam broccoli stomen'

Slimme apparaten komen steeds vaker voor. Niet alleen als slimme luidsprekers zoals HomePods, Echos en Google Homes, maar ook ingebouwd in onze telefoons, horloges en zelfs lampen en thermostaten.

> 💁 Ik heb thuis minstens 19 apparaten met spraakassistenten, en dat zijn alleen de apparaten waarvan ik weet dat ze die hebben!

Spraakbesturing vergroot de toegankelijkheid doordat mensen met beperkte bewegingsvrijheid met apparaten kunnen communiceren. Of het nu gaat om een permanente beperking, zoals geboren zijn zonder armen, tijdelijke beperkingen zoals gebroken armen, of wanneer je je handen vol hebt met boodschappen of jonge kinderen: onze huizen met onze stem kunnen bedienen in plaats van met onze handen opent een wereld aan mogelijkheden. 'Hé Siri, doe de garagedeur dicht' roepen terwijl je een baby verschoont en een onhandelbare peuter in toom probeert te houden, kan het leven een beetje makkelijker maken.

Een van de populairste toepassingen van spraakassistenten is het instellen van timers, vooral keukentimers. Meerdere timers met alleen je stem kunnen instellen is een grote hulp in de keuken: je hoeft niet te stoppen met deeg kneden of soep roeren, of dumplingvulling van je handen te wassen om een fysieke timer te gebruiken.

In deze les leer je hoe je spraakherkenning in IoT-apparaten inbouwt. Je leert over microfoons als sensoren, hoe je audio vastlegt met een microfoon die op een IoT-apparaat is aangesloten en hoe je AI gebruikt om wat er wordt gehoord om te zetten in tekst. In de rest van dit project bouw je een slimme keukentimer die met je stem timers kan instellen in meerdere talen.

In deze les behandelen we:

* [Microfoons](#microphones)
* [Audio vastleggen met je IoT-apparaat](#capture-audio-from-your-iot-device)
* [Spraak naar tekst](#speech-to-text)
* [Spraak omzetten naar tekst](#convert-speech-to-text)

## Microfoons

Microfoons zijn analoge sensoren die geluidsgolven omzetten in elektrische signalen. Trillingen in de lucht zorgen ervoor dat onderdelen in de microfoon een klein beetje bewegen, waardoor de elektrische signalen kleine veranderingen ondergaan. Deze veranderingen worden vervolgens versterkt om een elektrische uitvoer te genereren.

### Soorten microfoons

Er zijn allerlei soorten microfoons:

* Dynamisch - Dynamische microfoons hebben een magneet die is bevestigd aan een bewegend membraan. Dat beweegt in een spoel van draad en wekt zo een elektrische stroom op. Dit werkt precies andersom dan bij de meeste luidsprekers, die een elektrische stroom gebruiken om een magneet in een spoel van draad te bewegen, waardoor een membraan geluid maakt. Dit betekent dat luidsprekers als dynamische microfoons kunnen worden gebruikt en dynamische microfoons als luidsprekers. In apparaten zoals intercoms, waarbij een gebruiker óf luistert óf spreekt, maar niet beide tegelijk, kan één apparaat zowel als luidspreker als microfoon functioneren.

    Dynamische microfoons hebben geen stroom nodig: het elektrische signaal wordt volledig door de microfoon zelf opgewekt.

    ![Patti Smith zingt in een Shure SM58 (dynamische cardioïde) microfoon](../../../../../translated_images/nl/dynamic-mic.8babac890a2d80df.webp)

* Lint - Lintmicrofoons lijken op dynamische microfoons, maar hebben een metalen lint in plaats van een membraan. Dit lint beweegt in een magnetisch veld en wekt zo een elektrische stroom op. Net als dynamische microfoons hebben lintmicrofoons geen stroom nodig.

    ![De Amerikaanse acteur Edmund Lowe staat bij een radiomicrofoon (gelabeld als (NBC) Blue Network), met een script in de hand, 1942](../../../../../translated_images/nl/ribbon-mic.eacc8e092c7441ca.webp)

* Condensator - Condensatormicrofoons hebben een dun metalen membraan en een vaste metalen achterplaat. Op beide wordt elektrische spanning aangelegd. Wanneer het membraan trilt, verandert de statische lading tussen de platen en wordt er een signaal opgewekt. Condensatormicrofoons hebben stroom nodig om te werken; dit wordt *fantoomvoeding*.

    ![C451B-condensatormicrofoon met kleine capsule van AKG Acoustics](../../../../../translated_images/nl/condenser-mic.6f6ed5b76ca19e0e.webp)

* MEMS - Micro-elektromechanische systeemmicrofoons, of MEMS-microfoons, zijn microfoons op een chip. Ze hebben een drukgevoelig membraan dat op een siliciumchip is geëtst en werken op een vergelijkbare manier als een condensatormicrofoon. Deze microfoons kunnen piepklein zijn en in schakelingen worden geïntegreerd.

    ![Een MEMS-microfoon op een printplaat](../../../../../translated_images/nl/mems-microphone.80574019e1f5e4d9.webp)

    In de afbeelding hierboven is de chip met het label **LEFT** een MEMS-microfoon, met een minuscuul membraan dat minder dan een millimeter breed is.

✅ Doe wat onderzoek: Welke microfoons heb je om je heen, bijvoorbeeld in je computer, telefoon, headset of andere apparaten? Wat voor soort microfoons zijn het?

### Digitale audio

Audio is een analoog signaal dat zeer gedetailleerde informatie bevat. Om dit signaal naar digitaal om te zetten, moet de audio duizenden keren per seconde worden gesampled.

> 🎓 Samplen is het omzetten van het audiosignaal naar een digitale waarde die het signaal op dat moment weergeeft.

![Een lijngrafiek met een signaal en discrete punten op vaste intervallen](../../../../../translated_images/nl/sampling.6f4fadb3f2d9dfe7.webp)

Digitale audio wordt gesampled met Pulse Code Modulation, of PCM. Bij PCM wordt de spanning van het signaal uitgelezen en wordt de dichtstbijzijnde discrete waarde bij die spanning gekozen, op basis van een vastgestelde resolutie.

> 💁 Je kunt PCM zien als de sensorvariant van pulsbreedtemodulatie, oftewel PWM (PWM is behandeld in [les 3 van het project Aan de slag](../../../1-getting-started/lessons/3-sensors-and-actuators/README.md#pulse-width-modulation)). PCM zet een analoog signaal om naar digitaal; PWM zet digitaal om naar analoog.

De meeste streamingdiensten voor muziek bieden bijvoorbeeld 16-bits- of 24-bitsaudio aan. Dit betekent dat ze de spanning omzetten in een waarde die past in een 16-bits- of 24-bitsgeheel getal. Bij 16-bitsaudio past de waarde in een bereik van -32.768 tot 32.767; bij 24-bitsaudio ligt het bereik tussen −8.388.608 en 8.388.607. Hoe meer bits, hoe dichter de sample overeenkomt met wat onze oren daadwerkelijk horen.

> 💁 Misschien heb je wel eens gehoord van 8-bitsaudio, vaak aangeduid als LoFi. Hierbij wordt audio gesampled met slechts 8 bits, dus van -128 tot 127. De eerste computeraudio was vanwege hardwarebeperkingen beperkt tot 8 bits; daarom zie je dit vaak in retro games.

Deze samples worden vele duizenden keren per seconde genomen, met duidelijk gedefinieerde samplefrequenties die worden gemeten in kHz (duizenden metingen per seconde). Streamingdiensten voor muziek gebruiken voor de meeste audio 48 kHz, maar sommige 'lossless'-audio gebruikt tot wel 96 kHz of zelfs 192 kHz. Hoe hoger de samplefrequentie, hoe dichter de audio bij het origineel ligt, tot op zekere hoogte. Er is discussie over de vraag of mensen boven 48 kHz verschil kunnen horen.

✅ Doe wat onderzoek: Als je een streamingdienst voor muziek gebruikt, welke samplefrequentie en bitdiepte gebruikt die dan? Als je cd's gebruikt, wat zijn dan de samplefrequentie en bitdiepte van cd-audio?

Er zijn verschillende indelingen voor audiogegevens. Je hebt waarschijnlijk wel eens gehoord van mp3-bestanden: audiogegevens die zijn gecomprimeerd om ze kleiner te maken zonder kwaliteitsverlies. Niet-gecomprimeerde audio wordt vaak opgeslagen als een WAV-bestand. Dit bestand bevat 44 bytes aan headerinformatie, gevolgd door ruwe audiogegevens. De header bevat informatie zoals de samplefrequentie (bijvoorbeeld 16000 voor 16 kHz) en de samplegrootte (16 voor 16 bits), en het aantal kanalen. Na de header bevat het WAV-bestand de ruwe audiogegevens.

> 🎓 Kanalen verwijst naar het aantal verschillende audiostromen waaruit de audio bestaat. Bij stereogeluid met links en rechts zijn er bijvoorbeeld 2 kanalen. Bij 7.1-surroundsound voor een thuisbioscoop zijn dat er 8.

### Grootte van audiogegevens

Audiogegevens nemen relatief veel ruimte in. Als je bijvoorbeeld niet-gecomprimeerde 16-bitsaudio op 16 kHz opneemt (een goede frequentie voor gebruik met een spraak-naar-tekstmodel), kost dat 32 KB aan gegevens per seconde audio:

* 16 bits betekent 2 bytes per sample (1 byte is 8 bits).
* 16 kHz is 16.000 samples per seconde.
* 16.000 x 2 bytes = 32.000 bytes per seconde.

Dit lijkt een kleine hoeveelheid gegevens, maar als je een microcontroller met beperkt geheugen gebruikt, kan dit veel zijn. De Wio Terminal heeft bijvoorbeeld 192 KB geheugen, waarin ook programmacode en variabelen moeten worden opgeslagen. Zelfs als je programmacode heel klein was, zou je niet meer dan 5 seconden audio kunnen vastleggen.

Microcontrollers kunnen extra opslag gebruiken, zoals SD-kaarten of flashgeheugen. Wanneer je een IoT-apparaat bouwt dat audio vastlegt, moet je niet alleen zorgen voor extra opslag, maar ook dat je code de audio van de microfoon rechtstreeks naar die opslag schrijft. Wanneer je de audio naar de cloud verzendt, stream je die vanuit de opslag naar het webverzoek. Zo voorkom je dat het geheugen vol raakt doordat je het volledige blok audiogegevens in één keer in het geheugen probeert vast te houden.

## Audio vastleggen met je IoT-apparaat

Je IoT-apparaat kan worden aangesloten op een microfoon om audio vast te leggen, zodat die klaar is om naar tekst te worden omgezet. Je kunt ook luidsprekers aansluiten om audio af te spelen. In latere lessen gebruik je die voor audiofeedback, maar het is handig om de luidsprekers nu al in te stellen om de microfoon te testen.

### Taak - configureer je microfoon en luidsprekers

Volg de relevante handleiding om de microfoon en luidsprekers voor je IoT-apparaat te configureren:

* [Arduino - Wio Terminal](wio-terminal-microphone.md)
* [Computer met één printplaat - Raspberry Pi](pi-microphone.md)
* [Computer met één printplaat - virtueel apparaat](virtual-device-microphone.md)

### Taak - audio vastleggen

Volg de relevante handleiding om audio vast te leggen op je IoT-apparaat:

* [Arduino - Wio Terminal](wio-terminal-audio.md)
* [Computer met één printplaat - Raspberry Pi](pi-audio.md)
* [Computer met één printplaat - virtueel apparaat](virtual-device-audio.md)

## Spraak naar tekst

Spraak naar tekst, of spraakherkenning, houdt in dat AI wordt gebruikt om woorden in een audiosignaal om te zetten naar tekst.

### Spraakherkenningsmodellen

Om spraak naar tekst om te zetten, worden samples uit het audiosignaal gegroepeerd en gevoerd aan een machinelearningmodel dat is gebaseerd op een recurrent neuraal netwerk (RNN). Dit is een type machinelearningmodel dat eerdere gegevens kan gebruiken om een beslissing te nemen over binnenkomende gegevens. De RNN kan bijvoorbeeld één blok audiosamples herkennen als het geluid 'Hel'. Wanneer het vervolgens een ander blok ontvangt dat volgens het model klinkt als 'lo', kan het dit combineren met het eerdere geluid, vaststellen dat 'Hello' een geldig woord is en dat als resultaat kiezen.

ML-modellen accepteren telkens gegevens van dezelfde grootte. De beeldclassifier die je in een eerdere les hebt gebouwd, schaalt afbeeldingen naar een vaste grootte en verwerkt ze. Hetzelfde geldt voor spraakmodellen: die moeten audioblokken van een vaste grootte verwerken. Spraakmodellen moeten de resultaten van meerdere voorspellingen kunnen combineren om tot een antwoord te komen, zodat ze onderscheid kunnen maken tussen 'Hi' en 'Highway', of 'flock' en 'floccinaucinihilipilification'.

Spraakmodellen zijn ook geavanceerd genoeg om de context te begrijpen en de woorden die ze herkennen te corrigeren naarmate er meer geluiden worden verwerkt. Als je bijvoorbeeld zegt: "I went to the shops to get two bananas and an apple too", gebruik je drie woorden die hetzelfde klinken maar anders worden gespeld: to, two en too. Spraakmodellen kunnen de context begrijpen en de juiste spelling van het woord gebruiken.

> 💁 Met sommige spraakdiensten kun je aanpassingen doen zodat ze beter werken in lawaaierige omgevingen, zoals fabrieken, of met branchespecifieke woorden, zoals chemische namen. Je traint deze aanpassingen met voorbeeldaudio en een transcriptie. Ze werken met transfer learning, net zoals je in een eerdere les een beeldclassifier hebt getraind met slechts enkele afbeeldingen.

### Privacy

Bij het gebruik van spraak-naar-tekst in een IoT-apparaat voor consumenten is privacy ontzettend belangrijk. Deze apparaten luisteren voortdurend naar audio, dus als consument wil je niet dat alles wat je zegt naar de cloud wordt gestuurd en in tekst wordt omgezet. Dat kost niet alleen veel internetbandbreedte, maar heeft ook grote gevolgen voor de privacy, vooral wanneer sommige fabrikanten van slimme apparaten willekeurig audio selecteren zodat [mensen kunnen controleren of die overeenkomt met de gegenereerde tekst en zo kunnen helpen hun model te verbeteren](https://www.theverge.com/2019/4/10/18305378/amazon-alexa-ai-voice-assistant-annotation-listen-private-recordings).

Je wilt alleen dat je slimme apparaat audio naar de cloud stuurt voor verwerking wanneer je het gebruikt, niet wanneer het geluid in je huis oppikt. Dat geluid kan privévergaderingen of intieme momenten bevatten. De meeste slimme apparaten werken met een *wekwoord*, een sleutelzin zoals "Alexa", "Hé Siri" of "OK Google" waardoor het apparaat 'wakker wordt' en luistert naar wat je zegt, totdat het een pauze in je spraak detecteert die aangeeft dat je klaar bent met praten tegen het apparaat.

> 🎓 Wekwoorddetectie wordt ook aangeduid als *keywordspotting* of *herkenning van trefwoorden*.

Deze wekwoorden worden op het apparaat gedetecteerd, niet in de cloud. Deze slimme apparaten hebben kleine AI-modellen die op het apparaat worden uitgevoerd en luisteren naar het wekwoord. Zodra het wordt gedetecteerd, beginnen ze de audio naar de cloud te streamen voor herkenning. Deze modellen zijn zeer gespecialiseerd en luisteren alleen naar het wekwoord.

> 💁 Sommige technologiebedrijven voegen meer privacy toe aan hun apparaten en voeren een deel van de spraak-naar-tekstconversie uit op het apparaat. Apple heeft aangekondigd dat het als onderdeel van de iOS- en macOS-updates van 2021 spraak-naar-tekstconversie op het apparaat zal ondersteunen en veel verzoeken kan afhandelen zonder de cloud te gebruiken. Dat is mogelijk dankzij de krachtige processors in hun apparaten, waarop ML-modellen kunnen worden uitgevoerd.

✅ Wat denk je dat de gevolgen zijn van het opslaan van audio die naar de cloud wordt verzonden voor privacy en ethiek? Moet deze audio worden opgeslagen, en zo ja, hoe? Vind je het gebruik van opnamen voor wetshandhaving een goede afweging voor het verlies aan privacy?

Wekwoorddetectie maakt meestal gebruik van een techniek die TinyML heet. Hierbij worden ML-modellen omgezet zodat ze op microcontrollers kunnen worden uitgevoerd. Deze modellen zijn klein en verbruiken zeer weinig stroom.

Om de complexiteit van het trainen en gebruiken van een wekwoordmodel te vermijden, gebruikt de slimme timer die je in deze les bouwt een knop om spraakherkenning in te schakelen.

> 💁 Als je een model voor wekwoorddetectie wilt maken dat op de Wio Terminal of Raspberry Pi wordt uitgevoerd, bekijk dan deze [tutorial van Edge Impulse over reageren op je stem](https://docs.edgeimpulse.com/docs/responding-to-your-voice). Als je hiervoor je computer wilt gebruiken, kun je de [snelstartgids Aan de slag met aangepaste trefwoorden in de Microsoft-documentatie proberen](https://docs.microsoft.com/azure/cognitive-services/speech-service/keyword-recognition-overview?WT.mc_id=academic-17441-jabenn).

## Spraak omzetten naar tekst

![Logo van Spraakservices](../../../../../translated_images/nl/azure-speech-logo.a1f08c4befb0159f.webp)

Net als bij beeldclassificatie in een eerder project zijn er kant-en-klare AI-services die spraak uit een audiobestand kunnen omzetten naar tekst. Een voorbeeld van zo'n service is de Speech Service, onderdeel van Cognitive Services: kant-en-klare AI-services die je in je apps kunt gebruiken.

### Taak - een spraak-AI-resource configureren

1. Maak voor dit project een resourcegroep met de naam `smart-timer`

1. Gebruik de volgende opdracht om een gratis spraakresource te maken:

    ```sh
    az cognitiveservices account create --name smart-timer \
                                        --resource-group smart-timer \
                                        --kind SpeechServices \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    Vervang `<location>` door de locatie die je hebt gebruikt bij het maken van de resourcegroep.

1. Je hebt een API-sleutel nodig om vanuit je code toegang te krijgen tot de spraakresource. Voer de volgende opdracht uit om de sleutel op te halen:

    ```sh
    az cognitiveservices account keys list --name smart-timer \
                                           --resource-group smart-timer \
                                           --output table
    ```

    Maak een kopie van een van de sleutels.

### Taak - spraak omzetten naar tekst

Volg de toepasselijke handleiding om spraak op je IoT-apparaat om te zetten naar tekst:

* [Arduino - Wio Terminal](wio-terminal-speech-to-text.md)
* [Computer met één bord - Raspberry Pi](pi-speech-to-text.md)
* [Computer met één bord - virtueel apparaat](virtual-device-speech-to-text.md)

---

## 🚀 Uitdaging

Spraakherkenning bestaat al lange tijd en wordt voortdurend verbeterd. Doe onderzoek naar de huidige mogelijkheden en vergelijk hoe deze zich in de loop der tijd hebben ontwikkeld. Kijk daarbij ook hoe nauwkeurig automatische transcripties zijn in vergelijking met transcripties van mensen.

Wat denk je dat de toekomst brengt voor spraakherkenning?

## Quiz na de les

[Quiz na de les](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/42)

## Terugblik en zelfstudie

* Lees op [het artikel Wat is het verschil tussen dynamische en condensatormicrofoons op Musician's HQ](https://musicianshq.com/whats-the-difference-between-dynamic-and-condenser-microphones/).
* Lees meer over de Speech Service van Cognitive Services in de [documentatie over de Speech Service op Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/?WT.mc_id=academic-17441-jabenn)
* Lees over keywordspotting op de [documentatie over trefwoordherkenning op Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/keyword-recognition-overview?WT.mc_id=academic-17441-jabenn)

## Opdracht

[](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dit document is vertaald met behulp van de AI vertaaldienst [Co-op Translator](https://github.com/Azure/co-op-translator). Hoewel we streven naar nauwkeurigheid, dient u er rekening mee te houden dat geautomatiseerde vertalingen fouten of onnauwkeurigheden kunnen bevatten. Het originele document in de oorspronkelijke taal moet worden beschouwd als de gezaghebbende bron. Voor kritieke informatie wordt professionele menselijke vertaling aanbevolen. Wij zijn niet aansprakelijk voor eventuele misverstanden of verkeerde interpretaties die voortvloeien uit het gebruik van deze vertaling.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->