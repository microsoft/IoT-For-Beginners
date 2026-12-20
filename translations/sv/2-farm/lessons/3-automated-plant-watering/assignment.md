# Skapa en effektivare bevattningscykel

## Instruktioner

I den här lektionen gick vi igenom hur man styr ett relä med hjälp av sensordata. Reläet kan i sin tur styra en pump i ett bevattningssystem. För en viss mängd jord bör en pump som körs under en bestämd tid alltid påverka jordfuktigheten på samma sätt. Det innebär att du kan uppskatta hur många sekunders bevattning som motsvarar en viss minskning av jordfuktighetsvärdet. Med hjälp av dessa data kan du skapa ett mer kontrollerat bevattningssystem.

I den här uppgiften ska du beräkna hur länge pumpen bör köras för att jordfuktigheten ska öka med en viss mängd.

> ⚠️ Om du använder virtuell IoT-maskinvara kan du gå igenom processen, men simulera resultaten genom att manuellt öka jordfuktighetsvärdet med en fast mängd för varje sekund som reläet är på.

1. Börja med torr jord. Mät jordfuktigheten.

1. Tillsätt en bestämd mängd vatten, antingen genom att köra pumpen i 1 sekund eller genom att hälla i en bestämd mängd.

    > Pumpen bör alltid köras med konstant flöde, så varje sekund som pumpen körs ska den tillföra samma mängd vatten.

1. Vänta tills jordfuktigheten stabiliseras och gör en avläsning.

1. Upprepa detta flera gånger och skapa en tabell över resultaten. Nedan visas ett exempel på en sådan tabell.

    | Total pumptid | Jordfuktighet | Minskning |
    | --- | --: | -: |
    | Torr | 643 |  0 |
    | 1 s  | 621 | 22 |
    | 2 s  | 601 | 20 |
    | 3 s  | 579 | 22 |
    | 4 s  | 560 | 19 |
    | 5 s  | 539 | 21 |
    | 6 s  | 521 | 18 |

1. Räkna ut den genomsnittliga ökningen av jordfuktigheten per sekunds bevattning. I exemplet ovan minskar avläsningen i genomsnitt med 20,3 för varje sekunds bevattning.

1. Använd dessa data för att förbättra effektiviteten i serverkoden genom att köra pumpen så länge som behövs för att få jordfuktigheten till önskad nivå.

## Bedömningsmatris

| Kriterier | Utmärkt | Godtagbart | Behöver förbättras |
| -------- | --------- | -------- | ----------------- |
| Samla in jordfuktighetsdata | Kan göra flera avläsningar efter att ha tillsatt bestämda mängder vatten | Kan göra några avläsningar med bestämda mängder vatten | Kan bara göra en eller två avläsningar eller kan inte använda bestämda mängder vatten |
| Kalibrera serverkoden | Kan beräkna den genomsnittliga minskningen av jordfuktighetsvärdet och uppdatera serverkoden så att den använder detta värde | Kan beräkna en genomsnittlig minskning men kan inte uppdatera serverkoden, eller kan inte beräkna ett genomsnitt korrekt men använder ändå värdet för att uppdatera serverkoden korrekt | Kan inte beräkna ett genomsnitt eller uppdatera serverkoden |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfriskrivning**:
Detta dokument har översatts med hjälp av AI-översättningstjänsten [Co-op Translator](https://github.com/Azure/co-op-translator). Även om vi strävar efter noggrannhet, var vänlig notera att automatiska översättningar kan innehålla fel eller brister. Det ursprungliga dokumentet på dess modersmål bör betraktas som den auktoritativa källan. För kritisk information rekommenderas professionell mänsklig översättning. Vi ansvarar inte för några missförstånd eller feltolkningar som uppstår till följd av användningen av denna översättning.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->