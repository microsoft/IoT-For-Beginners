# Forstå språk

![En sketchnote-oversikt over denne leksjonen](../../../../../translated_images/no/lesson-22.6148ea28500d9e00.webp)

> Sketchnote av [Nitya Narasimhan](https://github.com/nitya). Klikk på bildet for å se en større versjon.

## Quiz før leksjonen

[Quiz før leksjonen](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/43)

## Introduksjon

I forrige leksjon konverterte du tale til tekst. For at dette skal kunne brukes til å programmere en smart tidsur, må koden din forstå hva som ble sagt. Du kan anta at brukeren sier en fast frase, for eksempel «Still inn en tidsur på 3 minutter», og analysere uttrykket for å finne ut hvor lenge tidsuret skal gå, men dette er ikke særlig brukervennlig. Hvis en bruker sier «Still inn en tidsur på 3 minutter», ville du eller jeg forstått hva de mener, men ikke koden din. Den ville forventet en fast frase.

Det er her språkforståelse kommer inn, ved å bruke KI-modeller til å tolke tekst og returnere nødvendige detaljer. Den kan for eksempel forstå både «Still inn en tidsur på 3 minutter» og «Still inn en tidsur i 3 minutter», og forstå at det skal stilles inn en tidsur på 3 minutter.

I denne leksjonen lærer du om språkforståelsesmodeller, hvordan du oppretter og trener dem, og hvordan du bruker dem fra koden din.

I denne leksjonen går vi gjennom:

* [Språkforståelse](#language-understanding)
* [Opprette en språkforståelsesmodell](#create-a-language-understanding-model)
* [Intensjoner og entiteter](#intents-and-entities)
* [Bruke språkforståelsesmodellen](#use-the-language-understanding-model)

## Språkforståelse

Mennesker har brukt språk til å kommunisere i hundretusenvis av år. Vi kommuniserer med ord, lyder eller handlinger og forstår det som blir sagt – både betydningen av ordene, lydene eller handlingene, og konteksten. Vi forstår oppriktighet og sarkasme, slik at de samme ordene kan bety forskjellige ting avhengig av tonefallet.

✅ Tenk på noen samtaler du nylig har hatt. Hvor mye av samtalen ville vært vanskelig for en datamaskin å forstå fordi den trenger kontekst?

Språkforståelse, også kalt naturlig språkforståelse, er en del av et felt innen kunstig intelligens som kalles naturlig språkbehandling (eller NLP), og handler om leseforståelse og om å prøve å forstå betydningen av ord eller setninger. Hvis du bruker en taleassistent som Alexa eller Siri, har du brukt språkforståelsestjenester. Dette er KI-tjenestene som jobber i bakgrunnen og gjør «Alexa, spill det nyeste albumet til Taylor Swift» om til at datteren min danser rundt i stua til favorittlåtene sine.

> 💁 Til tross for alle fremskrittene har datamaskiner fortsatt en lang vei å gå før de virkelig kan forstå tekst. Når vi snakker om språkforståelse med datamaskiner, mener vi ikke noe i nærheten av så avansert som menneskelig kommunikasjon. Vi mener å ta noen ord og hente ut viktige detaljer.

Som mennesker forstår vi språk uten å tenke særlig over det. Hvis jeg ba et annet menneske om å «spille det nyeste albumet til Taylor Swift», ville det intuitivt forstå hva jeg mente. For en datamaskin er dette vanskeligere. Den må ta ordene, som er konvertert fra tale til tekst, og finne ut følgende informasjon:

* Musikk skal spilles av
* Musikken er av artisten Taylor Swift
* Det er snakk om et helt album med flere låter i rekkefølge
* Taylor Swift har mange album, så de må sorteres kronologisk, og det nyeste albumet er det som ønskes

✅ Tenk på andre setninger du har brukt når du har bedt om noe, for eksempel når du bestiller kaffe eller ber et familiemedlem om å sende deg noe. Prøv å dele dem opp i den informasjonen en datamaskin må hente ut for å forstå setningen.

Språkforståelsesmodeller er KI-modeller som trenes til å hente ut bestemte detaljer fra språk, og deretter trenes for bestemte oppgaver ved hjelp av overføringslæring, på samme måte som du trente en Custom Vision-modell med et lite sett bilder. Du kan ta en modell og trene den med teksten du vil at den skal forstå.

## Opprette en språkforståelsesmodell

![LUIS-logoen](../../../../../translated_images/no/luis-logo.5cb4f3e88c020ee6.webp)

Du kan opprette språkforståelsesmodeller ved hjelp av LUIS, en språkforståelsestjeneste fra Microsoft som er en del av Cognitive Services.

### Oppgave – opprett en redigeringsressurs

For å bruke LUIS må du opprette en redigeringsressurs.

1. Bruk følgende kommando til å opprette en redigeringsressurs i `smart-timer` ressursgruppen din:

    ```python
    az cognitiveservices account create --name smart-timer-luis-authoring \
                                        --resource-group smart-timer \
                                        --kind LUIS.Authoring \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    Erstatt `<location>` med plasseringen du brukte da du opprettet ressursgruppen.

    > ⚠️ LUIS isn't available in all regions, so if you get the following error:
    >
    > ```output
    > InvalidApiSetId: The account type 'LUIS.Authoring' is either invalid or unavailable in given region.
    > ```
    >
    > velg en annen region.

    This will create a free-tier LUIS authoring resource.

### Oppgave – opprett en språkforståelsesapp

1. Åpne LUIS-portalen på [luis.ai](https://luis.ai?WT.mc_id=academic-17441-jabenn) i nettleseren, og logg på med den samme kontoen som du har brukt for Azure.

1. Følg instruksjonene i dialogboksen for å velge Azure-abonnementet ditt, og velg deretter `smart-timer-luis-authoring` ressursen du nettopp opprettet.

1. Fra listen *Conversation apps* velger du **New app** -knappen for å opprette en ny app. Gi den nye appen navnet `smart-timer`, og angi *Culture* til språket ditt.

    > 💁 Det finnes et felt for en prediksjonsressurs. Du kan opprette en egen ressurs for prediksjon, men den gratis redigeringsressursen tillater 1000 prediksjoner i måneden, noe som bør være nok under utviklingen. Du kan derfor la feltet stå tomt.

1. Les gjennom veiledningen som vises når du har opprettet appen, for å få en forståelse av trinnene du må gjennomføre for å trene språkforståelsesmodellen. Lukk veiledningen når du er ferdig.

## Intensjoner og entiteter

Språkforståelse bygger på *intensjoner* og *entiteter*. Intensjoner beskriver hva ordene uttrykker, for eksempel å spille musikk, stille inn en tidsur eller bestille mat. Entiteter er det intensjonen viser til, for eksempel albumet, varigheten på tidsuret eller typen mat. Hver setning modellen tolker, bør ha minst én intensjon og kan eventuelt ha én eller flere entiteter.

Noen eksempler:

| Setning                                            | Intensjon           | Entiteter                                   |
| --------------------------------------------------- | ---------------- | ------------------------------------------ |
| «Spill det nyeste albumet til Taylor Swift»             | *spill musikk*     | *det nyeste albumet til Taylor Swift*         |
| «Still inn en tidsur på 3 minutter»                              | *still inn en tidsur*    | *3 minutter*                                |
| «Avbryt tidsuret mitt»                                   | *avbryt en tidsur* | Ingen                                       |
| «Bestill 3 store pizzaer med ananas og en cæsarsalat» | *bestill mat*     | *3 store pizzaer med ananas*, *cæsarsalat* |

✅ Med setningene du tenkte på tidligere, hva er intensjonen og eventuelle entiteter i setningen?

For å trene LUIS angir du først entitetene. Disse kan være en fast liste med termer eller læres fra teksten. Du kan for eksempel oppgi en fast liste over matvarer som finnes på menyen, med varianter (eller synonymer) for hvert ord, for eksempel *eggplante* og *aubergine* som varianter av *aubergine*. LUIS har også forhåndsbygde entiteter som kan brukes, for eksempel tall og steder.

Når du skal stille inn en tidsur, kan du ha én entitet som bruker de forhåndsbygde tallentitetene for tiden, og en annen for enhetene, for eksempel minutter og sekunder. Hver enhet kan ha flere varianter for entalls- og flertallsformene – for eksempel minutt og minutter.

Når entitetene er definert, oppretter du intensjoner. Modellen lærer disse ut fra eksempelsetninger du oppgir, (kjent som ytringer). For eksempel kan du for en *still inn tidsur* -intensjon oppgi følgende setninger:

* `set a 1 second timer`
* `set a timer for 1 minute and 12 seconds`
* `set a timer for 3 minutes`
* `set a 9 minute 30 second timer`

Deretter forteller du LUIS hvilke deler av setningene som tilsvarer entitetene:

![Setningen «still inn en tidsur på 1 minutt og 12 sekunder», delt opp i entiteter](../../../../../translated_images/no/sentence-as-intent-entities.301401696f992259.webp)

Setningen `set a timer for 1 minute and 12 seconds` har intensjonen `set timer`. Den har også to entiteter med to verdier hver:

|            | tid | enhet   |
| ---------- | ---: | ------ |
| 1 minutt   | 1    | minutt |
| 12 sekunder | 12   | sekund |

For å trene en god modell trenger du et utvalg forskjellige eksempelsetninger som dekker de mange måtene folk kan be om det samme på.

> 💁 Som med alle KI-modeller blir modellen bedre jo mer data du bruker til treningen, og jo mer nøyaktige dataene er.

✅ Tenk på de forskjellige måtene du kan be om det samme på og forvente at et menneske skal forstå.

### Oppgave – legg til entiteter i språkforståelsesmodellene

For tidsuret må du legge til to entiteter – én for tidsenheten, (minutter eller sekunder), og én for antall minutter eller sekunder.

Du finner instruksjoner for bruk av LUIS-portalen i [hurtigstartveiledningen «Build your app in LUIS portal» i dokumentasjonen på Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/luis/luis-get-started-create-app?WT.mc_id=academic-17441-jabenn).

1. Velg *Entities* -fanen i LUIS-portalen, og legg til den forhåndsbygde entiteten *number* ved å velge knappen **Add prebuilt entity** og deretter velge *number* fra listen.

1. Opprett en ny entitet for tidsenheten ved hjelp av knappen **Create** . Gi entiteten navnet `time unit` og angi typen *List*. Legg til verdiene `minute` og `second` i listen *Normalized values* , og legg til entalls- og flertallsformene i listen *synonyms* . Trykk `return` etter at du har lagt til hvert synonym, for å legge det til i listen.

    | Normalisert verdi | Synonymer        |
    | ---------------- | --------------- |
    | minutt           | minutt, minutter |
    | sekund           | sekund, sekunder |

### Oppgave – legg til intensjoner i språkforståelsesmodellene

1. Velg *Intents* -fanen, og velg knappen **Create** for å opprette en ny intensjon. Gi denne intensjonen navnet `set timer`.

1. Skriv inn ulike måter å stille inn en tidsur på i eksemplene. Bruk både minutter, sekunder og kombinasjoner av minutter og sekunder. Eksempler kan være:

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

    Varier mellom å skrive tall med bokstaver og sifre, slik at modellen lærer å håndtere begge deler.

1. Når du skriver inn hvert eksempel, begynner LUIS å oppdage entiteter og understreker og merker dem den finner.

    ![Eksemplene med tallene og tidsenhetene understreket av LUIS](../../../../../translated_images/no/luis-intent-examples.25716580b2d2723c.webp)

### Oppgave – tren og test modellen

1. Når entitetene og intensjonene er konfigurert, kan du trene modellen ved hjelp av knappen **Train** øverst på menyen. Velg denne knappen, så skal modellen trenes i løpet av noen sekunder. Knappen blir nedtonet mens treningen pågår, og aktiveres på nytt når den er ferdig.

1. Velg knappen **Test** øverst på menyen for å teste språkforståelsesmodellen. Skriv inn tekst som `set a timer for 5 minutes and 4 seconds` og trykk på Enter. Setningen vises i en rute under tekstfeltet der du skrev den inn, og under den vises *den øverste intensjonen*, eller intensjonen som ble oppdaget med høyest sannsynlighet. Dette skal være `set timer`. Etter intensjonsnavnet vises sannsynligheten for at den oppdagede intensjonen er riktig.

1. Velg alternativet **Inspect** for å se en oversikt over resultatene. Du ser intensjonen med høyest poengsum, med sannsynligheten angitt i prosent, samt lister over de oppdagede entitetene.

1. Lukk ruten *Test* når du er ferdig med testingen.

### Oppgave – publiser modellen

For å bruke denne modellen fra kode må du publisere den. Når du publiserer fra LUIS, kan du publisere til et testmiljø for testing eller et produksjonsmiljø for en fullstendig lansering. I denne leksjonen holder det med et testmiljø.

1. Velg **Publish** øverst på menyen i LUIS-portalen.

1. Kontroller at *Staging slot* er valgt, og velg deretter **Done**. Du får et varsel når appen er publisert.

1. Du kan teste dette med curl. For å lage curl-kommandoen trenger du tre verdier – endepunktet, program-ID-en (App ID) og en API-nøkkel. Disse finner du under fanen **MANAGE** som du kan velge øverst på menyen.

    1. Kopier App ID fra delen *Settings* .

    1. Velg delen *Azure Resources* og velg *Authoring Resource*, . Kopier *Primary Key* og *Endpoint URL*

1. Kjør følgende curl-kommando i ledeteksten eller terminalen:

    ```sh
    curl "<endpoint url>/luis/prediction/v3.0/apps/<app id>/slots/staging/predict" \
          --request GET \
          --get \
          --data "subscription-key=<primary key>" \
          --data "verbose=false" \
          --data "show-all-intents=true" \
          --data-urlencode "query=<sentence>"
    ```

    Erstatt `<endpoint url>` med Endpoint URL fra delen *Azure Resources* .

    Replace `<app id>` with the App ID from the *Settings* section.

    Replace `<primary key>` with the Primary Key from the *Azure Resources* section.

    Replace `<sentence>` with the sentence you want to test with.

1. Resultatet av dette kallet blir et JSON-dokument som beskriver spørringen, den øverste intensjonen og en liste over entiteter fordelt etter type.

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

    JSON-dokumentet ovenfor kom fra en spørring med `set a timer for 45 minutes and 12 seconds`:

    * The `set timer` was the top intent with a probability of 97%.
    * Two *number* entities were detected, `45` and `12`.
    * Two *time-unit* entities were detected, `minute` and `second`.

## Bruk språkforståelsesmodellen

Når LUIS-modellen er publisert, kan den kalles fra kode. I tidligere leksjoner har du brukt en IoT Hub til å håndtere kommunikasjon med skytjenester, sende telemetri og lytte etter kommandoer. Dette er svært asynkront – når telemetrien er sendt, venter ikke koden din på et svar, og hvis skytjenesten er nede, får du ikke vite det.

For en smart timer ønsker vi et svar med én gang, slik at vi kan fortelle brukeren at en timer er stilt inn, eller varsle om at skytjenestene ikke er tilgjengelige. For å gjøre dette vil IoT-enheten vår kalle et nettendepunkt direkte i stedet for å være avhengig av en IoT Hub.

I stedet for å kalle LUIS fra IoT-enheten kan du bruke serverløs kode med en annen type utløser – en HTTP-utløser. Dette gjør at funksjonsappen kan lytte etter REST-forespørsler og svare på dem. Denne funksjonen blir et REST-endepunkt enheten din kan kalle.

> 💁 Selv om du kan kalle LUIS direkte fra IoT-enheten, er det bedre å bruke noe som serverløs kode. På den måten trenger du bare å oppdatere skykoden når du vil endre LUIS-appen du kaller, for eksempel når du trener en bedre modell eller trener en modell på et annet språk. Du slipper å distribuere kode på nytt til potensielt tusenvis eller millioner av IoT-enheter.

### Oppgave – opprett en serverløs funksjonsapp

1. Opprett en Azure Functions-app med navnet `smart-timer-trigger`, og åpne den i VS Code

1. Legg til en HTTP-utløser i denne appen med navnet `speech-trigger` ved hjelp av følgende kommando fra VS Code-terminalen:

    ```sh
    func new --name text-to-timer --template "HTTP trigger"
    ```

    Dette oppretter en HTTP-utløser med navnet `text-to-timer`.

1. Test HTTP-utløseren ved å kjøre funksjonsappen. Når den kjører, vises endepunktet i utdataene:

    ```output
    Functions:
    
            text-to-timer: [GET,POST] http://localhost:7071/api/text-to-timer
    ```

    Test dette ved å laste inn [http://localhost:7071/api/text-to-timer](http://localhost:7071/api/text-to-timer) URL-en i nettleseren.

    ```output
    This HTTP triggered function executed successfully. Pass a name in the query string or in the request body for a personalized response.
    ```

### Oppgave – bruk språkforståelsesmodellen

1. SDK-en for LUIS er tilgjengelig via en Pip-pakke. Legg til følgende linje i `requirements.txt` filen for å legge til en avhengighet til denne pakken:

    ```sh
    azure-cognitiveservices-language-luis
    ```

1. Kontroller at det virtuelle miljøet er aktivert i VS Code-terminalen, og kjør følgende kommando for å installere Pip-pakkene:

    ```sh
    pip install -r requirements.txt
    ```

    > 💁 Hvis du får feil, må du kanskje oppgradere pip med følgende kommando:
    >
    > ```sh
    > pip install --upgrade pip
    > ```

1. Legg til nye oppføringer i `local.settings.json` filen for LUIS API-nøkkelen, endepunkt-URL-en og App ID-en fra **MANAGE** -fanen i LUIS-portalen:

    ```JSON
    "LUIS_KEY": "<primary key>",
    "LUIS_ENDPOINT_URL": "<endpoint url>",
    "LUIS_APP_ID": "<app id>"
    ```

    Erstatt `<endpoint url>` med endepunkt-URL-en fra *Azure Resources* -delen i **MANAGE** -fanen. Dette blir `https://<location>.api.cognitive.microsoft.com/`.

    Replace `<app id>` with the App ID from the *Settings* section of the **MANAGE** tab.

    Replace `<primary key>` with the Primary Key from the *Azure Resources* section of the **MANAGE** tab.

1. Legg til følgende importer i `__init__.py` filen:

    ```python
    import json
    import os
    from azure.cognitiveservices.language.luis.runtime import LUISRuntimeClient
    from msrest.authentication import CognitiveServicesCredentials
    ```

    Dette importerer noen systembiblioteker, samt bibliotekene for samhandling med LUIS.

1. Slett innholdet i `main` metoden, og legg til følgende kode:

    ```python
    luis_key = os.environ['LUIS_KEY']
    endpoint_url = os.environ['LUIS_ENDPOINT_URL']
    app_id = os.environ['LUIS_APP_ID']
    
    credentials = CognitiveServicesCredentials(luis_key)
    client = LUISRuntimeClient(endpoint=endpoint_url, credentials=credentials)
    ```

    Dette laster inn verdiene du la til i `local.settings.json` filen for LUIS-appen, oppretter et legitimasjonsobjekt med API-nøkkelen din og oppretter deretter et LUIS-klientobjekt for samhandling med LUIS-appen.

1. Denne HTTP-utløseren blir kalt med teksten som skal forstås, sendt som JSON med teksten i en egenskap som heter `text`. Følgende kode henter verdien fra HTTP-forespørselens brødtekst og logger den til konsollen. Legg til denne koden i `main` -funksjonen:

    ```python
    req_body = req.get_json()
    text = req_body['text']
    logging.info(f'Request - {text}')
    ```

1. Prediksjoner forespørres fra LUIS ved å sende en prediksjonsforespørsel – et JSON-dokument som inneholder teksten det skal lages en prediksjon for. Opprett dette med følgende kode:

    ```python
    prediction_request = { 'query' : text }
    ```

1. Denne forespørselen kan deretter sendes til LUIS ved hjelp av staging-sporet som appen ble publisert til:

    ```python
    prediction_response = client.prediction.get_slot_prediction(app_id, 'Staging', prediction_request)
    ```

1. Prediksjonssvaret inneholder den øverste intensjonen – intensjonen med høyest prediksjonsscore – sammen med entitetene. Hvis den øverste intensjonen er `set timer`, kan entitetene leses for å finne tiden som trengs for timeren:

    ```python
    if prediction_response.prediction.top_intent == 'set timer':
        numbers = prediction_response.prediction.entities['number']
        time_units = prediction_response.prediction.entities['time unit']
        total_seconds = 0
    ```

    Entitetene `number` vil være en liste med tall. Hvis du for eksempel sa *"Still inn en timer på fire minutter og 17 sekunder."*, vil `number` -listen inneholde 2 heltall – 4 og 17.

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

    Denne koden definerer også en teller for den totale tiden til timeren, i sekunder. Denne fylles ut med verdiene fra entitetene.

1. Entitetene er ikke koblet sammen, men vi kan gjøre noen antakelser om dem. De kommer i den rekkefølgen de ble sagt, så plasseringen i listen kan brukes til å avgjøre hvilket tall som samsvarer med hvilken tidsenhet. For eksempel:

    * *"Still inn en timer på 30 sekunder"* – dette vil ha ett tall, `30`, og én tidsenhet, `second` så det ene tallet vil samsvare med den ene tidsenheten.
    * *"Still inn en timer på 2 minutter og 30 sekunder"* – dette vil ha to tall, `2` og `30`, og to tidsenheter, `minute` og `second` så det første tallet vil gjelde den første tidsenheten (2 minutter), og det andre tallet den andre tidsenheten (30 sekunder).

    Følgende kode henter antallet elementer i tallentitetene og bruker dette til å hente ut det første elementet fra hver liste, deretter det andre og så videre. Legg dette til inni `if` -blokken.

    ```python
    for i in range(0, len(numbers)):
        number = numbers[i]
        time_unit = time_units[i][0]
    ```

    For *"Still inn en timer på fire minutter og 17 sekunder."*, vil løkken kjøres to ganger og gi følgende verdier:

    | loop count | `number` | `time_unit` |
    | ---------: | -------: | ----------- |
    | 0          | 4        | minute      |
    | 1          | 17       | second      |

1. Bruk tallet og tidsenheten inne i denne løkken til å beregne den totale tiden for timeren. Legg til 60 sekunder for hvert minutt og antallet sekunder for eventuelle sekunder.

    ```python
    if time_unit == 'minute':
        total_seconds += number * 60
    else:
        total_seconds += number
    ```

1. Logg den totale tiden for timeren utenfor denne løkken gjennom entitetene:

    ```python
    logging.info(f'Timer required for {total_seconds} seconds')
    ```

1. Antallet sekunder må returneres fra funksjonen som et HTTP-svar. På slutten av `if` -blokken legger du til følgende:

    ```python
    payload = {
        'seconds': total_seconds
    }
    return func.HttpResponse(json.dumps(payload), status_code=200)
    ```

    Denne koden oppretter en nyttelast som inneholder det totale antallet sekunder for timeren, konverterer den til en JSON-streng og returnerer den som et HTTP-resultat med statuskoden 200, som betyr at kallet var vellykket.

1. Til slutt, utenfor `if` -blokken håndterer du tilfellet der intensjonen ikke ble gjenkjent, ved å returnere en feilkode:

    ```python
    return func.HttpResponse(status_code=404)
    ```

    404 er statuskoden for *ikke funnet*.

1. Kjør funksjonsappen og test den med curl.

    ```sh
    curl --request POST 'http://localhost:7071/api/text-to-timer' \
         --header 'Content-Type: application/json' \
         --include \
         --data '{"text":"<text>"}'
    ```

    Erstatt `<text>` med teksten i forespørselen din, for eksempel `set a 2 minutes 27 second timer`.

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

    Kallet til curl returnerer følgende:

    ```output
    HTTP/1.1 200 OK
    Date: Tue, 29 Jun 2021 01:14:11 GMT
    Content-Type: text/plain; charset=utf-8
    Server: Kestrel
    Transfer-Encoding: chunked
    
    {"seconds": 147}
    ```

    Antallet sekunder for timeren finnes i verdien `"seconds"` .

> 💁 Du finner denne koden i [kode/functions](../../../../../6-consumer/lessons/2-language-understanding/code/functions) -mappen.

### Oppgave – gjør funksjonen tilgjengelig for IoT-enheten din

1. For at IoT-enheten din skal kunne kalle REST-endepunktet, må den kjenne URL-en. Da du åpnet det tidligere, brukte du `localhost`, som er en snarvei for å få tilgang til REST-endepunkter på den lokale maskinen. For at IoT-enheten din skal få tilgang, må du enten publisere til skyen eller finne IP-adressen din for å få tilgang lokalt.

    > ⚠️ Hvis du bruker en Wio Terminal, er det enklere å kjøre funksjonsappen lokalt, siden den er avhengig av biblioteker som gjør at du ikke kan distribuere funksjonsappen på samme måte som tidligere. Kjør funksjonsappen lokalt og få tilgang til den via IP-adressen til datamaskinen din. Hvis du vil distribuere til skyen, får du informasjon om hvordan du gjør dette i en senere leksjon.

    * Publiser Functions-appen – følg instruksjonene fra tidligere leksjoner for å publisere funksjonsappen til skyen. Når den er publisert, vil URL-en være `https://<APP_NAME>.azurewebsites.net/api/text-to-timer`, der `<APP_NAME>` er navnet på funksjonsappen din. Sørg også for å publisere de lokale innstillingene.

      HTTP-utløsere er sikret som standard med en funksjonsappnøkkel. Kjør følgende kommando for å hente denne nøkkelen:

      ```sh
      az functionapp keys list --resource-group smart-timer \
                               --name <APP_NAME>                               
      ```

      Kopier verdien til `default` -oppføringen fra `functionKeys` -delen.

      ```output
      {
        "functionKeys": {
          "default": "sQO1LQaeK9N1qYD6SXeb/TctCmwQEkToLJU6Dw8TthNeUH8VA45hlA=="
        },
        "masterKey": "RSKOAIlyvvQEQt9dfpabJT018scaLpQu9p1poHIMCxx5LYrIQZyQ/g==",
        "systemKeys": {}
      }
      ```

      Denne nøkkelen må legges til som en spørringsparameter i URL-en, så den endelige URL-en blir `https://<APP_NAME>.azurewebsites.net/api/text-to-timer?code=<FUNCTION_KEY>`, der `<APP_NAME>` er navnet på funksjonsappen din, og  `<FUNCTION_KEY>` er standardfunksjonsnøkkelen din.

      > 💁 You can change the type of authorization of the HTTP trigger using `authlevel` setting in the `function.json` file. You can read more about this in the [configuration section of the Azure Functions HTTP trigger documentation on Microsoft docs](https://docs.microsoft.com/azure/azure-functions/functions-bindings-http-webhook-trigger?WT.mc_id=academic-17441-jabenn&tabs=python#configuration).

    * Run the functions app locally, and access using the IP address - you can get the IP address of your computer on your local network, and use that to build the URL.

      Find your IP address:

      * On Windows 10, follow the [find your IP address guide](https://support.microsoft.com/windows/find-your-ip-address-f21a9bbc-c582-55cd-35e0-73431160a1b9?WT.mc_id=academic-17441-jabenn)
      * On macOS, follow the [how to find you IP address on a Mac guide](https://www.hellotech.com/guide/for/how-to-find-ip-address-on-mac)
      * On linux, follow the section on finding your private IP address in the [how to find your IP address in Linux guide](https://opensource.com/article/18/5/how-find-ip-address-linux)

      Once you have your IP address, you will able to access the function at `http://<IP_ADDRESS>:7071/api/text-to-timer`, where `<IP_ADDRESS>` will be your IP address, for example `http://192.168.1.10:7071/api/text-to-timer`.

      > 💁 Not that this uses port 7071, so after the IP address you will need to have `:7071`.

      > 💁 This will only work if your IoT device is on the same network as your computer.

1. Test endepunktet ved å åpne det med curl.

---

## 🚀 Utfordring

Det finnes mange måter å be om det samme på, for eksempel å stille inn en tidtaker. Tenk ut forskjellige måter å gjøre dette på, og bruk dem som eksempler i LUIS-appen din. Test dem for å se hvor godt modellen din håndterer ulike måter å be om en tidtaker på.

## Quiz etter forelesningen

[Quiz etter forelesningen](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/44)

## Repetisjon og selvstudium

* Les mer om LUIS og funksjonene det har på [Språkforståelse (LUIS) dokumentasjonssiden på Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/luis/?WT.mc_id=academic-17441-jabenn)
* Les mer om språkforståelse på [Wikipedia-siden om forståelse av naturlig språk](https://wikipedia.org/wiki/Natural-language_understanding)
* Les mer om HTTP-utløsere i [dokumentasjonen for HTTP-utløsere i Azure Functions på Microsoft Docs](https://docs.microsoft.com/azure/azure-functions/functions-bindings-http-webhook-trigger?WT.mc_id=academic-17441-jabenn&tabs=python)

## Oppgave

[Avbryt tidtakeren](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokumentet er oversatt ved hjelp av AI-oversettelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selv om vi streber etter nøyaktighet, vær oppmerksom på at automatiske oversettelser kan inneholde feil eller unøyaktigheter. Det opprinnelige dokumentet på originalspråket skal betraktes som den autoritative kilden. For kritisk informasjon anbefales profesjonell menneskelig oversettelse. Vi er ikke ansvarlige for eventuelle misforståelser eller feiltolkninger som oppstår ved bruk av denne oversettelsen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->