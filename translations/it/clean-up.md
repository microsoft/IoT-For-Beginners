# Pulisci il tuo progetto

Dopo aver completato ogni progetto, è consigliabile eliminare le risorse cloud.

Nelle lezioni di ciascun progetto potresti aver creato alcune delle risorse seguenti:

* Un gruppo di risorse
* Un hub IoT
* Registrazioni di dispositivi IoT
* Un account di archiviazione
* Un'app di Azure Functions
* Un account Azure Maps
* Un progetto Custom Vision
* Un registro Azure Container Registry
* Una risorsa di Servizi cognitivi

La maggior parte di queste risorse non comporta costi: o sono completamente gratuite oppure stai usando un piano gratuito. Per i servizi che richiedono un piano a pagamento, li avrai usati a un livello incluso nella quota gratuita oppure ti saranno costati solo pochi centesimi.

Anche se i costi sono relativamente bassi, vale la pena eliminare queste risorse quando hai finito. Ad esempio, puoi avere un solo hub IoT con il piano gratuito, quindi per crearne un altro dovrai usare un piano a pagamento.

Tutti i servizi sono stati creati all'interno di gruppi di risorse, il che ne semplifica la gestione. Puoi eliminare il gruppo di risorse e, con esso, verranno eliminati tutti i servizi al suo interno.

Per eliminare il gruppo di risorse, esegui il comando seguente nel terminale o nel prompt dei comandi:

```sh
az group delete --name <resource-group-name>
```

Sostituisci `<resource-group-name>` con il nome del gruppo di risorse che ti interessa.

Verrà visualizzata una richiesta di conferma:

```output
Are you sure you want to perform this operation? (y/n): 
```

Inserisci `y` per confermare ed eliminare il gruppo di risorse.

L'eliminazione di tutti i servizi richiederà un po' di tempo.

> 💁 Puoi trovare ulteriori informazioni sull'eliminazione dei gruppi di risorse nella [documentazione di Microsoft Docs sull'eliminazione di gruppi di risorse e risorse di Azure Resource Manager](https://docs.microsoft.com/azure/azure-resource-manager/management/delete-resource-group?WT.mc_id=academic-17441-jabenn&tabs=azure-cli)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Questo documento è stato tradotto utilizzando il servizio di traduzione AI [Co-op Translator](https://github.com/Azure/co-op-translator). Sebbene ci impegniamo per garantire la precisione, si prega di notare che le traduzioni automatizzate possono contenere errori o imprecisioni. Il documento originale nella sua lingua nativa deve essere considerato la fonte autorevole. Per informazioni critiche, si raccomanda una traduzione professionale effettuata da un essere umano. Non siamo responsabili per eventuali malintesi o interpretazioni errate derivanti dall’uso di questa traduzione.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->