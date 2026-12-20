# Ymmärrä kieltä

![Yleiskatsaus oppituntiin sketchnote-kuvana](../../../../../translated_images/fi/lesson-22.6148ea28500d9e00.webp)

> Sketchnote-kuvan tekijä: [Nitya Narasimhan](https://github.com/nitya). Napsauta kuvaa nähdäksesi sen suurempana.

## Ennakkotietovisa

[Ennakkotietovisa](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/43)

## Johdanto

Edellisessä oppitunnissa muunsit puheen tekstiksi. Jotta tätä voitaisiin käyttää älykkään ajastimen ohjelmointiin, koodisi täytyy ymmärtää, mitä sanottiin. Voisit olettaa käyttäjän sanovan vakiomuotoisen lauseen, kuten ”Aseta 3 minuutin ajastin”, ja jäsentää sen selvittääksesi ajastimen keston. Tämä ei kuitenkaan olisi kovin käyttäjäystävällistä. Jos käyttäjä sanoisi ”Aseta ajastin 3 minuutiksi”, sinä tai minä ymmärtäisimme, mitä hän tarkoittaa, mutta koodisi ei ymmärtäisi, sillä se odottaisi vakiomuotoista lausetta.

Tässä kohtaa tarvitaan kielen ymmärtämistä: tekoälymallit tulkitsevat tekstiä ja palauttavat tarvittavat tiedot. Esimerkiksi ne pystyvät käsittelemään sekä lauseen ”Aseta 3 minuutin ajastin” että lauseen ”Aseta ajastin 3 minuutiksi” ja ymmärtämään, että ajastimeen tarvitaan 3 minuuttia.

Tässä oppitunnissa opit kielen ymmärtämisen malleista sekä niiden luomisesta, kouluttamisesta ja käyttämisestä koodissasi.

Tässä oppitunnissa käsittelemme seuraavia aiheita:

* [Kielen ymmärtäminen](#language-understanding)
* [Kielen ymmärtämismallin luominen](#create-a-language-understanding-model)
* [Tarkoitteet ja entiteetit](#intents-and-entities)
* [Kielen ymmärtämismallin käyttäminen](#use-the-language-understanding-model)

## Kielen ymmärtäminen

Ihmiset ovat käyttäneet kieltä viestintään satojatuhansia vuosia. Viestimme sanoilla, äänillä tai teoilla ja ymmärrämme sanotun: sekä sanojen, äänten tai tekojen merkityksen että niiden asiayhteyden. Ymmärrämme vilpittömyyden ja sarkasmin, joten samat sanat voivat tarkoittaa eri asioita äänensävystämme riippuen.

✅ Mieti viimeaikaisia keskustelujasi. Kuinka suuri osa keskustelusta olisi tietokoneelle vaikea ymmärtää, koska se edellyttää asiayhteyden tuntemista?

Kielen ymmärtäminen, jota kutsutaan myös luonnollisen kielen ymmärtämiseksi, on osa tekoälyn alaa, jota kutsutaan luonnollisen kielen käsittelyksi (eli NLP:ksi), ja siinä keskitytään luetun ymmärtämiseen eli sanojen ja lauseiden yksityiskohtien ymmärtämiseen. Jos käytät ääniavustajaa, kuten Alexaa tai Siriä, olet käyttänyt kielen ymmärtämisen palveluita. Nämä taustalla toimivat tekoälypalvelut muuntavat lauseen ”Alexa, soita Taylor Swiftin uusin albumi” siihen, että tyttäreni tanssii olohuoneessa lempikappaleidensa tahtiin.

> 💁 Tietokoneilla on kaikesta kehityksestään huolimatta vielä pitkä matka siihen, että ne todella ymmärtäisivät tekstiä. Kun puhumme kielen ymmärtämisestä tietokoneiden yhteydessä, emme tarkoita mitään lähellekään ihmisten viestinnän tasoista. Tarkoitamme joidenkin sanojen käsittelyä ja keskeisten tietojen poimimista niistä.

Ihmisinä ymmärrämme kieltä juuri ajattelematta asiaa. Jos pyytäisin toista ihmistä ”soittamaan Taylor Swiftin uusimman albumin”, hän ymmärtäisi vaistomaisesti, mitä tarkoitan. Tietokoneelle tämä on vaikeampaa. Sen pitäisi käsitellä puheesta tekstiksi muunnetut sanat ja selvittää niistä seuraavat tiedot:

* Musiikkia pitää soittaa
* Musiikin esittäjä on Taylor Swift
* Kyseessä on useita kappaleita sisältävä kokonainen albumi, jonka kappaleet ovat tietyssä järjestyksessä
* Taylor Swiftillä on useita albumeita, joten ne täytyy järjestää julkaisujärjestykseen ja valita niistä uusin

✅ Mieti muita pyyntöjä, joita olet esittänyt, esimerkiksi kahvia tilatessasi tai pyytäessäsi perheenjäsentä ojentamaan jotakin. Yritä jakaa ne tietoihin, jotka tietokoneen pitäisi poimia ymmärtääkseen lauseen.

Kielen ymmärtämismallit ovat tekoälymalleja, jotka koulutetaan poimimaan kielestä tiettyjä tietoja ja sitten tiettyjä tehtäviä varten siirto-oppimisen avulla. Tämä tapahtuu samalla tavalla kuin koulutit Custom Vision -mallin pienellä kuvajoukolla. Voit ottaa mallin ja kouluttaa sitä sitten käyttämällä tekstiä, jonka haluat sen ymmärtävän.

## Kielen ymmärtämismallin luominen

![LUIS-logo](../../../../../translated_images/fi/luis-logo.5cb4f3e88c020ee6.webp)

Voit luoda kielen ymmärtämismalleja Microsoftin LUIS-palvelulla. Se on Cognitive Services -palvelukokonaisuuteen kuuluva kielen ymmärtämisen palvelu.

### Tehtävä – luo luontiresurssi

LUIS-palvelun käyttämiseksi sinun täytyy luoda luontiresurssi.

1. Luo luontiresurssi seuraavalla komennolla omassa `smart-timer` resurssiryhmässäsi:

    ```python
    az cognitiveservices account create --name smart-timer-luis-authoring \
                                        --resource-group smart-timer \
                                        --kind LUIS.Authoring \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    Korvaa `<location>` sijainnilla, jota käytit resurssiryhmää luodessasi.

    > ⚠️ LUIS isn't available in all regions, so if you get the following error:
    >
    > ```output
    > InvalidApiSetId: The account type 'LUIS.Authoring' is either invalid or unavailable in given region.
    > ```
    >
    > valitse jokin muu alue.

    This will create a free-tier LUIS authoring resource.

### Tehtävä – luo kielen ymmärtämissovellus

1. Avaa selaimessasi LUIS-portaali osoitteessa [luis.ai](https://luis.ai?WT.mc_id=academic-17441-jabenn) ja kirjaudu sisään samalla tilillä, jota olet käyttänyt Azuren kanssa.

1. Valitse valintaikkunan ohjeiden mukaisesti Azure-tilauksesi ja valitse sitten `smart-timer-luis-authoring` juuri luomasi resurssi.

1. Valitse *Conversation apps* -luettelosta **New app** -painike luodaksesi uuden sovelluksen. Anna uudelle sovellukselle nimeksi `smart-timer`ja aseta *Culture* kieleksesi.

    > 💁 Tässä on kenttä ennusteresurssia varten. Voit luoda toisen resurssin pelkästään ennustamista varten, mutta maksuton luontiresurssi sallii 1 000 ennustetta kuukaudessa, minkä pitäisi riittää kehitystyöhön, joten voit jättää kentän tyhjäksi.

1. Lue sovelluksen luomisen jälkeen näkyviin tuleva opas, jotta ymmärrät kielen ymmärtämismallin kouluttamiseen tarvittavat vaiheet. Sulje opas, kun olet valmis.

## Tarkoitteet ja entiteetit

Kielen ymmärtäminen perustuu *tarkoitteisiin* ja *entiteetteihin*. Tarkoitteet kuvaavat sanojen tarkoitusta, kuten musiikin soittamista, ajastimen asettamista tai ruoan tilaamista. Entiteetit ovat asioita, joihin tarkoitteessa viitataan, kuten albumi, ajastimen kesto tai ruoan tyyppi. Jokaisella mallin tulkitsemalla lauseella pitäisi olla vähintään yksi tarkoite ja haluttaessa yksi tai useampi entiteetti.

Esimerkkejä:

| Lause                                            | Tarkoite           | Entiteetit                                   |
| --------------------------------------------------- | ---------------- | ------------------------------------------ |
| ”Soita Taylor Swiftin uusin albumi”             | *soita musiikkia*     | *Taylor Swiftin uusin albumi*         |
| ”Aseta 3 minuutin ajastin”                              | *aseta ajastin*    | *3 minuuttia*                                |
| ”Peruuta ajastimeni”                                   | *peruuta ajastin* | Ei mitään                                       |
| ”Tilaa 3 isoa ananaspizzaa ja caesarsalaatti” | *tilaa ruokaa*     | *3 isoa ananaspizzaa*, *caesarsalaatti* |

✅ Mitä aiemmin miettimiesi lauseiden tarkoite ja mahdolliset entiteetit olisivat?

LUIS-mallin kouluttamiseksi määrität ensin entiteetit. Ne voivat olla kiinteä termiluettelo tai ne voidaan oppia tekstistä. Voit esimerkiksi antaa kiinteän luettelon ruokalistasi ruoista ja niiden muunnelmista (eli synonyymeistä) kuten *munakoiso* ja *aubergine* sanan *aubergine*. LUIS sisältää myös valmiita entiteettejä, joita voi käyttää, kuten lukuja ja sijainteja.

Ajastimen asettamista varten voisit käyttää yhtä entiteettiä, joka hyödyntää ajan ilmaisemiseen valmista luku-entiteettiä, ja toista entiteettiä yksiköille, kuten minuuteille ja sekunneille. Jokaisella yksiköllä olisi useita muunnelmia yksikkö- ja monikkomuotojen kattamiseksi, kuten minute ja minutes.

Kun entiteetit on määritetty, luot tarkoitteet. Malli oppii ne antamiesi esimerkkilauseiden perusteella. Näitä lauseita kutsutaan (ilmauksiksi). Esimerkiksi *aseta ajastin* -tarkoitteelle voisit antaa seuraavat lauseet:

* `set a 1 second timer`
* `set a timer for 1 minute and 12 seconds`
* `set a timer for 3 minutes`
* `set a 9 minute 30 second timer`

Määritä sen jälkeen LUIS-palvelussa, mitkä näiden lauseiden osat vastaavat entiteettejä:

![Lause ”aseta ajastin 1 minuutiksi ja 12 sekunniksi” jaettuna entiteetteihin](../../../../../translated_images/fi/sentence-as-intent-entities.301401696f992259.webp)

Lauseella `set a timer for 1 minute and 12 seconds` on tarkoite `set timer`. Siinä on myös 2 entiteettiä, joilla kummallakin on 2 arvoa:

|            | aika | yksikkö   |
| ---------- | ---: | ------ |
| 1 minuutti   | 1    | minuutti |
| 12 sekuntia | 12   | sekunti |

Hyvän mallin kouluttamiseksi tarvitset erilaisia esimerkkilauseita, jotka kattavat ne monet eri tavat, joilla joku saattaa pyytää samaa asiaa.

> 💁 Kuten minkä tahansa tekoälymallin kohdalla, mitä enemmän ja mitä tarkempaa dataa käytät kouluttamiseen, sitä parempi malli on.

✅ Mieti erilaisia tapoja pyytää samaa asiaa niin, että odotat ihmisen ymmärtävän pyyntösi.

### Tehtävä – lisää entiteettejä kielen ymmärtämismalleihin

Ajastinta varten sinun täytyy lisätä 2 entiteettiä: yksi ajan yksikölle (minuuteille tai sekunneille)ja toinen minuuttien tai sekuntien määrälle.

Ohjeet LUIS-portaalin käyttämiseen löytyvät [Microsoft Learnin dokumentaatiosta: Quickstart: Build your app in LUIS portal](https://docs.microsoft.com/azure/cognitive-services/luis/luis-get-started-create-app?WT.mc_id=academic-17441-jabenn).

1. Valitse LUIS-portaalissa *Entities* -välilehti ja lisää *number* valmis entiteetti valitsemalla **Add prebuilt entity** -painike ja valitsemalla sitten *number* luettelosta.

1. Luo ajan yksikölle uusi entiteetti käyttämällä **Create** -painiketta. Anna entiteetille nimeksi `time unit` ja määritä sen tyypiksi *List*. Lisää arvot `minute` ja `second` luetteloon *Normalized values* ja lisää yksikkö- ja monikkomuodot *synonyms* -luetteloon. Lisää synonyymi luetteloon painamalla `return` kunkin synonyymin lisäämisen jälkeen.

    | Normalisoitu arvo | Synonyymit        |
    | ---------------- | --------------- |
    | minuutti           | minuutti, minuutit |
    | sekunti           | sekunti, sekunnit |

### Tehtävä – lisää tarkoitteita kielen ymmärtämismalleihin

1. Valitse *Intents* -välilehdeltä **Create** -painike luodaksesi uuden tarkoitteen. Anna tarkoitteelle nimeksi `set timer`.

1. Kirjoita esimerkkeihin erilaisia tapoja asettaa ajastin minuuteilla, sekunneilla tai niiden yhdistelmillä. Esimerkkejä:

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

    Käytä vuorotellen sanoina kirjoitettuja ja numeroin ilmaistuja lukuja, jotta malli oppii käsittelemään molempia.

1. Kun lisäät esimerkkejä, LUIS alkaa tunnistaa entiteettejä ja alleviivaa sekä merkitsee löytämänsä entiteetit.

    ![Esimerkkejä, joissa LUIS on alleviivannut luvut ja ajan yksiköt](../../../../../translated_images/fi/luis-intent-examples.25716580b2d2723c.webp)

### Tehtävä – kouluta ja testaa malli

1. Kun entiteetit ja tarkoitteet on määritetty, voit kouluttaa mallin ylävalikon **Train** -painikkeella. Napsauta painiketta, niin malli koulutetaan muutamassa sekunnissa. Painike näkyy harmaana koulutuksen aikana ja aktivoituu uudelleen, kun koulutus on valmis.

1. Valitse ylävalikosta **Test** -painike testataksesi kielen ymmärtämismallia. Kirjoita esimerkiksi `set a timer for 5 minutes and 4 seconds` ja paina rivinvaihtonäppäintä. Lause näkyy kirjoituskentän alapuolella olevassa ruudussa, ja sen alla näkyy *paras tarkoite*, eli todennäköisimmin tunnistettu tarkoite. Sen pitäisi olla `set timer`. Tarkoitteen nimen perässä näkyy todennäköisyys sille, että tunnistettu tarkoite on oikea.

1. Valitse **Inspect** -vaihtoehto nähdäksesi tulosten erittelyn. Näet parhaan pistemäärän saaneen tarkoitteen ja sen prosentuaalisen todennäköisyyden sekä luettelot tunnistetuista entiteeteistä.

1. Sulje *Test* -ruutu, kun olet suorittanut testauksen.

### Tehtävä – julkaise malli

Jotta voit käyttää tätä mallia koodista, sinun täytyy julkaista se. Kun julkaiset mallin LUIS-palvelusta, voit julkaista sen joko testaukseen tarkoitettuun esiversioympäristöön tai täysimääräiseen julkaisuun tarkoitettuun tuotantoympäristöön. Tässä oppitunnissa esiversioympäristö riittää.

1. Valitse LUIS-portaalissa **Publish** -painike ylävalikosta.

1. Varmista, että *Staging slot* on valittuna, ja valitse sitten **Done**. Näet ilmoituksen, kun sovellus on julkaistu.

1. Voit testata tätä curl-komennolla. Curl-komennon muodostamiseen tarvitset kolme arvoa: päätepisteen, sovelluksen tunnuksen (App ID) ja API-avaimen. Nämä löytyvät ylävalikosta valittavalta **MANAGE** -välilehdeltä.

    1. Kopioi *Settings* -osiosta App ID

    1. Valitse *Azure Resources* -osiosta *Authoring Resource*, ja kopioi *Primary Key* ja *Endpoint URL*

1. Suorita seuraava curl-komento komentokehotteessa tai terminaalissa:

    ```sh
    curl "<endpoint url>/luis/prediction/v3.0/apps/<app id>/slots/staging/predict" \
          --request GET \
          --get \
          --data "subscription-key=<primary key>" \
          --data "verbose=false" \
          --data "show-all-intents=true" \
          --data-urlencode "query=<sentence>"
    ```

    Korvaa `<endpoint url>` Azure Resources *-osion Endpoint URL -arvolla* .

    Replace `<app id>` with the App ID from the *Settings* section.

    Replace `<primary key>` with the Primary Key from the *Azure Resources* section.

    Replace `<sentence>` with the sentence you want to test with.

1. Tämän kutsun tulosteena on JSON-asiakirja, jossa kuvataan kysely, tärkein intentio ja tyypin mukaan jaoteltu entiteettiluettelo.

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

    Yllä oleva JSON saatiin tekemällä kysely käyttäen `set a timer for 45 minutes and 12 seconds`:

    * The `set timer` was the top intent with a probability of 97%.
    * Two *number* entities were detected, `45` and `12`.
    * Two *time-unit* entities were detected, `minute` and `second`.

## Käytä luonnollisen kielen ymmärtämismallia

Julkaisemisen jälkeen LUIS-mallia voidaan kutsua koodista. Aiemmissa oppitunneissa olet käyttänyt IoT Hubia viestintään pilvipalveluiden kanssa: telemetrian lähettämiseen ja komentojen kuuntelemiseen. Tämä on hyvin asynkronista – telemetrian lähettämisen jälkeen koodisi ei odota vastausta, etkä tietäisi, jos pilvipalvelu ei ole käytettävissä.

Älykkään ajastimen tapauksessa haluamme vastauksen heti, jotta voimme kertoa käyttäjälle, että ajastin on asetettu, tai ilmoittaa, etteivät pilvipalvelut ole käytettävissä. Tätä varten IoT-laitteemme kutsuu suoraan verkon päätepistettä sen sijaan, että käyttäisi IoT Hubia.

Sen sijaan, että kutsuisit LUISia IoT-laitteesta, voit käyttää palvelimetonta koodia, jossa on toisenlainen käynnistin – HTTP-käynnistin. Näin funktiosovelluksesi voi kuunnella REST-pyyntöjä ja vastata niihin. Tämä funktio toimii REST-päätepisteenä, jota laitteesi voi kutsua.

> 💁 Vaikka voit kutsua LUISia suoraan IoT-laitteestasi, on parempi käyttää esimerkiksi palvelimetonta koodia. Näin sinun tarvitsee päivittää vain pilvikoodisi, kun haluat vaihtaa kutsuttavaa LUIS-sovellusta – esimerkiksi koulutettuasi paremman mallin tai mallin toisella kielellä. Koodia ei tarvitse ottaa uudelleen käyttöön mahdollisesti tuhansissa tai miljoonissa IoT-laitteissa.

### Tehtävä – luo palvelimeton funktiosovellus

1. Luo Azure Functions -sovellus nimeltä `smart-timer-trigger`ja avaa se VS Codessa

1. Lisää tähän sovellukseen HTTP-käynnistin nimeltä `speech-trigger` suorittamalla seuraava komento VS Coden päätteen sisältä:

    ```sh
    func new --name text-to-timer --template "HTTP trigger"
    ```

    Tämä luo HTTP-käynnistimen nimeltä `text-to-timer`.

1. Testaa HTTP-käynnistin suorittamalla funktiosovellus. Kun se on käynnissä, näet päätepisteen tulosteessa:

    ```output
    Functions:
    
            text-to-timer: [GET,POST] http://localhost:7071/api/text-to-timer
    ```

    Testaa tämä avaamalla [http://localhost:7071/api/text-to-timer](http://localhost:7071/api/text-to-timer) URL-osoite selaimessasi.

    ```output
    This HTTP triggered function executed successfully. Pass a name in the query string or in the request body for a personalized response.
    ```

### Tehtävä – käytä luonnollisen kielen ymmärtämismallia

1. LUISin SDK on saatavilla Pip-pakettina. Lisää seuraava rivi `requirements.txt` tiedostoon lisätäksesi riippuvuuden tähän pakettiin:

    ```sh
    azure-cognitiveservices-language-luis
    ```

1. Varmista, että VS Coden päätteessä on virtuaaliympäristö aktivoituna, ja asenna Pip-paketit seuraavalla komennolla:

    ```sh
    pip install -r requirements.txt
    ```

    > 💁 Jos saat virheitä, sinun on ehkä päivitettävä pip seuraavalla komennolla:
    >
    > ```sh
    > pip install --upgrade pip
    > ```

1. Lisää uusia merkintöjä tiedostoon `local.settings.json` LUISin API-avaimelle, päätepisteen URL-osoitteelle ja sovellustunnukselle, jotka löydät LUIS-portaalin **HALLINTA** -välilehdeltä:

    ```JSON
    "LUIS_KEY": "<primary key>",
    "LUIS_ENDPOINT_URL": "<endpoint url>",
    "LUIS_APP_ID": "<app id>"
    ```

    Korvaa `<endpoint url>` päätepisteen URL-osoitteella, joka löytyy *Azure-resurssit* -osiosta **HALLINTA** -välilehdeltä. Tämä on `https://<location>.api.cognitive.microsoft.com/`.

    Replace `<app id>` with the App ID from the *Settings* section of the **MANAGE** tab.

    Replace `<primary key>` with the Primary Key from the *Azure Resources* section of the **MANAGE** tab.

1. Lisää seuraavat tuonnit tiedostoon `__init__.py` :

    ```python
    import json
    import os
    from azure.cognitiveservices.language.luis.runtime import LUISRuntimeClient
    from msrest.authentication import CognitiveServicesCredentials
    ```

    Tämä tuo joitakin järjestelmäkirjastoja sekä LUISin kanssa vuorovaikuttamiseen tarvittavat kirjastot.

1. Poista tiedoston `main` metodin sisältö ja lisää seuraava koodi:

    ```python
    luis_key = os.environ['LUIS_KEY']
    endpoint_url = os.environ['LUIS_ENDPOINT_URL']
    app_id = os.environ['LUIS_APP_ID']
    
    credentials = CognitiveServicesCredentials(luis_key)
    client = LUISRuntimeClient(endpoint=endpoint_url, credentials=credentials)
    ```

    Tämä lataa LUIS-sovelluksesi arvot `local.settings.json` tiedostosta, luo tunnistetieto-olion API-avaimellasi ja luo sitten LUIS-asiakasolion, jolla voit käyttää LUIS-sovellustasi.

1. Tätä HTTP-käynnistintä kutsutaan välittämällä ymmärrettävä teksti JSON-muodossa, ominaisuudessa nimeltä `text`. Seuraava koodi poimii arvon HTTP-pyynnön rungosta ja kirjaa sen konsoliin. Lisää tämä koodi `main` funktioon:

    ```python
    req_body = req.get_json()
    text = req_body['text']
    logging.info(f'Request - {text}')
    ```

1. LUISilta pyydetään ennusteita lähettämällä ennustepyyntö – JSON-asiakirja, joka sisältää ennustettavan tekstin. Luo pyyntö seuraavalla koodilla:

    ```python
    prediction_request = { 'query' : text }
    ```

1. Pyyntö voidaan sitten lähettää LUISille käyttämällä esituotantopaikkaa, johon sovelluksesi julkaistiin:

    ```python
    prediction_response = client.prediction.get_slot_prediction(app_id, 'Staging', prediction_request)
    ```

1. Ennustevastaus sisältää tärkeimmän intention eli intention, jolla on suurin ennustepistemäärä, sekä entiteetit. Jos tärkein intentio on `set timer`, entiteeteistä voidaan selvittää ajastimeen tarvittava aika:

    ```python
    if prediction_response.prediction.top_intent == 'set timer':
        numbers = prediction_response.prediction.entities['number']
        time_units = prediction_response.prediction.entities['time unit']
        total_seconds = 0
    ```

    Entiteetit `number` ovat numeroita sisältävä taulukko. Jos esimerkiksi sanoit *"Aseta neljän minuutin ja 17 sekunnin ajastin."*, niin `number` -taulukossa on kaksi kokonaislukua: 4 ja 17.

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

    Tässä koodissa määritetään myös ajastimen kokonaisaika sekunteina. Se muodostetaan entiteettien arvoista.

1. Entiteetit eivät ole yhteydessä toisiinsa, mutta voimme tehdä niistä joitakin oletuksia. Ne ovat puhujan sanomassa järjestyksessä, joten taulukon sijainnin avulla voidaan päätellä, mikä luku vastaa mitäkin aikayksikköä. Esimerkiksi:

    * *"Aseta 30 sekunnin ajastin"* – siinä on yksi luku, `30`ja yksi aikayksikkö, `second` joten yksittäinen luku vastaa yksittäistä aikayksikköä.
    * *"Aseta 2 minuutin ja 30 sekunnin ajastin"* – siinä on kaksi lukua, `2` ja `30`sekä kaksi aikayksikköä, `minute` ja `second` joten ensimmäinen luku vastaa ensimmäistä aikayksikköä (2 minuuttia)ja toinen luku toista aikayksikköä (30 sekuntia).

    Seuraava koodi selvittää lukuentiteettien alkioiden määrän ja poimii sen avulla jokaisesta taulukosta ensin ensimmäisen alkion, sitten toisen ja niin edelleen. Lisää tämä `if` lohkon sisään.

    ```python
    for i in range(0, len(numbers)):
        number = numbers[i]
        time_unit = time_units[i][0]
    ```

    Kun sanot *"Aseta neljän minuutin ja 17 sekunnin ajastin."*, silmukka suoritetaan kahdesti, ja arvot ovat seuraavat:

    | loop count | `number` | `time_unit` |
    | ---------: | -------: | ----------- |
    | 0          | 4        | minute      |
    | 1          | 17       | second      |

1. Laske tässä silmukassa luku- ja aikayksikköarvojen avulla ajastimen kokonaisaika. Lisää jokaista minuuttia kohti 60 sekuntia ja sekunneiksi annettu määrä sekunteja.

    ```python
    if time_unit == 'minute':
        total_seconds += number * 60
    else:
        total_seconds += number
    ```

1. Kirjaa entiteettien läpikäyvän silmukan ulkopuolella ajastimen kokonaisaika:

    ```python
    logging.info(f'Timer required for {total_seconds} seconds')
    ```

1. Sekuntimäärä on palautettava funktiosta HTTP-vastauksena. Lisää seuraava koodi `if` lohkon loppuun:

    ```python
    payload = {
        'seconds': total_seconds
    }
    return func.HttpResponse(json.dumps(payload), status_code=200)
    ```

    Tämä koodi luo hyötykuorman, joka sisältää ajastimen kokonaissekuntimäärän, muuntaa sen JSON-merkkijonoksi ja palauttaa sen HTTP-tuloksena tilakoodilla 200, mikä tarkoittaa, että kutsu onnistui.

1. Käsittele lopuksi `if` lohkon ulkopuolella tilanne, jossa intentiota ei tunnistettu, palauttamalla virhekoodi:

    ```python
    return func.HttpResponse(status_code=404)
    ```

    404 on tilakoodi tilanteelle *ei löydy*.

1. Suorita funktiosovellus ja testaa sitä curl-komennolla.

    ```sh
    curl --request POST 'http://localhost:7071/api/text-to-timer' \
         --header 'Content-Type: application/json' \
         --include \
         --data '{"text":"<text>"}'
    ```

    Korvaa `<text>` pyyntösi tekstillä, esimerkiksi `set a 2 minutes 27 second timer`.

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

    curl-kutsu palauttaa seuraavan tulosteen:

    ```output
    HTTP/1.1 200 OK
    Date: Tue, 29 Jun 2021 01:14:11 GMT
    Content-Type: text/plain; charset=utf-8
    Server: Kestrel
    Transfer-Encoding: chunked
    
    {"seconds": 147}
    ```

    Ajastimen sekuntimäärä on `"seconds"` arvossa.

> 💁 Löydät tämän koodin [koodin/functions](../../../../../6-consumer/lessons/2-language-understanding/code/functions) -kansiosta.

### Tehtävä – ota funktio IoT-laitteesi käyttöön

1. Jotta IoT-laitteesi voi kutsua REST-päätepistettäsi, sen on tiedettävä URL-osoite. Kun käytit sitä aiemmin, käytit `localhost`, joka on pikakuvake paikallisen koneesi REST-päätepisteisiin. Jotta IoT-laitteesi pääsee siihen, sinun on joko julkaistava funktio pilveen tai hankittava IP-osoitteesi, jotta siihen voi muodostaa yhteyden paikallisesti.

    > ⚠️ Jos käytät Wio Terminalia, funktiosovellus kannattaa suorittaa paikallisesti, sillä siinä käytetään kirjastoja, joiden riippuvuudet estävät sovelluksen julkaisemisen samalla tavalla kuin aiemmin. Suorita funktiosovellus paikallisesti ja käytä sitä tietokoneesi IP-osoitteen kautta. Jos haluat julkaista sen pilveen, myöhemmällä oppitunnilla annetaan ohjeet siihen.

    * Julkaise Functions-sovellus – noudata aiempien oppituntien ohjeita ja julkaise funktiosovelluksesi pilveen. Julkaisemisen jälkeen URL-osoite on `https://<APP_NAME>.azurewebsites.net/api/text-to-timer`, jossa `<APP_NAME>` on funktiosovelluksesi nimi. Muista julkaista myös paikalliset asetuksesi.

      HTTP-käynnistimet on oletusarvoisesti suojattu funktiosovelluksen avaimella. Hanki tämä avain suorittamalla seuraava komento:

      ```sh
      az functionapp keys list --resource-group smart-timer \
                               --name <APP_NAME>                               
      ```

      Kopioi `default` -osion `functionKeys` merkinnän arvo.

      ```output
      {
        "functionKeys": {
          "default": "sQO1LQaeK9N1qYD6SXeb/TctCmwQEkToLJU6Dw8TthNeUH8VA45hlA=="
        },
        "masterKey": "RSKOAIlyvvQEQt9dfpabJT018scaLpQu9p1poHIMCxx5LYrIQZyQ/g==",
        "systemKeys": {}
      }
      ```

      Tämä avain on lisättävä URL-osoitteeseen kyselyparametrina, joten lopullinen URL-osoite on `https://<APP_NAME>.azurewebsites.net/api/text-to-timer?code=<FUNCTION_KEY>`, jossa `<APP_NAME>` on funktiosovelluksesi nimi ja  `<FUNCTION_KEY>` on oletusarvoinen funktioavaimesi.

      > 💁 You can change the type of authorization of the HTTP trigger using `authlevel` setting in the `function.json` file. You can read more about this in the [configuration section of the Azure Functions HTTP trigger documentation on Microsoft docs](https://docs.microsoft.com/azure/azure-functions/functions-bindings-http-webhook-trigger?WT.mc_id=academic-17441-jabenn&tabs=python#configuration).

    * Run the functions app locally, and access using the IP address - you can get the IP address of your computer on your local network, and use that to build the URL.

      Find your IP address:

      * On Windows 10, follow the [find your IP address guide](https://support.microsoft.com/windows/find-your-ip-address-f21a9bbc-c582-55cd-35e0-73431160a1b9?WT.mc_id=academic-17441-jabenn)
      * On macOS, follow the [how to find you IP address on a Mac guide](https://www.hellotech.com/guide/for/how-to-find-ip-address-on-mac)
      * On linux, follow the section on finding your private IP address in the [how to find your IP address in Linux guide](https://opensource.com/article/18/5/how-find-ip-address-linux)

      Once you have your IP address, you will able to access the function at `http://<IP_ADDRESS>:7071/api/text-to-timer`, where `<IP_ADDRESS>` will be your IP address, for example `http://192.168.1.10:7071/api/text-to-timer`.

      > 💁 Not that this uses port 7071, so after the IP address you will need to have `:7071`.

      > 💁 This will only work if your IoT device is on the same network as your computer.

1. Testaa päätepiste käyttämällä sitä curl-komennolla.

---

## 🚀 Haaste

Saman asian voi pyytää monella eri tavalla, esimerkiksi asettamalla ajastimen. Mieti erilaisia tapoja tehdä tämä ja käytä niitä esimerkkeinä LUIS-sovelluksessasi. Testaa niitä nähdäksesi, kuinka hyvin mallisi pystyy käsittelemään ajastimen asettamista koskevia erilaisia pyyntöjä.

## Luennon jälkeinen tietovisa

[Luennon jälkeinen tietovisa](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/44)

## Kertaus ja itsenäinen opiskelu

* Lue lisää LUISista ja sen ominaisuuksista [Kielen ymmärtäminen (LUIS) -dokumentaatiosivulta Microsoft Docsissa](https://docs.microsoft.com/azure/cognitive-services/luis/?WT.mc_id=academic-17441-jabenn)
* Lue lisää kielen ymmärtämisestä Wikipedian [luonnollisen kielen ymmärtämistä käsittelevältä sivulta](https://wikipedia.org/wiki/Natural-language_understanding)
* Lue lisää HTTP-triggerien käytöstä [Azure Functionsin HTTP-triggerien dokumentaatiosta Microsoft Docsissa](https://docs.microsoft.com/azure/azure-functions/functions-bindings-http-webhook-trigger?WT.mc_id=academic-17441-jabenn&tabs=python)

## Tehtävä

[Peruuta ajastin](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vastuuvapauslauseke**:
Tämä asiakirja on käännetty käyttämällä tekoälypohjaista käännöspalvelua [Co-op Translator](https://github.com/Azure/co-op-translator). Vaikka pyrimme tarkkuuteen, otathan huomioon, että automaattiset käännökset saattavat sisältää virheitä tai epätarkkuuksia. Alkuperäinen asiakirja sen alkuperäiskielellä on virallinen lähde. Tärkeissä asioissa suositellaan ammattimaista ihmiskäännöstä. Emme ole vastuussa tämän käännöksen käytöstä aiheutuvista väärinymmärryksistä tai tulkinnoista.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->