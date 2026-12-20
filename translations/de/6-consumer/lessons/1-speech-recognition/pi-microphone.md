# Mikrofon und Lautsprecher konfigurieren – Raspberry Pi

In diesem Teil der Lektion fügst du deinem Raspberry Pi ein Mikrofon und Lautsprecher hinzu.

## Hardware

Der Raspberry Pi benötigt ein Mikrofon.

Der Pi hat kein eingebautes Mikrofon. Du musst ein externes Mikrofon anschließen. Dafür gibt es mehrere Möglichkeiten:

* USB-Mikrofon
* USB-Headset
* USB-Konferenzlautsprecher
* USB-Audioadapter und Mikrofon mit 3,5-mm-Klinkenstecker
* [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html)

> 💁 Bluetooth-Mikrofone werden nicht alle vom Raspberry Pi unterstützt. Wenn du also ein Bluetooth-Mikrofon oder -Headset hast, kann es zu Problemen beim Koppeln oder Aufnehmen von Audio kommen.

Raspberry Pis haben eine 3,5-mm-Kopfhörerbuchse. Daran kannst du Kopfhörer, ein Headset oder einen Lautsprecher anschließen. Außerdem kannst du Lautsprecher auf folgende Weise anschließen:

* HDMI-Audio über einen Monitor oder Fernseher
* USB-Lautsprecher
* USB-Headset
* USB-Konferenzlautsprecher
* [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html) mit einem angeschlossenen Lautsprecher, entweder an der 3,5-mm-Buchse oder am JST-Anschluss

## Mikrofon und Lautsprecher anschließen und konfigurieren

Das Mikrofon und die Lautsprecher müssen angeschlossen und konfiguriert werden.

### Aufgabe – Mikrofon anschließen und konfigurieren

1. Schließe das Mikrofon mit der passenden Methode an. Verbinde es beispielsweise mit einem der USB-Anschlüsse.

