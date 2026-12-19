# Træn en detektor til lagerbeholdning

![En sketchnote-oversigt over denne lektion](../../../../../translated_images/da/lesson-19.cf6973cecadf080c.webp)

> Sketchnote af [Nitya Narasimhan](https://github.com/nitya). Klik på billedet for at se en større version.

Denne video giver et overblik over objektgenkendelse med Azure Custom Vision-tjenesten, som vi gennemgår i denne lektion.

[![Custom Vision 2 – Objektgenkendelse gjort nemt | The Xamarin Show](https://img.youtube.com/vi/wtTYSyBUpFc/0.jpg)](https://www.youtube.com/watch?v=wtTYSyBUpFc)

> 🎥 Klik på billedet ovenfor for at se videoen

## Quiz før lektionen

[Quiz før lektionen](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/37)

## Introduktion

I det forrige projekt brugte du AI til at træne en billedklassifikator – en model, der kan afgøre, om et billede indeholder noget, f.eks. moden eller umoden frugt. En anden type AI-model, der kan bruges sammen med billeder, er objektgenkendelse. Disse modeller klassificerer ikke et billede efter mærkater. I stedet trænes de til at genkende objekter og finde dem på billeder. De registrerer ikke kun, at objektet er til stede på billedet, men også hvor på billedet det befinder sig. Det gør det muligt at tælle objekter på billeder.

I denne lektion lærer du om objektgenkendelse, og hvordan det kan bruges i detailhandlen. Du lærer også at træne en objektdetektor i skyen.

I denne lektion gennemgår vi:

* [Objektgenkendelse](#object-detection)
* [Brug objektgenkendelse i detailhandlen](#use-object-detection-in-retail)
* [Træn en objektdetektor](#train-an-object-detector)
* [Test din objektdetektor](#test-your-object-detector)
* [Træn din objektdetektor igen](#retrain-your-object-detector)

## Objektgenkendelse

Objektgenkendelse handler om at finde objekter på billeder ved hjælp af AI. I modsætning til den billedklassifikator, du trænede i det seneste projekt, handler objektgenkendelse ikke om at forudsige den bedste mærkat for et billede som helhed, men om at finde et eller flere objekter på et billede.

### Objektgenkendelse kontra billedklassifikation

Billedklassifikation handler om at klassificere et billede som helhed – hvor sandsynligt det er, at hele billedet passer til hver mærkat. Du får sandsynligheder for hver mærkat, der blev brugt til at træne modellen.

![Billedklassifikation af cashewnødder og tomatpuré](../../../../../translated_images/da/image-classifier-cashews-tomato.bc2e16ab8f05cf9a.webp)

I eksemplet ovenfor klassificeres to billeder ved hjælp af en model, der er trænet til at klassificere bægre med cashewnødder eller dåser med tomatpuré. Det første billede viser et bæger med cashewnødder og giver to resultater fra billedklassifikatoren:

| Mærkat            | Sandsynlighed |
| -------------- | ----------: |
| `cashew nuts`  | 98.4%       |
| `tomato paste` | 1.6%        |

Det andet billede viser en dåse tomatpuré, og resultaterne er:

| Mærkat            | Sandsynlighed |
| -------------- | ----------: |
| `cashew nuts`  | 0.7%        |
| `tomato paste` | 99.3%       |

Du kunne bruge disse værdier med en procentbaseret tærskel til at forudsige, hvad der var på billedet. Men hvad nu, hvis et billede indeholdt flere dåser tomatpuré eller både cashewnødder og tomatpuré? Resultaterne ville sandsynligvis ikke være, som du ønsker. Det er her, objektgenkendelse kommer ind i billedet.

Objektgenkendelse går ud på at træne en model til at genkende objekter. I stedet for at give den billeder, der indeholder objektet, og fortælle den, at hvert billede hører til den ene eller den anden mærkat, markerer du det udsnit af et billede, der indeholder det specifikke objekt, og tilknytter en mærkat til det. Du kan mærke et enkelt objekt på et billede eller flere objekter. På den måde lærer modellen, hvordan selve objektet ser ud, og ikke kun hvordan billeder med objektet ser ud.

Når du derefter bruger den til at forudsige indholdet af billeder, får du ikke en liste over mærkater og procenttal, men en liste over registrerede objekter med deres afgrænsningsramme og sandsynligheden for, at objektet passer til den tilknyttede mærkat.

> 🎓 *Afgrænsningsrammer* er rammerne omkring et objekt.

![Objektgenkendelse af cashewnødder og tomatpuré](../../../../../translated_images/da/object-detector-cashews-tomato.1af7c26686b4db0e.webp)

Billedet ovenfor indeholder både et bæger med cashewnødder og tre dåser tomatpuré. Objektdetektoren registrerede cashewnødderne og returnerede afgrænsningsrammen omkring dem sammen med den procentvise sandsynlighed for, at rammen indeholder objektet – i dette tilfælde 97,6 %. Objektdetektoren registrerede også tre dåser tomatpuré og angav tre separate afgrænsningsrammer, én for hver registreret dåse. Hver ramme har en procentvis sandsynlighed for, at den indeholder en dåse tomatpuré.

✅ Tænk på nogle forskellige situationer, hvor du kunne tænke dig at bruge billedbaserede AI-modeller. Hvilke ville kræve klassifikation, og hvilke ville kræve objektgenkendelse?

### Sådan fungerer objektgenkendelse

Objektgenkendelse bruger komplekse ML-modeller. Disse modeller opdeler billedet i flere celler og kontrollerer derefter, om midten af afgrænsningsrammen er centrum for et billede, der matcher et af de billeder, der blev brugt til at træne modellen. Du kan tænke på det som at køre en billedklassifikator over forskellige dele af billedet for at lede efter match.

> 💁 Dette er en kraftig forenkling. Der findes mange teknikker til objektgenkendelse, og du kan læse mere om dem på [Wikipedia-siden om objektgenkendelse](https://wikipedia.org/wiki/Object_detection).

Der findes en række forskellige modeller, der kan udføre objektgenkendelse. En særlig kendt model er [YOLO (You Only Look Once)](https://pjreddie.com/darknet/yolo/), som er utrolig hurtig og kan registrere 20 forskellige objektklasser, f.eks. mennesker, hunde, flasker og biler.

✅ Læs om YOLO-modellen på [pjreddie.com/darknet/yolo/](https://pjreddie.com/darknet/yolo/)

Objektgenkendelsesmodeller kan trænes igen ved hjælp af transfer learning, så de kan registrere brugerdefinerede objekter.

## Brug objektgenkendelse i detailhandlen

Objektgenkendelse kan bruges til mange formål i detailhandlen. Her er nogle eksempler:

* **Kontrol og optælling af lagerbeholdning** – registrering af, når der er få varer på hylderne. Hvis lagerbeholdningen er for lav, kan personalet eller robotter få besked om at fylde hylderne op.
* **Registrering af mundbind** – i butikker med krav om mundbind under folkesundhedskriser kan objektgenkendelse genkende personer med og uden mundbind.
* **Automatisk betaling** – registrering af varer, der tages ned fra hylderne i butikker med automatiseret betaling, så kunderne kan blive opkrævet det korrekte beløb.
* **Registrering af farer** – genkendelse af ødelagte varer på gulvet eller spildte væsker, så rengøringspersonalet kan blive alarmeret.

✅ Undersøg sagen: Hvilke andre anvendelser kan objektgenkendelse have i detailhandlen?

## Træn en objektdetektor

Du kan træne en objektdetektor med Custom Vision på nogenlunde samme måde, som du trænede en billedklassifikator.

### Opgave – opret en objektdetektor

1. Opret en ressourcegruppe til dette projekt med navnet `stock-detector`

1. Opret en gratis Custom Vision-træningsressource og en gratis Custom Vision-forudsigelsesressource i `stock-detector` ressourcegruppen. Giv dem navnene `stock-detector-training` og `stock-detector-prediction`.

    > 💁 Du kan kun have én gratis træningsressource og én gratis forudsigelsesressource, så sørg for at rydde op efter projektet fra de tidligere lektioner.

    > ⚠️ Du kan finde [vejledningen til oprettelse af trænings- og forudsigelsesressourcer fra projekt 4, lektion 1, hvis du har brug for den](../../../4-manufacturing/lessons/1-train-fruit-detector/README.md#task---create-a-cognitive-services-resource).

1. Åbn Custom Vision-portalen på [CustomVision.ai](https://customvision.ai)og log ind med den Microsoft-konto, du brugte til din Azure-konto.

1. Følg afsnittet [Create a new Project i hurtigstartvejledningen Build an object detector i Microsoft-dokumentationen](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/get-started-build-detector?WT.mc_id=academic-17441-jabenn#create-a-new-project) for at oprette et nyt Custom Vision-projekt. Brugergrænsefladen kan ændre sig, og denne dokumentation er altid den mest opdaterede reference.

    Kald dit projekt `stock-detector`.

    Når du opretter dit projekt, skal du sørge for at bruge den `stock-detector-training` ressource, du oprettede tidligere. Vælg *Objektgenkendelse* som projekttype og *Produkter på hylder* som domæne.

    ![Indstillingerne for Custom Vision-projektet: navnet er angivet til fruit-quality-detector, ingen beskrivelse, ressourcen er angivet til fruit-quality-detector-training, projekttypen er angivet til klassifikation, klassifikationstypen er angivet til multiklasse, og domænet er angivet til mad](../../../../../translated_images/da/custom-vision-create-object-detector-project.32d4fb9aa8e7e737.webp)

    ✅ Domænet for produkter på hylder er specifikt rettet mod registrering af varer på butikshylder. Læs mere om de forskellige domæner i dokumentationen [Vælg et domæne på Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/select-domain?WT.mc_id=academic-17441-jabenn#object-detection)

✅ Brug lidt tid på at udforske brugergrænsefladen i Custom Vision til din objektdetektor.

### Opgave – træn din objektdetektor

Du skal bruge et sæt billeder, der indeholder de objekter, du vil registrere, for at træne din model.

1. Saml billeder, der indeholder det objekt, du vil registrere. Du skal bruge mindst 15 billeder af hvert objekt, der skal registreres, taget fra forskellige vinkler og under forskellige lysforhold – jo flere, desto bedre. Denne objektdetektor bruger domænet *Produkter på hylder* så prøv at arrangere objekterne, som om de stod på en butikshylde. Du skal også bruge nogle billeder til at teste modellen. Hvis du registrerer mere end ét objekt, skal nogle af testbillederne indeholde alle objekterne.

    > 💁 Billeder med flere forskellige objekter tæller med i minimumskravet på 15 billeder for hvert objekt på billedet.

    Dine billeder skal være PNG- eller JPEG-filer og mindre end 6 MB. Hvis du f.eks. tager dem med en iPhone, kan de være HEIC-billeder i høj opløsning, som derfor skal konverteres og muligvis gøres mindre. Jo flere billeder, desto bedre, og du bør have omtrent lige mange modne og umodne.

    Modellen er designet til produkter på hylder, så prøv at tage billeder af objekterne på hylder.

    Du kan finde nogle eksempelbilleder, du kan bruge, i mappen [images](../../../../../5-retail/lessons/1-train-stock-detector/images) med cashewnødder og tomatpuré.

1. Følg afsnittet [Upload and tag images i hurtigstartvejledningen Build an object detector i Microsoft-dokumentationen](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/get-started-build-detector?WT.mc_id=academic-17441-jabenn#upload-and-tag-images) for at uploade dine træningsbilleder. Opret relevante mærkater afhængigt af de typer objekter, du vil registrere.

    ![Dialogbokse, der viser upload af billeder af modne og umodne bananer](../../../../../translated_images/da/image-upload-object-detector.77c7892c3093cb59.webp)

    Når du tegner afgrænsningsrammer omkring objekter, skal du holde dem stramt omkring objektet. Det kan tage et stykke tid at indramme alle billederne, men værktøjet kan registrere, hvad det mener er afgrænsningsrammer, så arbejdet går hurtigere.

    ![Mærkning af tomatpuré](../../../../../translated_images/da/object-detector-tag-tomato-paste.f47c362fb0f0eb58.webp)

    > 💁 Hvis du har mere end 15 billeder af hvert objekt, kan du træne modellen efter 15 billeder og derefter bruge funktionen **Foreslåede mærkater** Denne funktion bruger den trænede model til at registrere objekterne på billeder uden mærkater. Du kan derefter bekræfte de registrerede objekter eller afvise dem og tegne afgrænsningsrammerne igen. Det kan spare *masser* af tid.

1. Følg afsnittet [Train the detector i hurtigstartvejledningen Build an object detector i Microsoft-dokumentationen](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/get-started-build-detector?WT.mc_id=academic-17441-jabenn#train-the-detector) for at træne objektdetektoren med dine mærkede billeder.

    Du får mulighed for at vælge en træningstype. Vælg **Hurtig træning**.

Objektdetektoren bliver derefter trænet. Det tager et par minutter, før træningen er færdig.

## Test din objektdetektor

Når din objektdetektor er trænet, kan du teste den ved at give den nye billeder, som den skal finde objekter på.

### Opgave – test din objektdetektor

1. Brug knappen **Hurtig test** til at uploade testbilleder og kontrollere, at objekterne bliver registreret. Brug de testbilleder, du oprettede tidligere, ikke billederne fra træningen.

    ![3 dåser tomatpuré registreret med sandsynligheder på 38 %, 35,5 % og 34,6 %](../../../../../translated_images/da/object-detector-detected-tomato-paste.52656fe87af4c37b.webp)

1. Prøv alle de testbilleder, du har adgang til, og se på sandsynlighederne.

## Træn din objektdetektor igen

Når du tester din objektdetektor, giver den måske ikke de forventede resultater, ligesom det var tilfældet med billedklassifikatorerne i det foregående projekt. Du kan forbedre din objektdetektor ved at træne den igen med billeder, den klassificerer forkert.

Hver gang du foretager en forudsigelse med hurtigtestfunktionen, gemmes billedet og resultaterne. Du kan bruge disse billeder til at træne modellen igen.

1. Brug fanen **Forudsigelser** til at finde de billeder, du brugte til test

1. Bekræft alle korrekte registreringer, slet eventuelle forkerte, og tilføj objekter, der mangler.

1. Træn og test modellen igen.

---

## 🚀 Udfordring

Hvad ville der ske, hvis du brugte objektdetektoren med varer, der ligner hinanden, f.eks. dåser med tomatpuré og hakkede tomater fra samme mærke?

Hvis du har varer, der ligner hinanden, kan du teste det ved at føje billeder af dem til din objektdetektor.

## Quiz efter lektionen

[Quiz efter lektionen](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/38)

## Gennemgang og selvstudium

* Da du trænede din objektdetektor, så du værdier for *Præcision*, *Genfinding*, og *mAP* der måler den oprettede models ydeevne. Læs om, hvad disse værdier betyder, i afsnittet [Evaluate the detector i hurtigstartvejledningen Build an object detector i Microsoft-dokumentationen](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/get-started-build-detector?WT.mc_id=academic-17441-jabenn#evaluate-the-detector)
* Læs mere om objektgenkendelse på [Wikipedia-siden om objektgenkendelse](https://wikipedia.org/wiki/Object_detection)

## Opgave

[Sammenlign domæner](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokument er blevet oversat ved hjælp af AI-oversættelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selvom vi bestræber os på nøjagtighed, skal du være opmærksom på, at automatiserede oversættelser kan indeholde fejl eller unøjagtigheder. Det originale dokument på dets oprindelige sprog bør betragtes som den autoritative kilde. For kritisk information anbefales professionel menneskelig oversættelse. Vi påtager os intet ansvar for misforståelser eller fejltolkninger, der opstår som følge af brugen af denne oversættelse.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->