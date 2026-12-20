# Pridėti rankinį relės valdymą

## Instrukcijos

Serverless kodą gali suaktyvinti daugybė skirtingų įvykių, įskaitant HTTP užklausas. Naudodami HTTP aktyviklius galite pridėti rankinį relės valdymo būdą, kad relę būtų galima įjungti arba išjungti pateikus žiniatinklio užklausą.

Atlikdami šią užduotį, turite į savo Functions App įtraukti du HTTP aktyviklius, kurie įjungtų ir išjungtų relę. Pakartotinai panaudokite tai, ką išmokote šioje pamokoje, kad galėtumėte siųsti komandas įrenginiui.

Keletas patarimų:

* Esamoje Functions App galite pridėti HTTP aktyviklį naudodami šią komandą:

    ```sh
    func new --name <trigger name> --template "HTTP trigger"
    ```

    Pakeiskite `<trigger name>` savo pasirinktu HTTP aktyviklio pavadinimu. Pavyzdžiui, naudokite `relay_on` ir `relay_off`

* HTTP aktyvikliai gali turėti prieigos valdiklį. Pagal numatytuosius nustatymus, norint juos paleisti, URL turi būti pateiktas konkrečiai funkcijai skirtas API raktas. Atlikdami šią užduotį, galite pašalinti šį apribojimą, kad funkciją galėtų paleisti bet kas. Tam atnaujinkite `authLevel` parametrą `function.json` HTTP aktyviklių faile taip:

    ```json
    "authLevel": "anonymous"
    ```

    > 💁 Daugiau apie šį prieigos valdiklį galite sužinoti [funkcijų prieigos raktų dokumentacijoje](https://docs.microsoft.com/azure/azure-functions/functions-bindings-http-webhook-trigger?WT.mc_id=academic-17441-jabenn#authorization-keys).

* Pagal numatytuosius nustatymus HTTP aktyvikliai palaiko GET ir POST užklausas. Tai reiškia, kad galite juos iškviesti naudodami žiniatinklio naršyklę – naršyklės siunčia GET užklausas.

    Paleidę Functions App vietoje, pamatysite aktyviklio URL:

    ```output
    Functions:

        relay_off: [GET,POST] http://localhost:7071/api/relay_off

        relay_on: [GET,POST] http://localhost:7071/api/relay_on

        iot-hub-trigger: eventHubTrigger
    ```

    Įklijuokite URL į naršyklę ir paspauskite `return`, arba `Ctrl+click` (`Cmd+click` sistemoje macOS) spustelėkite nuorodą VS Code terminalo lange, kad ją atidarytumėte numatytojoje naršyklėje. Taip paleisite aktyviklį.

    > 💁 Notice that the URL has `/api` in it - HTTP triggers are by default in the `api` subdomain.

* Įdiegus Functions App, HTTP aktyviklio URL bus toks:

    `https://<functions app name>.azurewebsites.net/api/<trigger name>`

    Kur `<functions app name>` yra jūsų Functions App pavadinimas, o `<trigger name>` yra aktyviklio pavadinimas.

## Vertinimo kriterijai

| Kriterijai | Puikiai | Patenkinamai | Reikia tobulinti |
| -------- | --------- | -------- | ----------------- |
| Sukurti HTTP aktyviklius | Sukurti 2 aktyvikliai, turintys tinkamus pavadinimus, relės įjungimui ir išjungimui | Sukurtas vienas tinkamą pavadinimą turintis aktyviklis | Nepavyko sukurti nė vieno aktyviklio |
| Valdyti relę naudojant HTTP aktyviklius | Pavyko prijungti abu aktyviklius prie IoT Hub ir tinkamai valdyti relę | Pavyko prijungti vieną aktyviklį prie IoT Hub ir tinkamai valdyti relę | Nepavyko prijungti aktyviklių prie IoT Hub |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Atsakomybės apribojimas**:
Šis dokumentas buvo išverstas naudojant dirbtinio intelekto vertimo paslaugą [Co-op Translator](https://github.com/Azure/co-op-translator). Nors siekiame tikslumo, prašome atkreipti dėmesį, kad automatiniai vertimai gali turėti klaidų ar netikslumų. Originalus dokumentas jo gimtąja kalba laikomas autoritetingu šaltiniu. Svarbiai informacijai rekomenduojama naudoti profesionalų žmogiškąjį vertimą. Mes neatsakome už jokius nesusipratimus ar neteisingą interpretaciją, kilusią naudojantis šiuo vertimu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->