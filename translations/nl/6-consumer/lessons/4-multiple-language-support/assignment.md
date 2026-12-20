# Een universele vertaler bouwen

## Instructies

Een universele vertaler is een apparaat dat tussen meerdere talen kan vertalen, zodat mensen die verschillende talen spreken met elkaar kunnen communiceren. Gebruik wat je de afgelopen lessen hebt geleerd om met 2 IoT-apparaten een universele vertaler te bouwen.

> Als je geen 2 apparaten hebt, volg dan de stappen uit de vorige lessen om een virtueel IoT-apparaat in te stellen als een van de IoT-apparaten.

Configureer het ene apparaat voor de ene taal en het andere voor een andere taal. Elk apparaat moet spraak kunnen ontvangen, deze omzetten in tekst en via IoT Hub en een Functions-app naar het andere apparaat sturen. Vervolgens moet de tekst worden vertaald en moet de vertaalde spraak worden afgespeeld.

> 💁 Tip: Stuur bij het verzenden van spraak van het ene apparaat naar het andere ook de taal waarin de spraak is, zodat vertalen eenvoudiger wordt. Je kunt zelfs elk apparaat eerst laten registreren via IoT Hub en een Functions-app, waarbij de ondersteunde taal wordt doorgegeven om die op te slaan in Azure Storage. Daarna kun je een Functions-app gebruiken om de vertalingen uit te voeren en de vertaalde tekst naar het IoT-apparaat te sturen.

## Beoordelingsrubriek

| Criteria | Uitstekend | Voldoende | Verbetering nodig |
| -------- | --------- | -------- | ----------------- |
| Een universele vertaler maken | Kon een universele vertaler bouwen die spraak die door het ene apparaat werd herkend, omzette in spraak die door een ander apparaat in een andere taal werd afgespeeld | Kreeg sommige onderdelen werkend, zoals spraak opnemen of vertalen, maar kon de volledige oplossing niet bouwen | Kon geen enkel onderdeel van een werkende universele vertaler bouwen |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dit document is vertaald met behulp van de AI vertaaldienst [Co-op Translator](https://github.com/Azure/co-op-translator). Hoewel we streven naar nauwkeurigheid, dient u er rekening mee te houden dat geautomatiseerde vertalingen fouten of onnauwkeurigheden kunnen bevatten. Het originele document in de oorspronkelijke taal moet worden beschouwd als de gezaghebbende bron. Voor kritieke informatie wordt professionele menselijke vertaling aanbevolen. Wij zijn niet aansprakelijk voor eventuele misverstanden of verkeerde interpretaties die voortvloeien uit het gebruik van deze vertaling.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->