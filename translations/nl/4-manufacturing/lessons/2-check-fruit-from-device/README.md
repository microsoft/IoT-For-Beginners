# De kwaliteit van fruit controleren met een IoT-apparaat

![Een schetsnotitie-overzicht van deze les](../../../../../translated_images/nl/lesson-16.215daf18b00631fb.webp)

> Schetsnotitie door [Nitya Narasimhan](https://github.com/nitya). Klik op de afbeelding voor een grotere versie.

## Quiz voorafgaand aan de les

[Quiz voorafgaand aan de les](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/31)

## Inleiding

In de vorige les heb je geleerd over beeldclassificatoren en hoe je ze kunt trainen om goed en slecht fruit te herkennen. Om deze beeldclassificator in een IoT-toepassing te gebruiken, moet je een afbeelding kunnen vastleggen met een camera en deze afbeelding naar de cloud kunnen sturen om te laten classificeren.

In deze les leer je over camerasensoren en hoe je die met een IoT-apparaat gebruikt om een afbeelding vast te leggen. Je leert ook hoe je de beeldclassificator aanroept vanaf je IoT-apparaat.

In deze les behandelen we:

* [Camerasensoren](#camera-sensors)
* [Een afbeelding vastleggen met een IoT-apparaat](#capture-an-image-using-an-iot-device)
* [Je beeldclassificator publiceren](#publish-your-image-classifier)
* [Afbeeldingen classificeren vanaf je IoT-apparaat](#classify-images-from-your-iot-device)
* [Het model verbeteren](#Improve-the-model)

## Camerasensoren

Camerasensoren zijn, zoals de naam al doet vermoeden, camera's die je op je IoT-apparaat kunt aansluiten. Ze kunnen foto's maken of streamingvideo opnemen. Sommige leveren onbewerkte afbeeldingsgegevens, andere comprimeren de afbeeldingsgegevens tot een afbeeldingsbestand, zoals een JPEG- of PNG-bestand. Camera's die met IoT-apparaten werken, zijn meestal veel kleiner en hebben een lagere resolutie dan je misschien gewend bent, maar je kunt ook camera's met een hoge resolutie krijgen die kunnen wedijveren met de beste telefoons. Je kunt allerlei verwisselbare lenzen, opstellingen met meerdere camera's, infraroodthermische camera's en UV-camera's krijgen.

![Het licht van een scène valt door een lens en wordt scherpgesteld op een CMOS-sensor](../../../../../translated_images/nl/cmos-sensor.75f9cd74decb1371.webp)

De meeste camerasensoren gebruiken beeldsensoren waarbij elke pixel een fotodiode is. Een lens stelt het beeld scherp op de beeldsensor, waarna duizenden of miljoenen fotodiodes het licht detecteren dat erop valt en dit als pixelgegevens vastleggen.

> 💁 Lenzen keren beelden om; de camerasensor draait het beeld vervolgens weer terug. Dat gebeurt ook in je ogen: wat je ziet, wordt ondersteboven op de achterkant van je oog waargenomen en je hersenen corrigeren dit.

> 🎓 De beeldsensor staat bekend als een actieve-pixelsensor (APS), en het populairste type APS is een sensor met complementaire metaaloxidehalfgeleiders, oftewel CMOS. Misschien heb je de term CMOS-sensor wel eens horen gebruiken voor camerasensoren.

Camerasensoren zijn digitale sensoren die afbeeldingsgegevens als digitale gegevens versturen, meestal met behulp van een bibliotheek die de communicatie verzorgt. Camera's maken verbinding via protocollen zoals SPI, zodat ze grote hoeveelheden gegevens kunnen versturen - afbeeldingen zijn aanzienlijk groter dan afzonderlijke waarden van een sensor, zoals een temperatuursensor.

✅ Welke beperkingen gelden er voor de afbeeldingsgrootte bij IoT-apparaten? Denk vooral aan de beperkingen van microcontrollerhardware.

## Een afbeelding vastleggen met een IoT-apparaat

Je kunt je IoT-apparaat gebruiken om een afbeelding vast te leggen die geclassificeerd moet worden.

### Opdracht - een afbeelding vastleggen met een IoT-apparaat

Volg de relevante handleiding om een afbeelding vast te leggen met je IoT-apparaat:

* [Arduino - Wio Terminal](wio-terminal-camera.md)
* [Computer met één printplaat - Raspberry Pi](pi-camera.md)
* [Computer met één printplaat - virtueel apparaat](virtual-device-camera.md)

## Je beeldclassificator publiceren

In de vorige les heb je je beeldclassificator getraind. Voordat je deze vanaf je IoT-apparaat kunt gebruiken, moet je het model publiceren.

### Modeliteraties

Toen je in de vorige les je model aan het trainen was, is je misschien opgevallen dat het **Prestaties** tabblad iteraties aan de zijkant weergeeft. Toen je het model voor het eerst trainde, zag je *Iteratie 1* tijdens het trainen. Toen je het model verbeterde met behulp van de voorspellingsafbeeldingen, zag je *Iteratie 2* tijdens het trainen.

Elke keer dat je het model traint, krijg je een nieuwe iteratie. Zo kun je de verschillende versies van je model bijhouden die met verschillende gegevenssets zijn getraind. Wanneer je een **Snelle test**, uitvoert, kun je in een vervolgkeuzelijst de iteratie selecteren, zodat je de resultaten van meerdere iteraties kunt vergelijken.

Als je tevreden bent met een iteratie, kun je deze publiceren zodat externe toepassingen hem kunnen gebruiken. Zo kun je een gepubliceerde versie hebben die door je apparaten wordt gebruikt, terwijl je ondertussen aan een nieuwe versie werkt via meerdere iteraties. Die publiceer je vervolgens zodra je ermee tevreden bent.

### Opdracht - een iteratie publiceren

Iteraties worden gepubliceerd vanuit de Custom Vision-portal.

1. Open de Custom Vision-portal op [CustomVision.ai](https://customvision.ai) en meld je aan als je dat nog niet hebt gedaan. Open vervolgens je `fruit-quality-detector` project.

1. Selecteer het tabblad **Prestaties** in de opties bovenaan

1. Selecteer de nieuwste iteratie in de lijst *Iteraties* aan de zijkant

1. Selecteer de knop **Publiceren** voor de iteratie

    ![De knop Publiceren](../../../../../translated_images/nl/custom-vision-publish-button.b7174e1977b0c33b.webp)

1. Stel in het dialoogvenster *Model publiceren* de *Voorspellingsresource* in op de `fruit-quality-detector-prediction` resource die je in de vorige les hebt gemaakt. Laat de naam staan als `Iteration2`, en selecteer de knop **Publiceren** .

1. Selecteer na het publiceren de knop **Voorspellings-URL** . Hiermee worden de gegevens van de voorspellings-API weergegeven. Je hebt deze gegevens nodig om het model aan te roepen vanaf je IoT-apparaat. Het onderste gedeelte heeft het label *Als je een afbeeldingsbestand hebt*, en dit zijn de gegevens die je nodig hebt. Kopieer de weergegeven URL. Deze ziet er ongeveer zo uit:

    ```output
    https://<location>.api.cognitive.microsoft.com/customvision/v3.0/Prediction/<id>/classify/iterations/Iteration2/image
    ```

    Waarbij `<location>` de locatie is die je hebt gebruikt toen je je Custom Vision-resource maakte, en `<id>` een lange ID is die bestaat uit letters en cijfers.

    Also take a copy of the *Prediction-Key* value. This is a secure key that you have to pass when you call the model. Only applications that pass this key are allowed to use the model, any other applications are rejected.

    ![The prediction API dialog showing the URL and key](../../../../../translated_images/nl/custom-vision-prediction-key-endpoint.30c569ffd0338864.webp)

✅ Een nieuwe iteratie krijgt een andere naam wanneer deze wordt gepubliceerd. Hoe denk je dat je de iteratie wijzigt die een IoT-apparaat gebruikt?

## Afbeeldingen classificeren vanaf je IoT-apparaat

Je kunt deze verbindingsgegevens nu gebruiken om de beeldclassificator aan te roepen vanaf je IoT-apparaat.

### Opdracht - afbeeldingen classificeren vanaf je IoT-apparaat

Volg de relevante handleiding om afbeeldingen te classificeren met je IoT-apparaat:

* [Arduino - Wio Terminal](wio-terminal-classify-image.md)
* [Computer met één printplaat - Raspberry Pi/Virtueel IoT-apparaat](single-board-computer-classify-image.md)

## Het model verbeteren

Het kan zijn dat de resultaten van de camera die op je IoT-apparaat is aangesloten niet overeenkomen met wat je verwacht. Voorspellingen zijn niet altijd zo nauwkeurig als bij afbeeldingen die vanaf je computer zijn geüpload. Dat komt doordat het model is getraind met andere gegevens dan de gegevens die voor de voorspellingen worden gebruikt.

Voor de beste resultaten met een beeldclassificator train je het model met afbeeldingen die zo veel mogelijk lijken op de afbeeldingen die voor voorspellingen worden gebruikt. Als je bijvoorbeeld de camera van je telefoon hebt gebruikt om trainingsafbeeldingen vast te leggen, zullen de beeldkwaliteit, scherpte en kleuren verschillen van die van een camera die op een IoT-apparaat is aangesloten.

![Twee afbeeldingen van bananen: een afbeelding met lage resolutie en weinig licht, gemaakt met een IoT-apparaat, en een afbeelding met hoge resolutie en goed licht, gemaakt met een telefoon](../../../../../translated_images/nl/banana-picture-compare.174df164dc326a42.webp)

Op de afbeelding hierboven is de banaan links gefotografeerd met een Raspberry Pi Camera en de banaan rechts met een iPhone, op dezelfde locatie. Er is een duidelijk kwaliteitsverschil: de foto van de iPhone is scherper, met helderdere kleuren en meer contrast.

✅ Waardoor kunnen de afbeeldingen die je IoT-apparaat vastlegt nog meer tot onjuiste voorspellingen leiden? Denk na over de omgeving waarin een IoT-apparaat kan worden gebruikt en welke factoren van invloed kunnen zijn op de vastgelegde afbeelding.

Om het model te verbeteren, kun je het opnieuw trainen met de afbeeldingen die met het IoT-apparaat zijn vastgelegd.

### Opdracht - het model verbeteren

1. Classificeer met je IoT-apparaat meerdere afbeeldingen van zowel rijp als onrijp fruit.

1. Train het model in de Custom Vision-portal opnieuw met de afbeeldingen op het tabblad *Voorspellingen* .

    > ⚠️ Je kunt indien nodig verwijzen naar [de instructies voor het opnieuw trainen van je classificator in les 1](../1-train-fruit-detector/README.md#retrain-your-image-classifier).

1. Als je afbeeldingen erg verschillen van de oorspronkelijke trainingsafbeeldingen, kun je alle oorspronkelijke afbeeldingen verwijderen door ze te selecteren op het tabblad *Trainingsafbeeldingen* en op de knop **Verwijderen** te klikken. Beweeg de cursor over een afbeelding om deze te selecteren; er verschijnt dan een vinkje. Klik op dat vinkje om de afbeelding te selecteren of de selectie ervan op te heffen.

1. Train een nieuwe modeliteratie en publiceer deze met de bovenstaande stappen.

1. Werk de eindpunt-URL in je code bij en voer de app opnieuw uit.

1. Herhaal deze stappen totdat je tevreden bent met de voorspellingsresultaten.

---

## 🚀 Uitdaging

In hoeverre beïnvloeden de afbeeldingsresolutie en de belichting de voorspelling?

Probeer de resolutie van de afbeeldingen in de code van je apparaat te wijzigen en kijk of dit de kwaliteit van de afbeeldingen beïnvloedt. Probeer ook de belichting te veranderen.

Als je een productieapparaat zou maken om aan boerderijen of fabrieken te verkopen, hoe zou je er dan voor zorgen dat het altijd consistente resultaten oplevert?

## Quiz na afloop van de les

[Quiz na afloop van de les](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/32)

## Herhalen en zelfstudie

Je hebt je aangepaste vision-model getraind met behulp van de portal. Hiervoor moeten afbeeldingen beschikbaar zijn - en in de praktijk heb je misschien geen trainingsgegevens die overeenkomen met wat de camera van je apparaat vastlegt. Je kunt dit oplossen door rechtstreeks vanaf je apparaat te trainen met behulp van de trainings-API, zodat je een model traint met afbeeldingen die met je IoT-apparaat zijn vastgelegd.

* Lees meer over de trainings-API in de [snelstartgids voor het gebruik van de Custom Vision SDK](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/quickstarts/image-classification?WT.mc_id=academic-17441-jabenn&tabs=visual-studio&pivots=programming-language-python)

## Opdracht

[Reageren op classificatieresultaten](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dit document is vertaald met behulp van de AI vertaaldienst [Co-op Translator](https://github.com/Azure/co-op-translator). Hoewel we streven naar nauwkeurigheid, dient u er rekening mee te houden dat geautomatiseerde vertalingen fouten of onnauwkeurigheden kunnen bevatten. Het originele document in de oorspronkelijke taal moet worden beschouwd als de gezaghebbende bron. Voor kritieke informatie wordt professionele menselijke vertaling aanbevolen. Wij zijn niet aansprakelijk voor eventuele misverstanden of verkeerde interpretaties die voortvloeien uit het gebruik van deze vertaling.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->