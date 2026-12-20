# Einen Bestandsdetektor trainieren

![Eine Sketchnote-Übersicht zu dieser Lektion](../../../../../translated_images/de/lesson-19.cf6973cecadf080c.webp)

> Sketchnote von [Nitya Narasimhan](https://github.com/nitya). Klicke auf das Bild, um eine größere Version anzuzeigen.

Dieses Video gibt einen Überblick über die Objekterkennung mit dem Azure Custom Vision-Dienst, der in dieser Lektion behandelt wird.

[![Custom Vision 2 – Objekterkennung leicht gemacht | The Xamarin Show](https://img.youtube.com/vi/wtTYSyBUpFc/0.jpg)](https://www.youtube.com/watch?v=wtTYSyBUpFc)

> 🎥 Klicke auf das Bild oben, um das Video anzusehen

## Quiz vor der Lektion

[Quiz vor der Lektion](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/37)

## Einführung

Im vorherigen Projekt hast du KI verwendet, um einen Bildklassifikator zu trainieren – ein Modell, das erkennen kann, ob ein Bild etwas wie reifes oder unreifes Obst enthält. Eine weitere Art von KI-Modell, das mit Bildern verwendet werden kann, ist die Objekterkennung. Diese Modelle klassifizieren ein Bild nicht anhand von Tags, sondern werden darauf trainiert, Objekte zu erkennen und sie in Bildern zu finden. Sie erkennen also nicht nur, dass das Objekt im Bild vorhanden ist, sondern auch, wo es sich im Bild befindet. Dadurch kannst du Objekte in Bildern zählen.

In dieser Lektion lernst du die Objekterkennung kennen und erfährst, wie sie im Einzelhandel eingesetzt werden kann. Außerdem lernst du, wie du einen Objektdetektor in der Cloud trainierst.

In dieser Lektion behandeln wir:

* [Objekterkennung](#object-detection)
* [Objekterkennung im Einzelhandel einsetzen](#use-object-detection-in-retail)
* [Einen Objektdetektor trainieren](#train-an-object-detector)
* [Deinen Objektdetektor testen](#test-your-object-detector)
* [Deinen Objektdetektor erneut trainieren](#retrain-your-object-detector)

## Objekterkennung

Bei der Objekterkennung werden Objekte in Bildern mithilfe von KI erkannt. Anders als bei dem Bildklassifikator, den du im letzten Projekt trainiert hast, geht es bei der Objekterkennung nicht darum, das beste Tag für ein gesamtes Bild vorherzusagen, sondern ein oder mehrere Objekte in einem Bild zu finden.

### Objekterkennung im Vergleich zur Bildklassifizierung

Bei der Bildklassifizierung wird ein Bild als Ganzes klassifiziert – also ermittelt, mit welcher Wahrscheinlichkeit das gesamte Bild zu jedem Tag passt. Du erhältst Wahrscheinlichkeiten für jedes Tag, das zum Trainieren des Modells verwendet wurde.

![Bildklassifizierung von Cashewkernen und Tomatenmark](../../../../../translated_images/de/image-classifier-cashews-tomato.bc2e16ab8f05cf9a.webp)

Im obigen Beispiel werden zwei Bilder mithilfe eines Modells klassifiziert, das darauf trainiert wurde, Behälter mit Cashewkernen oder Dosen mit Tomatenmark zu erkennen. Das erste Bild zeigt einen Behälter mit Cashewkernen. Der Bildklassifikator liefert zwei Ergebnisse:

| Tag            | Wahrscheinlichkeit |
| -------------- | ----------: |
| `cashew nuts`  | 98.4%       |
| `tomato paste` | 1.6%        |

Das zweite Bild zeigt eine Dose Tomatenmark. Die Ergebnisse lauten:

| Tag            | Wahrscheinlichkeit |
| -------------- | ----------: |
| `cashew nuts`  | 0.7%        |
| `tomato paste` | 99.3%       |

Du könntest diese Werte zusammen mit einem Schwellenwert verwenden, um vorherzusagen, was auf dem Bild zu sehen ist. Aber was, wenn ein Bild mehrere Dosen Tomatenmark oder sowohl Cashewkerne als auch Tomatenmark enthält? Die Ergebnisse würden wahrscheinlich nicht das liefern, was du möchtest. Hier kommt die Objekterkennung ins Spiel.

Bei der Objekterkennung wird ein Modell darauf trainiert, Objekte zu erkennen. Statt ihm Bilder zu zeigen, die das Objekt enthalten, und jedes Bild einem von mehreren Tags zuzuordnen, markierst du den Bildbereich, der das jeweilige Objekt enthält, und versiehst ihn mit einem Tag. Du kannst ein einzelnes Objekt oder mehrere Objekte in einem Bild markieren. So lernt das Modell, wie das Objekt selbst aussieht, und nicht nur, wie Bilder aussehen, die das Objekt enthalten.

Wenn du das Modell anschließend zur Vorhersage für Bilder verwendest, erhältst du statt einer Liste mit Tags und Prozentwerten eine Liste erkannter Objekte mit ihren Begrenzungsrahmen und der Wahrscheinlichkeit, dass das Objekt dem zugewiesenen Tag entspricht.

> 🎓 *Begrenzungsrahmen* sind die Rahmen um ein Objekt.

![Objekterkennung von Cashewkernen und Tomatenmark](../../../../../translated_images/de/object-detector-cashews-tomato.1af7c26686b4db0e.webp)

Das Bild oben enthält sowohl einen Behälter mit Cashewkernen als auch drei Dosen Tomatenmark. Der Objektdetektor hat die Cashewkerne erkannt und den Begrenzungsrahmen zurückgegeben, der sie umschließt, sowie die Wahrscheinlichkeit, dass dieser Rahmen das Objekt enthält – in diesem Fall 97,6 %. Der Objektdetektor hat außerdem drei Dosen Tomatenmark erkannt und drei separate Begrenzungsrahmen ausgegeben, einen für jede erkannte Dose. Für jeden Rahmen wird die Wahrscheinlichkeit angegeben, dass er eine Dose Tomatenmark enthält.

✅ Überlege dir verschiedene Szenarien, in denen du bildbasierte KI-Modelle einsetzen könntest. Für welche wäre eine Klassifizierung und für welche eine Objekterkennung erforderlich?

### So funktioniert die Objekterkennung

Bei der Objekterkennung kommen komplexe ML-Modelle zum Einsatz. Diese Modelle unterteilen das Bild in mehrere Zellen und prüfen dann, ob sich der Mittelpunkt des Begrenzungsrahmens in der Mitte eines Bildbereichs befindet, der einem der zum Trainieren des Modells verwendeten Bilder entspricht. Du kannst dir das so vorstellen, als würde ein Bildklassifikator über verschiedene Bildbereiche ausgeführt, um Übereinstimmungen zu finden.

> 💁 Das ist eine starke Vereinfachung. Es gibt viele Techniken zur Objekterkennung. Mehr darüber erfährst du auf der [Wikipedia-Seite zur Objekterkennung](https://wikipedia.org/wiki/Object_detection).

Es gibt verschiedene Modelle, die Objekterkennung durchführen können. Ein besonders bekanntes Modell ist [YOLO (You only look once)](https://pjreddie.com/darknet/yolo/), das unglaublich schnell ist und 20 verschiedene Objektklassen wie Menschen, Hunde, Flaschen und Autos erkennen kann.

✅ Informiere dich über das YOLO-Modell auf [pjreddie.com/darknet/yolo/](https://pjreddie.com/darknet/yolo/)

Objekterkennungsmodelle können mithilfe von Transfer Learning erneut trainiert werden, um benutzerdefinierte Objekte zu erkennen.

## Objekterkennung im Einzelhandel einsetzen

Die Objekterkennung lässt sich im Einzelhandel vielfältig einsetzen. Dazu gehören:

* **Bestände prüfen und zählen** – erkennen, wenn die Waren in den Regalen zur Neige gehen. Bei zu niedrigem Bestand können Benachrichtigungen an Mitarbeitende oder Roboter gesendet werden, damit die Regale wieder aufgefüllt werden.
* **Maskenerkennung** – in Geschäften mit Maskenpflicht während gesundheitlicher Krisen kann die Objekterkennung Personen mit und ohne Maske erkennen.
* **Automatisierte Abrechnung** – Artikel erkennen, die in automatisierten Geschäften aus den Regalen genommen werden, und den Kundinnen und Kunden den passenden Betrag berechnen.
* **Gefahrenerkennung** – zerbrochene Gegenstände auf dem Boden oder verschüttete Flüssigkeiten erkennen und Reinigungskräfte benachrichtigen.

✅ Recherchiere: Welche weiteren Einsatzmöglichkeiten gibt es für die Objekterkennung im Einzelhandel?

## Einen Objektdetektor trainieren

Du kannst einen Objektdetektor mit Custom Vision trainieren – ähnlich wie du einen Bildklassifikator trainiert hast.

### Aufgabe – einen Objektdetektor erstellen

1. Erstelle für dieses Projekt eine Ressourcengruppe mit dem Namen `stock-detector`

1. Erstelle eine kostenlose Custom Vision-Trainingsressource und eine kostenlose Custom Vision-Vorhersageressource in der `stock-detector` Ressourcengruppe. Nenne sie `stock-detector-training` und `stock-detector-prediction`.

    > 💁 Du kannst jeweils nur eine kostenlose Trainings- und Vorhersageressource haben. Stelle also sicher, dass du die Ressourcen aus den vorherigen Lektionen bereinigt hast.

    > ⚠️ Bei Bedarf findest du [hier die Anweisungen zum Erstellen von Trainings- und Vorhersageressourcen aus Projekt 4, Lektion 1](../../../4-manufacturing/lessons/1-train-fruit-detector/README.md#task---create-a-cognitive-services-resource).

1. Öffne das Custom Vision-Portal unter [CustomVision.ai](https://customvision.ai)und melde dich mit dem Microsoft-Konto an, das du für dein Azure-Konto verwendet hast.

1. Folge dem Abschnitt [Neues Projekt erstellen des Schnellstarts „Build an object detector“ in der Microsoft-Dokumentation](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/get-started-build-detector?WT.mc_id=academic-17441-jabenn#create-a-new-project) um ein neues Custom Vision-Projekt zu erstellen. Die Benutzeroberfläche kann sich ändern; diese Dokumentation ist immer die aktuellste Referenz.

    Nenne dein Projekt `stock-detector`.

    Achte beim Erstellen deines Projekts darauf, die zuvor erstellte `stock-detector-training` Ressource zu verwenden. Wähle den Projekttyp *Objekterkennung* und die Domäne *Produkte in Regalen* .

    ![Die Einstellungen für das Custom Vision-Projekt mit dem Namen fruit-quality-detector, ohne Beschreibung, der Ressource fruit-quality-detector-training, dem Projekttyp „Klassifizierung“, dem Klassifizierungstyp „Mehrklassen“ und der Domäne „Lebensmittel“](../../../../../translated_images/de/custom-vision-create-object-detector-project.32d4fb9aa8e7e737.webp)

    ✅ Die Domäne „Produkte in Regalen“ ist speziell für die Erkennung von Warenbeständen in Verkaufsregalen vorgesehen. Weitere Informationen zu den verschiedenen Domänen findest du in der Dokumentation [Domäne auswählen in der Microsoft-Dokumentation](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/select-domain?WT.mc_id=academic-17441-jabenn#object-detection)

✅ Nimm dir etwas Zeit, um die Custom Vision-Benutzeroberfläche für deinen Objektdetektor zu erkunden.

### Aufgabe – deinen Objektdetektor trainieren

Zum Trainieren deines Modells benötigst du eine Reihe von Bildern, auf denen die zu erkennenden Objekte zu sehen sind.

1. Sammle Bilder, auf denen das zu erkennende Objekt zu sehen ist. Du benötigst mindestens 15 Bilder pro Objekt, aufgenommen aus verschiedenen Blickwinkeln und bei unterschiedlichen Lichtverhältnissen. Je mehr, desto besser. Dieser Objektdetektor verwendet die Domäne *Produkte in Regalen* . Richte die Objekte daher so ein, als befänden sie sich in einem Verkaufsregal. Außerdem benötigst du einige Bilder, um das Modell zu testen. Wenn du mehrere Objekte erkennen möchtest, solltest du Testbilder verwenden, auf denen alle Objekte zu sehen sind.

    > 💁 Bilder mit mehreren verschiedenen Objekten zählen für jedes darauf abgebildete Objekt zur Mindestanzahl von 15 Bildern.

    Deine Bilder sollten im PNG- oder JPEG-Format vorliegen und kleiner als 6 MB sein. Wenn du sie zum Beispiel mit einem iPhone aufnimmst, sind sie möglicherweise hochauflösende HEIC-Bilder, die konvertiert und eventuell verkleinert werden müssen. Je mehr Bilder, desto besser. Außerdem solltest du ungefähr gleich viele reife und unreife Früchte haben.

    Das Modell wurde für Produkte in Regalen entwickelt. Versuche daher, die Objekte in Regalen zu fotografieren.

    Beispielbilder, die du verwenden kannst, findest du im Ordner [Bilder](../../../../../5-retail/lessons/1-train-stock-detector/images) mit Cashewkernen und Tomatenmark.

1. Folge dem Abschnitt [Bilder hochladen und taggen des Schnellstarts „Build an object detector“ in der Microsoft-Dokumentation](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/get-started-build-detector?WT.mc_id=academic-17441-jabenn#upload-and-tag-images) um deine Trainingsbilder hochzuladen. Erstelle passende Tags für die Arten von Objekten, die du erkennen möchtest.

    ![Die Dialogfelder zum Hochladen von Bildern reifer und unreifer Bananen](../../../../../translated_images/de/image-upload-object-detector.77c7892c3093cb59.webp)

    Achte beim Zeichnen der Begrenzungsrahmen darauf, dass sie eng am Objekt anliegen. Es kann eine Weile dauern, alle Bilder zu umranden. Das Tool erkennt jedoch automatisch, wo es Begrenzungsrahmen vermutet, und beschleunigt so den Vorgang.

    ![Einige Dosen Tomatenmark mit Tags versehen](../../../../../translated_images/de/object-detector-tag-tomato-paste.f47c362fb0f0eb58.webp)

    > 💁 Wenn du mehr als 15 Bilder pro Objekt hast, kannst du nach den ersten 15 Bildern trainieren und anschließend die Funktion **Vorgeschlagene Tags** verwenden. Damit erkennt das trainierte Modell die Objekte in den Bildern ohne Tags. Du kannst die erkannten Objekte dann bestätigen oder ablehnen und die Begrenzungsrahmen neu zeichnen. Das kann eine *Menge* Zeit sparen.

1. Folge dem Abschnitt [Detektor trainieren des Schnellstarts „Build an object detector“ in der Microsoft-Dokumentation](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/get-started-build-detector?WT.mc_id=academic-17441-jabenn#train-the-detector) um den Objektdetektor mit deinen getaggten Bildern zu trainieren.

    Du kannst zwischen verschiedenen Trainingsarten wählen. Wähle **Schnelltraining**.

Anschließend wird der Objektdetektor trainiert. Das Training dauert einige Minuten.

## Deinen Objektdetektor testen

Sobald dein Objektdetektor trainiert ist, kannst du ihn testen, indem du ihm neue Bilder gibst, in denen er Objekte erkennen soll.

### Aufgabe – deinen Objektdetektor testen

1. Verwende die Schaltfläche **Schnelltest** um Testbilder hochzuladen und zu prüfen, ob die Objekte erkannt werden. Verwende die zuvor erstellten Testbilder und keine der zum Trainieren verwendeten Bilder.

    ![3 Dosen Tomatenmark mit Wahrscheinlichkeiten von 38 %, 35,5 % und 34,6 % erkannt](../../../../../translated_images/de/object-detector-detected-tomato-paste.52656fe87af4c37b.webp)

1. Probiere alle verfügbaren Testbilder aus und beobachte die Wahrscheinlichkeiten.

## Deinen Objektdetektor erneut trainieren

Wenn du deinen Objektdetektor testest, liefert er möglicherweise nicht die erwarteten Ergebnisse – genau wie die Bildklassifikatoren im vorherigen Projekt. Du kannst deinen Objektdetektor verbessern, indem du ihn mit Bildern erneut trainierst, bei denen er falsche Ergebnisse liefert.

Jedes Mal, wenn du mithilfe der Schnelltestoption eine Vorhersage erstellst, werden das Bild und die Ergebnisse gespeichert. Du kannst diese Bilder verwenden, um dein Modell erneut zu trainieren.

1. Verwende die Registerkarte **Vorhersagen** um die Bilder zu finden, die du zum Testen verwendet hast.

1. Bestätige alle korrekten Erkennungen, lösche falsche und füge fehlende Objekte hinzu.

1. Trainiere das Modell erneut und teste es noch einmal.

---

## 🚀 Herausforderung

Was würde passieren, wenn du den Objektdetektor mit ähnlich aussehenden Artikeln verwendest, etwa Dosen derselben Marke mit Tomatenmark und gehackten Tomaten?

Wenn du ähnlich aussehende Artikel hast, teste den Detektor, indem du Bilder davon hinzufügst.

## Quiz nach der Lektion

[Quiz nach der Lektion](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/38)

## Rückblick und Selbststudium

* Beim Trainieren deines Objektdetektors wurden dir wahrscheinlich die Werte für *Präzision*, *Trefferquote*, und *mAP* angezeigt, mit denen das erstellte Modell bewertet wird. Informiere dich anhand des Abschnitts [Detektor auswerten des Schnellstarts „Build an object detector“ in der Microsoft-Dokumentation](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/get-started-build-detector?WT.mc_id=academic-17441-jabenn#evaluate-the-detector)
* Weitere Informationen zur Objekterkennung findest du auf der [Wikipedia-Seite zur Objekterkennung](https://wikipedia.org/wiki/Object_detection)

## Aufgabe

[Domänen vergleichen](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Haftungsausschluss**:
Dieses Dokument wurde mit dem KI-Übersetzungsdienst [Co-op Translator](https://github.com/Azure/co-op-translator) übersetzt. Obwohl wir uns um Genauigkeit bemühen, beachten Sie bitte, dass automatisierte Übersetzungen Fehler oder Ungenauigkeiten enthalten können. Das Originaldokument in seiner Ursprungssprache gilt als maßgebliche Quelle. Bei kritischen Informationen wird eine professionelle menschliche Übersetzung empfohlen. Wir übernehmen keine Haftung für Missverständnisse oder Fehlinterpretationen, die aus der Verwendung dieser Übersetzung entstehen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->