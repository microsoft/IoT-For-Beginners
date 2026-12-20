# Undersök andra GPS-data

## Instruktioner

NMEA-meningarna från din GPS-sensor innehåller annan information utöver platsdata. Undersök den ytterligare informationen och använd den i din IoT-enhet.

Till exempel – kan du hämta aktuellt datum och klockslag? Om du använder en mikrokontroller, kan du ställa klockan med GPS-data på samma sätt som du gjorde med NTP-signaler i det föregående projektet? Kan du hämta höjd (din höjd över havet), eller din aktuella hastighet?

Om du använder en virtuell IoT-enhet kan du hämta en del av den här informationen genom att skicka NMEA-meningar som genererats med verktyg [nmeagen.org](https://www.nmeagen.org).

## Bedömningsmatris

| Kriterier | Utmärkt | Godtagbar | Behöver förbättras |
| -------- | --------- | -------- | ----------------- |
| Hämta mer GPS-data | Kan hämta och använda mer GPS-data, antingen som telemetri eller för att konfigurera IoT-enheten | Kan hämta mer GPS-data, men kan inte använda den | Kan inte hämta mer GPS-data |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfriskrivning**:
Detta dokument har översatts med hjälp av AI-översättningstjänsten [Co-op Translator](https://github.com/Azure/co-op-translator). Även om vi strävar efter noggrannhet, var vänlig notera att automatiska översättningar kan innehålla fel eller brister. Det ursprungliga dokumentet på dess modersmål bör betraktas som den auktoritativa källan. För kritisk information rekommenderas professionell mänsklig översättning. Vi ansvarar inte för några missförstånd eller feltolkningar som uppstår till följd av användningen av denna översättning.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->