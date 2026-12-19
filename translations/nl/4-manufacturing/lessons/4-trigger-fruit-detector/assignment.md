# Een detector voor fruitkwaliteit bouwen

## Instructies

Bouw de detector voor fruitkwaliteit!

Gebruik alles wat je tot nu toe hebt geleerd en bouw het prototype van de detector voor fruitkwaliteit. Start beeldclassificatie op basis van nabijheid met behulp van een AI-model dat op het edge-apparaat draait, sla de classificatieresultaten op en bedien een led op basis van de rijpheid van het fruit.

Je zou dit allemaal moeten kunnen samenvoegen met code die je in de eerdere lessen hebt geschreven.

## Beoordelingsrubriek

| Criteria | Uitstekend | Voldoende | Verbetering nodig |
| -------- | --------- | -------- | ----------------- |
| Alle services configureren | Kon een IoT Hub, een Azure Functions-app en Azure Storage instellen | Kon de IoT Hub instellen, maar niet de Azure Functions-app of Azure Storage | Kon geen enkele IoT-service instellen |
| De nabijheid controleren en de gegevens naar IoT Hub sturen als een object dichterbij is dan een vooraf ingestelde afstand, en de camera activeren via een opdracht | Kon de afstand meten en een bericht naar IoT Hub sturen wanneer een object dichtbij genoeg was, en een opdracht laten versturen om de camera te activeren | Kon de nabijheid meten en gegevens naar IoT Hub sturen, maar kreeg geen opdracht naar de camera verstuurd | Kon de afstand niet meten en geen bericht naar IoT Hub sturen, of geen opdracht activeren  |
| Een afbeelding vastleggen, classificeren en de resultaten naar IoT Hub sturen | Kon een afbeelding vastleggen, deze classificeren met een edge-apparaat en de resultaten naar IoT Hub sturen | Kon de afbeelding classificeren, maar niet met een edge-apparaat, of kon de resultaten niet naar IoT Hub sturen | Kon een afbeelding niet classificeren |
| De led in- of uitschakelen op basis van de classificatieresultaten, met behulp van een opdracht die naar een apparaat wordt gestuurd | Kon de led via een opdracht inschakelen als het fruit onrijp was | Kon de opdracht naar het apparaat sturen, maar de led niet bedienen | Kon geen opdracht sturen om de led te bedienen |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dit document is vertaald met behulp van de AI vertaaldienst [Co-op Translator](https://github.com/Azure/co-op-translator). Hoewel we streven naar nauwkeurigheid, dient u er rekening mee te houden dat geautomatiseerde vertalingen fouten of onnauwkeurigheden kunnen bevatten. Het originele document in de oorspronkelijke taal moet worden beschouwd als de gezaghebbende bron. Voor kritieke informatie wordt professionele menselijke vertaling aanbevolen. Wij zijn niet aansprakelijk voor eventuele misverstanden of verkeerde interpretaties die voortvloeien uit het gebruik van deze vertaling.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->