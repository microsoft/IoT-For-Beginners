# Unawain ang wika

![Isang pangkalahatang sketchnote ng araling ito](../../../../../translated_images/tl/lesson-22.6148ea28500d9e00.webp)

> Sketchnote ni [Nitya Narasimhan](https://github.com/nitya). I-click ang larawan para makita ito nang mas malaki.

## Pagsusulit bago ang aralin

[Pagsusulit bago ang aralin](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/43)

## Panimula

Sa nakaraang aralin, ginawa mong teksto ang pananalita. Para magamit ito sa pagprograma ng isang matalinong timer, kailangang maunawaan ng iyong code ang sinabi. Maaari mong ipagpalagay na magsasalita ang user ng isang takdang parirala, gaya ng "Magtakda ng timer na 3 minuto", at suriin ang pariralang iyon para malaman kung gaano katagal dapat ang timer, pero hindi ito gaanong madaling gamitin. Kung sasabihin ng user na "Magtakda ng timer nang 3 minuto", maiintindihan mo o ko ang ibig sabihin nito, pero hindi ito maiintindihan ng iyong code dahil maghihintay ito ng isang takdang parirala.

Dito pumapasok ang pag-unawa sa wika: gumagamit ito ng mga AI model para bigyang-kahulugan ang teksto at ibalik ang mga detalyeng kailangan. Halimbawa, kaya nitong unawain na kailangan ng timer na 3 minuto kapwa sa "Magtakda ng timer na 3 minuto" at "Magtakda ng timer nang 3 minuto".

Sa araling ito, matututuhan mo ang tungkol sa mga modelo ng pag-unawa sa wika, kung paano gawin at sanayin ang mga ito, at kung paano gamitin ang mga ito mula sa iyong code.

Tatalakayin natin sa araling ito ang:

* [Pag-unawa sa wika](#language-understanding)
* [Gumawa ng modelo ng pag-unawa sa wika](#create-a-language-understanding-model)
* [Mga layunin at entidad](#intents-and-entities)
* [Gamitin ang modelo ng pag-unawa sa wika](#use-the-language-understanding-model)

## Pag-unawa sa wika

Gumagamit ang mga tao ng wika sa pakikipag-usap sa loob ng daan-daang libong taon. Nakikipag-usap tayo gamit ang mga salita, tunog, o kilos, at nauunawaan natin ang sinasabi—ang kahulugan ng mga salita, tunog, o kilos, pati na rin ang konteksto ng mga ito. Nauunawaan natin ang sinseridad at panunuya, kaya maaaring mag-iba ang kahulugan ng iisang mga salita depende sa tono ng ating pananalita.

✅ Isipin ang ilan sa mga pag-uusap mo kamakailan. Aling bahagi ng mga pag-uusap na iyon ang mahirap unawain para sa computer dahil kailangan nito ng konteksto?

Ang pag-unawa sa wika, na tinatawag ding pag-unawa sa natural na wika, ay bahagi ng larangan ng artificial intelligence na tinatawag na pagproseso ng natural na wika (o NLP), at tumatalakay ito sa pag-unawa sa binasa at pagsisikap na unawain ang mga detalye ng mga salita o pangungusap. Kung gumagamit ka ng voice assistant gaya ng Alexa o Siri, nakagamit ka na ng mga serbisyo sa pag-unawa sa wika. Ito ang mga AI service na gumagana sa likod ng mga eksena at ginagawang sayawan ng anak kong babae sa sala ang utos na "Alexa, patugtugin ang pinakabagong album ni Taylor Swift".

> 💁 Sa kabila ng lahat ng pag-unlad ng mga computer, malayo pa ang mga ito sa tunay na pag-unawa sa teksto. Kapag tinutukoy natin ang pag-unawa ng mga computer sa wika, hindi natin ibig sabihin ang anumang bagay na kasinghusay ng pakikipag-usap ng tao. Sa halip, ang ibig nating sabihin ay pagkuha ng ilang salita at pagkuha ng mahahalagang detalye mula sa mga ito.

Bilang mga tao, nauunawaan natin ang wika nang hindi na kailangang pag-isipan pa. Kung hihilingin ko sa ibang tao na "patugtugin ang pinakabagong album ni Taylor Swift", likas niyang malalaman ang ibig kong sabihin. Mas mahirap ito para sa computer. Kailangan nitong kunin ang mga salita, na ginawang teksto mula sa pananalita, at tukuyin ang sumusunod na impormasyon:

* Kailangang magpatugtog ng musika
* Ang musika ay mula sa artistang si Taylor Swift
* Ang partikular na musikang tinutukoy ay isang buong album na may maraming track na magkakasunod-sunod
* Maraming album si Taylor Swift, kaya kailangang ayusin ang mga ito ayon sa pagkakasunod-sunod ng petsa at piliin ang pinakabagong nailabas

✅ Mag-isip ng iba pang pangungusap na sinabi mo sa paghiling ng isang bagay, gaya ng pag-order ng kape o paghiling sa isang kapamilya na iabot sa iyo ang isang bagay. Subukang hatiin ang mga ito sa mga piraso ng impormasyong kailangang kunin ng computer para maunawaan ang pangungusap.

Mga AI model ang mga modelo ng pag-unawa sa wika na sinanay upang kumuha ng mga partikular na detalye mula sa wika, at pagkatapos ay sinasanay para sa mga partikular na gawain gamit ang transfer learning, gaya rin ng pagsasanay mo sa isang modelo ng Custom Vision gamit ang maliit na pangkat ng mga larawan. Maaari kang kumuha ng modelo at sanayin ito gamit ang tekstong gusto mong ipaunawa rito.

## Gumawa ng modelo ng pag-unawa sa wika

![Logo ng LUIS](../../../../../translated_images/tl/luis-logo.5cb4f3e88c020ee6.webp)

Makakagawa ka ng mga modelo ng pag-unawa sa wika gamit ang LUIS, isang serbisyo ng Microsoft para sa pag-unawa sa wika na bahagi ng Cognitive Services.

### Gawain - gumawa ng resource para sa paggawa

Para magamit ang LUIS, kailangan mong gumawa ng resource para sa paggawa.

1. Gamitin ang sumusunod na command para gumawa ng resource para sa paggawa sa iyong `smart-timer` resource group:

    ```python
    az cognitiveservices account create --name smart-timer-luis-authoring \
                                        --resource-group smart-timer \
                                        --kind LUIS.Authoring \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    Palitan ang `<location>` ng lokasyong ginamit mo noong ginawa mo ang Resource Group.

    > ⚠️ LUIS isn't available in all regions, so if you get the following error:
    >
    > ```output
    > InvalidApiSetId: The account type 'LUIS.Authoring' is either invalid or unavailable in given region.
    > ```
    >
    > pumili ng ibang rehiyon.

    This will create a free-tier LUIS authoring resource.

### Gawain - gumawa ng app para sa pag-unawa sa wika

1. Buksan ang LUIS portal sa [luis.ai](https://luis.ai?WT.mc_id=academic-17441-jabenn) sa iyong browser, at mag-sign in gamit ang account ding ginamit mo para sa Azure.

1. Sundin ang mga tagubilin sa dialog para piliin ang iyong Azure subscription, pagkatapos ay piliin ang `smart-timer-luis-authoring` resource na kakagawa mo lang.

1. Mula sa listahan ng *mga app para sa pag-uusap* , piliin ang button na **Bagong app** , at itakda ang `smart-timer`Kultura *sa iyong wika.* 💁 May field para sa prediction resource. Maaari kang gumawa ng pangalawang resource para lang sa prediction, pero pinapayagan ng libreng authoring resource ang 1,000 prediction bawat buwan. Dapat ay sapat na ito para sa development, kaya maaari mong iwang blangko ang field na ito.

    > Basahin ang gabay na lalabas pagkatapos mong gawin ang app para maunawaan ang mga hakbang na kailangan mong gawin upang sanayin ang modelo ng pag-unawa sa wika. Isara ang gabay kapag tapos ka na.

1. Mga layunin at entidad

## Nakabatay ang pag-unawa sa wika sa

mga layunin *at* mga entidad *. Ang mga layunin ay tumutukoy sa nais ipahiwatig ng mga salita, gaya ng pagtugtog ng musika, pagtatakda ng timer, o pag-order ng pagkain. Ang mga entidad naman ay tumutukoy sa bagay na tinutukoy ng layunin, gaya ng album, tagal ng timer, o uri ng pagkain. Dapat ay may kahit isang layunin ang bawat pangungusap na binibigyang-kahulugan ng modelo, at maaari rin itong magkaroon ng isa o higit pang entidad.*. Ilang halimbawa:

Pangungusap

| Layunin                                            | Mga entidad           | "Patugtugin ang pinakabagong album ni Taylor Swift"                                   |
| --------------------------------------------------- | ---------------- | ------------------------------------------ |
| magpatugtog ng musika             | *pinakabagong album ni Taylor Swift*     | *"Magtakda ng timer na 3 minuto"*         |
| magtakda ng timer                              | *3 minuto*    | *"Kanselahin ang timer ko"*                                |
| kanselahin ang timer                                   | *Wala* | "Mag-order ng 3 malaking pizza na may pinya at Caesar salad"                                       |
| mag-order ng pagkain | *3 malaking pizza na may pinya*     | *Caesar salad*, *✅ Para sa mga pangungusap na naisip mo kanina, ano ang layunin at ano-ano ang mga entidad sa pangungusap?* |

Para sanayin ang LUIS, itinatakda mo muna ang mga entidad. Maaaring isa itong nakapirming listahan ng mga termino o matutuhan mula sa teksto. Halimbawa, maaari kang magbigay ng nakapirming listahan ng mga pagkaing nasa menu mo, kasama ang mga baryasyon

o kasingkahulugan (ng bawat salita, gaya ng) talong *at* aubergine *bilang mga baryasyon ng* aubergine *. Mayroon ding mga paunang binuong entidad ang LUIS na magagamit, gaya ng mga numero at lokasyon.*. Para sa pagtatakda ng timer, maaari kang gumamit ng isang entidad na gumagamit ng mga paunang binuong entidad ng numero para sa oras, at ng isa pa para sa mga yunit, gaya ng minuto at segundo. Maaaring magkaroon ng maraming baryasyon ang bawat yunit para masaklaw ang mga anyong pang-isahan at pangmaramihan, gaya ng minute at minutes.

Kapag natukoy na ang mga entidad, gagawa ka ng mga layunin. Natututuhan ng modelo ang mga ito batay sa mga halimbawang pangungusap na ibinibigay mo

na kilala bilang mga pahayag (. Halimbawa, para sa layuning)magtakda ng timer *, maaari mong ibigay ang mga sumusunod na pangungusap:* Pagkatapos, sasabihin mo sa LUIS kung aling mga bahagi ng mga pangungusap na ito ang tumutugma sa mga entidad:

* `set a 1 second timer`
* `set a timer for 1 minute and 12 seconds`
* `set a timer for 3 minutes`
* `set a 9 minute 30 second timer`

Ang pangungusap na magtakda ng timer nang 1 minuto at 12 segundo, na hinati sa mga entidad

![Ang pangungusap na](../../../../../translated_images/tl/sentence-as-intent-entities.301401696f992259.webp)

ay may layuning `set a timer for 1 minute and 12 seconds` . Mayroon din itong 2 entidad na may tig-2 halaga: `set timer`oras

|            | yunit | 1 minuto   |
| ---------- | ---: | ------ |
| minuto   | 1    | 12 segundo |
| segundo | 12   | Para makapagsanay ng mahusay na modelo, kailangan mo ng iba't ibang halimbawang pangungusap para masaklaw ang maraming paraan ng paghiling ng isang tao sa iisang bagay. |

💁 Gaya ng anumang AI model, kapag mas marami at mas tumpak ang datos na ginagamit mo sa pagsasanay, mas mahusay ang modelo.

> ✅ Isipin ang iba't ibang paraan ng paghiling mo sa iisang bagay at asahang mauunawaan ito ng isang tao.

Gawain - magdagdag ng mga entidad sa mga modelo ng pag-unawa sa wika

### Para sa timer, kailangan mong magdagdag ng 2 entidad—isa para sa yunit ng oras

minuto o segundo (at isa para sa bilang ng minuto o segundo.)Makakakita ka ng mga tagubilin sa paggamit ng LUIS portal sa dokumentasyong

Quickstart: Bumuo ng app mo sa LUIS portal sa Microsoft docs [.](https://docs.microsoft.com/azure/cognitive-services/luis/luis-get-started-create-app?WT.mc_id=academic-17441-jabenn).

1. Mula sa LUIS portal, piliin ang tab na *Mga Entidad* at idagdag ang paunang binuong entidad na *numero* sa pamamagitan ng pagpili sa button na **Magdagdag ng paunang binuong entidad** at pagkatapos ay pagpili sa *numero* mula sa listahan.

1. Gumawa ng bagong entidad para sa yunit ng oras gamit ang button na **Gumawa** . Pangalanan ang entidad na `time unit` at itakda ang uri nito bilang *Listahan*. Magdagdag ng mga halaga para sa `minute` at `second` sa listahan ng *Mga istandardisadong halaga* , at idagdag ang mga anyong pang-isahan at pangmaramihan sa listahan ng *mga kasingkahulugan* . Pindutin ang `return` pagkatapos idagdag ang bawat kasingkahulugan para maidagdag ito sa listahan.

    | Istandardisadong halaga | Mga kasingkahulugan        |
    | ---------------- | --------------- |
    | minuto           | minuto, mga minuto |
    | segundo           | segundo, mga segundo |

### Gawain - magdagdag ng mga layunin sa mga modelo ng pag-unawa sa wika

1. Mula sa tab na *Mga Layunin* , piliin ang button na **Gumawa** para gumawa ng bagong layunin. Pangalanan ang layuning ito na `set timer`.

1. Sa mga halimbawa, maglagay ng iba't ibang paraan ng pagtatakda ng timer gamit ang minuto, segundo, at pinagsamang minuto at segundo. Halimbawa:

    * `set a 1 second timer`
    * `set a 4 minute timer`
    * `set a four minute six second timer`
    * `set a 9 minute 30 second timer`
    * `set a timer for 1 minute and 12 seconds`
    * `set a timer for 3 minutes`
    * `set a timer for 3 minutes and 1 second`
    * `set a timer for three minutes and one second`
    * `set a timer for 1 minute and 1 second`
    * `set a timer for 30 seconds`
    * `set a timer for 1 second`

    Paghaluin ang mga numerong nakasulat bilang salita at bilang numeral para matutuhan ng modelo na hawakan ang dalawang anyo.

1. Habang ipinapasok mo ang bawat halimbawa, magsisimulang tumukoy ang LUIS ng mga entidad, at sasalungguhitan at lalagyan nito ng label ang mga makita nito.

    ![Mga halimbawang may mga numerong at yunit ng oras na sinalungguhitan ng LUIS](../../../../../translated_images/tl/luis-intent-examples.25716580b2d2723c.webp)

### Gawain - sanayin at subukan ang modelo

1. Kapag na-configure na ang mga entidad at layunin, maaari mong sanayin ang modelo gamit ang button na **Sanayin** sa menu sa itaas. Piliin ang button na ito at dapat ay masanay ang modelo sa loob ng ilang segundo. Magiging kulay abo ang button habang nagsasanay, at muling magagamit kapag tapos na.

1. Piliin ang button na **Subukan** mula sa menu sa itaas para subukan ang modelo ng pag-unawa sa wika. Maglagay ng tekstong gaya ng `set a timer for 5 minutes and 4 seconds` at pindutin ang return. Lalabas ang pangungusap sa kahon sa ilalim ng text box kung saan mo ito inilagay, at sa ibaba nito ay makikita ang *nangungunang layunin*, o ang layuning natukoy na may pinakamataas na posibilidad. Dapat ay `set timer`. Susundan ang pangalan ng layunin ng posibilidad na tama ang natukoy na layunin.

1. Piliin ang opsyong **Siyasatin** para makita ang pagkakahati-hati ng mga resulta. Makikita mo ang layuning may pinakamataas na marka at porsiyento ng posibilidad nito, kasama ang mga listahan ng mga natukoy na entidad.

1. Isara ang panel na *Subukan* kapag tapos ka nang sumubok.

### Gawain - ilathala ang modelo

Para magamit ang modelong ito mula sa code, kailangan mo itong ilathala. Kapag naglalathala mula sa LUIS, maaari kang maglathala sa isang staging environment para sa pagsubok o sa isang product environment para sa ganap na release. Para sa araling ito, sapat na ang staging environment.

1. Mula sa LUIS portal, piliin ang button na **Ilathala** mula sa menu sa itaas.

1. Tiyaking napili ang *Staging slot* , pagkatapos ay piliin ang **Tapos na**. Makakakita ka ng notification kapag nailathala na ang app.

1. Masusubukan mo ito gamit ang curl. Para buuin ang curl command, kailangan mo ng tatlong halaga—ang endpoint, ang application ID (App ID) at isang API key. Maa-access ang mga ito mula sa tab na **PAMAHALAAN** na mapipili mula sa menu sa itaas.

    1. Mula sa seksyong *Mga Setting* , kopyahin ang App ID

    1. Mula sa seksyong *Mga Azure Resource* , piliin ang *Authoring Resource*, at kopyahin ang *Pangunahing Susi* at *Endpoint URL*

1. Patakbuhin ang sumusunod na curl command sa command prompt o terminal mo:

    ```sh
    curl "<endpoint url>/luis/prediction/v3.0/apps/<app id>/slots/staging/predict" \
          --request GET \
          --get \
          --data "subscription-key=<primary key>" \
          --data "verbose=false" \
          --data "show-all-intents=true" \
          --data-urlencode "query=<sentence>"
    ```

    Palitan ang `<endpoint url>` ng Endpoint URL mula sa seksyong *Mga Azure Resource* .

    Replace `<app id>` with the App ID from the *Settings* section.

    Replace `<primary key>` with the Primary Key from the *Azure Resources* section.

    Replace `<sentence>` with the sentence you want to test with.

1. Ang output ng tawag na ito ay isang JSON na dokumentong naglalaman ng mga detalye tungkol sa query, pangunahing intent, at listahan ng mga entity na pinangkat ayon sa uri.

    ```JSON
    {
        "query": "set a timer for 45 minutes and 12 seconds",
        "prediction": {
            "topIntent": "set timer",
            "intents": {
                "set timer": {
                    "score": 0.97031575
                },
                "None": {
                    "score": 0.02205793
                }
            },
            "entities": {
                "number": [
                    45,
                    12
                ],
                "time-unit": [
                    [
                        "minute"
                    ],
                    [
                        "second"
                    ]
                ]
            }
        }
    }
    ```

    Ang JSON sa itaas ay nagmula sa pag-query gamit ang `set a timer for 45 minutes and 12 seconds`:

    * The `set timer` was the top intent with a probability of 97%.
    * Two *number* entities were detected, `45` and `12`.
    * Two *time-unit* entities were detected, `minute` and `second`.

## Gamitin ang modelo ng pag-unawa sa wika

Kapag nailathala na, maaaring tawagin ang LUIS model mula sa code. Sa mga nakaraang aralin, gumamit ka ng IoT Hub para pangasiwaan ang komunikasyon sa mga cloud service, magpadala ng telemetry at tumanggap ng mga command. Asynchronous ito—kapag naipadala na ang telemetry, hindi na naghihintay ng tugon ang code mo, at kung hindi gumagana ang cloud service, hindi mo ito malalaman.

Para sa isang matalinong timer, gusto natin ng agarang tugon para masabi natin sa user na naitakda na ang timer, o maabisuhan siya na hindi available ang mga cloud service. Para magawa ito, direktang tatawag ang IoT device natin sa isang web endpoint sa halip na umasa sa IoT Hub.

Sa halip na tawagan ang LUIS mula sa IoT device, maaari kang gumamit ng serverless code na may ibang uri ng trigger—isang HTTP trigger. Nagbibigay-daan ito sa function app mo na tumanggap at tumugon sa mga REST request. Magiging REST endpoint ang function na ito na matatawag ng device mo.

> 💁 Bagama't maaari mong tawagan ang LUIS nang direkta mula sa IoT device mo, mas mainam na gumamit ng tulad ng serverless code. Sa ganitong paraan, kapag gusto mong palitan ang LUIS app na tinatawagan mo—halimbawa, kapag nagsanay ka ng mas mahusay na modelo o nagsanay ng modelo sa ibang wika—cloud code mo lang ang kailangan mong i-update, sa halip na muling mag-deploy ng code sa posibleng libo-libo o milyon-milyong IoT device.

### Gawain - gumawa ng serverless functions app

1. Gumawa ng Azure Functions app na tinatawag na `smart-timer-trigger`, at buksan ito sa VS Code

1. Magdagdag ng HTTP trigger sa app na ito na tinatawag na `speech-trigger` gamit ang sumusunod na command sa terminal ng VS Code:

    ```sh
    func new --name text-to-timer --template "HTTP trigger"
    ```

    Gagawa ito ng HTTP trigger na tinatawag na `text-to-timer`.

1. Subukan ang HTTP trigger sa pamamagitan ng pagpapatakbo ng functions app. Kapag tumatakbo na ito, makikita mo ang endpoint sa output:

    ```output
    Functions:
    
            text-to-timer: [GET,POST] http://localhost:7071/api/text-to-timer
    ```

    Subukan ito sa pamamagitan ng pagbubukas ng [http://localhost:7071/api/text-to-timer](http://localhost:7071/api/text-to-timer) URL sa browser mo.

    ```output
    This HTTP triggered function executed successfully. Pass a name in the query string or in the request body for a personalized response.
    ```

### Gawain - gamitin ang modelo ng pag-unawa sa wika

1. Available ang SDK para sa LUIS sa pamamagitan ng Pip package. Idagdag ang sumusunod na linya sa `requirements.txt` file para idagdag ang dependency sa package na ito:

    ```sh
    azure-cognitiveservices-language-luis
    ```

1. Tiyaking naka-activate ang virtual environment sa terminal ng VS Code, at patakbuhin ang sumusunod na command para i-install ang mga Pip package:

    ```sh
    pip install -r requirements.txt
    ```

    > 💁 Kung magkaroon ka ng mga error, maaaring kailanganin mong i-upgrade ang pip gamit ang sumusunod na command:
    >
    > ```sh
    > pip install --upgrade pip
    > ```

1. Magdagdag ng mga bagong entry sa `local.settings.json` file para sa LUIS API Key, Endpoint URL, at App ID mo mula sa **MANAGE** tab ng LUIS portal:

    ```JSON
    "LUIS_KEY": "<primary key>",
    "LUIS_ENDPOINT_URL": "<endpoint url>",
    "LUIS_APP_ID": "<app id>"
    ```

    Palitan ang `<endpoint url>` ng Endpoint URL mula sa *Azure Resources* section ng **MANAGE** tab. Ito ang magiging `https://<location>.api.cognitive.microsoft.com/`.

    Replace `<app id>` with the App ID from the *Settings* section of the **MANAGE** tab.

    Replace `<primary key>` with the Primary Key from the *Azure Resources* section of the **MANAGE** tab.

1. Idagdag ang mga sumusunod na import sa `__init__.py` file:

    ```python
    import json
    import os
    from azure.cognitiveservices.language.luis.runtime import LUISRuntimeClient
    from msrest.authentication import CognitiveServicesCredentials
    ```

    Ini-import nito ang ilang system library, gayundin ang mga library para makipag-ugnayan sa LUIS.

1. Burahin ang laman ng `main` method, at idagdag ang sumusunod na code:

    ```python
    luis_key = os.environ['LUIS_KEY']
    endpoint_url = os.environ['LUIS_ENDPOINT_URL']
    app_id = os.environ['LUIS_APP_ID']
    
    credentials = CognitiveServicesCredentials(luis_key)
    client = LUISRuntimeClient(endpoint=endpoint_url, credentials=credentials)
    ```

    Nilo-load nito ang mga value na idinagdag mo sa `local.settings.json` file para sa LUIS app mo, gumagawa ng credentials object gamit ang API key mo, at pagkatapos ay gumagawa ng LUIS client object para makipag-ugnayan sa LUIS app mo.

1. Tatawagin ang HTTP trigger na ito at ipapasa rito bilang JSON ang tekstong kailangang unawain, kung saan nasa property na tinatawag na `text`ang teksto. Kinukuha ng sumusunod na code ang value mula sa body ng HTTP request at itinatala ito sa console. Idagdag ang code na ito sa `main` function:

    ```python
    req_body = req.get_json()
    text = req_body['text']
    logging.info(f'Request - {text}')
    ```

1. Humihiling ng mga prediction mula sa LUIS sa pamamagitan ng pagpapadala ng prediction request—isang JSON na dokumentong naglalaman ng tekstong huhulaan. Gawin ito gamit ang sumusunod na code:

    ```python
    prediction_request = { 'query' : text }
    ```

1. Pagkatapos ay maipapadala ang request na ito sa LUIS, gamit ang staging slot kung saan inilathala ang app mo:

    ```python
    prediction_response = client.prediction.get_slot_prediction(app_id, 'Staging', prediction_request)
    ```

1. Naglalaman ang prediction response ng pangunahing intent—ang intent na may pinakamataas na prediction score—kasama ang mga entity. Kung ang pangunahing intent ay `set timer`, maaaring basahin ang mga entity para makuha ang tagal na kailangan para sa timer:

    ```python
    if prediction_response.prediction.top_intent == 'set timer':
        numbers = prediction_response.prediction.entities['number']
        time_units = prediction_response.prediction.entities['time unit']
        total_seconds = 0
    ```

    Ang `number` mga entity ay magiging hanay ng mga numero. Halimbawa, kung sinabi mong *"Magtakda ng timer na apat na minuto at 17 segundo."*, ang `number` hanay ay maglalaman ng 2 integer—4 at 17.

    The `time unit` entities will be an array of arrays of strings, with each time unit as an array of strings inside the array. For example, if you said *"Set a four minute 17 second timer."*, then the `time unit` array will contain 2 arrays with single values each - `['minute']` and `['second']`.

    The JSON version of these entities for *"Set a four minute 17 second timer."* is:

    ```json
    {
        "number": [4, 17],
        "time unit": [
            ["minute"],
            ["second"]
        ]
    }
    ```

    Tinutukoy rin ng code na ito ang kabuuang oras ng timer sa segundo. Kukuhanin ang halaga nito mula sa mga value ng mga entity.

1. Hindi magkakaugnay ang mga entity, pero maaari tayong gumawa ng ilang palagay tungkol sa mga ito. Lalabas ang mga ito ayon sa pagkakasabi, kaya magagamit ang posisyon sa hanay para matukoy kung aling numero ang tumutugma sa bawat yunit ng oras. Halimbawa:

    * *"Magtakda ng timer na 30 segundo"* — iisa ang numerong laman nito, `30`, at iisa ang yunit ng oras, `second` kaya tutugma ang nag-iisang numero sa nag-iisang yunit ng oras.
    * *"Magtakda ng timer na 2 minuto at 30 segundo"* — dalawang numero ang laman nito, `2` at `30`, at dalawang yunit ng oras, `minute` at `second` kaya para sa unang yunit ng oras ang unang numero (2 minuto), at para sa ikalawang yunit ng oras ang ikalawang numero (30 segundo).

    Kinukuha ng sumusunod na code ang bilang ng mga item sa mga entity ng numero, at ginagamit ito para kunin ang unang item mula sa bawat hanay, pagkatapos ay ang ikalawa, at iba pa. Idagdag ito sa loob ng `if` block.

    ```python
    for i in range(0, len(numbers)):
        number = numbers[i]
        time_unit = time_units[i][0]
    ```

    Para sa *"Magtakda ng timer na apat na minuto at 17 segundo."*, dalawang beses itong iikot, na magbibigay ng mga sumusunod na value:

    | loop count | `number` | `time_unit` |
    | ---------: | -------: | ----------- |
    | 0          | 4        | minute      |
    | 1          | 17       | second      |

1. Sa loob ng loop na ito, gamitin ang numero at yunit ng oras para kalkulahin ang kabuuang oras ng timer, magdagdag ng 60 segundo para sa bawat minuto, at idagdag ang bilang ng mga segundo para sa anumang segundo.

    ```python
    if time_unit == 'minute':
        total_seconds += number * 60
    else:
        total_seconds += number
    ```

1. Sa labas ng loop na ito para sa mga entity, itala ang kabuuang oras ng timer:

    ```python
    logging.info(f'Timer required for {total_seconds} seconds')
    ```

1. Kailangang ibalik ng function ang bilang ng mga segundo bilang HTTP response. Sa dulo ng `if` block, idagdag ang sumusunod:

    ```python
    payload = {
        'seconds': total_seconds
    }
    return func.HttpResponse(json.dumps(payload), status_code=200)
    ```

    Gumagawa ang code na ito ng payload na naglalaman ng kabuuang bilang ng mga segundo para sa timer, kino-convert ito sa JSON string, at ibinabalik ito bilang HTTP result na may status code na 200, na nangangahulugang matagumpay ang tawag.

1. Panghuli, sa labas ng `if` block, pangasiwaan ang sitwasyong hindi nakilala ang intent sa pamamagitan ng pagbabalik ng error code:

    ```python
    return func.HttpResponse(status_code=404)
    ```

    Ang 404 ang status code para sa *hindi nahanap*.

1. Patakbuhin ang function app at subukan ito gamit ang curl.

    ```sh
    curl --request POST 'http://localhost:7071/api/text-to-timer' \
         --header 'Content-Type: application/json' \
         --include \
         --data '{"text":"<text>"}'
    ```

    Palitan ang `<text>` ng teksto ng request mo, halimbawa `set a 2 minutes 27 second timer`.

    You will see the following output from the functions app:

    ```output
    Functions:

            text-to-timer: [GET,POST] http://localhost:7071/api/text-to-timer
    
    For detailed output, run func with --verbose flag.
    [2021-06-26T19:45:14.502Z] Worker process started and initialized.
    [2021-06-26T19:45:19.338Z] Host lock lease acquired by instance ID '000000000000000000000000951CAE4E'.
    [2021-06-26T19:45:52.059Z] Executing 'Functions.text-to-timer' (Reason='This function was programmatically called via the host APIs.', Id=f68bfb90-30e4-47a5-99da-126b66218e81)
    [2021-06-26T19:45:53.577Z] Timer required for 147 seconds
    [2021-06-26T19:45:53.746Z] Executed 'Functions.text-to-timer' (Succeeded, Id=f68bfb90-30e4-47a5-99da-126b66218e81, Duration=1750ms)
    ```

    Ibabalik ng tawag sa curl ang sumusunod:

    ```output
    HTTP/1.1 200 OK
    Date: Tue, 29 Jun 2021 01:14:11 GMT
    Content-Type: text/plain; charset=utf-8
    Server: Kestrel
    Transfer-Encoding: chunked
    
    {"seconds": 147}
    ```

    Nasa `"seconds"` value ang bilang ng mga segundo para sa timer.

> 💁 Makikita mo ang code na ito sa [code/functions](../../../../../6-consumer/lessons/2-language-understanding/code/functions) folder.

### Gawain - gawing available ang function mo para sa IoT device mo

1. Para matawag ng IoT device mo ang REST endpoint mo, kakailanganin nitong malaman ang URL. Noong binuksan mo ito kanina, ginamit mo ang `localhost`, na isang shortcut para ma-access ang mga REST endpoint sa lokal na makina mo. Para ma-access ito ng IoT device mo, kailangan mo itong ilathala sa cloud o kunin ang IP address mo para ma-access ito nang lokal.

    > ⚠️ Kung gumagamit ka ng Wio Terminal, mas madaling patakbuhin nang lokal ang function app dahil nakadepende ito sa mga library na pumipigil sa pag-deploy ng function app sa paraang ginawa mo noon. Patakbuhin nang lokal ang function app at i-access ito gamit ang IP address ng computer mo. Kung gusto mo itong i-deploy sa cloud, magbibigay ng impormasyon sa susunod na aralin kung paano ito gawin.

    * I-publish ang Functions app—sundin ang mga tagubilin sa mga naunang aralin para i-publish ang functions app mo sa cloud. Kapag nailathala na, magiging ganito ang URL `https://<APP_NAME>.azurewebsites.net/api/text-to-timer`, kung saan `<APP_NAME>` ang magiging pangalan ng functions app mo. Tiyakin ding i-publish ang mga lokal mong setting.

      Kapag gumagamit ng mga HTTP trigger, naka-secure ang mga ito bilang default gamit ang function app key. Para makuha ang key na ito, patakbuhin ang sumusunod na command:

      ```sh
      az functionapp keys list --resource-group smart-timer \
                               --name <APP_NAME>                               
      ```

      Kopyahin ang value ng `default` entry mula sa `functionKeys` section.

      ```output
      {
        "functionKeys": {
          "default": "sQO1LQaeK9N1qYD6SXeb/TctCmwQEkToLJU6Dw8TthNeUH8VA45hlA=="
        },
        "masterKey": "RSKOAIlyvvQEQt9dfpabJT018scaLpQu9p1poHIMCxx5LYrIQZyQ/g==",
        "systemKeys": {}
      }
      ```

      Kailangang idagdag ang key na ito bilang query parameter sa URL, kaya magiging ganito ang pinal na URL `https://<APP_NAME>.azurewebsites.net/api/text-to-timer?code=<FUNCTION_KEY>`, kung saan `<APP_NAME>` ang magiging pangalan ng functions app mo, at  `<FUNCTION_KEY>` ang magiging default function key mo.

      > 💁 You can change the type of authorization of the HTTP trigger using `authlevel` setting in the `function.json` file. You can read more about this in the [configuration section of the Azure Functions HTTP trigger documentation on Microsoft docs](https://docs.microsoft.com/azure/azure-functions/functions-bindings-http-webhook-trigger?WT.mc_id=academic-17441-jabenn&tabs=python#configuration).

    * Run the functions app locally, and access using the IP address - you can get the IP address of your computer on your local network, and use that to build the URL.

      Find your IP address:

      * On Windows 10, follow the [find your IP address guide](https://support.microsoft.com/windows/find-your-ip-address-f21a9bbc-c582-55cd-35e0-73431160a1b9?WT.mc_id=academic-17441-jabenn)
      * On macOS, follow the [how to find you IP address on a Mac guide](https://www.hellotech.com/guide/for/how-to-find-ip-address-on-mac)
      * On linux, follow the section on finding your private IP address in the [how to find your IP address in Linux guide](https://opensource.com/article/18/5/how-find-ip-address-linux)

      Once you have your IP address, you will able to access the function at `http://<IP_ADDRESS>:7071/api/text-to-timer`, where `<IP_ADDRESS>` will be your IP address, for example `http://192.168.1.10:7071/api/text-to-timer`.

      > 💁 Not that this uses port 7071, so after the IP address you will need to have `:7071`.

      > 💁 This will only work if your IoT device is on the same network as your computer.

1. Subukan ang endpoint sa pamamagitan ng pag-access dito gamit ang curl.

---

## 🚀 Hamon

Maraming paraan para hilingin ang parehong bagay, gaya ng pagtatakda ng timer. Mag-isip ng iba't ibang paraan para gawin ito at gamitin ang mga ito bilang mga halimbawa sa iyong LUIS app. Subukan ang mga ito para makita kung gaano kahusay pangasiwaan ng iyong modelo ang iba't ibang paraan ng paghiling ng timer.

## Pagsusulit pagkatapos ng lektura

[Pagsusulit pagkatapos ng lektura](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/44)

## Pagrepaso at Sariling Pag-aaral

* Magbasa pa tungkol sa LUIS at sa mga kakayahan nito sa [Pag-unawa sa Wika (LUIS) pahina ng dokumentasyon sa Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/luis/?WT.mc_id=academic-17441-jabenn)
* Magbasa pa tungkol sa pag-unawa sa wika sa [pahina ng pag-unawa sa natural na wika sa Wikipedia](https://wikipedia.org/wiki/Natural-language_understanding)
* Magbasa pa tungkol sa mga HTTP trigger sa [dokumentasyon ng Azure Functions HTTP trigger sa Microsoft docs](https://docs.microsoft.com/azure/azure-functions/functions-bindings-http-webhook-trigger?WT.mc_id=academic-17441-jabenn&tabs=python)

## Takdang-Aralin

[Kanselahin ang timer](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Pagtatanggi**:
Ang dokumentong ito ay isinalin gamit ang serbisyo ng AI translation na [Co-op Translator](https://github.com/Azure/co-op-translator). Bagama't nagsusumikap kami para sa katumpakan, pakatandaan na ang awtomatikong pagsasalin ay maaaring maglaman ng mga pagkakamali o hindi pagkakatugma. Ang orihinal na dokumento sa orihinal nitong wika ang dapat ituring na pangunahing sanggunian. Para sa mahahalagang impormasyon, inirerekomenda ang propesyonal na pagsasalin ng tao. Hindi kami mananagot sa anumang maling pagkakaintindi o maling interpretasyon na nagmula sa paggamit ng pagsasaling ito.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->