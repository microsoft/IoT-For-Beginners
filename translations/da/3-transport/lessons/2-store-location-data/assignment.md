# Undersøg funktionsbindinger

## Instruktioner

Funktionsbindinger gør det muligt for din kode at gemme blobs i bloblager ved at returnere dem fra `main` funktion. Azure Storage-kontoen, samlingen og andre oplysninger konfigureres i `function.json` filen.

Når du arbejder med Azure eller andre Microsoft-teknologier, er den bedste informationskilde [Microsofts dokumentation på docs.com](https://docs.microsoft.com/?WT.mc_id=academic-17441-jabenn). I denne opgave skal du læse dokumentationen om Azure Functions-bindinger for at finde ud af, hvordan du konfigurerer outputbindingen.

Her er nogle sider, du kan begynde med:

* [Begreber om Azure Functions-triggere og -bindinger](https://docs.microsoft.com/azure/azure-functions/functions-triggers-bindings?WT.mc_id=academic-17441-jabenn&tabs=python)
* [Oversigt over Azure Blob Storage-bindinger til Azure Functions](https://docs.microsoft.com/azure/azure-functions/functions-bindings-storage-blob?WT.mc_id=academic-17441-jabenn)
* [Outputbinding for Azure Blob Storage til Azure Functions](https://docs.microsoft.com/azure/azure-functions/functions-bindings-storage-blob-output?WT.mc_id=academic-17441-jabenn&tabs=python)

## Bedømmelseskriterier

| Kriterier | Fremragende | Tilstrækkeligt | Skal forbedres |
| -------- | --------- | -------- | ----------------- |
| Konfigurer outputbindingen til bloblager | Kunne konfigurere outputbindingen, returnere blobben og få den gemt i bloblageret | Kunne konfigurere outputbindingen eller returnere blobben, men kunne ikke få den gemt i bloblageret |  Kunne ikke konfigurere outputbindingen |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokument er blevet oversat ved hjælp af AI-oversættelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selvom vi bestræber os på nøjagtighed, skal du være opmærksom på, at automatiserede oversættelser kan indeholde fejl eller unøjagtigheder. Det originale dokument på dets oprindelige sprog bør betragtes som den autoritative kilde. For kritisk information anbefales professionel menneskelig oversættelse. Vi påtager os intet ansvar for misforståelser eller fejltolkninger, der opstår som følge af brugen af denne oversættelse.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->