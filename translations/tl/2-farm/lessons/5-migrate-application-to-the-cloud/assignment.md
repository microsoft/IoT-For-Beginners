# Magdagdag ng manu-manong kontrol sa relay

## Mga tagubilin

Maaaring ma-trigger ang serverless na code ng maraming iba't ibang bagay, kabilang ang mga kahilingan sa HTTP. Maaari kang gumamit ng mga HTTP trigger para magdagdag ng manu-manong override sa kontrol ng relay mo, para may makapag-on o makapag-off nito sa pamamagitan ng kahilingan sa web.

Para sa gawaing ito, kailangan mong magdagdag ng dalawang HTTP trigger sa Functions App mo para i-on at i-off ang relay. Gamitin muli ang mga natutuhan mo sa araling ito para magpadala ng mga command sa device.

Ilang pahiwatig:

* Maaari kang magdagdag ng HTTP trigger sa kasalukuyan mong Functions App gamit ang sumusunod na command:

    ```sh
    func new --name <trigger name> --template "HTTP trigger"
    ```

    Palitan ang `<trigger name>` ng pangalan ng HTTP trigger mo. Gumamit ng gaya ng `relay_on` at `relay_off`

* Maaaring magkaroon ng access control ang mga HTTP trigger. Bilang default, kailangan ng mga ito ng API key na partikular sa function, na dapat isama sa URL para mapatakbo ang function. Para sa gawaing ito, maaari mong alisin ang paghihigpit na ito para mapatakbo ng sinuman ang function. Para gawin ito, i-update ang `authLevel` setting sa `function.json` file para sa mga HTTP trigger gaya ng sumusunod:

    ```json
    "authLevel": "anonymous"
    ```

    > 💁 Mababasa mo ang higit pa tungkol sa access control na ito sa [dokumentasyon tungkol sa mga access key ng Function](https://docs.microsoft.com/azure/azure-functions/functions-bindings-http-webhook-trigger?WT.mc_id=academic-17441-jabenn#authorization-keys).

* Bilang default, sinusuportahan ng mga HTTP trigger ang mga kahilingan na GET at POST. Ibig sabihin, maaari mong tawagin ang mga ito gamit ang web browser mo—nagpapadala ng mga kahilingan na GET ang mga web browser.

    Kapag pinatakbo mo nang lokal ang Functions App mo, makikita mo ang URL ng trigger:

    ```output
    Functions:

        relay_off: [GET,POST] http://localhost:7071/api/relay_off

        relay_on: [GET,POST] http://localhost:7071/api/relay_on

        iot-hub-trigger: eventHubTrigger
    ```

    I-paste ang URL sa browser mo at pindutin ang `return`, o `Ctrl+click` (`Cmd+click` sa macOS) ang link sa terminal window sa VS Code para buksan ito sa default mong browser. Tatakbo nito ang trigger.

    > 💁 Notice that the URL has `/api` in it - HTTP triggers are by default in the `api` subdomain.

* Kapag na-deploy mo ang Functions App, ganito ang magiging URL ng HTTP trigger:

    `https://<functions app name>.azurewebsites.net/api/<trigger name>`

    Kung saan `<functions app name>` ang pangalan ng Functions App mo, at `<trigger name>` ang pangalan ng trigger mo.

## Pamantayan sa pagmamarka

| Pamantayan | Napakahusay | Sapat | Nangangailangan ng pagpapabuti |
| -------- | --------- | -------- | ----------------- |
| Gumawa ng mga HTTP trigger | Gumawa ng 2 trigger para i-on at i-off ang relay, at gumamit ng mga angkop na pangalan | Gumawa ng isang trigger na may angkop na pangalan | Hindi nakagawa ng anumang trigger |
| Kontrolin ang relay gamit ang mga HTTP trigger | Naikonekta ang dalawang trigger sa IoT Hub at nakontrol nang tama ang relay | Naikonekta ang isang trigger sa IoT Hub at nakontrol nang tama ang relay | Hindi naikonekta ang mga trigger sa IoT Hub |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Pagtatanggi**:
Ang dokumentong ito ay isinalin gamit ang serbisyo ng AI translation na [Co-op Translator](https://github.com/Azure/co-op-translator). Bagama't nagsusumikap kami para sa katumpakan, pakatandaan na ang awtomatikong pagsasalin ay maaaring maglaman ng mga pagkakamali o hindi pagkakatugma. Ang orihinal na dokumento sa orihinal nitong wika ang dapat ituring na pangunahing sanggunian. Para sa mahahalagang impormasyon, inirerekomenda ang propesyonal na pagsasalin ng tao. Hindi kami mananagot sa anumang maling pagkakaintindi o maling interpretasyon na nagmula sa paggamit ng pagsasaling ito.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->