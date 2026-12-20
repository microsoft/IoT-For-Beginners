# Taal begrijpen

![Een schematisch overzicht van deze les](../../../../../translated_images/nl/lesson-22.6148ea28500d9e00.webp)

> Schematische notitie door [Nitya Narasimhan](https://github.com/nitya). Klik op de afbeelding voor een grotere versie.

## Quiz voorafgaand aan de les

[Quiz voorafgaand aan de les](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/43)

## Inleiding

In de vorige les heb je spraak omgezet naar tekst. Om die tekst te gebruiken voor het programmeren van een slimme timer, moet je code begrijpen wat er is gezegd. Je zou ervan uit kunnen gaan dat de gebruiker een vaste zin uitspreekt, zoals "Stel een timer van 3 minuten in", en die uitdrukking ontleden om te bepalen hoe lang de timer moet lopen, maar dat is niet erg gebruiksvriendelijk. Als een gebruiker zou zeggen "Stel een timer in voor 3 minuten", zouden jij en ik begrijpen wat ermee bedoeld wordt, maar je code niet: die verwacht een vaste zin.

Hier komt taalbegrip van pas: met AI-modellen wordt tekst geïnterpreteerd en worden de benodigde details teruggegeven. Zo kan het model zowel "Stel een timer van 3 minuten in" als "Stel een timer in voor 3 minuten" verwerken en begrijpen dat er een timer van 3 minuten nodig is.

In deze les leer je over modellen voor taalbegrip, hoe je ze maakt en traint, en hoe je ze vanuit je code gebruikt.

In deze les behandelen we:

* [Taalbegrip](#language-understanding)
* [Een model voor taalbegrip maken](#create-a-language-understanding-model)
* [Intenties en entiteiten](#intents-and-entities)
* [Het model voor taalbegrip gebruiken](#use-the-language-understanding-model)

## Taalbegrip

Mensen gebruiken al honderdduizenden jaren taal om met elkaar te communiceren. We communiceren met woorden, geluiden of handelingen en begrijpen wat er wordt gezegd: niet alleen de betekenis van de woorden, geluiden of handelingen, maar ook de context ervan. We begrijpen oprechtheid en sarcasme, waardoor dezelfde woorden afhankelijk van de toon van onze stem iets anders kunnen betekenen.

✅ Denk eens aan enkele gesprekken die je onlangs hebt gevoerd. Hoeveel daarvan zou voor een computer moeilijk te begrijpen zijn omdat er context nodig is?

Taalbegrip, ook wel natuurlijketaalbegrip genoemd, is onderdeel van een vakgebied binnen de kunstmatige intelligentie dat natuurlijke taalverwerking heet (of NLP), en richt zich op begrijpend lezen en het proberen te begrijpen van de details van woorden of zinnen. Als je een spraakassistent zoals Alexa of Siri gebruikt, heb je diensten voor taalbegrip gebruikt. Dit zijn de AI-diensten achter de schermen die "Alexa, speel het nieuwste album van Taylor Swift af" omzetten in mijn dochter die door de woonkamer danst op haar favoriete muziek.

> 💁 Computers hebben, ondanks alle vooruitgang, nog een lange weg te gaan voordat ze tekst echt begrijpen. Als we het over taalbegrip door computers hebben, bedoelen we niet iets dat ook maar in de buurt komt van menselijke communicatie. We bedoelen dat er enkele woorden worden verwerkt en belangrijke details worden gehaald.

Als mensen begrijpen we taal zonder er echt over na te denken. Als ik een ander mens zou vragen om "het nieuwste album van Taylor Swift af te spelen", zou die meteen weten wat ik bedoel. Voor een computer is dat moeilijker. Die moet de woorden, die van spraak naar tekst zijn omgezet, verwerken en de volgende informatie achterhalen:

* Er moet muziek worden afgespeeld
* De muziek is van de artiest Taylor Swift
* Het gaat specifiek om een volledig album met meerdere nummers in de juiste volgorde
* Taylor Swift heeft veel albums, dus die moeten op chronologische volgorde worden gesorteerd en het meest recent uitgebrachte album is het gewenste album

✅ Bedenk andere zinnen die je hebt uitgesproken toen je iets vroeg, bijvoorbeeld bij het bestellen van koffie of toen je een familielid vroeg iets aan te geven. Probeer ze op te splitsen in de informatie die een computer eruit moet halen om de zin te begrijpen.

Modellen voor taalbegrip zijn AI-modellen die zijn getraind om bepaalde details uit taal te halen. Vervolgens worden ze met behulp van transfer learning getraind voor specifieke taken, net zoals je een Custom Vision-model hebt getraind met een kleine verzameling afbeeldingen. Je kunt een model nemen en het vervolgens trainen met de tekst die je wilt laten begrijpen.

## Een model voor taalbegrip maken

![Het LUIS-logo](../../../../../translated_images/nl/luis-logo.5cb4f3e88c020ee6.webp)

Je kunt modellen voor taalbegrip maken met LUIS, een taalbegripsservice van Microsoft die deel uitmaakt van Cognitive Services.

### Taak - een ontwerpresource maken

Om LUIS te gebruiken, moet je een ontwerpresource maken.

1. Gebruik de volgende opdracht om een ontwerpresource te maken in je `smart-timer` resourcegroep:

    ```python
    az cognitiveservices account create --name smart-timer-luis-authoring \
                                        --resource-group smart-timer \
                                        --kind LUIS.Authoring \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    Vervang `<location>` door de locatie die je hebt gebruikt bij het maken van de resourcegroep.

    > ⚠️ LUIS isn't available in all regions, so if you get the following error:
    >
    > ```output
    > InvalidApiSetId: The account type 'LUIS.Authoring' is either invalid or unavailable in given region.
    > ```
    >
    > kies een andere regio.

    This will create a free-tier LUIS authoring resource.

### Taak - een app voor taalbegrip maken

1. Open de LUIS-portal op [luis.ai](https://luis.ai?WT.mc_id=academic-17441-jabenn) in je browser en meld je aan met hetzelfde account dat je voor Azure hebt gebruikt.

1. Volg de instructies in het dialoogvenster om je Azure-abonnement te selecteren en selecteer vervolgens de `smart-timer-luis-authoring` resource die je zojuist hebt gemaakt.

1. Selecteer in de lijst *Conversatie-apps* de knop **Nieuwe app** om een nieuwe toepassing te maken. Geef de nieuwe app de naam `smart-timer`, en stel de *Culture* in op jouw taal.

    > 💁 Er is een veld voor een voorspellingsresource. Je kunt een tweede resource maken die alleen voor voorspellingen wordt gebruikt, maar met de gratis ontwerpresource kun je 1.000 voorspellingen per maand uitvoeren. Dat zou voldoende moeten zijn voor ontwikkeling, dus je kunt dit veld leeg laten.

1. Lees de handleiding die verschijnt nadat je de app hebt gemaakt, zodat je begrijpt welke stappen nodig zijn om het model voor taalbegrip te trainen. Sluit de handleiding wanneer je klaar bent.

## Intenties en entiteiten

Taalbegrip is gebaseerd op *intenties* en *entiteiten*. Intenties geven aan wat met de woorden wordt bedoeld, bijvoorbeeld muziek afspelen, een timer instellen of eten bestellen. Entiteiten geven aan waar de intentie naar verwijst, zoals het album, de duur van de timer of het soort eten. Elke zin die het model interpreteert, moet minstens één intentie en eventueel een of meer entiteiten bevatten.

Enkele voorbeelden:

| Zin                                            | Intentie           | Entiteiten                                   |
| --------------------------------------------------- | ---------------- | ------------------------------------------ |
| "Speel het nieuwste album van Taylor Swift af"             | *muziek afspelen*     | *het nieuwste album van Taylor Swift*         |
| "Stel een timer van 3 minuten in"                              | *een timer instellen*    | *3 minuten*                                |
| "Annuleer mijn timer"                                   | *een timer annuleren* | Geen                                       |
| "Bestel 3 grote pizza's met ananas en een caesarsalade" | *eten bestellen*     | *3 grote pizza's met ananas*, *caesarsalade* |

✅ Welke intentie en eventuele entiteiten horen bij de zinnen die je eerder hebt bedacht?

Om LUIS te trainen, stel je eerst de entiteiten in. Dit kunnen vaste lijsten met termen zijn, of termen die op basis van de tekst worden aangeleerd. Je kunt bijvoorbeeld een vaste lijst opgeven met het eten dat op je menu staat, en varianten (of synoniemen) van elk woord, zoals *aubergine* en *eierplant* als varianten van *aubergine*. LUIS heeft ook vooraf gemaakte entiteiten die je kunt gebruiken, zoals getallen en locaties.

Voor het instellen van een timer kun je één entiteit gebruiken voor de tijd, op basis van de vooraf gemaakte getalentiteiten, en een andere voor de eenheden, zoals minuten en seconden. Elke eenheid kan meerdere varianten hebben voor enkelvoud en meervoud, zoals minuut en minuten.

Nadat de entiteiten zijn gedefinieerd, maak je intenties. Het model leert deze aan de hand van voorbeeldzinnen die je opgeeft (die bekendstaan als uitingen). Voor een intentie zoals *timer instellen* kun je bijvoorbeeld de volgende zinnen opgeven:

* `set a 1 second timer`
* `set a timer for 1 minute and 12 seconds`
* `set a timer for 3 minutes`
* `set a 9 minute 30 second timer`

Vervolgens geef je aan LUIS aan welke delen van deze zinnen overeenkomen met de entiteiten:

![De zin Stel een timer in voor 1 minuut en 12 seconden, opgesplitst in entiteiten](../../../../../translated_images/nl/sentence-as-intent-entities.301401696f992259.webp)

De zin `set a timer for 1 minute and 12 seconds` heeft de intentie `set timer`. Daarnaast bevat de zin 2 entiteiten met elk 2 waarden:

|            | tijd | eenheid   |
| ---------- | ---: | ------ |
| 1 minuut   | 1    | minuut |
| 12 seconden | 12   | seconde |

Om een goed model te trainen, heb je een reeks verschillende voorbeeldzinnen nodig die de vele verschillende manieren omvat waarop iemand om hetzelfde kan vragen.

> 💁 Zoals bij elk AI-model geldt: hoe meer gegevens en hoe nauwkeuriger de gegevens waarmee je traint, hoe beter het model.

✅ Denk na over de verschillende manieren waarop je hetzelfde zou kunnen vragen en verwacht dat een mens je begrijpt.

### Taak - entiteiten toevoegen aan het model voor taalbegrip

Voor de timer moet je 2 entiteiten toevoegen: één voor de tijdseenheid (minuten of seconden), en één voor het aantal minuten of seconden.

In de [Snelstartgids: je app bouwen in de LUIS-portal, documentatie op Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/luis/luis-get-started-create-app?WT.mc_id=academic-17441-jabenn).

1. Selecteer in de LUIS-portal het tabblad *Entiteiten* en voeg de vooraf gemaakte entiteit *getal* toe door de knop **Vooraf gemaakte entiteit toevoegen** te selecteren en vervolgens *getal* in de lijst te selecteren.

1. Maak een nieuwe entiteit voor de tijdseenheid met de knop **Maken** . Geef de entiteit de naam `time unit` en stel het type in op *Lijst*. Voeg waarden toe voor `minute` en `second` aan de lijst *Genormaliseerde waarden* , en voeg de enkelvouds- en meervoudsvormen toe aan de lijst *synoniemen* Druk op `return` nadat je elk synoniem hebt toegevoegd om het aan de lijst toe te voegen.

    | Genormaliseerde waarde | Synoniemen        |
    | ---------------- | --------------- |
    | minuut           | minuut, minuten |
    | seconde           | seconde, seconden |

### Taak - intenties toevoegen aan het model voor taalbegrip

1. Selecteer op het tabblad *Intenties* de knop **Maken** om een nieuwe intentie te maken. Geef deze intentie de naam `set timer`.

1. Voer bij de voorbeelden verschillende manieren in om een timer in te stellen met minuten, seconden en combinaties van minuten en seconden. Voorbeelden zijn:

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

    Wissel getallen in woorden af met cijfers, zodat het model beide vormen leert verwerken.

1. Terwijl je elk voorbeeld invoert, begint LUIS entiteiten te herkennen. Eventuele gevonden entiteiten worden onderstreept en gelabeld.

    ![De voorbeelden met de door LUIS onderstreepte getallen en tijdseenheden](../../../../../translated_images/nl/luis-intent-examples.25716580b2d2723c.webp)

### Taak - het model trainen en testen

1. Nadat de entiteiten en intenties zijn ingesteld, kun je het model trainen met de knop **Train** in het bovenste menu. Selecteer deze knop; het model zou binnen enkele seconden moeten zijn getraind. Tijdens het trainen wordt de knop grijs weergegeven. Zodra het trainen is voltooid, kun je de knop weer gebruiken.

1. Selecteer de knop **Test** in het bovenste menu om het model voor taalbegrip te testen. Voer tekst in zoals `set a timer for 5 minutes and 4 seconds` en druk op Enter. De zin verschijnt in een vak onder het tekstvak waarin je de tekst hebt ingevoerd. Daaronder staat de *bovenste intentie*, of de intentie die met de hoogste waarschijnlijkheid is herkend. Dit zou `set timer`moeten zijn. Achter de naam van de intentie staat de waarschijnlijkheid dat de herkende intentie de juiste is.

1. Selecteer de optie **Inspecteren** om de resultaten in detail te bekijken. Je ziet de intentie met de hoogste score en het bijbehorende waarschijnlijkheidspercentage, samen met lijsten van de herkende entiteiten.

1. Sluit het deelvenster *Test* wanneer je klaar bent met testen.

### Taak - het model publiceren

Om dit model vanuit code te gebruiken, moet je het publiceren. Wanneer je vanuit LUIS publiceert, kun je kiezen voor een stagingomgeving om te testen of een productieomgeving voor een volledige release. Voor deze les volstaat een stagingomgeving.

1. Selecteer in de LUIS-portal de knop **Publiceren** in het bovenste menu.

1. Controleer of *Staging-slot* is geselecteerd en selecteer vervolgens **Gereed**. Je krijgt een melding wanneer de app is gepubliceerd.

1. Je kunt dit testen met curl. Om de curl-opdracht samen te stellen, heb je drie waarden nodig: het eindpunt, de toepassings-id (App-id) en een API-sleutel. Deze zijn te vinden op het tabblad **BEHEREN** dat je in het bovenste menu kunt selecteren.

    1. Kopieer in de sectie *Instellingen* de App-id.

    1. Selecteer in de sectie *Azure-resources* de *Ontwerpresource*, en kopieer de *Primaire sleutel* en *Eindpunt-URL*

1. Voer de volgende curl-opdracht uit in je opdrachtprompt of terminal:

    ```sh
    curl "<endpoint url>/luis/prediction/v3.0/apps/<app id>/slots/staging/predict" \
          --request GET \
          --get \
          --data "subscription-key=<primary key>" \
          --data "verbose=false" \
          --data "show-all-intents=true" \
          --data-urlencode "query=<sentence>"
    ```

    Vervang `<endpoint url>` door de eindpunt-URL uit de sectie *Azure-resources* .

    Replace `<app id>` with the App ID from the *Settings* section.

    Replace `<primary key>` with the Primary Key from the *Azure Resources* section.

    Replace `<sentence>` with the sentence you want to test with.

1. De uitvoer van deze aanroep is een JSON-document met details over de query, de belangrijkste intentie en een lijst met entiteiten, uitgesplitst per type.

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

    De bovenstaande JSON is afkomstig van een query met `set a timer for 45 minutes and 12 seconds`:

    * The `set timer` was the top intent with a probability of 97%.
    * Two *number* entities were detected, `45` and `12`.
    * Two *time-unit* entities were detected, `minute` and `second`.

## Het model voor taalbegrip gebruiken

Na publicatie kan het LUIS-model vanuit code worden aangeroepen. In eerdere lessen heb je een IoT Hub gebruikt voor communicatie met cloudservices: telemetrie verzenden en naar opdrachten luisteren. Dit verloopt zeer asynchroon: nadat telemetrie is verzonden, wacht je code niet op een antwoord. En als de cloudservice niet beschikbaar is, merk je dat niet.

Voor een slimme timer willen we direct een antwoord, zodat we de gebruiker kunnen vertellen dat er een timer is ingesteld of kunnen waarschuwen dat de cloudservices niet beschikbaar zijn. Hiervoor roept ons IoT-apparaat rechtstreeks een webeindpunt aan, in plaats van te vertrouwen op een IoT Hub.

In plaats van LUIS vanuit het IoT-apparaat aan te roepen, kun je serverloze code gebruiken met een ander type trigger: een HTTP-trigger. Zo kan je Functions-app luisteren naar REST-aanvragen en erop reageren. Deze functie is een REST-eindpunt dat je apparaat kan aanroepen.

> 💁 Hoewel je LUIS rechtstreeks vanuit je IoT-apparaat kunt aanroepen, is het beter om iets als serverloze code te gebruiken. Zo hoef je, wanneer je de LUIS-app die je aanroept wilt wijzigen—bijvoorbeeld omdat je een beter model traint of een model in een andere taal—alleen je cloudcode bij te werken en hoef je geen code opnieuw te implementeren op mogelijk duizenden of miljoenen IoT-apparaten.

### Taak - een serverloze Functions-app maken

1. Maak een Azure Functions-app met de naam `smart-timer-trigger`, en open deze in VS Code

1. Voeg aan deze app een HTTP-trigger toe met de naam `speech-trigger` met de volgende opdracht in de VS Code-terminal:

    ```sh
    func new --name text-to-timer --template "HTTP trigger"
    ```

    Hiermee maak je een HTTP-trigger met de naam `text-to-timer`.

1. Test de HTTP-trigger door de Functions-app uit te voeren. Wanneer deze wordt uitgevoerd, wordt het eindpunt weergegeven in de uitvoer:

    ```output
    Functions:
    
            text-to-timer: [GET,POST] http://localhost:7071/api/text-to-timer
    ```

    Test dit door de [http://localhost:7071/api/text-to-timer](http://localhost:7071/api/text-to-timer) URL in je browser te openen.

    ```output
    This HTTP triggered function executed successfully. Pass a name in the query string or in the request body for a personalized response.
    ```

### Taak - het model voor taalbegrip gebruiken

1. De SDK voor LUIS is beschikbaar via een Pip-pakket. Voeg de volgende regel toe aan het `requirements.txt` bestand om de afhankelijkheid van dit pakket toe te voegen:

    ```sh
    azure-cognitiveservices-language-luis
    ```

1. Zorg dat de virtuele omgeving is geactiveerd in de VS Code-terminal en voer de volgende opdracht uit om de Pip-pakketten te installeren:

    ```sh
    pip install -r requirements.txt
    ```

    > 💁 Als je fouten krijgt, moet je pip mogelijk bijwerken met de volgende opdracht:
    >
    > ```sh
    > pip install --upgrade pip
    > ```

1. Voeg nieuwe vermeldingen toe aan het `local.settings.json` bestand voor je LUIS API-sleutel, eindpunt-URL en app-ID uit de **MANAGE** -tab van de LUIS-portal:

    ```JSON
    "LUIS_KEY": "<primary key>",
    "LUIS_ENDPOINT_URL": "<endpoint url>",
    "LUIS_APP_ID": "<app id>"
    ```

    Vervang `<endpoint url>` door de eindpunt-URL uit de *Azure Resources* -sectie van de **MANAGE** -tab. Dit wordt `https://<location>.api.cognitive.microsoft.com/`.

    Replace `<app id>` with the App ID from the *Settings* section of the **MANAGE** tab.

    Replace `<primary key>` with the Primary Key from the *Azure Resources* section of the **MANAGE** tab.

1. Voeg de volgende imports toe aan het `__init__.py` bestand:

    ```python
    import json
    import os
    from azure.cognitiveservices.language.luis.runtime import LUISRuntimeClient
    from msrest.authentication import CognitiveServicesCredentials
    ```

    Hiermee importeer je enkele systeembibliotheken en de bibliotheken voor interactie met LUIS.

1. Verwijder de inhoud van de `main` -methode en voeg de volgende code toe:

    ```python
    luis_key = os.environ['LUIS_KEY']
    endpoint_url = os.environ['LUIS_ENDPOINT_URL']
    app_id = os.environ['LUIS_APP_ID']
    
    credentials = CognitiveServicesCredentials(luis_key)
    client = LUISRuntimeClient(endpoint=endpoint_url, credentials=credentials)
    ```

    Hiermee worden de waarden geladen die je hebt toegevoegd aan het `local.settings.json` bestand voor je LUIS-app. Er wordt een object met referenties gemaakt met je API-sleutel en vervolgens een LUIS-clientobject om met je LUIS-app te communiceren.

1. Deze HTTP-trigger wordt aangeroepen met de tekst die moet worden begrepen als JSON, waarbij de tekst zich in een eigenschap met de naam `text`. De volgende code haalt de waarde uit de hoofdtekst van de HTTP-aanvraag en registreert deze in de console. Voeg deze code toe aan de `main` -functie:

    ```python
    req_body = req.get_json()
    text = req_body['text']
    logging.info(f'Request - {text}')
    ```

1. Voorspellingen worden bij LUIS opgevraagd door een voorspellingsaanvraag te verzenden: een JSON-document met de tekst waarvoor een voorspelling moet worden gedaan. Maak dit met de volgende code:

    ```python
    prediction_request = { 'query' : text }
    ```

1. Deze aanvraag kan vervolgens naar LUIS worden verzonden, met behulp van de staging-slot waarin je app is gepubliceerd:

    ```python
    prediction_response = client.prediction.get_slot_prediction(app_id, 'Staging', prediction_request)
    ```

1. Het voorspellingsantwoord bevat de belangrijkste intentie—de intentie met de hoogste voorspellingsscore—en de entiteiten. Als de belangrijkste intentie `set timer`is, kunnen de entiteiten worden uitgelezen om de benodigde tijd voor de timer te bepalen:

    ```python
    if prediction_response.prediction.top_intent == 'set timer':
        numbers = prediction_response.prediction.entities['number']
        time_units = prediction_response.prediction.entities['time unit']
        total_seconds = 0
    ```

    De `number` entiteiten zijn een array met getallen. Als je bijvoorbeeld zei: *"Stel een timer van vier minuten en 17 seconden in."*, dan bevat de `number` array 2 gehele getallen: 4 en 17.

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

    Deze code definieert ook een variabele voor de totale tijd van de timer in seconden. Deze wordt gevuld met de waarden uit de entiteiten.

1. De entiteiten zijn niet aan elkaar gekoppeld, maar we kunnen enkele aannames over ze doen. Ze staan in de volgorde waarin ze zijn uitgesproken, dus je kunt de positie in de array gebruiken om te bepalen welk getal bij welke tijdseenheid hoort. Bijvoorbeeld:

    * *"Stel een timer van 30 seconden in"* - dit bevat één getal, `30`en één tijdseenheid, `second` dus het ene getal komt overeen met de ene tijdseenheid.
    * *"Stel een timer van 2 minuten en 30 seconden in"* - dit bevat twee getallen, `2` en `30`, en twee tijdseenheden, `minute` en `second` dus het eerste getal hoort bij de eerste tijdseenheid (2 minuten), en het tweede getal bij de tweede tijdseenheid (30 seconden).

    De volgende code bepaalt het aantal items in de entiteiten met getallen en gebruikt dat om het eerste item uit elke array te halen, daarna het tweede, enzovoort. Voeg dit toe binnen het `if` blok.

    ```python
    for i in range(0, len(numbers)):
        number = numbers[i]
        time_unit = time_units[i][0]
    ```

    Voor *"Stel een timer van vier minuten en 17 seconden in."*, loopt deze code twee keer, met de volgende waarden:

    | loop count | `number` | `time_unit` |
    | ---------: | -------: | ----------- |
    | 0          | 4        | minute      |
    | 1          | 17       | second      |

1. Gebruik binnen deze lus het getal en de tijdseenheid om de totale tijd van de timer te berekenen: tel 60 seconden op voor elke minuut en het aantal seconden voor eventuele seconden.

    ```python
    if time_unit == 'minute':
        total_seconds += number * 60
    else:
        total_seconds += number
    ```

1. Registreer buiten deze lus door de entiteiten de totale tijd van de timer:

    ```python
    logging.info(f'Timer required for {total_seconds} seconds')
    ```

1. Het aantal seconden moet als HTTP-antwoord vanuit de functie worden teruggestuurd. Voeg aan het einde van het `if` blok het volgende toe:

    ```python
    payload = {
        'seconds': total_seconds
    }
    return func.HttpResponse(json.dumps(payload), status_code=200)
    ```

    Met deze code wordt een payload gemaakt met het totale aantal seconden van de timer, omgezet naar een JSON-tekenreeks en als HTTP-resultaat teruggestuurd met statuscode 200, wat betekent dat de aanroep is geslaagd.

1. Voeg ten slotte buiten het `if` blok afhandeling toe voor het geval de intentie niet is herkend, door een foutcode terug te sturen:

    ```python
    return func.HttpResponse(status_code=404)
    ```

    404 is de statuscode voor *niet gevonden*.

1. Voer de Functions-app uit en test deze met curl.

    ```sh
    curl --request POST 'http://localhost:7071/api/text-to-timer' \
         --header 'Content-Type: application/json' \
         --include \
         --data '{"text":"<text>"}'
    ```

    Vervang `<text>` door de tekst van je aanvraag, bijvoorbeeld `set a 2 minutes 27 second timer`.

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

    De aanroep met curl retourneert het volgende:

    ```output
    HTTP/1.1 200 OK
    Date: Tue, 29 Jun 2021 01:14:11 GMT
    Content-Type: text/plain; charset=utf-8
    Server: Kestrel
    Transfer-Encoding: chunked
    
    {"seconds": 147}
    ```

    Het aantal seconden van de timer staat in de `"seconds"` -waarde.

> 💁 Je vindt deze code in de [code/functions](../../../../../6-consumer/lessons/2-language-understanding/code/functions) -map.

### Taak - je functie beschikbaar maken voor je IoT-apparaat

1. Je IoT-apparaat moet de URL kennen om je REST-eindpunt aan te roepen. Toen je het eerder benaderde, gebruikte je `localhost`, een snelkoppeling om REST-eindpunten op je lokale computer te benaderen. Om je IoT-apparaat toegang te geven, moet je de functie naar de cloud publiceren of je IP-adres gebruiken om deze lokaal te benaderen.

    > ⚠️ Als je een Wio Terminal gebruikt, is het eenvoudiger om de Functions-app lokaal uit te voeren, omdat deze afhankelijk is van bibliotheken waardoor je de Functions-app niet op dezelfde manier kunt implementeren als eerder. Voer de Functions-app lokaal uit en benader deze via het IP-adres van je computer. Als je de app wel naar de cloud wilt implementeren, krijg je in een latere les uitleg over hoe je dat doet.

    * Publiceer de Functions-app: volg de instructies uit eerdere lessen om je Functions-app naar de cloud te publiceren. Na publicatie is de URL `https://<APP_NAME>.azurewebsites.net/api/text-to-timer`, waarbij `<APP_NAME>` de naam van je Functions-app is. Zorg er ook voor dat je je lokale instellingen publiceert.

      HTTP-triggers zijn standaard beveiligd met een sleutel van de Functions-app. Voer de volgende opdracht uit om deze sleutel op te halen:

      ```sh
      az functionapp keys list --resource-group smart-timer \
                               --name <APP_NAME>                               
      ```

      Kopieer de waarde van de vermelding `default` uit de sectie `functionKeys` .

      ```output
      {
        "functionKeys": {
          "default": "sQO1LQaeK9N1qYD6SXeb/TctCmwQEkToLJU6Dw8TthNeUH8VA45hlA=="
        },
        "masterKey": "RSKOAIlyvvQEQt9dfpabJT018scaLpQu9p1poHIMCxx5LYrIQZyQ/g==",
        "systemKeys": {}
      }
      ```

      Deze sleutel moet als queryparameter aan de URL worden toegevoegd. De uiteindelijke URL is dus `https://<APP_NAME>.azurewebsites.net/api/text-to-timer?code=<FUNCTION_KEY>`, waarbij `<APP_NAME>` de naam van je Functions-app is en  `<FUNCTION_KEY>` je standaardsleutel voor de functie is.

      > 💁 You can change the type of authorization of the HTTP trigger using `authlevel` setting in the `function.json` file. You can read more about this in the [configuration section of the Azure Functions HTTP trigger documentation on Microsoft docs](https://docs.microsoft.com/azure/azure-functions/functions-bindings-http-webhook-trigger?WT.mc_id=academic-17441-jabenn&tabs=python#configuration).

    * Run the functions app locally, and access using the IP address - you can get the IP address of your computer on your local network, and use that to build the URL.

      Find your IP address:

      * On Windows 10, follow the [find your IP address guide](https://support.microsoft.com/windows/find-your-ip-address-f21a9bbc-c582-55cd-35e0-73431160a1b9?WT.mc_id=academic-17441-jabenn)
      * On macOS, follow the [how to find you IP address on a Mac guide](https://www.hellotech.com/guide/for/how-to-find-ip-address-on-mac)
      * On linux, follow the section on finding your private IP address in the [how to find your IP address in Linux guide](https://opensource.com/article/18/5/how-find-ip-address-linux)

      Once you have your IP address, you will able to access the function at `http://<IP_ADDRESS>:7071/api/text-to-timer`, where `<IP_ADDRESS>` will be your IP address, for example `http://192.168.1.10:7071/api/text-to-timer`.

      > 💁 Not that this uses port 7071, so after the IP address you will need to have `:7071`.

      > 💁 This will only work if your IoT device is on the same network as your computer.

1. Test het eindpunt door het te benaderen met curl.

---

## 🚀 Uitdaging

Er zijn veel manieren om hetzelfde te vragen, bijvoorbeeld door een timer in te stellen. Bedenk verschillende manieren om dit te doen en gebruik ze als voorbeelden in je LUIS-app. Test deze voorbeelden om te zien hoe goed je model met verschillende manieren om een timer in te stellen omgaat.

## Quiz na de les

[Quiz na de les](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/44)

## Terugblik en zelfstudie

* Lees meer over LUIS en de mogelijkheden ervan op de [pagina over taalbegrip (LUIS) documentatiepagina op Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/luis/?WT.mc_id=academic-17441-jabenn)
* Lees meer over taalbegrip op de [Wikipedia-pagina over natuurlijke-taalverwerking](https://wikipedia.org/wiki/Natural-language_understanding)
* Lees meer over HTTP-triggers in de [documentatie over HTTP-triggers van Azure Functions op Microsoft Docs](https://docs.microsoft.com/azure/azure-functions/functions-bindings-http-webhook-trigger?WT.mc_id=academic-17441-jabenn&tabs=python)

## Opdracht

[De timer annuleren](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dit document is vertaald met behulp van de AI vertaaldienst [Co-op Translator](https://github.com/Azure/co-op-translator). Hoewel we streven naar nauwkeurigheid, dient u er rekening mee te houden dat geautomatiseerde vertalingen fouten of onnauwkeurigheden kunnen bevatten. Het originele document in de oorspronkelijke taal moet worden beschouwd als de gezaghebbende bron. Voor kritieke informatie wordt professionele menselijke vertaling aanbevolen. Wij zijn niet aansprakelijk voor eventuele misverstanden of verkeerde interpretaties die voortvloeien uit het gebruik van deze vertaling.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->