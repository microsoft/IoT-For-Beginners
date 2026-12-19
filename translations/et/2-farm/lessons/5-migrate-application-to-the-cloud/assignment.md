# Lisa relee käsitsi juhtimise võimalus

## Juhised

Serverita koodi saab käivitada paljude eri sündmuste, sealhulgas HTTP-päringute abil. HTTP-päästikute abil saad lisada relee juhtimisele käsitsi alistamise võimaluse, et keegi saaks relee veebipäringu kaudu sisse või välja lülitada.

Selle ülesande jaoks tuleb lisada Functions Appi kaks HTTP-päästikut relee sisse- ja väljalülitamiseks. Korda selles õppetunnis õpitut, et saata seadmele käske.

Mõned näpunäited:

* Saad lisada olemasolevale Functions Appile HTTP-päästiku järgmise käsuga:

    ```sh
    func new --name <trigger name> --template "HTTP trigger"
    ```

    Asenda `<trigger name>` oma HTTP-päästiku nimega. Kasuta näiteks `relay_on` ja `relay_off`

* HTTP-päästikutel võib olla juurdepääsukontroll. Vaikimisi nõuavad need käivitamiseks URL-iga kaasas olevat funktsioonipõhist API-võtit. Selle ülesande jaoks võid selle piirangu eemaldada, et igaüks saaks funktsiooni käivitada. Selleks uuenda `authLevel` seadet `function.json` HTTP-päästikute failis järgmise väärtusega:

    ```json
    "authLevel": "anonymous"
    ```

    > 💁 Lisateavet selle juurdepääsukontrolli kohta leiad [funktsioonide pääsuvõtmete dokumentatsioonist](https://docs.microsoft.com/azure/azure-functions/functions-bindings-http-webhook-trigger?WT.mc_id=academic-17441-jabenn#authorization-keys).

* HTTP-päästikud toetavad vaikimisi GET- ja POST-päringuid. See tähendab, et saad neid käivitada veebibrauseri abil – veebibrauserid saadavad GET-päringuid.

    Functions Appi kohalikul käivitamisel näed päästiku URL-i:

    ```output
    Functions:

        relay_off: [GET,POST] http://localhost:7071/api/relay_off

        relay_on: [GET,POST] http://localhost:7071/api/relay_on

        iot-hub-trigger: eventHubTrigger
    ```

    Kleebi URL brauserisse ja vajuta `return`, või `Ctrl+click` (`Cmd+click` macOS-is) klõpsa VS Code'i terminaliaknas oleval lingil, et avada see vaikebrauseris. See käivitab päästiku.

    > 💁 Notice that the URL has `/api` in it - HTTP triggers are by default in the `api` subdomain.

* Functions Appi juurutamisel on HTTP-päästiku URL järgmine:

    `https://<functions app name>.azurewebsites.net/api/<trigger name>`

    Kus `<functions app name>` on sinu Functions Appi nimi ja `<trigger name>` on päästiku nimi.

## Hindamismaatriks

| Kriteeriumid | Suurepärane | Piisav | Vajab parandamist |
| -------- | --------- | -------- | ----------------- |
| HTTP-päästikute loomine | Lõi relee sisse- ja väljalülitamiseks kaks sobiva nimega päästikut | Lõi ühe sobiva nimega päästiku | Ei suutnud luua ühtegi päästikut |
| Relee juhtimine HTTP-päästikute kaudu | Suutis ühendada mõlemad päästikud IoT Hubiga ja juhtida releed sobivalt | Suutis ühendada ühe päästiku IoT Hubiga ja juhtida releed sobivalt | Ei suutnud päästikuid IoT Hubiga ühendada |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Lahtiütlus**:
See dokument on tõlgitud kasutades AI tõlketeenust [Co-op Translator](https://github.com/Azure/co-op-translator). Kuigi me püüdleme täpsuse poole, palun pange tähele, et automatiseeritud tõlgetes võib esineda vigu või ebatäpsusi. Originaaldokument selle emakeeles tuleks pidada autoriteetseks allikaks. Olulise teabe puhul soovitatakse kasutada professionaalset inimtõlget. Me ei vastuta selle tõlkega seotud eksimustest või valesti mõistmistest.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->