1. Wenn du den ReSpeaker 2-Mics Pi HAT verwendest, kannst du den Grove Base Hat entfernen und stattdessen den ReSpeaker Hat einsetzen.

    ![Ein Raspberry Pi mit einem ReSpeaker Hat](../../../../../translated_images/de/pi-respeaker-hat.f00fabe7dd039a93.webp)

    Du benötigst später in dieser Lektion eine Grove-Taste. In diesem Hat ist jedoch bereits eine eingebaut, daher wird der Grove Base Hat nicht benötigt.

    Sobald der Hat eingesetzt ist, musst du einige Treiber installieren. Beachte die [Seeed-Einstiegsanleitung](https://wiki.seeedstudio.com/ReSpeaker_2_Mics_Pi_HAT_Raspberry/#getting-started) für Anweisungen zur Treiberinstallation.

    > ⚠️ In der Anleitung wird `git` verwendet, um ein Repository zu klonen. Wenn `git` nicht auf deinem Pi installiert ist, kannst du es mit folgendem Befehl installieren:
    >
    > ```sh
    > sudo apt install git --yes
    > ```

1. Führe den folgenden Befehl in deinem Terminal aus – entweder direkt auf dem Pi oder über VS Code mit einer Remote-SSH-Sitzung –, um Informationen zum angeschlossenen Mikrofon anzuzeigen:

    ```sh
    arecord -l
    ```

    Es wird eine Liste der angeschlossenen Mikrofone angezeigt. Sie sieht etwa so aus:

    ```output
    pi@raspberrypi:~ $ arecord -l
    **** List of CAPTURE Hardware Devices ****
    card 1: M0 [eMeet M0], device 0: USB Audio [USB Audio]
      Subdevices: 1/1
      Subdevice #0: subdevice #0
    ```

    Wenn du nur ein Mikrofon angeschlossen hast, sollte nur ein Eintrag angezeigt werden. Die Konfiguration von Mikrofonen kann unter Linux knifflig sein. Daher ist es am einfachsten, nur ein Mikrofon zu verwenden und alle anderen abzuziehen.

    Note down the card number, as you will need this later. In the output above the card number is 1.

### Aufgabe – Lautsprecher anschließen und konfigurieren

1. Schließe die Lautsprecher mit der passenden Methode an.

1. Führe den folgenden Befehl in deinem Terminal aus – entweder direkt auf dem Pi oder über VS Code mit einer Remote-SSH-Sitzung –, um Informationen zu den angeschlossenen Lautsprechern anzuzeigen:

    ```sh
    aplay -l
    ```

    Es wird eine Liste der angeschlossenen Lautsprecher angezeigt. Sie sieht etwa so aus:

    ```output
    pi@raspberrypi:~ $ aplay -l
    **** List of PLAYBACK Hardware Devices ****
    card 0: Headphones [bcm2835 Headphones], device 0: bcm2835 Headphones [bcm2835 Headphones]
      Subdevices: 8/8
      Subdevice #0: subdevice #0
      Subdevice #1: subdevice #1
      Subdevice #2: subdevice #2
      Subdevice #3: subdevice #3
      Subdevice #4: subdevice #4
      Subdevice #5: subdevice #5
      Subdevice #6: subdevice #6
      Subdevice #7: subdevice #7
    card 1: M0 [eMeet M0], device 0: USB Audio [USB Audio]
      Subdevices: 1/1
      Subdevice #0: subdevice #0
    ```

    Du wirst immer `card 0: Headphones` sehen, da dies die eingebaute Kopfhörerbuchse ist. Wenn du weitere Lautsprecher angeschlossen hast, beispielsweise einen USB-Lautsprecher, wird dieser ebenfalls aufgeführt.

1. Wenn du einen zusätzlichen Lautsprecher verwendest und keinen Lautsprecher oder Kopfhörer an der eingebauten Kopfhörerbuchse angeschlossen hast, musst du ihn als Standardgerät konfigurieren. Führe dazu folgenden Befehl aus:

    ```sh
    sudo nano /usr/share/alsa/alsa.conf
    ```

    Dadurch wird eine Konfigurationsdatei in `nano`geöffnet, einem textbasierten Terminal-Editor. Scrolle mit den Pfeiltasten auf deiner Tastatur nach unten, bis du die folgende Zeile findest:

    ```output
    defaults.pcm.card 0
    ```

    Ändere den Wert von `0` in die Kartennummer der Karte, die du aus der Liste der Ausgabe des Aufrufs von `aplay -l`verwenden möchtest. In der obigen Ausgabe gibt es beispielsweise eine zweite Soundkarte mit dem Namen `card 1: M0 [eMeet M0], device 0: USB Audio [USB Audio]`und der Kartennummer 1. Um diese zu verwenden, würde ich die Zeile wie folgt ändern:

    ```output
    defaults.pcm.card 1
    ```

    Setze diesen Wert auf die passende Kartennummer. Mit den Pfeiltasten kannst du zur Zahl navigieren. Lösche dann die vorhandene Zahl und gib wie gewohnt die neue ein, wenn du Textdateien bearbeitest.

1. Speichere die Änderungen und schließe die Datei, indem du `Ctrl+x`drückst. Drücke `y` um die Datei zu speichern, und dann `return` um den Dateinamen auszuwählen.

### Aufgabe – Mikrofon und Lautsprecher testen

1. Führe den folgenden Befehl aus, um 5 Sekunden lang Audio über das Mikrofon aufzunehmen:

    ```sh
    arecord --format=S16_LE --duration=5 --rate=16000 --file-type=wav out.wav
    ```

    Während der Befehl ausgeführt wird, mach Geräusche ins Mikrofon, zum Beispiel indem du sprichst, singst, Beatbox machst, ein Instrument spielst oder was dir sonst einfällt.

1. Nach 5 Sekunden wird die Aufnahme beendet. Führe den folgenden Befehl aus, um die Aufnahme abzuspielen:

    ```sh
    aplay --format=S16_LE --rate=16000 out.wav
    ```

    Du hörst die Audioaufnahme über die Lautsprecher. Passe die Ausgabelautstärke der Lautsprecher bei Bedarf an.

1. Wenn du die Lautstärke des eingebauten Mikrofonanschlusses anpassen oder die Verstärkung des Mikrofons ändern möchtest, kannst du das Dienstprogramm `alsamixer` verwenden. Weitere Informationen zu diesem Dienstprogramm findest du auf der [Linux-alsamixer-Manpage](https://linux.die.net/man/1/alsamixer)

1. Wenn beim Abspielen der Audioaufnahme Fehler auftreten, überprüfe die Karte, die du als `defaults.pcm.card` in der `alsa.conf` Datei festgelegt hast.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Haftungsausschluss**:
Dieses Dokument wurde mit dem KI-Übersetzungsdienst [Co-op Translator](https://github.com/Azure/co-op-translator) übersetzt. Obwohl wir uns um Genauigkeit bemühen, beachten Sie bitte, dass automatisierte Übersetzungen Fehler oder Ungenauigkeiten enthalten können. Das Originaldokument in seiner Ursprungssprache gilt als maßgebliche Quelle. Bei kritischen Informationen wird eine professionelle menschliche Übersetzung empfohlen. Wir übernehmen keine Haftung für Missverständnisse oder Fehlinterpretationen, die aus der Verwendung dieser Übersetzung entstehen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->