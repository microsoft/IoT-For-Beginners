# Send notifikationer med Twilio

## Instruktioner

Indtil videre har du kun logget afstanden til geofence-området i din kode. I denne opgave skal du tilføje en notifikation, enten en sms eller en e-mail, når GPS-koordinaterne er inden for geofence-området.

Azure Functions har mange muligheder for bindinger, herunder til tredjepartstjenester som Twilio, en kommunikationsplatform.

* Opret en gratis konto på [Twilio.com](https://www.twilio.com)
* Læs dokumentationen om binding af Azure Functions til Twilio SMS på [Microsoft Docs-siden om Twilio-binding til Azure Functions](https://docs.microsoft.com/azure/azure-functions/functions-bindings-twilio?WT.mc_id=academic-17441-jabenn&tabs=python).
* Læs dokumentationen om binding af Azure Functions til Twilio SendGrid for at sende e-mails på [Microsoft Docs-siden om SendGrid-bindinger til Azure Functions](https://docs.microsoft.com/azure/azure-functions/functions-bindings-sendgrid?WT.mc_id=academic-17441-jabenn&tabs=python).
* Tilføj bindingen til din Functions-app, så du får besked, når GPS-koordinaterne enten er inden for eller uden for geofence-området – ikke begge dele.

## Bedømmelseskriterier

| Kriterier | Fremragende | Tilstrækkeligt | Kræver forbedring |
| -------- | --------- | -------- | ----------------- |
| Konfigurer funktionsbindingerne, og modtag en e-mail eller sms | Kunne konfigurere funktionsbindingerne og modtage en e-mail eller sms, når koordinaterne var inden for eller uden for geofence-området, men ikke begge dele | Kunne konfigurere bindingerne, men kunne ikke sende e-mailen eller sms'en, eller kunne kun sende, når koordinaterne var både inden for og uden for geofence-området | Kunne ikke konfigurere bindingerne og sende en e-mail eller sms |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokument er blevet oversat ved hjælp af AI-oversættelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selvom vi bestræber os på nøjagtighed, skal du være opmærksom på, at automatiserede oversættelser kan indeholde fejl eller unøjagtigheder. Det originale dokument på dets oprindelige sprog bør betragtes som den autoritative kilde. For kritisk information anbefales professionel menneskelig oversættelse. Vi påtager os intet ansvar for misforståelser eller fejltolkninger, der opstår som følge af brugen af denne oversættelse.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->