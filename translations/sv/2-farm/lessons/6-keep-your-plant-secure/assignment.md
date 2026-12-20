# Bygg en ny IoT-enhet

## Instruktioner

Under de senaste 6 lektionerna har du lärt dig om digitalt jordbruk och hur du använder IoT-enheter för att samla in data för att förutsäga växters tillväxt och automatisera bevattning baserat på mätningar av markfuktighet.

Använd det du har lärt dig för att bygga en ny IoT-enhet med en valfri sensor och aktuator. Skicka telemetri till en IoT Hub och använd den för att styra en aktuator med serverlös kod. Du kan använda en sensor och en aktuator som du redan har använt i det här eller föregående projekt, eller prova något nytt om du har annan hårdvara.

## Bedömningsmatris

| Kriterier | Utmärkt | Tillräckligt | Behöver förbättras |
| -------- | --------- | -------- | ----------------- |
| Programmera en IoT-enhet så att den använder en sensor och en aktuator | Programmerade en IoT-enhet som fungerar med en sensor och en aktuator | Programmerade en IoT-enhet som fungerar med en sensor eller en aktuator | Kunde inte programmera en IoT-enhet så att den använder en sensor eller en aktuator |
| Anslut IoT-enheten till IoT Hub | Kunde distribuera en IoT Hub, skicka telemetri till den och ta emot kommandon från den | Kunde distribuera en IoT Hub och antingen skicka telemetri eller ta emot kommandon | Kunde inte distribuera en IoT Hub och kommunicera med den från en IoT-enhet |
| Styr aktuatorn med serverlös kod | Kunde distribuera en Azure Function för att styra enheten, utlösta av telemetrihändelser | Kunde distribuera en Azure Function som utlöstes av telemetrihändelser, men kunde inte styra aktuatorn | Kunde inte distribuera en Azure Function |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfriskrivning**:
Detta dokument har översatts med hjälp av AI-översättningstjänsten [Co-op Translator](https://github.com/Azure/co-op-translator). Även om vi strävar efter noggrannhet, var vänlig notera att automatiska översättningar kan innehålla fel eller brister. Det ursprungliga dokumentet på dess modersmål bör betraktas som den auktoritativa källan. För kritisk information rekommenderas professionell mänsklig översättning. Vi ansvarar inte för några missförstånd eller feltolkningar som uppstår till följd av användningen av denna översättning.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->