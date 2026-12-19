# Einen Timer einstellen und Sprachausgabe bereitstellen

![Eine Sketchnote-Übersicht dieser Lektion](../../../../../translated_images/de/lesson-23.f38483e1d4df4828.webp)

> Sketchnote von [Nitya Narasimhan](https://github.com/nitya). Klicke auf das Bild, um eine größere Version zu sehen.

## Quiz vor der Lektion

[Quiz vor der Lektion](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/45)

## Einführung

Intelligente Assistenten sind keine Einweg-Kommunikationsgeräte. Du sprichst mit ihnen und sie antworten:

„Alexa, stelle einen Timer auf 3 Minuten“

„Okay, dein Timer ist auf 3 Minuten eingestellt“

In den letzten 2 Lektionen hast du gelernt, Sprache in Text umzuwandeln und anschließend aus diesem Text eine Timer-Anfrage zu extrahieren. In dieser Lektion lernst du, den Timer auf dem IoT-Gerät einzustellen, dem Benutzer mit gesprochenen Worten zu bestätigen, dass der Timer eingestellt ist, und ihn zu benachrichtigen, wenn der Timer abgelaufen ist.

In dieser Lektion behandeln wir:

* [Text-to-Speech](#text-to-speech)
* [Den Timer einstellen](#set-the-timer)
* [Text in Sprache umwandeln](#convert-text-to-speech)

## Text-to-Speech

Text-to-Speech ist, wie der Name schon sagt, der Vorgang, Text in Audio umzuwandeln, das den Text als gesprochene Worte enthält. Das Grundprinzip besteht darin, die Wörter im Text in ihre einzelnen Laute zu zerlegen, (bekannt als Phoneme), und Audio für diese Laute zusammenzufügen – entweder mithilfe vorab aufgezeichneter Audiodaten oder mithilfe von Audio, das durch KI-Modelle erzeugt wurde.

![Die drei Phasen typischer Text-to-Speech-Systeme](../../../../../translated_images/de/tts-overview.193843cf3f5ee09f.webp)

Text-to-Speech-Systeme haben typischerweise 3 Phasen:

* Textanalyse
* Sprachliche Analyse
* Wellenformerzeugung

### Textanalyse

Bei der Textanalyse wird der vorgegebene Text verarbeitet und in Wörter umgewandelt, die zur Sprachgenerierung verwendet werden können. Wenn du beispielsweise „Hello world“ umwandelst, ist keine Textanalyse erforderlich: Die beiden Wörter können direkt in Sprache umgewandelt werden. Bei „1234“ hingegen muss die Zahl je nach Kontext entweder in die Wörter „One thousand, two hundred thirty four“ oder „One, two, three, four“ umgewandelt werden. Bei „I have 1234 apples“ lautet die gesprochene Form „One thousand, two hundred thirty four“, bei „The child counted 1234“ hingegen „One, two, three, four“.

Die entstehenden Wörter variieren nicht nur je nach Sprache, sondern auch je nach Sprachregion. Im amerikanischen Englisch heißt 120 beispielsweise „One hundred twenty“, im britischen Englisch dagegen „One hundred and twenty“ – dort wird nach „hundred“ ein „and“ verwendet.

✅ Weitere Beispiele, die eine Textanalyse erfordern, sind „in“ als Kurzform für „inch“ und „st“ als Kurzform für „saint“ und „street“. Fallen dir in deiner Sprache weitere Wörter ein, deren Bedeutung ohne Kontext mehrdeutig ist?

Sobald die Wörter festgelegt sind, werden sie zur sprachlichen Analyse weitergeleitet.

### Sprachliche Analyse

Bei der sprachlichen Analyse werden die Wörter in Phoneme zerlegt. Phoneme hängen nicht nur von den verwendeten Buchstaben ab, sondern auch von den anderen Buchstaben im Wort. Im Englischen klingt beispielsweise das „a“ in „car“ anders als in „care“. Im Englischen gibt es 44 verschiedene Phoneme für die 26 Buchstaben des Alphabets. Einige Buchstaben teilen sich Phoneme, etwa den gleichen Laut am Anfang von „circle“ und „serpent“.

✅ Recherchiere: Welche Phoneme gibt es in deiner Sprache?

Nachdem die Wörter in Phoneme umgewandelt wurden, benötigen diese zusätzliche Informationen zur Intonation. Dabei werden Tonhöhe oder Dauer je nach Kontext angepasst. Im Englischen kann eine ansteigende Tonhöhe beispielsweise einen Satz in eine Frage verwandeln: Eine höhere Tonlage beim letzten Wort deutet auf eine Frage hin.

Zum Beispiel ist der Satz „You have an apple“ eine Aussage, dass du einen Apfel hast. Steigt die Tonhöhe am Ende beim Wort „apple“ an, wird daraus die Frage „You have an apple?“, also die Frage, ob du einen Apfel hast. Die sprachliche Analyse muss das Fragezeichen am Ende berücksichtigen, um die Tonhöhe anzuheben.

Sobald die Phoneme erzeugt wurden, können sie zur Wellenformerzeugung weitergeleitet werden, um die Audioausgabe zu erzeugen.

### Wellenformerzeugung

Bei den ersten elektronischen Text-to-Speech-Systemen wurde für jedes Phonem eine einzelne Audioaufnahme verwendet. Dadurch klangen die Stimmen sehr monoton und roboterhaft. Die sprachliche Analyse erzeugte Phoneme, die dann aus einer Lautdatenbank geladen und zu Audio zusammengesetzt wurden.

✅ Recherchiere: Suche nach Audioaufnahmen früher Sprachsynthesesysteme. Vergleiche sie mit moderner Sprachsynthese, etwa der in intelligenten Assistenten verwendeten.

Bei der moderneren Wellenformerzeugung kommen ML-Modelle zum Einsatz, die mit Deep Learning erstellt wurden (sehr große neuronale Netze, die ähnlich wie Neuronen im Gehirn funktionieren,) um natürlichere Stimmen zu erzeugen, die sich kaum von menschlichen Stimmen unterscheiden lassen.

> 💁 Einige dieser ML-Modelle lassen sich mithilfe von Transfer Learning so nachtrainieren, dass sie wie echte Menschen klingen. Daher ist die Verwendung der Stimme als Sicherheitssystem – etwas, das Banken zunehmend ausprobieren – keine gute Idee mehr: Jeder, der eine wenige Minuten lange Aufnahme deiner Stimme hat, kann sich als du ausgeben.

Diese großen ML-Modelle werden darauf trainiert, alle drei Schritte zu End-to-End-Sprachsynthesizern zusammenzuführen.

## Den Timer einstellen

Um den Timer einzustellen, muss dein IoT-Gerät den REST-Endpunkt aufrufen, den du mit serverlosem Code erstellt hast, und anschließend die zurückgegebene Anzahl an Sekunden zum Einstellen eines Timers verwenden.

### Aufgabe – Die serverlose Funktion aufrufen, um die Timerdauer abzurufen

Folge der passenden Anleitung, um den REST-Endpunkt von deinem IoT-Gerät aus aufzurufen und einen Timer auf die gewünschte Dauer einzustellen:

* [Arduino – Wio Terminal](wio-terminal-set-timer.md)
* [Einplatinencomputer – Raspberry Pi/virtuelles IoT-Gerät](single-board-computer-set-timer.md)

## Text in Sprache umwandeln

Derselbe Sprachdienst, den du zur Umwandlung von Sprache in Text verwendet hast, kann auch Text wieder in Sprache umwandeln. Diese Sprache kann über einen Lautsprecher deines IoT-Geräts wiedergegeben werden. Der umzuwandelnde Text wird zusammen mit dem gewünschten Audiotyp an den Sprachdienst gesendet, (zum Beispiel der Abtastrate,)und es werden Binärdaten mit dem Audio zurückgegeben.

Wenn du diese Anfrage sendest, verwendest du dazu *Speech Synthesis Markup Language* (SSML), eine XML-basierte Auszeichnungssprache für Sprachsyntheseanwendungen. Damit werden nicht nur der umzuwandelnde Text und dessen Sprache festgelegt, sondern auch die zu verwendende Stimme. Außerdem lassen sich für einige oder alle Wörter im Text beispielsweise Sprechgeschwindigkeit, Lautstärke und Tonhöhe festlegen.

Dieses SSML-Beispiel definiert eine Anfrage, mit der der Text „Your 3 minute 5 second time has been set“ mithilfe einer britischen englischen Stimme namens `en-GB-MiaNeural`

```xml
<speak version='1.0' xml:lang='en-GB'>
    <voice xml:lang='en-GB' name='en-GB-MiaNeural'>
        Your 3 minute 5 second time has been set
    </voice>
</speak>
```

> 💁 Die meisten Text-to-Speech-Systeme bieten mehrere Stimmen für verschiedene Sprachen und passende Akzente, etwa eine britisch-englische Stimme mit englischem Akzent und eine neuseeländisch-englische Stimme mit neuseeländischem Akzent.

### Aufgabe – Text in Sprache umwandeln

Arbeite die passende Anleitung durch, um mit deinem IoT-Gerät Text in Sprache umzuwandeln:

* [Arduino – Wio Terminal](wio-terminal-text-to-speech.md)
* [Einplatinencomputer – Raspberry Pi](pi-text-to-speech.md)
* [Einplatinencomputer – virtuelles Gerät](virtual-device-text-to-speech.md)

---

## 🚀 Herausforderung

Mit SSML kannst du beeinflussen, wie Wörter gesprochen werden, zum Beispiel indem du bestimmte Wörter betonst, Pausen einfügst oder die Tonhöhe änderst. Probiere einige dieser Möglichkeiten aus, indem du von deinem IoT-Gerät verschiedene SSML-Anfragen sendest und die Ausgaben vergleichst. Mehr über SSML und darüber, wie sich die Aussprache von Wörtern ändern lässt, erfährst du in der [Speech Synthesis Markup Language (SSML) Spezifikation Version 1.1 des World Wide Web Consortiums](https://www.w3.org/TR/speech-synthesis11/).

## Quiz nach der Lektion

[Quiz nach der Lektion](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/46)

## Wiederholung und Selbststudium

* Lies mehr über Sprachsynthese auf der [Wikipedia-Seite zur Sprachsynthese](https://wikipedia.org/wiki/Speech_synthesis)
* Lies mehr darüber, wie Kriminelle Sprachsynthese zum Stehlen einsetzen, in dem [BBC-News-Artikel „Fake voices 'help cyber crooks steal cash'“](https://www.bbc.com/news/technology-48908736)
* Erfahre mehr über die Risiken synthetischer Versionen der Stimmen von Synchronsprecherinnen und -sprechern in dem Artikel [„this TikTok lawsuit is highlighting how AI is screwing over voice actors“ auf Vice](https://www.vice.com/en/article/z3xqwj/this-tiktok-lawsuit-is-highlighting-how-ai-is-screwing-over-voice-actors)

## Aufgabe

[Den Timer abbrechen](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Haftungsausschluss**:
Dieses Dokument wurde mit dem KI-Übersetzungsdienst [Co-op Translator](https://github.com/Azure/co-op-translator) übersetzt. Obwohl wir uns um Genauigkeit bemühen, beachten Sie bitte, dass automatisierte Übersetzungen Fehler oder Ungenauigkeiten enthalten können. Das Originaldokument in seiner Ursprungssprache gilt als maßgebliche Quelle. Bei kritischen Informationen wird eine professionelle menschliche Übersetzung empfohlen. Wir übernehmen keine Haftung für Missverständnisse oder Fehlinterpretationen, die aus der Verwendung dieser Übersetzung entstehen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->