# Förstå språk

![En sketchnoteöversikt av den här lektionen](../../../../../translated_images/sv/lesson-22.6148ea28500d9e00.webp)

> Sketchnote av [Nitya Narasimhan](https://github.com/nitya). Klicka på bilden för att se en större version.

## Kunskapstest före lektionen

[Kunskapstest före lektionen](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/43)

## Introduktion

I förra lektionen konverterade du tal till text. För att kunna använda detta för att programmera en smart timer behöver koden förstå vad som sades. Du skulle kunna anta att användaren säger en fast fras, till exempel ”Ställ in en timer på 3 minuter”, och tolka uttrycket för att ta reda på hur länge timern ska vara inställd. Men det är inte särskilt användarvänligt. Om en användare skulle säga ”Ställ in en timer på 3 minuter”, skulle du eller jag förstå vad de menar, men inte koden. Den skulle förvänta sig en fast fras.

Det är här språkförståelse kommer in. Med hjälp av AI-modeller tolkas text och de uppgifter som behövs returneras. Modellen kan till exempel förstå både ”Ställ in en timer på 3 minuter” och ”Ställ in en timer i 3 minuter” och dra slutsatsen att en timer ska ställas in på 3 minuter.

I den här lektionen får du lära dig om språkförståelsemodeller, hur du skapar och tränar dem och hur du använder dem i koden.

I den här lektionen går vi igenom:

* [Språkförståelse](#language-understanding)
* [Skapa en språkförståelsemodell](#create-a-language-understanding-model)
* [Avsikter och entiteter](#intents-and-entities)
* [Använda språkförståelsemodellen](#use-the-language-understanding-model)

## Språkförståelse

Människor har använt språk för att kommunicera i hundratusentals år. Vi kommunicerar med ord, ljud eller handlingar och förstår det som sägs – både betydelsen av orden, ljuden eller handlingarna och sammanhanget. Vi förstår uppriktighet och sarkasm, vilket gör att samma ord kan betyda olika saker beroende på tonfallet.

✅ Tänk på några av de samtal du nyligen har haft. Hur mycket av samtalet skulle vara svårt för en dator att förstå eftersom den behöver känna till sammanhanget?

Språkförståelse, även kallat naturlig språkförståelse, är en del av ett område inom artificiell intelligens som kallas naturlig språkbehandling (eller NLP), och handlar om läsförståelse och om att försöka förstå innebörden av ord och meningar. Om du använder en röstassistent som Alexa eller Siri har du använt tjänster för språkförståelse. Det är AI-tjänster som arbetar i bakgrunden och omvandlar ”Alexa, spela det senaste albumet av Taylor Swift” till att min dotter dansar runt i vardagsrummet till sina favoritlåtar.

> 💁 Trots alla sina framsteg har datorer fortfarande långt kvar innan de verkligen kan förstå text. När vi talar om språkförståelse i datorer menar vi inte något som ens är i närheten av så avancerad kommunikation som människors. Vi menar i stället att ta några ord och extrahera viktiga uppgifter.

Som människor förstår vi språk utan att egentligen tänka på det. Om jag bad en annan människa att ”spela det senaste albumet av Taylor Swift” skulle personen instinktivt förstå vad jag menade. För en dator är det svårare. Den måste ta orden, som har konverterats från tal till text, och ta reda på följande information:

* Musik ska spelas
* Musiken är av artisten Taylor Swift
* Det är ett helt album med flera låtar i ordningsföljd
* Taylor Swift har många album, så de måste sorteras kronologiskt och det senast utgivna albumet är det som efterfrågas

✅ Tänk på några andra meningar du har sagt när du har bett om något, till exempel när du beställt kaffe eller bett en familjemedlem att räcka dig något. Försök dela upp dem i den information som en dator måste extrahera för att förstå meningen.

Språkförståelsemodeller är AI-modeller som tränas för att extrahera viss information från språk och sedan tränas för specifika uppgifter med hjälp av transfer learning, på samma sätt som du tränade en Custom Vision-modell med en liten uppsättning bilder. Du kan ta en modell och träna den med den text du vill att den ska förstå.

## Skapa en språkförståelsemodell

![LUIS-logotypen](../../../../../translated_images/sv/luis-logo.5cb4f3e88c020ee6.webp)

Du kan skapa språkförståelsemodeller med LUIS, en språkförståelsetjänst från Microsoft som ingår i Cognitive Services.

### Uppgift – skapa en redigeringsresurs

För att använda LUIS måste du skapa en redigeringsresurs.

1. Använd följande kommando för att skapa en redigeringsresurs i din `smart-timer` resursgrupp:

    ```python
    az cognitiveservices account create --name smart-timer-luis-authoring \
                                        --resource-group smart-timer \
                                        --kind LUIS.Authoring \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    Ersätt `<location>` med den plats du använde när du skapade resursgruppen.

    > ⚠️ LUIS isn't available in all regions, so if you get the following error:
    >
    > ```output
    > InvalidApiSetId: The account type 'LUIS.Authoring' is either invalid or unavailable in given region.
    > ```
    >
    > välj en annan region.

    This will create a free-tier LUIS authoring resource.

### Uppgift – skapa en språkförståelseapp

1. Öppna LUIS-portalen på [luis.ai](https://luis.ai?WT.mc_id=academic-17441-jabenn) i webbläsaren och logga in med samma konto som du har använt för Azure.

1. Följ anvisningarna i dialogrutan för att välja din Azure-prenumeration och välj sedan den `smart-timer-luis-authoring` resurs som du just har skapat.

1. I listan *Konversationsappar* väljer du knappen **Ny app** för att skapa ett nytt program. Ge den nya appen namnet `smart-timer`och ställ in *Språkvariant* på ditt språk.

    > 💁 Det finns ett fält för en förutsägelseresurs. Du kan skapa en andra resurs enbart för förutsägelser, men den kostnadsfria redigeringsresursen tillåter 1 000 förutsägelser per månad, vilket bör räcka under utvecklingen. Du kan därför lämna det här fältet tomt.

1. Läs igenom guiden som visas när du har skapat appen för att förstå vilka steg du behöver ta för att träna språkförståelsemodellen. Stäng guiden när du är klar.

## Avsikter och entiteter

Språkförståelse bygger på *avsikter* och *entiteter*. Avsikter är vad orden syftar till, till exempel att spela musik, ställa in en timer eller beställa mat. Entiteter är det som avsikten handlar om, till exempel albumet, timerns längd eller typen av mat. Varje mening som modellen tolkar bör ha minst en avsikt och kan dessutom ha en eller flera entiteter.

Några exempel:

| Mening                                            | Avsikt           | Entiteter                                   |
| --------------------------------------------------- | ---------------- | ------------------------------------------ |
| ”Spela det senaste albumet av Taylor Swift”             | *spela musik*     | *det senaste albumet av Taylor Swift*         |
| ”Ställ in en timer på 3 minuter”                              | *ställa in en timer*    | *3 minuter*                                |
| ”Avbryt min timer”                                   | *avbryta en timer* | Inga                                       |
| ”Beställ 3 stora pizzor med ananas och en Caesarsallad” | *beställa mat*     | *3 stora pizzor med ananas*, *Caesarsallad* |

✅ Vilken skulle avsikten vara för meningarna du tänkte på tidigare, och vilka entiteter skulle finnas i meningarna?

För att träna LUIS anger du först entiteterna. De kan vara en fast lista med termer eller läras från texten. Du kan till exempel ange en fast lista med maträtter från menyn, med varianter (eller synonymer) för varje ord, till exempel *aubergine* och *äggplanta* som varianter av *aubergine*. LUIS har också fördefinierade entiteter som kan användas, till exempel tal och platser.

För att ställa in en timer kan du ha en entitet som använder de fördefinierade entiteterna för tal för tidsvärdet och en annan för enheterna, till exempel minuter och sekunder. Varje enhet kan ha flera varianter för att hantera singular- och pluralformer, till exempel minut och minuter.

När entiteterna har definierats skapar du avsikter. Modellen lär sig dessa utifrån exempelmeningar som du anger (som kallas yttranden). För en *ställa in timer* -avsikt kan du till exempel ange följande meningar:

* `set a 1 second timer`
* `set a timer for 1 minute and 12 seconds`
* `set a timer for 3 minutes`
* `set a 9 minute 30 second timer`

Sedan talar du om för LUIS vilka delar av meningarna som motsvarar entiteterna:

![Meningen ”ställ in en timer på 1 minut och 12 sekunder”, uppdelad i entiteter](../../../../../translated_images/sv/sentence-as-intent-entities.301401696f992259.webp)

Meningen `set a timer for 1 minute and 12 seconds` har avsikten `set timer`. Den har också två entiteter med två värden vardera:

|            | tid | enhet   |
| ---------- | ---: | ------ |
| 1 minut   | 1    | minut |
| 12 sekunder | 12   | sekund |

För att träna en bra modell behöver du en mängd olika exempelmeningar som täcker många olika sätt som någon kan använda för att be om samma sak.

> 💁 Precis som med alla AI-modeller gäller att ju mer data du använder för träningen, och ju mer korrekt den är, desto bättre blir modellen.

✅ Tänk på de olika sätt du skulle kunna be om samma sak och ändå förvänta dig att en människa förstår.

### Uppgift – lägga till entiteter i språkförståelsemodellerna

För timern behöver du lägga till två entiteter – en för tidsenheten (minuter eller sekunder)och en för antalet minuter eller sekunder.

Anvisningar för hur du använder LUIS-portalen finns i [Snabbstart: Skapa din app i dokumentationen för LUIS-portalen på Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/luis/luis-get-started-create-app?WT.mc_id=academic-17441-jabenn).

1. Välj fliken *Entiteter* i LUIS-portalen och lägg till den fördefinierade entiteten *tal* genom att välja knappen **Lägg till fördefinierad entitet** och sedan välja *tal* i listan.

1. Skapa en ny entitet för tidsenheten med knappen **Skapa** . Ge entiteten namnet `time unit` och ange typen *Lista*. Lägg till värden för `minute` och `second` i listan *Normaliserade värden* . Lägg till singular- och pluralformerna i listan *synonymer* . Tryck på `return` efter att du har lagt till varje synonym för att lägga till den i listan.

    | Normaliserat värde | Synonymer        |
    | ---------------- | --------------- |
    | minut           | minut, minuter |
    | sekund           | sekund, sekunder |

### Uppgift – lägga till avsikter i språkförståelsemodellerna

1. Välj fliken *Avsikter* och välj knappen **Skapa** för att skapa en ny avsikt. Namnge avsikten `set timer`.

1. Ange olika sätt att ställa in en timer i exemplen, med både minuter, sekunder och kombinationer av minuter och sekunder. Exempel kan vara:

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

    Variera mellan att skriva tal med bokstäver och siffror, så att modellen lär sig hantera båda.

1. När du anger varje exempel börjar LUIS identifiera entiteter och understryker och märker upp de entiteter som hittas.

    ![Exempelmeningarna med talen och tidsenheterna understrukna av LUIS](../../../../../translated_images/sv/luis-intent-examples.25716580b2d2723c.webp)

### Uppgift – träna och testa modellen

1. När entiteterna och avsikterna har konfigurerats kan du träna modellen med knappen **Träna** i den övre menyn. Välj knappen så tränas modellen på några sekunder. Knappen blir grå under träningen och aktiveras igen när den är klar.

1. Välj knappen **Testa** i den övre menyn för att testa språkförståelsemodellen. Ange text, till exempel `set a timer for 5 minutes and 4 seconds` och tryck på Retur. Meningen visas i en ruta under textrutan där du skrev den. Under den visas *den främsta avsikten*, eller den avsikt som identifierades med högst sannolikhet. Den bör vara `set timer`. Avsiktens namn följs av sannolikheten för att den identifierade avsikten är rätt.

1. Välj alternativet **Inspektera** för att se en uppdelning av resultaten. Du ser avsikten med högst poäng och dess sannolikhet i procent, tillsammans med listor över identifierade entiteter.

1. Stäng rutan *Testa* när du är klar med testningen.

### Uppgift – publicera modellen

För att använda den här modellen från kod måste du publicera den. När du publicerar från LUIS kan du publicera till antingen en mellanlagringsmiljö för testning eller en produktionsmiljö för en fullständig lansering. I den här lektionen räcker det med en mellanlagringsmiljö.

1. Välj knappen **Publicera** i den övre menyn i LUIS-portalen.

1. Kontrollera att *mellanlagringsplats* är vald och välj sedan **Klar**. Du får en avisering när appen har publicerats.

1. Du kan testa detta med curl. För att skapa curl-kommandot behöver du tre värden – slutpunkten, program-ID:t (App-ID) och en API-nyckel. Dessa finns på fliken **HANTERA** som du kan välja i den övre menyn.

    1. Kopiera App-ID:t från avsnittet *Inställningar* .

    1. Välj avsnittet *Azure-resurser* och välj *Redigeringsresurs*, . Kopiera *primärnyckeln* och *slutpunkts-URL:en*

1. Kör följande curl-kommando i kommandotolken eller terminalen:

    ```sh
    curl "<endpoint url>/luis/prediction/v3.0/apps/<app id>/slots/staging/predict" \
          --request GET \
          --get \
          --data "subscription-key=<primary key>" \
          --data "verbose=false" \
          --data "show-all-intents=true" \
          --data-urlencode "query=<sentence>"
    ```

    Ersätt `<endpoint url>` med slutpunkts-URL:en från avsnittet *Azure-resurser* .】【。

    Replace `<app id>` with the App ID from the *Settings* section.

    Replace `<primary key>` with the Primary Key from the *Azure Resources* section.

    Replace `<sentence>` with the sentence you want to test with.

1. Utdata från det här anropet blir ett JSON-dokument med information om frågan, den främsta avsikten och en lista över entiteter indelade efter typ.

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

    JSON-dokumentet ovan kommer från en fråga med `set a timer for 45 minutes and 12 seconds`:

    * The `set timer` was the top intent with a probability of 97%.
    * Two *number* entities were detected, `45` and `12`.
    * Two *time-unit* entities were detected, `minute` and `second`.

## Använd språkförståelsemodellen

När LUIS-modellen har publicerats kan den anropas från kod. I tidigare lektioner har du använt en IoT Hub för att hantera kommunikation med molntjänster, skicka telemetri och lyssna efter kommandon. Det här är mycket asynkront – när telemetri har skickats väntar koden inte på ett svar, och om molntjänsten ligger nere får du inte veta det.

För en smart timer vill vi få ett svar direkt, så att vi kan tala om för användaren att en timer har ställts in eller meddela att molntjänsterna inte är tillgängliga. För att göra detta anropar vår IoT-enhet en webbaserad slutpunkt direkt, i stället för att förlita sig på en IoT Hub.

I stället för att anropa LUIS från IoT-enheten kan du använda serverlös kod med en annan typ av utlösare – en HTTP-utlösare. Då kan funktionsappen lyssna efter REST-förfrågningar och svara på dem. Den här funktionen blir en REST-slutpunkt som enheten kan anropa.

> 💁 Även om du kan anropa LUIS direkt från IoT-enheten är det bättre att använda något i stil med serverlös kod. På så sätt behöver du bara uppdatera molnkoden när du vill ändra LUIS-appen som du anropar, till exempel när du tränar en bättre modell eller tränar en modell på ett annat språk. Du behöver inte distribuera om kod till potentiellt tusentals eller miljontals IoT-enheter.

### Uppgift – skapa en serverlös funktionsapp

1. Skapa en Azure Functions-app med namnet `smart-timer-trigger`och öppna den i VS Code

1. Lägg till en HTTP-utlösare i appen med namnet `speech-trigger` med följande kommando i VS Code-terminalen:

    ```sh
    func new --name text-to-timer --template "HTTP trigger"
    ```

    Det här skapar en HTTP-utlösare med namnet `text-to-timer`.

1. Testa HTTP-utlösaren genom att köra funktionsappen. När den körs visas slutpunkten i utdata:

    ```output
    Functions:
    
            text-to-timer: [GET,POST] http://localhost:7071/api/text-to-timer
    ```

    Testa detta genom att läsa in [http://localhost:7071/api/text-to-timer](http://localhost:7071/api/text-to-timer) URL:en i webbläsaren.

    ```output
    This HTTP triggered function executed successfully. Pass a name in the query string or in the request body for a personalized response.
    ```

### Uppgift – använd språkförståelsemodellen

1. SDK:t för LUIS finns som ett Pip-paket. Lägg till följande rad i `requirements.txt` filen för att lägga till beroendet till det här paketet:

    ```sh
    azure-cognitiveservices-language-luis
    ```

1. Kontrollera att den virtuella miljön är aktiverad i VS Code-terminalen och kör följande kommando för att installera Pip-paketen:

    ```sh
    pip install -r requirements.txt
    ```

    > 💁 Om du får fel kan du behöva uppgradera pip med följande kommando:
    >
    > ```sh
    > pip install --upgrade pip
    > ```

1. Lägg till nya poster i `local.settings.json` filen för din LUIS API-nyckel, slutpunkts-URL och app-ID från fliken **MANAGE** i LUIS-portalen:

    ```JSON
    "LUIS_KEY": "<primary key>",
    "LUIS_ENDPOINT_URL": "<endpoint url>",
    "LUIS_APP_ID": "<app id>"
    ```

    Ersätt `<endpoint url>` med slutpunkts-URL:en från avsnittet *Azure Resources* på fliken **MANAGE** Detta blir `https://<location>.api.cognitive.microsoft.com/`.

    Replace `<app id>` with the App ID from the *Settings* section of the **MANAGE** tab.

    Replace `<primary key>` with the Primary Key from the *Azure Resources* section of the **MANAGE** tab.

1. Lägg till följande importer i `__init__.py` filen:

    ```python
    import json
    import os
    from azure.cognitiveservices.language.luis.runtime import LUISRuntimeClient
    from msrest.authentication import CognitiveServicesCredentials
    ```

    Det här importerar några systembibliotek samt biblioteken för att interagera med LUIS.

1. Ta bort innehållet i metoden `main` och lägg till följande kod:

    ```python
    luis_key = os.environ['LUIS_KEY']
    endpoint_url = os.environ['LUIS_ENDPOINT_URL']
    app_id = os.environ['LUIS_APP_ID']
    
    credentials = CognitiveServicesCredentials(luis_key)
    client = LUISRuntimeClient(endpoint=endpoint_url, credentials=credentials)
    ```

    Det här läser in värdena som du lade till i `local.settings.json` filen för din LUIS-app, skapar ett autentiseringsobjekt med din API-nyckel och skapar sedan ett LUIS-klientobjekt för att interagera med din LUIS-app.

1. Den här HTTP-utlösaren anropas med texten som ska tolkas i JSON-format, där texten finns i en egenskap som heter `text`. Följande kod extraherar värdet från HTTP-förfrågans brödtext och loggar det i konsolen. Lägg till koden i `main` funktionen:

    ```python
    req_body = req.get_json()
    text = req_body['text']
    logging.info(f'Request - {text}')
    ```

1. Förutsägelser begärs från LUIS genom att en förutsägelseförfrågan skickas – ett JSON-dokument som innehåller texten som ska förutsägas. Skapa den med följande kod:

    ```python
    prediction_request = { 'query' : text }
    ```

1. Den här förfrågan kan sedan skickas till LUIS med hjälp av mellanlagringsplatsen som appen publicerades till:

    ```python
    prediction_response = client.prediction.get_slot_prediction(app_id, 'Staging', prediction_request)
    ```

1. Förutsägelsesvaret innehåller den främsta avsikten – avsikten med högst förutsägelsepoäng – tillsammans med entiteterna. Om den främsta avsikten är `set timer`, kan entiteterna läsas av för att få fram tiden som behövs för timern:

    ```python
    if prediction_response.prediction.top_intent == 'set timer':
        numbers = prediction_response.prediction.entities['number']
        time_units = prediction_response.prediction.entities['time unit']
        total_seconds = 0
    ```

    Entiteterna `number` kommer att vara en array med tal. Om du till exempel sa *"Ställ in en timer på fyra minuter och 17 sekunder."*, kommer `number` arrayen att innehålla två heltal – 4 och 17.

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

    Den här koden definierar också en variabel för timerns totala tid i sekunder. Den får sina värden från entiteterna.

1. Entiteterna är inte länkade, men vi kan göra några antaganden om dem. De kommer i den ordning de uttalas, så positionen i arrayen kan användas för att avgöra vilket tal som hör till vilken tidsenhet. Till exempel:

    * *"Ställ in en timer på 30 sekunder"* – det här ger ett tal, `30`och en tidsenhet, `second` så det enda talet motsvarar den enda tidsenheten.
    * *"Ställ in en timer på 2 minuter och 30 sekunder"* – det här ger två tal, `2` och `30`, och två tidsenheter, `minute` och `second` så det första talet gäller den första tidsenheten (2 minuter), och det andra talet gäller den andra tidsenheten (30 sekunder).

    Följande kod hämtar antalet objekt i talentiteterna och använder det för att extrahera det första objektet från varje array, sedan det andra och så vidare. Lägg till detta i `if` blocket.

    ```python
    for i in range(0, len(numbers)):
        number = numbers[i]
        time_unit = time_units[i][0]
    ```

    För *"Ställ in en timer på fyra minuter och 17 sekunder."*, kommer loopen att köras två gånger och ge följande värden:

    | loop count | `number` | `time_unit` |
    | ---------: | -------: | ----------- |
    | 0          | 4        | minute      |
    | 1          | 17       | second      |

1. Använd talet och tidsenheten i den här loopen för att beräkna timerns totala tid. Lägg till 60 sekunder för varje minut och antalet sekunder för eventuella sekunder.

    ```python
    if time_unit == 'minute':
        total_seconds += number * 60
    else:
        total_seconds += number
    ```

1. Logga timerns totala tid utanför den här loopen över entiteterna:

    ```python
    logging.info(f'Timer required for {total_seconds} seconds')
    ```

1. Antalet sekunder måste returneras från funktionen som ett HTTP-svar. Lägg till följande i slutet av `if` blocket:

    ```python
    payload = {
        'seconds': total_seconds
    }
    return func.HttpResponse(json.dumps(payload), status_code=200)
    ```

    Den här koden skapar en nyttolast som innehåller timerns totala antal sekunder, omvandlar den till en JSON-sträng och returnerar den som ett HTTP-resultat med statuskoden 200, vilket innebär att anropet lyckades.

1. Hantera slutligen, utanför `if` blocket, situationen då avsikten inte identifierades genom att returnera en felkod:

    ```python
    return func.HttpResponse(status_code=404)
    ```

    404 är statuskoden för *hittades inte*.

1. Kör funktionsappen och testa den med curl.

    ```sh
    curl --request POST 'http://localhost:7071/api/text-to-timer' \
         --header 'Content-Type: application/json' \
         --include \
         --data '{"text":"<text>"}'
    ```

    Ersätt `<text>` med texten i din förfrågan, till exempel `set a 2 minutes 27 second timer`.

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

    Anropet till curl returnerar följande:

    ```output
    HTTP/1.1 200 OK
    Date: Tue, 29 Jun 2021 01:14:11 GMT
    Content-Type: text/plain; charset=utf-8
    Server: Kestrel
    Transfer-Encoding: chunked
    
    {"seconds": 147}
    ```

    Timerns antal sekunder finns i värdet `"seconds"` .

> 💁 Du hittar den här koden i mappen [code/functions](../../../../../6-consumer/lessons/2-language-understanding/code/functions) .

### Uppgift – gör funktionen tillgänglig för din IoT-enhet

1. För att din IoT-enhet ska kunna anropa REST-slutpunkten måste den känna till URL:en. När du använde den tidigare använde du `localhost`, vilket är en genväg för att komma åt REST-slutpunkter på din lokala dator. För att IoT-enheten ska få åtkomst måste du antingen publicera funktionen i molnet eller ta reda på din IP-adress för att komma åt den lokalt.

    > ⚠️ Om du använder en Wio Terminal är det enklare att köra funktionsappen lokalt, eftersom det finns ett biblioteksberoende som innebär att du inte kan distribuera funktionsappen på samma sätt som tidigare. Kör funktionsappen lokalt och anslut till den via datorns IP-adress. Om du vill distribuera den till molnet kommer en senare lektion att innehålla information om hur du gör det.

    * Publicera Functions-appen – följ instruktionerna i tidigare lektioner för att publicera funktionsappen till molnet. När den har publicerats kommer URL:en att vara `https://<APP_NAME>.azurewebsites.net/api/text-to-timer`, där `<APP_NAME>` är namnet på din funktionsapp. Se också till att publicera dina lokala inställningar.

      HTTP-utlösare skyddas som standard med en funktionsappnyckel. Hämta nyckeln genom att köra följande kommando:

      ```sh
      az functionapp keys list --resource-group smart-timer \
                               --name <APP_NAME>                               
      ```

      Kopiera värdet för posten `default` från avsnittet `functionKeys` .

      ```output
      {
        "functionKeys": {
          "default": "sQO1LQaeK9N1qYD6SXeb/TctCmwQEkToLJU6Dw8TthNeUH8VA45hlA=="
        },
        "masterKey": "RSKOAIlyvvQEQt9dfpabJT018scaLpQu9p1poHIMCxx5LYrIQZyQ/g==",
        "systemKeys": {}
      }
      ```

      Den här nyckeln måste läggas till som en frågeparameter i URL:en, så den fullständiga URL:en blir `https://<APP_NAME>.azurewebsites.net/api/text-to-timer?code=<FUNCTION_KEY>`, där `<APP_NAME>` är namnet på din funktionsapp och  `<FUNCTION_KEY>` är din standardnyckel för funktionen.

      > 💁 You can change the type of authorization of the HTTP trigger using `authlevel` setting in the `function.json` file. You can read more about this in the [configuration section of the Azure Functions HTTP trigger documentation on Microsoft docs](https://docs.microsoft.com/azure/azure-functions/functions-bindings-http-webhook-trigger?WT.mc_id=academic-17441-jabenn&tabs=python#configuration).

    * Run the functions app locally, and access using the IP address - you can get the IP address of your computer on your local network, and use that to build the URL.

      Find your IP address:

      * On Windows 10, follow the [find your IP address guide](https://support.microsoft.com/windows/find-your-ip-address-f21a9bbc-c582-55cd-35e0-73431160a1b9?WT.mc_id=academic-17441-jabenn)
      * On macOS, follow the [how to find you IP address on a Mac guide](https://www.hellotech.com/guide/for/how-to-find-ip-address-on-mac)
      * On linux, follow the section on finding your private IP address in the [how to find your IP address in Linux guide](https://opensource.com/article/18/5/how-find-ip-address-linux)

      Once you have your IP address, you will able to access the function at `http://<IP_ADDRESS>:7071/api/text-to-timer`, where `<IP_ADDRESS>` will be your IP address, for example `http://192.168.1.10:7071/api/text-to-timer`.

      > 💁 Not that this uses port 7071, so after the IP address you will need to have `:7071`.

      > 💁 This will only work if your IoT device is on the same network as your computer.

1. Testa slutpunkten genom att komma åt den med curl.

---

## 🚀 Utmaning

Det finns många sätt att begära samma sak, till exempel att ställa in en timer. Fundera på olika sätt att göra detta och använd dem som exempel i din LUIS-app. Testa dem för att se hur väl din modell kan hantera olika sätt att begära en timer.

## Kunskapskontroll efter föreläsningen

[Kunskapskontroll efter föreläsningen](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/44)

## Repetition och självstudier

* Läs mer om LUIS och dess funktioner på [Språkförståelse (LUIS) dokumentationssidan på Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/luis/?WT.mc_id=academic-17441-jabenn)
* Läs mer om språkförståelse på [sidan om förståelse av naturligt språk på Wikipedia](https://wikipedia.org/wiki/Natural-language_understanding)
* Läs mer om HTTP-utlösare i [dokumentationen om HTTP-utlösare i Azure Functions på Microsoft Docs](https://docs.microsoft.com/azure/azure-functions/functions-bindings-http-webhook-trigger?WT.mc_id=academic-17441-jabenn&tabs=python)

## Uppgift

[Avbryt timern](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfriskrivning**:
Detta dokument har översatts med hjälp av AI-översättningstjänsten [Co-op Translator](https://github.com/Azure/co-op-translator). Även om vi strävar efter noggrannhet, var vänlig notera att automatiska översättningar kan innehålla fel eller brister. Det ursprungliga dokumentet på dess modersmål bör betraktas som den auktoritativa källan. För kritisk information rekommenderas professionell mänsklig översättning. Vi ansvarar inte för några missförstånd eller feltolkningar som uppstår till följd av användningen av denna översättning.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->