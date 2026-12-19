# Keele mõistmine

![Selle õppetunni ülevaade visuaalsete märkmetena](../../../../../translated_images/et/lesson-22.6148ea28500d9e00.webp)

> Visuaalsed märkmed: [Nitya Narasimhan](https://github.com/nitya). Suurema versiooni vaatamiseks klõpsake pilti.

## Loengueelne viktoriin

[Loengueelne viktoriin](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/43)

## Sissejuhatus

Eelmises õppetunnis teisendasite kõne tekstiks. Selleks et kasutada seda nutika taimeri programmeerimiseks, peab teie kood mõistma, mida öeldi. Võiksite eeldada, et kasutaja ütleb kindla fraasi, näiteks „Seadista 3-minutiline taimer”, ja analüüsida seda fraasi, et leida taimeri kestus, kuid see pole kuigi kasutajasõbralik. Kui kasutaja ütleks „Seadista taimer kolmeks minutiks”, saaksime teie või mina aru, mida ta mõtleb, kuid teie kood ei saaks, sest see ootaks kindlat fraasi.

Siin tulebki mängu keele mõistmine, kus tehisintellekti mudelid tõlgendavad teksti ja tagastavad vajaliku teabe. Näiteks saavad need nii fraasist „Seadista 3-minutiline taimer” kui ka fraasist „Seadista taimer kolmeks minutiks” aru, et vaja on kolmeminutilist taimerit.

Selles õppetunnis saate teada keele mõistmise mudelitest, nende loomisest ja treenimisest ning sellest, kuidas neid oma koodis kasutada.

Selles õppetunnis käsitleme järgmist:

* [Keele mõistmine](#language-understanding)
* [Keele mõistmise mudeli loomine](#create-a-language-understanding-model)
* [Kavatsused ja olemid](#intents-and-entities)
* [Keele mõistmise mudeli kasutamine](#use-the-language-understanding-model)

## Keele mõistmine

Inimesed on kasutanud keelt suhtlemiseks sadu tuhandeid aastaid. Suhtleme sõnade, helide või tegevuste abil ning mõistame öeldut – nii sõnade, helide või tegevuste tähendust kui ka nende konteksti. Mõistame siirust ja sarkasmi, nii et samad sõnad võivad olenevalt hääletoonist tähendada eri asju.

✅ Mõelge hiljutistele vestlustele. Kui suur osa neist oleks arvutil raske mõista, sest selleks on vaja konteksti?

Keele mõistmine, mida nimetatakse ka loomuliku keele mõistmiseks, kuulub tehisintellekti valdkonda, mida nimetatakse loomuliku keele töötlemiseks (ehk NLP-ks), ning tegeleb teksti mõistmisega, püüdes mõista sõnade või lausete üksikasju. Kui kasutate hääleassistenti, näiteks Alexat või Sirit, olete kasutanud keele mõistmise teenuseid. Need on taustal töötavad tehisintellekti teenused, mis muudavad fraasi „Alexa, pane mängima Taylor Swifti uusim album” selleks, et mu tütar tantsib elutoas oma lemmiklugude saatel.

> 💁 Arvutitel on kõigist edusammudest hoolimata teksti tõeliseks mõistmiseks veel pikk tee minna. Kui räägime arvutite puhul keele mõistmisest, ei pea me silmas midagi inimestevahelisele suhtlusele ligilähedastki, vaid mõne sõna töötlemist ja olulise teabe eraldamist.

Meie, inimesed, mõistame keelt sellele eriti mõtlemata. Kui paluksin teisel inimesel „panna mängima Taylor Swifti uusima albumi”, saaks ta vaistlikult aru, mida ma mõtlen. Arvuti jaoks on see keerulisem. See peaks võtma kõnest tekstiks teisendatud sõnad ja välja selgitama järgmise teabe:

* Muusika tuleb mängima panna
* Muusika autor on artist Taylor Swift
* Tegu on terve albumiga, mis sisaldab mitut järjestikust lugu
* Taylor Swiftil on palju albumeid, seega tuleb need kronoloogiliselt järjestada ja vaja on kõige hiljem avaldatud albumit

✅ Mõelge mõnele muule lausele, mida olete kasutanud soovi esitamiseks, näiteks kohvi tellimiseks või pereliikmelt millegi ulatamiseks. Proovige lause jagada teabeosadeks, mida arvuti peaks selle mõistmiseks eraldama.

Keele mõistmise mudelid on tehisintellekti mudelid, mis treenitakse keelest teatud üksikasju eraldama ja seejärel ülekandeõppe abil konkreetsete ülesannete jaoks kohandatakse, samamoodi nagu treenisite Custom Visioni mudelit väikese pildikogumi abil. Võite võtta mudeli ja treenida seda tekstiga, mida soovite, et see mõistaks.

## Keele mõistmise mudeli loomine

![LUIS-i logo](../../../../../translated_images/et/luis-logo.5cb4f3e88c020ee6.webp)

Keele mõistmise mudeleid saate luua Microsofti keele mõistmise teenusega LUIS, mis kuulub Cognitive Servicesi hulka.

### Ülesanne – loomisressursi loomine

LUIS-i kasutamiseks peate looma loomisressursi.

1. Kasutage loomisressursi loomiseks oma `smart-timer` ressursirühmas järgmist käsku:

    ```python
    az cognitiveservices account create --name smart-timer-luis-authoring \
                                        --resource-group smart-timer \
                                        --kind LUIS.Authoring \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    Asendage `<location>` selle asukohaga, mida kasutasite ressursirühma loomisel.

    > ⚠️ LUIS isn't available in all regions, so if you get the following error:
    >
    > ```output
    > InvalidApiSetId: The account type 'LUIS.Authoring' is either invalid or unavailable in given region.
    > ```
    >
    > valige mõni muu piirkond.

    This will create a free-tier LUIS authoring resource.

### Ülesanne – keele mõistmise rakenduse loomine

1. Avage LUIS-i portaal aadressil [luis.ai](https://luis.ai?WT.mc_id=academic-17441-jabenn) oma brauseris ja logige sisse sama kontoga, mida olete Azure'i jaoks kasutanud.

1. Järgige dialoogis olevaid juhiseid, et valida oma Azure'i tellimus, seejärel valige äsja loodud `smart-timer-luis-authoring` ressurss.

1. Valige loendist *Vestlusrakendused* üksus **Uus rakendus** uue rakenduse loomiseks. Pange uuele rakendusele nimeks `smart-timer`ja määrake *kultuuriks* oma keel.

    > 💁 Seal on ka ennustusressursi väli. Võite luua ennustamiseks eraldi ressursi, kuid tasuta loomisressurss võimaldab teha 1000 ennustust kuus, millest arenduseks peaks piisama, seega võite selle välja tühjaks jätta.

1. Lugege läbi juhend, mis ilmub pärast rakenduse loomist, et saada ülevaade keele mõistmise mudeli treenimiseks vajalikest sammudest. Kui olete lõpetanud, sulgege juhend.

## Kavatsused ja olemid

Keele mõistmine põhineb *kavatsustel* ja *olemitel*. Kavatsused kirjeldavad sõnade eesmärki, näiteks muusika esitamine, taimeri seadistamine või toidu tellimine. Olemid näitavad, millele kavatsus viitab, näiteks albumile, taimeri kestusele või toidu liigile. Igal mudeli tõlgendataval lausel peaks olema vähemalt üks kavatsus ja soovi korral üks või mitu olemit.

Mõned näited:

| Lause                                            | Kavatsus           | Olemid                                   |
| --------------------------------------------------- | ---------------- | ------------------------------------------ |
| „Esita Taylor Swifti uusim album”             | *muusika esitamine*     | *Taylor Swifti uusim album*         |
| „Seadista 3-minutiline taimer”                              | *taimeri seadistamine*    | *3 minutit*                                |
| „Tühista mu taimer”                                   | *taimeri tühistamine* | Puuduvad                                       |
| „Telli 3 suurt ananassipitsat ja Caesari salat” | *toidu tellimine*     | *3 suurt ananassipitsat*, *Caesari salat* |

✅ Milline oleks teie varem välja mõeldud lause kavatsus ja milliseid olemeid see sisaldaks?

LUIS-i treenimiseks määrate kõigepealt olemid. Need võivad olla kindel terminite loend või tekstist õpitavad. Näiteks võiksite esitada menüüs pakutavate toitude kindla loendi koos iga sõna variantidega (ehk sünonüümidega) näiteks *baklažaan* ja *aubergine* sõna *aubergine*. variantidena. LUIS-is on ka valmisolemeid, mida saab kasutada, näiteks arvud ja asukohad.

Taimeri seadistamiseks võiks kasutada üht olemit, mille puhul kasutatakse kellaaja jaoks valmis arvulemeid, ja teist ajaühikute jaoks, näiteks minutid ja sekundid. Igal ühikul oleks mitu varianti, et hõlmata ainsuse ja mitmuse vorme, näiteks „minut” ja „minutit”.

Kui olemid on määratletud, loote kavatsused. Mudel õpib need teie esitatud näidislausete põhjal (mida nimetatakse lausungiteks). Näiteks kavatsuse *taimeri seadistamine* jaoks võiksite esitada järgmised laused:

* `set a 1 second timer`
* `set a timer for 1 minute and 12 seconds`
* `set a timer for 3 minutes`
* `set a 9 minute 30 second timer`

Seejärel määrate LUIS-is, millised lauseosad vastavad olemitele:

![Lause „seadista taimer üheks minutiks ja 12 sekundiks” jaotatuna olemiteks](../../../../../translated_images/et/sentence-as-intent-entities.301401696f992259.webp)

Lause `set a timer for 1 minute and 12 seconds` kavatsus on `set timer`. Sellel on ka kaks olemit, millest kummalgi on üks väärtus:

|            | aeg | ühik   |
| ---------- | ---: | ------ |
| 1 minut   | 1    | minut |
| 12 sekundit | 12   | sekund |

Hea mudeli treenimiseks vajate mitmesuguseid näidislauseid, mis hõlmaksid eri viise sama soovi väljendamiseks.

> 💁 Nagu iga tehisintellekti mudeli puhul, mida rohkem ja täpsemaid andmeid treenimiseks kasutate, seda parem on mudel.

✅ Mõelge eri viisidele, kuidas võiksite sama asja küsida ja eeldada, et inimene saab sellest aru.

### Ülesanne – olemite lisamine keele mõistmise mudelisse

Taimeri jaoks peate lisama kaks olemit – ühe ajaühiku jaoks (minutid või sekundid)ja teise minutite või sekundite arvu jaoks.

LUIS-i portaali kasutamise juhised leiate Microsoft Docsi dokumentatsioonist [„Kiirjuhend: rakenduse loomine LUIS-i portaalis”.](https://docs.microsoft.com/azure/cognitive-services/luis/luis-get-started-create-app?WT.mc_id=academic-17441-jabenn).

1. Valige LUIS-i portaalis vahekaart *Olemid* ja lisage *arvu* valmisolemid, valides nupu **Lisa valmisolemid** ja seejärel loendist *arvu* .

1. Looge ajaühiku jaoks uus olem, kasutades nuppu **Loo** . Pange olemi nimeks `time unit` ja määrake tüübiks *Loend*. Lisage väärtused `minute` ja `second` loendisse *normaliseeritud väärtused* , lisades ainsuse ja mitmuse vormid loendisse *sünonüümid* . Pärast iga sünonüümi lisamist vajutage klahvi `return` , et lisada see loendisse.

    | Normaliseeritud väärtus | Sünonüümid        |
    | ---------------- | --------------- |
    | minut           | minut, minutid |
    | sekund           | sekund, sekundid |

### Ülesanne – kavatsuste lisamine keele mõistmise mudelisse

1. Valige vahekaardil *Kavatsused* nupp **Loo** uue kavatsuse loomiseks. Pange selle kavatsuse nimeks `set timer`.

1. Sisestage näidetesse eri viisid taimeri seadistamiseks, kasutades minuteid, sekundeid või nii minuteid kui ka sekundeid. Näiteks:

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

    Vaheldage sõnade ja numbritega kirjutatud arve, et mudel õpiks käsitlema mõlemaid.

1. Iga näite sisestamisel hakkab LUIS olemeid tuvastama ning joonib leitud olemid alla ja märgistab need.

    ![Näited, kus LUIS on arvud ja ajaühikud alla jooninud](../../../../../translated_images/et/luis-intent-examples.25716580b2d2723c.webp)

### Ülesanne – mudeli treenimine ja testimine

1. Kui olemid ja kavatsused on seadistatud, saate mudeli treenida, kasutades ülamenüü nuppu **Treeni** . Valige see nupp ja mudel peaks mõne sekundiga treenitud saama. Treenimise ajal on nupp hall, kuid pärast treenimise lõppu aktiveeritakse see uuesti.

1. Valige ülamenüüst nupp **Testi** keele mõistmise mudeli testimiseks. Sisestage näiteks tekst `set a timer for 5 minutes and 4 seconds` ja vajutage sisestusklahvi. Lause kuvatakse tekstivälja all olevas kastis, kuhu selle sisestasite, ning selle all on *kõige tõenäolisem kavatsus*, ehk suurima tõenäosusega tuvastatud kavatsus. See peaks olema `set timer`. Kavatsuse nime järel kuvatakse tõenäosus, et tuvastatud kavatsus on õige.

1. Valige **Kontrolli** suvand, et näha tulemuste üksikasjalikku jaotust. Näete suurima skooriga kavatsust koos selle tõenäosusprotsendiga ning tuvastatud olemite loendeid.

1. Pärast testimise lõpetamist sulgege *Testi* paan.

### Ülesanne – mudeli avaldamine

Selle mudeli kasutamiseks koodist peate selle avaldama. LUIS-is avaldades saate valida testimiseks ettevalmistuskeskkonna või täielikuks väljalaskeks tootmiskeskkonna. Selles õppetunnis sobib ettevalmistuskeskkond.

1. Valige LUIS-i portaalis **Avalda** ülamenüüst.

1. Veenduge, et valitud oleks *ettevalmistuspesa* , seejärel valige **Valmis**. . Rakenduse avaldamisel kuvatakse teatis.

1. Saate seda testida käsuga curl. Curl-käsu koostamiseks vajate kolme väärtust: lõpp-punkti, rakenduse ID-d (rakenduse ID) ja API-võtit. Need leiate ülamenüüst valitavalt vahekaardilt **HALDAMINE** .

    1. Jaotises *Sätted* kopeerige rakenduse ID.

    1. Jaotises *Azure'i ressursid* valige *loomisressurss*, ja kopeerige *primaarvõti* ning *lõpp-punkti URL.*

1. Käivitage järgmine curl-käsk käsuviibas või terminalis:

    ```sh
    curl "<endpoint url>/luis/prediction/v3.0/apps/<app id>/slots/staging/predict" \
          --request GET \
          --get \
          --data "subscription-key=<primary key>" \
          --data "verbose=false" \
          --data "show-all-intents=true" \
          --data-urlencode "query=<sentence>"
    ```

    Asendage `<endpoint url>` Azure'i ressursside jaotises oleva lõpp-punkti URL-iga *Azure'i ressursid* jaotisest.

    Replace `<app id>` with the App ID from the *Settings* section.

    Replace `<primary key>` with the Primary Key from the *Azure Resources* section.

    Replace `<sentence>` with the sentence you want to test with.

1. Selle päringu väljundiks on JSON-dokument, mis sisaldab päringut, peamist kavatsust ja tüüpide kaupa jaotatud olemite loendit.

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

    Ülaltoodud JSON saadi päringuga `set a timer for 45 minutes and 12 seconds`:

    * The `set timer` was the top intent with a probability of 97%.
    * Two *number* entities were detected, `45` and `12`.
    * Two *time-unit* entities were detected, `minute` and `second`.

## Kasuta keelemõistmise mudelit

Pärast avaldamist saab LUIS-i mudelit koodist välja kutsuda. Eelmistes õppetundides kasutasid IoT Hubi pilveteenustega suhtlemiseks, telemeetria saatmiseks ja käskude kuulamiseks. See on väga asünkroonne: pärast telemeetria saatmist ei oota sinu kood vastust ning kui pilveteenus ei tööta, ei saa sa sellest teada.

Nutika taimeri puhul soovime vastust kohe, et saaksime kasutajale öelda, et taimer on seadistatud, või teavitada teda, kui pilveteenused pole saadaval. Selleks kutsub meie IoT-seade IoT Hubile toetumise asemel otse veebipääsupunkti.

Selle asemel, et kutsuda LUIS-i IoT-seadmest, võid kasutada serverita koodi teist tüüpi päästikuga – HTTP-päästikuga. See võimaldab sinu funktsioonirakendusel REST-päringuid kuulata ja neile vastata. See funktsioon on REST-pääsupunkt, mida sinu seade saab välja kutsuda.

> 💁 Kuigi saad LUIS-i otse oma IoT-seadmest välja kutsuda, on parem kasutada näiteks serverita koodi. Nii pead LUIS-i rakenduse muutmisel, näiteks parema mudeli või teises keeles mudeli treenimisel, värskendama ainult pilvekoodi, mitte juurutama koodi uuesti potentsiaalselt tuhandetesse või miljonitesse IoT-seadmetesse.

### Ülesanne – loo serverita funktsioonirakendus

1. Loo Azure Functionsi rakendus nimega `smart-timer-trigger`, ja ava see VS Code'is

1. Lisa sellele rakendusele HTTP-päästik nimega `speech-trigger` kasutades VS Code'i terminalis järgmist käsku:

    ```sh
    func new --name text-to-timer --template "HTTP trigger"
    ```

    See loob HTTP-päästiku nimega `text-to-timer`.

1. Testi HTTP-päästikut, käivitades funktsioonirakenduse. Käivitamisel näed väljundis loetletud pääsupunkti:

    ```output
    Functions:
    
            text-to-timer: [GET,POST] http://localhost:7071/api/text-to-timer
    ```

    Testi seda, avades [http://localhost:7071/api/text-to-timer](http://localhost:7071/api/text-to-timer) URL-i oma brauseris.

    ```output
    This HTTP triggered function executed successfully. Pass a name in the query string or in the request body for a personalized response.
    ```

### Ülesanne – kasuta keelemõistmise mudelit

1. LUIS-i SDK on saadaval Pipi paketina. Lisa järgmine rida faili `requirements.txt` selle paketi sõltuvuse lisamiseks:

    ```sh
    azure-cognitiveservices-language-luis
    ```

1. Veendu, et VS Code'i terminalis oleks virtuaalkeskkond aktiveeritud, ja käivita Pipi pakettide installimiseks järgmine käsk:

    ```sh
    pip install -r requirements.txt
    ```

    > 💁 Vigade korral võib olla vaja Pipi järgmise käsuga täiendada:
    >
    > ```sh
    > pip install --upgrade pip
    > ```

1. Lisa faili `local.settings.json` uued kirjed, mis sisaldavad sinu LUIS-i API-võtit, lõpp-punkti URL-i ja rakenduse ID-d LUIS-i portaali vahekaardi **HALDAMINE** jaotisest:

    ```JSON
    "LUIS_KEY": "<primary key>",
    "LUIS_ENDPOINT_URL": "<endpoint url>",
    "LUIS_APP_ID": "<app id>"
    ```

    Asenda `<endpoint url>` lõpp-punkti URL-iga jaotises *Azure'i ressursid* vahekaardi **HALDAMINE** jaotises. See on `https://<location>.api.cognitive.microsoft.com/`.

    Replace `<app id>` with the App ID from the *Settings* section of the **MANAGE** tab.

    Replace `<primary key>` with the Primary Key from the *Azure Resources* section of the **MANAGE** tab.

1. Lisa faili `__init__.py` järgmised impordid:

    ```python
    import json
    import os
    from azure.cognitiveservices.language.luis.runtime import LUISRuntimeClient
    from msrest.authentication import CognitiveServicesCredentials
    ```

    See impordib mõned süsteemiteegid ning LUIS-iga suhtlemiseks vajalikud teegid.

1. Kustuta faili `main` meetodi sisu ja lisa järgmine kood:

    ```python
    luis_key = os.environ['LUIS_KEY']
    endpoint_url = os.environ['LUIS_ENDPOINT_URL']
    app_id = os.environ['LUIS_APP_ID']
    
    credentials = CognitiveServicesCredentials(luis_key)
    client = LUISRuntimeClient(endpoint=endpoint_url, credentials=credentials)
    ```

    See laadib sinu LUIS-i rakenduse jaoks lisatud väärtused failist `local.settings.json` , loob sinu API-võtmega mandaadiobjekti ja seejärel LUIS-i kliendiobjekti LUIS-i rakendusega suhtlemiseks.

1. Seda HTTP-päästikut kutsutakse välja JSON-ina edastatud mõistetava tekstiga, mis asub atribuudis nimega `text`. Järgmine kood eraldab väärtuse HTTP-päringu sisust ja logib selle konsooli. Lisa see kood `main` funktsiooni:

    ```python
    req_body = req.get_json()
    text = req_body['text']
    logging.info(f'Request - {text}')
    ```

1. LUIS-ilt küsitakse ennustusi, saates ennustuspäringu – JSON-dokumendi, mis sisaldab ennustatavat teksti. Loo see järgmise koodiga:

    ```python
    prediction_request = { 'query' : text }
    ```

1. Seejärel saab selle päringu saata LUIS-ile, kasutades pesa, kuhu sinu rakendus avaldati:

    ```python
    prediction_response = client.prediction.get_slot_prediction(app_id, 'Staging', prediction_request)
    ```

1. Ennustuse vastus sisaldab peamist kavatsust – suurima ennustusskooriga kavatsust – ja olemeid. Kui peamine kavatsus on `set timer`, saab taimeri jaoks vajaliku aja leidmiseks olemid läbi lugeda:

    ```python
    if prediction_response.prediction.top_intent == 'set timer':
        numbers = prediction_response.prediction.entities['number']
        time_units = prediction_response.prediction.entities['time unit']
        total_seconds = 0
    ```

    Olemi `number` väärtused on arvude massiiv. Näiteks kui ütlesid *"Seadista taimer neljaks minutiks ja 17 sekundiks."*, siis `number` massiiv sisaldab kahte täisarvu: 4 ja 17.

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

    See kood määrab ka taimeri kogukestuse sekundites. See väärtus arvutatakse olemite väärtuste põhjal.

1. Olemid pole omavahel seotud, kuid võime teha nende kohta mõned eeldused. Need on kõnelemise järjekorras, seega saab massiivi positsiooni järgi määrata, milline arv millisele ajaühikule vastab. Näiteks:

    * *"Seadista taimer 30 sekundiks"* – sellel on üks arv, `30`ja üks ajaühik, `second` seega vastab ainus arv ainsale ajaühikule.
    * *"Seadista taimer 2 minutiks ja 30 sekundiks"* – sellel on kaks arvu, `2` ja `30`, ning kaks ajaühikut, `minute` ja `second` , seega käib esimene arv esimese ajaühiku kohta (2 minutit), teine arv aga teise ajaühiku kohta (30 sekundit).

    Järgmine kood leiab arvuolemites olevate üksuste arvu ja kasutab seda iga massiivi esimese elemendi, seejärel teise jne eraldamiseks. Lisa see kood `if` ploki sisse.

    ```python
    for i in range(0, len(numbers)):
        number = numbers[i]
        time_unit = time_units[i][0]
    ```

    Päringu *"Seadista taimer neljaks minutiks ja 17 sekundiks."*, puhul käib see tsükkel kaks korda ja annab järgmised väärtused:

    | loop count | `number` | `time_unit` |
    | ---------: | -------: | ----------- |
    | 0          | 4        | minute      |
    | 1          | 17       | second      |

1. Selles tsüklis kasuta arvu ja ajaühikut taimeri kogukestuse arvutamiseks: lisa iga minuti eest 60 sekundit ning sekundite korral vastav arv sekundeid.

    ```python
    if time_unit == 'minute':
        total_seconds += number * 60
    else:
        total_seconds += number
    ```

1. Pärast seda olemite tsüklit logi taimeri kogukestus:

    ```python
    logging.info(f'Timer required for {total_seconds} seconds')
    ```

1. Funktsioon peab tagastama sekundite arvu HTTP-vastusena. Lisa `if` ploki lõppu järgmine kood:

    ```python
    payload = {
        'seconds': total_seconds
    }
    return func.HttpResponse(json.dumps(payload), status_code=200)
    ```

    See kood loob koormuse, mis sisaldab taimeri sekundite koguarvu, teisendab selle JSON-stringiks ja tagastab selle HTTP-tulemusena olekukoodiga 200, mis tähendab, et päring õnnestus.

1. Lõpuks, väljaspool `if` plokki, käsitle olukorda, kus kavatsust ei tuvastatud, tagastades veakoodi:

    ```python
    return func.HttpResponse(status_code=404)
    ```

    404 on olekukood, mis tähendab *ei leitud*.

1. Käivita funktsioonirakendus ja katseta seda käsuga curl.

    ```sh
    curl --request POST 'http://localhost:7071/api/text-to-timer' \
         --header 'Content-Type: application/json' \
         --include \
         --data '{"text":"<text>"}'
    ```

    Asenda `<text>` oma päringu tekstiga, näiteks `set a 2 minutes 27 second timer`.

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

    Käsk curl tagastab järgmise:

    ```output
    HTTP/1.1 200 OK
    Date: Tue, 29 Jun 2021 01:14:11 GMT
    Content-Type: text/plain; charset=utf-8
    Server: Kestrel
    Transfer-Encoding: chunked
    
    {"seconds": 147}
    ```

    Taimeri sekundite arv on väärtuses `"seconds"` .

> 💁 Selle koodi leiad kaustast [code/functions](../../../../../6-consumer/lessons/2-language-understanding/code/functions) .

### Ülesanne – muuda oma funktsioon IoT-seadmele kättesaadavaks

1. Selleks et IoT-seade saaks sinu REST-pääsupunkti välja kutsuda, peab ta teadma URL-i. Varem kasutasid sellele juurdepääsuks `localhost`, mis on otsetee kohaliku arvuti REST-pääsupunktidele juurdepääsuks. Et sinu IoT-seade sellele ligi pääseks, pead kas avaldama funktsiooni pilves või hankima IP-aadressi, mille kaudu sellele kohalikult juurde pääseda.

    > ⚠️ Kui kasutad Wio Terminali, on funktsioonirakendust lihtsam käitada kohalikult, sest see sõltub teekidest, mis ei võimalda funktsioonirakendust juurutada samal viisil nagu varem. Käivita funktsioonirakendus kohalikult ja pääse sellele ligi oma arvuti IP-aadressi kaudu. Kui soovid selle siiski pilve juurutada, antakse hilisemas õppetunnis selle kohta juhised.

    * Avalda Functionsi rakendus – järgi varasemate õppetundide juhiseid, et avaldada funktsioonirakendus pilves. Pärast avaldamist on URL `https://<APP_NAME>.azurewebsites.net/api/text-to-timer`, kus `<APP_NAME>` on sinu funktsioonirakenduse nimi. Avalda kindlasti ka kohalikud sätted.

      HTTP-päästikud on vaikimisi kaitstud funktsioonirakenduse võtmega. Selle võtme leidmiseks käivita järgmine käsk:

      ```sh
      az functionapp keys list --resource-group smart-timer \
                               --name <APP_NAME>                               
      ```

      Kopeeri väärtus `default` kirjest jaotisest `functionKeys` .

      ```output
      {
        "functionKeys": {
          "default": "sQO1LQaeK9N1qYD6SXeb/TctCmwQEkToLJU6Dw8TthNeUH8VA45hlA=="
        },
        "masterKey": "RSKOAIlyvvQEQt9dfpabJT018scaLpQu9p1poHIMCxx5LYrIQZyQ/g==",
        "systemKeys": {}
      }
      ```

      See võti tuleb lisada URL-ile päringuparameetrina, seega on lõplik URL `https://<APP_NAME>.azurewebsites.net/api/text-to-timer?code=<FUNCTION_KEY>`, kus `<APP_NAME>` on sinu funktsioonirakenduse nimi ja  `<FUNCTION_KEY>` on sinu vaikefunktsiooni võti.

      > 💁 You can change the type of authorization of the HTTP trigger using `authlevel` setting in the `function.json` file. You can read more about this in the [configuration section of the Azure Functions HTTP trigger documentation on Microsoft docs](https://docs.microsoft.com/azure/azure-functions/functions-bindings-http-webhook-trigger?WT.mc_id=academic-17441-jabenn&tabs=python#configuration).

    * Run the functions app locally, and access using the IP address - you can get the IP address of your computer on your local network, and use that to build the URL.

      Find your IP address:

      * On Windows 10, follow the [find your IP address guide](https://support.microsoft.com/windows/find-your-ip-address-f21a9bbc-c582-55cd-35e0-73431160a1b9?WT.mc_id=academic-17441-jabenn)
      * On macOS, follow the [how to find you IP address on a Mac guide](https://www.hellotech.com/guide/for/how-to-find-ip-address-on-mac)
      * On linux, follow the section on finding your private IP address in the [how to find your IP address in Linux guide](https://opensource.com/article/18/5/how-find-ip-address-linux)

      Once you have your IP address, you will able to access the function at `http://<IP_ADDRESS>:7071/api/text-to-timer`, where `<IP_ADDRESS>` will be your IP address, for example `http://192.168.1.10:7071/api/text-to-timer`.

      > 💁 Not that this uses port 7071, so after the IP address you will need to have `:7071`.

      > 💁 This will only work if your IoT device is on the same network as your computer.

1. Testi lõpp-punkti, kasutades sellele juurdepääsuks curl-i.

---

## 🚀 Väljakutse

Sama asja taotlemiseks on palju võimalusi, näiteks taimeri seadistamine. Mõtle selle tegemiseks eri viisidele ja kasuta neid oma LUIS-i rakenduses näidetena. Katseta neid, et näha, kui hästi sinu mudel suudab tulla toime taimeri seadistamise eri viisidega.

## Loengujärgne viktoriin

[Loengujärgne viktoriin](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/44)

## Kordamine ja iseseisev õpe

* Loe lisaks LUIS-i ja selle võimaluste kohta lehel [Keele mõistmine (LUIS) dokumentatsioonilehel Microsoft Docsis](https://docs.microsoft.com/azure/cognitive-services/luis/?WT.mc_id=academic-17441-jabenn)
* Loe lisaks keele mõistmise kohta lehel [Vikipeedia loomuliku keele mõistmise lehel](https://wikipedia.org/wiki/Natural-language_understanding)
* Loe lisaks HTTP-päästikute kohta [Azure Functionsi HTTP-päästikute dokumentatsioonis Microsoft Docsis](https://docs.microsoft.com/azure/azure-functions/functions-bindings-http-webhook-trigger?WT.mc_id=academic-17441-jabenn&tabs=python)

## Ülesanne

[Tühista taimer](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Lahtiütlus**:
See dokument on tõlgitud kasutades AI tõlketeenust [Co-op Translator](https://github.com/Azure/co-op-translator). Kuigi me püüdleme täpsuse poole, palun pange tähele, et automatiseeritud tõlgetes võib esineda vigu või ebatäpsusi. Originaaldokument selle emakeeles tuleks pidada autoriteetseks allikaks. Olulise teabe puhul soovitatakse kasutada professionaalset inimtõlget. Me ei vastuta selle tõlkega seotud eksimustest või valesti mõistmistest.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->