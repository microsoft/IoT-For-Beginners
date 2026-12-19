# Mikrofon und Lautsprecher konfigurieren – Wio Terminal

In diesem Teil der Lektion fügen Sie Ihrem Wio Terminal Lautsprecher hinzu. Das Wio Terminal verfügt bereits über ein integriertes Mikrofon, mit dem Sprache aufgenommen werden kann.

## Hardware

Das Wio Terminal verfügt bereits über ein integriertes Mikrofon, mit dem Audio für die Spracherkennung aufgenommen werden kann.

![Das Mikrofon des Wio Terminal](../../../../../translated_images/de/wio-mic.3f8c843dbe8ad917.webp)

Zum Hinzufügen eines Lautsprechers können Sie [ReSpeaker 2-Mics Pi Hat](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html)verwenden. Dabei handelt es sich um eine externe Platine mit zwei MEMS-Mikrofonen sowie einem Lautsprecheranschluss und einer Kopfhörerbuchse.

![Der ReSpeaker 2-Mics Pi Hat](../../../../../translated_images/de/respeaker.f5d19d1c6b14ab16.webp)

Sie benötigen entweder Kopfhörer, einen Lautsprecher mit 3,5-mm-Klinkenstecker oder einen Lautsprecher mit JST-Anschluss, wie zum Beispiel den [Mono Enclosed Speaker - 2W 6 Ohm](https://www.seeedstudio.com/Mono-Enclosed-Speaker-2W-6-Ohm-p-2832.html).

Zum Anschließen des ReSpeaker 2-Mics Pi Hat benötigen Sie 40-polige Pin-zu-Pin (auch als Stecker-zu-Stecker bezeichnete) Jumperkabel.

> 💁 Wenn Sie mit dem Löten vertraut sind, können Sie auch die [40 Pin Raspberry Pi Hat Adapter Board For Wio Terminal](https://www.seeedstudio.com/40-Pin-Raspberry-Pi-Hat-Adapter-Board-For-Wio-Terminal-p-4730.html) verwenden, um den ReSpeaker anzuschließen.

Außerdem benötigen Sie eine SD-Karte, um Audio herunterzuladen und wiederzugeben. Das Wio Terminal unterstützt nur SD-Karten mit einer Kapazität von bis zu 16 GB. Diese müssen mit FAT32 oder exFAT formatiert sein.

### Aufgabe – ReSpeaker Pi Hat anschließen

1. Schließen Sie den ReSpeaker 2-Mics Pi Hat bei ausgeschaltetem Wio Terminal mit den Jumperkabeln und den GPIO-Buchsen auf der Rückseite des Wio Terminal an:

    Die Pins müssen wie folgt verbunden werden:

    ![Ein Pin-Diagramm](../../../../../translated_images/de/wio-respeaker-wiring-0.767f80aa65081038.webp)

1. Richten Sie den ReSpeaker und das Wio Terminal so aus, dass die GPIO-Buchsen nach oben und sich auf der linken Seite befinden.

1. Beginnen Sie mit der Buchse oben links an den GPIO-Buchsen des ReSpeaker. Verbinden Sie die Buchse oben links am ReSpeaker mit der Buchse oben links am Wio Terminal, indem Sie ein Pin-zu-Pin-Jumperkabel verwenden.

1. Wiederholen Sie diesen Vorgang entlang der GPIO-Buchsen auf der linken Seite. Achten Sie darauf, dass die Pins fest sitzen.

    ![Ein ReSpeaker, dessen Pins auf der linken Seite mit den Pins auf der linken Seite des Wio Terminal verbunden sind](../../../../../translated_images/de/wio-respeaker-wiring-1.8d894727f2ba2400.webp)

    ![Ein ReSpeaker, dessen Pins auf der linken Seite mit den Pins auf der linken Seite des Wio Terminal verbunden sind](../../../../../translated_images/de/wio-respeaker-wiring-2.329e1cbd306e754f.webp)

    > 💁 Wenn Ihre Jumperkabel zu einem Kabelband verbunden sind, lassen Sie sie zusammen – so können Sie leichter sicherstellen, dass alle Kabel in der richtigen Reihenfolge angeschlossen sind.

1. Wiederholen Sie den Vorgang mit den rechten GPIO-Buchsen des ReSpeaker und des Wio Terminal. Diese Kabel müssen um die bereits verlegten Kabel herumgeführt werden.

    ![Ein ReSpeaker, dessen Pins auf der rechten Seite mit den Pins auf der rechten Seite des Wio Terminal verbunden sind](../../../../../translated_images/de/wio-respeaker-wiring-3.75b0be447e2fa930.webp)

    ![Ein ReSpeaker, dessen Pins auf der rechten Seite mit den Pins auf der rechten Seite des Wio Terminal verbunden sind](../../../../../translated_images/de/wio-respeaker-wiring-4.aa9cd434d8779437.webp)

    > 💁 Wenn Ihre Jumperkabel zu einem Kabelband verbunden sind, teilen Sie sie in zwei Kabelbänder auf. Führen Sie jeweils eines an jeder Seite der vorhandenen Kabel entlang.

    > 💁 Sie können die Pins mit Klebeband zu einem Block zusammenhalten, damit sie beim Anschließen nicht herausrutschen.
    >
    > ![Mit Klebeband fixierte Pins](../../../../../translated_images/de/wio-respeaker-wiring-5.af117c20acf622f3.webp)

1. Sie müssen einen Lautsprecher anschließen.

    * Wenn Sie einen Lautsprecher mit JST-Kabel verwenden, schließen Sie ihn an den JST-Anschluss des ReSpeaker an.

      ![Ein Lautsprecher, der über ein JST-Kabel mit dem ReSpeaker verbunden ist](../../../../../translated_images/de/respeaker-jst-speaker.a441d177809df945.webp)

    * Wenn Sie einen Lautsprecher mit 3,5-mm-Klinkenstecker oder Kopfhörer verwenden, stecken Sie diese in die 3,5-mm-Klinkenbuchse.

      ![Ein Lautsprecher, der über die 3,5-mm-Klinkenbuchse mit dem ReSpeaker verbunden ist](../../../../../translated_images/de/respeaker-35mm-speaker.ad79ef4f128c7751.webp)

### Aufgabe – SD-Karte einrichten

1. Schließen Sie die SD-Karte an Ihren Computer an. Verwenden Sie dazu ein externes Lesegerät, falls Ihr Computer keinen SD-Kartensteckplatz hat.

1. Formatieren Sie die SD-Karte mit dem entsprechenden Tool auf Ihrem Computer und achten Sie darauf, das Dateisystem FAT32 oder exFAT zu verwenden.

1. Stecken Sie die SD-Karte in den SD-Kartensteckplatz auf der linken Seite des Wio Terminal, direkt unterhalb der Ein-/Aus-Taste. Schieben Sie die Karte ganz hinein, bis sie einrastet. Möglicherweise benötigen Sie ein dünnes Werkzeug oder eine andere SD-Karte, um sie ganz hineinzuschieben.

    ![Einstecken der SD-Karte in den SD-Kartensteckplatz unterhalb des Ein-/Ausschalters](../../../../../translated_images/de/wio-sd-card.acdcbe322fa4ee7f.webp)

    > 💁 Zum Auswerfen der SD-Karte müssen Sie sie leicht hineindrücken; anschließend wird sie ausgeworfen. Dafür benötigen Sie ein dünnes Werkzeug, zum Beispiel einen Schlitzschraubendreher oder eine andere SD-Karte.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Haftungsausschluss**:
Dieses Dokument wurde mit dem KI-Übersetzungsdienst [Co-op Translator](https://github.com/Azure/co-op-translator) übersetzt. Obwohl wir uns um Genauigkeit bemühen, beachten Sie bitte, dass automatisierte Übersetzungen Fehler oder Ungenauigkeiten enthalten können. Das Originaldokument in seiner Ursprungssprache gilt als maßgebliche Quelle. Bei kritischen Informationen wird eine professionelle menschliche Übersetzung empfohlen. Wir übernehmen keine Haftung für Missverständnisse oder Fehlinterpretationen, die aus der Verwendung dieser Übersetzung entstehen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->