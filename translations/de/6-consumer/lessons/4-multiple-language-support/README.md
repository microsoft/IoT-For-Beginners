# Mehrere Sprachen unterstützen

![Eine Sketchnote-Übersicht zu dieser Lektion](../../../../../translated_images/de/lesson-24.4246968ed058510a.webp)

> Sketchnote von [Nitya Narasimhan](https://github.com/nitya). Klicke auf das Bild, um eine größere Version anzusehen.

Dieses Video gibt einen Überblick über die Azure-Sprachdienste. Es behandelt die Umwandlung von Sprache in Text und von Text in Sprache aus früheren Lektionen sowie die Übersetzung von Sprache – ein Thema dieser Lektion:

[![Spracherkennung mit wenigen Zeilen Python von der Microsoft Build 2020](https://img.youtube.com/vi/h6xbpMPSGEA/0.jpg)](https://www.youtube.com/watch?v=h6xbpMPSGEA)

> 🎥 Klicke auf das Bild oben, um das Video anzusehen

## Quiz vor der Lektion

[Quiz vor der Lektion](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/47)

## Einführung

In den letzten drei Lektionen hast du gelernt, Sprache in Text, Sprache in Bedeutung und Text in Sprache umzuwandeln – all das mithilfe von KI. Ein weiterer Bereich der menschlichen Kommunikation, bei dem KI helfen kann, ist die Sprachübersetzung: die Umwandlung von einer Sprache in eine andere, beispielsweise von Englisch ins Französische.

In dieser Lektion lernst du, wie du mithilfe von KI Text übersetzen kannst, damit dein intelligenter Timer mit Nutzern in mehreren Sprachen interagieren kann.

In dieser Lektion behandeln wir:

* [Text übersetzen](#translate-text)
* [Übersetzungsdienste](#translation-services)
* [Eine Translator-Ressource erstellen](#create-a-translator-resource)
* [Mehrere Sprachen in Anwendungen mit Übersetzungen unterstützen](#support-multiple-languages-in-applications-with-translations)
* [Text mithilfe eines KI-Dienstes übersetzen](#translate-text-using-an-ai-service)

> 🗑 Dies ist die letzte Lektion in diesem Projekt. Vergiss also nach Abschluss dieser Lektion und der Aufgabe nicht, deine Cloud-Dienste zu bereinigen. Du benötigst die Dienste für die Aufgabe. Schließe diese also zuerst ab.
>
> Sieh dir bei Bedarf [die Anleitung zum Bereinigen deines Projekts](../../../clean-up.md) an, um zu erfahren, wie du dabei vorgehst.

## Text übersetzen

Die Textübersetzung ist ein Informatikproblem, das seit über 70 Jahren erforscht wird. Erst jetzt, dank Fortschritten bei KI und Rechenleistung, steht sie kurz davor, so weit gelöst zu sein, dass sie fast so gut ist wie die Übersetzung durch Menschen.

> 💁 Die Ursprünge reichen sogar noch weiter zurück, bis zu [Al-Kindi](https://wikipedia.org/wiki/Al-Kindi), einem arabischen Kryptografen des 9. Jahrhunderts, der Techniken für die Sprachübersetzung entwickelte

### Maschinelle Übersetzung

Die Textübersetzung begann als Technologie, die als maschinelle Übersetzung (MT)bekannt ist und zwischen verschiedenen Sprachpaaren übersetzen kann. MT funktioniert, indem Wörter einer Sprache durch Wörter einer anderen ersetzt werden. Zusätzlich kommen Techniken zum Einsatz, mit denen die passenden Übersetzungen für Wendungen oder Satzteile ausgewählt werden, wenn eine einfache Wort-für-Wort-Übersetzung keinen Sinn ergibt.

> 🎓 Wenn Übersetzer die Übersetzung zwischen einer Sprache und einer anderen unterstützen, spricht man von *Sprachpaaren*. Verschiedene Tools unterstützen unterschiedliche Sprachpaare, und diese Unterstützung ist möglicherweise nicht vollständig. Beispielsweise kann ein Übersetzer Englisch–Spanisch und Spanisch–Italienisch unterstützen, aber nicht Englisch–Italienisch.

Beispielsweise lässt sich „Hello world“ aus dem Englischen ins Französische übersetzen, indem man „Hello“ durch „Bonjour“ und „world“ durch „le monde“ ersetzt. So erhält man die korrekte Übersetzung „Bonjour le monde“.

Ersetzungen funktionieren nicht, wenn verschiedene Sprachen unterschiedliche Ausdrucksweisen für dasselbe verwenden. Beispielsweise wird der englische Satz „My name is Jim“ auf Französisch mit „Je m'appelle Jim“ übersetzt – wörtlich „Ich nenne mich Jim“. „Je“ bedeutet auf Französisch „ich“, „moi“ bedeutet „mich“, wird aber mit dem Verb verschmolzen, da dieses mit einem Vokal beginnt, und wird so zu „m'“. „Appelle“ bedeutet „nennen“, und „Jim“ wird nicht übersetzt, da es ein Name und kein übersetzbares Wort ist. Auch die Wortstellung wird zum Problem: Eine einfache Ersetzung von „Je m'appelle Jim“ ergibt „Ich mich nenne Jim“ – eine andere Wortstellung als im Englischen.

> 💁 Manche Wörter werden nie übersetzt – mein Name ist Jim, unabhängig davon, in welcher Sprache man mich vorstellt. Bei Übersetzungen in Sprachen, die andere Alphabete oder andere Buchstaben für bestimmte Laute verwenden, können Wörter *transliteriert werden*, Das heißt, es werden Buchstaben oder Schriftzeichen ausgewählt, deren Klang dem des ursprünglichen Wortes entspricht.

Auch Redewendungen sind ein Problem bei der Übersetzung. Dabei handelt es sich um Ausdrücke, deren bekannte Bedeutung sich von einer wörtlichen Auslegung unterscheidet. Beispielsweise bedeutet die englische Redewendung „I've got ants in my pants“ nicht, dass man tatsächlich Ameisen in der Kleidung hat, sondern dass man unruhig ist. Eine Übersetzung ins Deutsche würde die Zuhörer verwirren, denn die deutsche Version wäre „Ich habe Hummeln im Hintern“.

> 💁 Unterschiedliche Regionen bringen weitere Komplexitäten mit sich. Bei der Redewendung „ants in your pants“ bezeichnet „pants“ im amerikanischen Englisch Oberbekleidung, im britischen Englisch hingegen Unterwäsche.

✅ Wenn du mehrere Sprachen sprichst, überlege dir einige Ausdrücke, die sich nicht direkt übersetzen lassen

Maschinelle Übersetzungssysteme beruhen auf umfangreichen Regeldatenbanken, die beschreiben, wie bestimmte Wendungen und Redewendungen zu übersetzen sind. Dazu kommen statistische Verfahren, mit denen aus möglichen Optionen die passenden Übersetzungen ausgewählt werden. Diese statistischen Verfahren nutzen riesige Datenbanken mit von Menschen in mehrere Sprachen übersetzten Texten, um die wahrscheinlichste Übersetzung zu ermitteln. Diese Technik wird als *statistische maschinelle Übersetzung*. Einige dieser Systeme verwenden Zwischendarstellungen der Sprache. Dadurch kann eine Sprache zunächst in die Zwischensprache und anschließend von dort in eine andere Sprache übersetzt werden. Auf diese Weise müssen beim Hinzufügen weiterer Sprachen nur Übersetzungen zur und aus der Zwischensprache ergänzt werden, nicht aber Übersetzungen zwischen allen anderen Sprachen.

### Neuronale Übersetzung

Bei der neuronalen Übersetzung wird die Leistungsfähigkeit von KI genutzt, um typischerweise ganze Sätze mit einem einzigen Modell zu übersetzen. Diese Modelle werden anhand riesiger Datensätze trainiert, die von Menschen übersetzt wurden, etwa Webseiten, Bücher und Dokumente der Vereinten Nationen.

Neuronale Übersetzungsmodelle sind in der Regel kleiner als Modelle für maschinelle Übersetzung, da sie keine riesigen Datenbanken mit Wendungen und Redewendungen benötigen. Moderne KI-Dienste für Übersetzungen kombinieren oft mehrere Techniken, darunter statistische maschinelle Übersetzung und neuronale Übersetzung.

Für kein Sprachpaar gibt es eine Eins-zu-eins-Übersetzung. Je nach den zum Trainieren des Modells verwendeten Daten liefern verschiedene Übersetzungsmodelle leicht unterschiedliche Ergebnisse. Übersetzungen sind nicht immer symmetrisch: Wenn du einen Satz von einer Sprache in eine andere und dann zurück in die Ausgangssprache übersetzt, kann das Ergebnis leicht vom ursprünglichen Satz abweichen.

✅ Probiere verschiedene Online-Übersetzer aus, zum Beispiel [Bing Translate](https://www.bing.com/translator), [Google Translate](https://translate.google.com), oder die Übersetzungs-App von Apple. Vergleiche die übersetzten Versionen einiger Sätze. Übersetze außerdem einen Satz zuerst mit einem Dienst und dann mit einem anderen zurück.

## Übersetzungsdienste

Es gibt verschiedene KI-Dienste, mit denen sich Sprache und Text in deinen Anwendungen übersetzen lassen.

### Cognitive Services Speech-Dienst

![Das Logo des Speech-Dienstes](../../../../../translated_images/de/azure-speech-logo.a1f08c4befb0159f.webp)

Der Speech-Dienst, den du in den letzten Lektionen verwendet hast, bietet Übersetzungsfunktionen für die Spracherkennung. Wenn du Sprache erkennst, kannst du nicht nur den Text des Gesprochenen in derselben Sprache anfordern, sondern auch in anderen Sprachen.

> 💁 Diese Funktion ist nur über das Speech SDK verfügbar. Die REST-API bietet keine integrierten Übersetzungen.

### Cognitive Services Translator-Dienst

![Das Logo des Translator-Dienstes](../../../../../translated_images/de/azure-translator-logo.c6ed3a4a433edfd2.webp)

Der Translator-Dienst ist ein spezialisierter Übersetzungsdienst, der Text aus einer Sprache in eine oder mehrere Zielsprachen übersetzen kann. Neben der Übersetzung unterstützt er zahlreiche weitere Funktionen, darunter das Maskieren von Schimpfwörtern. Außerdem kannst du eine bestimmte Übersetzung für ein bestimmtes Wort oder einen Satz vorgeben, Begriffe festlegen, die nicht übersetzt werden sollen, oder eine bestimmte, allgemein bekannte Übersetzung verwenden.

Wenn du beispielsweise den Satz „I have a Raspberry Pi“ ins Französische übersetzt und dich dabei auf den Einplatinencomputer beziehst, möchtest du den Namen „Raspberry Pi“ unverändert lassen und nicht übersetzen. Das Ergebnis wäre also „J’ai un Raspberry Pi“ statt „J’ai une pi aux framboises“.

## Eine Translator-Ressource erstellen

Für diese Lektion benötigst du eine Translator-Ressource. Zum Übersetzen von Text verwendest du die REST-API.

### Aufgabe – eine Translator-Ressource erstellen

1. Führe im Terminal oder an der Eingabeaufforderung den folgenden Befehl aus, um in deiner `smart-timer` Ressourcengruppe eine Translator-Ressource zu erstellen.

    ```sh
    az cognitiveservices account create --name smart-timer-translator \
                                        --resource-group smart-timer \
                                        --kind TextTranslation \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    Ersetze `<location>` durch den Standort, den du beim Erstellen der Ressourcengruppe verwendet hast.

1. Rufe den Schlüssel für den Translator-Dienst ab:

    ```sh
    az cognitiveservices account keys list --name smart-timer-translator \
                                           --resource-group smart-timer \
                                           --output table
    ```

    Kopiere einen der Schlüssel.

## Mehrere Sprachen in Anwendungen mit Übersetzungen unterstützen

In einer idealen Welt sollte deine gesamte Anwendung möglichst viele Sprachen verstehen – von der Spracherkennung über das Sprachverständnis bis hin zu gesprochenen Antworten. Das ist mit viel Arbeit verbunden. Übersetzungsdienste können daher die Entwicklungszeit deiner Anwendung verkürzen.

![Architektur eines intelligenten Timers, der Japanisch ins Englische übersetzt, auf Englisch verarbeitet und anschließend zurück ins Japanische übersetzt](../../../../../translated_images/de/translated-smart-timer.08ac20057fdc5c37.webp)

Stell dir vor, du entwickelst einen intelligenten Timer, der durchgängig Englisch verwendet: Er versteht gesprochenes Englisch, wandelt es in Text um, verarbeitet die Spracheingabe auf Englisch, formuliert Antworten auf Englisch und gibt diese als englische Sprachausgabe aus. Wenn du Japanisch unterstützen möchtest, könntest du zunächst gesprochenes Japanisch in englischen Text übersetzen, den Kern der Anwendung unverändert lassen und dann den Antworttext vor der Sprachausgabe ins Japanische übersetzen. So könntest du schnell Japanisch unterstützen und später eine vollständige Unterstützung von Japanisch über den gesamten Ablauf hinweg ergänzen.

> 💁 Der Nachteil maschineller Übersetzung ist, dass verschiedene Sprachen und Kulturen unterschiedliche Ausdrucksweisen für dieselben Dinge haben. Daher entspricht die Übersetzung möglicherweise nicht dem Ausdruck, den du erwartest.

Maschinelle Übersetzung eröffnet außerdem Möglichkeiten für Apps und Geräte, die von Nutzern erstellte Inhalte direkt bei ihrer Erstellung übersetzen können. In Science-Fiction-Geschichten kommen regelmäßig „Universalübersetzer“ vor – Geräte, die aus außerirdischen Sprachen ins (meistens) amerikanische Englisch übersetzen können. Wenn man den außerirdischen Teil außer Acht lässt, sind diese Geräte mittlerweile weniger Science-Fiction und mehr wissenschaftliche Realität. Es gibt bereits Apps und Geräte, die mithilfe einer Kombination aus Sprach- und Übersetzungsdiensten Sprache und geschriebene Texte in Echtzeit übersetzen.

Ein Beispiel ist die [Microsoft Translator](https://www.microsoft.com/translator/apps/?WT.mc_id=academic-17441-jabenn) Mobiltelefon-App, die in diesem Video vorgestellt wird:

[![Die Live-Funktion von Microsoft Translator in Aktion](https://img.youtube.com/vi/16yAGeP2FuM/0.jpg)](https://www.youtube.com/watch?v=16yAGeP2FuM)

> 🎥 Klicke auf das Bild oben, um das Video anzusehen

Stell dir vor, du hättest ein solches Gerät zur Verfügung – besonders auf Reisen oder im Umgang mit Menschen, deren Sprache du nicht kennst. Automatische Übersetzungsgeräte an Flughäfen oder in Krankenhäusern würden die Barrierefreiheit deutlich verbessern.

✅ Recherchiere: Gibt es kommerziell erhältliche IoT-Übersetzungsgeräte? Welche Übersetzungsfunktionen sind in intelligente Geräte integriert?

> 👽 Zwar gibt es keine echten Universalübersetzer, mit denen wir mit Außerirdischen sprechen können, aber der [Microsoft Translator unterstützt Klingonisch](https://www.microsoft.com/translator/blog/2013/05/14/announcing-klingon-for-bing-translator/?WT.mc_id=academic-17441-jabenn). Qapla’!

## Text mithilfe eines KI-Dienstes übersetzen

Du kannst einen KI-Dienst verwenden, um diese Übersetzungsfunktion zu deinem intelligenten Timer hinzuzufügen.

### Aufgabe – Text mithilfe eines KI-Dienstes übersetzen

Arbeite die passende Anleitung durch, um Text auf deinem IoT-Gerät zu übersetzen:

* [Arduino – Wio Terminal](wio-terminal-translate-speech.md)
* [Einplatinencomputer – Raspberry Pi](pi-translate-speech.md)
* [Einplatinencomputer – virtuelles Gerät](virtual-device-translate-speech.md)

---

## 🚀 Herausforderung

Wie kann maschinelle Übersetzung anderen IoT-Anwendungen über intelligente Geräte hinaus zugutekommen? Überlege dir verschiedene Einsatzmöglichkeiten für Übersetzungen – nicht nur für gesprochene Wörter, sondern auch für Texte.

## Quiz nach der Lektion

[Quiz nach der Lektion](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/48)

## Wiederholung und Selbststudium

* Erfahre mehr über maschinelle Übersetzung auf der [Wikipedia-Seite zur maschinellen Übersetzung](https://wikipedia.org/wiki/Machine_translation)
* Erfahre mehr über neuronale maschinelle Übersetzung auf der [Wikipedia-Seite zur neuronalen maschinellen Übersetzung](https://wikipedia.org/wiki/Neural_machine_translation)
* Sieh dir die Liste der unterstützten Sprachen für die Microsoft-Sprachdienste in der Dokumentation [zu Sprach- und Sprachstimmunterstützung für den Speech-Dienst auf Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn)

## Aufgabe

[Einen Universalübersetzer entwickeln](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Haftungsausschluss**:
Dieses Dokument wurde mit dem KI-Übersetzungsdienst [Co-op Translator](https://github.com/Azure/co-op-translator) übersetzt. Obwohl wir uns um Genauigkeit bemühen, beachten Sie bitte, dass automatisierte Übersetzungen Fehler oder Ungenauigkeiten enthalten können. Das Originaldokument in seiner Ursprungssprache gilt als maßgebliche Quelle. Bei kritischen Informationen wird eine professionelle menschliche Übersetzung empfohlen. Wir übernehmen keine Haftung für Missverständnisse oder Fehlinterpretationen, die aus der Verwendung dieser Übersetzung entstehen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->