# Voorraad controleren vanaf een IoT-apparaat

![Een schetsnotitie-overzicht van deze les](../../../../../translated_images/nl/lesson-20.0211df9551a8abb3.webp)

> Schetsnotitie van [Nitya Narasimhan](https://github.com/nitya). Klik op de afbeelding voor een grotere versie.

## Quiz voorafgaand aan de les

[Quiz voorafgaand aan de les](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/39)

## Inleiding

In de vorige les heb je geleerd over de verschillende toepassingen van objectdetectie in de detailhandel. Je hebt ook geleerd hoe je een objectdetector traint om voorraad te herkennen. In deze les leer je hoe je je objectdetector vanaf je IoT-apparaat gebruikt om de voorraad te tellen.

In deze les behandelen we:

* [Voorraad tellen](#stock-counting)
* [Je objectdetector aanroepen vanaf je IoT-apparaat](#call-your-object-detector-from-your-iot-device)
* [Begrenzingskaders](#bounding-boxes)
* [Het model opnieuw trainen](#retrain-the-model)
* [Voorraad tellen](#count-stock)

> 🗑 Dit is de laatste les in dit project. Vergeet dus niet om na het afronden van deze les en de opdracht je cloudservices op te schonen. Je hebt de services nodig om de opdracht te voltooien, dus zorg dat je dat eerst doet.
>
> Raadpleeg [de handleiding voor het opschonen van je project](../../../clean-up.md) voor instructies over hoe je dit indien nodig doet.

## Voorraad tellen

Objectdetectoren kunnen worden gebruikt om de voorraad te controleren, door artikelen te tellen of na te gaan of de voorraad op de juiste plek ligt. IoT-apparaten met camera's kunnen overal in de winkel worden geplaatst om de voorraad te bewaken. Begin bijvoorbeeld op belangrijke plekken waar het belangrijk is dat artikelen worden aangevuld, zoals locaties waar kleine aantallen dure artikelen liggen.

Als een camera bijvoorbeeld is gericht op een set schappen waarop 8 blikken tomatenpuree passen en een objectdetector slechts 7 blikken detecteert, ontbreekt er dus één blik en moet de voorraad worden aangevuld.

![7 blikken tomatenpuree op een schap, 4 op de bovenste rij en 3 eronder](../../../../../translated_images/nl/stock-7-cans-tomato-paste.f86059cc573d7bec.webp)

In de bovenstaande afbeelding heeft een objectdetector 7 blikken tomatenpuree gedetecteerd op een schap waarop 8 blikken passen. Het IoT-apparaat kan niet alleen een melding sturen dat de voorraad moet worden aangevuld, maar ook aangeven waar het ontbrekende artikel zich bevindt. Dat is belangrijke informatie als je robots gebruikt om schappen aan te vullen.

> 💁 Afhankelijk van de winkel en de populariteit van het artikel wordt de voorraad waarschijnlijk niet aangevuld als er maar 1 blik ontbreekt. Je moet een algoritme bouwen dat bepaalt wanneer de voorraad moet worden aangevuld op basis van je producten, klanten en andere criteria.

✅ In welke andere scenario's zou je objectdetectie en robots kunnen combineren?

Soms liggen er verkeerde artikelen in de schappen. Dit kan gebeuren door een menselijke fout bij het aanvullen van de voorraad, of doordat klanten zich bedenken en een artikel op de eerste beschikbare plek terugzetten. Bij een niet-bederfelijk artikel, zoals ingeblikte producten, is dit vervelend. Bij een bederfelijk artikel, zoals diepvries- of gekoelde producten, kan dit betekenen dat het product niet meer verkocht kan worden, omdat je misschien niet kunt achterhalen hoelang het artikel buiten de vriezer is geweest.

Objectdetectie kan worden gebruikt om onverwachte artikelen te herkennen en een mens of robot te waarschuwen, zodat het artikel wordt teruggelegd zodra het wordt gedetecteerd.

![Een verdwaald blikje babymaïs op het schap met tomatenpuree](../../../../../translated_images/nl/stock-rogue-corn.be1f3ada8c457854.webp)

In de bovenstaande afbeelding is een blikje babymaïs op het schap naast de tomatenpuree gezet. De objectdetector heeft dit gedetecteerd, zodat het IoT-apparaat een mens of robot kan laten weten dat het blikje naar de juiste plek moet worden teruggebracht.

## Je objectdetector aanroepen vanaf je IoT-apparaat

Je kunt de objectdetector die je in de vorige les hebt getraind, aanroepen vanaf je IoT-apparaat.

### Taak - een iteratie van je objectdetector publiceren

Iteraties worden gepubliceerd vanuit de Custom Vision-portal.

1. Open de Custom Vision-portal op [CustomVision.ai](https://customvision.ai) en meld je aan als de portal nog niet geopend is. Open vervolgens je `stock-detector` project.

1. Selecteer het tabblad **Prestaties** uit de opties bovenaan

1. Selecteer de nieuwste iteratie in de lijst *Iteraties* aan de zijkant

1. Selecteer de knop **Publiceren** voor de iteratie

    ![De knop Publiceren](../../../../../translated_images/nl/custom-vision-object-detector-publish-button.34ee379fc650ccb9.webp)

1. Stel in het dialoogvenster *Model publiceren* de *Voorspellingsresource* in op de `stock-detector-prediction` resource die je in de vorige les hebt gemaakt. Laat de naam ongewijzigd `Iteration2`, en selecteer de knop **Publiceren** .

1. Selecteer na het publiceren de knop **Voorspellings-URL** . Hiermee worden de gegevens van de voorspellings-API weergegeven. Je hebt deze nodig om het model vanaf je IoT-apparaat aan te roepen. Het onderste gedeelte heet *Als je een afbeeldingsbestand hebt*, en dit zijn de gegevens die je nodig hebt. Kopieer de weergegeven URL. Deze ziet er ongeveer als volgt uit:

    ```output
    https://<location>.api.cognitive.microsoft.com/customvision/v3.0/Prediction/<id>/detect/iterations/Iteration2/image
    ```

    Waarbij `<location>` de locatie is die je hebt gebruikt bij het maken van je Custom Vision-resource, en `<id>` een lange ID is die bestaat uit letters en cijfers.

    Also take a copy of the *Prediction-Key* value. This is a secure key that you have to pass when you call the model. Only applications that pass this key are allowed to use the model, any other applications are rejected.

    ![The prediction API dialog showing the URL and key](../../../../../translated_images/nl/custom-vision-prediction-key-endpoint.30c569ffd0338864.webp)

✅ Wanneer een nieuwe iteratie wordt gepubliceerd, krijgt deze een andere naam. Hoe denk je dat je de iteratie kunt wijzigen die een IoT-apparaat gebruikt?

### Taak - je objectdetector aanroepen vanaf je IoT-apparaat

Volg de toepasselijke handleiding hieronder om de objectdetector vanaf je IoT-apparaat te gebruiken:

* [Arduino - Wio Terminal](wio-terminal-object-detector.md)
* [Computer met één bord - Raspberry Pi/Virtueel apparaat](single-board-computer-object-detector.md)

## Begrenzingskaders

Wanneer je de objectdetector gebruikt, krijg je niet alleen de gedetecteerde objecten met hun tags en waarschijnlijkheden terug, maar ook de begrenzingskaders van de objecten. Deze geven aan waar de objectdetector het object met de opgegeven waarschijnlijkheid heeft gedetecteerd.

> 💁 Een begrenzingskader is een kader dat het gebied aangeeft waarin het gedetecteerde object zich bevindt; het markeert de grenzen van het object.

Bij de voorspellingsresultaten op het tabblad **Voorspellingen** in Custom Vision worden de begrenzingskaders getekend op de afbeelding die voor de voorspelling is verzonden.

![4 blikken tomatenpuree op een schap, met voorspellingen voor de 4 detecties van 35,8%, 33,5%, 25,7% en 16,6%](../../../../../translated_images/nl/custom-vision-stock-prediction.942266ab1bcca341.webp)

In de bovenstaande afbeelding zijn 4 blikken tomatenpuree gedetecteerd. In de resultaten is voor elk gedetecteerd object een rood vierkant over de afbeelding geplaatst. Dit geeft het begrenzingskader van het object aan.

✅ Open de voorspellingen in Custom Vision en bekijk de begrenzingskaders.

Begrenzingskaders worden gedefinieerd met 4 waarden: boven, links, hoogte en breedte. Deze waarden lopen van 0 tot 1 en geven de posities weer als percentage van de afbeeldingsgrootte. De oorsprong (de positie 0,0) bevindt zich linksboven in de afbeelding. De waarde voor boven is dus de afstand vanaf de bovenkant, en de onderkant van het begrenzingskader is de waarde voor boven plus de hoogte.

![Een begrenzingskader rond een blik tomatenpuree](../../../../../translated_images/nl/bounding-box.1420a7ea0d3d15f7.webp)

De bovenstaande afbeelding is 600 pixels breed en 800 pixels hoog. Het begrenzingskader begint 320 pixels vanaf de bovenkant, wat een bovenwaarde van 0.4 oplevert (800 x 0.4 = 320). Vanaf de linkerkant begint het begrenzingskader op 240 pixels, wat een linkerwaarde van 0.4 oplevert (600 x 0.4 = 240). Het begrenzingskader is 240 pixels hoog, wat een hoogtewaarde van 0.3 oplevert (800 x 0.3 = 240). Het begrenzingskader is 120 pixels breed, wat een breedtewaarde van 0.2 oplevert (600 x 0.2 = 120).

| Coördinaat | Waarde |
| ---------- | ----: |
| Boven        | 0.4   |
| Links       | 0.4   |
| Hoogte     | 0.3   |
| Breedte      | 0.2   |

Doordat je percentages van 0 tot 1 gebruikt, begint het begrenzingskader altijd op 0.4 van de afstand vanaf de boven- en linkerkant, ongeacht de grootte waarnaar de afbeelding wordt geschaald. Het kader is 0.3 van de hoogte en 0.2 van de breedte groot.

Je kunt begrenzingskaders combineren met waarschijnlijkheden om te beoordelen hoe nauwkeurig een detectie is. Een objectdetector kan bijvoorbeeld meerdere overlappende objecten detecteren, zoals één blik binnen in een ander blik. Je code kan de begrenzingskaders bekijken, vaststellen dat dit onmogelijk is en objecten negeren die sterk overlappen met andere objecten.

![Twee overlappende begrenzingskaders rond een blik tomatenpuree](../../../../../translated_images/nl/overlap-object-detection.d431e03cae75072a.webp)

In het bovenstaande voorbeeld duidde één begrenzingskader op een voorspeld blik tomatenpuree met een waarschijnlijkheid van 78,3%. Een tweede begrenzingskader is iets kleiner en ligt binnen het eerste kader, met een waarschijnlijkheid van 64,3%. Je code kan de begrenzingskaders controleren, zien dat ze volledig overlappen en de lagere waarschijnlijkheid negeren, omdat het onmogelijk is dat het ene blik in het andere zit.

✅ Kun je een situatie bedenken waarin het wel klopt dat één object zich in een ander object bevindt?

## Het model opnieuw trainen

Net als bij de afbeeldingsclassificator kun je je model opnieuw trainen met gegevens die door je IoT-apparaat zijn vastgelegd. Met deze gegevens uit de praktijk zorg je ervoor dat je model goed werkt wanneer je het vanaf je IoT-apparaat gebruikt.

In tegenstelling tot bij de afbeeldingsclassificator kun je niet zomaar een tag aan een afbeelding toewijzen. In plaats daarvan moet je elk begrenzingskader controleren dat door het model is gedetecteerd. Als het kader om het verkeerde object staat, moet het worden verwijderd. Staat het op de verkeerde plek, dan moet het worden aangepast.

### Taak - het model opnieuw trainen

1. Zorg ervoor dat je met je IoT-apparaat verschillende afbeeldingen hebt vastgelegd.

1. Selecteer op het tabblad **Voorspellingen** een afbeelding. Je ziet rode kaders die de begrenzingskaders van de gedetecteerde objecten aangeven.

1. Controleer elk begrenzingskader. Selecteer het eerst; er verschijnt dan een pop-up met de tag. Gebruik zo nodig de handgrepen op de hoeken van het begrenzingskader om de grootte aan te passen. Als de tag niet klopt, verwijder je deze met de knop **X** en voeg je de juiste tag toe. Als het begrenzingskader geen object bevat, verwijder je het met de prullenbakknop.

1. Sluit de editor wanneer je klaar bent. De afbeelding wordt dan verplaatst van het tabblad **Voorspellingen** naar het tabblad **Trainingsafbeeldingen** . Herhaal dit proces voor alle voorspellingen.

1. Gebruik de knop **Train** om je model opnieuw te trainen. Publiceer de iteratie zodra de training is voltooid en werk je IoT-apparaat bij zodat het de URL van de nieuwe iteratie gebruikt.

1. Implementeer je code opnieuw en test je IoT-apparaat.

## Voorraad tellen

Met een combinatie van het aantal gedetecteerde objecten en de begrenzingskaders kun je de voorraad op een schap tellen.

### Taak - voorraad tellen

Volg de toepasselijke handleiding hieronder om de voorraad te tellen met de resultaten van de objectdetector op je IoT-apparaat:

* [Arduino - Wio Terminal](wio-terminal-count-stock.md)
* [Computer met één bord - Raspberry Pi/Virtueel apparaat](single-board-computer-count-stock.md)

---

## 🚀 Uitdaging

Kun je verkeerde voorraad detecteren? Train je model met meerdere objecten en pas vervolgens je app aan zodat deze je waarschuwt als er verkeerde voorraad wordt gedetecteerd.

Je kunt dit misschien nog verder uitbreiden door artikelen naast elkaar op hetzelfde schap te detecteren en met grenzen voor de begrenzingskaders te bepalen of iets op de verkeerde plek is gezet.

## Quiz na de les

[Quiz na de les](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/40)

## Terugblik en zelfstudie

* Lees meer over het ontwerpen van een end-to-end-systeem voor voorraaddetectie in de handleiding [Patroon voor detectie van artikelen die niet op voorraad zijn aan de rand, in Microsoft Docs](https://docs.microsoft.com/hybrid/app-solutions/pattern-out-of-stock-at-edge?WT.mc_id=academic-17441-jabenn)
* Ontdek andere manieren om end-to-end-oplossingen voor de detailhandel te bouwen met verschillende IoT- en cloudservices door deze video te bekijken: [Achter de schermen van een retailoplossing - Hands On! op YouTube](https://www.youtube.com/watch?v=m3Pc300x2Mw).

## Opdracht

[Gebruik je objectdetector op het edge-apparaat](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dit document is vertaald met behulp van de AI vertaaldienst [Co-op Translator](https://github.com/Azure/co-op-translator). Hoewel we streven naar nauwkeurigheid, dient u er rekening mee te houden dat geautomatiseerde vertalingen fouten of onnauwkeurigheden kunnen bevatten. Het originele document in de oorspronkelijke taal moet worden beschouwd als de gezaghebbende bron. Voor kritieke informatie wordt professionele menselijke vertaling aanbevolen. Wij zijn niet aansprakelijk voor eventuele misverstanden of verkeerde interpretaties die voortvloeien uit het gebruik van deze vertaling.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->