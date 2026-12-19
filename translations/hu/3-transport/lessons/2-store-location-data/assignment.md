# Függvénykötések vizsgálata

## Utasítások

A függvénykötések lehetővé teszik, hogy a kód blobokat mentsen a blobtárolóba azáltal, hogy visszaadja őket a `main` függvényből. Az Azure Storage-fiók, a gyűjtemény és egyéb részletek a `function.json` fájlban vannak konfigurálva.

Azure-ral vagy más Microsoft-technológiákkal dolgozva az információk legjobb forrása [a Microsoft dokumentációja a docs.com webhelyen](https://docs.microsoft.com/?WT.mc_id=academic-17441-jabenn). Ebben a feladatban el kell olvasnod az Azure Functions kötéseiről szóló dokumentációt, hogy kiderítsd, hogyan állíthatod be a kimeneti kötést.

Kezdésként érdemes megnézni néhány oldalt:

* [Az Azure Functions-eseményindítók és -kötések alapfogalmai](https://docs.microsoft.com/azure/azure-functions/functions-triggers-bindings?WT.mc_id=academic-17441-jabenn&tabs=python)
* [Az Azure Blob Storage-kötések áttekintése az Azure Functions szolgáltatáshoz](https://docs.microsoft.com/azure/azure-functions/functions-bindings-storage-blob?WT.mc_id=academic-17441-jabenn)
* [Az Azure Blob Storage kimeneti kötése az Azure Functions szolgáltatáshoz](https://docs.microsoft.com/azure/azure-functions/functions-bindings-storage-blob-output?WT.mc_id=academic-17441-jabenn&tabs=python)

## Értékelési szempontok

| Szempontok | Kiváló | Megfelelő | Fejlesztésre szorul |
| -------- | --------- | -------- | ----------------- |
| A blobtároló kimeneti kötésének konfigurálása | Sikeresen konfigurálta a kimeneti kötést, visszaadta a blobot, és az tárolásra került a blobtárolóban | Sikerült konfigurálnia a kimeneti kötést vagy visszaadnia a blobot, de nem sikerült azt a blobtárolóban tárolnia |  Nem sikerült konfigurálnia a kimeneti kötést |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->