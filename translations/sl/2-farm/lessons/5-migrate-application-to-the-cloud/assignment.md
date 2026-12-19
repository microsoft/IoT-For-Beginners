# Dodajte ročno upravljanje releja

## Navodila

Kodo brez strežnika lahko sproži veliko različnih dogodkov, vključno z zahtevami HTTP. Sprožilce HTTP lahko uporabite za dodajanje ročnega preglasitve upravljanja releja, tako da ga lahko nekdo vklopi ali izklopi z zahtevo prek spleta.

Pri tej nalogi morate v aplikacijo Functions App dodati dva sprožilca HTTP za vklop in izklop releja. Pri pošiljanju ukazov napravi ponovno uporabite znanje, ki ste ga pridobili v tej lekciji.

Nekaj namigov:

* Sprožilec HTTP lahko dodate v obstoječo aplikacijo Functions App z naslednjim ukazom:

    ```sh
    func new --name <trigger name> --template "HTTP trigger"
    ```

    Zamenjajte `<trigger name>` z imenom svojega sprožilca HTTP. Uporabite na primer `relay_on` in `relay_off`

* Sprožilci HTTP lahko uporabljajo nadzor dostopa. Privzeto zahtevajo, da se pri klicu funkcije v URL posreduje ključ API, specifičen za funkcijo. Pri tej nalogi lahko to omejitev odstranite, tako da lahko funkcijo zažene vsak. To storite tako, da za sprožilce HTTP posodobite nastavitev `authLevel` v datoteki `function.json` na naslednjo vrednost:

    ```json
    "authLevel": "anonymous"
    ```

    > 💁 Več o tem nadzoru dostopa lahko preberete v [dokumentaciji o ključih za dostop do funkcij](https://docs.microsoft.com/azure/azure-functions/functions-bindings-http-webhook-trigger?WT.mc_id=academic-17441-jabenn#authorization-keys).

* Sprožilci HTTP privzeto podpirajo zahteve GET in POST. To pomeni, da jih lahko pokličete z brskalnikom – brskalniki pošiljajo zahteve GET.

    Ko aplikacijo Functions App zaženete lokalno, boste videli URL sprožilca:

    ```output
    Functions:

        relay_off: [GET,POST] http://localhost:7071/api/relay_off

        relay_on: [GET,POST] http://localhost:7071/api/relay_on

        iot-hub-trigger: eventHubTrigger
    ```

    Prilepite URL v brskalnik in pritisnite `return`, ali `Ctrl+click` (`Cmd+click` v sistemu macOS) povezavo v oknu terminala v VS Code, da jo odprete v privzetem brskalniku. S tem boste zagnali sprožilec.

    > 💁 Notice that the URL has `/api` in it - HTTP triggers are by default in the `api` subdomain.

* Ko uvedete aplikacijo Functions App, bo URL sprožilca HTTP takšen:

    `https://<functions app name>.azurewebsites.net/api/<trigger name>`

    Pri čemer `<functions app name>` je ime vaše aplikacije Functions App, `<trigger name>` pa ime vašega sprožilca.

## Merila ocenjevanja

| Merila | Odlično | Zadostno | Potrebno izboljšanje |
| -------- | --------- | -------- | ----------------- |
| Ustvarjanje sprožilcev HTTP | Ustvarjena sta bila dva sprožilca za vklop in izklop releja z ustreznima imenoma | Ustvarjen je bil en sprožilec z ustreznim imenom | Ni uspelo ustvariti nobenega sprožilca |
| Upravljanje releja s sprožilci HTTP | Oba sprožilca je uspel povezati z IoT Hubom in ustrezno upravljati rele | En sprožilec je uspel povezati z IoT Hubom in ustrezno upravljati rele | Sprožilcev ni uspel povezati z IoT Hubom |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Omejitev odgovornosti**:
Ta dokument je bil preveden z uporabo AI prevajalske storitve [Co-op Translator](https://github.com/Azure/co-op-translator). Čeprav si prizadevamo za natančnost, vas prosimo, da upoštevate, da avtomatizirani prevodi lahko vsebujejo napake ali netočnosti. Izvirni dokument v njegovem izvirnem jeziku je treba obravnavati kot avtoritativni vir. Za kritične informacije je priporočljiv strokovni človeški prevod. Ne odgovarjamo za morebitna nesporazume ali napačne interpretacije, ki izhajajo iz uporabe tega prevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->