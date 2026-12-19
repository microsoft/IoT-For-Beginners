# Manuelle Relaissteuerung hinzufügen

## Anleitung

Serverloser Code kann durch viele verschiedene Ereignisse ausgelöst werden, darunter HTTP-Anfragen. Sie können HTTP-Trigger verwenden, um Ihre Relaissteuerung manuell zu übersteuern, sodass jemand das Relais über eine Webanfrage ein- oder ausschalten kann.

Für diese Aufgabe müssen Sie Ihrer Functions App zwei HTTP-Trigger hinzufügen, um das Relais ein- und auszuschalten. Verwenden Sie dabei das in dieser Lektion Gelernte, um Befehle an das Gerät zu senden.

Einige Hinweise:

* Mit dem folgenden Befehl können Sie Ihrer vorhandenen Functions App einen HTTP-Trigger hinzufügen:

    ```sh
    func new --name <trigger name> --template "HTTP trigger"
    ```

    Ersetzen Sie `<trigger name>` durch den Namen Ihres HTTP-Triggers. Verwenden Sie beispielsweise `relay_on` und `relay_off`

* Für HTTP-Trigger kann eine Zugriffskontrolle eingerichtet werden. Standardmäßig muss zum Ausführen ein funktionsspezifischer API-Schlüssel zusammen mit der URL übergeben werden. Für diese Aufgabe können Sie diese Einschränkung entfernen, sodass jeder die Funktion ausführen kann. Aktualisieren Sie dazu die `authLevel` Einstellung in der `function.json` Datei für die HTTP-Trigger wie folgt:

    ```json
    "authLevel": "anonymous"
    ```

    > 💁 Weitere Informationen zu dieser Zugriffskontrolle finden Sie in der [Dokumentation zu Funktionszugriffsschlüsseln](https://docs.microsoft.com/azure/azure-functions/functions-bindings-http-webhook-trigger?WT.mc_id=academic-17441-jabenn#authorization-keys).

* HTTP-Trigger unterstützen standardmäßig GET- und POST-Anfragen. Das bedeutet, dass Sie sie in Ihrem Webbrowser aufrufen können – Webbrowser senden GET-Anfragen.

    Wenn Sie Ihre Functions App lokal ausführen, wird die URL des Triggers angezeigt:

    ```output
    Functions:

        relay_off: [GET,POST] http://localhost:7071/api/relay_off

        relay_on: [GET,POST] http://localhost:7071/api/relay_on

        iot-hub-trigger: eventHubTrigger
    ```

    Fügen Sie die URL in Ihren Browser ein und drücken Sie `return`, oder `Ctrl+click` (`Cmd+click` unter macOS) auf den Link im Terminalfenster in VS Code, um ihn in Ihrem Standardbrowser zu öffnen. Dadurch wird der Trigger ausgeführt.

    > 💁 Notice that the URL has `/api` in it - HTTP triggers are by default in the `api` subdomain.

* Wenn Sie die Functions App bereitstellen, lautet die URL des HTTP-Triggers:

    `https://<functions app name>.azurewebsites.net/api/<trigger name>`

    Dabei ist `<functions app name>` der Name Ihrer Functions App und `<trigger name>` der Name Ihres Triggers.

## Bewertungskriterien

| Kriterien | Hervorragend | Ausreichend | Verbesserungsbedarf |
| -------- | --------- | -------- | ----------------- |
| HTTP-Trigger erstellen | Zwei Trigger zum Ein- und Ausschalten des Relais mit passenden Namen erstellt | Einen Trigger mit einem passenden Namen erstellt | Konnte keine Trigger erstellen |
| Das Relais über die HTTP-Trigger steuern | Beide Trigger mit IoT Hub verbinden und das Relais ordnungsgemäß steuern können | Einen Trigger mit IoT Hub verbinden und das Relais ordnungsgemäß steuern können | Konnte die Trigger nicht mit IoT Hub verbinden |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Haftungsausschluss**:
Dieses Dokument wurde mit dem KI-Übersetzungsdienst [Co-op Translator](https://github.com/Azure/co-op-translator) übersetzt. Obwohl wir uns um Genauigkeit bemühen, beachten Sie bitte, dass automatisierte Übersetzungen Fehler oder Ungenauigkeiten enthalten können. Das Originaldokument in seiner Ursprungssprache gilt als maßgebliche Quelle. Bei kritischen Informationen wird eine professionelle menschliche Übersetzung empfohlen. Wir übernehmen keine Haftung für Missverständnisse oder Fehlinterpretationen, die aus der Verwendung dieser Übersetzung entstehen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->