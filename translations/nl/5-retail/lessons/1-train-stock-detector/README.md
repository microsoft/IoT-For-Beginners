# Een voorraad-detector trainen

![Een schetsnotitie-overzicht van deze les](../../../../../translated_images/nl/lesson-19.cf6973cecadf080c.webp)

> Schetsnotitie door [Nitya Narasimhan](https://github.com/nitya). Klik op de afbeelding voor een grotere versie.

Deze video geeft een overzicht van objectdetectie met de Azure Custom Vision-service, een service die in deze les aan bod komt.

[![Custom Vision 2 - Objectdetectie eenvoudig gemaakt | The Xamarin Show](https://img.youtube.com/vi/wtTYSyBUpFc/0.jpg)](https://www.youtube.com/watch?v=wtTYSyBUpFc)

> 🎥 Klik op de afbeelding hierboven om de video te bekijken

## Quiz voorafgaand aan de les

[Quiz voorafgaand aan de les](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/37)

## Inleiding

In het vorige project heb je AI gebruikt om een afbeeldingsclassificatiemodel te trainen: een model dat kan bepalen of een afbeelding iets bevat, zoals rijp of onrijp fruit. Een ander type AI-model dat met afbeeldingen kan worden gebruikt, is objectdetectie. Deze modellen classificeren een afbeelding niet aan de hand van tags. In plaats daarvan worden ze getraind om objecten te herkennen en in afbeeldingen te vinden. Ze detecteren dus niet alleen of een object aanwezig is, maar ook waar het zich in de afbeelding bevindt. Zo kun je objecten in afbeeldingen tellen.

In deze les leer je over objectdetectie, onder andere hoe je die kunt gebruiken in de detailhandel. Je leert ook hoe je in de cloud een objectdetector traint.

In deze les behandelen we:

* [Objectdetectie](#object-detection)
* [Objectdetectie gebruiken in de detailhandel](#use-object-detection-in-retail)
* [Een objectdetector trainen](#train-an-object-detector)
* [Je objectdetector testen](#test-your-object-detector)
* [Je objectdetector opnieuw trainen](#retrain-your-object-detector)

## Objectdetectie

Bij objectdetectie worden objecten in afbeeldingen gedetecteerd met behulp van AI. In tegenstelling tot de afbeeldingsclassifier die je in het vorige project hebt getraind, draait objectdetectie niet om het voorspellen van de beste tag voor een afbeelding als geheel, maar om het vinden van een of meer objecten in een afbeelding.

### Objectdetectie versus afbeeldingsclassificatie

Bij afbeeldingsclassificatie wordt een afbeelding als geheel geclassificeerd: hoe groot is de kans dat de hele afbeelding overeenkomt met elke tag? Je krijgt kansen terug voor elke tag die is gebruikt om het model te trainen.

![Afbeeldingsclassificatie van cashewnoten en tomatenpuree](../../../../../translated_images/nl/image-classifier-cashews-tomato.bc2e16ab8f05cf9a.webp)

In het bovenstaande voorbeeld worden twee afbeeldingen geclassificeerd met een model dat is getraind om bakken cashewnoten of blikken tomatenpuree te classificeren. De eerste afbeelding toont een bak cashewnoten en geeft twee resultaten van de afbeeldingsclassifier:

| Tag            | Waarschijnlijkheid |
| -------------- | ----------: |
| `cashew nuts`  | 98.4%       |
| `tomato paste` | 1.6%        |

De tweede afbeelding toont een blik tomatenpuree. Dit zijn de resultaten:

| Tag            | Waarschijnlijkheid |
| -------------- | ----------: |
| `cashew nuts`  | 0.7%        |
| `tomato paste` | 99.3%       |

Je zou deze waarden met een drempelpercentage kunnen gebruiken om te voorspellen wat er op de afbeelding staat. Maar wat als een afbeelding meerdere blikken tomatenpuree bevat, of zowel cashewnoten als tomatenpuree? De resultaten zouden waarschijnlijk niet opleveren wat je zoekt. Daar komt objectdetectie van pas.

Bij objectdetectie train je een model om objecten te herkennen. In plaats van afbeeldingen met het object aan te bieden en te vertellen dat elke afbeelding bij de ene of de andere tag hoort, markeer je het gedeelte van een afbeelding dat het specifieke object bevat en ken je daar die tag aan toe. Je kunt één of meerdere objecten in een afbeelding taggen. Zo leert het model hoe het object er zelf uitziet, en niet alleen hoe afbeeldingen met dat object eruitzien.

Wanneer je het model vervolgens gebruikt om afbeeldingen te voorspellen, krijg je geen lijst met tags en percentages terug, maar een lijst met gedetecteerde objecten, met hun begrenzingskader en de waarschijnlijkheid dat het object overeenkomt met de toegewezen tag.

> 🎓 *Begrenzingskaders* zijn de kaders rondom een object.

![Objectdetectie van cashewnoten en tomatenpuree](../../../../../translated_images/nl/object-detector-cashews-tomato.1af7c26686b4db0e.webp)

De bovenstaande afbeelding bevat zowel een bak cashewnoten als drie blikken tomatenpuree. De objectdetector detecteerde de cashewnoten en gaf het begrenzingskader terug dat de cashewnoten omsluit, samen met de kans dat het begrenzingskader het object bevat; in dit geval is dat 97,6%. De objectdetector heeft ook drie blikken tomatenpuree gedetecteerd en geeft drie afzonderlijke begrenzingskaders terug, één voor elk gedetecteerd blik. Elk kader heeft een waarschijnlijkheidspercentage dat aangeeft of het een blik tomatenpuree bevat.

✅ Bedenk verschillende scenario's waarin je AI-modellen voor afbeeldingen zou willen gebruiken. Voor welke is classificatie nodig en voor welke objectdetectie?

### Hoe objectdetectie werkt

Objectdetectie maakt gebruik van complexe ML-modellen. Deze modellen verdelen de afbeelding in meerdere cellen en controleren vervolgens of het middelpunt van het begrenzingskader het middelpunt is van een afbeelding die overeenkomt met een van de afbeeldingen waarmee het model is getraind. Je kunt dit zien als het uitvoeren van een afbeeldingsclassifier op verschillende delen van de afbeelding om overeenkomsten te vinden.

> 💁 Dit is een sterke vereenvoudiging. Er zijn veel technieken voor objectdetectie. Je kunt er meer over lezen op de [Wikipedia-pagina over objectdetectie](https://wikipedia.org/wiki/Object_detection).

Er zijn verschillende modellen die objectdetectie kunnen uitvoeren. Een bijzonder bekend model is [YOLO (You only look once)](https://pjreddie.com/darknet/yolo/), dat ongelooflijk snel is en 20 verschillende objectklassen kan detecteren, zoals mensen, honden, flessen en auto's.

✅ Lees meer over het YOLO-model op [pjreddie.com/darknet/yolo/](https://pjreddie.com/darknet/yolo/)

Objectdetectiemodellen kunnen met transfer learning opnieuw worden getraind om aangepaste objecten te detecteren.

## Objectdetectie gebruiken in de detailhandel

Objectdetectie kan op veel manieren worden gebruikt in de detailhandel. Enkele voorbeelden:

* **Voorraad controleren en tellen** - herkennen wanneer de voorraad in de schappen laag is. Als de voorraad te laag is, kunnen medewerkers of robots een melding krijgen om de schappen aan te vullen.
* **Maskerdetectie** - in winkels waar tijdens gezondheidscrises een mondkapjesbeleid geldt, kan objectdetectie mensen met en zonder mondkapje herkennen.
* **Geautomatiseerde afrekening** - producten detecteren die in geautomatiseerde winkels uit de schappen worden gepakt en klanten daarvoor passend laten betalen.
* **Gevarendetectie** - kapotte voorwerpen op de vloer of gemorste vloeistoffen herkennen en schoonmaakpersoneel waarschuwen.

✅ Doe wat onderzoek: wat zijn nog meer mogelijke toepassingen van objectdetectie in de detailhandel?

## Een objectdetector trainen

Je kunt een objectdetector trainen met Custom Vision, op een vergelijkbare manier als waarop je een afbeeldingsclassifier hebt getraind.

### Opdracht - maak een objectdetector

1. Maak voor dit project een Resource Group met de naam `stock-detector`

1. Maak een gratis Custom Vision-trainingsresource en een gratis Custom Vision-voorspellingsresource in de `stock-detector` resourcegroep. Geef ze de namen `stock-detector-training` en `stock-detector-prediction`.

    > 💁 Je kunt maar één gratis trainingsresource en één gratis voorspellingsresource hebben. Zorg er dus voor dat je de resources van eerdere lessen hebt verwijderd.

    > ⚠️ Je kunt indien nodig de [instructies voor het maken van trainings- en voorspellingsresources uit project 4, les 1 raadplegen](../../../4-manufacturing/lessons/1-train-fruit-detector/README.md#task---create-a-cognitive-services-resource).

1. Open de Custom Vision-portal op [CustomVision.ai](https://customvision.ai)en meld je aan met het Microsoft-account dat je voor je Azure-account hebt gebruikt.

1. Volg de [sectie Een nieuw project maken van de snelstartgids Een objectdetector bouwen in de Microsoft-documentatie](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/get-started-build-detector?WT.mc_id=academic-17441-jabenn#create-a-new-project) om een nieuw Custom Vision-project te maken. De gebruikersinterface kan veranderen; deze documentatie is altijd de meest actuele referentie.

    Noem je project `stock-detector`.

    Gebruik bij het maken van je project de `stock-detector-training` resource die je eerder hebt gemaakt. Gebruik het *Objectdetectie* projecttype en het *Producten in de schappen* domein.

    ![De instellingen voor het Custom Vision-project met de naam fruit-quality-detector, zonder beschrijving, de resource ingesteld op fruit-quality-detector-training, het projecttype ingesteld op classificatie, de classificatietypen ingesteld op meerdere klassen en de domeinen ingesteld op voedsel](../../../../../translated_images/nl/custom-vision-create-object-detector-project.32d4fb9aa8e7e737.webp)

    ✅ Het domein Producten in de schappen is speciaal bedoeld voor het detecteren van voorraad in winkelschappen. Lees meer over de verschillende domeinen in de documentatie [Een domein selecteren in Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/select-domain?WT.mc_id=academic-17441-jabenn#object-detection)

✅ Neem de tijd om de Custom Vision-gebruikersinterface voor je objectdetector te verkennen.

### Opdracht - train je objectdetector

Om je model te trainen, heb je een verzameling afbeeldingen nodig met de objecten die je wilt detecteren.

1. Verzamel afbeeldingen waarop het te detecteren object staat. Je hebt minstens 15 afbeeldingen van elk object nodig, vanuit verschillende hoeken en bij verschillende lichtomstandigheden. Meer is echter beter. Deze objectdetector gebruikt het domein *Producten in de schappen* , dus probeer de objecten zo op te stellen alsof ze in een winkelschap staan. Je hebt ook enkele afbeeldingen nodig om het model te testen. Als je meer dan één object detecteert, wil je testafbeeldingen hebben waarop alle objecten staan.

    > 💁 Afbeeldingen met meerdere verschillende objecten tellen mee voor het minimum van 15 afbeeldingen voor alle objecten op de afbeelding.

    Je afbeeldingen moeten png- of jpeg-bestanden zijn en kleiner dan 6 MB. Als je ze bijvoorbeeld met een iPhone maakt, kunnen het HEIC-afbeeldingen met een hoge resolutie zijn. Die moet je dan converteren en mogelijk verkleinen. Hoe meer afbeeldingen, hoe beter. Je moet ongeveer evenveel rijpe als onrijpe exemplaren hebben.

    Het model is ontworpen voor producten in schappen, dus probeer de objecten op schappen te fotograferen.

    Je vindt enkele voorbeeldafbeeldingen die je kunt gebruiken in de [map](../../../../../5-retail/lessons/1-train-stock-detector/images) met cashewnoten en tomatenpuree.

1. Volg de [sectie Afbeeldingen uploaden en taggen van de snelstartgids Een objectdetector bouwen in de Microsoft-documentatie](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/get-started-build-detector?WT.mc_id=academic-17441-jabenn#upload-and-tag-images) om je trainingsafbeeldingen te uploaden. Maak relevante tags, afhankelijk van de soorten objecten die je wilt detecteren.

    ![De dialoogvensters voor het uploaden van afbeeldingen met foto's van rijpe en onrijpe bananen](../../../../../translated_images/nl/image-upload-object-detector.77c7892c3093cb59.webp)

    Teken bij het maken van begrenzingskaders voor objecten nette, strakke kaders rondom het object. Het kan even duren om alle afbeeldingen te omlijnen, maar de tool detecteert zelf waar volgens hem de begrenzingskaders liggen, waardoor het proces sneller gaat.

    ![Enkele blikken tomatenpuree taggen](../../../../../translated_images/nl/object-detector-tag-tomato-paste.f47c362fb0f0eb58.webp)

    > 💁 Als je voor elk object meer dan 15 afbeeldingen hebt, kun je na 15 afbeeldingen trainen en vervolgens de functie **Voorgestelde tags** gebruiken. Deze functie gebruikt het getrainde model om de objecten in niet-getagde afbeeldingen te detecteren. Je kunt de gedetecteerde objecten vervolgens bevestigen, of ze afwijzen en de begrenzingskaders opnieuw tekenen. Dit kan je *veel* tijd besparen.

1. Volg de [sectie De detector trainen van de snelstartgids Een objectdetector bouwen in de Microsoft-documentatie](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/get-started-build-detector?WT.mc_id=academic-17441-jabenn#train-the-detector) om de objectdetector te trainen met je getagde afbeeldingen.

    Je kunt een trainingstype kiezen. Selecteer **Snelle training**.

De objectdetector wordt vervolgens getraind. Het duurt enkele minuten voordat de training is voltooid.

## Je objectdetector testen

Zodra je objectdetector is getraind, kun je hem testen door nieuwe afbeeldingen aan te bieden waarop objecten moeten worden gedetecteerd.

### Opdracht - test je objectdetector

1. Gebruik de knop **Snelle test** om testafbeeldingen te uploaden en te controleren of de objecten worden gedetecteerd. Gebruik de testafbeeldingen die je eerder hebt gemaakt, niet de afbeeldingen die je voor de training hebt gebruikt.

    ![3 blikken tomatenpuree gedetecteerd met waarschijnlijkheden van 38%, 35,5% en 34,6%](../../../../../translated_images/nl/object-detector-detected-tomato-paste.52656fe87af4c37b.webp)

1. Probeer alle testafbeeldingen waartoe je toegang hebt en bekijk de waarschijnlijkheden.

## Je objectdetector opnieuw trainen

Net als bij afbeeldingsclassifiers in het vorige project geeft je objectdetector tijdens het testen mogelijk niet de resultaten die je verwacht. Je kunt je objectdetector verbeteren door hem opnieuw te trainen met afbeeldingen die hij verkeerd heeft geclassificeerd.

Telkens wanneer je een voorspelling doet met de optie Snelle test, worden de afbeelding en de resultaten opgeslagen. Je kunt deze afbeeldingen gebruiken om je model opnieuw te trainen.

1. Gebruik het tabblad **Voorspellingen** om de afbeeldingen te vinden die je voor het testen hebt gebruikt

1. Bevestig juiste detecties, verwijder onjuiste detecties en voeg ontbrekende objecten toe.

1. Train het model opnieuw en test het nogmaals.

---

## 🚀 Uitdaging

Wat zou er gebeuren als je de objectdetector zou gebruiken voor voorwerpen die op elkaar lijken, zoals blikken tomatenpuree en tomatenblokjes van hetzelfde merk?

Als je voorwerpen hebt die op elkaar lijken, probeer dit dan uit door afbeeldingen ervan aan je objectdetector toe te voegen.

## Quiz na de les

[Quiz na de les](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/38)

## Herhaling en zelfstudie

* Toen je je objectdetector trainde, zag je waarschijnlijk waarden voor *Precisie*, *Recall*, en *mAP* die de kwaliteit van het gemaakte model aangeven. Lees meer over deze waarden in [de sectie De detector evalueren van de snelstartgids Een objectdetector bouwen in de Microsoft-documentatie](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/get-started-build-detector?WT.mc_id=academic-17441-jabenn#evaluate-the-detector)
* Lees meer over objectdetectie op de [Wikipedia-pagina over objectdetectie](https://wikipedia.org/wiki/Object_detection)

## Opdracht

[Domeinen vergelijken](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dit document is vertaald met behulp van de AI vertaaldienst [Co-op Translator](https://github.com/Azure/co-op-translator). Hoewel we streven naar nauwkeurigheid, dient u er rekening mee te houden dat geautomatiseerde vertalingen fouten of onnauwkeurigheden kunnen bevatten. Het originele document in de oorspronkelijke taal moet worden beschouwd als de gezaghebbende bron. Voor kritieke informatie wordt professionele menselijke vertaling aanbevolen. Wij zijn niet aansprakelijk voor eventuele misverstanden of verkeerde interpretaties die voortvloeien uit het gebruik van deze vertaling.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->