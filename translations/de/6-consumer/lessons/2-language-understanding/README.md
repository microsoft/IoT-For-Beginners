# Sprache verstehen

![Eine Sketchnote-Übersicht zu dieser Lektion](../../../../../translated_images/de/lesson-22.6148ea28500d9e00.webp)

> Sketchnote von [Nitya Narasimhan](https://github.com/nitya). Klicke auf das Bild, um eine größere Version zu sehen.

## Quiz vor der Lektion

[Quiz vor der Lektion](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/43)

## Einführung

In der letzten Lektion hast du Sprache in Text umgewandelt. Damit dein Code dies für einen intelligenten Timer nutzen kann, muss er verstehen, was gesagt wurde. Du könntest annehmen, dass der Benutzer eine festgelegte Formulierung sagt, etwa „Stelle einen Timer auf 3 Minuten“, und diesen Ausdruck analysieren, um die gewünschte Dauer zu ermitteln. Das wäre jedoch nicht besonders benutzerfreundlich. Wenn ein Benutzer „Stelle einen Timer für 3 Minuten“ sagen würde, würden du oder ich verstehen, was gemeint ist, dein Code jedoch nicht. Er würde eine festgelegte Formulierung erwarten.

Hier kommt das Sprachverständnis ins Spiel: KI-Modelle interpretieren Text und liefern die benötigten Details. So können sie beispielsweise sowohl „Stelle einen Timer auf 3 Minuten“ als auch „Stelle einen Timer für 3 Minuten“ verstehen und erkennen, dass ein Timer für 3 Minuten gestellt werden soll.

In dieser Lektion lernst du Sprachverständnismodelle kennen, erfährst, wie du sie erstellst und trainierst und wie du sie in deinem Code verwendest.

In dieser Lektion behandeln wir:

* [Sprachverständnis](#language-understanding)
* [Ein Sprachverständnismodell erstellen](#create-a-language-understanding-model)
* [Absichten und Entitäten](#intents-and-entities)
* [Das Sprachverständnismodell verwenden](#use-the-language-understanding-model)

## Sprachverständnis

Menschen verwenden Sprache seit Hunderttausenden von Jahren zur Kommunikation. Wir kommunizieren mit Wörtern, Lauten oder Handlungen und verstehen das Gesagte – sowohl die Bedeutung der Wörter, Laute oder Handlungen als auch ihren Kontext. Wir erkennen Aufrichtigkeit und Sarkasmus. Dadurch können dieselben Worte je nach Tonfall unterschiedliche Bedeutungen haben.

✅ Denke an einige Gespräche, die du in letzter Zeit geführt hast. Wie viel davon wäre für einen Computer schwer zu verstehen, weil ihm der Kontext fehlt?

Sprachverständnis, auch als natürlichsprachliches Verstehen bezeichnet, ist Teil eines Bereichs der künstlichen Intelligenz, der natürliche Sprachverarbeitung (oder NLP)genannt wird. Dabei geht es um Leseverständnis und darum, die Details von Wörtern oder Sätzen zu erfassen. Wenn du einen Sprachassistenten wie Alexa oder Siri verwendest, hast du bereits Sprachverständnisdienste genutzt. Diese KI-Dienste arbeiten im Hintergrund und wandeln „Alexa, spiele das neueste Album von Taylor Swift“ in meine Tochter um, die zu ihren Lieblingsliedern durchs Wohnzimmer tanzt.

> 💁 Trotz aller Fortschritte haben Computer noch einen weiten Weg vor sich, bis sie Texte wirklich verstehen. Wenn wir von Sprachverständnis bei Computern sprechen, meinen wir nichts, was der menschlichen Kommunikation auch nur annähernd gleichkommt. Gemeint ist vielmehr, dass einige Wörter verarbeitet und wichtige Details daraus extrahiert werden.

Als Menschen verstehen wir Sprache, ohne wirklich darüber nachzudenken. Wenn ich einen anderen Menschen bitten würde, „das neueste Album von Taylor Swift abzuspielen“, wüsste er instinktiv, was ich meine. Für einen Computer ist das schwieriger. Er müsste die aus Sprache in Text umgewandelten Wörter verarbeiten und die folgenden Informationen ermitteln:

* Musik soll abgespielt werden
* Die Musik stammt von der Künstlerin Taylor Swift
* Bei der gewünschten Musik handelt es sich um ein ganzes Album mit mehreren Titeln in der richtigen Reihenfolge
* Taylor Swift hat viele Alben. Sie müssen daher chronologisch sortiert werden, und gewünscht ist das zuletzt veröffentlichte Album

✅ Denke an einige andere Sätze, die du bei einer Bitte verwenden könntest, zum Beispiel beim Bestellen eines Kaffees oder wenn du ein Familienmitglied bittest, dir etwas zu reichen. Versuche, sie in die Informationen aufzuteilen, die ein Computer extrahieren müsste, um den Satz zu verstehen.

Sprachverständnismodelle sind KI-Modelle, die darauf trainiert werden, bestimmte Details aus Sprache zu extrahieren. Anschließend werden sie mithilfe von Transferlernen für bestimmte Aufgaben trainiert – genauso wie du ein Custom-Vision-Modell mit einer kleinen Anzahl von Bildern trainiert hast. Du kannst ein Modell nehmen und es dann mit dem Text trainieren, den es verstehen soll.

## Ein Sprachverständnismodell erstellen

![Das LUIS-Logo](../../../../../translated_images/de/luis-logo.5cb4f3e88c020ee6.webp)

Mit LUIS, einem Sprachverständnisdienst von Microsoft, der zu den Cognitive Services gehört, kannst du Sprachverständnismodelle erstellen.

### Aufgabe – eine Authoring-Ressource erstellen

Um LUIS zu verwenden, musst du eine Authoring-Ressource erstellen.

1. Verwende den folgenden Befehl, um eine Authoring-Ressource in deiner `smart-timer` Ressourcengruppe zu erstellen:

    ```python
    az cognitiveservices account create --name smart-timer-luis-authoring \
                                        --resource-group smart-timer \
                                        --kind LUIS.Authoring \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    Ersetze `<location>` durch den Standort, den du beim Erstellen der Ressourcengruppe verwendet hast.

    > ⚠️ LUIS isn't available in all regions, so if you get the following error:
    >
    > ```output
    > InvalidApiSetId: The account type 'LUIS.Authoring' is either invalid or unavailable in given region.
    > ```
    >
    > Wähle eine andere Region aus.

    This will create a free-tier LUIS authoring resource.

### Aufgabe – eine Sprachverständnis-App erstellen

1. Öffne das LUIS-Portal unter [luis.ai](https://luis.ai?WT.mc_id=academic-17441-jabenn) in deinem Browser und melde dich mit demselben Konto an, das du für Azure verwendet hast.

1. Folge den Anweisungen im Dialogfeld, um dein Azure-Abonnement auszuwählen. Wähle anschließend die `smart-timer-luis-authoring` Ressource aus, die du gerade erstellt hast.

1. Wähle in der Liste *Conversation apps* die Option **New app** aus, um eine neue Anwendung zu erstellen. Gib der neuen App den Namen `smart-timer`und lege *Culture* auf deine Sprache fest.

    > 💁 Es gibt ein Feld für eine Vorhersageressource. Du kannst eine zweite Ressource ausschließlich für Vorhersagen erstellen. Die kostenlose Authoring-Ressource ermöglicht jedoch 1.000 Vorhersagen pro Monat, was für die Entwicklung ausreichen sollte. Du kannst dieses Feld daher leer lassen.

1. Lies die Anleitung, die nach dem Erstellen der App angezeigt wird, um die Schritte zum Trainieren des Sprachverständnismodells kennenzulernen. Schließe die Anleitung, wenn du fertig bist.

## Absichten und Entitäten

Sprachverständnis basiert auf *Absichten* und *Entitäten*. Absichten beschreiben, worauf die Wörter abzielen, zum Beispiel Musik abspielen, einen Timer stellen oder Essen bestellen. Entitäten geben an, worauf sich die Absicht bezieht, etwa auf das Album, die Dauer des Timers oder die Art des Essens. Jeder Satz, den das Modell interpretiert, sollte mindestens eine Absicht und kann optional eine oder mehrere Entitäten enthalten.

Einige Beispiele:

| Satz                                            | Absicht           | Entitäten                                   |
| --------------------------------------------------- | ---------------- | ------------------------------------------ |
| „Spiele das neueste Album von Taylor Swift“             | *Musik abspielen*     | *das neueste Album von Taylor Swift*         |
| „Stelle einen Timer auf 3 Minuten“                              | *Timer stellen*    | *3 Minuten*                                |
| „Brich meinen Timer ab“                                   | *Timer abbrechen* | Keine                                       |
| „Bestelle 3 große Ananaspizzen und einen Caesar-Salat“ | *Essen bestellen*     | *3 große Ananaspizzen*, *Caesar-Salat* |

✅ Welche Absicht und welche Entitäten haben die Sätze, an die du vorhin gedacht hast?

Zum Trainieren von LUIS legst du zuerst die Entitäten fest. Das können eine feste Begriffsliste oder Begriffe sein, die aus dem Text gelernt werden. Du könntest beispielsweise eine feste Liste der auf deiner Speisekarte verfügbaren Gerichte mit Varianten (oder Synonymen) für jedes Wort angeben, etwa *Aubergine* und *Eierfrucht* als Varianten von *Aubergine*. LUIS bietet außerdem vordefinierte Entitäten, die verwendet werden können, etwa Zahlen und Ortsangaben.

Zum Stellen eines Timers könntest du eine Entität für die Zeit mithilfe der vordefinierten Zahlenentitäten und eine weitere für die Einheiten verwenden, etwa Minuten und Sekunden. Jede Einheit kann mehrere Varianten haben, um die Singular- und Pluralformen abzudecken – zum Beispiel Minute und Minuten.

Sobald die Entitäten festgelegt sind, erstellst du Absichten. Das Modell lernt sie anhand von Beispielsätzen, die du bereitstellst (den sogenannten Äußerungen). Für eine *Timer stellen* -Absicht könntest du zum Beispiel die folgenden Sätze angeben:

* `set a 1 second timer`
* `set a timer for 1 minute and 12 seconds`
* `set a timer for 3 minutes`
* `set a 9 minute 30 second timer`

Anschließend gibst du LUIS an, welche Teile dieser Sätze den Entitäten entsprechen:

![Der Satz „Stelle einen Timer auf 1 Minute und 12 Sekunden“ ist in Entitäten unterteilt](../../../../../translated_images/de/sentence-as-intent-entities.301401696f992259.webp)

Der Satz `set a timer for 1 minute and 12 seconds` hat die Absicht `set timer`. Außerdem enthält er 2 Entitäten mit jeweils 2 Werten:

|            | Zeit | Einheit   |
| ---------- | ---: | ------ |
| 1 Minute   | 1    | Minute |
| 12 Sekunden | 12   | Sekunde |

Um ein gutes Modell zu trainieren, brauchst du eine Vielzahl unterschiedlicher Beispielsätze, die die vielen Möglichkeiten abdecken, mit denen jemand dasselbe ausdrücken könnte.

> 💁 Wie bei jedem KI-Modell gilt: Je mehr und je genauere Daten du zum Trainieren verwendest, desto besser ist das Modell.

✅ Überlege dir verschiedene Möglichkeiten, wie du um dasselbe bitten könntest und erwarten würdest, dass ein Mensch dich versteht.

### Aufgabe – Entitäten zu den Sprachverständnismodellen hinzufügen

Für den Timer musst du 2 Entitäten hinzufügen – eine für die Zeiteinheit (Minuten oder Sekunden)und eine für die Anzahl der Minuten oder Sekunden.

Eine Anleitung zur Verwendung des LUIS-Portals findest du in der [Dokumentation „Quickstart: Build your app in LUIS portal“ auf Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/luis/luis-get-started-create-app?WT.mc_id=academic-17441-jabenn).

1. Wähle im LUIS-Portal die Registerkarte *Entities* aus und füge die vordefinierte Entität *number* hinzu, indem du die Schaltfläche **Add prebuilt entity** auswählst und anschließend *number* in der Liste auswählst.

1. Erstelle mithilfe der Schaltfläche **Create** eine neue Entität für die Zeiteinheit. Nenne die Entität `time unit` und lege den Typ *List*. Füge Werte für `minute` und `second` zur Liste *Normalized values* hinzu. Ergänze die Singular- und Pluralformen in der Liste *synonyms* Drücke nach dem Hinzufügen jedes Synonyms die Eingabetaste `return` , um es der Liste hinzuzufügen.

    | Normalisierter Wert | Synonyme        |
    | ---------------- | --------------- |
    | Minute           | Minute, Minuten |
    | Sekunde           | Sekunde, Sekunden |

### Aufgabe – Absichten zu den Sprachverständnismodellen hinzufügen

1. Wähle auf der Registerkarte *Intents* die Schaltfläche **Create** aus, um eine neue Absicht zu erstellen. Nenne diese Absicht `set timer`.

1. Gib unter „Beispiele“ verschiedene Möglichkeiten ein, einen Timer mit Minuten, Sekunden oder einer Kombination aus Minuten und Sekunden zu stellen. Beispiele könnten sein:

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

    Verwende eine Mischung aus ausgeschriebenen Zahlen und Ziffern, damit das Modell lernt, mit beiden Formen umzugehen.

1. Während du die Beispiele eingibst, beginnt LUIS, Entitäten zu erkennen, und unterstreicht und kennzeichnet alle gefundenen Entitäten.

    ![Die Beispiele mit den von LUIS unterstrichenen Zahlen und Zeiteinheiten](../../../../../translated_images/de/luis-intent-examples.25716580b2d2723c.webp)

### Aufgabe – das Modell trainieren und testen

1. Sobald die Entitäten und Absichten konfiguriert sind, kannst du das Modell mit der Schaltfläche **Train** im oberen Menü trainieren. Wähle diese Schaltfläche aus. Das Modell sollte in wenigen Sekunden trainiert sein. Während des Trainings ist die Schaltfläche ausgegraut und wird nach Abschluss wieder aktiviert.

1. Wähle im oberen Menü die Schaltfläche **Test** aus, um das Sprachverständnismodell zu testen. Gib einen Text ein, zum Beispiel `set a timer for 5 minutes and 4 seconds` und drücke die Eingabetaste. Der Satz wird in einem Feld unter dem Texteingabefeld angezeigt. Darunter findest du die *Absicht mit der höchsten Bewertung*, oder die Absicht, die mit der höchsten Wahrscheinlichkeit erkannt wurde. Das sollte `set timer`sein. Auf den Namen der Absicht folgt die Wahrscheinlichkeit, dass die erkannte Absicht zutrifft.

1. Wähle die Option **Inspect** aus, um eine Aufschlüsselung der Ergebnisse anzuzeigen. Du siehst die Absicht mit der höchsten Bewertung und ihrer prozentualen Wahrscheinlichkeit sowie Listen der erkannten Entitäten.

1. Schließe den Bereich *Test* nach dem Testen.

### Aufgabe – das Modell veröffentlichen

Um dieses Modell im Code zu verwenden, musst du es veröffentlichen. Beim Veröffentlichen über LUIS kannst du entweder eine Staging-Umgebung zum Testen oder eine Produktionsumgebung für eine vollständige Freigabe auswählen. Für diese Lektion reicht eine Staging-Umgebung aus.

1. Wähle im LUIS-Portal die Schaltfläche **Publish** im oberen Menü aus.

1. Vergewissere dich, dass *Staging slot* ausgewählt ist, und wähle dann **Done**. Du erhältst eine Benachrichtigung, wenn die App veröffentlicht wurde.

1. Du kannst dies mit curl testen. Zum Erstellen des curl-Befehls benötigst du drei Werte: den Endpunkt, die Anwendungs-ID (App ID) und einen API-Schlüssel. Du findest sie auf der Registerkarte **MANAGE** die du im oberen Menü auswählen kannst.

    1. Kopiere im Abschnitt *Settings* die App-ID.

    1. Wähle im Abschnitt *Azure Resources* die Option *Authoring Resource*, aus und kopiere den *Primary Key* und die *Endpoint URL*

1. Führe den folgenden curl-Befehl in der Eingabeaufforderung oder im Terminal aus:

    ```sh
    curl "<endpoint url>/luis/prediction/v3.0/apps/<app id>/slots/staging/predict" \
          --request GET \
          --get \
          --data "subscription-key=<primary key>" \
          --data "verbose=false" \
          --data "show-all-intents=true" \
          --data-urlencode "query=<sentence>"
    ```

    Ersetze `<endpoint url>` durch die Endpoint URL aus dem Abschnitt *Azure Resources* .

    Replace `<app id>` with the App ID from the *Settings* section.

    Replace `<primary key>` with the Primary Key from the *Azure Resources* section.

    Replace `<sentence>` with the sentence you want to test with.

1. Das Ergebnis dieses Aufrufs ist ein JSON-Dokument mit Details zur Abfrage, zur Top-Absicht und einer nach Typ aufgeschlüsselten Liste von Entitäten.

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

    Das obige JSON stammt aus einer Abfrage mit `set a timer for 45 minutes and 12 seconds`:

    * The `set timer` was the top intent with a probability of 97%.
    * Two *number* entities were detected, `45` and `12`.
    * Two *time-unit* entities were detected, `minute` and `second`.

## Verwenden Sie das Sprachverständnismodell

Nach der Veröffentlichung kann das LUIS-Modell aus Code aufgerufen werden. In früheren Lektionen haben Sie einen IoT Hub verwendet, um die Kommunikation mit Cloud-Diensten abzuwickeln, Telemetriedaten zu senden und auf Befehle zu warten. Das ist sehr asynchron – nachdem Telemetriedaten gesendet wurden, wartet Ihr Code nicht auf eine Antwort. Wenn der Cloud-Dienst nicht verfügbar ist, würden Sie es nicht bemerken.

Bei einem intelligenten Timer möchten wir sofort eine Antwort erhalten, damit wir dem Benutzer mitteilen können, dass ein Timer eingestellt wurde, oder ihn darauf hinweisen können, dass die Cloud-Dienste nicht verfügbar sind. Dazu ruft unser IoT-Gerät direkt einen Webendpunkt auf, anstatt sich auf einen IoT Hub zu verlassen.

Anstatt LUIS vom IoT-Gerät aus aufzurufen, können Sie serverlosen Code mit einem anderen Triggertyp verwenden – einem HTTP-Trigger. So kann Ihre Funktions-App auf REST-Anfragen warten und darauf antworten. Diese Funktion ist ein REST-Endpunkt, den Ihr Gerät aufrufen kann.

> 💁 Sie können LUIS zwar direkt von Ihrem IoT-Gerät aus aufrufen, aber es ist besser, etwas wie serverlosen Code zu verwenden. Wenn Sie die aufgerufene LUIS-App ändern möchten, zum Beispiel weil Sie ein besseres Modell oder ein Modell in einer anderen Sprache trainiert haben, müssen Sie auf diese Weise nur Ihren Cloud-Code aktualisieren und den Code nicht auf möglicherweise Tausenden oder Millionen von IoT-Geräten erneut bereitstellen.

### Aufgabe – Erstellen einer serverlosen Funktions-App

1. Erstellen Sie eine Azure Functions-App namens `smart-timer-trigger`, und öffnen Sie sie in VS Code

1. Fügen Sie dieser App einen HTTP-Trigger namens `speech-trigger` hinzu, indem Sie den folgenden Befehl im VS Code-Terminal ausführen:

    ```sh
    func new --name text-to-timer --template "HTTP trigger"
    ```

    Dadurch wird ein HTTP-Trigger namens `text-to-timer`.

1. erstellt. Testen Sie den HTTP-Trigger, indem Sie die Funktions-App ausführen. Wenn sie ausgeführt wird, sehen Sie den Endpunkt in der Ausgabe:

    ```output
    Functions:
    
            text-to-timer: [GET,POST] http://localhost:7071/api/text-to-timer
    ```

    Testen Sie dies, indem Sie die [http://localhost:7071/api/text-to-timer](http://localhost:7071/api/text-to-timer) URL in Ihrem Browser öffnen.

    ```output
    This HTTP triggered function executed successfully. Pass a name in the query string or in the request body for a personalized response.
    ```

### Aufgabe – Verwenden des Sprachverständnismodells

1. Das SDK für LUIS ist als Pip-Paket verfügbar. Fügen Sie die folgende Zeile zur `requirements.txt` Datei hinzu, um eine Abhängigkeit von diesem Paket hinzuzufügen:

    ```sh
    azure-cognitiveservices-language-luis
    ```

1. Vergewissern Sie sich, dass im VS Code-Terminal die virtuelle Umgebung aktiviert ist, und führen Sie den folgenden Befehl aus, um die Pip-Pakete zu installieren:

    ```sh
    pip install -r requirements.txt
    ```

    > 💁 Falls Fehler auftreten, müssen Sie möglicherweise pip mit folgendem Befehl aktualisieren:
    >
    > ```sh
    > pip install --upgrade pip
    > ```

1. Fügen Sie der `local.settings.json` Datei neue Einträge für Ihren LUIS-API-Schlüssel, die Endpunkt-URL und die App-ID aus der **VERWALTEN** Registerkarte des LUIS-Portals hinzu:

    ```JSON
    "LUIS_KEY": "<primary key>",
    "LUIS_ENDPOINT_URL": "<endpoint url>",
    "LUIS_APP_ID": "<app id>"
    ```

    Ersetzen Sie `<endpoint url>` durch die Endpunkt-URL aus dem Abschnitt *Azure-Ressourcen* auf der Registerkarte **VERWALTEN** . Dies ist dann `https://<location>.api.cognitive.microsoft.com/`.

    Replace `<app id>` with the App ID from the *Settings* section of the **MANAGE** tab.

    Replace `<primary key>` with the Primary Key from the *Azure Resources* section of the **MANAGE** tab.

1. Fügen Sie die folgenden Importanweisungen zur `__init__.py` Datei hinzu:

    ```python
    import json
    import os
    from azure.cognitiveservices.language.luis.runtime import LUISRuntimeClient
    from msrest.authentication import CognitiveServicesCredentials
    ```

    Damit werden einige Systembibliotheken sowie die Bibliotheken zum Interagieren mit LUIS importiert.

1. Löschen Sie den Inhalt der `main` Methode und fügen Sie den folgenden Code hinzu:

    ```python
    luis_key = os.environ['LUIS_KEY']
    endpoint_url = os.environ['LUIS_ENDPOINT_URL']
    app_id = os.environ['LUIS_APP_ID']
    
    credentials = CognitiveServicesCredentials(luis_key)
    client = LUISRuntimeClient(endpoint=endpoint_url, credentials=credentials)
    ```

    Dadurch werden die Werte geladen, die Sie zur `local.settings.json` Datei für Ihre LUIS-App hinzugefügt haben. Anschließend wird mit Ihrem API-Schlüssel ein Anmeldeinformationsobjekt und danach ein LUIS-Clientobjekt erstellt, mit dem Sie mit Ihrer LUIS-App interagieren können.

1. Dieser HTTP-Trigger wird aufgerufen und erhält den zu interpretierenden Text als JSON. Der Text befindet sich in einer Eigenschaft namens `text`. Der folgende Code extrahiert den Wert aus dem Textkörper der HTTP-Anforderung und protokolliert ihn in der Konsole. Fügen Sie diesen Code zur `main` Funktion hinzu:

    ```python
    req_body = req.get_json()
    text = req_body['text']
    logging.info(f'Request - {text}')
    ```

1. Vorhersagen werden bei LUIS angefordert, indem eine Vorhersageanforderung gesendet wird – ein JSON-Dokument mit dem vorherzusagenden Text. Erstellen Sie diese mit folgendem Code:

    ```python
    prediction_request = { 'query' : text }
    ```

1. Diese Anforderung kann dann mit dem Staging-Slot, in dem Ihre App veröffentlicht wurde, an LUIS gesendet werden:

    ```python
    prediction_response = client.prediction.get_slot_prediction(app_id, 'Staging', prediction_request)
    ```

1. Die Vorhersageantwort enthält die Top-Absicht – die Absicht mit dem höchsten Vorhersagewert – sowie die Entitäten. Wenn die Top-Absicht `set timer`ist, können die Entitäten ausgelesen werden, um die für den Timer benötigte Zeit zu ermitteln:

    ```python
    if prediction_response.prediction.top_intent == 'set timer':
        numbers = prediction_response.prediction.entities['number']
        time_units = prediction_response.prediction.entities['time unit']
        total_seconds = 0
    ```

    Die `number` Entitäten sind ein Array aus Zahlen. Wenn Sie beispielsweise sagen *"Stelle einen Timer auf vier Minuten und 17 Sekunden."*, dann enthält das `number` Array 2 Ganzzahlen – 4 und 17.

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

    Dieser Code definiert außerdem einen Zähler für die Gesamtdauer des Timers in Sekunden. Dieser wird mit den Werten aus den Entitäten befüllt.

1. Die Entitäten sind nicht miteinander verknüpft, aber wir können einige Annahmen über sie treffen. Sie stehen in der Reihenfolge, in der sie gesprochen wurden. Daher kann anhand der Position im Array bestimmt werden, welche Zahl welcher Zeiteinheit zugeordnet ist. Zum Beispiel:

    * *"Stelle einen Timer auf 30 Sekunden"* – dabei gibt es eine Zahl, `30`und eine Zeiteinheit, `second` sodass die einzelne Zahl der einzelnen Zeiteinheit zugeordnet wird.
    * *"Stelle einen Timer auf 2 Minuten und 30 Sekunden"* – dabei gibt es zwei Zahlen, `2` und `30`, sowie zwei Zeiteinheiten, `minute` und `second` sodass die erste Zahl der ersten Zeiteinheit zugeordnet wird (2 Minuten)und die zweite Zahl der zweiten Zeiteinheit (30 Sekunden).

    Der folgende Code ermittelt die Anzahl der Elemente in den Zahlenentitäten und verwendet diese, um das erste Element aus jedem Array auszulesen, dann das zweite und so weiter. Fügen Sie ihn in den `if` Block ein.

    ```python
    for i in range(0, len(numbers)):
        number = numbers[i]
        time_unit = time_units[i][0]
    ```

    Bei *"Stelle einen Timer auf vier Minuten und 17 Sekunden."*, wird die Schleife zweimal durchlaufen und liefert die folgenden Werte:

    | loop count | `number` | `time_unit` |
    | ---------: | -------: | ----------- |
    | 0          | 4        | minute      |
    | 1          | 17       | second      |

1. Verwenden Sie innerhalb dieser Schleife die Zahl und die Zeiteinheit, um die Gesamtdauer des Timers zu berechnen. Addieren Sie für jede Minute 60 Sekunden und für Sekunden jeweils die entsprechende Anzahl an Sekunden.

    ```python
    if time_unit == 'minute':
        total_seconds += number * 60
    else:
        total_seconds += number
    ```

1. Protokollieren Sie außerhalb dieser Schleife über die Entitäten die Gesamtdauer des Timers:

    ```python
    logging.info(f'Timer required for {total_seconds} seconds')
    ```

1. Die Anzahl der Sekunden muss von der Funktion als HTTP-Antwort zurückgegeben werden. Fügen Sie am Ende des `if` Blocks Folgendes hinzu:

    ```python
    payload = {
        'seconds': total_seconds
    }
    return func.HttpResponse(json.dumps(payload), status_code=200)
    ```

    Dieser Code erstellt eine Nutzlast mit der Gesamtanzahl der Sekunden für den Timer, wandelt sie in eine JSON-Zeichenfolge um und gibt sie als HTTP-Ergebnis mit dem Statuscode 200 zurück. Dieser bedeutet, dass der Aufruf erfolgreich war.

1. Schließlich behandeln Sie außerhalb des `if` Blocks den Fall, dass die Absicht nicht erkannt wurde, indem Sie einen Fehlercode zurückgeben:

    ```python
    return func.HttpResponse(status_code=404)
    ```

    404 ist der Statuscode für *nicht gefunden*.

1. Führen Sie die Funktions-App aus und testen Sie sie mit curl.

    ```sh
    curl --request POST 'http://localhost:7071/api/text-to-timer' \
         --header 'Content-Type: application/json' \
         --include \
         --data '{"text":"<text>"}'
    ```

    Ersetzen Sie `<text>` durch den Text Ihrer Anfrage, zum Beispiel `set a 2 minutes 27 second timer`.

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

    Der Aufruf von curl gibt Folgendes zurück:

    ```output
    HTTP/1.1 200 OK
    Date: Tue, 29 Jun 2021 01:14:11 GMT
    Content-Type: text/plain; charset=utf-8
    Server: Kestrel
    Transfer-Encoding: chunked
    
    {"seconds": 147}
    ```

    Die Anzahl der Sekunden für den Timer steht im Wert `"seconds"` .

> 💁 Diesen Code finden Sie im Ordner [code/functions](../../../../../6-consumer/lessons/2-language-understanding/code/functions) .

### Aufgabe – Ihre Funktion für Ihr IoT-Gerät verfügbar machen

1. Damit Ihr IoT-Gerät Ihren REST-Endpunkt aufrufen kann, muss es dessen URL kennen. Als Sie zuvor darauf zugegriffen haben, verwendeten Sie `localhost`, eine Abkürzung für den Zugriff auf REST-Endpunkte auf Ihrem lokalen Computer. Damit Ihr IoT-Gerät darauf zugreifen kann, müssen Sie entweder in der Cloud veröffentlichen oder Ihre IP-Adresse ermitteln, um lokal darauf zuzugreifen.

    > ⚠️ Wenn Sie ein Wio Terminal verwenden, ist es einfacher, die Funktions-App lokal auszuführen, da eine Abhängigkeit von Bibliotheken besteht, die verhindert, dass Sie die Funktions-App auf die gleiche Weise wie zuvor bereitstellen können. Führen Sie die Funktions-App lokal aus und greifen Sie über die IP-Adresse Ihres Computers darauf zu. Wenn Sie sie in der Cloud bereitstellen möchten, erfahren Sie in einer späteren Lektion, wie das geht.

    * Veröffentlichen Sie die Functions-App – folgen Sie den Anweisungen aus früheren Lektionen, um Ihre Funktions-App in der Cloud zu veröffentlichen. Nach der Veröffentlichung lautet die URL `https://<APP_NAME>.azurewebsites.net/api/text-to-timer`, wobei `<APP_NAME>` der Name Ihrer Funktions-App ist. Achten Sie darauf, auch Ihre lokalen Einstellungen zu veröffentlichen.

      HTTP-Trigger sind standardmäßig durch einen Schlüssel der Funktions-App gesichert. Rufen Sie den folgenden Befehl auf, um diesen Schlüssel abzurufen:

      ```sh
      az functionapp keys list --resource-group smart-timer \
                               --name <APP_NAME>                               
      ```

      Kopieren Sie den Wert des `default` Eintrags aus dem Abschnitt `functionKeys` .

      ```output
      {
        "functionKeys": {
          "default": "sQO1LQaeK9N1qYD6SXeb/TctCmwQEkToLJU6Dw8TthNeUH8VA45hlA=="
        },
        "masterKey": "RSKOAIlyvvQEQt9dfpabJT018scaLpQu9p1poHIMCxx5LYrIQZyQ/g==",
        "systemKeys": {}
      }
      ```

      Dieser Schlüssel muss als Abfrageparameter zur URL hinzugefügt werden. Die vollständige URL lautet dann `https://<APP_NAME>.azurewebsites.net/api/text-to-timer?code=<FUNCTION_KEY>`, wobei `<APP_NAME>` der Name Ihrer Funktions-App ist und  `<FUNCTION_KEY>` Ihr Standardschlüssel für die Funktion ist.

      > 💁 You can change the type of authorization of the HTTP trigger using `authlevel` setting in the `function.json` file. You can read more about this in the [configuration section of the Azure Functions HTTP trigger documentation on Microsoft docs](https://docs.microsoft.com/azure/azure-functions/functions-bindings-http-webhook-trigger?WT.mc_id=academic-17441-jabenn&tabs=python#configuration).

    * Run the functions app locally, and access using the IP address - you can get the IP address of your computer on your local network, and use that to build the URL.

      Find your IP address:

      * On Windows 10, follow the [find your IP address guide](https://support.microsoft.com/windows/find-your-ip-address-f21a9bbc-c582-55cd-35e0-73431160a1b9?WT.mc_id=academic-17441-jabenn)
      * On macOS, follow the [how to find you IP address on a Mac guide](https://www.hellotech.com/guide/for/how-to-find-ip-address-on-mac)
      * On linux, follow the section on finding your private IP address in the [how to find your IP address in Linux guide](https://opensource.com/article/18/5/how-find-ip-address-linux)

      Once you have your IP address, you will able to access the function at `http://<IP_ADDRESS>:7071/api/text-to-timer`, where `<IP_ADDRESS>` will be your IP address, for example `http://192.168.1.10:7071/api/text-to-timer`.

      > 💁 Not that this uses port 7071, so after the IP address you will need to have `:7071`.

      > 💁 This will only work if your IoT device is on the same network as your computer.

1. Testen Sie den Endpunkt, indem Sie mit curl darauf zugreifen.

---

## 🚀 Herausforderung

Es gibt viele Möglichkeiten, dasselbe anzufordern, zum Beispiel einen Timer zu stellen. Überlegen Sie sich verschiedene Möglichkeiten dafür und verwenden Sie sie als Beispiele in Ihrer LUIS-App. Testen Sie diese, um zu sehen, wie gut Ihr Modell mit verschiedenen Arten umgehen kann, einen Timer anzufordern.

## Quiz nach der Vorlesung

[Quiz nach der Vorlesung](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/44)

## Rückblick und Selbststudium

* Weitere Informationen zu LUIS und seinen Funktionen finden Sie auf der Seite [Sprachverständnis ((LUIS)) in der Microsoft-Dokumentation](https://docs.microsoft.com/azure/cognitive-services/luis/?WT.mc_id=academic-17441-jabenn)
* Weitere Informationen zum Sprachverständnis finden Sie auf der [Wikipedia-Seite zum Verständnis natürlicher Sprache](https://wikipedia.org/wiki/Natural-language_understanding)
* Weitere Informationen zu HTTP-Triggern finden Sie in der [Dokumentation zu HTTP-Triggern in Azure Functions auf Microsoft Docs](https://docs.microsoft.com/azure/azure-functions/functions-bindings-http-webhook-trigger?WT.mc_id=academic-17441-jabenn&tabs=python)

## Aufgabe

[Timer abbrechen](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Haftungsausschluss**:
Dieses Dokument wurde mit dem KI-Übersetzungsdienst [Co-op Translator](https://github.com/Azure/co-op-translator) übersetzt. Obwohl wir uns um Genauigkeit bemühen, beachten Sie bitte, dass automatisierte Übersetzungen Fehler oder Ungenauigkeiten enthalten können. Das Originaldokument in seiner Ursprungssprache gilt als maßgebliche Quelle. Bei kritischen Informationen wird eine professionelle menschliche Übersetzung empfohlen. Wir übernehmen keine Haftung für Missverständnisse oder Fehlinterpretationen, die aus der Verwendung dieser Übersetzung entstehen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->