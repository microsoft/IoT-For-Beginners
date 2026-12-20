# Istraživanje povezivanja funkcija

## Upute

Povezivanja funkcija omogućuju vašem kodu spremanje blobova u pohranu blobova tako da ih vraća iz `main` funkcije. Račun usluge Azure Storage, zbirka i ostale pojedinosti konfiguriraju se u `function.json` datoteci.

Pri radu s Azureom ili drugim Microsoftovim tehnologijama, najbolji izvor informacija jest [Microsoftova dokumentacija na docs.com](https://docs.microsoft.com/?WT.mc_id=academic-17441-jabenn). U ovom zadatku morat ćete pročitati dokumentaciju o povezivanjima Azure Functions kako biste utvrdili kako postaviti izlazno povezivanje.

Za početak pogledajte neke od ovih stranica:

* [Koncepti okidača i povezivanja za Azure Functions](https://docs.microsoft.com/azure/azure-functions/functions-triggers-bindings?WT.mc_id=academic-17441-jabenn&tabs=python)
* [Pregled povezivanja s pohranom blobova Azure za Azure Functions](https://docs.microsoft.com/azure/azure-functions/functions-bindings-storage-blob?WT.mc_id=academic-17441-jabenn)
* [Izlazno povezivanje s pohranom blobova Azure za Azure Functions](https://docs.microsoft.com/azure/azure-functions/functions-bindings-storage-blob-output?WT.mc_id=academic-17441-jabenn&tabs=python)

## Kriteriji ocjenjivanja

| Kriteriji | Izvrsno | Zadovoljavajuće | Potrebno poboljšanje |
| -------- | --------- | -------- | ----------------- |
| Konfiguriranje izlaznog povezivanja s pohranom blobova | Uspješno je konfigurirano izlazno povezivanje, vraćen blob i pohranjen u pohranu blobova | Uspješno je konfigurirano izlazno povezivanje ili je vraćen blob, ali nije uspješno pohranjen u pohranu blobova |  Nije bilo moguće konfigurirati izlazno povezivanje |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Napomena**:
Ovaj dokument je preveden korištenjem AI prevoditeljskog servisa [Co-op Translator](https://github.com/Azure/co-op-translator). Iako težimo točnosti, imajte na umu da automatski prijevodi mogu sadržavati greške ili netočnosti. Izvorni dokument na izvornom jeziku treba smatrati autoritativnim izvorom. Za važne informacije preporuča se profesionalni ljudski prijevod. Nismo odgovorni za bilo kakva nesporazumevanja ili pogrešne interpretacije koje proizlaze iz korištenja ovog prijevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->