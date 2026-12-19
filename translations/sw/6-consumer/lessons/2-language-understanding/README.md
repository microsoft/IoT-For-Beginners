# Elewa lugha

![Muhtasari wa somo hili kwa sketchnote](../../../../../translated_images/sw/lesson-22.6148ea28500d9e00.webp)

> Sketchnote ya [Nitya Narasimhan](https://github.com/nitya). Bofya picha ili kuona toleo kubwa zaidi.

## Jaribio la kabla ya somo

[Jaribio la kabla ya somo](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/43)

## Utangulizi

Katika somo lililopita, ulibadilisha matamshi kuwa maandishi. Ili kutumia matokeo hayo kupanga programu ya kipima muda mahiri, msimbo wako utahitaji kuelewa kilichosemwa. Unaweza kudhani kwamba mtumiaji atasema kishazi kisichobadilika, kama vile "Weka kipima muda cha dakika 3", kisha kuchanganua kishazi hicho ili kupata muda ambao kipima muda kinapaswa kuwekwa. Lakini hii si rahisi sana kwa mtumiaji. Mtumiaji akisema "Weka kipima muda kwa dakika 3", wewe au mimi tutaelewa anachomaanisha, lakini msimbo wako hautaelewa; utakuwa unatarajia kishazi kisichobadilika.

Hapa ndipo uelewaji wa lugha unahusika: hutumia miundo ya AI kutafsiri maandishi na kutoa maelezo yanayohitajika. Kwa mfano, inaweza kuchukua kauli zote mbili, "Weka kipima muda cha dakika 3" na "Weka kipima muda kwa dakika 3", na kuelewa kwamba kipima muda kinahitajika kwa dakika 3.

Katika somo hili utajifunza kuhusu miundo ya uelewaji wa lugha, jinsi ya kuiunda, kuifundisha na kuitumia katika msimbo wako.

Katika somo hili tutashughulikia:

* [Uelewaji wa lugha](#language-understanding)
* [Kuunda modeli ya uelewaji wa lugha](#create-a-language-understanding-model)
* [Madhumuni na entiti](#intents-and-entities)
* [Kutumia modeli ya uelewaji wa lugha](#use-the-language-understanding-model)

## Uelewaji wa lugha

Binadamu wametumia lugha kuwasiliana kwa mamia ya maelfu ya miaka. Tunawasiliana kwa maneno, sauti au vitendo, na kuelewa kinachosemwa—maana ya maneno, sauti au vitendo, na pia muktadha wake. Tunaelewa unyoofu na kejeli, hivyo maneno yaleyale yanaweza kumaanisha mambo tofauti kulingana na toni ya sauti yetu.

✅ Fikiria baadhi ya mazungumzo uliyokuwa nayo hivi karibuni. Ni sehemu gani ya mazungumzo hayo ambayo ingekuwa vigumu kwa kompyuta kuelewa kwa sababu inahitaji muktadha?

Uelewaji wa lugha, unaoitwa pia uelewaji wa lugha asilia, ni sehemu ya taaluma ya akili bandia inayoitwa uchakataji wa lugha asilia (au NLP), na hushughulikia ufahamu wa kusoma, kwa kujaribu kuelewa maelezo ya maneno au sentensi. Ikiwa unatumia msaidizi wa sauti kama Alexa au Siri, umetumia huduma za uelewaji wa lugha. Hizi ni huduma za AI zinazofanya kazi chinichini na kubadilisha kauli kama "Alexa, cheza albamu ya hivi karibuni ya Taylor Swift" kuwa binti yangu akicheza sebuleni kwa nyimbo anazozipenda.

> 💁 Licha ya maendeleo yote ambayo kompyuta zimepata, bado zina safari ndefu kabla ya kuelewa maandishi kikamilifu. Tunaporejelea uelewaji wa lugha katika kompyuta, hatumaanishi chochote kilicho karibu na mawasiliano ya binadamu. Badala yake, tunamaanisha kuchukua baadhi ya maneno na kutoa maelezo muhimu.

Kama binadamu, tunaelewa lugha bila kufikiria sana. Nikimwomba binadamu mwingine "acheze albamu ya hivi karibuni ya Taylor Swift", angejua mara moja nilichomaanisha. Kwa kompyuta, hili ni gumu zaidi. Ingehitaji kuchukua maneno yaliyobadilishwa kutoka matamshi kuwa maandishi na kubaini vipande vifuatavyo vya taarifa:

* Muziki unahitaji kuchezwa
* Muziki huo ni wa msanii Taylor Swift
* Muziki husika ni albamu nzima yenye nyimbo nyingi kwa mpangilio
* Taylor Swift ana albamu nyingi, kwa hiyo zinahitaji kupangwa kwa mpangilio wa tarehe na albamu iliyochapishwa hivi karibuni ndiyo inayohitajika

✅ Fikiria sentensi nyingine ulizotumia ulipotoa maombi, kama vile kuagiza kahawa au kumwomba mwanafamilia akupitishe kitu. Jaribu kuzivunja katika vipande vya taarifa ambavyo kompyuta ingehitaji kutoa ili kuelewa sentensi.

Miundo ya uelewaji wa lugha ni miundo ya AI iliyofunzwa kutoa maelezo fulani kutoka kwenye lugha, kisha hufunzwa kwa kazi maalum kwa kutumia ujifunzaji wa uhamishaji, kwa njia ileile uliyoifundisha modeli ya Custom Vision kwa kutumia seti ndogo ya picha. Unaweza kuchukua modeli, kisha kuifundisha kwa kutumia maandishi unayotaka ielewe.

## Kuunda modeli ya uelewaji wa lugha

![Nembo ya LUIS](../../../../../translated_images/sw/luis-logo.5cb4f3e88c020ee6.webp)

Unaweza kuunda miundo ya uelewaji wa lugha kwa kutumia LUIS, huduma ya uelewaji wa lugha kutoka Microsoft ambayo ni sehemu ya Cognitive Services.

### Kazi - kuunda rasilimali ya uandishi

Ili kutumia LUIS, unahitaji kuunda rasilimali ya uandishi.

1. Tumia amri ifuatayo ili kuunda rasilimali ya uandishi katika `smart-timer` kikundi chako cha rasilimali:

    ```python
    az cognitiveservices account create --name smart-timer-luis-authoring \
                                        --resource-group smart-timer \
                                        --kind LUIS.Authoring \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    Badilisha `<location>` na eneo ulilotumia ulipounda Kikundi cha Rasilimali.

    > ⚠️ LUIS isn't available in all regions, so if you get the following error:
    >
    > ```output
    > InvalidApiSetId: The account type 'LUIS.Authoring' is either invalid or unavailable in given region.
    > ```
    >
    > chagua eneo tofauti.

    This will create a free-tier LUIS authoring resource.

### Kazi - kuunda programu ya uelewaji wa lugha

1. Fungua tovuti ya LUIS katika [luis.ai](https://luis.ai?WT.mc_id=academic-17441-jabenn) kwenye kivinjari chako, na uingie kwa kutumia akaunti ileile uliyokuwa ukitumia kwa Azure.

1. Fuata maagizo kwenye kisanduku cha mazungumzo ili kuchagua usajili wako wa Azure, kisha uchague `smart-timer-luis-authoring` rasilimali uliyounda hivi punde.

1. Kutoka kwenye orodha ya *Conversation apps* , chagua kitufe cha **New app** ili kuunda programu mpya. Ipe programu mpya jina `smart-timer`, na uweke *Culture* kuwa lugha yako.

    > 💁 Kuna sehemu ya rasilimali ya utabiri. Unaweza kuunda rasilimali ya pili kwa ajili ya utabiri pekee, lakini rasilimali ya uandishi isiyolipishwa inaruhusu utabiri 1,000 kwa mwezi, ambao unapaswa kutosha kwa uundaji. Kwa hiyo unaweza kuiacha sehemu hii wazi.

1. Soma mwongozo unaoonekana baada ya kuunda programu ili kuelewa hatua unazohitaji kuchukua ili kufundisha modeli ya uelewaji wa lugha. Funga mwongozo huu ukimaliza.

## Madhumuni na entiti

Uelewaji wa lugha hutegemea *madhumuni* na *entiti*. Madhumuni ni kile ambacho maneno yanalenga kufanya, kwa mfano kucheza muziki, kuweka kipima muda au kuagiza chakula. Entiti ni kile ambacho kusudi hilo linarejelea, kama vile albamu, muda wa kipima muda au aina ya chakula. Kila sentensi inayotafsiriwa na modeli inapaswa kuwa na angalau kusudi moja, na inaweza kuwa na entiti moja au zaidi.

Baadhi ya mifano:

| Sentensi                                            | Kusudi           | Entiti                                   |
| --------------------------------------------------- | ---------------- | ------------------------------------------ |
| "Cheza albamu ya hivi karibuni ya Taylor Swift"             | *cheza muziki*     | *albamu ya hivi karibuni ya Taylor Swift*         |
| "Weka kipima muda cha dakika 3"                              | *weka kipima muda*    | *dakika 3*                                |
| "Ghairi kipima muda changu"                                   | *ghairi kipima muda* | Hakuna                                       |
| "Agiza pizza 3 kubwa za nanasi na saladi ya caesar" | *agiza chakula*     | *pizza 3 kubwa za nanasi*, *saladi ya caesar* |

✅ Kwa sentensi ulizofikiria awali, kusudi na entiti zozote za sentensi hizo zingekuwa zipi?

Ili kuifundisha LUIS, kwanza unaweka entiti. Hizi zinaweza kuwa orodha isiyobadilika ya istilahi, au kujifunza kutokana na maandishi. Kwa mfano, unaweza kutoa orodha isiyobadilika ya vyakula vinavyopatikana kwenye menyu yako, pamoja na vibadala (au visawe) vya kila neno, kama vile *bilinganya* na *aubergine* kama vibadala vya *aubergine*. LUIS pia ina entiti zilizoundwa mapema ambazo zinaweza kutumika, kama vile nambari na maeneo.

Kwa kuweka kipima muda, unaweza kuwa na entiti moja inayotumia entiti za nambari zilizoundwa mapema kwa muda, na nyingine ya vipimo vya muda, kama vile dakika na sekunde. Kila kipimo kinaweza kuwa na vibadala vingi ili kujumuisha umbo la umoja na wingi—kama vile dakika na dakika.

Baada ya kufafanua entiti, unatengeneza madhumuni. Modeli hujifunza haya kutokana na sentensi za mfano unazotoa (zinazojulikana kama matamshi). Kwa mfano, kwa kusudi la *weka kipima muda* , unaweza kutoa sentensi zifuatazo:

* `set a 1 second timer`
* `set a timer for 1 minute and 12 seconds`
* `set a timer for 3 minutes`
* `set a 9 minute 30 second timer`

Kisha unaieleza LUIS ni sehemu zipi za sentensi hizi zinazolingana na entiti:

![Sentensi ya kuweka kipima muda kwa dakika 1 na sekunde 12, iliyogawanywa katika entiti](../../../../../translated_images/sw/sentence-as-intent-entities.301401696f992259.webp)

Sentensi `set a timer for 1 minute and 12 seconds` ina kusudi la `set timer`. Pia ina entiti 2, kila moja ikiwa na thamani 2:

|            | muda | kipimo   |
| ---------- | ---: | ------ |
| dakika 1   | 1    | dakika |
| sekunde 12 | 12   | sekunde |

Ili kufundisha modeli nzuri, unahitaji sentensi mbalimbali za mfano zinazojumuisha njia nyingi tofauti ambazo mtu anaweza kutumia kuulizia jambo lilelile.

> 💁 Kama ilivyo kwa modeli yoyote ya AI, kadiri data unayotumia kufundishia inavyokuwa nyingi na sahihi zaidi, ndivyo modeli inavyokuwa bora zaidi.

✅ Fikiria njia tofauti unazoweza kutumia kuulizia jambo lilelile na kutarajia binadamu alielewe.

### Kazi - kuongeza entiti kwenye miundo ya uelewaji wa lugha

Kwa kipima muda, unahitaji kuongeza entiti 2—moja ya kipimo cha muda (dakika au sekunde), na nyingine ya idadi ya dakika au sekunde.

Unaweza kupata maagizo ya kutumia tovuti ya LUIS katika [Mwanzo wa haraka: Jenga programu yako katika nyaraka za tovuti ya LUIS kwenye Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/luis/luis-get-started-create-app?WT.mc_id=academic-17441-jabenn).

1. Kutoka kwenye tovuti ya LUIS, chagua kichupo cha *Entities* na uongeze entiti iliyoundwa mapema ya *nambari* kwa kuchagua kitufe cha **Add prebuilt entity** , kisha uchague *nambari* kutoka kwenye orodha.

1. Unda entiti mpya ya kipimo cha muda kwa kutumia kitufe cha **Create** . Ipe entiti jina `time unit` na uweke aina kuwa *List*. Ongeza thamani za `minute` na `second` kwenye orodha ya *Normalized values* , kisha ongeza maumbo ya umoja na wingi kwenye orodha ya *synonyms* . Bonyeza `return` baada ya kuongeza kila kisawe ili kukiongeza kwenye orodha.

    | Thamani iliyosawazishwa | Visawe        |
    | ---------------- | --------------- |
    | dakika           | dakika, dakika |
    | sekunde           | sekunde, sekunde |

### Kazi - kuongeza madhumuni kwenye miundo ya uelewaji wa lugha

1. Kutoka kwenye kichupo cha *Intents* , chagua kitufe cha **Create** ili kuunda kusudi jipya. Lipe kusudi hili jina `set timer`.

1. Katika mifano, weka njia tofauti za kuweka kipima muda kwa kutumia dakika, sekunde, na dakika na sekunde kwa pamoja. Mifano inaweza kuwa:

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

    Changanya nambari zilizoandikwa kwa maneno na zile za tarakimu ili modeli ijifunze kushughulikia aina zote mbili.

1. Unapoingiza kila mfano, LUIS itaanza kutambua entiti, na itapigia mstari na kuweka lebo kwenye zozote itakazopata.

    ![Mifano yenye nambari na vipimo vya muda vilivyopigiwa mstari na LUIS](../../../../../translated_images/sw/luis-intent-examples.25716580b2d2723c.webp)

### Kazi - kufundisha na kupima modeli

1. Baada ya kusanidi entiti na madhumuni, unaweza kuifundisha modeli kwa kutumia kitufe cha **Train** kilicho kwenye menyu ya juu. Chagua kitufe hiki, na modeli inapaswa kufundishika ndani ya sekunde chache. Kitufe kitakuwa kijivu wakati wa mafunzo, na kitawezeshwa tena yakikamilika.

1. Chagua kitufe cha **Test** kutoka kwenye menyu ya juu ili kupima modeli ya uelewaji wa lugha. Ingiza maandishi kama vile `set a timer for 5 minutes and 4 seconds` kisha bonyeza return. Sentensi itaonekana kwenye kisanduku chini ya kisanduku cha maandishi ulichokiandikia, na chini yake kutakuwa na *kusudi kuu*, au kusudi lililotambuliwa lenye uwezekano mkubwa zaidi. Hili linapaswa kuwa `set timer`. Jina la kusudi litafuatwa na uwezekano kwamba kusudi lililotambuliwa ndilo sahihi.

1. Chagua chaguo la **Inspect** ili kuona uchanganuzi wa matokeo. Utaona kusudi lenye alama ya juu zaidi na asilimia yake ya uwezekano, pamoja na orodha za entiti zilizotambuliwa.

1. Funga kidirisha cha *Test* ukimaliza kupima.

### Kazi - kuchapisha modeli

Ili kutumia modeli hii kwenye msimbo, unahitaji kuichapisha. Unapochapisha kutoka LUIS, unaweza kuichapisha kwenye mazingira ya majaribio au mazingira ya uzalishaji kwa ajili ya toleo kamili. Katika somo hili, mazingira ya majaribio yanatosha.

1. Kutoka kwenye tovuti ya LUIS, chagua kitufe cha **Publish** kwenye menyu ya juu.

1. Hakikisha kwamba *Staging slot* imechaguliwa, kisha uchague **Done**. Utaona arifa programu itakapochapishwa.

1. Unaweza kupima hili kwa kutumia curl. Ili kuunda amri ya curl, unahitaji thamani tatu—endpoint, kitambulisho cha programu (App ID) na ufunguo wa API. Unaweza kuzipata kutoka kwenye kichupo cha **MANAGE** kinachoweza kuchaguliwa kwenye menyu ya juu.

    1. Kutoka kwenye sehemu ya *Settings* , nakili App ID

    1. Kutoka kwenye sehemu ya *Azure Resources* , chagua *Authoring Resource*, na unakili *Primary Key* na *Endpoint URL*

1. Tekeleza amri ifuatayo ya curl kwenye kidokezo cha amri au terminal yako:

    ```sh
    curl "<endpoint url>/luis/prediction/v3.0/apps/<app id>/slots/staging/predict" \
          --request GET \
          --get \
          --data "subscription-key=<primary key>" \
          --data "verbose=false" \
          --data "show-all-intents=true" \
          --data-urlencode "query=<sentence>"
    ```

    Badilisha `<endpoint url>` na Endpoint URL kutoka kwenye sehemu ya *Azure Resources* .

    Replace `<app id>` with the App ID from the *Settings* section.

    Replace `<primary key>` with the Primary Key from the *Azure Resources* section.

    Replace `<sentence>` with the sentence you want to test with.

1. Matokeo ya mwito huu yatakuwa hati ya JSON inayoeleza swali, nia kuu, na orodha ya huluki zilizopangwa kulingana na aina.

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

    JSON iliyo hapo juu ilitokana na kuuliza kwa kutumia `set a timer for 45 minutes and 12 seconds`:

    * The `set timer` was the top intent with a probability of 97%.
    * Two *number* entities were detected, `45` and `12`.
    * Two *time-unit* entities were detected, `minute` and `second`.

## Tumia modeli ya uelewaji wa lugha

Baada ya kuchapishwa, modeli ya LUIS inaweza kuitwa kutoka kwenye msimbo. Katika masomo yaliyotangulia, umetumia IoT Hub kushughulikia mawasiliano na huduma za wingu, kutuma data ya telemetry na kusikiliza amri. Huu ni mchakato usio sawia kabisa—baada ya data ya telemetry kutumwa, msimbo wako hausubiri jibu, na huduma ya wingu ikiwa haifanyi kazi, hutajua.

Kwa kipima muda mahiri, tunataka jibu mara moja, ili tuweze kumwambia mtumiaji kuwa kipima muda kimewekwa, au kumjulisha kuwa huduma za wingu hazipatikani. Ili kufanya hivyo, kifaa chetu cha IoT kitaita moja kwa moja mwisho wa wavuti, badala ya kutegemea IoT Hub.

Badala ya kuita LUIS kutoka kwenye kifaa cha IoT, unaweza kutumia msimbo usiohitaji seva wenye aina tofauti ya kichochezi—kichochezi cha HTTP. Hii huruhusu programu yako ya utendaji kusikiliza maombi ya REST na kuyajibu. Utendaji huu utakuwa mwisho wa REST ambao kifaa chako kinaweza kuuita.

> 💁 Ingawa unaweza kuita LUIS moja kwa moja kutoka kwenye kifaa chako cha IoT, ni bora kutumia kitu kama msimbo usiohitaji seva. Kwa njia hii, unapotaka kubadilisha programu ya LUIS unayoita, kwa mfano unapofunza modeli bora zaidi au kufunza modeli katika lugha tofauti, utahitaji tu kusasisha msimbo wako wa wingu, badala ya kusambaza upya msimbo kwenye maelfu au mamilioni ya vifaa vya IoT vinavyoweza kuwepo.

### Kazi - unda programu ya utendaji isiyohitaji seva

1. Unda programu ya Azure Functions inayoitwa `smart-timer-trigger`, na uifungue katika VS Code

1. Ongeza kichochezi cha HTTP kwenye programu hii kiitwacho `speech-trigger` kwa kutumia amri ifuatayo ndani ya terminal ya VS Code:

    ```sh
    func new --name text-to-timer --template "HTTP trigger"
    ```

    Hii itaunda kichochezi cha HTTP kiitwacho `text-to-timer`.

1. Jaribu kichochezi cha HTTP kwa kuendesha programu ya functions. Inapoendesha, utaona mwisho ukiwa umeorodheshwa kwenye matokeo:

    ```output
    Functions:
    
            text-to-timer: [GET,POST] http://localhost:7071/api/text-to-timer
    ```

    Jaribu hili kwa kufungua [http://localhost:7071/api/text-to-timer](http://localhost:7071/api/text-to-timer) URL katika kivinjari chako.

    ```output
    This HTTP triggered function executed successfully. Pass a name in the query string or in the request body for a personalized response.
    ```

### Kazi - tumia modeli ya uelewaji wa lugha

1. SDK ya LUIS inapatikana kupitia kifurushi cha Pip. Ongeza mstari ufuatao kwenye `requirements.txt` faili ili kuongeza utegemezi wa kifurushi hiki:

    ```sh
    azure-cognitiveservices-language-luis
    ```

1. Hakikisha terminal ya VS Code imewasha mazingira pepe, kisha endesha amri ifuatayo ili kusakinisha vifurushi vya Pip:

    ```sh
    pip install -r requirements.txt
    ```

    > 💁 Ukipata hitilafu, huenda ukahitaji kusasisha pip kwa kutumia amri ifuatayo:
    >
    > ```sh
    > pip install --upgrade pip
    > ```

1. Ongeza maingizo mapya kwenye `local.settings.json` faili kwa ajili ya Ufunguo wa API wa LUIS, URL ya Endpoint, na App ID kutoka kwenye kichupo cha **MANAGE** cha tovuti ya LUIS:

    ```JSON
    "LUIS_KEY": "<primary key>",
    "LUIS_ENDPOINT_URL": "<endpoint url>",
    "LUIS_APP_ID": "<app id>"
    ```

    Badilisha `<endpoint url>` kwa URL ya Endpoint kutoka kwenye sehemu ya *Azure Resources* ya **MANAGE** kichupo. Hii itakuwa `https://<location>.api.cognitive.microsoft.com/`.

    Replace `<app id>` with the App ID from the *Settings* section of the **MANAGE** tab.

    Replace `<primary key>` with the Primary Key from the *Azure Resources* section of the **MANAGE** tab.

1. Ongeza uingizaji ufuatao kwenye `__init__.py` faili:

    ```python
    import json
    import os
    from azure.cognitiveservices.language.luis.runtime import LUISRuntimeClient
    from msrest.authentication import CognitiveServicesCredentials
    ```

    Hii huingiza baadhi ya maktaba za mfumo, pamoja na maktaba za kuwasiliana na LUIS.

1. Futa yaliyomo kwenye `main` mbinu, kisha uongeze msimbo ufuatao:

    ```python
    luis_key = os.environ['LUIS_KEY']
    endpoint_url = os.environ['LUIS_ENDPOINT_URL']
    app_id = os.environ['LUIS_APP_ID']
    
    credentials = CognitiveServicesCredentials(luis_key)
    client = LUISRuntimeClient(endpoint=endpoint_url, credentials=credentials)
    ```

    Hii hupakia thamani ulizoongeza kwenye `local.settings.json` faili kwa ajili ya programu yako ya LUIS, huunda kitu cha kitambulisho kwa kutumia ufunguo wako wa API, kisha huunda kitu cha mteja wa LUIS ili kuwasiliana na programu yako ya LUIS.

1. Kichochezi hiki cha HTTP kitaitwa kikipitishiwa maandishi ya kuelewa kama JSON, huku maandishi yakiwa kwenye sifa inayoitwa `text`. Msimbo ufuatao hutoa thamani kutoka kwenye mwili wa ombi la HTTP na kuiweka kwenye kumbukumbu ya koni. Ongeza msimbo huu kwenye `main` utendaji:

    ```python
    req_body = req.get_json()
    text = req_body['text']
    logging.info(f'Request - {text}')
    ```

1. Utabiri huombwa kutoka kwa LUIS kwa kutuma ombi la utabiri—hati ya JSON iliyo na maandishi ya kutabiri. Unda ombi hili kwa msimbo ufuatao:

    ```python
    prediction_request = { 'query' : text }
    ```

1. Kisha ombi hili linaweza kutumwa kwa LUIS, kwa kutumia nafasi ya majaribio ambako programu yako ilichapishwa:

    ```python
    prediction_response = client.prediction.get_slot_prediction(app_id, 'Staging', prediction_request)
    ```

1. Jibu la utabiri lina nia kuu—nia yenye alama ya juu zaidi ya utabiri—pamoja na huluki. Ikiwa nia kuu ni `set timer`, basi huluki zinaweza kusomwa ili kupata muda unaohitajika kwa kipima muda:

    ```python
    if prediction_response.prediction.top_intent == 'set timer':
        numbers = prediction_response.prediction.entities['number']
        time_units = prediction_response.prediction.entities['time unit']
        total_seconds = 0
    ```

    Huluki za `number` zitakuwa safu ya nambari. Kwa mfano, ukisema *"Weka kipima muda cha dakika nne na sekunde 17."*, basi safu ya `number` itakuwa na namba kamili 2—4 na 17.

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

    Msimbo huu pia hufafanua hesabu ya jumla ya muda wa kipima muda kwa sekunde. Hesabu hii itajazwa kwa kutumia thamani kutoka kwenye huluki.

1. Huluki hazijaunganishwa, lakini tunaweza kufanya makadirio fulani kuzihusu. Zitatokea kwa mpangilio zilivyosemwa, kwa hiyo nafasi yake katika safu inaweza kutumiwa kubainisha ni nambari ipi inayolingana na kipimo gani cha muda. Kwa mfano:

    * *"Weka kipima muda cha sekunde 30"* — hiki kitakuwa na nambari moja, `30`, na kipimo kimoja cha muda, `second` kwa hiyo nambari hiyo pekee italingana na kipimo hicho pekee cha muda.
    * *"Weka kipima muda cha dakika 2 na sekunde 30"* — hiki kitakuwa na nambari mbili, `2` na `30`, na vipimo viwili vya muda, `minute` na `second` kwa hiyo nambari ya kwanza itakuwa ya kipimo cha kwanza cha muda (dakika 2), na nambari ya pili itakuwa ya kipimo cha pili cha muda (sekunde 30).

    Msimbo ufuatao hupata idadi ya vipengee katika huluki za nambari, na hutumia hiyo kutoa kipengee cha kwanza kutoka kila safu, kisha cha pili na kuendelea. Ongeza msimbo huu ndani ya `if` kizuizi.

    ```python
    for i in range(0, len(numbers)):
        number = numbers[i]
        time_unit = time_units[i][0]
    ```

    Kwa *"Weka kipima muda cha dakika nne na sekunde 17."*, msimbo huu utarudia mara mbili, na kutoa thamani zifuatazo:

    | loop count | `number` | `time_unit` |
    | ---------: | -------: | ----------- |
    | 0          | 4        | minute      |
    | 1          | 17       | second      |

1. Ndani ya mzunguko huu, tumia nambari na kipimo cha muda kukokotoa jumla ya muda wa kipima muda, ukiongeza sekunde 60 kwa kila dakika na idadi ya sekunde kwa sekunde zozote.

    ```python
    if time_unit == 'minute':
        total_seconds += number * 60
    else:
        total_seconds += number
    ```

1. Nje ya mzunguko huu unaopitia huluki, weka jumla ya muda wa kipima muda kwenye kumbukumbu:

    ```python
    logging.info(f'Timer required for {total_seconds} seconds')
    ```

1. Idadi ya sekunde inahitaji kurejeshwa kutoka kwenye utendaji kama jibu la HTTP. Mwishoni mwa `if` kizuizi, ongeza yafuatayo:

    ```python
    payload = {
        'seconds': total_seconds
    }
    return func.HttpResponse(json.dumps(payload), status_code=200)
    ```

    Msimbo huu huunda data yenye jumla ya sekunde za kipima muda, huibadilisha kuwa mfuatano wa JSON na kuirejesha kama matokeo ya HTTP yenye msimbo wa hali 200, unaomaanisha kuwa mwito umefaulu.

1. Mwisho, nje ya `if` kizuizi, shughulikia hali ambapo nia haikutambuliwa kwa kurejesha msimbo wa hitilafu:

    ```python
    return func.HttpResponse(status_code=404)
    ```

    404 ni msimbo wa hali wa *haijapatikana*.

1. Endesha programu ya functions na uijaribu kwa kutumia curl.

    ```sh
    curl --request POST 'http://localhost:7071/api/text-to-timer' \
         --header 'Content-Type: application/json' \
         --include \
         --data '{"text":"<text>"}'
    ```

    Badilisha `<text>` kwa maandishi ya ombi lako, kwa mfano `set a 2 minutes 27 second timer`.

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

    Mwito wa curl utarejesha yafuatayo:

    ```output
    HTTP/1.1 200 OK
    Date: Tue, 29 Jun 2021 01:14:11 GMT
    Content-Type: text/plain; charset=utf-8
    Server: Kestrel
    Transfer-Encoding: chunked
    
    {"seconds": 147}
    ```

    Idadi ya sekunde za kipima muda imo katika thamani ya `"seconds"` .

> 💁 Unaweza kupata msimbo huu katika folda ya [msimbo ya/functions](../../../../../6-consumer/lessons/2-language-understanding/code/functions) .

### Kazi - ifanye utendaji wako upatikane kwa kifaa chako cha IoT

1. Ili kifaa chako cha IoT kiite mwisho wako wa REST, kitahitaji kujua URL. Ulipoifikia awali, ulitumia `localhost`, ambayo ni njia ya mkato ya kufikia miisho ya REST kwenye mashine yako ya ndani. Ili kuruhusu kifaa chako cha IoT kuifikia, unahitaji ama kuchapisha kwenye wingu au kupata anwani yako ya IP ili kukifikia ndani ya mtandao.

    > ⚠️ Ikiwa unatumia Wio Terminal, ni rahisi zaidi kuendesha programu ya functions ndani ya kompyuta yako, kwa kuwa inategemea maktaba ambazo zinamaanisha kuwa huwezi kusambaza programu ya functions kwa njia ileile uliyotumia awali. Endesha programu ya functions ndani ya kompyuta yako na uifikie kupitia anwani ya IP ya kompyuta yako. Ukitaka kuisambaza kwenye wingu, maelezo ya jinsi ya kufanya hivyo yatatolewa katika somo lijalo.

    * Chapisha programu ya Functions—fuata maagizo ya masomo yaliyotangulia ili kuchapisha programu yako ya functions kwenye wingu. Baada ya kuchapishwa, URL itakuwa `https://<APP_NAME>.azurewebsites.net/api/text-to-timer`, ambapo `<APP_NAME>` litakuwa jina la programu yako ya functions. Hakikisha pia umechapisha mipangilio yako ya ndani.

      Unapofanya kazi na vichochezi vya HTTP, hulindwa kwa chaguomsingi kwa kutumia ufunguo wa programu ya functions. Ili kupata ufunguo huu, endesha amri ifuatayo:

      ```sh
      az functionapp keys list --resource-group smart-timer \
                               --name <APP_NAME>                               
      ```

      Nakili thamani ya `default` ingizo kutoka kwenye sehemu ya `functionKeys` .

      ```output
      {
        "functionKeys": {
          "default": "sQO1LQaeK9N1qYD6SXeb/TctCmwQEkToLJU6Dw8TthNeUH8VA45hlA=="
        },
        "masterKey": "RSKOAIlyvvQEQt9dfpabJT018scaLpQu9p1poHIMCxx5LYrIQZyQ/g==",
        "systemKeys": {}
      }
      ```

      Ufunguo huu utahitaji kuongezwa kama kigezo cha swali kwenye URL, kwa hiyo URL ya mwisho itakuwa `https://<APP_NAME>.azurewebsites.net/api/text-to-timer?code=<FUNCTION_KEY>`, ambapo `<APP_NAME>` litakuwa jina la programu yako ya functions, na  `<FUNCTION_KEY>` utakuwa ufunguo chaguomsingi wa utendaji wako.

      > 💁 You can change the type of authorization of the HTTP trigger using `authlevel` setting in the `function.json` file. You can read more about this in the [configuration section of the Azure Functions HTTP trigger documentation on Microsoft docs](https://docs.microsoft.com/azure/azure-functions/functions-bindings-http-webhook-trigger?WT.mc_id=academic-17441-jabenn&tabs=python#configuration).

    * Run the functions app locally, and access using the IP address - you can get the IP address of your computer on your local network, and use that to build the URL.

      Find your IP address:

      * On Windows 10, follow the [find your IP address guide](https://support.microsoft.com/windows/find-your-ip-address-f21a9bbc-c582-55cd-35e0-73431160a1b9?WT.mc_id=academic-17441-jabenn)
      * On macOS, follow the [how to find you IP address on a Mac guide](https://www.hellotech.com/guide/for/how-to-find-ip-address-on-mac)
      * On linux, follow the section on finding your private IP address in the [how to find your IP address in Linux guide](https://opensource.com/article/18/5/how-find-ip-address-linux)

      Once you have your IP address, you will able to access the function at `http://<IP_ADDRESS>:7071/api/text-to-timer`, where `<IP_ADDRESS>` will be your IP address, for example `http://192.168.1.10:7071/api/text-to-timer`.

      > 💁 Not that this uses port 7071, so after the IP address you will need to have `:7071`.

      > 💁 This will only work if your IoT device is on the same network as your computer.

1. Jaribu endpoint kwa kuifikia kwa kutumia curl.

---

## 🚀 Changamoto

Kuna njia nyingi za kuomba jambo lilelile, kama vile kuweka kipima muda. Fikiria njia tofauti za kufanya hili, na uzitumie kama mifano katika programu yako ya LUIS. Zijaribu ili kuona jinsi modeli yako inavyoweza kushughulikia njia nyingi za kuomba kipima muda.

## Jaribio baada ya mhadhara

[Jaribio baada ya mhadhara](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/44)

## Mapitio na Kujisomea

* Soma zaidi kuhusu LUIS na uwezo wake kwenye [Uelewa wa Lugha (LUIS) ukurasa wa nyaraka kwenye Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/luis/?WT.mc_id=academic-17441-jabenn)
* Soma zaidi kuhusu uelewa wa lugha kwenye [ukurasa wa uelewa wa lugha asilia kwenye Wikipedia](https://wikipedia.org/wiki/Natural-language_understanding)
* Soma zaidi kuhusu vichochezi vya HTTP kwenye [nyaraka za kichochezi cha HTTP cha Azure Functions kwenye Microsoft docs](https://docs.microsoft.com/azure/azure-functions/functions-bindings-http-webhook-trigger?WT.mc_id=academic-17441-jabenn&tabs=python)

## Kazi ya kufanya

[Ghairi kipima muda](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Kionyozo**:
Hati hii imetafsiriwa kwa kutumia huduma ya tafsiri ya AI [Co-op Translator](https://github.com/Azure/co-op-translator). Ingawa tunajitahidi kupata usahihi, tafadhali fahamu kwamba tafsiri za kiotomatiki zinaweza kuwa na makosa au upungufu wa usahihi. Hati ya asili katika lugha yake halisi inapaswa kuchukuliwa kama chanzo cha mamlaka. Kwa taarifa muhimu, tafsiri ya kitaalamu inayofanywa na binadamu inapendekezwa. Hatutojibu kwa kuelewa vibaya au tafsiri potofu zinazotokea kutokana na matumizi ya tafsiri hii.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->