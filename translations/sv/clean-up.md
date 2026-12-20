# Rensa upp i projektet

När du har slutfört varje projekt är det bra att ta bort dina molnresurser.

I lektionerna för varje projekt kan du ha skapat några av följande resurser:

* En resursgrupp
* En IoT Hub
* IoT-enhetsregistreringar
* Ett lagringskonto
* En Functions-app
* Ett Azure Maps-konto
* Ett Custom Vision-projekt
* Ett Azure Container Registry
* En Cognitive Services-resurs

De flesta av dessa resurser kostar inget – antingen är de helt kostnadsfria eller så använder du en kostnadsfri nivå. För tjänster som kräver en betald nivå har du använt dem på en nivå som ingår i den kostnadsfria användningen, eller så kostar de bara några ören.

Även om kostnaderna är relativt låga är det värt att ta bort resurserna när du är klar. Du kan till exempel bara ha en IoT Hub på den kostnadsfria nivån, så om du vill skapa en till måste du använda en betald nivå.

Alla dina tjänster skapades i resursgrupper, vilket gör dem enklare att hantera. Du kan ta bort resursgruppen, så tas alla tjänster i den resursgruppen också bort.

Om du vill ta bort resursgruppen kör du följande kommando i terminalen eller kommandotolken:

```sh
az group delete --name <resource-group-name>
```

Ersätt `<resource-group-name>` med namnet på den resursgrupp du vill använda.

En bekräftelse visas:

```output
Are you sure you want to perform this operation? (y/n): 
```

Ange `y` för att bekräfta och ta bort resursgruppen.

Det tar en stund att ta bort alla tjänster.

> 💁 Du kan läsa mer om hur du tar bort resursgrupper i [dokumentationen om borttagning av resursgrupper och resurser i Azure Resource Manager på Microsoft Docs](https://docs.microsoft.com/azure/azure-resource-manager/management/delete-resource-group?WT.mc_id=academic-17441-jabenn&tabs=azure-cli)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfriskrivning**:
Detta dokument har översatts med hjälp av AI-översättningstjänsten [Co-op Translator](https://github.com/Azure/co-op-translator). Även om vi strävar efter noggrannhet, var vänlig notera att automatiska översättningar kan innehålla fel eller brister. Det ursprungliga dokumentet på dess modersmål bör betraktas som den auktoritativa källan. För kritisk information rekommenderas professionell mänsklig översättning. Vi ansvarar inte för några missförstånd eller feltolkningar som uppstår till följd av användningen av denna översättning.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->