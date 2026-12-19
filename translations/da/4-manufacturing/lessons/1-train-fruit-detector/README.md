# Træn en detektor til frugtkvalitet

![En sketchnote-oversigt over denne lektion](../../../../../translated_images/da/lesson-15.843d21afdc6fb2bb.webp)

> Sketchnote af [Nitya Narasimhan](https://github.com/nitya). Klik på billedet for at se en større version.

Denne video giver et overblik over Azure Custom Vision-tjenesten, som vi gennemgår i denne lektion.

[![Custom Vision – Machine Learning Made Easy | The Xamarin Show](https://img.youtube.com/vi/TETcDLJlWR4/0.jpg)](https://www.youtube.com/watch?v=TETcDLJlWR4)

> 🎥 Klik på billedet ovenfor for at se videoen

## Quiz før lektionen

[Quiz før lektionen](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/29)

## Introduktion

Den seneste fremgang inden for kunstig intelligens (AI) og maskinlæring (ML) giver nutidens udviklere en bred vifte af muligheder. ML-modeller kan trænes til at genkende forskellige ting på billeder, herunder umodne frugter, og dette kan bruges i IoT-enheder til at sortere afgrøder, enten mens de høstes eller under forarbejdning på fabrikker eller lagerbygninger.

I denne lektion lærer du om billedklassificering – brug af ML-modeller til at skelne mellem billeder af forskellige ting. Du lærer at træne en billedklassifikator til at skelne mellem frugt, der er god, og frugt, der er dårlig, enten fordi den er under- eller overmoden, stødt eller rådden.

I denne lektion gennemgår vi:

* [Brug af AI og ML til at sortere fødevarer](#using-ai-and-ml-to-sort-food)
* [Billedklassificering ved hjælp af maskinlæring](#image-classification-via-machine-learning)
* [Træn en billedklassifikator](#train-an-image-classifier)
* [Test din billedklassifikator](#test-your-image-classifier)
* [Træn din billedklassifikator igen](#retrain-your-image-classifier)

## Brug af AI og ML til at sortere fødevarer

Det er svært at brødføde verdens befolkning, især til en pris, der gør maden overkommelig for alle. En af de største omkostninger er arbejdskraft, så landmænd benytter sig i stigende grad af automatisering og værktøjer som IoT for at reducere deres arbejdsomkostninger. Høst i hånden er arbejdskrævende (og ofte hårdt fysisk arbejde), og bliver erstattet af maskiner, især i rigere lande. Selvom maskiner gør høsten billigere, er der en ulempe – muligheden for at sortere fødevarerne, mens de høstes.

Ikke alle afgrøder modnes jævnt. Tomater kan for eksempel stadig have nogle grønne frugter på planten, når størstedelen er klar til høst. Selvom det er spild at høste dem tidligt, er det billigere og nemmere for landmanden at høste det hele med maskiner og bortskaffe de umodne afgrøder senere.

✅ Tag et kig på forskellige frugter eller grøntsager, enten på marker i nærheden, i din have eller i butikker. Er de alle lige modne, eller ser du forskelle?

Med fremkomsten af automatiseret høst flyttede sorteringen af afgrøder fra marken til fabrikken. Fødevarerne blev transporteret på lange transportbånd, hvor hold af mennesker gennemgik afgrøderne og fjernede alt, der ikke levede op til den krævede kvalitetsstandard. Maskiner gjorde høsten billigere, men der var stadig omkostninger forbundet med at sortere fødevarerne manuelt.

![Hvis en rød tomat registreres, fortsætter den uforstyrret videre. Hvis en grøn tomat registreres, vippes den ned i en affaldsbeholder af en arm](../../../../../translated_images/da/optical-tomato-sorting.61aa134bdda4e5b1.webp)

Den næste udvikling var at bruge maskiner til sorteringen, enten indbygget i høstmaskinen eller på forarbejdningsanlæg. Den første generation af disse maskiner brugte optiske sensorer til at registrere farver og styrede aktuatorer, der skubbede grønne tomater ned i en affaldsbeholder ved hjælp af arme eller luftstød, mens de røde tomater fortsatte på et netværk af transportbånd.

I denne video falder tomater fra det ene transportbånd til det andet, og grønne tomater registreres og vippes ned i en beholder ved hjælp af arme.

✅ Hvilke forhold skal der være på en fabrik eller på en mark, for at disse optiske sensorer kan fungere korrekt?

De nyeste generationer af disse sorteringsmaskiner udnytter AI og ML og bruger modeller, der er trænet til at skelne gode afgrøder fra dårlige – ikke kun ud fra tydelige farveforskelle som grønne og røde tomater, men også ud fra mere subtile forskelle i udseendet, der kan tyde på sygdom eller stød.

## Billedklassificering ved hjælp af maskinlæring

Traditionel programmering går ud på, at du tager data, anvender en algoritme på dataene og får et resultat. I det forrige projekt tog du for eksempel GPS-koordinater og et geofence, anvendte en algoritme fra Azure Maps og fik et resultat, der viste, om punktet befandt sig inden for eller uden for geofencet. Du indtaster flere data, og så får du flere resultater.

![Traditionel udvikling tager input og en algoritme og giver et resultat. Maskinlæring bruger input- og outputdata til at træne en model, og modellen kan tage nye inputdata og generere nye resultater](../../../../../translated_images/da/traditional-vs-ml.5c20c169621fa539.webp)

Maskinlæring vender dette om – du begynder med data og kendte resultater, og maskinlæringsalgoritmen lærer af dataene. Derefter kan du bruge den trænede algoritme, der kaldes en *maskinlæringsmodel* eller *model*, og indtaste nye data for at få nye resultater.

> 🎓 Processen, hvor en maskinlæringsalgoritme lærer af dataene, kaldes *træning*. Inputtene og de kendte resultater kaldes *træningsdata*.

Du kan for eksempel give en model millioner af billeder af umodne bananer som input-træningsdata og angive træningsresultatet som `unripe`, og millioner af billeder af modne bananer som træningsdata med resultatet angivet som `ripe`. ML-algoritmen opretter derefter en model baseret på disse data. Så giver du modellen et nyt billede af en banan, og den forudsiger, om den nye banan er moden eller umoden.

> 🎓 Resultaterne fra ML-modeller kaldes *forudsigelser*

![To bananer, hvoraf den ene er moden med en forudsigelse på 99,7 % moden og 0,3 % umoden, og den anden er umoden med en forudsigelse på 1,4 % moden og 98,6 % umoden](../../../../../translated_images/da/bananas-ripe-vs-unripe-predictions.8d0e2034014aa50e.webp)

ML-modeller giver ikke et binært svar, men i stedet sandsynligheder. En model kan for eksempel få et billede af en banan og forudsige, at den er `ripe` med 99,7 % sandsynlighed, og `unripe` med 0,3 % sandsynlighed. Din kode vælger derefter den mest sandsynlige forudsigelse og afgør, at bananen er moden.

ML-modellen, der bruges til at registrere billeder som dette, kaldes en *billedklassifikator* – den får billeder med etiketter og klassificerer derefter nye billeder på baggrund af disse etiketter.

> 💁 Dette er en forenkling, og der findes mange andre måder at træne modeller på, som ikke altid kræver etiketterede resultater, såsom ikke-overvåget læring. Hvis du vil vide mere om ML, kan du se [ML for begyndere, et læringsforløb om maskinlæring på 24 lektioner](https://aka.ms/ML-beginners).

## Træn en billedklassifikator

Hvis du vil træne en billedklassifikator effektivt, skal du bruge millioner af billeder. Det viser sig, at når du først har en billedklassifikator, der er trænet på millioner eller milliarder af forskellige billeder, kan du genbruge den og træne den igen med et lille sæt billeder og stadig få gode resultater ved hjælp af en proces, der kaldes *overførselslæring*.

> 🎓 Overførselslæring betyder, at læringen fra en eksisterende ML-model overføres til en ny model, der er baseret på nye data.

Når en billedklassifikator er blevet trænet på et bredt udvalg af billeder, er dens indre funktioner gode til at genkende former, farver og mønstre. Overførselslæring gør det muligt for modellen at bruge det, den allerede har lært om at genkende dele af billeder, til at genkende nye billeder.

![Når du kan genkende former, kan de sættes sammen på forskellige måder og danne en båd eller en kat](../../../../../translated_images/da/shapes-to-images.1a309f0ea88dd66f.webp)

Du kan sammenligne det med børnebøger om former: Når du kan genkende en halvcirkel, et rektangel og en trekant, kan du genkende en sejlbåd eller en kat alt efter, hvordan formerne er sat sammen. Billedklassifikatoren kan genkende formerne, og overførselslæringen lærer den, hvilke kombinationer der danner en båd eller en kat – eller en moden banan.

Der findes en lang række værktøjer, der kan hjælpe dig med dette, herunder cloudbaserede tjenester, som kan hjælpe dig med at træne din model og derefter bruge den via web-API'er.

> 💁 Træning af disse modeller kræver stor computerkraft, som normalt leveres af grafikprocessorer (GPU'er). Den samme specialiserede hardware, der får spil på din Xbox til at se fantastiske ud, kan også bruges til at træne maskinlæringsmodeller. Med skyen kan du leje tid på kraftige computere med GPU'er til at træne disse modeller og få adgang til den computerkraft, du har brug for, præcis så længe du har brug for den.

## Custom Vision

Custom Vision er et cloudbaseret værktøj til træning af billedklassifikatorer. Det gør det muligt at træne en klassifikator med kun et lille antal billeder. Du kan overføre billeder via en webportal, en web-API eller et SDK og give hvert billede et *mærkat* med billedets klassifikation. Derefter træner du modellen og afprøver, hvor godt den klarer sig. Når du er tilfreds med modellen, kan du publicere versioner af den, som kan tilgås via en web-API eller et SDK.

![Azure Custom Vision-logoet](../../../../../translated_images/da/custom-vision-logo.d3d4e7c8a87ec9da.webp)

> 💁 Du kan træne en Custom Vision-model med helt ned til 5 billeder pr. klassifikation, men flere billeder er bedre. Du kan opnå bedre resultater med mindst 30 billeder.

Custom Vision er en del af en række AI-værktøjer fra Microsoft, der kaldes Cognitive Services. Det er AI-værktøjer, som kan bruges enten uden træning eller med en lille mængde træningsdata. De omfatter talegenkendelse og -oversættelse, sprogforståelse og billedanalyse. De fås som tjenester i Azure med et gratis niveau.

> 💁 Det gratis niveau er mere end tilstrækkeligt til at oprette en model, træne den og derefter bruge den til udviklingsarbejde. Du kan læse om begrænsningerne for det gratis niveau på siden [Custom Vision-grænser og -kvoter i Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/limits-and-quotas?WT.mc_id=academic-17441-jabenn).

### Opgave – opret en Cognitive Services-ressource

Hvis du vil bruge Custom Vision, skal du først oprette to Cognitive Services-ressourcer i Azure ved hjælp af Azure CLI: én til træning med Custom Vision og én til forudsigelser med Custom Vision.

1. Opret en ressourcegruppe til dette projekt med navnet `fruit-quality-detector`

1. Brug følgende kommando til at oprette en gratis Custom Vision-træningsressource:

    ```sh
    az cognitiveservices account create --name fruit-quality-detector-training \
                                        --resource-group fruit-quality-detector \
                                        --kind CustomVision.Training \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    Erstat `<location>` med den placering, du brugte, da du oprettede ressourcegruppen.

    This will create a Custom Vision training resource in your Resource Group. It will be called `fruit-quality-detector-training` and use the `F0` sku, which is the free tier. The `--yes` option means you agree to the terms and conditions of the cognitive services.

> 💁 Brug `S0` sku, hvis du allerede har en gratis konto til en af Cognitive Services-tjenesterne.

1. Brug følgende kommando til at oprette en gratis Custom Vision-forudsigelsesressource:

    ```sh
    az cognitiveservices account create --name fruit-quality-detector-prediction \
                                        --resource-group fruit-quality-detector \
                                        --kind CustomVision.Prediction \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    Erstat `<location>` med den placering, du brugte, da du oprettede ressourcegruppen.

    This will create a Custom Vision prediction resource in your Resource Group. It will be called `fruit-quality-detector-prediction` and use the `F0` sku, which is the free tier. The `--yes` option means you agree to the terms and conditions of the cognitive services.

### Opgave – opret et billedklassifikatorprojekt

1. Åbn Custom Vision-portalen på [CustomVision.ai](https://customvision.ai), og log på med den Microsoft-konto, du brugte til din Azure-konto.

1. Følg afsnittet [Opret et nyt projekt i hurtigstarten Byg en klassifikator i Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-build-a-classifier?WT.mc_id=academic-17441-jabenn#create-a-new-project) for at oprette et nyt Custom Vision-projekt. Brugergrænsefladen kan ændre sig, og denne dokumentation er altid den mest opdaterede reference.

    Kald dit projekt `fruit-quality-detector`.

    Når du opretter dit projekt, skal du sørge for at bruge den `fruit-quality-detector-training` ressource, du oprettede tidligere. Vælg projekttypen *Klassifikation* , klassifikationstypen *Multiklasse* og domænet *Fødevarer* .

    ![Indstillingerne for Custom Vision-projektet med navnet fruit-quality-detector, ingen beskrivelse, ressourcen fruit-quality-detector-training, projekttypen klassifikation, klassifikationstypen multiklasse og domænet fødevarer](../../../../../translated_images/da/custom-vision-create-project.cf46325b92d8b131.webp)

✅ Brug lidt tid på at udforske Custom Vision-brugergrænsefladen til din billedklassifikator.

### Opgave – træn dit billedklassifikatorprojekt

Hvis du vil træne en billedklassifikator, skal du bruge flere billeder af frugt af både god og dårlig kvalitet, som du kan mærke som god og dårlig, for eksempel en moden og en overmoden banan.

> 💁 Disse klassifikatorer kan klassificere billeder af hvad som helst, så hvis du ikke har frugt med forskellige kvaliteter ved hånden, kan du bruge to forskellige frugttyper eller katte og hunde!

Ideelt set bør hvert billede kun vise frugten og have enten en ensartet baggrund eller en bred variation af baggrunde. Sørg for, at der ikke er noget i baggrunden, som er specifikt for moden eller umoden frugt.

> 💁 Det er vigtigt, at der ikke er specifikke baggrunde eller specifikke genstande, som ikke er relateret til det, der klassificeres for hver etiket. Ellers risikerer du, at klassifikatoren blot klassificerer ud fra baggrunden. En klassifikator til hudkræft blev trænet på både normale og kræftagtige modermærker, og alle billederne af de kræftagtige modermærker havde linealer ved siden af til at måle størrelsen. Det viste sig, at klassifikatoren var næsten 100 % præcis til at identificere linealer på billederne – ikke kræftagtige modermærker.

Billedklassifikatorer arbejder ved meget lav opløsning. Custom Vision kan for eksempel tage trænings- og forudsigelsesbilleder på op til 10240x10240, men træner og kører modellen på billeder i størrelsen 227x227. Større billeder formindskes til denne størrelse, så sørg for, at det, du klassificerer, fylder en stor del af billedet. Ellers kan det være for lille på det mindre billede, som klassifikatoren bruger.

1. Indsaml billeder til din klassifikator. Du skal bruge mindst 5 billeder for hver etiket for at træne klassifikatoren, men jo flere, desto bedre. Du skal også bruge nogle ekstra billeder til at teste klassifikatoren. Alle billederne skal vise det samme, men være forskellige billeder. For eksempel:

    * Tag nogle billeder af hver af 2 modne bananer fra forskellige vinkler. Tag mindst 7 billeder (5 til træning, 2 til test), men helst flere.

        ![Billeder af 2 forskellige bananer](../../../../../translated_images/da/banana-training-images.530eb203346d73bc.webp)

    * Gentag den samme proces med 2 umodne bananer

    Du bør have mindst 10 træningsbilleder, mindst 5 modne og 5 umodne, samt 4 testbilleder, 2 modne og 2 umodne. Dine billeder skal være png- eller jpeg-filer på under 6 MB. Hvis du for eksempel opretter dem med en iPhone, kan de være HEIC-billeder i høj opløsning, så de skal konverteres og muligvis formindskes. Jo flere billeder, desto bedre, og du bør have omtrent lige mange modne og umodne.

    Hvis du ikke har både moden og umoden frugt, kan du bruge forskellige frugter eller to vilkårlige genstande, du har ved hånden. Du kan også finde nogle eksempelbilleder i [billedmappen](../../../../../4-manufacturing/lessons/1-train-fruit-detector/images) med modne og umodne bananer, som du kan bruge.

1. Følg [afsnittet om upload og mærkning af billeder i hurtigstarten til opbygning af en klassifikator i Microsoft-dokumentationen](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-build-a-classifier?WT.mc_id=academic-17441-jabenn#upload-and-tag-images) for at uploade dine træningsbilleder. Mærk den modne frugt som `ripe`, og den umodne frugt som `unripe`.

    ![Dialogboksene til upload, der viser upload af billeder af modne og umodne bananer](../../../../../translated_images/da/image-upload-bananas.0751639f3815e0ec.webp)

1. Følg [afsnittet om træning af klassifikatoren i hurtigstarten til opbygning af en klassifikator i Microsoft-dokumentationen](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-build-a-classifier?WT.mc_id=academic-17441-jabenn#train-the-classifier) for at træne billedklassifikatoren med dine uploadede billeder.

    Du får mulighed for at vælge træningstype. Vælg **Hurtig træning**.

Klassifikatoren bliver derefter trænet. Det tager et par minutter at færdiggøre træningen.

> 🍌 Hvis du beslutter dig for at spise din frugt, mens klassifikatoren trænes, skal du først sikre dig, at du har nok billeder til at teste med!

## Test din billedklassifikator

Når klassifikatoren er trænet, kan du teste den ved at give den et nyt billede, som den skal klassificere.

### Opgave – test din billedklassifikator

1. Følg [dokumentationen om test af din model i Microsoft-dokumentationen](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/test-your-model?WT.mc_id=academic-17441-jabenn#test-your-model) for at teste din billedklassifikator. Brug de testbilleder, du oprettede tidligere, ikke billederne, du brugte til træning.

    ![En umoden banan, som forudsiges at være umoden med 98,9 % sandsynlighed og moden med 1,1 % sandsynlighed](../../../../../translated_images/da/banana-unripe-quick-test-prediction.dae9b5e1c4ef7c64.webp)

1. Prøv alle de testbilleder, du har adgang til, og se på sandsynlighederne.

## Træn din billedklassifikator igen

Når du tester klassifikatoren, giver den muligvis ikke de resultater, du forventer. Billedklassifikatorer bruger maskinlæring til at forudsige, hvad der er på et billede, baseret på sandsynligheder for, at bestemte træk ved et billede betyder, at det matcher en bestemt etiket. Den forstår ikke, hvad der er på billedet – den ved ikke, hvad en banan er, og forstår ikke, hvad der gør en banan til en banan i stedet for en båd. Du kan forbedre klassifikatoren ved at træne den igen med billeder, den klassificerer forkert.

Hver gang du laver en forudsigelse med indstillingen til hurtig test, gemmes billedet og resultaterne. Du kan bruge disse billeder til at træne modellen igen.

### Opgave – træn din billedklassifikator igen

1. Følg [dokumentationen om brug af det forudsagte billede til træning i Microsoft-dokumentationen](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/test-your-model?WT.mc_id=academic-17441-jabenn#use-the-predicted-image-for-training) for at træne modellen igen med den korrekte etiket for hvert billede.

1. Når modellen er blevet trænet igen, skal du teste den med nye billeder.

---

## 🚀 Udfordring

Hvad tror du ville ske, hvis du brugte et billede af et jordbær med en model, der er trænet på bananer, eller et billede af en oppustelig banan, en person i et banankostume eller endda en gul tegneseriefigur som en af figurerne fra The Simpsons?

Prøv det, og se, hvad forudsigelserne bliver. Du kan finde billeder at prøve med ved at bruge [Bing-billedsøgning](https://www.bing.com/images/trending).

## Quiz efter lektionen

[Quiz efter lektionen](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/30)

## Gennemgang og selvstudium

* Da du trænede klassifikatoren, så du værdier for *præcision*, *genkaldelse*, og *AP* som vurderer den oprettede model. Læs om, hvad disse værdier betyder, i [afsnittet om evaluering af klassifikatoren i hurtigstarten til opbygning af en klassifikator i Microsoft-dokumentationen](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-build-a-classifier?WT.mc_id=academic-17441-jabenn#evaluate-the-classifier)
* Læs om, hvordan du kan forbedre klassifikatoren, i [dokumentationen om, hvordan du forbedrer din Custom Vision-model i Microsoft-dokumentationen](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-improving-your-classifier?WT.mc_id=academic-17441-jabenn)

## Opgave

[Træn din klassifikator til flere slags frugt og grøntsager](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokument er blevet oversat ved hjælp af AI-oversættelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selvom vi bestræber os på nøjagtighed, skal du være opmærksom på, at automatiserede oversættelser kan indeholde fejl eller unøjagtigheder. Det originale dokument på dets oprindelige sprog bør betragtes som den autoritative kilde. For kritisk information anbefales professionel menneskelig oversættelse. Vi påtager os intet ansvar for misforståelser eller fejltolkninger, der opstår som følge af brugen af denne oversættelse.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->