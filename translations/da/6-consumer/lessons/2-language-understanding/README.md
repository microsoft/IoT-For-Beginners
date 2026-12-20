# Forstå sprog

![En oversigt over denne lektion i sketchnote-form](../../../../../translated_images/da/lesson-22.6148ea28500d9e00.webp)

> Sketchnote af [Nitya Narasimhan](https://github.com/nitya). Klik på billedet for at se en større version.

## Quiz før lektionen

[Quiz før lektionen](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/43)

## Introduktion

I den forrige lektion konverterede du tale til tekst. For at kunne bruge dette til at programmere en smart timer skal din kode forstå, hvad der blev sagt. Du kunne antage, at brugeren siger en fast frase, f.eks. "Indstil en timer på 3 minutter", og analysere den for at finde ud af, hvor længe timeren skal være indstillet, men det er ikke særlig brugervenligt. Hvis en bruger sagde "Indstil en timer til 3 minutter", ville du eller jeg forstå, hvad de mente, men det ville din kode ikke. Den ville forvente en fast frase.

Det er her, sprogforståelse kommer ind i billedet. Ved hjælp af AI-modeller fortolkes teksten, og de nødvendige oplysninger returneres. For eksempel kan både "Indstil en timer på 3 minutter" og "Indstil en timer til 3 minutter" forstås som en anmodning om en timer på 3 minutter.

I denne lektion lærer du om sprogforståelsesmodeller, hvordan du opretter og træner dem, og hvordan du bruger dem fra din kode.

I denne lektion gennemgår vi:

* [Sprogforståelse](#language-understanding)
* [Opret en sprogforståelsesmodel](#create-a-language-understanding-model)
* [Intentioner og entiteter](#intents-and-entities)
* [Brug sprogforståelsesmodellen](#use-the-language-understanding-model)

## Sprogforståelse

Mennesker har brugt sprog til at kommunikere i hundredtusindvis af år. Vi kommunikerer med ord, lyde eller handlinger og forstår det, der bliver sagt – både betydningen af ordene, lydene eller handlingerne og deres kontekst. Vi forstår oprigtighed og sarkasme, så de samme ord kan betyde forskellige ting afhængigt af tonefaldet.

✅ Tænk på nogle af de samtaler, du har haft for nylig. Hvor meget af samtalen ville være svær for en computer at forstå, fordi den kræver kontekst?

Sprogforståelse, også kaldet naturlig sprogforståelse, er en del af et felt inden for kunstig intelligens, der kaldes naturlig sprogbehandling (eller NLP), og handler om læseforståelse og om at forsøge at forstå betydningen af ord eller sætninger. Hvis du bruger en stemmeassistent som Alexa eller Siri, har du brugt sprogforståelsestjenester. Det er AI-tjenesterne bag kulisserne, som omdanner "Alexa, afspil Taylor Swifts nyeste album" til, at min datter danser rundt i stuen til sine yndlingssange.

> 💁 Computere har trods alle deres fremskridt stadig lang vej igen, før de virkelig forstår tekst. Når vi taler om sprogforståelse med computere, mener vi ikke noget, der er bare tilnærmelsesvis så avanceret som menneskelig kommunikation. Vi mener i stedet at tage nogle ord og udtrække vigtige oplysninger.

Som mennesker forstår vi sprog uden rigtig at tænke over det. Hvis jeg bad et andet menneske om at "afspille Taylor Swifts nyeste album", ville personen instinktivt vide, hvad jeg mente. For en computer er det sværere. Den skal tage ordene, der er konverteret fra tale til tekst, og finde frem til følgende oplysninger:

* Der skal afspilles musik
* Musikken er af kunstneren Taylor Swift
* Der er tale om et helt album med flere numre i rækkefølge
* Taylor Swift har mange album, så de skal sorteres kronologisk, og det nyeste album er det, der skal bruges

✅ Tænk på nogle andre sætninger, du har brugt til at fremsætte anmodninger, f.eks. når du bestiller kaffe eller beder et familiemedlem om at række dig noget. Prøv at opdele dem i de oplysninger, en computer skulle udtrække for at forstå sætningen.

Sprogforståelsesmodeller er AI-modeller, der trænes til at udtrække bestemte oplysninger fra sprog og derefter trænes til specifikke opgaver ved hjælp af transfer learning – på samme måde som du trænede en Custom Vision-model med et lille sæt billeder. Du kan tage en model og derefter træne den med den tekst, du vil have den til at forstå.

## Opret en sprogforståelsesmodel

![LUIS-logoet](../../../../../translated_images/da/luis-logo.5cb4f3e88c020ee6.webp)

Du kan oprette sprogforståelsesmodeller med LUIS, en sprogforståelsestjeneste fra Microsoft, der er en del af Cognitive Services.

### Opgave – opret en redigeringsressource

Hvis du vil bruge LUIS, skal du oprette en redigeringsressource.

1. Brug følgende kommando til at oprette en redigeringsressource i din `smart-timer` ressourcegruppe:

    ```python
    az cognitiveservices account create --name smart-timer-luis-authoring \
                                        --resource-group smart-timer \
                                        --kind LUIS.Authoring \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    Erstat `<location>` med den placering, du brugte, da du oprettede ressourcegruppen.

    > ⚠️ LUIS isn't available in all regions, so if you get the following error:
    >
    > ```output
    > InvalidApiSetId: The account type 'LUIS.Authoring' is either invalid or unavailable in given region.
    > ```
    >
    > vælg en anden region.

    This will create a free-tier LUIS authoring resource.

### Opgave – opret en sprogforståelsesapp

1. Åbn LUIS-portalen på [luis.ai](https://luis.ai?WT.mc_id=academic-17441-jabenn) i din browser, og log ind med den samme konto, som du har brugt til Azure.

1. Følg instruktionerne i dialogboksen for at vælge dit Azure-abonnement, og vælg derefter den `smart-timer-luis-authoring` ressource, du lige har oprettet.

1. Vælg appen på listen *Conversation apps* Vælg knappen **New app** for at oprette en ny app. Giv den nye app navnet `smart-timer`, og indstil *Culture* til dit sprog.

    > 💁 Der er et felt til en forudsigelsesressource. Du kan oprette en ekstra ressource kun til forudsigelser, men den gratis redigeringsressource giver mulighed for 1.000 forudsigelser om måneden, hvilket burde være nok til udvikling. Du kan derfor lade feltet stå tomt.

1. Læs vejledningen, der vises, når du har oprettet appen, for at få en forståelse af de trin, du skal følge for at træne sprogforståelsesmodellen. Luk vejledningen, når du er færdig.

## Intentioner og entiteter

Sprogforståelse bygger på *intentioner* og *entiteter*. Intentioner er det, ordene udtrykker, f.eks. at afspille musik, indstille en timer eller bestille mad. Entiteter er det, intentionen henviser til, f.eks. albummet, timerens varighed eller madtypen. Hver sætning, som modellen fortolker, skal have mindst én intention og kan eventuelt have en eller flere entiteter.

Nogle eksempler:

| Sætning                                            | Intention           | Entiteter                                   |
| --------------------------------------------------- | ---------------- | ------------------------------------------ |
| "Afspil Taylor Swifts nyeste album"             | *afspil musik*     | *Taylor Swifts nyeste album*         |
| "Indstil en timer på 3 minutter"                              | *indstil en timer*    | *3 minutter*                                |
| "Annuller min timer"                                   | *annuller en timer* | Ingen                                       |
| "Bestil 3 store pizzaer med ananas og en cæsarsalat" | *bestil mad*     | *3 store pizzaer med ananas*, *cæsarsalat* |

✅ Hvad ville intentionen og eventuelle entiteter være i de sætninger, du tænkte på tidligere?

Hvis du vil træne LUIS, skal du først angive entiteterne. De kan være en fast liste over termer eller læres ud fra teksten. Du kan f.eks. angive en fast liste over madvarer fra din menu sammen med varianter (eller synonymer) for hvert ord, f.eks. *aubergine* og *ægplante* som varianter af *aubergine*. LUIS har også forudbyggede entiteter, der kan bruges, f.eks. tal og placeringer.

Når du indstiller en timer, kan du have én entitet, der bruger de forudbyggede talentiteter til tiden, og en anden til enhederne, f.eks. minutter og sekunder. Hver enhed kan have flere varianter, så både entals- og flertalsformer dækkes – f.eks. minut og minutter.

Når entiteterne er defineret, opretter du intentioner. Modellen lærer dem ud fra eksempelsætninger, som du angiver (kaldet ytringer). For eksempel kan du for intentionen *indstil timer* angive følgende sætninger:

* `set a 1 second timer`
* `set a timer for 1 minute and 12 seconds`
* `set a timer for 3 minutes`
* `set a 9 minute 30 second timer`

Derefter fortæller du LUIS, hvilke dele af sætningerne der svarer til entiteterne:

![Sætningen »indstil en timer til 1 minut og 12 sekunder«, opdelt i entiteter](../../../../../translated_images/da/sentence-as-intent-entities.301401696f992259.webp)

Sætningen `set a timer for 1 minute and 12 seconds` har intentionen `set timer`. Den har også 2 entiteter med hver 2 værdier:

|            | tid | enhed   |
| ---------- | ---: | ------ |
| 1 minut   | 1    | minut |
| 12 sekunder | 12   | sekund |

For at træne en god model skal du bruge en række forskellige eksempelsætninger, der dækker de mange forskellige måder, nogen kan spørge om det samme på.

> 💁 Som med alle AI-modeller gælder det, at jo flere data og jo mere nøjagtige data du bruger til træningen, desto bedre bliver modellen.

✅ Tænk på de forskellige måder, du kan spørge om det samme på, og stadig forvente, at et menneske forstår det.

### Opgave – føj entiteter til sprogforståelsesmodellerne

Til timeren skal du tilføje 2 entiteter – én for tidsenheden (minutter eller sekunder)og én for antallet af minutter eller sekunder.

Du kan finde instruktioner til brug af LUIS-portalen i [Quickstart: Build your app in LUIS portal-dokumentationen på Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/luis/luis-get-started-create-app?WT.mc_id=academic-17441-jabenn).

1. Vælg fanen *Entities* i LUIS-portalen, og tilføj den forudbyggede entitet *number* ved at vælge knappen **Add prebuilt entity** og derefter vælge *number* på listen.

1. Opret en ny entitet for tidsenheden ved hjælp af knappen **Create** Giv entiteten navnet `time unit` og indstil typen til *List*. Føj værdier til `minute` og `second` på listen *Normalized values* ved at føje entals- og flertalsformerne til listen *synonyms* Tryk på `return` efter tilføjelse af hvert synonym for at føje det til listen.

    | Normaliseret værdi | Synonymer        |
    | ---------------- | --------------- |
    | minut           | minut, minutter |
    | sekund           | sekund, sekunder |

### Opgave – føj intentioner til sprogforståelsesmodellerne

1. Vælg knappen *Intents* på fanen, og vælg **Create** for at oprette en ny intention. Giv intentionen navnet `set timer`.

1. Indtast forskellige måder at indstille en timer på i eksemplerne, både med minutter, sekunder og en kombination af minutter og sekunder. Eksempler kunne være:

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

    Variér mellem tal skrevet med bogstaver og tal skrevet som cifre, så modellen lærer at håndtere begge dele.

1. Når du indtaster hvert eksempel, begynder LUIS at registrere entiteter og understreger og mærker dem, den finder.

    ![Eksemplerne med tal og tidsenheder understreget af LUIS](../../../../../translated_images/da/luis-intent-examples.25716580b2d2723c.webp)

### Opgave – træn og test modellen

1. Når entiteterne og intentionerne er konfigureret, kan du træne modellen ved hjælp af knappen **Train** i topmenuen. Vælg denne knap, så trænes modellen på få sekunder. Knappen bliver nedtonet under træningen og aktiveres igen, når den er færdig.

1. Vælg knappen **Test** i topmenuen for at teste sprogforståelsesmodellen. Indtast f.eks. teksten `set a timer for 5 minutes and 4 seconds` og tryk på Enter. Sætningen vises i et felt under tekstfeltet, hvor du skrev den, og nedenunder vises den *øverste intention*, eller den intention, der blev registreret med størst sandsynlighed. Den bør være `set timer`. Intentionens navn efterfølges af sandsynligheden for, at den registrerede intention er den rigtige.

1. Vælg **Inspect** for at se en oversigt over resultaterne. Du kan se intentionen med den højeste score og dens sandsynlighed i procent samt lister over de registrerede entiteter.

1. Luk ruden *Test* når du er færdig med at teste.

### Opgave – publicer modellen

Hvis du vil bruge denne model fra kode, skal du publicere den. Når du publicerer fra LUIS, kan du publicere til enten et stagingmiljø til test eller et produktionsmiljø til en fuld lancering. I denne lektion er et stagingmiljø fint.

1. Vælg knappen **Publish** i topmenuen i LUIS-portalen.

1. Kontrollér, at *Staging slot* er valgt, og vælg derefter **Done**. Du får en meddelelse, når appen er publiceret.

1. Du kan teste dette med curl. For at opbygge curl-kommandoen skal du bruge tre værdier – endpointet, applikations-id'et (App-ID) og en API-nøgle. Du finder dem under fanen **MANAGE** som du kan vælge i topmenuen.

    1. Kopiér App-ID'et fra sektionen *Settings* .

    1. Vælg sektionen *Azure Resources* og vælg *Authoring Resource*, og kopiér *Primary Key* og *Endpoint URL*

1. Kør følgende curl-kommando i kommandoprompten eller terminalen:

    ```sh
    curl "<endpoint url>/luis/prediction/v3.0/apps/<app id>/slots/staging/predict" \
          --request GET \
          --get \
          --data "subscription-key=<primary key>" \
          --data "verbose=false" \
          --data "show-all-intents=true" \
          --data-urlencode "query=<sentence>"
    ```

    Erstat `<endpoint url>` med Endpoint URL fra sektionen *Azure Resources* .

    Replace `<app id>` with the App ID from the *Settings* section.

    Replace `<primary key>` with the Primary Key from the *Azure Resources* section.

    Replace `<sentence>` with the sentence you want to test with.

1. Resultatet af dette kald er et JSON-dokument, der beskriver forespørgslen, den øverste hensigt og en liste over entiteter opdelt efter type.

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

    JSON'en ovenfor stammer fra en forespørgsel med `set a timer for 45 minutes and 12 seconds`:

    * The `set timer` was the top intent with a probability of 97%.
    * Two *number* entities were detected, `45` and `12`.
    * Two *time-unit* entities were detected, `minute` and `second`.

## Brug sprogforståelsesmodellen

Når LUIS-modellen er publiceret, kan den kaldes fra kode. I tidligere lektioner har du brugt en IoT Hub til at håndtere kommunikation med cloudtjenester, sende telemetri og lytte efter kommandoer. Dette foregår meget asynkront – når telemetrien er sendt, venter din kode ikke på et svar, og hvis cloudtjenesten er nede, opdager du det ikke.

Til en smart timer vil vi gerne have et svar med det samme, så vi kan fortælle brugeren, at en timer er indstillet, eller advare om, at cloudtjenesterne ikke er tilgængelige. For at gøre dette kalder vores IoT-enhed et webslutpunkt direkte i stedet for at være afhængig af en IoT Hub.

I stedet for at kalde LUIS fra IoT-enheden kan du bruge serverløs kode med en anden type trigger – en HTTP-trigger. Det gør det muligt for din funktionsapp at lytte efter REST-anmodninger og svare på dem. Denne funktion bliver et REST-slutpunkt, som din enhed kan kalde.

> 💁 Selvom du kan kalde LUIS direkte fra din IoT-enhed, er det bedre at bruge noget som serverløs kode. På den måde skal du, når du vil ændre den LUIS-app, du kalder, for eksempel når du træner en bedre model eller træner en model på et andet sprog, kun opdatere din cloudkode og ikke geninstallere kode på potentielt tusindvis eller millioner af IoT-enheder.

### Opgave – opret en serverløs funktionsapp

1. Opret en Azure Functions-app med navnet `smart-timer-trigger`, og åbn den i VS Code

1. Tilføj en HTTP-trigger til denne app med navnet `speech-trigger` med følgende kommando i terminalen i VS Code:

    ```sh
    func new --name text-to-timer --template "HTTP trigger"
    ```

    Dette opretter en HTTP-trigger med navnet `text-to-timer`.

1. Test HTTP-triggeren ved at køre funktionsappen. Når den kører, vises slutpunktet i outputtet:

    ```output
    Functions:
    
            text-to-timer: [GET,POST] http://localhost:7071/api/text-to-timer
    ```

    Test dette ved at indlæse [http://localhost:7071/api/text-to-timer](http://localhost:7071/api/text-to-timer) URL'en i din browser.

    ```output
    This HTTP triggered function executed successfully. Pass a name in the query string or in the request body for a personalized response.
    ```

### Opgave – brug sprogforståelsesmodellen

1. SDK'et til LUIS fås via en Pip-pakke. Føj følgende linje til `requirements.txt` filen for at tilføje denne pakke som afhængighed:

    ```sh
    azure-cognitiveservices-language-luis
    ```

1. Sørg for, at terminalen i VS Code har det virtuelle miljø aktiveret, og kør følgende kommando for at installere Pip-pakkerne:

    ```sh
    pip install -r requirements.txt
    ```

    > 💁 Hvis du får fejl, skal du muligvis opgradere pip med følgende kommando:
    >
    > ```sh
    > pip install --upgrade pip
    > ```

1. Føj nye poster til `local.settings.json` filen for din LUIS API-nøgle, slutpunkts-URL og App-ID fra fanen **MANAGE** i LUIS-portalen:

    ```JSON
    "LUIS_KEY": "<primary key>",
    "LUIS_ENDPOINT_URL": "<endpoint url>",
    "LUIS_APP_ID": "<app id>"
    ```

    Erstat `<endpoint url>` med slutpunkts-URL'en fra afsnittet *Azure Resources* i afsnittet **MANAGE** fanen. Dette bliver `https://<location>.api.cognitive.microsoft.com/`.

    Replace `<app id>` with the App ID from the *Settings* section of the **MANAGE** tab.

    Replace `<primary key>` with the Primary Key from the *Azure Resources* section of the **MANAGE** tab.

1. Føj følgende importer til `__init__.py` filen:

    ```python
    import json
    import os
    from azure.cognitiveservices.language.luis.runtime import LUISRuntimeClient
    from msrest.authentication import CognitiveServicesCredentials
    ```

    Dette importerer nogle systembiblioteker samt bibliotekerne til at kommunikere med LUIS.

1. Slet indholdet af `main` metoden, og tilføj følgende kode:

    ```python
    luis_key = os.environ['LUIS_KEY']
    endpoint_url = os.environ['LUIS_ENDPOINT_URL']
    app_id = os.environ['LUIS_APP_ID']
    
    credentials = CognitiveServicesCredentials(luis_key)
    client = LUISRuntimeClient(endpoint=endpoint_url, credentials=credentials)
    ```

    Dette indlæser de værdier, du føjede til `local.settings.json` filen til din LUIS-app, opretter et legitimationsobjekt med din API-nøgle og opretter derefter et LUIS-klientobjekt til at kommunikere med din LUIS-app.

1. Denne HTTP-trigger kaldes med teksten, der skal forstås, sendt som JSON, hvor teksten ligger i en egenskab med navnet `text`. Følgende kode udtrækker værdien fra HTTP-anmodningens body og logger den i konsollen. Føj denne kode til `main` funktionen:

    ```python
    req_body = req.get_json()
    text = req_body['text']
    logging.info(f'Request - {text}')
    ```

1. Forudsigelser anmodes fra LUIS ved at sende en forudsigelsesanmodning – et JSON-dokument, der indeholder teksten, der skal forudsiges. Opret denne med følgende kode:

    ```python
    prediction_request = { 'query' : text }
    ```

1. Denne anmodning kan derefter sendes til LUIS ved hjælp af det staging-slot, som din app blev publiceret til:

    ```python
    prediction_response = client.prediction.get_slot_prediction(app_id, 'Staging', prediction_request)
    ```

1. Forudsigelsessvaret indeholder den øverste hensigt – hensigten med den højeste forudsigelsesscore – samt entiteterne. Hvis den øverste hensigt er `set timer`, kan entiteterne læses for at finde den tid, timeren skal indstilles til:

    ```python
    if prediction_response.prediction.top_intent == 'set timer':
        numbers = prediction_response.prediction.entities['number']
        time_units = prediction_response.prediction.entities['time unit']
        total_seconds = 0
    ```

    Entiteterne `number` vil være et array af tal. Hvis du for eksempel sagde *"Indstil en timer på fire minutter og 17 sekunder."*, vil `number` arrayet indeholde 2 heltal – 4 og 17.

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

    Denne kode definerer også et antal for timerens samlede varighed i sekunder. Dette udfyldes med værdierne fra entiteterne.

1. Entiteterne er ikke knyttet sammen, men vi kan gøre nogle antagelser om dem. De kommer i den rækkefølge, de blev sagt i, så placeringen i arrayet kan bruges til at afgøre, hvilket tal der svarer til hvilken tidsenhed. For eksempel:

    * *"Indstil en timer på 30 sekunder"* – dette vil have ét tal, `30`, og én tidsenhed, `second` så det ene tal svarer til den ene tidsenhed.
    * *"Indstil en timer på 2 minutter og 30 sekunder"* – dette vil have to tal, `2` og `30`, og to tidsenheder, `minute` og `second` så det første tal svarer til den første tidsenhed (2 minutter), og det andet tal til den anden tidsenhed (30 sekunder).

    Følgende kode finder antallet af elementer i talsentiteterne og bruger det til at udtrække det første element fra hvert array, derefter det andet og så videre. Føj dette til `if` blokken.

    ```python
    for i in range(0, len(numbers)):
        number = numbers[i]
        time_unit = time_units[i][0]
    ```

    For *"Indstil en timer på fire minutter og 17 sekunder."*, vil løkken køre to gange og give følgende værdier:

    | loop count | `number` | `time_unit` |
    | ---------: | -------: | ----------- |
    | 0          | 4        | minute      |
    | 1          | 17       | second      |

1. Brug i denne løkke tallet og tidsenheden til at beregne timerens samlede varighed ved at lægge 60 sekunder til for hvert minut og antallet af sekunder til for eventuelle sekunder.

    ```python
    if time_unit == 'minute':
        total_seconds += number * 60
    else:
        total_seconds += number
    ```

1. Log timerens samlede varighed uden for denne løkke gennem entiteterne:

    ```python
    logging.info(f'Timer required for {total_seconds} seconds')
    ```

1. Antallet af sekunder skal returneres fra funktionen som et HTTP-svar. Til sidst i `if` blokken skal du tilføje følgende:

    ```python
    payload = {
        'seconds': total_seconds
    }
    return func.HttpResponse(json.dumps(payload), status_code=200)
    ```

    Denne kode opretter en nyttelast med timerens samlede antal sekunder, konverterer den til en JSON-streng og returnerer den som et HTTP-resultat med statuskoden 200, hvilket betyder, at kaldet lykkedes.

1. Til sidst, uden for `if` blokken, skal du håndtere, at hensigten ikke blev genkendt, ved at returnere en fejlkode:

    ```python
    return func.HttpResponse(status_code=404)
    ```

    404 er statuskoden for *ikke fundet*.

1. Kør funktionsappen, og test den med curl.

    ```sh
    curl --request POST 'http://localhost:7071/api/text-to-timer' \
         --header 'Content-Type: application/json' \
         --include \
         --data '{"text":"<text>"}'
    ```

    Erstat `<text>` med teksten i din anmodning, for eksempel `set a 2 minutes 27 second timer`.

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

    Kaldet til curl returnerer følgende:

    ```output
    HTTP/1.1 200 OK
    Date: Tue, 29 Jun 2021 01:14:11 GMT
    Content-Type: text/plain; charset=utf-8
    Server: Kestrel
    Transfer-Encoding: chunked
    
    {"seconds": 147}
    ```

    Timerens antal sekunder findes i `"seconds"` værdien.

> 💁 Du kan finde denne kode i mappen [code/functions](../../../../../6-consumer/lessons/2-language-understanding/code/functions) .

### Opgave – gør din funktion tilgængelig for din IoT-enhed

1. For at din IoT-enhed kan kalde dit REST-slutpunkt, skal den kende URL'en. Da du tidligere fik adgang til det, brugte du `localhost`, som er en genvej til at få adgang til REST-slutpunkter på din lokale maskine. For at give din IoT-enhed adgang skal du enten publicere til cloudmiljøet eller finde din IP-adresse, så den kan få adgang lokalt.

    > ⚠️ Hvis du bruger en Wio Terminal, er det nemmere at køre funktionsappen lokalt, da den afhænger af biblioteker, som betyder, at du ikke kan udrulle funktionsappen på samme måde som tidligere. Kør funktionsappen lokalt, og få adgang til den via din computers IP-adresse. Hvis du vil udrulle den til cloudmiljøet, får du oplysninger om, hvordan du gør det, i en senere lektion.

    * Publicér Functions-appen – følg instruktionerne i tidligere lektioner for at publicere funktionsappen til cloudmiljøet. Når den er publiceret, vil URL'en være `https://<APP_NAME>.azurewebsites.net/api/text-to-timer`, hvor `<APP_NAME>` vil være navnet på din funktionsapp. Sørg også for at publicere dine lokale indstillinger.

      Når du arbejder med HTTP-triggere, er de som standard sikret med en funktionsappnøgle. Kør følgende kommando for at hente denne nøgle:

      ```sh
      az functionapp keys list --resource-group smart-timer \
                               --name <APP_NAME>                               
      ```

      Kopiér værdien af posten `default` fra afsnittet `functionKeys` .

      ```output
      {
        "functionKeys": {
          "default": "sQO1LQaeK9N1qYD6SXeb/TctCmwQEkToLJU6Dw8TthNeUH8VA45hlA=="
        },
        "masterKey": "RSKOAIlyvvQEQt9dfpabJT018scaLpQu9p1poHIMCxx5LYrIQZyQ/g==",
        "systemKeys": {}
      }
      ```

      Denne nøgle skal føjes til URL'en som en forespørgselsparameter, så den endelige URL bliver `https://<APP_NAME>.azurewebsites.net/api/text-to-timer?code=<FUNCTION_KEY>`, hvor `<APP_NAME>` vil være navnet på din funktionsapp, og  `<FUNCTION_KEY>` vil være din standardfunktionsnøgle.

      > 💁 You can change the type of authorization of the HTTP trigger using `authlevel` setting in the `function.json` file. You can read more about this in the [configuration section of the Azure Functions HTTP trigger documentation on Microsoft docs](https://docs.microsoft.com/azure/azure-functions/functions-bindings-http-webhook-trigger?WT.mc_id=academic-17441-jabenn&tabs=python#configuration).

    * Run the functions app locally, and access using the IP address - you can get the IP address of your computer on your local network, and use that to build the URL.

      Find your IP address:

      * On Windows 10, follow the [find your IP address guide](https://support.microsoft.com/windows/find-your-ip-address-f21a9bbc-c582-55cd-35e0-73431160a1b9?WT.mc_id=academic-17441-jabenn)
      * On macOS, follow the [how to find you IP address on a Mac guide](https://www.hellotech.com/guide/for/how-to-find-ip-address-on-mac)
      * On linux, follow the section on finding your private IP address in the [how to find your IP address in Linux guide](https://opensource.com/article/18/5/how-find-ip-address-linux)

      Once you have your IP address, you will able to access the function at `http://<IP_ADDRESS>:7071/api/text-to-timer`, where `<IP_ADDRESS>` will be your IP address, for example `http://192.168.1.10:7071/api/text-to-timer`.

      > 💁 Not that this uses port 7071, so after the IP address you will need to have `:7071`.

      > 💁 This will only work if your IoT device is on the same network as your computer.

1. Test endpointet ved at tilgå det med curl.

---

## 🚀 Udfordring

Der er mange måder at bede om det samme på, f.eks. at indstille en timer. Tænk på forskellige måder at gøre det på, og brug dem som eksempler i din LUIS-app. Afprøv dem for at se, hvor godt din model kan håndtere forskellige måder at bede om en timer på.

## Quiz efter forelæsningen

[Quiz efter forelæsningen](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/44)

## Gennemgang og selvstudium

* Læs mere om LUIS og dets funktioner på siden om [sprogforståelse (LUIS) i dokumentationen på Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/luis/?WT.mc_id=academic-17441-jabenn)
* Læs mere om sprogforståelse på siden om [forståelse af naturligt sprog på Wikipedia](https://wikipedia.org/wiki/Natural-language_understanding)
* Læs mere om HTTP-triggere i [dokumentationen til HTTP-triggeren i Azure Functions på Microsoft Docs](https://docs.microsoft.com/azure/azure-functions/functions-bindings-http-webhook-trigger?WT.mc_id=academic-17441-jabenn&tabs=python)

## Opgave

[Annuller timeren](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokument er blevet oversat ved hjælp af AI-oversættelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selvom vi bestræber os på nøjagtighed, skal du være opmærksom på, at automatiserede oversættelser kan indeholde fejl eller unøjagtigheder. Det originale dokument på dets oprindelige sprog bør betragtes som den autoritative kilde. For kritisk information anbefales professionel menneskelig oversættelse. Vi påtager os intet ansvar for misforståelser eller fejltolkninger, der opstår som følge af brugen af denne oversættelse.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->