# Sjekk lagerbeholdningen fra en IoT-enhet

![En sketchnote-oversikt over denne leksjonen](../../../../../translated_images/no/lesson-20.0211df9551a8abb3.webp)

> Sketchnote av [Nitya Narasimhan](https://github.com/nitya). Klikk på bildet for å se en større versjon.

## Quiz før leksjonen

[Quiz før leksjonen](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/39)

## Introduksjon

I forrige leksjon lærte du om de ulike bruksområdene for objektdeteksjon i detaljhandelen. Du lærte også hvordan du trener en objektdetektor til å identifisere lagerbeholdning. I denne leksjonen lærer du hvordan du bruker objektdetektoren fra IoT-enheten din til å telle lagerbeholdning.

I denne leksjonen skal vi gå gjennom:

* [Lageropptelling](#stock-counting)
* [Kall objektdetektoren fra IoT-enheten din](#call-your-object-detector-from-your-iot-device)
* [Avgrensningsbokser](#bounding-boxes)
* [Tren modellen på nytt](#retrain-the-model)
* [Tell lagerbeholdningen](#count-stock)

> 🗑 Dette er den siste leksjonen i dette prosjektet, så ikke glem å rydde opp i skytjenestene når du har fullført denne leksjonen og oppgaven. Du trenger tjenestene for å fullføre oppgaven, så sørg for å gjøre det først.
>
> Se [veiledningen for å rydde opp i prosjektet](../../../clean-up.md) hvis du trenger instruksjoner om hvordan du gjør dette.

## Lageropptelling

Objektdetektorer kan brukes til å kontrollere lagerbeholdningen, enten ved å telle varer eller sørge for at varene står der de skal. IoT-enheter med kameraer kan plasseres rundt omkring i butikken for å overvåke lagerbeholdningen. Start med områder der det er viktig å fylle på varer, for eksempel områder med små mengder varer med høy verdi.

Hvis for eksempel et kamera peker mot en hylle med plass til 8 bokser tomatpuré, og objektdetektoren bare oppdager 7 bokser, mangler det én som må fylles på.

![7 bokser tomatpuré i en hylle, 4 på øverste rad, 3 oppå](../../../../../translated_images/no/stock-7-cans-tomato-paste.f86059cc573d7bec.webp)

På bildet ovenfor har en objektdetektor oppdaget 7 bokser tomatpuré i en hylle med plass til 8 bokser. IoT-enheten kan ikke bare sende et varsel om at det må fylles på varer, men også indikere hvor den manglende varen skulle stå. Dette er viktige data hvis du bruker roboter til å fylle på hyllene.

> 💁 Avhengig av butikken og hvor populær varen er, ville man sannsynligvis ikke fylt på hvis bare én boks manglet. Du må lage en algoritme som avgjør når det skal fylles på, basert på produktene dine, kundene og andre kriterier.

✅ Hvilke andre situasjoner kan du tenke deg der objektdeteksjon og roboter kan kombineres?

Noen ganger kan feil varer stå i hyllene. Dette kan skyldes menneskelige feil under påfylling, eller at kunder ombestemmer seg og setter en vare tilbake på første ledige plass. Når det gjelder en vare som ikke er lett bedervelig, for eksempel hermetikk, er dette bare irriterende. Hvis det er en lett bedervelig vare, for eksempel en frossen eller kjølevare, kan produktet ikke lenger selges fordi det kanskje er umulig å vite hvor lenge varen har vært ute av fryseren.

Objektdeteksjon kan brukes til å oppdage varer som ikke hører hjemme der, og igjen varsle et menneske eller en robot om å sette varen tilbake så snart den oppdages.

![En bortkommen boks med babymais på hyllen med tomatpuré](../../../../../translated_images/no/stock-rogue-corn.be1f3ada8c457854.webp)

På bildet ovenfor er en boks med babymais satt på hyllen ved siden av tomatpuréen. Objektdetektoren har oppdaget den, slik at IoT-enheten kan varsle et menneske eller en robot om å sette boksen tilbake på riktig plass.

## Kall objektdetektoren fra IoT-enheten din

Objektdetektoren du trente i forrige leksjon, kan kalles fra IoT-enheten din.

### Oppgave – publiser en iterasjon av objektdetektoren

Iterasjoner publiseres fra Custom Vision-portalen.

1. Åpne Custom Vision-portalen på [CustomVision.ai](https://customvision.ai) og logg på hvis du ikke allerede har den åpen. Åpne deretter `stock-detector` prosjektet ditt.

1. Velg **Ytelse** -fanen blant alternativene øverst

1. Velg den nyeste iterasjonen fra *Iterasjoner* listen på siden

1. Velg **Publiser** -knappen for iterasjonen

    ![Publiser-knappen](../../../../../translated_images/no/custom-vision-object-detector-publish-button.34ee379fc650ccb9.webp)

1. I dialogboksen *Publiser modell* angir du *Prediksjonsressurs* til `stock-detector-prediction` ressursen du opprettet i forrige leksjon. La navnet stå som `Iteration2`, og velg **Publiser** -knappen.

1. Når den er publisert, velger du **Prediksjons-URL** -knappen. Da vises detaljer om prediksjons-API-et, som du trenger for å kalle modellen fra IoT-enheten din. Den nederste delen er merket *Hvis du har en bildefil*, og det er disse detaljene du trenger. Ta en kopi av URL-en som vises. Den vil ligne på:

    ```output
    https://<location>.api.cognitive.microsoft.com/customvision/v3.0/Prediction/<id>/detect/iterations/Iteration2/image
    ```

    Der `<location>` er plasseringen du brukte da du opprettet Custom Vision-ressursen din, og `<id>` er en lang ID som består av bokstaver og tall.

    Also take a copy of the *Prediction-Key* value. This is a secure key that you have to pass when you call the model. Only applications that pass this key are allowed to use the model, any other applications are rejected.

    ![The prediction API dialog showing the URL and key](../../../../../translated_images/no/custom-vision-prediction-key-endpoint.30c569ffd0338864.webp)

✅ Når en ny iterasjon publiseres, får den et annet navn. Hvordan tror du at du kan endre hvilken iterasjon en IoT-enhet bruker?

### Oppgave – kall objektdetektoren fra IoT-enheten din

Følg den relevante veiledningen nedenfor for å bruke objektdetektoren fra IoT-enheten din:

* [Arduino – Wio Terminal](wio-terminal-object-detector.md)
* [Enkeltkortmaskin – Raspberry Pi/Virtuell enhet](single-board-computer-object-detector.md)

## Avgrensningsbokser

Når du bruker objektdetektoren, får du ikke bare tilbake de oppdagede objektene med etikettene og sannsynlighetene deres, men også objektenes avgrensningsbokser. Disse angir hvor objektdetektoren oppdaget objektet med den angitte sannsynligheten.

> 💁 En avgrensningsboks er en boks som angir området der det oppdagede objektet befinner seg, altså en boks som definerer objektets grenser.

Resultatene av en prediksjon i **Prediksjoner** -fanen i Custom Vision viser avgrensningsboksene tegnet på bildet som ble sendt inn for prediksjon.

![4 bokser tomatpuré i en hylle med prediksjoner for de 4 registreringene: 35,8 %, 33,5 %, 25,7 % og 16,6 %](../../../../../translated_images/no/custom-vision-stock-prediction.942266ab1bcca341.webp)

På bildet ovenfor ble det oppdaget 4 bokser tomatpuré. Resultatene viser en rød firkant rundt hvert objekt som ble oppdaget på bildet, og angir avgrensningsboksen for objektet.

✅ Åpne prediksjonene i Custom Vision og se på avgrensningsboksene.

Avgrensningsbokser defineres med 4 verdier – topp, venstre, høyde og bredde. Verdiene går fra 0 til 1 og viser plasseringene som en prosentandel av bildestørrelsen. Origo (posisjonen 0,0) er øverst til venstre på bildet. Toppverdien er derfor avstanden fra toppen, og bunnen av avgrensningsboksen er toppen pluss høyden.

![En avgrensningsboks rundt en boks tomatpuré](../../../../../translated_images/no/bounding-box.1420a7ea0d3d15f7.webp)

Bildet ovenfor er 600 piksler bredt og 800 piksler høyt. Avgrensningsboksen starter 320 piksler ned, som gir en toppkoordinat på 0,4 (800 x 0,4 = 320). Fra venstre starter avgrensningsboksen 240 piksler inn, som gir en venstrekoordinat på 0,4 (600 x 0,4 = 240). Avgrensningsboksen er 240 piksler høy, som gir en høydeverdi på 0,3 (800 x 0,3 = 240). Avgrensningsboksen er 120 piksler bred, som gir en breddeverdi på 0,2 (600 x 0,2 = 120).

| Koordinat | Verdi |
| ---------- | ----: |
| Topp        | 0.4   |
| Venstre       | 0.4   |
| Høyde     | 0.3   |
| Bredde      | 0.2   |

Når du bruker prosentverdier fra 0 til 1, starter avgrensningsboksen 0,4 av veien bortover og nedover uansett hvilken størrelse bildet skaleres til, og den utgjør 0,3 av høyden og 0,2 av bredden.

Du kan bruke avgrensningsbokser sammen med sannsynligheter for å vurdere hvor nøyaktig en registrering er. En objektdetektor kan for eksempel oppdage flere objekter som overlapper, for eksempel ved å registrere én boks inni en annen. Koden din kan undersøke avgrensningsboksene, forstå at dette er umulig og ignorere objekter som overlapper betydelig med andre objekter.

![To avgrensningsbokser som overlapper en boks tomatpuré](../../../../../translated_images/no/overlap-object-detection.d431e03cae75072a.webp)

I eksemplet ovenfor angav én avgrensningsboks en predikert boks tomatpuré med 78,3 % sannsynlighet. En annen avgrensningsboks er litt mindre og ligger inni den første, med en sannsynlighet på 64,3 %. Koden din kan kontrollere avgrensningsboksene, se at de overlapper fullstendig og ignorere den lavere sannsynligheten, siden det ikke er mulig at én boks befinner seg inni en annen.

✅ Kan du tenke på en situasjon der det er riktig å oppdage ett objekt inni et annet?

## Tren modellen på nytt

Som med bildekategorisereren kan du trene modellen på nytt ved hjelp av data som er samlet inn av IoT-enheten din. Bruk av data fra den virkelige verden sørger for at modellen fungerer godt når den brukes fra IoT-enheten din.

I motsetning til bildekategorisereren kan du ikke bare merke et bilde. Du må i stedet gå gjennom hver avgrensningsboks modellen oppdaget. Hvis boksen er rundt feil objekt, må den slettes. Hvis den er på feil sted, må den justeres.

### Oppgave – tren modellen på nytt

1. Sørg for at du har tatt en rekke bilder med IoT-enheten din.

1. Fra **Prediksjoner** -fanen velger du et bilde. Du vil se røde bokser som viser avgrensningsboksene til de oppdagede objektene.

1. Gå gjennom hver avgrensningsboks. Velg den først for å se et popup-vindu med etiketten. Bruk håndtakene i hjørnene av avgrensningsboksen til å justere størrelsen om nødvendig. Hvis etiketten er feil, fjerner du den med **X** -knappen og legger til riktig etikett. Hvis avgrensningsboksen ikke inneholder et objekt, sletter du den med søppelbøtteknappen.

1. Lukk redigeringsprogrammet når du er ferdig. Bildet flyttes da fra **Prediksjoner** -fanen til **Treningsbilder** -fanen. Gjenta prosessen for alle prediksjonene.

1. Bruk **Tren** -knappen for å trene modellen på nytt. Når den er ferdigtrent, publiserer du iterasjonen og oppdaterer IoT-enheten slik at den bruker URL-en til den nye iterasjonen.

1. Distribuer koden på nytt, og test IoT-enheten din.

## Tell lagerbeholdningen

Ved å kombinere antallet oppdagede objekter med avgrensningsboksene kan du telle lagerbeholdningen i en hylle.

### Oppgave – tell lagerbeholdningen

Følg den relevante veiledningen nedenfor for å telle lagerbeholdningen ved hjelp av resultatene fra objektdetektoren på IoT-enheten din:

* [Arduino – Wio Terminal](wio-terminal-count-stock.md)
* [Enkeltkortmaskin – Raspberry Pi/Virtuell enhet](single-board-computer-count-stock.md)

---

## 🚀 Utfordring

Kan du oppdage varer som ikke hører hjemme der? Tren modellen på flere objekter, og oppdater deretter appen slik at den varsler deg hvis feil varer oppdages.

Du kan kanskje også gå et skritt videre og oppdage varer som står ved siden av hverandre på samme hylle, og se om noe har blitt satt på feil plass ved å definere grenser for avgrensningsboksene.

## Quiz etter leksjonen

[Quiz etter leksjonen](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/40)

## Repetisjon og selvstudium

* Lær mer om hvordan du utformer et ende-til-ende-system for lagerdeteksjon i [veiledningen om mønsteret for deteksjon av utsolgte varer ved kantenheter på Microsoft Docs](https://docs.microsoft.com/hybrid/app-solutions/pattern-out-of-stock-at-edge?WT.mc_id=academic-17441-jabenn)
* Lær om andre måter å bygge ende-til-ende-løsninger for detaljhandelen ved å kombinere ulike IoT- og skytjenester ved å se denne [Bak kulissene i en detaljhandelsløsning – praktisk demonstrasjon! videoen på YouTube](https://www.youtube.com/watch?v=m3Pc300x2Mw).

## Oppgave

[Bruk objektdetektoren din på kantenheten](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokumentet er oversatt ved hjelp av AI-oversettelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selv om vi streber etter nøyaktighet, vær oppmerksom på at automatiske oversettelser kan inneholde feil eller unøyaktigheter. Det opprinnelige dokumentet på originalspråket skal betraktes som den autoritative kilden. For kritisk informasjon anbefales profesjonell menneskelig oversettelse. Vi er ikke ansvarlige for eventuelle misforståelser eller feiltolkninger som oppstår ved bruk av denne oversettelsen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->