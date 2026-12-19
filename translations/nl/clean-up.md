# Uw project opschonen

Nadat u elk project hebt afgerond, is het verstandig uw cloudresources te verwijderen.

In de lessen voor elk project hebt u mogelijk een aantal van de volgende resources gemaakt:

* Een resourcegroep
* Een IoT Hub
* IoT-apparaatregistraties
* Een Storage Account
* Een Functions App
* Een Azure Maps-account
* Een Custom Vision-project
* Een Azure Container Registry
* Een Cognitive Services-resource

De meeste van deze resources kosten niets: ze zijn volledig gratis of u gebruikt een gratis laag. Voor services waarvoor een betaalde laag nodig is, hebt u ze gebruikt op een niveau dat binnen de gratis tegoeden valt, of ze kosten u maar een paar cent.

Ondanks de relatief lage kosten is het de moeite waard deze resources te verwijderen zodra u klaar bent. U kunt bijvoorbeeld maar één IoT Hub met de gratis laag gebruiken. Als u er nog een wilt maken, moet u dus een betaalde laag gebruiken.

Al uw services zijn gemaakt binnen resourcegroepen, waardoor ze gemakkelijker te beheren zijn. U kunt de resourcegroep verwijderen; alle services in die resourcegroep worden dan ook verwijderd.

Voer de volgende opdracht uit in uw terminal of opdrachtprompt om de resourcegroep te verwijderen:

```sh
az group delete --name <resource-group-name>
```

Vervang `<resource-group-name>` door de naam van de resourcegroep die u wilt gebruiken.

Er verschijnt een bevestigingsvraag:

```output
Are you sure you want to perform this operation? (y/n): 
```

Typ `y` om de resourcegroep te bevestigen en te verwijderen.

Het kan even duren voordat alle services zijn verwijderd.

> 💁 Meer informatie over het verwijderen van resourcegroepen vindt u in de [documentatie over het verwijderen van resourcegroepen en resources in Azure Resource Manager op Microsoft Docs](https://docs.microsoft.com/azure/azure-resource-manager/management/delete-resource-group?WT.mc_id=academic-17441-jabenn&tabs=azure-cli)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dit document is vertaald met behulp van de AI vertaaldienst [Co-op Translator](https://github.com/Azure/co-op-translator). Hoewel we streven naar nauwkeurigheid, dient u er rekening mee te houden dat geautomatiseerde vertalingen fouten of onnauwkeurigheden kunnen bevatten. Het originele document in de oorspronkelijke taal moet worden beschouwd als de gezaghebbende bron. Voor kritieke informatie wordt professionele menselijke vertaling aanbevolen. Wij zijn niet aansprakelijk voor eventuele misverstanden of verkeerde interpretaties die voortvloeien uit het gebruik van deze vertaling.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->