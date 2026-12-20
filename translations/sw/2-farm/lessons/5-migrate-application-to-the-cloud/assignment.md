# Ongeza udhibiti wa relay kwa mkono

## Maelekezo

Msimbo usio na seva unaweza kuwashwa na mambo mengi tofauti, yakiwemo maombi ya HTTP. Unaweza kutumia vichochezi vya HTTP kuongeza njia ya kudhibiti relay mwenyewe, na kumruhusu mtu kuiwasha au kuizima kupitia ombi la wavuti.

Kwa kazi hii, unahitaji kuongeza vichochezi viwili vya HTTP kwenye Functions App yako ili kuwasha na kuzima relay, ukitumia tena ulichojifunza katika somo hili kutuma amri kwa kifaa.

Vidokezo:

* Unaweza kuongeza kichochezi cha HTTP kwenye Functions App yako iliyopo kwa amri ifuatayo:

    ```sh
    func new --name <trigger name> --template "HTTP trigger"
    ```

    Badilisha `<trigger name>` na jina la kichochezi chako cha HTTP. Tumia kitu kama `relay_on` na `relay_off`

* Vichochezi vya HTTP vinaweza kuwa na udhibiti wa ufikiaji. Kwa chaguomsingi, vinahitaji ufunguo wa API mahususi kwa chaguo la kukokotoa upitishwe pamoja na URL ili kulitekeleza. Kwa kazi hii, unaweza kuondoa kizuizi hiki ili mtu yeyote aweze kutekeleza chaguo hilo la kukokotoa. Ili kufanya hivyo, sasisha `authLevel` mpangilio katika faili ya `function.json` kwa vichochezi vya HTTP uwe kama ifuatavyo:

    ```json
    "authLevel": "anonymous"
    ```

    > 💁 Unaweza kusoma zaidi kuhusu udhibiti huu wa ufikiaji katika [nyaraka za funguo za ufikiaji za chaguo za kukokotoa](https://docs.microsoft.com/azure/azure-functions/functions-bindings-http-webhook-trigger?WT.mc_id=academic-17441-jabenn#authorization-keys).

* Vichochezi vya HTTP kwa chaguomsingi hutumia maombi ya GET na POST. Hii inamaanisha unaweza kuviita kwa kutumia kivinjari chako cha wavuti — vivinjari vya wavuti hutuma maombi ya GET.

    Unapoendesha Functions App yako ndani ya kompyuta yako, utaona URL ya kichochezi:

    ```output
    Functions:

        relay_off: [GET,POST] http://localhost:7071/api/relay_off

        relay_on: [GET,POST] http://localhost:7071/api/relay_on

        iot-hub-trigger: eventHubTrigger
    ```

    Bandika URL kwenye kivinjari chako na ubonyeze `return`, au `Ctrl+click` (`Cmd+click` kwenye macOS) kiungo kwenye dirisha la terminal katika VS Code ili kukifungua kwenye kivinjari chako chaguomsingi. Hili litaendesha kichochezi.

    > 💁 Notice that the URL has `/api` in it - HTTP triggers are by default in the `api` subdomain.

* Unapoweka Functions App, URL ya kichochezi cha HTTP itakuwa:

    `https://<functions app name>.azurewebsites.net/api/<trigger name>`

    Ambapo `<functions app name>` ni jina la Functions App yako, na `<trigger name>` ni jina la kichochezi chako.

## Vigezo vya tathmini

| Vigezo | Bora kabisa | Inatosha | Inahitaji kuboreshwa |
| -------- | --------- | -------- | ----------------- |
| Unda vichochezi vya HTTP | Imeunda vichochezi 2 vya kuwasha na kuzima relay, vyenye majina yanayofaa | Imeunda kichochezi kimoja chenye jina linalofaa | Haikuweza kuunda kichochezi chochote |
| Dhibiti relay kupitia vichochezi vya HTTP | Imeweza kuunganisha vichochezi vyote viwili kwenye IoT Hub na kudhibiti relay ipasavyo | Imeweza kuunganisha kichochezi kimoja kwenye IoT Hub na kudhibiti relay ipasavyo | Haikuweza kuunganisha vichochezi kwenye IoT Hub |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Kionyozo**:
Hati hii imetafsiriwa kwa kutumia huduma ya tafsiri ya AI [Co-op Translator](https://github.com/Azure/co-op-translator). Ingawa tunajitahidi kupata usahihi, tafadhali fahamu kwamba tafsiri za kiotomatiki zinaweza kuwa na makosa au upungufu wa usahihi. Hati ya asili katika lugha yake halisi inapaswa kuchukuliwa kama chanzo cha mamlaka. Kwa taarifa muhimu, tafsiri ya kitaalamu inayofanywa na binadamu inapendekezwa. Hatutojibu kwa kuelewa vibaya au tafsiri potofu zinazotokea kutokana na matumizi ya tafsiri hii.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->