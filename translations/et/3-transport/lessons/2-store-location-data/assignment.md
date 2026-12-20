# Funktsioonide sidumiste uurimine

## Juhised

Funktsioonide sidumised võimaldavad teie koodil salvestada blob-objekte blob-salvestusruumi, tagastades need funktsioonist `main` . Azure Storage'i konto, konteiner ja muud üksikasjad määratakse `function.json` failis.

Azure'i või muude Microsofti tehnoloogiatega töötades on parim teabeallikas [Microsofti dokumentatsioon aadressil docs.com](https://docs.microsoft.com/?WT.mc_id=academic-17441-jabenn). Selles ülesandes peate lugema Azure Functions'i sidumiste dokumentatsiooni, et selgitada välja, kuidas väljundsidumine seadistada.

Alustuseks uurige näiteks järgmisi lehti:

* [Azure Functions'i päästikute ja sidumiste põhimõtted](https://docs.microsoft.com/azure/azure-functions/functions-triggers-bindings?WT.mc_id=academic-17441-jabenn&tabs=python)
* [Azure Functions'i Azure Blob Storage'i sidumiste ülevaade](https://docs.microsoft.com/azure/azure-functions/functions-bindings-storage-blob?WT.mc_id=academic-17441-jabenn)
* [Azure Functions'i Azure Blob Storage'i väljundsidumine](https://docs.microsoft.com/azure/azure-functions/functions-bindings-storage-blob-output?WT.mc_id=academic-17441-jabenn&tabs=python)

## Hindamiskriteeriumid

| Kriteeriumid | Suurepärane | Piisav | Vajab parandamist |
| -------- | --------- | -------- | ----------------- |
| Blob-salvestusruumi väljundsidumise seadistamine | Väljundsidumine õnnestus seadistada, blob tagastada ja see blob-salvestusruumi salvestada | Väljundsidumine õnnestus seadistada või blob tagastada, kuid seda ei õnnestunud blob-salvestusruumi salvestada |  Väljundsidumist ei õnnestunud seadistada |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Lahtiütlus**:
See dokument on tõlgitud kasutades AI tõlketeenust [Co-op Translator](https://github.com/Azure/co-op-translator). Kuigi me püüdleme täpsuse poole, palun pange tähele, et automatiseeritud tõlgetes võib esineda vigu või ebatäpsusi. Originaaldokument selle emakeeles tuleks pidada autoriteetseks allikaks. Olulise teabe puhul soovitatakse kasutada professionaalset inimtõlget. Me ei vastuta selle tõlkega seotud eksimustest või valesti mõistmistest.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->