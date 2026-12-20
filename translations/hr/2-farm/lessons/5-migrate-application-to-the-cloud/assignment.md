# Dodajte ručno upravljanje relejem

## Upute

Kod bez poslužitelja mogu pokrenuti mnoge različite stvari, uključujući HTTP zahtjeve. Okidače HTTP-a možete upotrijebiti za dodavanje ručnog premošćivanja upravljanja relejem, čime se nekome omogućuje uključivanje ili isključivanje releja putem web-zahtjeva.

Za ovaj zadatak trebate dodati dva okidača HTTP-a u svoju aplikaciju Functions kako biste uključivali i isključivali relej. Ponovno upotrijebite ono što ste naučili u ovoj lekciji za slanje naredbi uređaju.

Nekoliko natuknica:

* U postojeću aplikaciju Functions možete dodati okidač HTTP-a sljedećom naredbom:

    ```sh
    func new --name <trigger name> --template "HTTP trigger"
    ```

    Zamijenite `<trigger name>` nazivom okidača HTTP-a. Upotrijebite nešto poput `relay_on` i `relay_off`

* Okidači HTTP-a mogu imati kontrolu pristupa. Prema zadanim postavkama zahtijevaju API ključ specifičan za funkciju koji se prosljeđuje uz URL radi pokretanja. Za ovaj zadatak možete ukloniti ovo ograničenje kako bi bilo tko mogao pokrenuti funkciju. Da biste to učinili, ažurirajte `authLevel` postavku u `function.json` datoteci za okidače HTTP-a na sljedeću vrijednost:

    ```json
    "authLevel": "anonymous"
    ```

    > 💁 Više o ovoj kontroli pristupa možete pročitati u dokumentaciji [o pristupnim ključevima funkcije](https://docs.microsoft.com/azure/azure-functions/functions-bindings-http-webhook-trigger?WT.mc_id=academic-17441-jabenn#authorization-keys).

* Okidači HTTP-a prema zadanim postavkama podržavaju GET i POST zahtjeve. To znači da ih možete pozivati pomoću web-preglednika – web-preglednici šalju GET zahtjeve.

    Kada lokalno pokrenete aplikaciju Functions, vidjet ćete URL okidača:

    ```output
    Functions:

        relay_off: [GET,POST] http://localhost:7071/api/relay_off

        relay_on: [GET,POST] http://localhost:7071/api/relay_on

        iot-hub-trigger: eventHubTrigger
    ```

    Zalijepite URL u preglednik i pritisnite `return`ili `Ctrl+click` (`Cmd+click` na macOS-u) vezu u prozoru terminala u VS Codeu da biste je otvorili u zadanom pregledniku. Time ćete pokrenuti okidač.

    > 💁 Notice that the URL has `/api` in it - HTTP triggers are by default in the `api` subdomain.

* Kada implementirate aplikaciju Functions, URL okidača HTTP-a bit će:

    `https://<functions app name>.azurewebsites.net/api/<trigger name>`

    Gdje `<functions app name>` je naziv vaše aplikacije Functions, a `<trigger name>` je naziv vašeg okidača.

## Kriteriji ocjenjivanja

| Kriteriji | Izvrsno | Zadovoljavajuće | Potrebna poboljšanja |
| -------- | --------- | -------- | ----------------- |
| Stvoriti okidače HTTP-a | Stvorena su 2 okidača za uključivanje i isključivanje releja, s odgovarajućim nazivima | Stvoren je jedan okidač s odgovarajućim nazivom | Nije uspio stvoriti nijedan okidač |
| Upravljati relejem putem okidača HTTP-a | Uspio je povezati oba okidača s IoT Hubom i pravilno upravljati relejem | Uspio je povezati jedan okidač s IoT Hubom i pravilno upravljati relejem | Nije uspio povezati okidače s IoT Hubom |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Napomena**:
Ovaj dokument je preveden korištenjem AI prevoditeljskog servisa [Co-op Translator](https://github.com/Azure/co-op-translator). Iako težimo točnosti, imajte na umu da automatski prijevodi mogu sadržavati greške ili netočnosti. Izvorni dokument na izvornom jeziku treba smatrati autoritativnim izvorom. Za važne informacije preporuča se profesionalni ljudski prijevod. Nismo odgovorni za bilo kakva nesporazumevanja ili pogrešne interpretacije koje proizlaze iz korištenja ovog prijevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->