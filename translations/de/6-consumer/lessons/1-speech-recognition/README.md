# Spracherkennung mit einem IoT-Gerät

![Ein Sketchnote-Überblick über diese Lektion](../../../../../translated_images/de/lesson-21.e34de51354d6606f.webp)

> Sketchnote von [Nitya Narasimhan](https://github.com/nitya). Klicke auf das Bild, um eine größere Version anzusehen.

Dieses Video gibt einen Überblick über den Azure-Sprachdienst, ein Thema, das in dieser Lektion behandelt wird:

[![Erste Schritte mit deiner Speech-Ressource in Cognitive Services von Microsoft Azure](https://img.youtube.com/vi/iW0Fw0l3mrA/0.jpg)](https://www.youtube.com/watch?v=iW0Fw0l3mrA)

> 🎥 Klicke auf das Bild oben, um ein Video anzusehen

## Quiz vor der Lektion

[Quiz vor der Lektion](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/41)

## Einführung

'Alexa, stelle einen Timer auf 12 Minuten'

'Alexa, Timerstatus'

'Alexa, stelle einen Timer auf 8 Minuten mit dem Namen Brokkoli dämpfen'

Intelligente Geräte sind immer weiter verbreitet. Nicht nur als intelligente Lautsprecher wie HomePods, Echos und Google Homes, sondern auch integriert in unsere Telefone und Uhren sowie sogar in Lampen und Thermostate.

> 💁 Ich habe mindestens 19 Geräte mit Sprachassistenten bei mir zu Hause – und das sind nur die, von denen ich weiß!

Die Sprachsteuerung verbessert die Barrierefreiheit, indem sie Menschen mit eingeschränkter Bewegungsfähigkeit die Interaktion mit Geräten ermöglicht. Das gilt sowohl für dauerhafte Behinderungen, etwa wenn jemand ohne Arme geboren wurde, als auch für vorübergehende Einschränkungen, etwa gebrochene Arme oder wenn man die Hände voll mit Einkäufen oder kleinen Kindern hat. Unser Zuhause mit der Stimme statt mit den Händen steuern zu können, eröffnet ganz neue Möglichkeiten. „Hey Siri, schließ mein Garagentor“, zu rufen, während man gerade ein Baby wickelt und ein ungestümes Kleinkind im Zaum hält, kann den Alltag ein wenig, aber wirksam erleichtern.

Eine der beliebtesten Anwendungen für Sprachassistenten ist das Einstellen von Timern, insbesondere von Küchentimern. Mehrere Timer allein mit der Stimme einstellen zu können, ist eine große Hilfe in der Küche – man muss nicht mit dem Teigkneten oder Suppenumrühren aufhören und sich auch keine Knödelfüllung von den Händen waschen, um einen herkömmlichen Timer zu bedienen.

In dieser Lektion lernst du, wie du Spracherkennung in IoT-Geräte integrierst. Du erfährst mehr über Mikrofone als Sensoren, darüber, wie du mit einem an ein IoT-Gerät angeschlossenen Mikrofon Audio aufnimmst und wie du mithilfe von KI das Gehörte in Text umwandelst. Im weiteren Verlauf dieses Projekts baust du einen intelligenten Küchentimer, der Timer per Sprachsteuerung in mehreren Sprachen einstellen kann.

In dieser Lektion behandeln wir:

* [Mikrofone](#microphones)
* [Audio mit deinem IoT-Gerät aufnehmen](#capture-audio-from-your-iot-device)
* [Sprache zu Text](#speech-to-text)
* [Sprache in Text umwandeln](#convert-speech-to-text)

## Mikrofone

Mikrofone sind analoge Sensoren, die Schallwellen in elektrische Signale umwandeln. Luftschwingungen versetzen Bauteile im Mikrofon in minimale Bewegung, wodurch sich die elektrischen Signale geringfügig verändern. Diese Veränderungen werden anschließend verstärkt, um ein elektrisches Ausgangssignal zu erzeugen.

### Mikrofontypen

Es gibt verschiedene Mikrofontypen:

* Dynamisch – Dynamische Mikrofone haben einen Magneten, der an einer beweglichen Membran befestigt ist. Diese bewegt sich in einer Drahtspule und erzeugt dadurch elektrischen Strom. Bei den meisten Lautsprechern läuft es genau umgekehrt: Ein elektrischer Strom bewegt einen Magneten in einer Drahtspule, wodurch sich eine Membran bewegt und Schall erzeugt. Deshalb können Lautsprecher als dynamische Mikrofone und dynamische Mikrofone als Lautsprecher verwendet werden. In Geräten wie Gegensprechanlagen, bei denen ein Benutzer entweder zuhört oder spricht, aber nicht beides gleichzeitig, kann dasselbe Gerät sowohl als Lautsprecher als auch als Mikrofon dienen.

    Dynamische Mikrofone benötigen keinen Strom, um zu funktionieren; das elektrische Signal wird vollständig im Mikrofon erzeugt.

    ![Patti Smith singt in ein Shure SM58 (dynamisches Nierenmikrofon) Mikrofon](../../../../../translated_images/de/dynamic-mic.8babac890a2d80df.webp)

* Bändchen – Bändchenmikrofone ähneln dynamischen Mikrofonen, haben jedoch anstelle einer Membran ein Metallbändchen. Dieses Bändchen bewegt sich in einem Magnetfeld und erzeugt dabei elektrischen Strom. Wie dynamische Mikrofone benötigen auch Bändchenmikrofone keinen Strom, um zu funktionieren.

    ![Der amerikanische Schauspieler Edmund Lowe steht vor einem Radiomikrofon (beschriftet mit (NBC) Blue Network), mit Manuskript in der Hand, 1942](../../../../../translated_images/de/ribbon-mic.eacc8e092c7441ca.webp)

* Kondensator – Kondensatormikrofone haben eine dünne Metallmembran und eine feste Metallrückplatte. Beide werden elektrisch geladen. Wenn die Membran schwingt, ändert sich die elektrische Ladung zwischen den Platten und erzeugt ein Signal. Kondensatormikrofone benötigen Strom, der als *Phantomspeisung*.

    ![Kleinmembran-Kondensatormikrofon C451B von AKG Acoustics](../../../../../translated_images/de/condenser-mic.6f6ed5b76ca19e0e.webp)

* MEMS – Mikrofone mit mikroelektromechanischen Systemen, kurz MEMS, sind Mikrofone auf einem Chip. Sie besitzen eine druckempfindliche Membran, die in einen Siliziumchip geätzt ist, und funktionieren ähnlich wie ein Kondensatormikrofon. Diese Mikrofone können winzig klein sein und in Schaltungen integriert werden.

    ![Ein MEMS-Mikrofon auf einer Leiterplatte](../../../../../translated_images/de/mems-microphone.80574019e1f5e4d9.webp)

    Im Bild oben ist der mit **LEFT** beschriftete Chip ein MEMS-Mikrofon mit einer winzigen Membran, die weniger als einen Millimeter breit ist.

✅ Recherchiere: Welche Mikrofone in deiner Nähe sind in deinem Computer, Telefon, Headset oder anderen Geräten verbaut? Um welche Mikrofontypen handelt es sich?

### Digitales Audio

Audio ist ein analoges Signal mit sehr fein abgestuften Informationen. Um dieses Signal in digitale Daten umzuwandeln, muss das Audio viele tausend Mal pro Sekunde abgetastet werden.

> 🎓 Bei der Abtastung wird das Audiosignal in einen digitalen Wert umgewandelt, der das Signal zu einem bestimmten Zeitpunkt darstellt.

![Ein Liniendiagramm mit einem Signal und diskreten Punkten in festen Abständen](../../../../../translated_images/de/sampling.6f4fadb3f2d9dfe7.webp)

Digitales Audio wird mithilfe der Pulscodemodulation (PCM) abgetastet. Bei PCM wird die Spannung des Signals erfasst und anhand einer festgelegten Auflösung der nächstliegende diskrete Wert ausgewählt.

> 💁 Du kannst dir PCM als die Sensorversion der Pulsweitenmodulation (PWM) vorstellen (PWM wurde bereits in [Lektion 3 des Einstiegsprojekts](../../../1-getting-started/lessons/3-sensors-and-actuators/README.md#pulse-width-modulation))behandelt. Bei PCM wird ein analoges Signal in ein digitales umgewandelt, bei PWM ein digitales Signal in ein analoges.

Die meisten Musikstreamingdienste bieten beispielsweise Audio mit 16 oder 24 Bit an. Das bedeutet, dass sie die Spannung in einen Wert umwandeln, der in eine 16-Bit- oder 24-Bit-Ganzzahl passt. Bei 16-Bit-Audio liegt der Wert zwischen -32.768 und 32.767, bei 24-Bit-Audio zwischen −8.388.608 und 8.388.607. Je mehr Bits verwendet werden, desto näher liegt die Abtastung an dem, was unsere Ohren tatsächlich hören.

> 💁 Vielleicht hast du schon von 8-Bit-Audio gehört, das oft als LoFi bezeichnet wird. Dabei wird Audio mit nur 8 Bit abgetastet, also mit Werten von -128 bis 127. Der erste Computerton war aufgrund von Hardwarebeschränkungen auf 8 Bit begrenzt. Deshalb kommt diese Technik häufig in Retrospielen vor.

Diese Abtastungen erfolgen viele tausend Mal pro Sekunde. Die klar definierten Abtastraten werden in kHz gemessen, also in (Tausenden von Messungen pro Sekunde). Musikstreamingdienste verwenden für die meisten Audiodaten 48 kHz, aber manche verlustfreien Audiodaten werden mit bis zu 96 kHz oder sogar 192 kHz abgetastet. Je höher die Abtastrate ist, desto näher kommt das Audio – bis zu einem gewissen Punkt – dem Original. Es ist umstritten, ob Menschen oberhalb von 48 kHz einen Unterschied hören können.

✅ Recherchiere: Welche Abtastrate und Bittiefe verwendet dein Musikstreamingdienst, falls du einen nutzt? Falls du CDs verwendest: Welche Abtastrate und Bittiefe hat CD-Audio?

Es gibt verschiedene Formate für Audiodaten. Wahrscheinlich hast du schon von MP3-Dateien gehört – komprimierten Audiodaten, die kleiner gemacht werden, ohne an Qualität zu verlieren. Unkomprimiertes Audio wird häufig als WAV-Datei gespeichert. Diese enthält einen 44 Byte großen Header, auf den rohe Audiodaten folgen. Der Header enthält beispielsweise Informationen wie die Abtastrate (zum Beispiel 16000 für 16 kHz) und die Abtasttiefe (16 für 16 Bit)sowie die Anzahl der Kanäle. Auf den Header folgen in der WAV-Datei die rohen Audiodaten.

> 🎓 Die Anzahl der Kanäle gibt an, aus wie vielen verschiedenen Audiostreams das Audio besteht. Bei Stereo-Audio mit linkem und rechtem Kanal gibt es beispielsweise zwei Kanäle. Bei 7.1-Surround-Sound für ein Heimkinosystem sind es acht.

### Größe von Audiodaten

Audiodaten sind relativ groß. Bei der Aufnahme von unkomprimiertem Audio mit 16 Bit und 16 kHz (einer für Sprach-zu-Text-Modelle ausreichend guten Rate)fallen beispielsweise pro Sekunde Audio 32 KB Daten an:

* 16 Bit entsprechen 2 Byte pro Abtastwert (1 Byte besteht aus 8 Bit).
* 16 kHz entsprechen 16.000 Abtastwerten pro Sekunde.
* 16.000 × 2 Byte = 32.000 Byte pro Sekunde.

Das klingt nach einer kleinen Datenmenge, kann aber für einen Mikrocontroller mit begrenztem Speicher sehr viel sein. Das Wio Terminal verfügt beispielsweise über 192 KB Speicher, in dem auch Programmcode und Variablen abgelegt werden müssen. Selbst wenn dein Programmcode winzig wäre, könntest du nicht mehr als 5 Sekunden Audio aufnehmen.

Mikrocontroller können auf zusätzlichen Speicher wie SD-Karten oder Flash-Speicher zugreifen. Wenn du ein IoT-Gerät baust, das Audio aufnimmt, musst du sicherstellen, dass zusätzlicher Speicher vorhanden ist und dass dein Code das vom Mikrofon aufgenommene Audio direkt dort ablegt. Beim Senden an die Cloud solltest du die Daten aus dem Speicher in die Webanfrage streamen. So vermeidest du, dass der Speicher ausgeht, weil du versuchst, den gesamten Audioblock auf einmal im Arbeitsspeicher zu halten.

## Audio mit deinem IoT-Gerät aufnehmen

Du kannst ein Mikrofon an dein IoT-Gerät anschließen, um Audio aufzunehmen, das anschließend in Text umgewandelt werden kann. Du kannst auch Lautsprecher anschließen, um Audio auszugeben. In späteren Lektionen werden diese für akustische Rückmeldungen verwendet. Es ist jedoch hilfreich, die Lautsprecher schon jetzt einzurichten, um das Mikrofon zu testen.

### Aufgabe – Mikrofon und Lautsprecher einrichten

Folge der passenden Anleitung, um das Mikrofon und die Lautsprecher für dein IoT-Gerät einzurichten:

* [Arduino – Wio Terminal](wio-terminal-microphone.md)
* [Einplatinencomputer – Raspberry Pi](pi-microphone.md)
* [Einplatinencomputer – virtuelles Gerät](virtual-device-microphone.md)

### Aufgabe – Audio aufnehmen

Folge der passenden Anleitung, um Audio mit deinem IoT-Gerät aufzunehmen:

* [Arduino – Wio Terminal](wio-terminal-audio.md)
* [Einplatinencomputer – Raspberry Pi](pi-audio.md)
* [Einplatinencomputer – virtuelles Gerät](virtual-device-audio.md)

## Sprache zu Text

Bei der Umwandlung von Sprache in Text, auch Spracherkennung genannt, wird KI verwendet, um Wörter in einem Audiosignal in Text umzuwandeln.

### Spracherkennungsmodelle

Um Sprache in Text umzuwandeln, werden Abtastwerte des Audiosignals gruppiert und einem Machine-Learning-Modell zugeführt, das auf einem rekurrenten neuronalen Netz (RNN)basiert. Diese Art von Machine-Learning-Modell kann frühere Daten verwenden, um Entscheidungen über neu eingehende Daten zu treffen. So könnte das RNN beispielsweise einen Audioblock als Laut „Hel“ erkennen. Wenn es einen weiteren Block erhält, den es als Laut „lo“ erkennt, kann es diesen mit dem vorherigen Laut kombinieren, feststellen, dass „Hello“ ein gültiges Wort ist, und dieses als Ergebnis auswählen.

ML-Modelle erwarten jedes Mal Daten derselben Größe. Der Bildklassifikator, den du in einer früheren Lektion erstellt hast, skaliert Bilder auf eine feste Größe und verarbeitet sie. Bei Sprachmodellen ist es genauso: Sie müssen Audioabschnitte fester Größe verarbeiten. Die Sprachmodelle müssen die Ergebnisse mehrerer Vorhersagen kombinieren können, um zu einer Antwort zu gelangen. So können sie beispielsweise zwischen „Hi“ und „Highway“ oder zwischen „flock“ und „floccinaucinihilipilification“ unterscheiden.

Sprachmodelle sind außerdem fortschrittlich genug, um den Kontext zu verstehen und erkannte Wörter zu korrigieren, während weitere Laute verarbeitet werden. Wenn du beispielsweise „I went to the shops to get two bananas and an apple too“ sagst, verwendest du drei Wörter, die gleich klingen, aber unterschiedlich geschrieben werden: to, two und too. Sprachmodelle können den Kontext verstehen und die passende Schreibweise des Wortes verwenden.

> 💁 Bei manchen Sprachdiensten lässt sich die Erkennung anpassen, damit sie in lauten Umgebungen wie Fabriken oder mit branchenspezifischen Wörtern wie chemischen Bezeichnungen besser funktioniert. Diese Anpassungen werden anhand von Beispielaudio und einer Transkription trainiert. Dabei kommt Transfer Learning zum Einsatz – genauso wie beim Training eines Bildklassifikators mit nur wenigen Bildern in einer früheren Lektion.

### Datenschutz

Bei der Verwendung von Sprache-zu-Text in einem IoT-Gerät für Verbraucher ist Datenschutz äußerst wichtig. Diese Geräte hören ständig Audio ab. Als Verbraucher möchtest du daher nicht, dass alles, was du sagst, an die Cloud gesendet und in Text umgewandelt wird. Das verbraucht nicht nur viel Internetbandbreite, sondern wirft auch erhebliche Datenschutzfragen auf – insbesondere, wenn manche Hersteller intelligenter Geräte zufällig ausgewählte Audioaufnahmen an [Menschen schicken, die sie mit dem erzeugten Text abgleichen, um das Modell zu verbessern](https://www.theverge.com/2019/4/10/18305378/amazon-alexa-ai-voice-assistant-annotation-listen-private-recordings).

Du möchtest, dass dein intelligentes Gerät Audio nur dann zur Verarbeitung an die Cloud sendet, wenn du es verwendest, und nicht einfach alles, was es zu Hause hört – denn dazu könnten private Besprechungen oder intime Gespräche gehören. Die meisten intelligenten Geräte funktionieren mit einem *Aktivierungswort*, also einer Schlüsselphrase wie „Alexa“, „Hey Siri“ oder „OK Google“, die das Gerät „aufweckt“. Anschließend hört es dir zu, bis es eine Sprechpause erkennt, die darauf hinweist, dass du nicht mehr mit dem Gerät sprichst.

> 🎓 Die Wake-Word-Erkennung wird auch bezeichnet als *Schlüsselworterkennung* oder *Keyword-Erkennung*.

Diese Wake-Words werden auf dem Gerät erkannt, nicht in der Cloud. Diese intelligenten Geräte verfügen über kleine KI-Modelle, die auf dem Gerät laufen und auf das Wake-Word hören. Sobald es erkannt wird, beginnt das Gerät, Audio zur Erkennung an die Cloud zu streamen. Diese Modelle sind hochspezialisiert und hören nur auf das Wake-Word.

> 💁 Einige Technologieunternehmen verbessern den Datenschutz ihrer Geräte und führen einen Teil der Sprach-zu-Text-Umwandlung direkt auf dem Gerät durch. Apple hat angekündigt, dass die Sprach-zu-Text-Umwandlung im Rahmen der Updates für iOS und macOS im Jahr 2021 direkt auf dem Gerät unterstützt wird und viele Anfragen ohne Nutzung der Cloud verarbeitet werden können. Möglich machen das leistungsstarke Prozessoren in den Geräten, auf denen ML-Modelle ausgeführt werden können.

✅ Was denkst du über die Auswirkungen auf Datenschutz und Ethik, wenn das an die Cloud gesendete Audio gespeichert wird? Sollte dieses Audio gespeichert werden und wenn ja, wie? Denkst du, dass die Verwendung von Aufnahmen zur Strafverfolgung ein guter Kompromiss für den Verlust der Privatsphäre ist?

Bei der Wake-Word-Erkennung kommt in der Regel eine Technik namens TinyML zum Einsatz. Dabei werden ML-Modelle so umgewandelt, dass sie auf Mikrocontrollern ausgeführt werden können. Diese Modelle sind klein und verbrauchen nur sehr wenig Energie.

Um die Komplexität des Trainings und der Verwendung eines Wake-Word-Modells zu vermeiden, wird der intelligente Timer, den du in dieser Lektion entwickelst, über eine Taste die Spracherkennung einschalten.

> 💁 Wenn du versuchen möchtest, ein Wake-Word-Erkennungsmodell für das Wio Terminal oder den Raspberry Pi zu erstellen, sieh dir dieses Tutorial an: [Mit deiner Stimme interagieren – Tutorial von Edge Impulse](https://docs.edgeimpulse.com/docs/responding-to-your-voice). Wenn du dafür deinen Computer verwenden möchtest, kannst du mit dem [Schnellstart „Erste Schritte mit Custom Keyword“ in der Microsoft-Dokumentation](https://docs.microsoft.com/azure/cognitive-services/speech-service/keyword-recognition-overview?WT.mc_id=academic-17441-jabenn).

## Sprache in Text umwandeln

![Logo der Sprachdienste](../../../../../translated_images/de/azure-speech-logo.a1f08c4befb0159f.webp)

Wie bei der Bildklassifizierung in einem früheren Projekt gibt es vorgefertigte KI-Dienste, die Audiodateien mit Sprache entgegennehmen und in Text umwandeln können. Ein solcher Dienst ist der Speech Service, ein Bestandteil der Cognitive Services. Dabei handelt es sich um vorgefertigte KI-Dienste, die du in deinen Apps verwenden kannst.

### Aufgabe – eine Speech-KI-Ressource konfigurieren

1. Erstelle für dieses Projekt eine Ressourcengruppe mit dem Namen `smart-timer`

1. Verwende den folgenden Befehl, um eine kostenlose Speech-Ressource zu erstellen:

    ```sh
    az cognitiveservices account create --name smart-timer \
                                        --resource-group smart-timer \
                                        --kind SpeechServices \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    Ersetze `<location>` durch den Standort, den du beim Erstellen der Ressourcengruppe verwendet hast.

1. Du benötigst einen API-Schlüssel, um über deinen Code auf die Speech-Ressource zuzugreifen. Führe den folgenden Befehl aus, um den Schlüssel abzurufen:

    ```sh
    az cognitiveservices account keys list --name smart-timer \
                                           --resource-group smart-timer \
                                           --output table
    ```

    Kopiere einen der Schlüssel.

### Aufgabe – Sprache in Text umwandeln

Folge der passenden Anleitung, um Sprache auf deinem IoT-Gerät in Text umzuwandeln:

* [Arduino – Wio Terminal](wio-terminal-speech-to-text.md)
* [Einplatinencomputer – Raspberry Pi](pi-speech-to-text.md)
* [Einplatinencomputer – virtuelles Gerät](virtual-device-speech-to-text.md)

---

## 🚀 Herausforderung

Spracherkennung gibt es schon lange und sie wird kontinuierlich verbessert. Recherchiere die aktuellen Möglichkeiten und vergleiche, wie sie sich im Laufe der Zeit entwickelt haben. Berücksichtige dabei auch, wie genau maschinelle Transkriptionen im Vergleich zu menschlichen sind.

Was glaubst du, wie wird sich die Spracherkennung in Zukunft entwickeln?

## Quiz nach der Lektion

[Quiz nach der Lektion](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/42)

## Wiederholung und Selbststudium

* Lies mehr über die verschiedenen Mikrofontypen und ihre Funktionsweise im Artikel [„Was ist der Unterschied zwischen dynamischen und Kondensatormikrofonen?“ auf Musician's HQ](https://musicianshq.com/whats-the-difference-between-dynamic-and-condenser-microphones/).
* Lies mehr über den Speech Service der Cognitive Services in der [Dokumentation zum Speech Service auf Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/?WT.mc_id=academic-17441-jabenn)
* Lies mehr über Keyword Spotting in der [Dokumentation zur Keyword-Erkennung auf Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/keyword-recognition-overview?WT.mc_id=academic-17441-jabenn)

## Aufgabe

[](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Haftungsausschluss**:
Dieses Dokument wurde mit dem KI-Übersetzungsdienst [Co-op Translator](https://github.com/Azure/co-op-translator) übersetzt. Obwohl wir uns um Genauigkeit bemühen, beachten Sie bitte, dass automatisierte Übersetzungen Fehler oder Ungenauigkeiten enthalten können. Das Originaldokument in seiner Ursprungssprache gilt als maßgebliche Quelle. Bei kritischen Informationen wird eine professionelle menschliche Übersetzung empfohlen. Wir übernehmen keine Haftung für Missverständnisse oder Fehlinterpretationen, die aus der Verwendung dieser Übersetzung entstehen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->