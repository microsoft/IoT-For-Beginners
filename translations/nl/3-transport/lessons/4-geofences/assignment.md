# Meldingen verzenden met Twilio

## Instructies

In je code tot nu toe heb je alleen de afstand tot de geofence vastgelegd. In deze opdracht moet je een melding toevoegen, als sms-bericht of e-mail, wanneer de GPS-coördinaten zich binnen de geofence bevinden.

Azure Functions biedt veel opties voor bindings, waaronder bindings met services van derden zoals Twilio, een communicatieplatform.

* Meld je aan voor een gratis account op [Twilio.com](https://www.twilio.com)
* Lees de documentatie over het koppelen van Azure Functions aan Twilio SMS op de [Microsoft-documentatiepagina over Twilio-bindingen voor Azure Functions](https://docs.microsoft.com/azure/azure-functions/functions-bindings-twilio?WT.mc_id=academic-17441-jabenn&tabs=python).
* Lees de documentatie over het koppelen van Azure Functions aan Twilio SendGrid voor het verzenden van e-mails op de [Microsoft-documentatiepagina over Azure Functions SendGrid-bindingen](https://docs.microsoft.com/azure/azure-functions/functions-bindings-sendgrid?WT.mc_id=academic-17441-jabenn&tabs=python).
* Voeg de binding toe aan je Functions-app om een melding te ontvangen wanneer de GPS-coördinaten zich binnen of buiten de geofence bevinden, maar niet allebei.

## Beoordelingscriteria

| Criteria | Uitstekend | Voldoende | Heeft verbetering nodig |
| -------- | --------- | -------- | ----------------- |
| De Functions-bindingen configureren en een e-mail of sms ontvangen | Kon de Functions-bindingen configureren en een e-mail of sms ontvangen wanneer de coördinaten zich binnen of buiten de geofence bevonden, maar niet allebei | Kon de bindingen configureren, maar kon de e-mail of sms niet verzenden, of kon deze alleen verzenden wanneer de coördinaten zich zowel binnen als buiten de geofence bevonden | Kon de bindingen niet configureren en geen e-mail of sms verzenden |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dit document is vertaald met behulp van de AI vertaaldienst [Co-op Translator](https://github.com/Azure/co-op-translator). Hoewel we streven naar nauwkeurigheid, dient u er rekening mee te houden dat geautomatiseerde vertalingen fouten of onnauwkeurigheden kunnen bevatten. Het originele document in de oorspronkelijke taal moet worden beschouwd als de gezaghebbende bron. Voor kritieke informatie wordt professionele menselijke vertaling aanbevolen. Wij zijn niet aansprakelijk voor eventuele misverstanden of verkeerde interpretaties die voortvloeien uit het gebruik van deze vertaling.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->