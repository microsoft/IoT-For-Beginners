# Suprasti kalbą

![Šios pamokos apžvalga sketchnote forma](../../../../../translated_images/lt/lesson-22.6148ea28500d9e00.webp)

> Sketchnote sukūrė [Nitya Narasimhan](https://github.com/nitya). Spustelėkite vaizdą, kad pamatytumėte didesnę jo versiją.

## Testas prieš pamoką

[Testas prieš pamoką](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/43)

## Įvadas

Praeitoje pamokoje kalbą pavertėte tekstu. Kad galėtumėte tai panaudoti išmaniajam laikmačiui programuoti, jūsų kodas turės suprasti, kas buvo pasakyta. Galėtumėte manyti, kad naudotojas pasakys fiksuotą frazę, pavyzdžiui, „Nustatyk 3 minučių laikmatį“, ir išanalizuoti šią išraišką, kad nustatytumėte, kiek laiko turi veikti laikmatis, tačiau tai nėra labai patogu naudotojui. Jei naudotojas pasakytų „Nustatyk laikmatį 3 minutėms“, jūs arba aš suprastume, ką jis turi omenyje, tačiau jūsų kodas – ne, nes jis tikėtųsi fiksuotos frazės.

Čia ir praverčia kalbos supratimas: dirbtinio intelekto modeliai interpretuoja tekstą ir pateikia reikiamą informaciją. Pavyzdžiui, jie gali suprasti ir „Nustatyk 3 minučių laikmatį“, ir „Nustatyk laikmatį 3 minutėms“ kaip nurodymą nustatyti 3 minučių laikmatį.

Šioje pamokoje sužinosite apie kalbos supratimo modelius, kaip juos kurti ir mokyti, taip pat kaip naudoti juos savo kode.

Šioje pamokoje aptarsime:

* [Kalbos supratimas](#language-understanding)
* [Kalbos supratimo modelio kūrimas](#create-a-language-understanding-model)
* [Ketinimai ir esybės](#intents-and-entities)
* [Kalbos supratimo modelio naudojimas](#use-the-language-understanding-model)

## Kalbos supratimas

Žmonės bendrauja kalba jau šimtus tūkstančių metų. Bendraujame žodžiais, garsais ar veiksmais ir suprantame tai, kas pasakyta, – ir žodžių, garsų ar veiksmų reikšmę, ir jų kontekstą. Suprantame nuoširdumą ir sarkazmą, todėl tie patys žodžiai, priklausomai nuo balso tono, gali reikšti skirtingus dalykus.

✅ Pagalvokite apie kelis pastarojo meto pokalbius. Kurią pokalbio dalį kompiuteriui būtų sunku suprasti, nes tam reikėtų konteksto?

Kalbos supratimas, dar vadinamas natūraliosios kalbos supratimu, yra dirbtinio intelekto srities, vadinamos natūraliosios kalbos apdorojimu, dalis (arba NLP), ir apima teksto suvokimą bei bandymą suprasti žodžių ar sakinių informaciją. Jei naudojate balso asistentą, pavyzdžiui, „Alexa“ ar „Siri“, esate naudoję kalbos supratimo paslaugas. Tai užkulisiuose veikiančios DI paslaugos, kurios paverčia „Alexa, paleisk naujausią Taylor Swift albumą“ mano dukters šokiais svetainėje pagal jos mėgstamas dainas.

> 💁 Nepaisant visų pažangų, kompiuteriams dar reikia daug nuveikti, kad jie iš tiesų suprastų tekstą. Kalbėdami apie kalbos supratimą kompiuteriais, neturime omenyje nieko panašaus į pažangų žmonių bendravimą; turime omenyje tam tikrų žodžių apdorojimą ir svarbiausios informacijos išgavimą.

Mes, žmonės, suprantame kalbą beveik apie tai negalvodami. Jei paprašyčiau kito žmogaus „paleisti naujausią Taylor Swift albumą“, jis iš karto suprastų, ką turiu omenyje. Kompiuteriui tai sunkiau. Jis turėtų apdoroti žodžius, paverstus tekstu iš kalbos, ir nustatyti šią informaciją:

* Reikia paleisti muziką
* Muziką atlieka Taylor Swift
* Konkreti muzika yra visas albumas, sudarytas iš kelių iš eilės einančių kūrinių
* Taylor Swift turi daug albumų, todėl juos reikia surikiuoti chronologine tvarka ir pasirinkti naujausią

✅ Pagalvokite apie kitus sakinius, kuriuos sakėte ko nors prašydami, pavyzdžiui, užsisakydami kavos arba prašydami šeimos nario ką nors paduoti. Pabandykite suskaidyti juos į informaciją, kurią kompiuteris turėtų išgauti, kad suprastų sakinį.

Kalbos supratimo modeliai yra DI modeliai, išmokyti iš kalbos išgauti tam tikrą informaciją, o vėliau pritaikomi konkrečioms užduotims taikant perkėlimo mokymą – taip pat, kaip mokėte „Custom Vision“ modelį naudodami nedidelį vaizdų rinkinį. Galite paimti modelį ir išmokyti jį naudodami tekstą, kurį norite, kad jis suprastų.

## Kalbos supratimo modelio kūrimas

![LUIS logotipas](../../../../../translated_images/lt/luis-logo.5cb4f3e88c020ee6.webp)

Kalbos supratimo modelius galite kurti naudodami LUIS – „Microsoft“ kalbos supratimo paslaugą, priklausančią „Cognitive Services“.

### Užduotis – sukurti kūrimo išteklių

Norėdami naudoti LUIS, turite sukurti kūrimo išteklių.

1. Naudokite šią komandą, kad savo `smart-timer` išteklių grupėje sukurtumėte kūrimo išteklių:

    ```python
    az cognitiveservices account create --name smart-timer-luis-authoring \
                                        --resource-group smart-timer \
                                        --kind LUIS.Authoring \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    Pakeiskite `<location>` vietos pavadinimu, kurį naudojote kurdami išteklių grupę.

    > ⚠️ LUIS isn't available in all regions, so if you get the following error:
    >
    > ```output
    > InvalidApiSetId: The account type 'LUIS.Authoring' is either invalid or unavailable in given region.
    > ```
    >
    > pasirinkite kitą regioną.

    This will create a free-tier LUIS authoring resource.

### Užduotis – sukurti kalbos supratimo programą

1. Naršyklėje atidarykite LUIS portalą adresu [luis.ai](https://luis.ai?WT.mc_id=academic-17441-jabenn) ir prisijunkite naudodami tą pačią paskyrą, kurią naudojote „Azure“.

1. Vykdykite dialogo lange pateiktas instrukcijas, kad pasirinktumėte „Azure“ prenumeratą, tada pasirinkite `smart-timer-luis-authoring` ką tik sukurtą išteklių.

1. Sąraše *Pokalbių programos* pasirinkite mygtuką **Nauja programa** , kad sukurtumėte naują programą. Pavadinkite ją `smart-timer`, o jos *kalbą* nustatykite į savo kalbą.

    > 💁 Yra numatymo ištekliaus laukas. Galite sukurti atskirą numatymo išteklių, tačiau nemokamas kūrimo išteklius leidžia atlikti 1 000 numatymų per mėnesį, o to turėtų pakakti kuriant programą, todėl šį lauką galite palikti tuščią.

1. Perskaitykite vadovą, kuris pateikiamas sukūrus programą, kad suprastumėte, kokius veiksmus reikia atlikti norint išmokyti kalbos supratimo modelį. Baigę uždarykite vadovą.

## Ketinimai ir esybės

Kalbos supratimas grindžiamas *ketinimais* ir *esybėmis*. Ketinimai nusako, ko siekiama žodžiais, pavyzdžiui, paleisti muziką, nustatyti laikmatį ar užsisakyti maisto. Esybės nurodo, į ką nukreiptas ketinimas, pavyzdžiui, albumą, laikmačio trukmę ar maisto rūšį. Kiekvienam modelio interpretuojamam sakiniui turi būti priskirtas bent vienas ketinimas ir pasirinktinai viena ar kelios esybės.

Keletas pavyzdžių:

| Sakinys                                            | Ketinimas           | Esybės                                   |
| --------------------------------------------------- | ---------------- | ------------------------------------------ |
| „Paleisk naujausią Taylor Swift albumą“             | *paleisti muziką*     | *naujausias Taylor Swift albumas*         |
| „Nustatyk 3 minučių laikmatį“                              | *nustatyti laikmatį*    | *3 minutės*                                |
| „Atšauk mano laikmatį“                                   | *atšaukti laikmatį* | Nėra                                       |
| „Užsakyk 3 dideles picas su ananasais ir Cezario salotas“ | *užsakyti maisto*     | *3 didelės picos su ananasais*, *Cezario salotos* |

✅ Pagalvokite apie anksčiau sugalvotus sakinius. Koks būtų kiekvieno sakinio ketinimas ir kokios jame būtų esybės?

Norėdami išmokyti LUIS, pirmiausia nustatykite esybes. Tai gali būti fiksuotas terminų sąrašas arba jos gali būti išmokstamos iš teksto. Pavyzdžiui, galite pateikti fiksuotą meniu siūlomų maisto produktų sąrašą ir kiekvieno žodžio variantus (arba sinonimus) pavyzdžiui, *baklažanas* ir *aubergine* kaip žodžio *aubergine*. variantus. LUIS taip pat turi iš anksto sukurtų esybių, pavyzdžiui, skaičių ir vietovių.

Nustatant laikmatį, galima naudoti vieną esybę su iš anksto sukurta skaičių esybe laikui nurodyti, o kitą – laiko vienetams, pavyzdžiui, minutėms ir sekundėms. Kiekvienas vienetas turėtų turėti kelis variantus, apimančius vienaskaitos ir daugiskaitos formas, pavyzdžiui, „minutė“ ir „minutės“.

Apibrėžę esybes, kuriate ketinimus. Modelis jų išmoksta iš jūsų pateiktų pavyzdinių sakinių (vadinamų pasakymais). Pavyzdžiui, ketinimui *nustatyti laikmatį* galite pateikti šiuos sakinius:

* `set a 1 second timer`
* `set a timer for 1 minute and 12 seconds`
* `set a timer for 3 minutes`
* `set a 9 minute 30 second timer`

Tada nurodote LUIS, kurios šių sakinių dalys atitinka esybes:

![Sakinys „nustatyk laikmatį 1 minutei ir 12 sekundžių“ suskaidytas į esybes](../../../../../translated_images/lt/sentence-as-intent-entities.301401696f992259.webp)

Sakinys `set a timer for 1 minute and 12 seconds` turi ketinimą `set timer`. Jame taip pat yra 2 esybės, kurių kiekviena turi po 2 reikšmes:

|            | laikas | vienetas   |
| ---------- | ---: | ------ |
| 1 minutė   | 1    | minutė |
| 12 sekundžių | 12   | sekundė |

Norint išmokyti gerą modelį, reikia pateikti įvairių pavyzdinių sakinių, apimančių daugybę skirtingų būdų, kuriais kas nors galėtų paprašyti to paties.

> 💁 Kaip ir bet kurio DI modelio atveju, kuo daugiau ir kuo tikslesnių duomenų naudosite mokymui, tuo geresnis bus modelis.

✅ Pagalvokite, kaip įvairiai galėtumėte paprašyti to paties ir tikėtis, kad žmogus jus supras.

### Užduotis – įtraukti esybes į kalbos supratimo modelius

Laikmačiui reikia pridėti 2 esybes: vieną laiko vienetui (minutėms arba sekundėms), o kitą – minučių arba sekundžių skaičiui.

Instrukcijas, kaip naudotis LUIS portalu, rasite dokumentacijoje [„Quickstart: Build your app in LUIS portal“ svetainėje „Microsoft Docs“](https://docs.microsoft.com/azure/cognitive-services/luis/luis-get-started-create-app?WT.mc_id=academic-17441-jabenn).

1. LUIS portale pasirinkite skirtuką *Esybės* ir pridėkite iš anksto sukurtą esybę *skaičius* pasirinkdami mygtuką **Pridėti iš anksto sukurtą esybę** , tada sąraše pasirinkite *skaičius* .

1. Sukurkite naują esybę laiko vienetui naudodami mygtuką **Kurti** . Pavadinkite esybę `time unit` ir nustatykite jos tipą į *Sąrašas*. Įtraukite reikšmes `minute` ir `second` į sąrašą *Normalizuotos reikšmės* , o vienaskaitos ir daugiskaitos formas įtraukite į sąrašą *Sinonimai* . Įtraukę kiekvieną sinonimą, paspauskite `return` , kad pridėtumėte jį į sąrašą.

    | Normalizuota reikšmė | Sinonimai        |
    | ---------------- | --------------- |
    | minutė           | minutė, minutės |
    | sekundė           | sekundė, sekundės |

### Užduotis – įtraukti ketinimus į kalbos supratimo modelius

1. Skirtuke *Ketinimai* pasirinkite mygtuką **Kurti** ir sukurkite naują ketinimą. Pavadinkite jį `set timer`.

1. Pavyzdžiuose įveskite įvairius būdus nustatyti laikmatį minutėmis, sekundėmis arba abiem laiko vienetais. Pavyzdžiui:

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

    Maišykite skaičius, užrašytus žodžiais ir skaitmenimis, kad modelis išmoktų apdoroti abu variantus.

1. Kai įvedate kiekvieną pavyzdį, LUIS pradeda aptikti esybes, pabraukia jas ir priskiria žymas.

    ![Pavyzdžiai, kuriuose LUIS pabraukė skaičius ir laiko vienetus](../../../../../translated_images/lt/luis-intent-examples.25716580b2d2723c.webp)

### Užduotis – išmokyti ir išbandyti modelį

1. Sukonfigūravę esybes ir ketinimus, galite išmokyti modelį naudodami viršutinio meniu mygtuką **Mokyti** . Pasirinkite šį mygtuką – modelis turėtų būti išmokytas per kelias sekundes. Mokymo metu mygtukas bus pilkas, o baigus vėl taps aktyvus.

1. Viršutiniame meniu pasirinkite mygtuką **Tikrinti** ir išbandykite kalbos supratimo modelį. Įveskite tekstą, pavyzdžiui, `set a timer for 5 minutes and 4 seconds` , ir paspauskite grįžimo klavišą. Sakinys bus rodomas laukelyje po teksto įvedimo lauku, o po juo bus pateiktas *pagrindinis ketinimas*, arba ketinimas, aptiktas su didžiausia tikimybe. Tai turėtų būti `set timer`. Po ketinimo pavadinimo bus nurodyta tikimybė, kad aptiktas ketinimas yra teisingas.

1. Pasirinkite parinktį **Tikrinti išsamiai** , kad pamatytumėte išsamius rezultatus. Matysite geriausiai įvertintą ketinimą ir jo tikimybę procentais, taip pat aptiktų esybių sąrašus.

1. Baigę bandymus uždarykite *Tikrinti* sritį.

### Užduotis – publikuoti modelį

Norint naudoti šį modelį kode, reikia jį publikuoti. Publikuodami LUIS galite pasirinkti testavimo aplinką arba produkcinę aplinką, skirtą galutinei versijai. Šioje pamokoje pakanka testavimo aplinkos.

1. LUIS portale pasirinkite viršutinio meniu mygtuką **Publikuoti** .

1. Įsitikinkite, kad pasirinkta *Parengiamoji aplinka* , tada pasirinkite **Atlikta**. . Kai programa bus publikuota, pamatysite pranešimą.

1. Tai galite išbandyti naudodami curl. Norint sukurti curl komandą, reikia trijų reikšmių: galinio punkto, programos ID (programos ID) ir API rakto. Juos galite rasti viršutinio meniu skirtuke **VALDYTI** .

    1. Skiltyje *Parametrai* nukopijuokite programos ID.

    1. Skiltyje *„Azure“ ištekliai* pasirinkite *Kūrimo išteklius*, ir nukopijuokite *pirminį raktą* ir *galinio punkto URL*

1. Komandų eilutėje arba terminale vykdykite šią curl komandą:

    ```sh
    curl "<endpoint url>/luis/prediction/v3.0/apps/<app id>/slots/staging/predict" \
          --request GET \
          --get \
          --data "subscription-key=<primary key>" \
          --data "verbose=false" \
          --data "show-all-intents=true" \
          --data-urlencode "query=<sentence>"
    ```

    Pakeiskite `<endpoint url>` galinio punkto URL, pateiktu skiltyje *„Azure“ ištekliai* .

    Replace `<app id>` with the App ID from the *Settings* section.

    Replace `<primary key>` with the Primary Key from the *Azure Resources* section.

    Replace `<sentence>` with the sentence you want to test with.

1. Šio iškvietimo rezultatas bus JSON dokumentas, kuriame pateikiama užklausa, pagrindinė intencija ir pagal tipą suskirstytų esybių sąrašas.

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

    Aukščiau pateiktas JSON gautas pateikus užklausą su `set a timer for 45 minutes and 12 seconds`:

    * The `set timer` was the top intent with a probability of 97%.
    * Two *number* entities were detected, `45` and `12`.
    * Two *time-unit* entities were detected, `minute` and `second`.

## Naudokite kalbos supratimo modelį

Paskelbus LUIS modelį, jį galima iškviesti iš kodo. Ankstesnėse pamokose bendravimui su debesijos paslaugomis naudojote IoT Hub: siuntėte telemetriją ir laukėte komandų. Tai labai asinchroniška – išsiuntus telemetriją jūsų kodas nelaukia atsakymo, o jei debesijos paslauga neveikia, apie tai nesužinosite.

Išmaniojo laikmačio atveju norime iškart gauti atsakymą, kad galėtume pranešti naudotojui, jog laikmatis nustatytas, arba įspėti, kad debesijos paslaugos nepasiekiamos. Tam mūsų IoT įrenginys tiesiogiai iškvies žiniatinklio galinį tašką, o ne naudosis IoT Hub.

Užuot iškvietę LUIS iš IoT įrenginio, galite naudoti beserverį kodą su kito tipo aktyvikliu – HTTP aktyvikliu. Taip jūsų funkcijų programa galės klausytis REST užklausų ir į jas atsakyti. Ši funkcija bus REST galinis taškas, kurį galės iškviesti jūsų įrenginys.

> 💁 Nors LUIS galite iškviesti tiesiogiai iš IoT įrenginio, geriau naudoti ką nors panašaus į beserverį kodą. Taip, kai norėsite pakeisti iškviečiamą LUIS programą, pavyzdžiui, kai išmokysite geresnį modelį arba modelį kita kalba, reikės atnaujinti tik debesijos kodą, o ne iš naujo įdiegti kodą galimai tūkstančiuose ar milijonuose IoT įrenginių.

### Užduotis – sukurti beserverę funkcijų programą

1. Sukurkite Azure Functions programą, pavadintą `smart-timer-trigger`, ir atidarykite ją VS Code

1. Pridėkite prie šios programos HTTP aktyviklį, pavadintą `speech-trigger` naudodami šią komandą VS Code terminale:

    ```sh
    func new --name text-to-timer --template "HTTP trigger"
    ```

    Taip bus sukurtas HTTP aktyviklis, pavadintas `text-to-timer`.

1. Išbandykite HTTP aktyviklį paleisdami funkcijų programą. Jai veikiant, išvestyje matysite galinį tašką:

    ```output
    Functions:
    
            text-to-timer: [GET,POST] http://localhost:7071/api/text-to-timer
    ```

    Išbandykite jį naršyklėje atidarę [http://localhost:7071/api/text-to-timer](http://localhost:7071/api/text-to-timer) URL adresą.

    ```output
    This HTTP triggered function executed successfully. Pass a name in the query string or in the request body for a personalized response.
    ```

### Užduotis – naudoti kalbos supratimo modelį

1. LUIS SDK galima įdiegti naudojant Pip paketą. Pridėkite šią eilutę į `requirements.txt` failą, kad pridėtumėte priklausomybę nuo šio paketo:

    ```sh
    azure-cognitiveservices-language-luis
    ```

1. Įsitikinkite, kad VS Code terminale aktyvuota virtualioji aplinka, ir paleiskite šią komandą Pip paketams įdiegti:

    ```sh
    pip install -r requirements.txt
    ```

    > 💁 Jei kyla klaidų, gali tekti atnaujinti pip naudojant šią komandą:
    >
    > ```sh
    > pip install --upgrade pip
    > ```

1. Įtraukite naujus įrašus į `local.settings.json` failą, kuriame nurodykite LUIS API raktą, galinio taško URL ir programos ID iš LUIS portalo **MANAGE** skilties:

    ```JSON
    "LUIS_KEY": "<primary key>",
    "LUIS_ENDPOINT_URL": "<endpoint url>",
    "LUIS_APP_ID": "<app id>"
    ```

    Pakeiskite `<endpoint url>` galinio taško URL iš *Azure Resources* skilties, esančios **MANAGE** skiltyje. Tai bus `https://<location>.api.cognitive.microsoft.com/`.

    Replace `<app id>` with the App ID from the *Settings* section of the **MANAGE** tab.

    Replace `<primary key>` with the Primary Key from the *Azure Resources* section of the **MANAGE** tab.

1. Pridėkite šiuos importus į `__init__.py` failą:

    ```python
    import json
    import os
    from azure.cognitiveservices.language.luis.runtime import LUISRuntimeClient
    from msrest.authentication import CognitiveServicesCredentials
    ```

    Taip importuojamos kelios sistemos bibliotekos ir bibliotekos, skirtos sąveikauti su LUIS.

1. Ištrinkite failo `main` metodo turinį ir pridėkite šį kodą:

    ```python
    luis_key = os.environ['LUIS_KEY']
    endpoint_url = os.environ['LUIS_ENDPOINT_URL']
    app_id = os.environ['LUIS_APP_ID']
    
    credentials = CognitiveServicesCredentials(luis_key)
    client = LUISRuntimeClient(endpoint=endpoint_url, credentials=credentials)
    ```

    Taip įkeliamos reikšmės, kurias pridėjote į `local.settings.json` failą, skirtą jūsų LUIS programai, sukuriamas kredencialų objektas su jūsų API raktu, tada sukuriamas LUIS kliento objektas, skirtas sąveikauti su jūsų LUIS programa.

1. Šis HTTP aktyviklis bus iškviečiamas perduodant suprasti skirtą tekstą kaip JSON, kur tekstas pateikiamas ypatybėje, pavadintoje `text`. Šis kodas ištraukia reikšmę iš HTTP užklausos turinio ir įrašo ją į konsolę. Pridėkite šį kodą į `main` funkciją:

    ```python
    req_body = req.get_json()
    text = req_body['text']
    logging.info(f'Request - {text}')
    ```

1. Prognozės iš LUIS užklausiamos siunčiant prognozės užklausą – JSON dokumentą su tekstu, kuriam reikia sudaryti prognozę. Sukurkite ją naudodami šį kodą:

    ```python
    prediction_request = { 'query' : text }
    ```

1. Tada šią užklausą galima siųsti LUIS, naudojant parengimo aplinką, į kurią paskelbėte programą:

    ```python
    prediction_response = client.prediction.get_slot_prediction(app_id, 'Staging', prediction_request)
    ```

1. Prognozės atsakyme pateikiama pagrindinė intencija – intencija, kurios prognozės įvertis didžiausias, – ir esybės. Jei pagrindinė intencija yra `set timer`, iš esybių galima gauti laikmačiui reikalingą laiką:

    ```python
    if prediction_response.prediction.top_intent == 'set timer':
        numbers = prediction_response.prediction.entities['number']
        time_units = prediction_response.prediction.entities['time unit']
        total_seconds = 0
    ```

    Esybės `number` bus skaičių masyvas. Pavyzdžiui, jei pasakytumėte *"Nustatyk keturių minučių ir 17 sekundžių laikmatį."*, tada `number` masyvą sudarys 2 sveikieji skaičiai – 4 ir 17.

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

    Šis kodas taip pat apibrėžia bendrą laikmačio trukmę sekundėmis. Ji bus apskaičiuota pagal esybių reikšmes.

1. Esybės nesusietos, bet galime daryti tam tikras prielaidas. Jos pateikiamos ištarimo tvarka, todėl pagal masyvo poziciją galima nustatyti, kuris skaičius atitinka kurį laiko vienetą. Pavyzdžiui:

    * *"Nustatyk 30 sekundžių laikmatį"* – čia bus vienas skaičius, `30`, ir vienas laiko vienetas, `second` todėl vienas skaičius atitiks vieną laiko vienetą.
    * *"Nustatyk 2 minučių ir 30 sekundžių laikmatį"* – čia bus du skaičiai, `2` ir `30`, ir du laiko vienetai, `minute` ir `second` todėl pirmasis skaičius atitiks pirmąjį laiko vienetą (2 minutes), o antrasis skaičius – antrąjį laiko vienetą (30 sekundžių).

    Toliau pateiktas kodas nustato skaičių esybių elementų kiekį ir pagal jį ištraukia pirmąjį elementą iš kiekvieno masyvo, tada antrąjį ir t. t. Pridėkite jį į `if` bloką.

    ```python
    for i in range(0, len(numbers)):
        number = numbers[i]
        time_unit = time_units[i][0]
    ```

    Jei *"Nustatyk keturių minučių ir 17 sekundžių laikmatį."*, ciklas bus vykdomas du kartus ir pateiks šias reikšmes:

    | loop count | `number` | `time_unit` |
    | ---------: | -------: | ----------- |
    | 0          | 4        | minute      |
    | 1          | 17       | second      |

1. Šiame cikle naudokite skaičių ir laiko vienetą, kad apskaičiuotumėte bendrą laikmačio trukmę: už kiekvieną minutę pridėkite 60 sekundžių, o sekundžių atveju – nurodytą sekundžių skaičių.

    ```python
    if time_unit == 'minute':
        total_seconds += number * 60
    else:
        total_seconds += number
    ```

1. Už šio ciklo, kuriame pereinama per esybes, ribų įrašykite bendrą laikmačio trukmę:

    ```python
    logging.info(f'Timer required for {total_seconds} seconds')
    ```

1. Funkcija turi grąžinti sekundžių skaičių kaip HTTP atsakymą. Bloko `if` pabaigoje pridėkite šį kodą:

    ```python
    payload = {
        'seconds': total_seconds
    }
    return func.HttpResponse(json.dumps(payload), status_code=200)
    ```

    Šis kodas sukuria duomenų turinį su bendra laikmačio trukme sekundėmis, paverčia jį JSON eilute ir grąžina kaip HTTP rezultatą su būsenos kodu 200, reiškiančiu, kad iškvietimas pavyko.

1. Galiausiai, už `if` bloko ribų, apdorokite neatpažintos intencijos atvejį grąžindami klaidos kodą:

    ```python
    return func.HttpResponse(status_code=404)
    ```

    404 yra būsenos kodas, reiškiantis *nerasta*.

1. Paleiskite funkcijų programą ir išbandykite ją naudodami curl.

    ```sh
    curl --request POST 'http://localhost:7071/api/text-to-timer' \
         --header 'Content-Type: application/json' \
         --include \
         --data '{"text":"<text>"}'
    ```

    Pakeiskite `<text>` savo užklausos tekstu, pavyzdžiui, `set a 2 minutes 27 second timer`.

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

    Iškvietus curl, bus grąžinta ši išvestis:

    ```output
    HTTP/1.1 200 OK
    Date: Tue, 29 Jun 2021 01:14:11 GMT
    Content-Type: text/plain; charset=utf-8
    Server: Kestrel
    Transfer-Encoding: chunked
    
    {"seconds": 147}
    ```

    Laikmačio sekundžių skaičius pateikiamas `"seconds"` reikšmėje.

> 💁 Šį kodą rasite [code/functions](../../../../../6-consumer/lessons/2-language-understanding/code/functions) aplanke.

### Užduotis – padaryti funkciją pasiekiamą IoT įrenginiui

1. Kad IoT įrenginys galėtų iškviesti jūsų REST galinį tašką, jam reikės žinoti URL adresą. Kai jį pasiekėte anksčiau, naudojote `localhost`, kuris yra trumpasis būdas pasiekti REST galinius taškus jūsų vietiniame kompiuteryje. Kad IoT įrenginys galėtų jį pasiekti, turite paskelbti funkciją debesijoje arba gauti savo IP adresą ir pasiekti ją vietiniame tinkle.

    > ⚠️ Jei naudojate Wio Terminal, funkcijų programą lengviau paleisti vietoje, nes ji priklauso nuo bibliotekų, dėl kurių negalite jos įdiegti debesijoje taip, kaip darėte anksčiau. Paleiskite funkcijų programą vietoje ir pasiekite ją naudodami savo kompiuterio IP adresą. Jei norite ją įdiegti debesijoje, vėlesnėje pamokoje bus pateikta informacija, kaip tai padaryti.

    * Paskelbkite Functions programą – vadovaukitės ankstesnėse pamokose pateiktomis instrukcijomis, kad paskelbtumėte ją debesijoje. Paskelbus URL adresas bus `https://<APP_NAME>.azurewebsites.net/api/text-to-timer`, kur `<APP_NAME>` bus jūsų funkcijų programos pavadinimas. Nepamirškite paskelbti ir vietinių parametrų.

      HTTP aktyvikliai pagal numatytuosius nustatymus apsaugoti funkcijų programos raktu. Norėdami gauti šį raktą, paleiskite šią komandą:

      ```sh
      az functionapp keys list --resource-group smart-timer \
                               --name <APP_NAME>                               
      ```

      Nukopijuokite įrašo `default` reikšmę iš skilties `functionKeys` .

      ```output
      {
        "functionKeys": {
          "default": "sQO1LQaeK9N1qYD6SXeb/TctCmwQEkToLJU6Dw8TthNeUH8VA45hlA=="
        },
        "masterKey": "RSKOAIlyvvQEQt9dfpabJT018scaLpQu9p1poHIMCxx5LYrIQZyQ/g==",
        "systemKeys": {}
      }
      ```

      Šį raktą reikės pridėti prie URL kaip užklausos parametrą, todėl galutinis URL bus `https://<APP_NAME>.azurewebsites.net/api/text-to-timer?code=<FUNCTION_KEY>`, kur `<APP_NAME>` bus jūsų funkcijų programos pavadinimas, o  `<FUNCTION_KEY>` bus numatytasis funkcijos raktas.

      > 💁 You can change the type of authorization of the HTTP trigger using `authlevel` setting in the `function.json` file. You can read more about this in the [configuration section of the Azure Functions HTTP trigger documentation on Microsoft docs](https://docs.microsoft.com/azure/azure-functions/functions-bindings-http-webhook-trigger?WT.mc_id=academic-17441-jabenn&tabs=python#configuration).

    * Run the functions app locally, and access using the IP address - you can get the IP address of your computer on your local network, and use that to build the URL.

      Find your IP address:

      * On Windows 10, follow the [find your IP address guide](https://support.microsoft.com/windows/find-your-ip-address-f21a9bbc-c582-55cd-35e0-73431160a1b9?WT.mc_id=academic-17441-jabenn)
      * On macOS, follow the [how to find you IP address on a Mac guide](https://www.hellotech.com/guide/for/how-to-find-ip-address-on-mac)
      * On linux, follow the section on finding your private IP address in the [how to find your IP address in Linux guide](https://opensource.com/article/18/5/how-find-ip-address-linux)

      Once you have your IP address, you will able to access the function at `http://<IP_ADDRESS>:7071/api/text-to-timer`, where `<IP_ADDRESS>` will be your IP address, for example `http://192.168.1.10:7071/api/text-to-timer`.

      > 💁 Not that this uses port 7071, so after the IP address you will need to have `:7071`.

      > 💁 This will only work if your IoT device is on the same network as your computer.

1. Išbandykite galinį tašką, pasiekdami jį naudodami curl.

---

## 🚀 Iššūkis

To paties galima paprašyti įvairiais būdais, pavyzdžiui, nustatyti laikmatį. Pagalvokite, kaip tai padaryti skirtingais būdais, ir panaudokite juos kaip pavyzdžius savo LUIS programoje. Išbandykite juos ir įvertinkite, kaip gerai jūsų modelis susidoroja su įvairiais prašymais nustatyti laikmatį.

## Testas po paskaitos

[Testas po paskaitos](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/44)

## Apžvalga ir savarankiškas mokymasis

* Daugiau apie LUIS ir jo galimybes rasite [Kalbos supratimo (LUIS) dokumentacijos puslapyje „Microsoft Docs“](https://docs.microsoft.com/azure/cognitive-services/luis/?WT.mc_id=academic-17441-jabenn)
* Daugiau apie natūraliosios kalbos supratimą skaitykite [natūraliosios kalbos supratimo puslapyje „Wikipedia“](https://wikipedia.org/wiki/Natural-language_understanding)
* Daugiau apie HTTP aktyviklius skaitykite [„Azure Functions“ HTTP aktyviklių dokumentacijoje „Microsoft Docs“](https://docs.microsoft.com/azure/azure-functions/functions-bindings-http-webhook-trigger?WT.mc_id=academic-17441-jabenn&tabs=python)

## Užduotis

[Atšaukite laikmatį](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Atsakomybės apribojimas**:
Šis dokumentas buvo išverstas naudojant dirbtinio intelekto vertimo paslaugą [Co-op Translator](https://github.com/Azure/co-op-translator). Nors siekiame tikslumo, prašome atkreipti dėmesį, kad automatiniai vertimai gali turėti klaidų ar netikslumų. Originalus dokumentas jo gimtąja kalba laikomas autoritetingu šaltiniu. Svarbiai informacijai rekomenduojama naudoti profesionalų žmogiškąjį vertimą. Mes neatsakome už jokius nesusipratimus ar neteisingą interpretaciją, kilusią naudojantis šiuo vertimu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->