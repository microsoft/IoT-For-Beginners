# Ryd op i dit projekt

Når du har gennemført hvert projekt, er det en god idé at slette dine cloudressourcer.

I lektionerne til hvert projekt har du muligvis oprettet nogle af følgende ressourcer:

* En ressourcegruppe
* En IoT Hub
* IoT-enhedsregistreringer
* En Storage Account
* En Functions-app
* En Azure Maps-konto
* Et Custom Vision-projekt
* Et Azure Container Registry
* En Cognitive Services-ressource

De fleste af disse ressourcer koster ikke noget – enten er de helt gratis, eller også bruger du et gratis niveau. For tjenester, der kræver et betalt niveau, har du brugt dem på et niveau, der er omfattet af gratiskvoten, eller også koster de kun et par øre.

Selvom omkostningerne er relativt lave, er det værd at slette disse ressourcer, når du er færdig. Du kan for eksempel kun have én IoT Hub på det gratis niveau, så hvis du vil oprette en til, skal du bruge et betalt niveau.

Alle dine tjenester blev oprettet i ressourcegrupper, hvilket gør dem nemmere at administrere. Du kan slette ressourcegruppen, så slettes alle tjenesterne i den pågældende ressourcegruppe sammen med den.

Kør følgende kommando i din terminal eller kommandoprompt for at slette ressourcegruppen:

```sh
az group delete --name <resource-group-name>
```

Erstat `<resource-group-name>` med navnet på den ressourcegruppe, du vil arbejde med.

Der vises en bekræftelse:

```output
Are you sure you want to perform this operation? (y/n): 
```

Indtast `y` for at bekræfte og slette ressourcegruppen.

Det tager et stykke tid at slette alle tjenesterne.

> 💁 Du kan læse mere om sletning af ressourcegrupper i [dokumentationen om sletning af Azure Resource Manager-ressourcegrupper og -ressourcer på Microsoft Docs](https://docs.microsoft.com/azure/azure-resource-manager/management/delete-resource-group?WT.mc_id=academic-17441-jabenn&tabs=azure-cli)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokument er blevet oversat ved hjælp af AI-oversættelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selvom vi bestræber os på nøjagtighed, skal du være opmærksom på, at automatiserede oversættelser kan indeholde fejl eller unøjagtigheder. Det originale dokument på dets oprindelige sprog bør betragtes som den autoritative kilde. For kritisk information anbefales professionel menneskelig oversættelse. Vi påtager os intet ansvar for misforståelser eller fejltolkninger, der opstår som følge af brugen af denne oversættelse.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->