# Bygg en universell översättare

## Instruktioner

En universell översättare är en enhet som kan översätta mellan flera språk och gör det möjligt för personer som talar olika språk att kommunicera. Använd det du har lärt dig under de senaste lektionerna för att bygga en universell översättare med två IoT-enheter.

> Om du inte har två enheter följer du stegen i de föregående lektionerna för att konfigurera en virtuell IoT-enhet som en av IoT-enheterna.

Du bör konfigurera den ena enheten för ett språk och den andra för ett annat. Varje enhet ska kunna ta emot tal, omvandla det till text, skicka det till den andra enheten via IoT Hub och en Functions-app, sedan översätta det och spela upp det översatta talet.

> 💁 Tips: När du skickar tal från en enhet till en annan bör du även skicka med vilket språk det är på, så blir det enklare att översätta. Du kan till och med låta varje enhet registrera sig först med IoT Hub och en Functions-app och skicka med språket den stöder, så att det lagras i Azure Storage. Därefter kan du använda en Functions-app för att utföra översättningarna och skicka den översatta texten till IoT-enheten.

## Bedömningsmatris

| Kriterier | Utmärkt | Tillräckligt | Behöver förbättras |
| -------- | --------- | -------- | ----------------- |
| Skapa en universell översättare | Kunde bygga en universell översättare som omvandlar tal som registrerats av en enhet till tal på ett annat språk som spelas upp av en annan enhet | Kunde få vissa delar att fungera, till exempel att spela in tal eller översätta, men kunde inte bygga en komplett lösning från början till slut | Kunde inte bygga någon del av en fungerande universell översättare |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfriskrivning**:
Detta dokument har översatts med hjälp av AI-översättningstjänsten [Co-op Translator](https://github.com/Azure/co-op-translator). Även om vi strävar efter noggrannhet, var vänlig notera att automatiska översättningar kan innehålla fel eller brister. Det ursprungliga dokumentet på dess modersmål bör betraktas som den auktoritativa källan. För kritisk information rekommenderas professionell mänsklig översättning. Vi ansvarar inte för några missförstånd eller feltolkningar som uppstår till följd av användningen av denna översättning.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->