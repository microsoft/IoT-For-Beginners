# Geofences

![Eine sketchnotartige Übersicht über diese Lektion](../../../../../translated_images/de/lesson-14.63980c5150ae3c15.webp)

> Sketchnote von [Nitya Narasimhan](https://github.com/nitya). Klicke auf das Bild, um es größer anzuzeigen.

Dieses Video gibt einen Überblick über Geofences und ihre Verwendung in Azure Maps. Folgende Themen werden in dieser Lektion behandelt:

[![Geofencing mit Azure Maps aus der Sendung Microsoft Developer IoT](https://img.youtube.com/vi/nsrgYhaYNVY/0.jpg)](https://www.youtube.com/watch?v=nsrgYhaYNVY)

> 🎥 Klicke auf das Bild oben, um ein Video anzusehen

## Quiz vor der Lektion

[Quiz vor der Lektion](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/27)

## Einführung

In den letzten drei Lektionen hast du IoT verwendet, um die Lastwagen zu orten, die deine Erzeugnisse von deinem Bauernhof zu einer Verarbeitungsanlage transportieren. Du hast GPS-Daten erfasst, zur Speicherung an die Cloud gesendet und auf einer Karte visualisiert. Der nächste Schritt, um die Effizienz deiner Lieferkette zu steigern, besteht darin, eine Benachrichtigung zu erhalten, wenn ein Lastwagen kurz davor ist, an der Verarbeitungsanlage anzukommen. So kann sich das Personal, das zum Entladen benötigt wird, mit Gabelstaplern und anderer Ausrüstung bereitmachen, sobald das Fahrzeug eintrifft. Auf diese Weise kann es schnell entladen, und du musst nicht dafür bezahlen, dass ein Lastwagen samt Fahrer wartet.

In dieser Lektion lernst du Geofences kennen – definierte geografische Regionen, etwa einen Bereich, der höchstens zwei Autominuten von einer Verarbeitungsanlage entfernt ist. Außerdem lernst du, zu prüfen, ob GPS-Koordinaten innerhalb oder außerhalb eines Geofence liegen, damit du erkennen kannst, ob dein GPS-Sensor einen Bereich erreicht oder verlassen hat.

In dieser Lektion behandeln wir:

* [Was Geofences sind](#what-are-geofences)
* [Einen Geofence definieren](#defining-a-geofence)
* [Punkte anhand eines Geofence überprüfen](#testing-points-against-a-geofence)
* [Geofences in serverlosem Code verwenden](#use-geofences-from-serverless-code)

> 🗑 Dies ist die letzte Lektion dieses Projekts. Vergiss also nicht, nach Abschluss dieser Lektion und der Aufgabe deine Cloud-Dienste aufzuräumen. Du benötigst die Dienste, um die Aufgabe abzuschließen. Stelle daher sicher, dass du das zuerst erledigst.
>
> Sieh bei Bedarf in der Anleitung [zum Aufräumen deines Projekts](../../../clean-up.md) nach, um zu erfahren, wie das geht.

## Was sind Geofences?

Ein Geofence ist eine virtuelle Begrenzung für ein geografisches Gebiet in der realen Welt. Geofences können Kreise sein, die durch einen Punkt und einen Radius definiert werden (zum Beispiel ein 100 m breiter Kreis um ein Gebäude), oder Polygone, die ein Gebiet wie eine Schulzone, Stadtgrenzen oder einen Universitäts- oder Büro-Campus abdecken.

![Beispiele für Geofences: ein kreisförmiger Geofence um den Microsoft-Firmenladen und ein polygonförmiger Geofence um den Microsoft West Campus](../../../../../translated_images/de/geofence-examples.172fbc534665769f.webp)

> 💁 Vielleicht hast du bereits Geofences verwendet, ohne es zu wissen. Wenn du in der iOS-Erinnerungen-App oder in Google Keep eine ortsbasierte Erinnerung eingerichtet hast, hast du einen Geofence verwendet. Diese Apps richten anhand des angegebenen Orts einen Geofence ein und benachrichtigen dich, wenn dein Smartphone den Geofence betritt.

Es gibt viele Gründe, wissen zu wollen, ob sich ein Fahrzeug innerhalb oder außerhalb eines Geofence befindet:

* Vorbereitung auf das Entladen – Eine Benachrichtigung, dass ein Fahrzeug am Standort eingetroffen ist, ermöglicht es dem Personal, sich auf das Entladen vorzubereiten und so die Wartezeit des Fahrzeugs zu verkürzen. Dadurch kann ein Fahrer an einem Tag mehr Lieferungen mit weniger Wartezeit erledigen.
* Einhaltung steuerlicher Vorschriften – Einige Länder, etwa Neuseeland, erheben für Dieselfahrzeuge Straßensteuern, die sich nach dem Fahrzeuggewicht richten und nur beim Fahren auf öffentlichen Straßen anfallen. Mit Geofences kannst du die auf öffentlichen Straßen gefahrene Strecke von der auf privaten Straßen, etwa auf Bauernhöfen oder in Abholzungsgebieten, unterscheiden.
* Diebstahlüberwachung – Wenn ein Fahrzeug nur in einem bestimmten Gebiet, etwa auf einem Bauernhof, bleiben soll und den Geofence verlässt, könnte es gestohlen worden sein.
* Einhaltung von Standortvorschriften – Einige Bereiche einer Baustelle, eines Bauernhofs oder einer Fabrik sind möglicherweise für bestimmte Fahrzeuge gesperrt. So sollen beispielsweise Fahrzeuge, die Kunstdünger und Pestizide transportieren, von Feldern mit ökologischem Anbau ferngehalten werden. Wird ein Geofence betreten, hält sich das Fahrzeug nicht mehr an die Vorschriften und der Fahrer kann benachrichtigt werden.

✅ Fallen dir weitere Einsatzmöglichkeiten für Geofences ein?

Mit Azure Maps, dem Dienst, den du in der letzten Lektion zur Visualisierung von GPS-Daten verwendet hast, kannst du Geofences definieren und anschließend prüfen, ob sich ein Punkt innerhalb oder außerhalb des Geofence befindet.

## Einen Geofence definieren

Geofences werden wie die Punkte, die in der vorherigen Lektion zur Karte hinzugefügt wurden, mit GeoJSON definiert. In diesem Fall handelt es sich statt um ein `FeatureCollection` aus `Point` Werten um ein `FeatureCollection` mit einem `Polygon`.

```json
{
   "type": "FeatureCollection",
   "features": [
     {
       "type": "Feature",
       "geometry": {
         "type": "Polygon",
         "coordinates": [
           [
             [
               -122.13393688201903,
               47.63829579223815
             ],
             [
               -122.13389128446579,
               47.63782047131512
             ],
             [
               -122.13240802288054,
               47.63783312249837
             ],
             [
               -122.13238388299942,
               47.63829037035086
             ],
             [
               -122.13393688201903,
               47.63829579223815
             ]
           ]
         ]
       },
       "properties": {
         "geometryId": "1"
       }
     }
   ]
}
```

Jeder Punkt des Polygons wird als Längen- und Breitengradpaar in einem Array definiert. Diese Punkte befinden sich in einem Array, das als `coordinates`festgelegt ist. Bei einem `Point` aus der letzten Lektion war das `coordinates` ein Array mit zwei Werten – Breitengrad und Längengrad – für einen `Polygon` ist es ein Array aus Arrays mit jeweils zwei Werten: Längengrad und Breitengrad.

> 💁 Denk daran: GeoJSON verwendet `longitude, latitude` für Punkte, nicht `latitude, longitude`

Das Array mit den Polygonkoordinaten enthält immer einen Eintrag mehr als das Polygon Punkte hat. Der letzte Eintrag entspricht dem ersten und schließt so das Polygon. Ein Rechteck hätte beispielsweise fünf Punkte.

![Ein Rechteck mit Koordinaten](../../../../../translated_images/de/polygon-points.302193da381cb415.webp)

Im Bild oben befindet sich ein Rechteck. Die Polygonkoordinaten beginnen oben links bei 47,-122, verlaufen dann nach rechts zu 47,-121, anschließend nach unten zu 46,-121, dann nach rechts zu 46,-122 und schließlich zurück zum Startpunkt bei 47,-122. Das Polygon hat somit fünf Punkte: oben links, oben rechts, unten rechts, unten links und wieder oben links, um es zu schließen.

✅ Versuche, ein GeoJSON-Polygon um dein Zuhause oder deine Schule zu erstellen. Verwende dazu ein Tool wie [GeoJSON.io](https://geojson.io/).

### Aufgabe – Einen Geofence definieren

Um einen Geofence in Azure Maps zu verwenden, musst du ihn zunächst in dein Azure Maps-Konto hochladen. Nach dem Hochladen erhältst du eine eindeutige ID, mit der du einen Punkt anhand des Geofence überprüfen kannst. Zum Hochladen von Geofences in Azure Maps musst du die Maps-Web-API verwenden. Du kannst die Azure Maps-Web-API mit einem Tool namens [curl](https://curl.se).

> 🎓 Curl ist ein Befehlszeilentool zum Senden von Anfragen an Web-Endpunkte

1. Wenn du Linux, macOS oder eine aktuelle Version von Windows 10 verwendest, ist curl wahrscheinlich bereits installiert. Führe im Terminal oder in der Befehlszeile den folgenden Befehl aus, um das zu überprüfen:

    ```sh
    curl --version
    ```

    Wenn keine Versionsinformationen für curl angezeigt werden, musst du es von der [curl-Downloadseite](https://curl.se/download.html).

    > 💁 If you are experienced with Postman, then you can use that instead if you prefer.

1. Erstelle eine GeoJSON-Datei mit einem Polygon. Du wirst dieses Polygon mit deinem GPS-Sensor testen. Erstelle daher ein Polygon um deinen aktuellen Standort. Du kannst es entweder manuell erstellen, indem du das oben angegebene GeoJSON-Beispiel bearbeitest, oder ein Tool wie [GeoJSON.io](https://geojson.io/).

    Das GeoJSON muss ein `FeatureCollection`enthalten, das ein `Feature` mit einem `geometry` vom Typ `Polygon`.

    Du **MUSST** außerdem ein Element `properties` auf derselben Ebene wie das Element `geometry` hinzufügen. Dieses muss ein `geometryId`:

    ```json
    "properties": {
        "geometryId": "1"
    }
    ```

    Wenn du [GeoJSON.io](https://geojson.io/)verwendest, musst du dieses Element manuell zum leeren `properties` hinzufügen – entweder nach dem Herunterladen der JSON-Datei oder im JSON-Editor der App.

    This `geometryId` must be unique in this file. You can upload multiple geofences as multiple `Features` in the `FeatureCollection` in the same GeoJSON file, as long as each one has a different `geometryId`. Polygons can have the same `geometryId` if they are uploaded from a different file at a different time.

1. Speichere diese Datei unter dem Namen `geofence.json`und navigiere im Terminal oder in der Konsole zu ihrem Speicherort.

1. Führe den folgenden curl-Befehl aus, um den Geofence zu erstellen:

    ```sh
    curl --request POST 'https://atlas.microsoft.com/mapData/upload?api-version=1.0&dataFormat=geojson&subscription-key=<subscription_key>' \
         --header 'Content-Type: application/json' \
         --include \
         --data @geofence.json
    ```

    Ersetze `<subscription_key>` in der URL durch den API-Schlüssel für dein Azure Maps-Konto.

    The URL is used to upload map data via the `https://atlas.microsoft.com/mapData/upload` API. The call includes an `api-version` parameter to specify which Azure Maps API to use, this is to allow the API to change over time but maintain backwards compatibility. The data format that is uploaded is set to `geojson`.

    This will run the POST request to the upload API and return a list of response headers which includes a header called `location`

    ```output
    content-type: application/json
    location: https://us.atlas.microsoft.com/mapData/operations/1560ced6-3a80-46f2-84b2-5b1531820eab?api-version=1.0
    x-ms-azuremaps-region: West US 2
    x-content-type-options: nosniff
    strict-transport-security: max-age=31536000; includeSubDomains
    x-cache: CONFIG_NOCACHE
    date: Sat, 22 May 2021 21:34:57 GMT
    content-length: 0
    ```

    > 🎓 Wenn du eine Web-Endpunkt-Anfrage sendest, kannst du ihr Parameter übergeben, indem du ein `?` hinzufügst, gefolgt von Schlüssel-Wert-Paaren, die als `key=value`angegeben werden. Trenne die Schlüssel-Wert-Paare dabei durch ein `&`.

1. Azure Maps verarbeitet dies nicht sofort. Daher musst du anhand der im `location` Header angegebenen URL prüfen, ob die Upload-Anfrage abgeschlossen ist. Sende eine GET-Anfrage an diese Adresse, um den Status zu überprüfen. Du musst deinen Abonnementschlüssel am Ende der `location` URL hinzufügen, indem du `&subscription-key=<subscription_key>` ans Ende setzt und `<subscription_key>` durch den API-Schlüssel für dein Azure Maps-Konto ersetzt. Führe den folgenden Befehl aus:

    ```sh
    curl --request GET '<location>&subscription-key=<subscription_key>'
    ```

    Ersetze `<location>` durch den Wert des `location` Headers und `<subscription_key>` durch den API-Schlüssel für dein Azure Maps-Konto.

1. Prüfe den Wert von `status` in der Antwort. Wenn er nicht `Succeeded`ist, warte eine Minute und versuche es erneut.

1. Sobald als Status `Succeeded`zurückgegeben wird, sieh dir den `resourceLocation` Wert aus der Antwort an. Er enthält Angaben zur eindeutigen ID (auch UDID genannt) des GeoJSON-Objekts. Die UDID ist der Wert nach `metadata/`, ohne die `api-version`. Wenn zum Beispiel der `resourceLocation` lautet:

    ```json
    {
      "resourceLocation": "https://us.atlas.microsoft.com/mapData/metadata/7c3776eb-da87-4c52-ae83-caadf980323a?api-version=1.0"
    }
    ```

    Dann lautet die UDID `7c3776eb-da87-4c52-ae83-caadf980323a`.

    Keep a copy of this UDID as you will need it to test the geofence.

## Punkte anhand eines Geofence überprüfen

Sobald das Polygon in Azure Maps hochgeladen wurde, kannst du einen Punkt testen, um festzustellen, ob er innerhalb oder außerhalb des Geofence liegt. Dazu sendest du eine Web-API-Anfrage und übergibst die UDID des Geofence sowie den Breiten- und Längengrad des zu überprüfenden Punkts.

Wenn du diese Anfrage sendest, kannst du außerdem einen Wert namens `searchBuffer`übergeben. Damit legst du fest, wie genau die Maps-API Ergebnisse zurückgeben soll. Der Grund dafür ist, dass GPS nicht vollkommen genau ist und Standorte manchmal um mehrere Meter oder sogar mehr abweichen können. Der Standardwert für den Suchpuffer beträgt 50 m, du kannst aber Werte zwischen 0 m und 500 m festlegen.

Wenn die API-Anfrage Ergebnisse zurückgibt, enthält eines der Ergebniselemente eine `distance` Distanz zum nächstgelegenen Punkt am Rand des Geofence. Sie ist positiv, wenn der Punkt außerhalb des Geofence liegt, und negativ, wenn er sich innerhalb des Geofence befindet. Ist diese Distanz kleiner als der Suchpuffer, wird die tatsächliche Distanz in Metern zurückgegeben. Andernfalls lautet der Wert 999 oder -999. 999 bedeutet, dass der Punkt mehr als den Suchpuffer außerhalb des Geofence liegt; -999 bedeutet, dass er mehr als den Suchpuffer innerhalb des Geofence liegt.

![Ein Geofence mit einem Suchpuffer von 50 m](../../../../../translated_images/de/search-buffer-and-distance.e6a79af3898183c7.webp)

Im Bild oben hat der Geofence einen Suchpuffer von 50 m.

* Ein Punkt in der Mitte des Geofence, weit innerhalb des Suchpuffers, hat eine Distanz von **-999**
* Ein Punkt weit außerhalb des Suchpuffers hat eine Distanz von **999**
* Ein Punkt innerhalb des Geofence und des Suchpuffers, 6 m vom Geofence entfernt, hat eine Distanz von **6 m**
* Ein Punkt außerhalb des Geofence, aber innerhalb des Suchpuffers und 39 m vom Geofence entfernt, hat eine Distanz von **39 m**

Es ist wichtig, die Distanz zum Rand des Geofence zu kennen und diese bei Entscheidungen zum Standort eines Fahrzeugs mit anderen Informationen wie weiteren GPS-Messwerten, Geschwindigkeit und Straßendaten zu kombinieren.

Stell dir zum Beispiel vor, GPS-Messwerte zeigen, dass ein Fahrzeug auf einer Straße fährt, die direkt an einem Geofence entlangführt. Ist ein einzelner GPS-Wert ungenau und verortet das Fahrzeug innerhalb des Geofence, obwohl es dort keinen Zugang für Fahrzeuge gibt, kann dieser Wert ignoriert werden.

![Eine GPS-Spur, die zeigt, wie ein Fahrzeug auf dem 520 am Microsoft-Campus vorbeifährt, mit GPS-Messwerten entlang der Straße – bis auf einen auf dem Campus innerhalb eines Geofence](../../../../../translated_images/de/geofence-crossing-inaccurate-gps.6a3ed911202ad9ca.webp)

Im obigen Bild befindet sich ein Geofence über einem Teil des Microsoft-Campus. Die rote Linie zeigt einen Lastwagen, der auf dem 520 fährt; Kreise markieren die GPS-Messwerte. Die meisten davon sind korrekt und liegen auf dem 520, ein Messwert liegt jedoch ungenau innerhalb des Geofence. Dieser Messwert kann unmöglich korrekt sein – es gibt keine Straßen, auf denen der Lastwagen plötzlich vom 520 auf den Campus und anschließend wieder zurück auf den 520 abbiegen könnte. Der Code, der diesen Geofence überprüft, muss die vorherigen Messwerte berücksichtigen, bevor er auf die Ergebnisse des Geofence-Tests reagiert.

✅ Welche zusätzlichen Daten müssten Sie prüfen, um festzustellen, ob ein GPS-Messwert als korrekt gelten kann?

### Aufgabe – Punkte anhand eines Geofence testen

1. Erstellen Sie zunächst die URL für die Web-API-Abfrage. Das Format lautet:

    ```output
    https://atlas.microsoft.com/spatial/geofence/json?api-version=1.0&deviceId=gps-sensor&subscription-key=<subscription-key>&udid=<UDID>&lat=<lat>&lon=<lon>
    ```

    Ersetzen Sie `<subscription_key>` durch den API-Schlüssel Ihres Azure Maps-Kontos.

    Replace `<UDID>` with the UDID of the geofence from the previous task.

    Replace `<lat>` and `<lon>` with the latitude and longitude that you want to test.

    This URL uses the `https://atlas.microsoft.com/spatial/geofence/json` API to query a geofence defined using GeoJSON. It targets the `1.0` api version. The `deviceId` parameter is required and should be the name of the device the latitude and longitude comes from.

    The default search buffer is 50m, and you can change this by passing an additional parameter of `searchBuffer=<distance>`, setting `<distance>` to the search buffer distance in meters, form 0 to 500.

1. Senden Sie mit curl eine GET-Anforderung an diese URL:

    ```sh
    curl --request GET '<URL>'
    ```

    > 💁 Wenn Sie den Antwortcode `BadRequest`mit der folgenden Fehlermeldung erhalten:
    >
    > ```output
    > Invalid GeoJSON: All feature properties should contain a geometryId, which is used for identifying the geofence.
    > ```
    >
    > fehlt in Ihrem GeoJSON der Abschnitt `properties` mit dem `geometryId`. Sie müssen Ihr GeoJSON korrigieren und anschließend die obigen Schritte wiederholen, um es erneut hochzuladen und eine neue UDID zu erhalten.

1. Die Antwort enthält eine Liste von `geometries`, jeweils eine für jedes Polygon, das im GeoJSON definiert ist, mit dem der Geofence erstellt wurde. Jede Geometrie hat drei relevante Felder: `distance`, `nearestLat` und `nearestLon`.

    ```output
    {
        "geometries": [
            {
                "deviceId": "gps-sensor",
                "udId": "7c3776eb-da87-4c52-ae83-caadf980323a",
                "geometryId": "1",
                "distance": 999.0,
                "nearestLat": 47.645875,
                "nearestLon": -122.142713
            }
        ],
        "expiredGeofenceGeometryId": [],
        "invalidPeriodGeofenceGeometryId": []
    }
    ```

    * `nearestLat` und `nearestLon` sind der Breiten- und Längengrad eines Punkts am Rand des Geofence, der dem getesteten Standort am nächsten liegt.

    * `distance` is the distance from the location being tested to the closest point on the edge of the geofence. Negative numbers mean inside the geofence, positive outside. This value will be less than 50 (the default search buffer), or 999.

1. Wiederholen Sie dies mehrmals mit Standorten innerhalb und außerhalb des Geofence.

## Geofences aus serverlosem Code verwenden

Sie können Ihrer Functions-App jetzt einen neuen Trigger hinzufügen, um die GPS-Ereignisdaten des IoT Hub anhand des Geofence zu testen.

### Consumergruppen

Wie Sie aus vorherigen Lektionen wissen, ermöglicht der IoT Hub Ihnen, Ereignisse erneut abzuspielen, die vom Hub empfangen, aber noch nicht verarbeitet wurden. Was würde jedoch passieren, wenn mehrere Trigger eine Verbindung herstellen? Woher weiß er, welcher Trigger welche Ereignisse verarbeitet hat?

Die Antwort lautet: Das kann er nicht.! Stattdessen können Sie mehrere separate Verbindungen zum Lesen von Ereignissen einrichten, die jeweils die erneute Wiedergabe ungelesener Nachrichten verwalten können. Diese werden als *Consumergruppen*. Wenn Sie eine Verbindung mit dem Endpunkt herstellen, können Sie angeben, mit welcher Consumergruppe Sie sich verbinden möchten. Jede Komponente Ihrer Anwendung stellt eine Verbindung mit einer anderen Consumergruppe her.

![Ein IoT Hub mit drei Consumergruppen, die dieselben Nachrichten an drei verschiedene Functions-Apps verteilen](../../../../../translated_images/de/consumer-groups.a3262e26fc27ba20.webp)

Theoretisch können sich bis zu fünf Anwendungen mit jeder Consumergruppe verbinden, und alle empfangen die Nachrichten, sobald sie eintreffen. Es gilt als bewährte Vorgehensweise, nur einer Anwendung Zugriff auf jede Consumergruppe zu gewähren, um die doppelte Verarbeitung von Nachrichten zu vermeiden und sicherzustellen, dass beim Neustart alle in der Warteschlange befindlichen Nachrichten korrekt verarbeitet werden. Wenn Sie beispielsweise Ihre Functions-App lokal starten und gleichzeitig in der Cloud ausführen, würden beide Nachrichten verarbeiten. Dadurch würden doppelte Blobs im Speicherkonto gespeichert.

Wenn Sie die Datei `function.json` für den IoT Hub-Trigger überprüfen, den Sie in einer früheren Lektion erstellt haben, sehen Sie die Consumergruppe im Abschnitt zur Event-Hub-Triggerbindung:

```json
"consumerGroup": "$Default"
```

Wenn Sie einen IoT Hub erstellen, erhalten Sie standardmäßig die `$Default` Consumergruppe. Wenn Sie einen weiteren Trigger hinzufügen möchten, können Sie dafür eine neue Consumergruppe verwenden.

> 💁 In dieser Lektion verwenden Sie eine andere Funktion als die zum Speichern der GPS-Daten, um den Geofence zu testen. So wird gezeigt, wie Sie Consumergruppen verwenden und den Code aufteilen können, damit er leichter zu lesen und zu verstehen ist. In einer Produktionsanwendung gibt es viele Möglichkeiten für die Architektur: Sie können beides in einer Funktion unterbringen, einen Trigger für das Speicherkonto verwenden, um eine Funktion zur Überprüfung des Geofence auszuführen, oder mehrere Funktionen verwenden. Es gibt keine einzig richtige Lösung – sie hängt vom Rest Ihrer Anwendung und Ihren Anforderungen ab.

### Aufgabe – eine neue Consumergruppe erstellen

1. Führen Sie den folgenden Befehl aus, um eine neue Consumergruppe mit dem Namen `geofence` für Ihren IoT Hub zu erstellen:

    ```sh
    az iot hub consumer-group create --name geofence \
                                     --hub-name <hub_name>
    ```

    Ersetzen Sie `<hub_name>` durch den Namen, den Sie für Ihren IoT Hub verwendet haben.

1. Wenn Sie alle Consumergruppen eines IoT Hub anzeigen möchten, führen Sie den folgenden Befehl aus:

    ```sh
    az iot hub consumer-group list --output table \
                                   --hub-name <hub_name>
    ```

    Ersetzen Sie `<hub_name>` durch den Namen, den Sie für Ihren IoT Hub verwendet haben. Dadurch werden alle Consumergruppen aufgelistet.

    ```output
    Name      ResourceGroup
    --------  ---------------
    $Default  gps-sensor
    geofence  gps-sensor
    ```

> 💁 Als Sie in einer früheren Lektion den IoT Hub-Ereignismonitor ausgeführt haben, stellte er eine Verbindung mit der `$Default` Consumergruppe her. Deshalb können Sie den Ereignismonitor und einen Ereignistrigger nicht gleichzeitig ausführen. Wenn Sie beides ausführen möchten, können Sie für alle Ihre Functions-Apps andere Consumergruppen verwenden und `$Default` für den Ereignismonitor beibehalten.

### Aufgabe – einen neuen IoT Hub-Trigger erstellen

1. Fügen Sie Ihrer `gps-trigger` Functions-App, die Sie in einer früheren Lektion erstellt haben, einen neuen IoT Hub-Ereignistrigger hinzu. Nennen Sie diese Funktion `geofence-trigger`.

    > ⚠️ Bei Bedarf finden Sie [die Anleitung zum Erstellen eines IoT Hub-Ereignistriggers in Projekt 2, Lektion 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#create-an-iot-hub-event-trigger).

1. Konfigurieren Sie die IoT Hub-Verbindungszeichenfolge in der Datei `function.json` . Die `local.settings.json` wird von allen Triggern in der Function-App gemeinsam verwendet.

1. Aktualisieren Sie den Wert von `consumerGroup` in der Datei `function.json` so, dass er auf die neue `geofence` Consumergruppe verweist:

    ```json
    "consumerGroup": "geofence"
    ```

1. Für diesen Trigger benötigen Sie den Abonnementschlüssel Ihres Azure Maps-Kontos. Fügen Sie daher der Datei `local.settings.json` einen neuen Eintrag namens `MAPS_KEY`.

1. Führen Sie die Functions-App aus, um sicherzustellen, dass sie eine Verbindung herstellt und Nachrichten verarbeitet. Auch der `iot-hub-trigger` aus der vorherigen Lektion wird ausgeführt und Blobs in den Speicher hochladen.

    > Um doppelte GPS-Messwerte im Blob-Speicher zu vermeiden, können Sie die in der Cloud ausgeführte Functions-App anhalten. Verwenden Sie dazu den folgenden Befehl:
    >
    > ```sh
    > az functionapp stop --resource-group gps-sensor \
    >                     --name <functions_app_name>
    > ```
    >
    > Ersetzen Sie `<functions_app_name>` durch den Namen, den Sie für Ihre Functions-App verwendet haben.
    >
    > Später können Sie sie mit dem folgenden Befehl neu starten:
    >
    > ```sh
    > az functionapp start --resource-group gps-sensor \
    >                     --name <functions_app_name>
    > ```
    >
    > Ersetzen Sie `<functions_app_name>` durch den Namen, den Sie für Ihre Functions-App verwendet haben.

### Aufgabe – den Geofence über den Trigger testen

Zu Beginn dieser Lektion haben Sie mit curl einen Geofence abgefragt, um festzustellen, ob sich ein Punkt innerhalb oder außerhalb befand. Eine ähnliche Webanforderung können Sie auch in Ihrem Trigger ausführen.

1. Für die Abfrage des Geofence benötigen Sie dessen UDID. Fügen Sie der Datei `local.settings.json` einen neuen Eintrag namens `GEOFENCE_UDID` mit diesem Wert hinzu.

1. Öffnen Sie die Datei `__init__.py` des neuen `geofence-trigger` Triggers.

1. Fügen Sie am Anfang der Datei den folgenden Import hinzu:

    ```python
    import json
    import os
    import requests
    ```

    Das Paket `requests` ermöglicht Web-API-Aufrufe. Azure Maps verfügt über kein Python-SDK. Daher müssen Sie Web-API-Aufrufe verwenden, um Azure Maps aus Python-Code zu nutzen.

1. Fügen Sie am Anfang der Methode `main` die folgenden zwei Zeilen hinzu, um den Maps-Abonnementschlüssel abzurufen:

    ```python
    maps_key = os.environ['MAPS_KEY']
    geofence_udid = os.environ['GEOFENCE_UDID']    
    ```

1. Fügen Sie innerhalb der Schleife `for event in events` den folgenden Code hinzu, um den Breiten- und Längengrad aus jedem Ereignis abzurufen:

    ```python
    event_body = json.loads(event.get_body().decode('utf-8'))
    lat = event_body['gps']['lat']
    lon = event_body['gps']['lon']
    ```

    Dieser Code wandelt das JSON aus dem Ereignistext in ein Wörterbuch um und extrahiert dann `lat` und `lon` aus dem Feld `gps` .

1. Bei Verwendung von `requests`können Sie, statt wie bei curl eine lange URL zusammenzustellen, einfach den URL-Teil verwenden und die Parameter als Wörterbuch übergeben. Fügen Sie den folgenden Code hinzu, um die aufzurufende URL festzulegen und die Parameter zu konfigurieren:

    ```python
    url = 'https://atlas.microsoft.com/spatial/geofence/json'

    params = {
        'api-version': 1.0,
        'deviceId': 'gps-sensor',
        'subscription-key': maps_key,
        'udid' : geofence_udid,
        'lat' : lat,
        'lon' : lon
    }
    ```

    Die Einträge im Wörterbuch `params` entsprechen den Schlüssel-Wert-Paaren, die Sie beim Aufruf der Web-API mit curl verwendet haben.

1. Fügen Sie die folgenden Codezeilen hinzu, um die Web-API aufzurufen:

    ```python
    response = requests.get(url, params=params)
    response_body = json.loads(response.text)
    ```

    Damit wird die URL mit den Parametern aufgerufen und ein Antwortobjekt zurückgegeben.

1. Fügen Sie darunter den folgenden Code hinzu:

    ```python
    distance = response_body['geometries'][0]['distance']

    if distance == 999:
        logging.info('Point is outside geofence')
    elif distance > 0:
        logging.info(f'Point is just outside geofence by a distance of {distance}m')
    elif distance == -999:
        logging.info(f'Point is inside geofence')
    else:
        logging.info(f'Point is just inside geofence by a distance of {distance}m')
    ```

    Dieser Code geht von einer Geometrie aus und extrahiert die Entfernung aus dieser einzelnen Geometrie. Anschließend protokolliert er je nach Entfernung unterschiedliche Meldungen.

1. Führen Sie diesen Code aus. In der Protokollausgabe sehen Sie, ob sich die GPS-Koordinaten innerhalb oder außerhalb des Geofence befinden und – wenn der Punkt innerhalb von 50 m liegt – auch die Entfernung. Testen Sie diesen Code mit verschiedenen Geofences, die auf dem Standort Ihres GPS-Sensors basieren, und versuchen Sie, den Sensor zu bewegen (zum Beispiel über die WLAN-Verbindung eines Mobiltelefons, oder verwenden Sie andere Koordinaten auf dem virtuellen IoT-Gerät) um diese Änderung zu sehen.

1. Wenn Sie bereit sind, stellen Sie diesen Code in Ihrer Functions-App in der Cloud bereit. Denken Sie daran, auch die neuen Anwendungseinstellungen bereitzustellen.

    > ⚠️ Bei Bedarf finden Sie [die Anleitung zum Hochladen von Anwendungseinstellungen in Projekt 2, Lektion 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---upload-your-application-settings).

    > ⚠️ Bei Bedarf finden Sie [die Anleitung zum Bereitstellen Ihrer Functions-App in Projekt 2, Lektion 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---deploy-your-functions-app-to-the-cloud).

> 💁 Diesen Code finden Sie im Ordner [code/functions](../../../../../3-transport/lessons/4-geofences/code/functions) .

---

## 🚀 Herausforderung

In dieser Lektion haben Sie mit einer GeoJSON-Datei, die ein einzelnes Polygon enthält, einen Geofence hinzugefügt. Sie können mehrere Polygone gleichzeitig hochladen, solange sie unterschiedliche `geometryId` Werte im Abschnitt `properties` haben.

Versuchen Sie, eine GeoJSON-Datei mit mehreren Polygonen hochzuladen, und passen Sie Ihren Code so an, dass er ermittelt, welchem Polygon die GPS-Koordinaten am nächsten liegen oder in welchem sie sich befinden.

## Quiz nach der Lektion

[Quiz nach der Lektion](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/28)

## Wiederholung und Selbststudium

* Lesen Sie mehr über Geofences und einige ihrer Anwendungsfälle auf der [Wikipedia-Seite zu Geofencing](https://en.wikipedia.org/wiki/Geo-fence).
* Lesen Sie mehr über die Geofencing-API von Azure Maps in der Dokumentation [„Spatial – Get Geofence“ für Microsoft Azure Maps](https://docs.microsoft.com/rest/api/maps/spatial/getgeofence?WT.mc_id=academic-17441-jabenn).
* Lesen Sie mehr über Consumergruppen in der Dokumentation [„Features und Terminologie in Azure Event Hubs – Event Consumer“ auf Microsoft Docs](https://docs.microsoft.com/azure/event-hubs/event-hubs-features?WT.mc_id=academic-17441-jabenn#event-consumers)

## Aufgabe

[Benachrichtigungen mit Twilio senden](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Haftungsausschluss**:
Dieses Dokument wurde mit dem KI-Übersetzungsdienst [Co-op Translator](https://github.com/Azure/co-op-translator) übersetzt. Obwohl wir uns um Genauigkeit bemühen, beachten Sie bitte, dass automatisierte Übersetzungen Fehler oder Ungenauigkeiten enthalten können. Das Originaldokument in seiner Ursprungssprache gilt als maßgebliche Quelle. Bei kritischen Informationen wird eine professionelle menschliche Übersetzung empfohlen. Wir übernehmen keine Haftung für Missverständnisse oder Fehlinterpretationen, die aus der Verwendung dieser Übersetzung entstehen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->