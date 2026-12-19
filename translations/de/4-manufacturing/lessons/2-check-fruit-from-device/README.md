# Fruchtqualität von einem IoT-Gerät aus überprüfen

![Eine Sketchnote-Übersicht zu dieser Lektion](../../../../../translated_images/de/lesson-16.215daf18b00631fb.webp)

> Sketchnote von [Nitya Narasimhan](https://github.com/nitya). Klicken Sie auf das Bild, um eine größere Version anzuzeigen.

## Quiz vor der Lektion

[Quiz vor der Lektion](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/31)

## Einführung

In der letzten Lektion haben Sie etwas über Bildklassifikatoren gelernt und darüber, wie man sie trainiert, gute und schlechte Früchte zu erkennen. Um diesen Bildklassifikator in einer IoT-Anwendung zu verwenden, müssen Sie mit einer Kamera ein Bild aufnehmen und es zur Klassifizierung an die Cloud senden können.

In dieser Lektion erfahren Sie mehr über Kamerasensoren und darüber, wie Sie damit ein Bild mit einem IoT-Gerät aufnehmen. Außerdem lernen Sie, wie Sie den Bildklassifikator von Ihrem IoT-Gerät aus aufrufen.

In dieser Lektion behandeln wir Folgendes:

* [Kamerasensoren](#camera-sensors)
* [Ein Bild mit einem IoT-Gerät aufnehmen](#capture-an-image-using-an-iot-device)
* [Ihren Bildklassifikator veröffentlichen](#publish-your-image-classifier)
* [Bilder von Ihrem IoT-Gerät aus klassifizieren](#classify-images-from-your-iot-device)
* [Das Modell verbessern](#Improve-the-model)

## Kamerasensoren

Kamerasensoren sind, wie der Name schon sagt, Kameras, die Sie an Ihr IoT-Gerät anschließen können. Sie können Standbilder aufnehmen oder Videos streamen. Einige geben rohe Bilddaten zurück, andere komprimieren die Bilddaten in eine Bilddatei wie JPEG oder PNG. Kameras für IoT-Geräte sind üblicherweise viel kleiner und haben eine geringere Auflösung, als Sie es vielleicht gewohnt sind. Es sind aber auch hochauflösende Kameras erhältlich, die mit Spitzenmodellen von Smartphones mithalten können. Es gibt alle möglichen Wechselobjektive, Setups mit mehreren Kameras, Infrarot-Wärmebildkameras und UV-Kameras.

![Das Licht einer Szene fällt durch ein Objektiv und wird auf einen CMOS-Sensor fokussiert](../../../../../translated_images/de/cmos-sensor.75f9cd74decb1371.webp)

Die meisten Kamerasensoren verwenden Bildsensoren, bei denen jedes Pixel eine Fotodiode ist. Ein Objektiv fokussiert das Bild auf den Bildsensor. Tausende oder Millionen Fotodioden erkennen das auf sie fallende Licht und speichern es als Pixeldaten.

> 💁 Objektive kehren Bilder um. Der Kamerasensor dreht das Bild anschließend wieder richtig herum. Das ist auch bei Ihren Augen so: Was Sie sehen, wird auf der Rückseite Ihres Auges auf dem Kopf stehend erfasst, und Ihr Gehirn korrigiert es.

> 🎓 Der Bildsensor wird als Active-Pixel-Sensor (APS), und der beliebteste APS-Typ ist ein Sensor mit komplementärem Metall-Oxid-Halbleiter, kurz CMOS. Vielleicht ist Ihnen der Begriff CMOS-Sensor im Zusammenhang mit Kamerasensoren schon einmal begegnet.

Kamerasensoren sind digitale Sensoren, die Bilddaten als digitale Daten übertragen, üblicherweise mithilfe einer Bibliothek, die die Kommunikation ermöglicht. Kameras werden über Protokolle wie SPI angeschlossen, damit sie große Datenmengen übertragen können – Bilder sind deutlich größer als einzelne Messwerte von Sensoren wie einem Temperatursensor.

✅ Welche Einschränkungen gibt es bei der Bildgröße auf IoT-Geräten? Denken Sie insbesondere an die Beschränkungen von Mikrocontroller-Hardware.

## Ein Bild mit einem IoT-Gerät aufnehmen

Sie können Ihr IoT-Gerät verwenden, um ein Bild aufzunehmen und klassifizieren zu lassen.

### Aufgabe – ein Bild mit einem IoT-Gerät aufnehmen

Folgen Sie der passenden Anleitung, um mit Ihrem IoT-Gerät ein Bild aufzunehmen:

* [Arduino – Wio Terminal](wio-terminal-camera.md)
* [Einplatinencomputer – Raspberry Pi](pi-camera.md)
* [Einplatinencomputer – virtuelles Gerät](virtual-device-camera.md)

## Ihren Bildklassifikator veröffentlichen

Sie haben Ihren Bildklassifikator in der letzten Lektion trainiert. Bevor Sie ihn von Ihrem IoT-Gerät aus verwenden können, müssen Sie das Modell veröffentlichen.

### Modelliterationen

Als Sie Ihr Modell in der letzten Lektion trainiert haben, ist Ihnen vielleicht aufgefallen, dass auf der Registerkarte **Leistung** an der Seite Iterationen angezeigt werden. Als Sie das Modell zum ersten Mal trainiert haben, wurde *Iteration 1* beim Training angezeigt. Als Sie das Modell mithilfe der Vorhersagebilder verbessert haben, wurde *Iteration 2* beim Training angezeigt.

Jedes Mal, wenn Sie das Modell trainieren, erhalten Sie eine neue Iteration. So können Sie die verschiedenen Versionen Ihres Modells nachverfolgen, die mit unterschiedlichen Datensätzen trainiert wurden. Wenn Sie einen **Schnelltest**, durchführen, können Sie über ein Dropdown-Menü die Iteration auswählen und die Ergebnisse mehrerer Iterationen vergleichen.

Wenn Sie mit einer Iteration zufrieden sind, können Sie sie veröffentlichen, damit sie von externen Anwendungen verwendet werden kann. So können Ihre Geräte eine veröffentlichte Version verwenden, während Sie über mehrere Iterationen an einer neuen Version arbeiten. Sobald Sie damit zufrieden sind, können Sie auch diese veröffentlichen.

### Aufgabe – eine Iteration veröffentlichen

Iterationen werden über das Custom Vision-Portal veröffentlicht.

1. Öffnen Sie das Custom Vision-Portal unter [CustomVision.ai](https://customvision.ai) und melden Sie sich an, falls das Portal noch nicht geöffnet ist. Öffnen Sie dann Ihr `fruit-quality-detector` Projekt.

1. Wählen Sie oben in den Optionen die Registerkarte **Leistung** aus

1. Wählen Sie in der Liste an der Seite die neueste Iteration aus *Iterationen* aus

1. Wählen Sie für die Iteration die Schaltfläche **Veröffentlichen** aus

    ![Die Schaltfläche „Veröffentlichen“](../../../../../translated_images/de/custom-vision-publish-button.b7174e1977b0c33b.webp)

1. Legen Sie im Dialogfeld *Modell veröffentlichen* die *Vorhersageressource* auf die `fruit-quality-detector-prediction` Ressource fest, die Sie in der letzten Lektion erstellt haben. Belassen Sie den Namen bei `Iteration2`, und wählen Sie die Schaltfläche **Veröffentlichen** aus.

1. Wählen Sie nach der Veröffentlichung die Schaltfläche **Vorhersage-URL** aus. Daraufhin werden Details zur Vorhersage-API angezeigt. Sie benötigen diese, um das Modell von Ihrem IoT-Gerät aus aufzurufen. Der untere Abschnitt trägt die Bezeichnung *Wenn Sie eine Bilddatei haben*, und enthält die gewünschten Details. Kopieren Sie die angezeigte URL. Sie sieht in etwa so aus:

    ```output
    https://<location>.api.cognitive.microsoft.com/customvision/v3.0/Prediction/<id>/classify/iterations/Iteration2/image
    ```

    Dabei ist `<location>` der Speicherort, den Sie beim Erstellen Ihrer Custom Vision-Ressource verwendet haben, und `<id>` eine lange ID aus Buchstaben und Zahlen.

    Also take a copy of the *Prediction-Key* value. This is a secure key that you have to pass when you call the model. Only applications that pass this key are allowed to use the model, any other applications are rejected.

    ![The prediction API dialog showing the URL and key](../../../../../translated_images/de/custom-vision-prediction-key-endpoint.30c569ffd0338864.webp)

✅ Wenn eine neue Iteration veröffentlicht wird, erhält sie einen anderen Namen. Wie würden Sie wohl die Iteration ändern, die ein IoT-Gerät verwendet?

## Bilder von Ihrem IoT-Gerät aus klassifizieren

Sie können diese Verbindungsdetails jetzt verwenden, um den Bildklassifikator von Ihrem IoT-Gerät aus aufzurufen.

### Aufgabe – Bilder von Ihrem IoT-Gerät aus klassifizieren

Folgen Sie der passenden Anleitung, um Bilder mit Ihrem IoT-Gerät zu klassifizieren:

* [Arduino – Wio Terminal](wio-terminal-classify-image.md)
* [Einplatinencomputer – Raspberry Pi/Virtuelles IoT-Gerät](single-board-computer-classify-image.md)

## Das Modell verbessern

Möglicherweise entsprechen die Ergebnisse bei Verwendung der an Ihr IoT-Gerät angeschlossenen Kamera nicht Ihren Erwartungen. Die Vorhersagen sind nicht immer so genau wie bei Bildern, die von Ihrem Computer hochgeladen wurden. Das liegt daran, dass das Modell mit anderen Daten trainiert wurde als denen, die für die Vorhersagen verwendet werden.

Um mit einem Bildklassifikator optimale Ergebnisse zu erzielen, sollten Sie das Modell mit Bildern trainieren, die den für Vorhersagen verwendeten Bildern so ähnlich wie möglich sind. Wenn Sie beispielsweise zum Aufnehmen der Trainingsbilder die Kamera Ihres Smartphones verwendet haben, unterscheiden sich Bildqualität, Schärfe und Farben von denen einer an ein IoT-Gerät angeschlossenen Kamera.

![Zwei Bananenbilder: links eine niedrig aufgelöste Aufnahme eines IoT-Geräts bei schlechtem Licht, rechts eine hoch aufgelöste Aufnahme eines Smartphones bei gutem Licht](../../../../../translated_images/de/banana-picture-compare.174df164dc326a42.webp)

Im obigen Bild wurde die Banane links mit einer Raspberry Pi Camera aufgenommen. Das Bild rechts zeigt dieselbe Banane am selben Ort, aufgenommen mit einem iPhone. Der Qualitätsunterschied ist deutlich: Das iPhone-Bild ist schärfer, hat kräftigere Farben und mehr Kontrast.

✅ Was könnte sonst noch dazu führen, dass die von Ihrem IoT-Gerät aufgenommenen Bilder zu falschen Vorhersagen führen? Denken Sie an die Umgebung, in der ein IoT-Gerät möglicherweise eingesetzt wird. Welche Faktoren können sich auf das aufgenommene Bild auswirken?

Um das Modell zu verbessern, können Sie es mit den vom IoT-Gerät aufgenommenen Bildern erneut trainieren.

### Aufgabe – das Modell verbessern

1. Klassifizieren Sie mit Ihrem IoT-Gerät mehrere Bilder von reifen und unreifen Früchten.

1. Trainieren Sie das Modell im Custom Vision-Portal mit den Bildern auf der Registerkarte *Vorhersagen* erneut.

    > ⚠️ Bei Bedarf finden Sie [die Anleitung zum erneuten Trainieren Ihres Klassifikators in Lektion 1](../1-train-fruit-detector/README.md#retrain-your-image-classifier).

1. Wenn Ihre Bilder sich stark von den ursprünglich zum Trainieren verwendeten Bildern unterscheiden, können Sie alle ursprünglichen Bilder löschen. Wählen Sie dazu die Bilder auf der Registerkarte *Trainingsbilder* aus und wählen Sie die Schaltfläche **Löschen** aus. Um ein Bild auszuwählen, bewegen Sie den Cursor darüber. Daraufhin wird ein Häkchen angezeigt. Wählen Sie dieses Häkchen aus, um das Bild auszuwählen oder die Auswahl aufzuheben.

1. Trainieren Sie mit den obigen Schritten eine neue Modelliteration und veröffentlichen Sie sie.

1. Aktualisieren Sie die Endpunkt-URL in Ihrem Code und führen Sie die App erneut aus.

1. Wiederholen Sie diese Schritte, bis Sie mit den Vorhersageergebnissen zufrieden sind.

---

## 🚀 Herausforderung

Wie stark wirken sich Bildauflösung und Beleuchtung auf die Vorhersage aus?

Ändern Sie die Bildauflösung in Ihrem Gerätecode und prüfen Sie, ob sich dadurch die Bildqualität verändert. Probieren Sie auch eine andere Beleuchtung aus.

Wenn Sie ein Produktionsgerät entwickeln würden, das Sie an landwirtschaftliche Betriebe oder Fabriken verkaufen, wie würden Sie sicherstellen, dass es jederzeit gleichbleibende Ergebnisse liefert?

## Quiz nach der Lektion

[Quiz nach der Lektion](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/32)

## Wiederholung und Selbststudium

Sie haben Ihr Custom Vision-Modell über das Portal trainiert. Dafür müssen Bilder verfügbar sein – in der Praxis können Sie jedoch möglicherweise keine Trainingsdaten beschaffen, die den Aufnahmen der Kamera Ihres Geräts entsprechen. Sie können dieses Problem umgehen, indem Sie direkt von Ihrem Gerät aus über die Trainings-API trainieren und so ein Modell mit Bildern trainieren, die Ihr IoT-Gerät aufgenommen hat.

* Lesen Sie sich die Informationen zur Trainings-API im [Schnellstart zur Verwendung des Custom Vision SDK](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/quickstarts/image-classification?WT.mc_id=academic-17441-jabenn&tabs=visual-studio&pivots=programming-language-python)

## Aufgabe

[Auf Klassifizierungsergebnisse reagieren](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Haftungsausschluss**:
Dieses Dokument wurde mit dem KI-Übersetzungsdienst [Co-op Translator](https://github.com/Azure/co-op-translator) übersetzt. Obwohl wir uns um Genauigkeit bemühen, beachten Sie bitte, dass automatisierte Übersetzungen Fehler oder Ungenauigkeiten enthalten können. Das Originaldokument in seiner Ursprungssprache gilt als maßgebliche Quelle. Bei kritischen Informationen wird eine professionelle menschliche Übersetzung empfohlen. Wir übernehmen keine Haftung für Missverständnisse oder Fehlinterpretationen, die aus der Verwendung dieser Übersetzung entstehen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->