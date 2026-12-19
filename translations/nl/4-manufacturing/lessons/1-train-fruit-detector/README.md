# Train een detector voor fruitkwaliteit

![Een schematisch overzicht van deze les](../../../../../translated_images/nl/lesson-15.843d21afdc6fb2bb.webp)

> Schetsnotitie door [Nitya Narasimhan](https://github.com/nitya). Klik op de afbeelding voor een grotere versie.

Deze video geeft een overzicht van de Azure Custom Vision-service, een service die in deze les aan bod komt.

[![Custom Vision – machine learning eenvoudig gemaakt | The Xamarin Show](https://img.youtube.com/vi/TETcDLJlWR4/0.jpg)](https://www.youtube.com/watch?v=TETcDLJlWR4)

> 🎥 Klik op de afbeelding hierboven om de video te bekijken

## Quiz voorafgaand aan de les

[Quiz voorafgaand aan de les](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/29)

## Inleiding

De recente opkomst van kunstmatige intelligentie (AI) en machine learning (ML) biedt ontwikkelaars tegenwoordig een breed scala aan mogelijkheden. ML-modellen kunnen worden getraind om verschillende dingen in afbeeldingen te herkennen, waaronder onrijp fruit. Dit kan worden gebruikt in IoT-apparaten om producten te helpen sorteren tijdens de oogst of tijdens de verwerking in fabrieken of magazijnen.

In deze les leer je over beeldclassificatie: het gebruik van ML-modellen om afbeeldingen van verschillende dingen van elkaar te onderscheiden. Je leert hoe je een beeldclassificatiemodel traint om goed fruit te onderscheiden van slecht fruit: fruit dat onrijp of overrijp, gekneusd of rot is.

In deze les behandelen we:

* [AI en ML gebruiken om voedsel te sorteren](#using-ai-and-ml-to-sort-food)
* [Beeldclassificatie met machine learning](#image-classification-via-machine-learning)
* [Een beeldclassificatiemodel trainen](#train-an-image-classifier)
* [Je beeldclassificatiemodel testen](#test-your-image-classifier)
* [Je beeldclassificatiemodel opnieuw trainen](#retrain-your-image-classifier)

## AI en ML gebruiken om voedsel te sorteren

De wereldbevolking voeden is moeilijk, vooral tegen een prijs die voedsel voor iedereen betaalbaar maakt. Arbeid vormt een van de grootste kostenposten, dus boeren wenden zich steeds vaker tot automatisering en hulpmiddelen zoals IoT om hun arbeidskosten te verlagen. Met de hand oogsten is arbeidsintensief (en vaak slopend werk), en wordt vervangen door machines, vooral in rijkere landen. Hoewel machines de oogstkosten verlagen, is er ook een nadeel: voedsel kan niet meer tijdens de oogst worden gesorteerd.

Niet alle gewassen rijpen gelijkmatig. Zo kunnen er bijvoorbeeld nog groene tomaten aan de plant hangen terwijl de meeste klaar zijn om te oogsten. Hoewel het zonde is om deze vroeg te oogsten, is het voor de boer goedkoper en eenvoudiger om alles met machines te oogsten en het onrijpe product later weg te gooien.

✅ Bekijk verschillende soorten fruit of groenten, op boerderijen of in tuinen bij jou in de buurt, of in winkels. Zijn ze allemaal even rijp, of zie je verschillen?

Door de opkomst van geautomatiseerd oogsten werd het sorteren van producten verplaatst van het veld naar de fabriek. Voedsel werd over lange transportbanden vervoerd, waar teams mensen de producten controleerden en alles verwijderden dat niet aan de vereiste kwaliteitsnorm voldeed. Dankzij machines werd oogsten goedkoper, maar voedsel handmatig sorteren bleef geld kosten.

![Als er een rode tomaat wordt gedetecteerd, gaat die ongestoord verder. Als er een groene tomaat wordt gedetecteerd, wordt die met een hefboom in een afvalbak gegooid](../../../../../translated_images/nl/optical-tomato-sorting.61aa134bdda4e5b1.webp)

De volgende ontwikkeling was het gebruik van machines om te sorteren, ingebouwd in de oogstmachine of in verwerkingsfabrieken. De eerste generatie van deze machines gebruikte optische sensoren om kleuren te detecteren. Die sensoren stuurden aandrijvingen aan om groene tomaten met hefbomen of luchtstoten in een afvalbak te duwen, zodat rode tomaten verder konden gaan over een netwerk van transportbanden.

In deze video vallen tomaten van de ene transportband op de andere. Groene tomaten worden gedetecteerd en met hefbomen in een bak gegooid.

✅ Welke omstandigheden zijn er in een fabriek of op een veld nodig om deze optische sensoren goed te laten werken?

De nieuwste ontwikkelingen in deze sorteermachines maken gebruik van AI en ML. Ze gebruiken modellen die zijn getraind om goed product van slecht product te onderscheiden, niet alleen aan de hand van duidelijke kleurverschillen, zoals groene tegenover rode tomaten, maar ook op basis van subtielere uiterlijke verschillen die kunnen wijzen op ziekte of kneuzingen.

## Beeldclassificatie met machine learning

Bij traditioneel programmeren pas je een algoritme toe op gegevens en krijg je een uitvoer. In het vorige project gebruikte je bijvoorbeeld GPS-coördinaten en een geofence, paste je een algoritme van Azure Maps toe en kreeg je als resultaat of het punt binnen of buiten de geofence lag. Je voert meer gegevens in en krijgt meer uitvoer.

![Bij traditionele ontwikkeling worden invoer en een algoritme gebruikt om uitvoer te produceren. Bij machine learning worden invoer- en uitvoergegevens gebruikt om een model te trainen. Dit model kan vervolgens nieuwe invoergegevens gebruiken om nieuwe uitvoer te genereren](../../../../../translated_images/nl/traditional-vs-ml.5c20c169621fa539.webp)

Bij machine learning wordt dit omgedraaid: je begint met gegevens en bekende uitvoer, en het machinelearningalgoritme leert van de gegevens. Vervolgens kun je dat getrainde algoritme, dat een *machinelearningmodel* of *model*, wordt genoemd, nieuwe gegevens laten verwerken om nieuwe uitvoer te krijgen.

> 🎓 Het proces waarbij een machinelearningalgoritme van de gegevens leert, wordt *training*. genoemd. De invoer en de bekende uitvoer worden *trainingsgegevens*.

genoemd. Je kunt bijvoorbeeld een model miljoenen afbeeldingen van onrijpe bananen als trainingsinvoer geven, waarbij de trainingsuitvoer is ingesteld op `unripe`, en miljoenen afbeeldingen van rijpe bananen als trainingsgegevens, waarbij de uitvoer is ingesteld op `ripe`. Het ML-algoritme maakt vervolgens op basis van deze gegevens een model. Daarna geef je dit model een nieuwe afbeelding van een banaan en voorspelt het of de banaan op de nieuwe afbeelding rijp of onrijp is.

> 🎓 De resultaten van ML-modellen worden *voorspellingen*

![2 bananen: één rijpe banaan met een voorspelling van 99,7% rijp en 0,3% onrijp, en één onrijpe banaan met een voorspelling van 1,4% rijp en 98,6% onrijp](../../../../../translated_images/nl/bananas-ripe-vs-unripe-predictions.8d0e2034014aa50e.webp)

ML-modellen geven geen binair antwoord, maar kansen. Zo kan een model bijvoorbeeld een afbeelding van een banaan krijgen en voorspellen dat deze `ripe` met een kans van 99,7% is en `unripe` met een kans van 0,3%. Je code kiest dan de beste voorspelling en bepaalt dat de banaan rijp is.

Het ML-model dat wordt gebruikt om afbeeldingen zoals deze te detecteren, wordt een *beeldclassificatiemodel* genoemd. Het krijgt gelabelde afbeeldingen en classificeert vervolgens nieuwe afbeeldingen op basis van die labels.

> 💁 Dit is een vereenvoudigde uitleg. Er zijn veel andere manieren om modellen te trainen waarvoor niet altijd gelabelde uitvoer nodig is, zoals leren zonder toezicht. Wil je meer leren over ML? Bekijk dan [ML voor beginners, een curriculum van 24 lessen over machine learning](https://aka.ms/ML-beginners).

## Een beeldclassificatiemodel trainen

Om een beeldclassificatiemodel goed te trainen, heb je miljoenen afbeeldingen nodig. Maar zodra je een beeldclassificatiemodel hebt dat is getraind met miljoenen of miljarden uiteenlopende afbeeldingen, kun je het opnieuw gebruiken en met een kleine verzameling afbeeldingen opnieuw trainen voor uitstekende resultaten. Dit proces heet *transfer learning*.

> 🎓 Bij transfer learning wordt kennis uit een bestaand ML-model overgedragen naar een nieuw model op basis van nieuwe gegevens.

Zodra een beeldclassificatiemodel is getraind met een grote verscheidenheid aan afbeeldingen, kan het uitstekend vormen, kleuren en patronen herkennen. Met transfer learning kan het model gebruiken wat het al heeft geleerd over het herkennen van afbeeldingsonderdelen, om nieuwe afbeeldingen te herkennen.

![Als je vormen kunt herkennen, kun je ze in verschillende combinaties rangschikken om een boot of een kat te maken](../../../../../translated_images/nl/shapes-to-images.1a309f0ea88dd66f.webp)

Je kunt dit vergelijken met vormboeken voor kinderen: zodra je een halve cirkel, een rechthoek en een driehoek herkent, kun je afhankelijk van de combinatie van deze vormen een zeilboot of een kat herkennen. Het beeldclassificatiemodel kan de vormen herkennen, en met transfer learning leert het welke combinatie een boot, een kat of een rijpe banaan vormt.

Er zijn allerlei hulpmiddelen waarmee je dit kunt doen, waaronder cloudservices waarmee je je model kunt trainen en het vervolgens via web-API's kunt gebruiken.

> 💁 Het trainen van deze modellen vergt veel rekenkracht, meestal van grafische verwerkingseenheden (GPU's). Dezelfde gespecialiseerde hardware waarmee games op je Xbox er fantastisch uitzien, kan ook worden gebruikt om machinelearningmodellen te trainen. Dankzij de cloud kun je tijd huren op krachtige computers met GPU's om deze modellen te trainen. Zo krijg je toegang tot de rekenkracht die je nodig hebt, precies zolang je die nodig hebt.

## Custom Vision

Custom Vision is een cloudhulpmiddel voor het trainen van beeldclassificatiemodellen. Je kunt er een classificatiemodel mee trainen met slechts een klein aantal afbeeldingen. Je kunt afbeeldingen uploaden via een webportal, web-API of SDK en elke afbeelding een *tag* geven met de classificatie van die afbeelding. Vervolgens train je het model en test je hoe goed het presteert. Ben je tevreden met het model, dan kun je versies ervan publiceren die via een web-API of SDK toegankelijk zijn.

![Het Azure Custom Vision-logo](../../../../../translated_images/nl/custom-vision-logo.d3d4e7c8a87ec9da.webp)

> 💁 Je kunt een Custom Vision-model trainen met slechts 5 afbeeldingen per classificatie, maar meer is beter. Met minstens 30 afbeeldingen krijg je betere resultaten.

Custom Vision maakt deel uit van een reeks AI-hulpmiddelen van Microsoft die Cognitive Services heet. Dit zijn AI-hulpmiddelen die je zonder training of met een kleine hoeveelheid training kunt gebruiken. Ze omvatten spraakherkenning en -vertaling, taalbegrip en beeldanalyse. Deze services zijn in Azure beschikbaar met een gratis niveau.

> 💁 Het gratis niveau is ruim voldoende om een model te maken en te trainen en het vervolgens voor ontwikkelwerk te gebruiken. Je kunt de limieten van het gratis niveau nalezen op de pagina [Limieten en quota van Custom Vision in de Microsoft-documentatie](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/limits-and-quotas?WT.mc_id=academic-17441-jabenn).

### Opdracht - een Cognitive Services-resource maken

Om Custom Vision te gebruiken, moet je eerst met Azure CLI twee Cognitive Services-resources in Azure maken: één voor het trainen met Custom Vision en één voor de voorspellingen met Custom Vision.

1. Maak voor dit project een resourcegroep met de naam `fruit-quality-detector`

1. Gebruik de volgende opdracht om een gratis Custom Vision-trainingsresource te maken:

    ```sh
    az cognitiveservices account create --name fruit-quality-detector-training \
                                        --resource-group fruit-quality-detector \
                                        --kind CustomVision.Training \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    Vervang `<location>` door de locatie die je hebt gebruikt bij het maken van de resourcegroep.

    This will create a Custom Vision training resource in your Resource Group. It will be called `fruit-quality-detector-training` and use the `F0` sku, which is the free tier. The `--yes` option means you agree to the terms and conditions of the cognitive services.

> 💁 Gebruik `S0` sku als je al een gratis account voor een van de Cognitive Services hebt.

1. Gebruik de volgende opdracht om een gratis Custom Vision-voorspellingsresource te maken:

    ```sh
    az cognitiveservices account create --name fruit-quality-detector-prediction \
                                        --resource-group fruit-quality-detector \
                                        --kind CustomVision.Prediction \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    Vervang `<location>` door de locatie die je hebt gebruikt bij het maken van de resourcegroep.

    This will create a Custom Vision prediction resource in your Resource Group. It will be called `fruit-quality-detector-prediction` and use the `F0` sku, which is the free tier. The `--yes` option means you agree to the terms and conditions of the cognitive services.

### Opdracht - een beeldclassificatieproject maken

1. Open de Custom Vision-portal op [CustomVision.ai](https://customvision.ai)en meld je aan met het Microsoft-account dat je voor je Azure-account hebt gebruikt.

1. Volg de sectie [Een nieuw project maken in de snelstartgids voor het bouwen van een classificatiemodel in de Microsoft-documentatie](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-build-a-classifier?WT.mc_id=academic-17441-jabenn#create-a-new-project) om een nieuw Custom Vision-project te maken. De gebruikersinterface kan veranderen; deze documentatie is altijd de meest actuele bron.

    Noem je project `fruit-quality-detector`.

    Zorg er bij het maken van je project voor dat je de `fruit-quality-detector-training` resource gebruikt die je eerder hebt gemaakt. Kies een *Classificatie* als projecttype, *Multiklasse* als classificatietype en het domein *Voedsel* .

    ![De instellingen voor het Custom Vision-project: de naam is ingesteld op fruit-quality-detector, er is geen beschrijving, de resource is ingesteld op fruit-quality-detector-training, het projecttype is ingesteld op classificatie, het classificatietype is ingesteld op multi-class en het domein is ingesteld op food](../../../../../translated_images/nl/custom-vision-create-project.cf46325b92d8b131.webp)

✅ Neem de tijd om de Custom Vision-gebruikersinterface voor je beeldclassificatiemodel te verkennen.

### Opdracht - je beeldclassificatieproject trainen

Om een beeldclassificatiemodel te trainen, heb je meerdere afbeeldingen van fruit van zowel goede als slechte kwaliteit nodig. Geef ze de tags goed en slecht, zoals een rijpe en een overrijpe banaan.

> 💁 Deze classificatiemodellen kunnen afbeeldingen van alles classificeren. Als je geen fruit van verschillende kwaliteit bij de hand hebt, kun je twee verschillende soorten fruit gebruiken, of katten en honden!

Idealiter staat alleen het fruit op elke afbeelding, met een egale achtergrond of met een grote verscheidenheid aan achtergronden. Zorg ervoor dat er niets op de achtergrond staat dat specifiek is voor rijp of onrijp fruit.

> 💁 Het is belangrijk om geen specifieke achtergronden of specifieke voorwerpen te gebruiken die niets te maken hebben met wat bij elke tag wordt geclassificeerd. Anders classificeert het model mogelijk alleen op basis van de achtergrond. Zo werd een classificatiemodel voor huidkanker getraind met zowel normale als kwaadaardige moedervlekken. Bij de kwaadaardige moedervlekken stond steeds een liniaal om de grootte te meten. Het bleek dat het model afbeeldingen bijna 100% nauwkeurig op linialen herkende, niet op kwaadaardige moedervlekken.

Afbeeldingsclassificatoren werken met een zeer lage resolutie. Custom Vision kan bijvoorbeeld trainings- en voorspellingsafbeeldingen verwerken tot 10240x10240, maar traint en voert het model uit met afbeeldingen van 227x227. Grotere afbeeldingen worden naar dit formaat verkleind. Zorg er daarom voor dat het object dat je classificeert een groot deel van de afbeelding beslaat; anders is het mogelijk te klein in de kleinere afbeelding die de classificator gebruikt.

1. Verzamel afbeeldingen voor je classificator. Je hebt ten minste 5 afbeeldingen per label nodig om de classificator te trainen, maar hoe meer, hoe beter. Je hebt ook een paar extra afbeeldingen nodig om de classificator te testen. Dit moeten allemaal verschillende afbeeldingen van hetzelfde object zijn. Bijvoorbeeld:

    * Maak met 2 rijpe bananen vanuit verschillende hoeken foto's van elke banaan, en maak ten minste 7 foto's (5 om mee te trainen, 2 om mee te testen), maar liefst meer.

        ![Foto's van 2 verschillende bananen](../../../../../translated_images/nl/banana-training-images.530eb203346d73bc.webp)

    * Herhaal hetzelfde proces met 2 onrijpe bananen

    Je moet ten minste 10 trainingsafbeeldingen hebben, waarvan minstens 5 rijp en 5 onrijp, en 4 testafbeeldingen: 2 rijpe en 2 onrijpe. Je afbeeldingen moeten png- of jpeg-bestanden zijn en kleiner dan 6 MB. Als je ze bijvoorbeeld met een iPhone maakt, kunnen het HEIC-afbeeldingen met een hoge resolutie zijn. Die moeten dan worden geconverteerd en mogelijk verkleind. Hoe meer afbeeldingen, hoe beter. Je moet ongeveer evenveel rijpe als onrijpe afbeeldingen hebben.

    Als je geen rijp en onrijp fruit hebt, kun je verschillende soorten fruit of twee willekeurige voorwerpen gebruiken. Je vindt ook voorbeeldafbeeldingen in de [afbeeldingen](../../../../../4-manufacturing/lessons/1-train-fruit-detector/images) map met rijpe en onrijpe bananen die je kunt gebruiken.

1. Volg de [sectie 'Afbeeldingen uploaden en labelen' van de snelstartgids voor het bouwen van een classificator in de Microsoft-documentatie](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-build-a-classifier?WT.mc_id=academic-17441-jabenn#upload-and-tag-images) om je trainingsafbeeldingen te uploaden. Label het rijpe fruit als `ripe`, en het onrijpe fruit als `unripe`.

    ![De uploadvensters waarin foto's van rijpe en onrijpe bananen worden geüpload](../../../../../translated_images/nl/image-upload-bananas.0751639f3815e0ec.webp)

1. Volg de [sectie 'De classificator trainen' van de snelstartgids voor het bouwen van een classificator in de Microsoft-documentatie](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-build-a-classifier?WT.mc_id=academic-17441-jabenn#train-the-classifier) om de afbeeldingsclassificator te trainen met de afbeeldingen die je hebt geüpload.

    Je krijgt de keuze uit verschillende trainingstypen. Selecteer **Quick Training**.

De classificator wordt vervolgens getraind. Het duurt enkele minuten voordat de training is voltooid.

> 🍌 Als je besluit je fruit op te eten terwijl de classificator wordt getraind, zorg er dan eerst voor dat je genoeg afbeeldingen hebt om mee te testen!

## Je afbeeldingsclassificator testen

Nadat je classificator is getraind, kun je deze testen door een nieuwe afbeelding aan te bieden om te classificeren.

### Opdracht - test je afbeeldingsclassificator

1. Volg de [documentatie 'Je model testen' in de Microsoft-documentatie](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/test-your-model?WT.mc_id=academic-17441-jabenn#test-your-model) om je afbeeldingsclassificator te testen. Gebruik de testafbeeldingen die je eerder hebt gemaakt, niet de afbeeldingen die je voor de training hebt gebruikt.

    ![Een onrijpe banaan die als onrijp is voorspeld met een waarschijnlijkheid van 98,9% en als rijp met een waarschijnlijkheid van 1,1%](../../../../../translated_images/nl/banana-unripe-quick-test-prediction.dae9b5e1c4ef7c64.webp)

1. Probeer alle testafbeeldingen waartoe je toegang hebt en bekijk de waarschijnlijkheden.

## Je afbeeldingsclassificator opnieuw trainen

Wanneer je je classificator test, geeft deze mogelijk niet de resultaten die je verwacht. Afbeeldingsclassificatoren gebruiken machine learning om voorspellingen te doen over wat er op een afbeelding staat, op basis van de waarschijnlijkheid dat bepaalde kenmerken van een afbeelding overeenkomen met een bepaald label. De classificator begrijpt niet wat er op de afbeelding staat: hij weet niet wat een banaan is en begrijpt niet waardoor een banaan een banaan is en geen boot. Je kunt je classificator verbeteren door deze opnieuw te trainen met afbeeldingen die hij verkeerd classificeert.

Elke keer dat je een voorspelling doet met de optie voor snelle tests, worden de afbeelding en de resultaten opgeslagen. Je kunt deze afbeeldingen gebruiken om je model opnieuw te trainen.

### Opdracht - train je afbeeldingsclassificator opnieuw

1. Volg de [documentatie 'De voorspelde afbeelding gebruiken voor training' in de Microsoft-documentatie](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/test-your-model?WT.mc_id=academic-17441-jabenn#use-the-predicted-image-for-training) om je model opnieuw te trainen, met het juiste label voor elke afbeelding.

1. Test je model met nieuwe afbeeldingen nadat het opnieuw is getraind.

---

## 🚀 Uitdaging

Wat denk je dat er zou gebeuren als je een afbeelding van een aardbei gebruikt met een model dat is getraind met bananen, of een afbeelding van een opblaasbare banaan, iemand in een bananenpak of zelfs een geel tekenfilmfiguur, zoals iemand uit The Simpsons?

Probeer het uit en bekijk de voorspellingen. Je kunt afbeeldingen vinden om uit te proberen met [Bing Afbeeldingen zoeken](https://www.bing.com/images/trending).

## Quiz na de les

[Quiz na de les](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/30)

## Terugblik en zelfstudie

* Toen je je classificator trainde, zag je waarden voor *Precisie*, *Recall*, en *AP* die de kwaliteit van het gemaakte model aangeven. Lees meer over deze waarden in [de sectie 'De classificator evalueren' van de snelstartgids voor het bouwen van een classificator in de Microsoft-documentatie](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-build-a-classifier?WT.mc_id=academic-17441-jabenn#evaluate-the-classifier)
* Lees in de [documentatie 'Je Custom Vision-model verbeteren' van Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-improving-your-classifier?WT.mc_id=academic-17441-jabenn)

## Opdracht

[Train je classificator voor meerdere soorten fruit en groenten](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dit document is vertaald met behulp van de AI vertaaldienst [Co-op Translator](https://github.com/Azure/co-op-translator). Hoewel we streven naar nauwkeurigheid, dient u er rekening mee te houden dat geautomatiseerde vertalingen fouten of onnauwkeurigheden kunnen bevatten. Het originele document in de oorspronkelijke taal moet worden beschouwd als de gezaghebbende bron. Voor kritieke informatie wordt professionele menselijke vertaling aanbevolen. Wij zijn niet aansprakelijk voor eventuele misverstanden of verkeerde interpretaties die voortvloeien uit het gebruik van deze vertaling.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->