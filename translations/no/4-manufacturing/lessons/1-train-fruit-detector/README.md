# Tren en fruktkvalitetsdetektor

![En sketchnote-oversikt over denne leksjonen](../../../../../translated_images/no/lesson-15.843d21afdc6fb2bb.webp)

> Sketchnote av [Nitya Narasimhan](https://github.com/nitya). Klikk på bildet for å se en større versjon.

Denne videoen gir en oversikt over Azure Custom Vision-tjenesten, som vi skal se nærmere på i denne leksjonen.

[![Custom Vision – maskinlæring gjort enkelt | The Xamarin Show](https://img.youtube.com/vi/TETcDLJlWR4/0.jpg)](https://www.youtube.com/watch?v=TETcDLJlWR4)

> 🎥 Klikk på bildet ovenfor for å se videoen

## Quiz før leksjonen

[Quiz før leksjonen](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/29)

## Introduksjon

Den siste tidens fremvekst av kunstig intelligens (AI) og maskinlæring (ML) gir dagens utviklere et bredt spekter av muligheter. ML-modeller kan trenes opp til å gjenkjenne ulike ting i bilder, blant annet umoden frukt. Dette kan brukes i IoT-enheter for å sortere råvarer enten under innhøstingen eller under bearbeiding på fabrikker eller lager.

I denne leksjonen lærer du om bildegjenkjenning – bruk av ML-modeller til å skille mellom bilder av ulike ting. Du lærer å trene en bildegjenkjenningsmodell til å skille mellom frukt av god og dårlig kvalitet, enten den er umoden, overmoden, støtt eller råtten.

I denne leksjonen skal vi gå gjennom:

* [Bruk av AI og ML til å sortere mat](#using-ai-and-ml-to-sort-food)
* [Bildegjenkjenning ved hjelp av maskinlæring](#image-classification-via-machine-learning)
* [Tren en bildegjenkjenningsmodell](#train-an-image-classifier)
* [Test bildegjenkjenningsmodellen](#test-your-image-classifier)
* [Tren bildegjenkjenningsmodellen på nytt](#retrain-your-image-classifier)

## Bruk av AI og ML til å sortere mat

Det er vanskelig å brødfø verdens befolkning, særlig til en pris som gjør mat rimelig for alle. Arbeidskraft er en av de største kostnadene, så bøndene tar i stadig større grad i bruk automatisering og verktøy som IoT for å redusere arbeidskostnadene. Manuell innhøsting er arbeidskrevende (og ofte svært slitsomt arbeid), og blir erstattet av maskiner, særlig i rikere land. Selv om det koster mindre å høste inn med maskiner, har det en ulempe – det blir vanskeligere å sortere maten mens den høstes inn.

Ikke alle avlinger modnes jevnt. Tomater kan for eksempel fortsatt ha noen grønne frukter på planten når flertallet er klare til innhøsting. Selv om det er bortkastet å høste dem inn så tidlig, er det billigere og enklere for bonden å høste alt med maskiner og sortere bort den umodne avlingen senere.

✅ Ta en titt på ulike frukter eller grønnsaker som vokser på gårder eller i hagen din, eller som du finner i butikker. Har de alle samme modningsgrad, eller ser du variasjoner?

Da innhøstingen ble automatisert, flyttet sorteringen av råvarene fra innhøstingsstedet til fabrikken. Maten ble fraktet på lange transportbånd, der arbeidslag gikk gjennom råvarene og fjernet alt som ikke holdt den nødvendige kvalitetsstandarden. Maskiner gjorde innhøstingen billigere, men det kostet fortsatt å sortere maten manuelt.

![Hvis en rød tomat oppdages, fortsetter den uforstyrret videre. Hvis en grønn tomat oppdages, vippes den ned i en avfallsbeholder med en spak](../../../../../translated_images/no/optical-tomato-sorting.61aa134bdda4e5b1.webp)

Neste utviklingstrinn var å bruke maskiner til sortering, enten innebygd i innhøstingsmaskinen eller i foredlingsanleggene. Den første generasjonen av disse maskinene brukte optiske sensorer til å oppdage farger og styre aktuatorer som skjøv grønne tomater ned i en avfallsbeholder ved hjelp av spaker eller luftstøt. De røde tomatene fortsatte videre på et nettverk av transportbånd.

I denne videoen oppdages grønne tomater når de faller fra ett transportbånd til et annet, og de vippes ned i en beholder ved hjelp av spaker.

✅ Hvilke forhold må være til stede på en fabrikk eller ute på et jorde for at disse optiske sensorene skal fungere riktig?

De nyeste sorteringsmaskinene utnytter AI og ML og bruker modeller som er trent til å skille gode råvarer fra dårlige. De baserer seg ikke bare på tydelige fargeforskjeller, som grønne og røde tomater, men også på mer subtile forskjeller i utseendet som kan tyde på sykdom eller støtskader.

## Bildegjenkjenning ved hjelp av maskinlæring

Tradisjonell programmering innebærer at du tar data, bruker en algoritme på dataene og får et resultat. I det forrige prosjektet tok du for eksempel GPS-koordinater og en geogjerde, brukte en algoritme fra Azure Maps og fikk vite om punktet befant seg innenfor eller utenfor geogjerdet. Du legger inn mer data og får flere resultater.

![Tradisjonell utvikling tar inndata og en algoritme og gir utdata. Maskinlæring bruker inn- og utdata til å trene en modell, og modellen kan bruke nye inndata til å generere nye utdata](../../../../../translated_images/no/traditional-vs-ml.5c20c169621fa539.webp)

Maskinlæring snur dette på hodet – du starter med data og kjente resultater, og maskinlæringsalgoritmen lærer av dataene. Deretter kan du bruke den trente algoritmen, som kalles en *maskinlæringsmodell* eller *modell*, til å legge inn nye data og få nye resultater.

> 🎓 Prosessen der en maskinlæringsalgoritme lærer av dataene, kalles *trening*. Inndataene og de kjente resultatene kalles *treningsdata*.

Du kan for eksempel gi en modell millioner av bilder av umodne bananer som treningsdata, og angi `unripe`som treningsresultat. Deretter kan du gi den millioner av bilder av modne bananer som treningsdata og angi `ripe`som resultat. ML-algoritmen lager da en modell basert på disse dataene. Når du så gir modellen et nytt bilde av en banan, vil den forutsi om bananen på bildet er moden eller umoden.

> 🎓 Resultatene fra ML-modeller kalles *prediksjoner*

![To bananer: én moden med en prediksjon på 99,7 % moden og 0,3 % umoden, og én umoden med en prediksjon på 1,4 % moden og 98,6 % umoden](../../../../../translated_images/no/bananas-ripe-vs-unripe-predictions.8d0e2034014aa50e.webp)

ML-modeller gir ikke et binært svar, men sannsynligheter. Modellen kan for eksempel få et bilde av en banan og forutsi at den er `ripe` med 99,7 % sannsynlighet, og `unripe` med 0,3 % sannsynlighet. Koden din velger deretter den beste prediksjonen og avgjør at bananen er moden.

ML-modellen som brukes til å gjenkjenne bilder som dette, kalles en *bildeklassifikator* – den får bilder med etiketter og klassifiserer deretter nye bilder basert på disse etikettene.

> 💁 Dette er en forenkling, og det finnes mange andre måter å trene modeller på som ikke alltid krever merkede utdata, for eksempel usupervisert læring. Hvis du vil lære mer om ML, kan du ta en titt på [ML for nybegynnere, et kurs i maskinlæring med 24 leksjoner](https://aka.ms/ML-beginners).

## Tren en bildegjenkjenningsmodell

For å trene en bildegjenkjenningsmodell på en god måte trenger du millioner av bilder. Men når du først har trent en bildegjenkjenningsmodell på millioner eller milliarder av ulike bilder, kan du bruke den på nytt og trene den videre med et lite utvalg bilder for å oppnå gode resultater. Denne prosessen kalles *overføringslæring*.

> 🎓 Overføringslæring innebærer at læringen fra en eksisterende ML-modell overføres til en ny modell basert på nye data.

Når en bildegjenkjenningsmodell er trent på et bredt utvalg bilder, er den svært god til å gjenkjenne former, farger og mønstre. Med overføringslæring kan modellen bruke det den allerede har lært om å gjenkjenne deler av bilder, til å gjenkjenne nye bilder.

![Når du først kan gjenkjenne former, kan de settes sammen på ulike måter for å lage en båt eller en katt](../../../../../translated_images/no/shapes-to-images.1a309f0ea88dd66f.webp)

Du kan tenke på dette som en barnebok med figurer: Når du først kan kjenne igjen en halvsirkel, et rektangel og en trekant, kan du gjenkjenne en seilbåt eller en katt avhengig av hvordan figurene er satt sammen. Bildeklassifikatoren kan gjenkjenne formene, og overføringslæringen lærer den hvilke kombinasjoner som danner en båt eller en katt – eller en moden banan.

Det finnes mange verktøy som kan hjelpe deg med dette, blant annet skybaserte tjenester som kan hjelpe deg med å trene modellen og deretter bruke den via nett-API-er.

> 💁 Det krever mye datakraft å trene slike modeller, vanligvis fra grafikkprosessorer, eller GPU-er. Den samme spesialiserte maskinvaren som får spillene på Xbox til å se fantastiske ut, kan også brukes til å trene maskinlæringsmodeller. Med skyen kan du leie tilgang til kraftige datamaskiner med GPU-er for å trene modellene, slik at du får den datakraften du trenger, akkurat så lenge du trenger den.

## Custom Vision

Custom Vision er et skybasert verktøy for trening av bildegjenkjenningsmodeller. Du kan trene en klassifikator med bare et lite antall bilder. Du kan laste opp bilder via en nettportal, et nett-API eller et SDK, og gi hvert bilde en *etikett* som angir klassifiseringen av bildet. Deretter trener du modellen og tester hvor godt den fungerer. Når du er fornøyd med modellen, kan du publisere versjoner av den som kan brukes via et nett-API eller et SDK.

![Azure Custom Vision-logoen](../../../../../translated_images/no/custom-vision-logo.d3d4e7c8a87ec9da.webp)

> 💁 Du kan trene en Custom Vision-modell med bare fem bilder per klassifisering, men flere bilder gir bedre resultater. Du kan få bedre resultater med minst 30 bilder.

Custom Vision er en del av en rekke AI-verktøy fra Microsoft som kalles Cognitive Services. Dette er AI-verktøy som kan brukes uten trening eller med en liten mengde trening. De omfatter talegjenkjenning og -oversettelse, språkforståelse og bildeanalyse. Tjenestene er tilgjengelige i Azure med et gratisnivå.

> 💁 Gratisnivået er mer enn nok til å opprette en modell, trene den og deretter bruke den i utviklingsarbeid. Du kan lese om begrensningene for gratisnivået på siden [Custom Vision-grenser og -kvoter i Microsoft-dokumentasjonen](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/limits-and-quotas?WT.mc_id=academic-17441-jabenn).

### Oppgave – opprett en Cognitive Services-ressurs

For å bruke Custom Vision må du først opprette to Cognitive Services-ressurser i Azure ved hjelp av Azure CLI: én for trening med Custom Vision og én for prediksjon med Custom Vision.

1. Opprett en ressursgruppe for dette prosjektet med navnet `fruit-quality-detector`

1. Bruk følgende kommando til å opprette en gratis Custom Vision-ressurs for trening:

    ```sh
    az cognitiveservices account create --name fruit-quality-detector-training \
                                        --resource-group fruit-quality-detector \
                                        --kind CustomVision.Training \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    Erstatt `<location>` med plasseringen du brukte da du opprettet ressursgruppen.

    This will create a Custom Vision training resource in your Resource Group. It will be called `fruit-quality-detector-training` and use the `F0` sku, which is the free tier. The `--yes` option means you agree to the terms and conditions of the cognitive services.

> 💁 Bruk `S0` SKU-en hvis du allerede har en gratis konto for Cognitive Services.

1. Bruk følgende kommando til å opprette en gratis Custom Vision-ressurs for prediksjon:

    ```sh
    az cognitiveservices account create --name fruit-quality-detector-prediction \
                                        --resource-group fruit-quality-detector \
                                        --kind CustomVision.Prediction \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    Erstatt `<location>` med plasseringen du brukte da du opprettet ressursgruppen.

    This will create a Custom Vision prediction resource in your Resource Group. It will be called `fruit-quality-detector-prediction` and use the `F0` sku, which is the free tier. The `--yes` option means you agree to the terms and conditions of the cognitive services.

### Oppgave – opprett et bildegjenkjenningsprosjekt

1. Åpne Custom Vision-portalen på [CustomVision.ai](https://customvision.ai), og logg på med Microsoft-kontoen du brukte for Azure-kontoen din.

1. Følg delen [Opprett et nytt prosjekt i hurtigstartveiledningen for å bygge en klassifikator i Microsoft-dokumentasjonen](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-build-a-classifier?WT.mc_id=academic-17441-jabenn#create-a-new-project) for å opprette et nytt Custom Vision-prosjekt. Brukergrensesnittet kan endre seg, og dokumentasjonen er alltid den mest oppdaterte referansen.

    Kall prosjektet ditt `fruit-quality-detector`.

    Når du oppretter prosjektet, må du passe på å bruke `fruit-quality-detector-training` ressursen du opprettet tidligere. Velg *klassifisering* som prosjekttype, *flerklasse* som klassifiseringstype og *mat* som domene.

    ![Innstillingene for Custom Vision-prosjektet: navnet er fruit-quality-detector, ingen beskrivelse, ressursen er fruit-quality-detector-training, prosjekttypen er klassifisering, klassifiseringstypen er flerklasse, og domenet er mat](../../../../../translated_images/no/custom-vision-create-project.cf46325b92d8b131.webp)

✅ Bruk litt tid på å utforske brukergrensesnittet i Custom Vision for bildegjenkjenningsmodellen din.

### Oppgave – tren bildegjenkjenningsprosjektet

For å trene en bildegjenkjenningsmodell trenger du flere bilder av frukt av både god og dårlig kvalitet, som du kan merke som god eller dårlig. Du kan for eksempel bruke en moden og en overmoden banan.

> 💁 Disse klassifikatorene kan klassifisere bilder av hva som helst, så hvis du ikke har frukt med ulik kvalitet tilgjengelig, kan du bruke to forskjellige frukttyper eller katter og hunder!

Ideelt sett bør hvert bilde bare vise frukten, med enten en ensartet bakgrunn eller mange ulike bakgrunner. Pass på at det ikke er noe i bakgrunnen som er spesielt for moden eller umoden frukt.

> 💁 Det er viktig å unngå bestemte bakgrunner eller spesifikke gjenstander som ikke har noe med det som klassifiseres for hver etikett å gjøre. Ellers kan klassifikatoren ende opp med å klassifisere ut fra bakgrunnen. En klassifikator for hudkreft ble trent på både normale og kreftfremkallende føflekker. Alle bildene av de kreftfremkallende føflekkene hadde linjaler ved siden av seg for å måle størrelsen. Det viste seg at klassifikatoren var nesten 100 % nøyaktig til å finne linjaler på bilder, ikke kreftfremkallende føflekker.

Bildeklassifikatorer kjører med svært lav oppløsning. Custom Vision kan for eksempel ta imot trenings- og prediksjonsbilder på opptil 10240x10240, men trener og kjører modellen på bilder på 227x227. Større bilder skaleres ned til denne størrelsen, så pass på at det du klassifiserer, utgjør en stor del av bildet. Ellers kan det bli for lite i det mindre bildet som klassifikatoren bruker.

1. Samle inn bilder til klassifikatoren. Du trenger minst 5 bilder for hver etikett for å trene klassifikatoren, men jo flere, desto bedre. Du trenger også noen ekstra bilder for å teste klassifikatoren. Alle disse bildene bør vise det samme, men være ulike bilder. For eksempel:

    * Ta minst 7 bilder av hver av 2 modne bananer fra noen ulike vinkler (5 til trening, 2 til testing), men helst flere.

        ![Bilder av 2 forskjellige bananer](../../../../../translated_images/no/banana-training-images.530eb203346d73bc.webp)

    * Gjenta den samme prosessen med 2 umodne bananer

    Du bør ha minst 10 treningsbilder, med minst 5 modne og 5 umodne, og 4 testbilder, 2 modne og 2 umodne. Bildene bør være PNG- eller JPEG-filer på under 6 MB. Hvis du for eksempel lager dem med en iPhone, kan de være HEIC-bilder med høy oppløsning, så de må konverteres og kanskje også forminskes. Jo flere bilder, desto bedre, og du bør ha omtrent like mange modne som umodne.

    Hvis du ikke har både moden og umoden frukt, kan du bruke ulike typer frukt eller to andre gjenstander du har tilgjengelig. Du kan også finne noen eksempelbilder i [bilder](../../../../../4-manufacturing/lessons/1-train-fruit-detector/images) mappen med modne og umodne bananer som du kan bruke.

1. Følg [delen «Last opp og merk bilder» i hurtigstartveiledningen for å bygge en klassifikator i Microsoft-dokumentasjonen](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-build-a-classifier?WT.mc_id=academic-17441-jabenn#upload-and-tag-images) for å laste opp treningsbildene dine. Merk den modne frukten som `ripe`, og den umodne frukten som `unripe`.

    ![Opplastingsdialogene viser opplasting av bilder av modne og umodne bananer](../../../../../translated_images/no/image-upload-bananas.0751639f3815e0ec.webp)

1. Følg [delen «Tren klassifikatoren» i hurtigstartveiledningen for å bygge en klassifikator i Microsoft-dokumentasjonen](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-build-a-classifier?WT.mc_id=academic-17441-jabenn#train-the-classifier) for å trene bildek klassifikatoren med bildene du har lastet opp.

    Du får velge treningstype. Velg **Hurtigtrening**.

Deretter trenes klassifikatoren. Det tar noen minutter før treningen er fullført.

> 🍌 Hvis du bestemmer deg for å spise frukten mens klassifikatoren trenes, må du først passe på at du har nok bilder til testing!

## Test bildek klassifikatoren

Når klassifikatoren er trent, kan du teste den ved å gi den et nytt bilde å klassifisere.

### Oppgave – test bildek klassifikatoren

1. Følg [dokumentasjonen for å teste modellen i Microsoft-dokumentasjonen](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/test-your-model?WT.mc_id=academic-17441-jabenn#test-your-model) for å teste bildek klassifikatoren. Bruk testbildene du laget tidligere, ikke noen av bildene du brukte til trening.

    ![En umoden banan klassifisert som umoden med 98,9 % sannsynlighet og som moden med 1,1 % sannsynlighet](../../../../../translated_images/no/banana-unripe-quick-test-prediction.dae9b5e1c4ef7c64.webp)

1. Prøv alle testbildene du har tilgang til, og se på sannsynlighetene.

## Tren bildek klassifikatoren på nytt

Når du tester klassifikatoren, gir den kanskje ikke resultatene du forventer. Bildeklassifikatorer bruker maskinlæring til å forutsi hva som er i et bilde, basert på sannsynligheter for at bestemte trekk ved bildet betyr at det passer med en bestemt etikett. Den forstår ikke hva som er i bildet – den vet ikke hva en banan er, eller hva som gjør en banan til en banan i stedet for en båt. Du kan forbedre klassifikatoren ved å trene den på nytt med bilder den klassifiserer feil.

Hver gang du lager en prediksjon med hurtigtestalternativet, lagres bildet og resultatene. Du kan bruke disse bildene til å trene modellen på nytt.

### Oppgave – tren bildek klassifikatoren på nytt

1. Følg [dokumentasjonen for å bruke det predikerte bildet til trening i Microsoft-dokumentasjonen](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/test-your-model?WT.mc_id=academic-17441-jabenn#use-the-predicted-image-for-training) for å trene modellen på nytt ved å bruke riktig etikett for hvert bilde.

1. Når modellen er trent på nytt, tester du den med nye bilder.

---

## 🚀 Utfordring

Hva tror du ville skjedd hvis du brukte et bilde av et jordbær med en modell som er trent på bananer, eller et bilde av en oppblåsbar banan, en person i banankostyme eller til og med en gul tegneseriefigur, som en figur fra The Simpsons?

Prøv det, og se hvilke prediksjoner du får. Du kan finne bilder å prøve med ved å bruke [Bing-bildesøk](https://www.bing.com/images/trending).

## Quiz etter forelesningen

[Quiz etter forelesningen](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/30)

## Repetisjon og selvstudium

* Da du trente klassifikatoren, så du verdier for *presisjon*, *gjenfinning*, og *AP* som måler den opprettede modellen. Les om hva disse verdiene betyr i [delen «Evaluer klassifikatoren» i hurtigstartveiledningen for å bygge en klassifikator i Microsoft-dokumentasjonen](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-build-a-classifier?WT.mc_id=academic-17441-jabenn#evaluate-the-classifier)
* Les om hvordan du kan forbedre klassifikatoren i [artikkelen «Slik forbedrer du Custom Vision-modellen» i Microsoft-dokumentasjonen](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-improving-your-classifier?WT.mc_id=academic-17441-jabenn)

## Oppgave

[Tren klassifikatoren for flere typer frukt og grønnsaker](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokumentet er oversatt ved hjelp av AI-oversettelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selv om vi streber etter nøyaktighet, vær oppmerksom på at automatiske oversettelser kan inneholde feil eller unøyaktigheter. Det opprinnelige dokumentet på originalspråket skal betraktes som den autoritative kilden. For kritisk informasjon anbefales profesjonell menneskelig oversettelse. Vi er ikke ansvarlige for eventuelle misforståelser eller feiltolkninger som oppstår ved bruk av denne oversettelsen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->