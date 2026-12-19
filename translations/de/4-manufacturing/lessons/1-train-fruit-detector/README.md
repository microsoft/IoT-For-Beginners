# Einen Detektor für die Fruchtqualität trainieren

![Eine Sketchnote-Übersicht zu dieser Lektion](../../../../../translated_images/de/lesson-15.843d21afdc6fb2bb.webp)

> Sketchnote von [Nitya Narasimhan](https://github.com/nitya). Klicken Sie auf das Bild, um eine größere Version anzuzeigen.

Dieses Video gibt einen Überblick über den Azure Custom Vision-Dienst, der in dieser Lektion behandelt wird.

[![Custom Vision – maschinelles Lernen leicht gemacht | The Xamarin Show](https://img.youtube.com/vi/TETcDLJlWR4/0.jpg)](https://www.youtube.com/watch?v=TETcDLJlWR4)

> 🎥 Klicken Sie auf das Bild oben, um das Video anzusehen

## Quiz vor der Lektion

[Quiz vor der Lektion](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/29)

## Einführung

Der jüngste Aufstieg der künstlichen Intelligenz (KI) und des maschinellen Lernens (ML) bietet heutigen Entwicklerinnen und Entwicklern eine Vielzahl von Möglichkeiten. ML-Modelle können darauf trainiert werden, verschiedene Dinge in Bildern zu erkennen, darunter unreifes Obst. Dies lässt sich in IoT-Geräten nutzen, um Erzeugnisse entweder während der Ernte oder bei der Verarbeitung in Fabriken oder Lagerhäusern zu sortieren.

In dieser Lektion lernen Sie die Bildklassifizierung kennen – dabei werden ML-Modelle verwendet, um Bilder verschiedener Dinge voneinander zu unterscheiden. Sie lernen, einen Bildklassifikator darauf zu trainieren, gutes von schlechtem Obst zu unterscheiden, etwa unreifes oder überreifes, angeschlagenes oder verdorbenes Obst.

In dieser Lektion behandeln wir:

* [Lebensmittel mithilfe von KI und ML sortieren](#using-ai-and-ml-to-sort-food)
* [Bildklassifizierung durch maschinelles Lernen](#image-classification-via-machine-learning)
* [Einen Bildklassifikator trainieren](#train-an-image-classifier)
* [Ihren Bildklassifikator testen](#test-your-image-classifier)
* [Ihren Bildklassifikator erneut trainieren](#retrain-your-image-classifier)

## Lebensmittel mithilfe von KI und ML sortieren

Die Weltbevölkerung zu ernähren ist schwierig, besonders zu einem Preis, der Lebensmittel für alle erschwinglich macht. Einer der größten Kostenfaktoren ist die Arbeit, daher setzen Landwirte zunehmend auf Automatisierung und Werkzeuge wie IoT, um ihre Arbeitskosten zu senken. Die Ernte von Hand ist arbeitsintensiv (und oft eine äußerst anstrengende Arbeit), die zunehmend durch Maschinen ersetzt wird, insbesondere in wohlhabenderen Ländern. Die Maschinen senken zwar die Kosten der Ernte, haben aber auch einen Nachteil: Lebensmittel lassen sich während der Ernte nicht so leicht sortieren.

Nicht alle Feldfrüchte reifen gleichmäßig. Bei Tomaten zum Beispiel können noch einige grüne Früchte am Strauch hängen, wenn die meisten erntereif sind. Es wäre zwar eine Verschwendung, diese frühzeitig zu ernten, aber für den Landwirt ist es günstiger und einfacher, alles mit Maschinen zu ernten und die unreifen Erzeugnisse anschließend auszusortieren.

✅ Sehen Sie sich verschiedene Früchte oder Gemüsesorten an, die in Ihrer Nähe auf Feldern oder in Ihrem Garten wachsen oder in Geschäften angeboten werden. Sind sie alle gleich reif oder sehen Sie Unterschiede?

Mit dem Aufkommen der automatisierten Ernte verlagerte sich die Sortierung der Erzeugnisse von der Ernte in die Fabrik. Die Lebensmittel wurden über lange Förderbänder transportiert, während Teams von Menschen die Erzeugnisse durchgingen und alles entfernten, was nicht dem geforderten Qualitätsstandard entsprach. Dank Maschinen war die Ernte zwar günstiger, doch das manuelle Sortieren der Lebensmittel verursachte weiterhin Kosten.

![Wird eine rote Tomate erkannt, setzt sie ihren Weg ungehindert fort. Wird eine grüne Tomate erkannt, schleudert ein Hebel sie in einen Abfallbehälter.](../../../../../translated_images/de/optical-tomato-sorting.61aa134bdda4e5b1.webp)

Die nächste Entwicklungsstufe bestand darin, Maschinen zum Sortieren einzusetzen, entweder direkt im Erntegerät oder in den Verarbeitungsanlagen. Die erste Generation dieser Maschinen nutzte optische Sensoren zur Farberkennung und steuerte Aktoren, die grüne Tomaten mithilfe von Hebeln oder Luftstößen in einen Abfallbehälter beförderten. Rote Tomaten konnten so auf einem Netz von Förderbändern weitertransportiert werden.

In diesem Video werden grüne Tomaten erkannt und mithilfe von Hebeln in einen Behälter geschleudert, während sie von einem Förderband auf ein anderes fallen.

✅ Welche Bedingungen müssten in einer Fabrik oder auf einem Feld herrschen, damit diese optischen Sensoren richtig funktionieren?

Die neuesten Entwicklungen bei diesen Sortiermaschinen nutzen KI und ML. Sie verwenden Modelle, die darauf trainiert wurden, gute von schlechten Erzeugnissen zu unterscheiden – nicht nur anhand offensichtlicher Farbunterschiede wie bei grünen und roten Tomaten, sondern auch anhand subtilerer äußerlicher Unterschiede, die auf Krankheiten oder Druckstellen hinweisen können.

## Bildklassifizierung durch maschinelles Lernen

Bei der traditionellen Programmierung werden Daten mithilfe eines Algorithmus verarbeitet, um eine Ausgabe zu erhalten. Im letzten Projekt haben Sie zum Beispiel GPS-Koordinaten und einen Geofence genommen, einen von Azure Maps bereitgestellten Algorithmus darauf angewendet und als Ergebnis erhalten, ob sich der Punkt innerhalb oder außerhalb des Geofence befand. Sie geben mehr Daten ein und erhalten mehr Ergebnisse.

![Bei der traditionellen Entwicklung werden Eingaben und ein Algorithmus verwendet, um eine Ausgabe zu erzeugen. Beim maschinellen Lernen dienen Eingabe- und Ausgabedaten dazu, ein Modell zu trainieren. Dieses Modell kann dann neue Eingabedaten nutzen, um neue Ausgaben zu erzeugen.](../../../../../translated_images/de/traditional-vs-ml.5c20c169621fa539.webp)

Beim maschinellen Lernen wird dieser Vorgang umgekehrt: Sie beginnen mit Daten und bekannten Ausgaben, und der Algorithmus für maschinelles Lernen lernt aus den Daten. Anschließend können Sie diesen trainierten Algorithmus, der als *Modell für maschinelles Lernen* oder *Modell*, bezeichnet wird, mit neuen Daten versorgen und neue Ergebnisse erhalten.

> 🎓 Der Vorgang, bei dem ein Algorithmus für maschinelles Lernen aus den Daten lernt, wird als *Training*. bezeichnet. Die Eingaben und bekannten Ausgaben heißen *Trainingsdaten*.

Zum Beispiel könnten Sie einem Modell Millionen Bilder unreifer Bananen als Trainingsdaten für die Eingabe geben und als Trainingsausgabe `unripe`festlegen. Außerdem könnten Sie ihm Millionen Bilder reifer Bananen als Trainingsdaten geben und als Ausgabe `ripe`festlegen. Der ML-Algorithmus erstellt dann auf Grundlage dieser Daten ein Modell. Anschließend geben Sie dem Modell ein neues Bild einer Banane, und es sagt voraus, ob die Banane auf dem neuen Bild reif oder unreif ist.

> 🎓 Die Ergebnisse von ML-Modellen werden als *Vorhersagen*

![Zwei Bananen: eine reife mit einer Vorhersage von 99,7 % reif und 0,3 % unreif, und eine unreife mit einer Vorhersage von 1,4 % reif und 98,6 % unreif](../../../../../translated_images/de/bananas-ripe-vs-unripe-predictions.8d0e2034014aa50e.webp)

ML-Modelle geben keine binäre Antwort, sondern Wahrscheinlichkeiten aus. Ein Modell könnte zum Beispiel ein Bild einer Banane erhalten und vorhersagen, dass sie `ripe` zu 99,7 % reif und `unripe` zu 0,3 % unreif ist. Ihr Code würde dann die wahrscheinlichste Vorhersage auswählen und entscheiden, dass die Banane reif ist.

Das ML-Modell, mit dem Bilder wie dieses erkannt werden, wird als *Bildklassifikator* bezeichnet. Es erhält beschriftete Bilder und klassifiziert anschließend neue Bilder anhand dieser Beschriftungen.

> 💁 Dies ist eine starke Vereinfachung. Es gibt viele weitere Methoden zum Trainieren von Modellen, für die nicht immer beschriftete Ausgaben benötigt werden, zum Beispiel unüberwachtes Lernen. Wenn Sie mehr über ML erfahren möchten, sehen Sie sich [ML für Anfänger an, einen Lehrplan zum maschinellen Lernen mit 24 Lektionen](https://aka.ms/ML-beginners).

## Einen Bildklassifikator trainieren

Um einen Bildklassifikator erfolgreich zu trainieren, benötigen Sie Millionen von Bildern. Wie sich herausstellt, können Sie einen Bildklassifikator, der mit Millionen oder Milliarden unterschiedlicher Bilder trainiert wurde, wiederverwenden und mit einer kleinen Anzahl von Bildern erneut trainieren, um gute Ergebnisse zu erzielen. Dieses Verfahren heißt *Transferlernen*.

> 🎓 Beim Transferlernen wird das Wissen aus einem vorhandenen ML-Modell auf ein neues Modell übertragen, das auf neuen Daten basiert.

Nachdem ein Bildklassifikator für eine Vielzahl von Bildern trainiert wurde, kann er Formen, Farben und Muster hervorragend erkennen. Beim Transferlernen kann das Modell das bereits Gelernte über die Erkennung von Bildbestandteilen nutzen, um neue Bilder zu erkennen.

![Sobald Formen erkannt werden, lassen sie sich in verschiedenen Anordnungen zu einem Boot oder einer Katze zusammensetzen.](../../../../../translated_images/de/shapes-to-images.1a309f0ea88dd66f.webp)

Sie können sich das ähnlich wie Formenbücher für Kinder vorstellen: Sobald Sie einen Halbkreis, ein Rechteck und ein Dreieck erkennen, können Sie je nach Anordnung dieser Formen ein Segelboot oder eine Katze erkennen. Der Bildklassifikator erkennt die Formen, und durch Transferlernen wird ihm beigebracht, welche Kombination ein Boot oder eine Katze – oder eine reife Banane – ergibt.

Es gibt eine Vielzahl von Werkzeugen, mit denen Sie dies umsetzen können, darunter cloudbasierte Dienste, die Sie beim Trainieren Ihres Modells unterstützen und Ihnen anschließend ermöglichen, es über Web-APIs zu verwenden.

> 💁 Das Training dieser Modelle erfordert viel Rechenleistung, meist mithilfe von Grafikprozessoren (GPUs). Dieselbe spezialisierte Hardware, mit der Spiele auf Ihrer Xbox beeindruckend aussehen, kann auch zum Trainieren von Modellen für maschinelles Lernen verwendet werden. Über die Cloud können Sie leistungsstarke Computer mit GPUs für die Dauer mieten, die Sie zum Trainieren dieser Modelle benötigen. So erhalten Sie genau dann Zugriff auf die benötigte Rechenleistung, wenn Sie sie brauchen.

## Custom Vision

Custom Vision ist ein cloudbasiertes Werkzeug zum Trainieren von Bildklassifikatoren. Sie können damit einen Klassifikator anhand von nur wenigen Bildern trainieren. Bilder lassen sich über ein Webportal, eine Web-API oder ein SDK hochladen. Jedem Bild weisen Sie ein *Tag* zu, das die Klassifizierung des Bildes angibt. Anschließend trainieren Sie das Modell und testen seine Leistungsfähigkeit. Wenn Sie mit dem Modell zufrieden sind, können Sie Versionen davon veröffentlichen, auf die über eine Web-API oder ein SDK zugegriffen werden kann.

![Das Azure Custom Vision-Logo](../../../../../translated_images/de/custom-vision-logo.d3d4e7c8a87ec9da.webp)

> 💁 Sie können ein Custom Vision-Modell mit nur fünf Bildern pro Klassifizierung trainieren, aber mehr Bilder sind besser. Mit mindestens 30 Bildern erzielen Sie bessere Ergebnisse.

Custom Vision gehört zu einer Reihe von KI-Werkzeugen von Microsoft namens Cognitive Services. Diese KI-Werkzeuge lassen sich ohne oder mit nur wenigen Trainingsdaten nutzen. Dazu gehören Spracherkennung und -übersetzung, Sprachverständnis und Bildanalyse. Sie sind als Dienste in Azure in einer kostenlosen Stufe verfügbar.

> 💁 Die kostenlose Stufe reicht mehr als aus, um ein Modell zu erstellen, es zu trainieren und anschließend für Entwicklungsarbeiten zu verwenden. Informationen zu den Beschränkungen der kostenlosen Stufe finden Sie auf der Seite [„Custom Vision Limits and quotas“ in der Microsoft-Dokumentation](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/limits-and-quotas?WT.mc_id=academic-17441-jabenn).

### Aufgabe – eine Ressource für Cognitive Services erstellen

Um Custom Vision zu verwenden, müssen Sie zunächst mithilfe der Azure CLI zwei Ressourcen für Cognitive Services in Azure erstellen: eine für das Training mit Custom Vision und eine für Vorhersagen mit Custom Vision.

1. Erstellen Sie für dieses Projekt eine Ressourcengruppe mit dem Namen `fruit-quality-detector`

1. Erstellen Sie mit dem folgenden Befehl eine kostenlose Custom Vision-Trainingsressource:

    ```sh
    az cognitiveservices account create --name fruit-quality-detector-training \
                                        --resource-group fruit-quality-detector \
                                        --kind CustomVision.Training \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    Ersetzen Sie `<location>` durch den Standort, den Sie beim Erstellen der Ressourcengruppe verwendet haben.

    This will create a Custom Vision training resource in your Resource Group. It will be called `fruit-quality-detector-training` and use the `F0` sku, which is the free tier. The `--yes` option means you agree to the terms and conditions of the cognitive services.

> 💁 Verwenden Sie `S0` als SKU, wenn Sie bereits ein kostenloses Konto für einen der Cognitive Services-Dienste haben.

1. Erstellen Sie mit dem folgenden Befehl eine kostenlose Custom Vision-Vorhersageressource:

    ```sh
    az cognitiveservices account create --name fruit-quality-detector-prediction \
                                        --resource-group fruit-quality-detector \
                                        --kind CustomVision.Prediction \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    Ersetzen Sie `<location>` durch den Standort, den Sie beim Erstellen der Ressourcengruppe verwendet haben.

    This will create a Custom Vision prediction resource in your Resource Group. It will be called `fruit-quality-detector-prediction` and use the `F0` sku, which is the free tier. The `--yes` option means you agree to the terms and conditions of the cognitive services.

### Aufgabe – ein Bildklassifizierungsprojekt erstellen

1. Öffnen Sie das Custom Vision-Portal unter [CustomVision.ai](https://customvision.ai)und melden Sie sich mit dem Microsoft-Konto an, das Sie für Ihr Azure-Konto verwendet haben.

1. Folgen Sie dem Abschnitt [„Create a new Project“ in der Schnellstartanleitung „Build a classifier“ in der Microsoft-Dokumentation](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-build-a-classifier?WT.mc_id=academic-17441-jabenn#create-a-new-project) und erstellen Sie ein neues Custom Vision-Projekt. Die Benutzeroberfläche kann sich ändern; diese Dokumentation ist stets die aktuellste Referenz.

    Nennen Sie Ihr Projekt `fruit-quality-detector`.

    Achten Sie beim Erstellen des Projekts darauf, die zuvor erstellte `fruit-quality-detector-training` Ressource zu verwenden. Wählen Sie als *Klassifizierung* Projekttyp, als *Mehrklassenklassifizierung* Klassifizierungstyp und als *Lebensmittel* Domäne.

    ![Die Einstellungen für das Custom Vision-Projekt: Der Name lautet fruit-quality-detector, es gibt keine Beschreibung, als Ressource ist fruit-quality-detector-training festgelegt, als Projekttyp „Klassifizierung“, als Klassifizierungstyp „Mehrklassenklassifizierung“ und als Domäne „Lebensmittel“.](../../../../../translated_images/de/custom-vision-create-project.cf46325b92d8b131.webp)

✅ Nehmen Sie sich etwas Zeit, um die Custom Vision-Benutzeroberfläche für Ihren Bildklassifikator zu erkunden.

### Aufgabe – Ihr Bildklassifizierungsprojekt trainieren

Zum Trainieren eines Bildklassifikators benötigen Sie mehrere Bilder von Obst unterschiedlicher Qualität, die Sie als gut oder schlecht kennzeichnen können, zum Beispiel von einer reifen und einer überreifen Banane.

> 💁 Diese Klassifikatoren können Bilder von allem klassifizieren. Wenn Sie also kein Obst unterschiedlicher Qualität zur Hand haben, können Sie zwei verschiedene Obstsorten oder Katzen und Hunde verwenden.!

Am besten zeigt jedes Bild nur das Obst, entweder vor einem gleichbleibenden Hintergrund oder vor einer Vielzahl von Hintergründen. Achten Sie darauf, dass der Hintergrund nichts enthält, was speziell mit reifem oder unreifem Obst zusammenhängt.

> 💁 Es ist wichtig, keine bestimmten Hintergründe oder Gegenstände zu verwenden, die nichts mit dem jeweils zu klassifizierenden Objekt zu tun haben. Andernfalls klassifiziert der Bildklassifikator möglicherweise nur anhand des Hintergrunds. Ein Klassifikator zur Erkennung von Hautkrebs wurde mit Muttermalen trainiert, sowohl normalen als auch krebsartigen. Neben allen krebsartigen Muttermalen befanden sich Lineale, um ihre Größe zu messen. Es stellte sich heraus, dass der Klassifikator mit fast 100-prozentiger Genauigkeit Lineale auf Bildern erkannte, nicht aber krebsartige Muttermale.

Bildklassifikatoren arbeiten mit sehr niedriger Auflösung. Custom Vision kann beispielsweise Trainings- und Vorhersagebilder mit einer Größe von bis zu 10240x10240 verarbeiten, trainiert das Modell jedoch mit Bildern im Format 227x227 und führt es damit aus. Größere Bilder werden auf diese Größe verkleinert. Achte daher darauf, dass das zu klassifizierende Objekt einen großen Teil des Bildes einnimmt, andernfalls könnte es im kleineren Bild, das der Klassifikator verwendet, zu klein sein.

1. Sammle Bilder für deinen Klassifikator. Zum Trainieren des Klassifikators benötigst du mindestens 5 Bilder pro Bezeichnung, aber je mehr, desto besser. Außerdem brauchst du einige zusätzliche Bilder, um den Klassifikator zu testen. Alle Bilder sollten unterschiedliche Aufnahmen desselben Objekts sein. Zum Beispiel:

    * Mache mit 2 reifen Bananen aus einigen verschiedenen Blickwinkeln jeweils mehrere Fotos, mindestens 7 Fotos (5 zum Trainieren, 2 zum Testen), aber idealerweise mehr.

        ![Fotos von 2 verschiedenen Bananen](../../../../../translated_images/de/banana-training-images.530eb203346d73bc.webp)

    * Wiederhole denselben Vorgang mit 2 unreifen Bananen

    Du solltest mindestens 10 Trainingsbilder haben, davon mindestens 5 reife und 5 unreife, sowie 4 Testbilder, 2 reife und 2 unreife. Deine Bilder sollten PNG- oder JPEG-Dateien sein und kleiner als 6 MB sein. Wenn du sie beispielsweise mit einem iPhone aufnimmst, handelt es sich möglicherweise um hochauflösende HEIC-Bilder. Diese müssen dann konvertiert und eventuell verkleinert werden. Je mehr Bilder, desto besser. Außerdem solltest du eine ähnliche Anzahl reifer und unreifer Früchte haben.

    Wenn du nicht sowohl reife als auch unreife Früchte hast, kannst du verschiedene Früchte oder beliebige zwei Objekte verwenden, die dir zur Verfügung stehen. Einige Beispielbilder findest du auch im [Bilder](../../../../../4-manufacturing/lessons/1-train-fruit-detector/images) Ordner mit reifen und unreifen Bananen, die du verwenden kannst.

1. Folge dem Abschnitt [Bilder hochladen und kennzeichnen in der Schnellstartanleitung zum Erstellen eines Klassifikators in der Microsoft-Dokumentation](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-build-a-classifier?WT.mc_id=academic-17441-jabenn#upload-and-tag-images) um deine Trainingsbilder hochzuladen. Kennzeichne die reifen Früchte als `ripe`, und die unreifen Früchte als `unripe`.

    ![Dialogfelder zum Hochladen, in denen das Hochladen von Bildern reifer und unreifer Bananen zu sehen ist](../../../../../translated_images/de/image-upload-bananas.0751639f3815e0ec.webp)

1. Folge dem Abschnitt [Klassifikator trainieren in der Schnellstartanleitung zum Erstellen eines Klassifikators in der Microsoft-Dokumentation](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-build-a-classifier?WT.mc_id=academic-17441-jabenn#train-the-classifier) um den Bildklassifikator mit den hochgeladenen Bildern zu trainieren.

    Du kannst eine Trainingsart auswählen. Wähle **Schnelles Training**.

Anschließend wird der Klassifikator trainiert. Das Training dauert einige Minuten.

> 🍌 Wenn du deine Früchte essen möchtest, während der Klassifikator trainiert wird, stelle vorher sicher, dass du genügend Bilder zum Testen hast!

## Bildklassifikator testen

Sobald dein Klassifikator trainiert ist, kannst du ihn testen, indem du ihm ein neues Bild zur Klassifizierung gibst.

### Aufgabe – Bildklassifikator testen

1. Folge der Dokumentation [Modell testen in der Microsoft-Dokumentation](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/test-your-model?WT.mc_id=academic-17441-jabenn#test-your-model) um deinen Bildklassifikator zu testen. Verwende dazu die zuvor erstellten Testbilder und keine der Bilder, die du zum Trainieren verwendet hast.

    ![Eine unreife Banane wird mit einer Wahrscheinlichkeit von 98,9 % als unreif und mit einer Wahrscheinlichkeit von 1,1 % als reif vorhergesagt](../../../../../translated_images/de/banana-unripe-quick-test-prediction.dae9b5e1c4ef7c64.webp)

1. Probiere alle verfügbaren Testbilder aus und beobachte die Wahrscheinlichkeiten.

## Bildklassifikator erneut trainieren

Beim Testen deines Klassifikators erhältst du möglicherweise nicht die erwarteten Ergebnisse. Bildklassifikatoren verwenden maschinelles Lernen, um anhand von Wahrscheinlichkeiten vorherzusagen, was auf einem Bild zu sehen ist. Dabei wird eingeschätzt, ob bestimmte Merkmale eines Bildes zu einer bestimmten Bezeichnung passen. Der Klassifikator versteht nicht, was auf dem Bild zu sehen ist – er weiß nicht, was eine Banane ist, und versteht auch nicht, wodurch sich eine Banane von einem Boot unterscheidet. Du kannst deinen Klassifikator verbessern, indem du ihn mit Bildern, bei denen er falsch liegt, erneut trainierst.

Jedes Mal, wenn du mit der Schnelltestoption eine Vorhersage erstellst, werden das Bild und die Ergebnisse gespeichert. Du kannst diese Bilder verwenden, um dein Modell erneut zu trainieren.

### Aufgabe – Bildklassifikator erneut trainieren

1. Folge der Dokumentation [vorhergesagtes Bild zum Trainieren verwenden in der Microsoft-Dokumentation](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/test-your-model?WT.mc_id=academic-17441-jabenn#use-the-predicted-image-for-training) um dein Modell mit der korrekten Bezeichnung für jedes Bild erneut zu trainieren.

1. Sobald dein Modell erneut trainiert wurde, teste es mit neuen Bildern.

---

## 🚀 Herausforderung

Was glaubst du, würde passieren, wenn du ein Bild einer Erdbeere mit einem Modell verwendest, das mit Bananen trainiert wurde, oder ein Bild einer aufblasbaren Banane, einer Person im Bananenkostüm oder sogar einer gelben Zeichentrickfigur wie einer Figur aus den Simpsons?

Probiere es aus und sieh dir die Vorhersagen an. Bilder zum Ausprobieren findest du mit der [Bing-Bildersuche](https://www.bing.com/images/trending).

## Quiz nach der Vorlesung

[Quiz nach der Vorlesung](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/30)

## Rückblick und Selbststudium

* Beim Trainieren deines Klassifikators hast du vermutlich Werte für *Präzision*, *Trefferquote*, und *AP* gesehen, die das erstellte Modell bewerten. Informiere dich anhand des Abschnitts [Klassifikator bewerten in der Schnellstartanleitung zum Erstellen eines Klassifikators in der Microsoft-Dokumentation](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-build-a-classifier?WT.mc_id=academic-17441-jabenn#evaluate-the-classifier)
* über Möglichkeiten, deinen Klassifikator zu verbessern. Lies dazu den Abschnitt [Custom Vision-Modell in der Microsoft-Dokumentation verbessern](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-improving-your-classifier?WT.mc_id=academic-17441-jabenn)

## Aufgabe

[Trainiere deinen Klassifikator mit mehreren Obst- und Gemüsesorten](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Haftungsausschluss**:
Dieses Dokument wurde mit dem KI-Übersetzungsdienst [Co-op Translator](https://github.com/Azure/co-op-translator) übersetzt. Obwohl wir uns um Genauigkeit bemühen, beachten Sie bitte, dass automatisierte Übersetzungen Fehler oder Ungenauigkeiten enthalten können. Das Originaldokument in seiner Ursprungssprache gilt als maßgebliche Quelle. Bei kritischen Informationen wird eine professionelle menschliche Übersetzung empfohlen. Wir übernehmen keine Haftung für Missverständnisse oder Fehlinterpretationen, die aus der Verwendung dieser Übersetzung entstehen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->