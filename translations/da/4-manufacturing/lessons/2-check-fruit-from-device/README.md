# Kontrollér frugtkvaliteten fra en IoT-enhed

![En sketchnoteoversigt over denne lektion](../../../../../translated_images/da/lesson-16.215daf18b00631fb.webp)

> Sketchnote af [Nitya Narasimhan](https://github.com/nitya). Klik på billedet for at se en større version.

## Quiz før lektionen

[Quiz før lektionen](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/31)

## Introduktion

I den sidste lektion lærte du om billedklassifikatorer, og hvordan man træner dem til at registrere god og dårlig frugt. Hvis du vil bruge denne billedklassifikator i en IoT-applikation, skal du kunne tage et billede med en eller anden form for kamera og sende billedet til skyen, så det kan klassificeres.

I denne lektion lærer du om kamerasensorer, og hvordan du bruger dem sammen med en IoT-enhed til at tage et billede. Du lærer også, hvordan du kalder billedklassifikatoren fra din IoT-enhed.

I denne lektion gennemgår vi:

* [Kamerasensorer](#camera-sensors)
* [Tag et billede med en IoT-enhed](#capture-an-image-using-an-iot-device)
* [Publicér din billedklassifikator](#publish-your-image-classifier)
* [Klassificér billeder fra din IoT-enhed](#classify-images-from-your-iot-device)
* [Forbedr modellen](#Improve-the-model)

## Kamerasensorer

Kamerasensorer er, som navnet antyder, kameraer, som du kan slutte til din IoT-enhed. De kan tage stillbilleder eller optage streamingvideo. Nogle returnerer rå billeddata, mens andre komprimerer billeddataene til en billedfil, f.eks. en JPEG- eller PNG-fil. Kameraer, der fungerer sammen med IoT-enheder, er som regel meget mindre og har en lavere opløsning, end du måske er vant til, men du kan få kameraer med høj opløsning, der kan måle sig med de bedste telefoner. Du kan få alle slags udskiftelige objektiver, opsætninger med flere kameraer, infrarøde termiske kameraer eller UV-kameraer.

![Lyset fra en scene passerer gennem et objektiv og fokuseres på en CMOS-sensor](../../../../../translated_images/da/cmos-sensor.75f9cd74decb1371.webp)

De fleste kamerasensorer bruger billedsensorer, hvor hver pixel er en fotodiode. Et objektiv fokuserer billedet på billedsensoren, og tusinder eller millioner af fotodioder registrerer lyset, der rammer dem, og gemmer det som pixeldata.

> 💁 Objektiver vender billeder på hovedet, og kamerasensoren vender derefter billedet den rigtige vej igen. Det samme sker i dine øjne – det, du ser, registreres på hovedet på bagsiden af øjet, og hjernen korrigerer det.

> 🎓 Billedsensoren kaldes en Active-Pixel Sensor (APS), og den mest populære type APS er en complementary metal-oxide semiconductor-sensor eller CMOS-sensor. Du har måske hørt udtrykket CMOS-sensor brugt om kamerasensorer.

Kamerasensorer er digitale sensorer, der sender billeddata som digitale data, normalt ved hjælp af et bibliotek, der håndterer kommunikationen. Kameraer tilsluttes via protokoller som SPI, så de kan sende store mængder data – billeder er betydeligt større end enkelte tal fra en sensor, f.eks. en temperatursensor.

✅ Hvilke begrænsninger er der for billedstørrelser på IoT-enheder? Tænk især på begrænsningerne i mikrocontrollerhardware.

## Tag et billede med en IoT-enhed

Du kan bruge din IoT-enhed til at tage et billede, der skal klassificeres.

### Opgave – tag et billede med en IoT-enhed

Følg den relevante vejledning til at tage et billede med din IoT-enhed:

* [Arduino – Wio Terminal](wio-terminal-camera.md)
* [Enkeltkortcomputer – Raspberry Pi](pi-camera.md)
* [Enkeltkortcomputer – virtuel enhed](virtual-device-camera.md)

## Publicér din billedklassifikator

Du trænede din billedklassifikator i den sidste lektion. Før du kan bruge den fra din IoT-enhed, skal du publicere modellen.

### Modeliterationer

Da din model blev trænet i den sidste lektion, har du måske bemærket, at fanen **Ydeevne** viser iterationer i siden. Da du trænede modellen første gang, så du *Iteration 1* under træningen. Da du forbedrede modellen ved hjælp af forudsigelsesbillederne, så du *Iteration 2* under træningen.

Hver gang du træner modellen, får du en ny iteration. Det er en måde at holde styr på de forskellige versioner af din model, der er trænet på forskellige datasæt. Når du udfører en **Hurtig test**, er der en rullemenu, hvor du kan vælge iterationen, så du kan sammenligne resultaterne på tværs af flere iterationer.

Når du er tilfreds med en iteration, kan du publicere den, så den kan bruges af eksterne applikationer. På den måde kan du have en publiceret version, som dine enheder bruger, og derefter arbejde på en ny version gennem flere iterationer og publicere den, når du er tilfreds med den.

### Opgave – publicér en iteration

Iterationer publiceres fra Custom Vision-portalen.

1. Åbn Custom Vision-portalen på [CustomVision.ai](https://customvision.ai) og log ind, hvis du ikke allerede har den åben. Åbn derefter dit `fruit-quality-detector` projekt.

1. Vælg fanen **Ydeevne** blandt indstillingerne øverst

1. Vælg den nyeste iteration på listen *Iterationer* i siden

1. Vælg knappen **Publicér** for iterationen

    ![Knappen Publicér](../../../../../translated_images/da/custom-vision-publish-button.b7174e1977b0c33b.webp)

1. I dialogboksen *Publicér model* skal du indstille *Forudsigelsesressource* til den `fruit-quality-detector-prediction` ressource, du oprettede i den sidste lektion. Behold navnet som `Iteration2`, og vælg knappen **Publicér** .

1. Når modellen er publiceret, skal du vælge knappen **Forudsigelses-URL** . Her vises oplysninger om forudsigelses-API'en, som du skal bruge for at kalde modellen fra din IoT-enhed. Den nederste sektion har overskriften *Hvis du har en billedfil*, , og det er disse oplysninger, du skal bruge. Kopiér den viste URL, som vil ligne noget i retning af:

    ```output
    https://<location>.api.cognitive.microsoft.com/customvision/v3.0/Prediction/<id>/classify/iterations/Iteration2/image
    ```

    Hvor `<location>` er den placering, du brugte, da du oprettede din Custom Vision-ressource, og `<id>` er et langt id bestående af bogstaver og tal.

    Also take a copy of the *Prediction-Key* value. This is a secure key that you have to pass when you call the model. Only applications that pass this key are allowed to use the model, any other applications are rejected.

    ![The prediction API dialog showing the URL and key](../../../../../translated_images/da/custom-vision-prediction-key-endpoint.30c569ffd0338864.webp)

✅ Når en ny iteration publiceres, får den et andet navn. Hvordan tror du, at du kan ændre den iteration, som en IoT-enhed bruger?

## Klassificér billeder fra din IoT-enhed

Du kan nu bruge disse forbindelsesoplysninger til at kalde billedklassifikatoren fra din IoT-enhed.

### Opgave – klassificér billeder fra din IoT-enhed

Følg den relevante vejledning til at klassificere billeder med din IoT-enhed:

* [Arduino – Wio Terminal](wio-terminal-classify-image.md)
* [Enkeltkortcomputer – Raspberry Pi/Virtuel IoT-enhed](single-board-computer-classify-image.md)

## Forbedr modellen

Du vil måske opdage, at de resultater, du får med kameraet, der er tilsluttet din IoT-enhed, ikke stemmer overens med dine forventninger. Forudsigelserne er ikke altid lige så præcise som ved brug af billeder, der er overført fra din computer. Det skyldes, at modellen blev trænet på andre data end dem, der bruges til forudsigelserne.

For at få de bedste resultater med en billedklassifikator skal du træne modellen med billeder, der ligner de billeder, der bruges til forudsigelser, så meget som muligt. Hvis du f.eks. brugte telefonens kamera til at tage træningsbilleder, vil billedkvaliteten, skarpheden og farverne være anderledes end fra et kamera, der er tilsluttet en IoT-enhed.

![To billeder af bananer: et med lav opløsning og dårlig belysning fra en IoT-enhed og et med høj opløsning og god belysning fra en telefon](../../../../../translated_images/da/banana-picture-compare.174df164dc326a42.webp)

På billedet ovenfor er bananen til venstre fotograferet med et Raspberry Pi-kamera, mens bananen til højre er den samme banan fotograferet på samme sted med en iPhone. Der er en tydelig forskel i kvaliteten – iPhone-billedet er skarpere med lysere farver og større kontrast.

✅ Hvad kan ellers få billeder taget med din IoT-enhed til at give forkerte forudsigelser? Tænk på de omgivelser, en IoT-enhed kan blive brugt i, og hvilke faktorer der kan påvirke det billede, der tages.

Du kan forbedre modellen ved at træne den igen med billeder, der er taget med IoT-enheden.

### Opgave – forbedr modellen

1. Klassificér flere billeder af både moden og umoden frugt med din IoT-enhed.

1. Træn modellen igen i Custom Vision-portalen ved hjælp af billederne under fanen *Forudsigelser* .

    > ⚠️ Du kan om nødvendigt se [vejledningen til at træne klassifikatoren igen i lektion 1](../1-train-fruit-detector/README.md#retrain-your-image-classifier).

1. Hvis dine billeder ser meget anderledes ud end de oprindelige træningsbilleder, kan du slette alle de oprindelige billeder ved at vælge dem under fanen *Træningsbilleder* og vælge knappen **Slet** . Hvis du vil vælge et billede, skal du holde markøren over det, så vises et flueben. Vælg fluebenet for at vælge eller fravælge billedet.

1. Træn en ny iteration af modellen, og publicér den ved hjælp af trinnene ovenfor.

1. Opdatér endpoint-URL'en i din kode, og kør appen igen.

1. Gentag disse trin, indtil du er tilfreds med forudsigelsesresultaterne.

---

## 🚀 Udfordring

Hvor meget påvirker billedopløsningen eller belysningen forudsigelsen?

Prøv at ændre billedopløsningen i enhedens kode, og se, om det gør en forskel for billedkvaliteten. Prøv også at ændre belysningen.

Hvis du skulle udvikle en produktionsenhed til salg til landbrug eller fabrikker, hvordan ville du så sikre, at den altid giver ensartede resultater?

## Quiz efter lektionen

[Quiz efter lektionen](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/32)

## Gennemgang og selvstudium

Du trænede din brugerdefinerede visionmodel ved hjælp af portalen. Det forudsætter, at der er billeder til rådighed – og i den virkelige verden kan du måske ikke få træningsdata, der svarer til det, kameraet på din enhed optager. Du kan omgå dette ved at træne direkte fra din enhed ved hjælp af trænings-API'en, så du træner en model med billeder, der er taget med din IoT-enhed.

* Læs om trænings-API'en i [hurtigstarten til brug af Custom Vision SDK'et](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/quickstarts/image-classification?WT.mc_id=academic-17441-jabenn&tabs=visual-studio&pivots=programming-language-python)

## Opgave

[Reagér på klassifikationsresultaterne](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokument er blevet oversat ved hjælp af AI-oversættelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selvom vi bestræber os på nøjagtighed, skal du være opmærksom på, at automatiserede oversættelser kan indeholde fejl eller unøjagtigheder. Det originale dokument på dets oprindelige sprog bør betragtes som den autoritative kilde. For kritisk information anbefales professionel menneskelig oversættelse. Vi påtager os intet ansvar for misforståelser eller fejltolkninger, der opstår som følge af brugen af denne oversættelse.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->