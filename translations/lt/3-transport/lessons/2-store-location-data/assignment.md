# Ištirti funkcijų susiejimus

## Instrukcijos

Funkcijų susiejimai leidžia jūsų kodui išsaugoti blob objektus blobų saugykloje, grąžinant juos iš `main` funkcijos. Azure Storage paskyra, kolekcija ir kita informacija konfigūruojami `function.json` faile.

Dirbant su Azure ar kitomis Microsoft technologijomis, geriausias informacijos šaltinis yra [Microsoft dokumentacija adresu docs.com](https://docs.microsoft.com/?WT.mc_id=academic-17441-jabenn). Šioje užduotyje turėsite perskaityti Azure Functions susiejimų dokumentaciją ir išsiaiškinti, kaip nustatyti išvesties susiejimą.

Pradžiai peržiūrėkite šiuos puslapius:

* [Azure Functions aktyviklių ir susiejimų koncepcijos](https://docs.microsoft.com/azure/azure-functions/functions-triggers-bindings?WT.mc_id=academic-17441-jabenn&tabs=python)
* [Azure Blob Storage susiejimų, skirtų Azure Functions, apžvalga](https://docs.microsoft.com/azure/azure-functions/functions-bindings-storage-blob?WT.mc_id=academic-17441-jabenn)
* [Azure Blob Storage išvesties susiejimas, skirtas Azure Functions](https://docs.microsoft.com/azure/azure-functions/functions-bindings-storage-blob-output?WT.mc_id=academic-17441-jabenn&tabs=python)

## Vertinimo kriterijai

| Kriterijai | Puikiai | Pakankamai | Reikia tobulinti |
| -------- | --------- | -------- | ----------------- |
| Sukonfigūruoti blobų saugyklos išvesties susiejimą | Pavyko sukonfigūruoti išvesties susiejimą, grąžinti blob objektą ir sėkmingai išsaugoti jį blobų saugykloje | Pavyko sukonfigūruoti išvesties susiejimą arba grąžinti blob objektą, tačiau nepavyko jo sėkmingai išsaugoti blobų saugykloje |  Nepavyko sukonfigūruoti išvesties susiejimo |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Atsakomybės apribojimas**:
Šis dokumentas buvo išverstas naudojant dirbtinio intelekto vertimo paslaugą [Co-op Translator](https://github.com/Azure/co-op-translator). Nors siekiame tikslumo, prašome atkreipti dėmesį, kad automatiniai vertimai gali turėti klaidų ar netikslumų. Originalus dokumentas jo gimtąja kalba laikomas autoritetingu šaltiniu. Svarbiai informacijai rekomenduojama naudoti profesionalų žmogiškąjį vertimą. Mes neatsakome už jokius nesusipratimus ar neteisingą interpretaciją, kilusią naudojantis šiuo vertimu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->