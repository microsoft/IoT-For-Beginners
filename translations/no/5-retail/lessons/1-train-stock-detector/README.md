# Tren en objektdetektor

![En sketchnote-oversikt over denne leksjonen](../../../../../translated_images/no/lesson-19.cf6973cecadf080c.webp)

> Sketchnote av [Nitya Narasimhan](https://github.com/nitya). Klikk på bildet for å se en større versjon.

Denne videoen gir en oversikt over objektdeteksjon med Azure Custom Vision, en tjeneste som blir gjennomgått i denne leksjonen.

[![Custom Vision 2 – objektdeteksjon gjort enkelt | The Xamarin Show](https://img.youtube.com/vi/wtTYSyBUpFc/0.jpg)](https://www.youtube.com/watch?v=wtTYSyBUpFc)

> 🎥 Klikk på bildet ovenfor for å se videoen

## Quiz før leksjonen

[Quiz før leksjonen](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/37)

## Introduksjon

I det forrige prosjektet brukte du kunstig intelligens til å trene en bildegjenkjenningsmodell – en modell som kan avgjøre om et bilde inneholder noe, for eksempel moden eller umoden frukt. En annen type KI-modell som kan brukes med bilder, er objektdeteksjon. Disse modellene klassifiserer ikke et bilde etter merkelapper. I stedet trenes de til å gjenkjenne objekter og finne dem i bilder. De oppdager ikke bare at objektet finnes i bildet, men også hvor i bildet det befinner seg. Dermed kan du telle objekter i bilder.

I denne leksjonen lærer du om objektdeteksjon, blant annet hvordan det kan brukes i detaljhandelen. Du lærer også hvordan du trener en objektdetektor i skyen.

I denne leksjonen skal vi gå gjennom:

* [Objektdeteksjon](#object-detection)
* [Bruk objektdeteksjon i detaljhandelen](#use-object-detection-in-retail)
* [Tren en objektdetektor](#train-an-object-detector)
* [Test objektdetektoren](#test-your-object-detector)
* [Tren objektdetektoren på nytt](#retrain-your-object-detector)

## Objektdeteksjon

Objektdeteksjon innebærer å oppdage objekter i bilder ved hjelp av KI. I motsetning til bildegjenkjenningsmodellen du trente i det forrige prosjektet, handler ikke objektdeteksjon om å forutsi den beste merkelappen for bildet som helhet, men om å finne ett eller flere objekter i et bilde.

### Objektdeteksjon kontra bildegjenkjenning

Bildegjenkjenning handler om å klassifisere et bilde som helhet – hvor sannsynlig det er at hele bildet samsvarer med hver merkelapp. Du får sannsynligheter for alle merkelappene som ble brukt til å trene modellen.

![Bildegjenkjenning av cashewnøtter og tomatpuré](../../../../../translated_images/no/image-classifier-cashews-tomato.bc2e16ab8f05cf9a.webp)

I eksemplet ovenfor klassifiseres to bilder med en modell som er trent til å klassifisere bokser med cashewnøtter eller hermetikkbokser med tomatpuré. Det første bildet viser en boks med cashewnøtter, og bildegjenkjenningsmodellen gir to resultater:

| Merkelapp            | Sannsynlighet |
| -------------- | ----------: |
| `cashew nuts`  | 98.4%       |
| `tomato paste` | 1.6%        |

Det andre bildet viser en hermetikkboks med tomatpuré, og resultatene er:

| Merkelapp            | Sannsynlighet |
| -------------- | ----------: |
| `cashew nuts`  | 0.7%        |
| `tomato paste` | 99.3%       |

Du kan bruke disse verdiene sammen med en prosentbasert terskel for å forutsi hva bildet inneholder. Men hva om et bilde inneholdt flere hermetikkbokser med tomatpuré, eller både cashewnøtter og tomatpuré? Resultatene ville sannsynligvis ikke gitt deg det du ønsker. Det er her objektdeteksjon kommer inn.

Objektdeteksjon innebærer å trene en modell til å gjenkjenne objekter. I stedet for å gi modellen bilder som inneholder objektet og fortelle den at hvert bilde tilhører én eller en annen merkelapp, markerer du området i bildet som inneholder det bestemte objektet, og merker det. Du kan merke ett eller flere objekter i et bilde. På denne måten lærer modellen hvordan selve objektet ser ut, ikke bare hvordan bilder som inneholder objektet ser ut.

Når du deretter bruker modellen til å forutsi innholdet i bilder, får du ikke en liste over merkelapper og prosentverdier, men en liste over objekter som er oppdaget, med avgrensningsboksene deres og sannsynligheten for at objektet samsvarer med den tilordnede merkelappen.

> 🎓 *Avgrensningsbokser* er boksene rundt et objekt.

![Objektdeteksjon av cashewnøtter og tomatpuré](../../../../../translated_images/no/object-detector-cashews-tomato.1af7c26686b4db0e.webp)

Bildet ovenfor inneholder både en boks med cashewnøtter og tre hermetikkbokser med tomatpuré. Objektdetektoren oppdaget cashewnøttene og returnerte avgrensningsboksen som omslutter dem, sammen med sannsynligheten for at boksen inneholder objektet – i dette tilfellet 97,6 %. Objektdetektoren oppdaget også tre hermetikkbokser med tomatpuré og viser tre separate avgrensningsbokser, én for hver oppdagede boks. Hver boks har en sannsynlighetsprosent for at avgrensningsboksen inneholder en hermetikkboks med tomatpuré.

✅ Tenk på noen ulike situasjoner der du kanskje vil bruke KI-modeller som arbeider med bilder. Hvilke av dem krever bildegjenkjenning, og hvilke krever objektdeteksjon?

### Slik fungerer objektdeteksjon

Objektdeteksjon bruker komplekse ML-modeller. Disse modellene deler bildet inn i flere celler og kontrollerer deretter om sentrum av avgrensningsboksen er sentrum av et bilde som samsvarer med ett av bildene som ble brukt til å trene modellen. Du kan tenke på det som å kjøre en bildegjenkjenningsmodell over ulike deler av bildet for å lete etter treff.

> 💁 Dette er en kraftig forenkling. Det finnes mange metoder for objektdeteksjon, og du kan lese mer om dem på [Wikipedia-siden om objektdeteksjon](https://wikipedia.org/wiki/Object_detection).

Det finnes en rekke ulike modeller som kan utføre objektdeteksjon. En særlig kjent modell er [YOLO (You only look once)](https://pjreddie.com/darknet/yolo/), som er svært rask og kan oppdage 20 ulike objektklasser, for eksempel mennesker, hunder, flasker og biler.

✅ Les om YOLO-modellen på [pjreddie.com/darknet/yolo/](https://pjreddie.com/darknet/yolo/)

Objektdeteksjonsmodeller kan trenes på nytt ved hjelp av overføringslæring for å oppdage egendefinerte objekter.

## Bruk objektdeteksjon i detaljhandelen

Objektdeteksjon har mange bruksområder i detaljhandelen. Noen eksempler er:

* **Lagerkontroll og opptelling** – gjenkjenne når det er lite varer igjen i butikkhyllene. Hvis lagerbeholdningen er for lav, kan ansatte eller roboter varsles slik at hyllene fylles opp igjen.
* **Maskegjenkjenning** – i butikker med krav om munnbind under folkehelsehendelser kan objektdeteksjon gjenkjenne personer med og uten munnbind.
* **Automatisert betaling** – oppdage varer som tas fra hyllene i automatiserte butikker og belaste kundene på riktig måte.
* **Fareoppdagelse** – oppdage ødelagte gjenstander på gulvet eller sølte væsker og varsle rengjøringspersonalet.

✅ Undersøk saken: Hvilke andre bruksområder kan objektdeteksjon ha i detaljhandelen?

## Tren en objektdetektor

Du kan trene en objektdetektor med Custom Vision på omtrent samme måte som du trente en bildegjenkjenningsmodell.

### Oppgave – opprett en objektdetektor

1. Opprett en ressursgruppe for dette prosjektet, og kall den `stock-detector`

1. Opprett en gratis Custom Vision-treningsressurs og en gratis Custom Vision-prediksjonsressurs i `stock-detector` ressursgruppen. Gi dem navnene `stock-detector-training` og `stock-detector-prediction`.

    > 💁 Du kan bare ha én gratis treningsressurs og én gratis prediksjonsressurs, så pass på at du har ryddet opp etter prosjektene fra de tidligere leksjonene.

    > ⚠️ Du kan se på [instruksjonene for å opprette trenings- og prediksjonsressurser fra prosjekt 4, leksjon 1 hvis du trenger det](../../../4-manufacturing/lessons/1-train-fruit-detector/README.md#task---create-a-cognitive-services-resource).

1. Åpne Custom Vision-portalen på [CustomVision.ai](https://customvision.ai), og logg på med Microsoft-kontoen du brukte for Azure-kontoen din.

1. Følg delen [Opprett et nytt prosjekt i hurtigstartveiledningen for å bygge en objektdetektor i Microsoft-dokumentasjonen](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/get-started-build-detector?WT.mc_id=academic-17441-jabenn#create-a-new-project) for å opprette et nytt Custom Vision-prosjekt. Brukergrensesnittet kan endres, og denne dokumentasjonen er alltid den mest oppdaterte referansen.

    Kall prosjektet ditt `stock-detector`.

    Når du oppretter prosjektet, må du passe på å bruke `stock-detector-training` ressursen du opprettet tidligere. Bruk *Objektdeteksjon* som prosjekttype, og *Produkter i hyller* som domene.

    ![Innstillingene for Custom Vision-prosjektet med navnet fruit-quality-detector, uten beskrivelse, ressursen fruit-quality-detector-training, prosjekttypen klassifisering, klassifiseringstypen flerk klasse og domenet mat](../../../../../translated_images/no/custom-vision-create-object-detector-project.32d4fb9aa8e7e737.webp)

    ✅ Domenet for produkter i hyller er spesielt beregnet på å oppdage varer i butikkhyller. Les mer om de ulike domenene i [dokumentasjonen Velg et domene på Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/select-domain?WT.mc_id=academic-17441-jabenn#object-detection)

✅ Bruk litt tid på å utforske Custom Vision-brukergrensesnittet for objektdetektoren din.

### Oppgave – tren objektdetektoren

For å trene modellen trenger du et sett med bilder som inneholder objektene du vil oppdage.

1. Samle inn bilder som inneholder objektet du vil oppdage. Du trenger minst 15 bilder av hvert objekt fra ulike vinkler og under ulike lysforhold, men jo flere, desto bedre. Denne objektdetektoren bruker domenet *Produkter i hyller* så prøv å plassere objektene som om de sto i en butikkhylle. Du trenger også noen bilder for å teste modellen. Hvis du skal oppdage mer enn ett objekt, trenger du testbilder som inneholder alle objektene.

    > 💁 Bilder med flere ulike objekter teller med i minstekravet på 15 bilder for hvert objekt i bildet.

    Bildene bør være PNG- eller JPEG-filer og mindre enn 6 MB. Hvis du for eksempel tar dem med en iPhone, kan de være HEIC-bilder med høy oppløsning, og må derfor konverteres og kanskje gjøres mindre. Jo flere bilder, desto bedre, og du bør ha omtrent like mange modne og umodne.

    Modellen er utviklet for produkter i hyller, så prøv å ta bilder av objektene i hyller.

    Du finner noen eksempelbilder du kan bruke, i [images](../../../../../5-retail/lessons/1-train-stock-detector/images) -mappen med cashewnøtter og tomatpuré.

1. Følg delen [Last opp og merk bilder i hurtigstartveiledningen for å bygge en objektdetektor i Microsoft-dokumentasjonen](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/get-started-build-detector?WT.mc_id=academic-17441-jabenn#upload-and-tag-images) for å laste opp treningsbildene dine. Opprett relevante merkelapper ut fra hvilke typer objekter du vil oppdage.

    ![Opplastingsdialogene som viser opplasting av bilder av modne og umodne bananer](../../../../../translated_images/no/image-upload-object-detector.77c7892c3093cb59.webp)

    Når du tegner avgrensningsbokser rundt objekter, må de sitte tett rundt objektet. Det kan ta litt tid å markere alle bildene, men verktøyet oppdager hva det tror er avgrensningsboksene, slik at arbeidet går raskere.

    ![Merking av tomatpuré](../../../../../translated_images/no/object-detector-tag-tomato-paste.f47c362fb0f0eb58.webp)

    > 💁 Hvis du har mer enn 15 bilder av hvert objekt, kan du trene etter 15 bilder og deretter bruke funksjonen **Foreslåtte merkelapper** Denne funksjonen bruker den trente modellen til å oppdage objektene i bilder som ikke er merket. Du kan deretter bekrefte de oppdagede objektene eller avvise dem og tegne avgrensningsboksene på nytt. Dette kan spare deg for *mye* tid.

1. Følg delen [Tren detektoren i hurtigstartveiledningen for å bygge en objektdetektor i Microsoft-dokumentasjonen](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/get-started-build-detector?WT.mc_id=academic-17441-jabenn#train-the-detector) for å trene objektdetektoren med de merkede bildene dine.

    Du får velge en treningstype. Velg **Hurtigtrening**.

Objektdetektoren trenes deretter. Det tar noen minutter å fullføre treningen.

## Test objektdetektoren

Når objektdetektoren er trent, kan du teste den ved å gi den nye bilder der den skal oppdage objekter.

### Oppgave – test objektdetektoren

1. Bruk knappen **Hurtigtest** til å laste opp testbilder og kontrollere at objektene blir oppdaget. Bruk testbildene du opprettet tidligere, ikke noen av bildene du brukte til trening.

    ![3 hermetikkbokser med tomatpuré oppdaget med sannsynligheter på 38 %, 35,5 % og 34,6 %](../../../../../translated_images/no/object-detector-detected-tomato-paste.52656fe87af4c37b.webp)

1. Prøv alle testbildene du har tilgang til, og se på sannsynlighetene.

## Tren objektdetektoren på nytt

Når du tester objektdetektoren, gir den kanskje ikke resultatene du forventer, akkurat som med bildegjenkjenningsmodellene i det forrige prosjektet. Du kan forbedre objektdetektoren ved å trene den på nytt med bilder den klassifiserer feil.

Hver gang du utfører en prediksjon med hurtigtestalternativet, lagres bildet og resultatene. Du kan bruke disse bildene til å trene modellen på nytt.

1. Bruk fanen **Prediksjoner** til å finne bildene du brukte til testing

1. Bekreft alle riktige deteksjoner, slett de feilaktige, og legg til eventuelle manglende objekter.

1. Tren modellen på nytt, og test den igjen.

---

## 🚀 Utfordring

Hva tror du skjer hvis du bruker objektdetektoren på gjenstander som ligner på hverandre, for eksempel hermetikkbokser med tomatpuré og hakkede tomater fra samme merke?

Hvis du har gjenstander som ligner på hverandre, kan du teste dette ved å legge til bilder av dem i objektdetektoren.

## Quiz etter leksjonen

[Quiz etter leksjonen](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/38)

## Gjennomgang og selvstudium

* Da du trente objektdetektoren, så du verdier for *presisjon*, *gjenfinning*, og *mAP* som måler kvaliteten på modellen du opprettet. Les om hva disse verdiene betyr i [delen Evaluer detektoren i hurtigstartveiledningen for å bygge en objektdetektor i Microsoft-dokumentasjonen](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/get-started-build-detector?WT.mc_id=academic-17441-jabenn#evaluate-the-detector)
* Les mer om objektdeteksjon på [Wikipedia-siden om objektdeteksjon](https://wikipedia.org/wiki/Object_detection)

## Oppgave

[Sammenlign domener](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokumentet er oversatt ved hjelp av AI-oversettelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selv om vi streber etter nøyaktighet, vær oppmerksom på at automatiske oversettelser kan inneholde feil eller unøyaktigheter. Det opprinnelige dokumentet på originalspråket skal betraktes som den autoritative kilden. For kritisk informasjon anbefales profesjonell menneskelig oversettelse. Vi er ikke ansvarlige for eventuelle misforståelser eller feiltolkninger som oppstår ved bruk av denne oversettelsen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->