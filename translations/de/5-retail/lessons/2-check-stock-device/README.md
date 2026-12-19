# Bestand von einem IoT-Gerät aus überprüfen

![Eine Sketchnote-Übersicht zu dieser Lektion](../../../../../translated_images/de/lesson-20.0211df9551a8abb3.webp)

> Sketchnote von [Nitya Narasimhan](https://github.com/nitya). Klicken Sie auf das Bild, um eine größere Version anzuzeigen.

## Quiz vor der Lektion

[Quiz vor der Lektion](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/39)

## Einführung

In der vorherigen Lektion haben Sie die verschiedenen Einsatzmöglichkeiten der Objekterkennung im Einzelhandel kennengelernt. Außerdem haben Sie gelernt, wie man einen Objektdetektor trainiert, um Bestand zu erkennen. In dieser Lektion erfahren Sie, wie Sie Ihren Objektdetektor von Ihrem IoT-Gerät aus verwenden, um den Bestand zu zählen.

In dieser Lektion behandeln wir Folgendes:

* [Bestand zählen](#stock-counting)
* [Den Objektdetektor von Ihrem IoT-Gerät aus aufrufen](#call-your-object-detector-from-your-iot-device)
* [Begrenzungsrahmen](#bounding-boxes)
* [Das Modell erneut trainieren](#retrain-the-model)
* [Bestand zählen](#count-stock)

> 🗑 Dies ist die letzte Lektion in diesem Projekt. Vergessen Sie nach Abschluss dieser Lektion und der Aufgabe nicht, Ihre Clouddienste zu bereinigen. Sie benötigen diese Dienste, um die Aufgabe abzuschließen. Erledigen Sie diese also zuerst.
>
> Lesen Sie bei Bedarf die Anleitung [zum Bereinigen Ihres Projekts](../../../clean-up.md) , um zu erfahren, wie Sie dabei vorgehen.

## Bestand zählen

Objektdetektoren können zur Bestandskontrolle eingesetzt werden, entweder um den Bestand zu zählen oder um sicherzustellen, dass sich die Waren am vorgesehenen Ort befinden. IoT-Geräte mit Kameras können überall im Geschäft eingesetzt werden, um den Bestand zu überwachen. Beginnen Sie dabei mit besonders wichtigen Bereichen, in denen Waren nachgefüllt werden müssen, etwa dort, wo nur wenige hochwertige Artikel vorrätig sind.

Wenn beispielsweise eine Kamera auf ein Regal mit Platz für 8 Dosen Tomatenmark gerichtet ist und ein Objektdetektor nur 7 Dosen erkennt, fehlt eine Dose und muss nachgefüllt werden.

![7 Dosen Tomatenmark in einem Regal, 4 in der oberen Reihe und 3 darüber](../../../../../translated_images/de/stock-7-cans-tomato-paste.f86059cc573d7bec.webp)

Im Bild oben hat ein Objektdetektor 7 Dosen Tomatenmark in einem Regal erkannt, in das 8 Dosen passen. Das IoT-Gerät kann nicht nur eine Benachrichtigung senden, dass Waren nachgefüllt werden müssen, sondern auch den Standort des fehlenden Artikels angeben. Das ist wichtig, wenn Sie zum Auffüllen der Regale Roboter einsetzen.

> 💁 Je nach Geschäft und Beliebtheit des Artikels würde man wahrscheinlich nicht nachfüllen, wenn nur 1 Dose fehlt. Sie müssten einen Algorithmus entwickeln, der anhand Ihres Sortiments, Ihrer Kunden und weiterer Kriterien bestimmt, wann nachgefüllt werden muss.

✅ In welchen anderen Szenarien könnten Sie Objekterkennung und Roboter kombinieren?

Manchmal befinden sich falsche Waren in den Regalen. Das kann durch menschliches Versagen beim Auffüllen geschehen oder weil Kunden ihre Kaufentscheidung ändern und einen Artikel an den erstbesten freien Platz zurückstellen. Bei haltbaren Waren wie Konserven ist das ärgerlich. Bei verderblichen Waren wie Tiefkühl- oder Kühlprodukten kann dies bedeuten, dass das Produkt nicht mehr verkauft werden kann, da sich möglicherweise nicht feststellen lässt, wie lange es außerhalb des Gefrierschranks war.

Mit Objekterkennung lassen sich unerwartete Artikel erkennen. Dadurch kann erneut ein Mensch oder ein Roboter benachrichtigt werden, damit der Artikel so schnell wie möglich zurückgebracht wird.

![Eine Dose Babymais am Regal mit Tomatenmark](../../../../../translated_images/de/stock-rogue-corn.be1f3ada8c457854.webp)

Im Bild oben wurde eine Dose Babymais in das Regal neben dem Tomatenmark gestellt. Der Objektdetektor hat sie erkannt, sodass das IoT-Gerät einen Menschen oder Roboter benachrichtigen kann, damit die Dose an ihren richtigen Platz zurückgebracht wird.

## Den Objektdetektor von Ihrem IoT-Gerät aus aufrufen

Sie können den Objektdetektor, den Sie in der letzten Lektion trainiert haben, von Ihrem IoT-Gerät aus aufrufen.

### Aufgabe – Eine Iteration Ihres Objektdetektors veröffentlichen

Iterationen werden über das Custom Vision-Portal veröffentlicht.

1. Öffnen Sie das Custom Vision-Portal unter [CustomVision.ai](https://customvision.ai) und melden Sie sich an, falls das Portal noch nicht geöffnet ist. Öffnen Sie dann Ihr `stock-detector` Projekt.

1. Wählen Sie die **Leistung** Registerkarte in den Optionen oben aus

1. Wählen Sie die neueste Iteration aus der *Iterationen* Liste an der Seite aus

1. Wählen Sie die Schaltfläche **Veröffentlichen** für die Iteration aus

    ![Die Schaltfläche „Veröffentlichen“](../../../../../translated_images/de/custom-vision-object-detector-publish-button.34ee379fc650ccb9.webp)

1. Legen Sie im Dialogfeld *Modell veröffentlichen* die *Vorhersageressource* auf die `stock-detector-prediction` Ressource fest, die Sie in der letzten Lektion erstellt haben. Lassen Sie den Namen unverändert `Iteration2`, und wählen Sie die Schaltfläche **Veröffentlichen** aus.

1. Wählen Sie nach der Veröffentlichung die Schaltfläche **Vorhersage-URL** aus. Dadurch werden Details zur Vorhersage-API angezeigt, die Sie benötigen, um das Modell von Ihrem IoT-Gerät aus aufzurufen. Der untere Abschnitt trägt die Bezeichnung *Wenn Sie eine Bilddatei haben*, und das sind die gewünschten Details. Kopieren Sie die angezeigte URL. Sie sieht etwa so aus:

    ```output
    https://<location>.api.cognitive.microsoft.com/customvision/v3.0/Prediction/<id>/detect/iterations/Iteration2/image
    ```

    Dabei `<location>` der Speicherort ist, den Sie beim Erstellen Ihrer Custom Vision-Ressource verwendet haben, und `<id>` eine lange ID aus Buchstaben und Zahlen ist.

    Also take a copy of the *Prediction-Key* value. This is a secure key that you have to pass when you call the model. Only applications that pass this key are allowed to use the model, any other applications are rejected.

    ![The prediction API dialog showing the URL and key](../../../../../translated_images/de/custom-vision-prediction-key-endpoint.30c569ffd0338864.webp)

✅ Wenn eine neue Iteration veröffentlicht wird, erhält sie einen anderen Namen. Wie könnten Sie Ihrer Meinung nach die Iteration ändern, die ein IoT-Gerät verwendet?

### Aufgabe – Den Objektdetektor von Ihrem IoT-Gerät aus aufrufen

Folgen Sie der passenden Anleitung unten, um den Objektdetektor von Ihrem IoT-Gerät aus zu verwenden:

* [Arduino – Wio Terminal](wio-terminal-object-detector.md)
* [Einplatinencomputer – Raspberry Pi/Virtuelles Gerät](single-board-computer-object-detector.md)

## Begrenzungsrahmen

Wenn Sie den Objektdetektor verwenden, erhalten Sie nicht nur die erkannten Objekte mit ihren Tags und Wahrscheinlichkeiten zurück, sondern auch deren Begrenzungsrahmen. Diese geben an, an welcher Stelle der Objektdetektor das Objekt mit der jeweiligen Wahrscheinlichkeit erkannt hat.

> 💁 Ein Begrenzungsrahmen ist ein Rahmen, der den Bereich mit dem erkannten Objekt umschließt und dessen Grenzen festlegt.

Die Ergebnisse einer Vorhersage auf der Registerkarte **Vorhersagen** in Custom Vision zeigen die Begrenzungsrahmen auf dem zur Vorhersage gesendeten Bild an.

![4 Dosen Tomatenmark in einem Regal mit Vorhersagen für die 4 Erkennungen: 35,8 %, 33,5 %, 25,7 % und 16,6 %](../../../../../translated_images/de/custom-vision-stock-prediction.942266ab1bcca341.webp)

Im Bild oben wurden 4 Dosen Tomatenmark erkannt. In den Ergebnissen ist jedes erkannte Objekt mit einem roten Rechteck überlagert, das den Begrenzungsrahmen des Objekts im Bild anzeigt.

✅ Öffnen Sie die Vorhersagen in Custom Vision und sehen Sie sich die Begrenzungsrahmen an.

Begrenzungsrahmen werden durch 4 Werte definiert: oben, links, Höhe und Breite. Diese Werte liegen auf einer Skala von 0 bis 1 und geben die Positionen als Prozentsatz der Bildgröße an. Der Ursprung (die Position 0,0) liegt oben links im Bild. Der Wert für „oben“ gibt also den Abstand vom oberen Rand an, und der untere Rand des Begrenzungsrahmens liegt bei „oben“ plus Höhe.

![Ein Begrenzungsrahmen um eine Dose Tomatenmark](../../../../../translated_images/de/bounding-box.1420a7ea0d3d15f7.webp)

Das Bild oben ist 600 Pixel breit und 800 Pixel hoch. Der Begrenzungsrahmen beginnt 320 Pixel unterhalb des oberen Rands, was eine obere Koordinate von 0,4 ergibt (800 x 0,4 = 320). Vom linken Rand aus beginnt der Begrenzungsrahmen 240 Pixel weiter rechts, was eine linke Koordinate von 0,4 ergibt (600 x 0,4 = 240). Die Höhe des Begrenzungsrahmens beträgt 240 Pixel, was einem Höhenwert von 0,3 entspricht (800 x 0,3 = 240). Die Breite des Begrenzungsrahmens beträgt 120 Pixel, was einem Breitenwert von 0,2 entspricht (600 x 0,2 = 120).

| Koordinate | Wert |
| ---------- | ----: |
| Oben        | 0.4   |
| Links       | 0.4   |
| Höhe     | 0.3   |
| Breite      | 0.2   |

Durch die Verwendung von Prozentwerten zwischen 0 und 1 beginnt der Begrenzungsrahmen unabhängig von der Skalierung des Bildes bei 0,4 der Bildbreite und -höhe und umfasst 0,3 der Höhe sowie 0,2 der Breite.

Sie können Begrenzungsrahmen zusammen mit Wahrscheinlichkeiten verwenden, um die Genauigkeit einer Erkennung zu bewerten. Ein Objektdetektor kann beispielsweise mehrere sich überlappende Objekte erkennen, etwa eine Dose innerhalb einer anderen. Ihr Code könnte die Begrenzungsrahmen überprüfen, erkennen, dass dies unmöglich ist, und alle Objekte ignorieren, die sich erheblich mit anderen überlappen.

![Zwei sich überlappende Begrenzungsrahmen um eine Dose Tomatenmark](../../../../../translated_images/de/overlap-object-detection.d431e03cae75072a.webp)

Im Beispiel oben zeigt ein Begrenzungsrahmen eine vorhergesagte Dose Tomatenmark mit einer Wahrscheinlichkeit von 78,3 % an. Ein zweiter Begrenzungsrahmen ist etwas kleiner und liegt innerhalb des ersten. Für ihn beträgt die Wahrscheinlichkeit 64,3 %. Ihr Code kann die Begrenzungsrahmen prüfen, ihre vollständige Überlappung erkennen und die Vorhersage mit der niedrigeren Wahrscheinlichkeit ignorieren, da sich unmöglich eine Dose innerhalb einer anderen befinden kann.

✅ Fällt Ihnen eine Situation ein, in der es sinnvoll ist, ein Objekt innerhalb eines anderen zu erkennen?

## Das Modell erneut trainieren

Wie beim Bildklassifikator können Sie Ihr Modell anhand von Daten, die Ihr IoT-Gerät erfasst hat, erneut trainieren. Mithilfe dieser Daten aus der realen Welt stellen Sie sicher, dass Ihr Modell gut funktioniert, wenn es von Ihrem IoT-Gerät aus verwendet wird.

Anders als beim Bildklassifikator können Sie nicht einfach ein Bild taggen. Stattdessen müssen Sie jeden vom Modell erkannten Begrenzungsrahmen überprüfen. Umfasst der Rahmen das falsche Objekt, muss er gelöscht werden. Befindet er sich an der falschen Stelle, muss er angepasst werden.

### Aufgabe – Das Modell erneut trainieren

1. Stellen Sie sicher, dass Sie mit Ihrem IoT-Gerät eine Reihe von Bildern aufgenommen haben.

1. Wählen Sie auf der Registerkarte **Vorhersagen** ein Bild aus. Rote Rahmen zeigen die Begrenzungsrahmen der erkannten Objekte an.

1. Arbeiten Sie alle Begrenzungsrahmen durch. Wählen Sie zunächst einen Rahmen aus. Daraufhin wird ein Pop-up mit dem Tag angezeigt. Passen Sie bei Bedarf die Größe mithilfe der Ziehpunkte an den Ecken des Begrenzungsrahmens an. Ist der Tag falsch, entfernen Sie ihn mit der Schaltfläche **X** und fügen Sie den richtigen Tag hinzu. Enthält der Begrenzungsrahmen kein Objekt, löschen Sie ihn mit der Papierkorb-Schaltfläche.

1. Schließen Sie anschließend den Editor. Das Bild wird dann von der Registerkarte **Vorhersagen** auf die Registerkarte **Trainingsbilder** verschoben. Wiederholen Sie diesen Vorgang für alle Vorhersagen.

1. Verwenden Sie die Schaltfläche **Trainieren** um Ihr Modell erneut zu trainieren. Veröffentlichen Sie nach dem Training die Iteration und aktualisieren Sie Ihr IoT-Gerät, sodass es die URL der neuen Iteration verwendet.

1. Stellen Sie Ihren Code erneut bereit und testen Sie Ihr IoT-Gerät.

## Bestand zählen

Mithilfe einer Kombination aus der Anzahl der erkannten Objekte und den Begrenzungsrahmen können Sie den Bestand in einem Regal zählen.

### Aufgabe – Bestand zählen

Folgen Sie der passenden Anleitung unten, um mithilfe der Ergebnisse des Objektdetektors auf Ihrem IoT-Gerät den Bestand zu zählen:

* [Arduino – Wio Terminal](wio-terminal-count-stock.md)
* [Einplatinencomputer – Raspberry Pi/Virtuelles Gerät](single-board-computer-count-stock.md)

---

## 🚀 Herausforderung

Können Sie falsch platzierte Waren erkennen? Trainieren Sie Ihr Modell mit mehreren Objekten und aktualisieren Sie anschließend Ihre App, damit sie Sie benachrichtigt, wenn falsche Waren erkannt werden.

Sie könnten noch einen Schritt weiter gehen und Waren nebeneinander im selben Regal erkennen. Legen Sie dazu Grenzwerte für die Begrenzungsrahmen fest und prüfen Sie, ob etwas am falschen Platz steht.

## Quiz nach der Lektion

[Quiz nach der Lektion](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/40)

## Wiederholung und Selbststudium

* Erfahren Sie mehr über die Architektur eines durchgängigen Systems zur Bestandserkennung im [Musterleitfaden „Out of stock detection at the edge“ in Microsoft Docs](https://docs.microsoft.com/hybrid/app-solutions/pattern-out-of-stock-at-edge?WT.mc_id=academic-17441-jabenn)
* Lernen Sie weitere Möglichkeiten kennen, durchgängige Lösungen für den Einzelhandel mit verschiedenen IoT- und Clouddiensten zu erstellen, indem Sie sich dieses Video ansehen: [Hinter den Kulissen einer Einzelhandelslösung – Hands-on! Video auf YouTube](https://www.youtube.com/watch?v=m3Pc300x2Mw).

## Aufgabe

[Verwenden Sie Ihren Objektdetektor am Edge](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Haftungsausschluss**:
Dieses Dokument wurde mit dem KI-Übersetzungsdienst [Co-op Translator](https://github.com/Azure/co-op-translator) übersetzt. Obwohl wir uns um Genauigkeit bemühen, beachten Sie bitte, dass automatisierte Übersetzungen Fehler oder Ungenauigkeiten enthalten können. Das Originaldokument in seiner Ursprungssprache gilt als maßgebliche Quelle. Bei kritischen Informationen wird eine professionelle menschliche Übersetzung empfohlen. Wir übernehmen keine Haftung für Missverständnisse oder Fehlinterpretationen, die aus der Verwendung dieser Übersetzung entstehen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->