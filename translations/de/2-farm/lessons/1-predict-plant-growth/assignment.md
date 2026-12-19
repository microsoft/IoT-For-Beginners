# GDD-Daten mit einem Jupyter-Notebook visualisieren

## Anleitung

In dieser Lektion haben Sie GDD-Daten mit einem IoT-Sensor erfasst. Um aussagekräftige GDD-Daten zu erhalten, müssen Sie mehrere Tage lang Daten erfassen. Zur Visualisierung der Temperaturdaten und zur Berechnung der GDD können Sie Tools wie [Jupyter-Notebooks](https://jupyter.org) zur Datenanalyse verwenden.

Erfassen Sie zunächst einige Tage lang Daten. Sie müssen sicherstellen, dass Ihr Servercode während der gesamten Betriebszeit Ihres IoT-Geräts läuft. Passen Sie dazu entweder Ihre Energieverwaltungseinstellungen an oder führen Sie etwas wie [dieses Python-Skript zum Aktivhalten des Systems](https://github.com/jaqsparow/keep-system-active).

Sobald Sie Temperaturdaten haben, können Sie das Jupyter-Notebook in diesem Repository verwenden, um sie zu visualisieren und die GDD zu berechnen. Jupyter-Notebooks kombinieren Code und Anweisungen in Blöcken, die *Zellen*, heißen und häufig Python-Code enthalten. Sie können die Anweisungen lesen und dann jeden Codeblock einzeln ausführen. Sie können den Code auch bearbeiten. In diesem Notebook können Sie beispielsweise die Basistemperatur ändern, die zur Berechnung der GDD für Ihre Pflanze verwendet wird.

1. Erstellen Sie einen Ordner namens `gdd-calculation`

1. Laden Sie die Datei [gdd.ipynb](./code-notebook/gdd.ipynb) herunter und kopieren Sie sie in den `gdd-calculation` Ordner.

1. Kopieren Sie die Datei `temperature.csv` die vom MQTT-Server erstellt wurde

1. Erstellen Sie eine neue virtuelle Python-Umgebung im `gdd-calculation` Ordner.

1. Installieren Sie einige pip-Pakete für Jupyter-Notebooks sowie Bibliotheken, die zum Verwalten und Darstellen der Daten benötigt werden:

    ```sh
    pip install --upgrade pip
    pip install pandas
    pip install matplotlib
    pip install jupyter
    ```

1. Führen Sie das Notebook in Jupyter aus:

    ```sh
    jupyter notebook gdd.ipynb
    ```

    Jupyter wird gestartet und öffnet das Notebook in Ihrem Browser. Folgen Sie den Anweisungen im Notebook, um die gemessenen Temperaturen zu visualisieren und die Gradtage zu berechnen.

    ![The jupyter notebook](../../../../../translated_images/de/gdd-jupyter-notebook.c5b52cf21094f158.webp)

## Bewertungskriterien

| Kriterien | Hervorragend | Ausreichend | Verbesserungsbedarf |
| -------- | --------- | -------- | ----------------- |
| Datenerfassung | Mindestens 2 vollständige Tage lang Daten erfassen | Mindestens 1 vollständigen Tag lang Daten erfassen | Einige Daten erfassen |
| GDD berechnen | Das Notebook erfolgreich ausführen und die GDD berechnen | Das Notebook erfolgreich ausführen | Das Notebook kann nicht ausgeführt werden |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Haftungsausschluss**:
Dieses Dokument wurde mit dem KI-Übersetzungsdienst [Co-op Translator](https://github.com/Azure/co-op-translator) übersetzt. Obwohl wir uns um Genauigkeit bemühen, beachten Sie bitte, dass automatisierte Übersetzungen Fehler oder Ungenauigkeiten enthalten können. Das Originaldokument in seiner Ursprungssprache gilt als maßgebliche Quelle. Bei kritischen Informationen wird eine professionelle menschliche Übersetzung empfohlen. Wir übernehmen keine Haftung für Missverständnisse oder Fehlinterpretationen, die aus der Verwendung dieser Übersetzung entstehen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->