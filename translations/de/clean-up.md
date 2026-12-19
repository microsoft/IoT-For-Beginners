# Bereinigen Sie Ihr Projekt

Nachdem Sie jedes Projekt abgeschlossen haben, empfiehlt es sich, Ihre Cloudressourcen zu löschen.

In den Lektionen zu den einzelnen Projekten haben Sie möglicherweise einige der folgenden Ressourcen erstellt:

* Eine Ressourcengruppe
* Einen IoT Hub
* IoT-Geräteregistrierungen
* Ein Speicherkonto
* Eine Functions-App
* Ein Azure Maps-Konto
* Ein Custom Vision-Projekt
* Eine Azure Container Registry
* Eine Cognitive-Services-Ressource

Die meisten dieser Ressourcen verursachen keine Kosten – entweder sind sie völlig kostenlos oder Sie nutzen einen kostenlosen Tarif. Für Dienste, die einen kostenpflichtigen Tarif erfordern, haben Sie sie in einem Umfang genutzt, der in der kostenlosen Nutzung enthalten ist, oder es fallen nur wenige Cent an.

Trotz der relativ geringen Kosten lohnt es sich, diese Ressourcen zu löschen, wenn Sie fertig sind. Beispielsweise können Sie im kostenlosen Tarif nur einen IoT Hub nutzen. Wenn Sie einen weiteren erstellen möchten, müssen Sie daher einen kostenpflichtigen Tarif verwenden.

Alle Ihre Dienste wurden in Ressourcengruppen erstellt, was die Verwaltung erleichtert. Sie können die Ressourcengruppe löschen. Dabei werden auch alle darin enthaltenen Dienste gelöscht.

Führen Sie zum Löschen der Ressourcengruppe den folgenden Befehl in Ihrem Terminal oder an der Eingabeaufforderung aus:

```sh
az group delete --name <resource-group-name>
```

Ersetzen Sie `<resource-group-name>` durch den Namen der Ressourcengruppe, um die es geht.

Es wird eine Bestätigung angezeigt:

```output
Are you sure you want to perform this operation? (y/n): 
```

Geben Sie `y` ein, um die Ressourcengruppe zu bestätigen und zu löschen.

Es dauert eine Weile, bis alle Dienste gelöscht sind.

> 💁 Weitere Informationen zum Löschen von Ressourcengruppen finden Sie in der [Dokumentation zum Löschen von Ressourcengruppen und Ressourcen im Azure Resource Manager auf Microsoft Docs](https://docs.microsoft.com/azure/azure-resource-manager/management/delete-resource-group?WT.mc_id=academic-17441-jabenn&tabs=azure-cli)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Haftungsausschluss**:
Dieses Dokument wurde mit dem KI-Übersetzungsdienst [Co-op Translator](https://github.com/Azure/co-op-translator) übersetzt. Obwohl wir uns um Genauigkeit bemühen, beachten Sie bitte, dass automatisierte Übersetzungen Fehler oder Ungenauigkeiten enthalten können. Das Originaldokument in seiner Ursprungssprache gilt als maßgebliche Quelle. Bei kritischen Informationen wird eine professionelle menschliche Übersetzung empfohlen. Wir übernehmen keine Haftung für Missverständnisse oder Fehlinterpretationen, die aus der Verwendung dieser Übersetzung entstehen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->