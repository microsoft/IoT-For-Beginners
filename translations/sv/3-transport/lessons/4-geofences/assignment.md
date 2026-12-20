# Skicka aviseringar med Twilio

## Instruktioner

Hittills har du bara loggat avståndet till det geografiska stängslet i koden. I den här uppgiften ska du lägga till en avisering, antingen ett textmeddelande eller ett e-postmeddelande, när GPS-koordinaterna befinner sig innanför det geografiska stängslet.

Azure Functions har många alternativ för bindningar, bland annat till tredjepartstjänster som Twilio, en kommunikationsplattform.

* Skapa ett kostnadsfritt konto på [Twilio.com](https://www.twilio.com)
* Läs dokumentationen om hur du binder Azure Functions till Twilio SMS på [Microsofts dokumentationssida om Twilio-bindningar för Azure Functions](https://docs.microsoft.com/azure/azure-functions/functions-bindings-twilio?WT.mc_id=academic-17441-jabenn&tabs=python).
* Läs dokumentationen om hur du binder Azure Functions till Twilio SendGrid för att skicka e-post på [Microsofts dokumentationssida om SendGrid-bindningar för Azure Functions](https://docs.microsoft.com/azure/azure-functions/functions-bindings-sendgrid?WT.mc_id=academic-17441-jabenn&tabs=python).
* Lägg till bindningen i Functions-appen så att du får en avisering när GPS-koordinaterna befinner sig antingen innanför eller utanför det geografiska stängslet – inte båda.

## Bedömningsmatris

| Kriterier | Utmärkt | Godtagbar | Behöver förbättras |
| -------- | --------- | -------- | ----------------- |
| Konfigurera funktionsbindningarna och ta emot ett e-postmeddelande eller SMS | Kunde konfigurera funktionsbindningarna och ta emot ett e-postmeddelande eller SMS när koordinaterna befann sig innanför eller utanför det geografiska stängslet, men inte både och | Kunde konfigurera bindningarna men kunde inte skicka e-postmeddelandet eller SMS:et, eller kunde bara skicka när koordinaterna befann sig både innanför och utanför | Kunde inte konfigurera bindningarna och skicka ett e-postmeddelande eller SMS |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfriskrivning**:
Detta dokument har översatts med hjälp av AI-översättningstjänsten [Co-op Translator](https://github.com/Azure/co-op-translator). Även om vi strävar efter noggrannhet, var vänlig notera att automatiska översättningar kan innehålla fel eller brister. Det ursprungliga dokumentet på dess modersmål bör betraktas som den auktoritativa källan. För kritisk information rekommenderas professionell mänsklig översättning. Vi ansvarar inte för några missförstånd eller feltolkningar som uppstår till följd av användningen av denna översättning.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->