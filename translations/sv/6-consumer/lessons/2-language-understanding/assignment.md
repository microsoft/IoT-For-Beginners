# Avbryt timern

## Instruktioner

Hittills i den här lektionen har du tränat en modell att förstå hur man ställer in en timer. En annan användbar funktion är att avbryta en timer – kanske är brödet färdigt och kan tas ut ur ugnen innan timern har gått ut.

Lägg till en ny avsikt i din LUIS-app för att avbryta timern. Den behöver inga entiteter, men behöver några exempelyttranden. Hantera detta i din serverlösa kod om det är den främsta avsikten, logga att avsikten identifierades och returnera ett lämpligt svar.

## Bedömningsmatris

| Kriterier | Utmärkt | Tillräckligt | Behöver förbättras |
| -------- | --------- | -------- | ----------------- |
| Lägg till avsikten för att avbryta timern i LUIS-appen | Kunde lägga till avsikten och träna modellen | Kunde lägga till avsikten men inte träna modellen | Kunde inte lägga till avsikten och träna modellen  |
| Hantera avsikten i den serverlösa appen | Kunde identifiera avsikten som den främsta avsikten och logga den | Kunde identifiera avsikten som den främsta avsikten | Kunde inte identifiera avsikten som den främsta avsikten |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfriskrivning**:
Detta dokument har översatts med hjälp av AI-översättningstjänsten [Co-op Translator](https://github.com/Azure/co-op-translator). Även om vi strävar efter noggrannhet, var vänlig notera att automatiska översättningar kan innehålla fel eller brister. Det ursprungliga dokumentet på dess modersmål bör betraktas som den auktoritativa källan. För kritisk information rekommenderas professionell mänsklig översättning. Vi ansvarar inte för några missförstånd eller feltolkningar som uppstår till följd av användningen av denna översättning.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->