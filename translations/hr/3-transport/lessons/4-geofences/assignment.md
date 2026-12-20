# Slanje obavijesti pomoću Twilija

## Upute

U dosadašnjem ste kodu samo bilježili udaljenost do geografske ograde. U ovom zadatku trebate dodati obavijest, SMS ili e-poruku, koja se šalje kada su GPS koordinate unutar geografske ograde.

Azure Functions nudi mnogo mogućnosti povezivanja, uključujući povezivanje s uslugama trećih strana kao što je Twilio, komunikacijska platforma.

* Registrirajte se za besplatni račun na [Twilio.com](https://www.twilio.com)
* Pročitajte dokumentaciju o povezivanju Azure Functions s uslugom Twilio SMS na [stranici Microsoftove dokumentacije o povezivanju Twilija s Azure Functions](https://docs.microsoft.com/azure/azure-functions/functions-bindings-twilio?WT.mc_id=academic-17441-jabenn&tabs=python).
* Pročitajte dokumentaciju o povezivanju Azure Functions s uslugom Twilio SendGrid za slanje e-pošte na [stranici Microsoftove dokumentacije o povezivanjima za Azure Functions i SendGrid](https://docs.microsoft.com/azure/azure-functions/functions-bindings-sendgrid?WT.mc_id=academic-17441-jabenn&tabs=python).
* Dodajte povezivanje svojoj aplikaciji Functions kako biste primali obavijesti kada su GPS koordinate unutar ili izvan geografske ograde — ne u oba slučaja.

## Kriteriji ocjenjivanja

| Kriteriji | Izvrsno | Zadovoljavajuće | Potrebno poboljšati |
| -------- | --------- | -------- | ----------------- |
| Konfigurirati povezivanja funkcija i primati e-poštu ili SMS | Uspješno ste konfigurirali povezivanja funkcija i primali e-poštu ili SMS kada su koordinate bile unutar ili izvan geografske ograde, ali ne u oba slučaja | Uspješno ste konfigurirali povezivanja, ali niste uspjeli poslati e-poštu ili SMS ili ste ih mogli slati samo kada su koordinate bile i unutar i izvan geografske ograde | Niste uspjeli konfigurirati povezivanja i poslati e-poštu ili SMS |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Napomena**:
Ovaj dokument je preveden korištenjem AI prevoditeljskog servisa [Co-op Translator](https://github.com/Azure/co-op-translator). Iako težimo točnosti, imajte na umu da automatski prijevodi mogu sadržavati greške ili netočnosti. Izvorni dokument na izvornom jeziku treba smatrati autoritativnim izvorom. Za važne informacije preporuča se profesionalni ljudski prijevod. Nismo odgovorni za bilo kakva nesporazumevanja ili pogrešne interpretacije koje proizlaze iz korištenja ovog prijevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->