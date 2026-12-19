# Standortdaten visualisieren

![Ein sketchnoteartiger Überblick über diese Lektion](../../../../../translated_images/de/lesson-13.a259db1485021be7.webp)

> Sketchnote von [Nitya Narasimhan](https://github.com/nitya). Klicken Sie auf das Bild, um eine größere Version anzuzeigen.

Dieses Video gibt einen Überblick über Azure Maps mit IoT, einen Dienst, der in dieser Lektion behandelt wird.

[![Azure Maps – die Enterprise-Standortplattform von Microsoft Azure](https://img.youtube.com/vi/P5i2GFTtb2s/0.jpg)](https://www.youtube.com/watch?v=P5i2GFTtb2s)

> 🎥 Klicken Sie auf das Bild oben, um das Video anzusehen

## Quiz vor der Lektion

[Quiz vor der Lektion](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/25)

## Einführung

In der letzten Lektion haben Sie gelernt, wie Sie GPS-Daten Ihrer Sensoren mithilfe von serverlosem Code in einem Speichercontainer in der Cloud speichern. Nun erfahren Sie, wie Sie diese Punkte auf einer Azure-Karte visualisieren. Sie lernen, wie Sie eine Karte auf einer Webseite erstellen, was das GeoJSON-Datenformat ist und wie Sie damit alle erfassten GPS-Punkte auf Ihrer Karte darstellen.

In dieser Lektion behandeln wir:

* [Was ist Datenvisualisierung?](#what-is-data-visualization)
* [Kartendienste](#map-services)
* [Eine Azure Maps-Ressource erstellen](#create-an-azure-maps-resource)
* [Eine Karte auf einer Webseite anzeigen](#show-a-map-on-a-web-page)
* [Das GeoJSON-Format](#the-geojson-format)
* [GPS-Daten mithilfe von GeoJSON auf einer Karte darstellen](#plot-gps-data-on-a-map-using-geojson)

> 💁 In dieser Lektion arbeiten Sie in geringem Umfang mit HTML und JavaScript. Wenn Sie mehr über die Webentwicklung mit HTML und JavaScript erfahren möchten, sehen Sie sich Folgendes an: [Webentwicklung für Anfänger](https://github.com/microsoft/Web-Dev-For-Beginners).

## Was ist Datenvisualisierung?

Bei der Datenvisualisierung geht es, wie der Name schon sagt, darum, Daten so darzustellen, dass sie für Menschen leichter verständlich sind. Sie wird meist mit Diagrammen und Grafiken in Verbindung gebracht, umfasst aber jede bildliche Darstellung von Daten, die Menschen dabei hilft, die Daten besser zu verstehen und Entscheidungen zu treffen.

Ein einfaches Beispiel: Im Farmprojekt haben Sie Einstellungen zur Bodenfeuchtigkeit erfasst. Eine Tabelle mit stündlich erfassten Bodenfeuchtigkeitsdaten vom 1. Juni 2021 könnte etwa so aussehen:

| Datum             | Messwert |
| ---------------- | ------: |
| 01/06/2021 00:00 |     257 |
| 01/06/2021 01:00 |     268 |
| 01/06/2021 02:00 |     295 |
| 01/06/2021 03:00 |     305 |
| 01/06/2021 04:00 |     325 |
| 01/06/2021 05:00 |     359 |
| 01/06/2021 06:00 |     398 |
| 01/06/2021 07:00 |     410 |
| 01/06/2021 08:00 |     429 |
| 01/06/2021 09:00 |     451 |
| 01/06/2021 10:00 |     460 |
| 01/06/2021 11:00 |     452 |
| 01/06/2021 12:00 |     420 |
| 01/06/2021 13:00 |     408 |
| 01/06/2021 14:00 |     431 |
| 01/06/2021 15:00 |     462 |
| 01/06/2021 16:00 |     432 |
| 01/06/2021 17:00 |     402 |
| 01/06/2021 18:00 |     387 |
| 01/06/2021 19:00 |     360 |
| 01/06/2021 20:00 |     358 |
| 01/06/2021 21:00 |     354 |
| 01/06/2021 22:00 |     356 |
| 01/06/2021 23:00 |     362 |

Als Mensch kann es schwierig sein, diese Daten zu verstehen. Es ist eine Wand aus Zahlen ohne erkennbare Bedeutung. Als ersten Schritt zur Visualisierung dieser Daten können Sie sie in einem Liniendiagramm darstellen:

![Ein Liniendiagramm der obigen Daten](../../../../../translated_images/de/chart-soil-moisture.fd6d9d0cdc0b5f75.webp)

Dies lässt sich weiter verbessern, indem eine Linie angezeigt wird, die angibt, wann das automatische Bewässerungssystem bei einem Bodenfeuchtigkeitsmesswert von 450 eingeschaltet wurde:

![Ein Liniendiagramm der Bodenfeuchtigkeit mit einer Linie bei 450](../../../../../translated_images/de/chart-soil-moisture-relay.fbb391236d34a64d.webp)

Dieses Diagramm zeigt auf einen Blick sowohl die Bodenfeuchtigkeitswerte als auch die Zeitpunkte, zu denen das Bewässerungssystem eingeschaltet wurde.

Diagramme sind nicht das einzige Mittel zur Visualisierung von Daten. IoT-Geräte zur Wetterüberwachung können über Web- oder Mobil-Apps Wetterbedingungen mithilfe von Symbolen darstellen, beispielsweise mit einer Wolke für bewölkte Tage, einer Regenwolke für Regentage und so weiter. Es gibt sehr viele Möglichkeiten, Daten zu visualisieren – manche sind ernst, andere unterhaltsam.

✅ Überlegen Sie, wie Sie Daten bereits visualisiert gesehen haben. Welche Methoden waren am verständlichsten und haben Ihnen dabei geholfen, am schnellsten Entscheidungen zu treffen?

Die besten Visualisierungen ermöglichen es Menschen, schnell Entscheidungen zu treffen. Beispielsweise ist eine Anzeigewand mit Messgeräten, die alle möglichen Werte von Industriemaschinen anzeigen, schwer zu erfassen. Ein blinkendes rotes Licht bei einer Störung ermöglicht es einem Menschen dagegen, eine Entscheidung zu treffen. Manchmal ist ein blinkendes Licht die beste Visualisierung!

Bei der Arbeit mit GPS-Daten kann es am verständlichsten sein, die Daten auf einer Karte darzustellen. Eine Karte mit Lieferwagen kann beispielsweise den Mitarbeitenden in einer Verarbeitungsanlage zeigen, wann die Fahrzeuge eintreffen. Zeigt diese Karte nicht nur Symbole der Lieferwagen an ihren aktuellen Standorten, sondern auch, was sie geladen haben, können die Mitarbeitenden in der Anlage entsprechend planen. Sehen sie einen Kühlwagen in der Nähe, wissen sie, dass sie Platz in einem Kühlraum vorbereiten müssen.

## Kartendienste

Die Arbeit mit Karten ist interessant, und es stehen viele Karten zur Auswahl, etwa Bing Maps, Leaflet, Open Street Maps und Google Maps. In dieser Lektion lernen Sie [Azure Maps](https://azure.microsoft.com/services/azure-maps/?WT.mc_id=academic-17441-jabenn) kennen und erfahren, wie Sie damit Ihre GPS-Daten anzeigen können.

![Das Azure Maps-Logo](../../../../../translated_images/de/azure-maps-logo.35d01dcfbd81fe61.webp)

Azure Maps ist „eine Sammlung von Geodatendiensten und SDKs, die aktuelle Kartendaten nutzen, um Web- und Mobilanwendungen geografischen Kontext bereitzustellen“. Entwicklerinnen und Entwicklern stehen Tools zur Verfügung, mit denen sie ansprechende, interaktive Karten erstellen können. Diese können beispielsweise empfohlene Routen anzeigen, Informationen zu Verkehrsstörungen bereitstellen, Indoor-Navigation und Suchfunktionen bieten sowie Höheninformationen und Wetterdienste bereitstellen und vieles mehr.

✅ Probieren Sie einige [Codebeispiele für Karten](https://docs.microsoft.com/samples/browse?WT.mc_id=academic-17441-jabenn&products=azure-maps)

Sie können Karten als leere Leinwand, als Kacheln, als Satellitenbilder, als Satellitenbilder mit eingeblendeten Straßen, in verschiedenen Graustufen, mit schattiertem Relief zur Anzeige der Höhenlage, als Nachtansicht oder mit hohem Kontrast anzeigen. Durch die Integration mit [Azure Event Grid](https://azure.microsoft.com/services/event-grid/?WT.mc_id=academic-17441-jabenn)können Sie Ihre Karten in Echtzeit aktualisieren. Sie können das Verhalten und Aussehen Ihrer Karten steuern, indem Sie verschiedene Steuerelemente aktivieren, damit die Karte auf Ereignisse wie Zusammendrücken, Ziehen und Klicken reagiert. Um das Aussehen Ihrer Karte anzupassen, können Sie Ebenen mit Blasen, Linien, Polygonen, Heatmaps und mehr hinzufügen. Welchen Kartenstil Sie implementieren, hängt von Ihrer Wahl des SDK ab.

Sie können auf die Azure Maps-APIs zugreifen, indem Sie die [REST-API](https://docs.microsoft.com/javascript/api/azure-maps-rest/?WT.mc_id=academic-17441-jabenn&view=azure-maps-typescript-latest)verwenden, das [Web-SDK](https://docs.microsoft.com/azure/azure-maps/how-to-use-map-control?WT.mc_id=academic-17441-jabenn)oder, wenn Sie eine mobile App entwickeln, das [Android-SDK](https://docs.microsoft.com/azure/azure-maps/how-to-use-android-map-control-library?WT.mc_id=academic-17441-jabenn&pivots=programming-language-java-android).

In dieser Lektion verwenden Sie das Web-SDK, um eine Karte zu zeichnen und den Pfad des GPS-Standorts Ihres Sensors anzuzeigen.

## Eine Azure Maps-Ressource erstellen

Als Erstes erstellen Sie ein Azure Maps-Konto.

### Aufgabe – eine Azure Maps-Ressource erstellen

1. Führen Sie im Terminal oder in der Eingabeaufforderung den folgenden Befehl aus, um in Ihrer `gps-sensor` Ressourcengruppe eine Azure Maps-Ressource zu erstellen:

    ```sh
    az maps account create --name gps-sensor \
                           --resource-group gps-sensor \
                           --accept-tos \
                           --sku S1
    ```

    Dadurch wird eine Azure Maps-Ressource mit dem Namen `gps-sensor`erstellt. Dabei wird die Stufe `S1`verwendet. Dies ist eine kostenpflichtige Stufe mit zahlreichen Funktionen, bei der jedoch großzügige kostenlose Kontingente enthalten sind.

    > 💁 To see the cost of using Azure Maps, check out the [Azure Maps pricing page](https://azure.microsoft.com/pricing/details/azure-maps/?WT.mc_id=academic-17441-jabenn).

1. Sie benötigen einen API-Schlüssel für die Kartenressource. Rufen Sie diesen Schlüssel mit dem folgenden Befehl ab:

    ```sh
    az maps account keys list --name gps-sensor \
                              --resource-group gps-sensor \
                              --output table
    ```

    Kopieren Sie den `PrimaryKey` Wert.

## Eine Karte auf einer Webseite anzeigen

Nun können Sie den nächsten Schritt ausführen und Ihre Karte auf einer Webseite anzeigen. Wir verwenden nur eine `html` Datei für Ihre kleine Web-App. Beachten Sie, dass eine Web-App in einer Produktions- oder Teamumgebung wahrscheinlich aus mehr Komponenten besteht.!

### Aufgabe – eine Karte auf einer Webseite anzeigen

1. Erstellen Sie irgendwo auf Ihrem lokalen Computer einen Ordner und darin eine Datei namens index.html. Fügen Sie HTML-Markup ein, das eine Karte enthält:

    ```html
    <html>
    <head>
        <style>
            #myMap {
                width:100%;
                height:100%;
            }
        </style>
    </head>
    
    <body onload="init()">
        <div id="myMap"></div>
    </body>
    </html>
    ```

    Die Karte wird im `myMap` `div`geladen. Ein paar Formatierungsregeln sorgen dafür, dass sie die gesamte Breite und Höhe der Seite einnimmt.

    > 🎓 a `div` is a section of a web page that can be named and styled.

1. Fügen Sie unter dem öffnenden `<head>` -Tag ein externes Stylesheet zur Steuerung der Kartendarstellung sowie ein externes Skript aus dem Web-SDK zur Steuerung des Verhaltens hinzu:

    ```html
    <link rel="stylesheet" href="https://atlas.microsoft.com/sdk/javascript/mapcontrol/2/atlas.min.css" type="text/css" />
    <script src="https://atlas.microsoft.com/sdk/javascript/mapcontrol/2/atlas.min.js"></script>
    ```

    Dieses Stylesheet enthält die Einstellungen für das Aussehen der Karte, und die Skriptdatei enthält Code zum Laden der Karte. Das Hinzufügen dieses Codes ähnelt dem Einbinden von C++-Headerdateien oder dem Importieren von Python-Modulen.

1. Fügen Sie unter diesem Skript einen Skriptblock hinzu, um die Karte zu starten.

    ```javascript
    <script type='text/javascript'>
        function init() {
            var map = new atlas.Map('myMap', {
                center: [-122.26473, 47.73444],
                zoom: 12,
                authOptions: {
                    authType: "subscriptionKey",
                    subscriptionKey: "<subscription_key>",

                }
            });
        }
    </script>
    ```

    Ersetzen Sie `<subscription_key>` durch den API-Schlüssel Ihres Azure Maps-Kontos.

    If you open your `index.html` page in a web browser, you should see a map loaded, and focused on the Seattle area.

    ![A map showing Seattle, a city in Washington State, USA](../../../../../translated_images/de/map-image.8fb2c53eb23ef39c.webp)

    ✅ Experiment with the zoom and center parameters to change your map display. You can add different coordinates corresponding to your data's latitude and longitude to re-center the map.

> 💁 Eine bessere Möglichkeit, lokal mit Web-Apps zu arbeiten, ist die Installation von [http-server](https://www.npmjs.com/package/http-server). Sie benötigen [node.js](https://nodejs.org/) und [npm](https://www.npmjs.com/) , bevor Sie dieses Tool verwenden können. Sobald diese Tools installiert sind, können Sie zum Speicherort Ihrer `index.html` Datei navigieren und Folgendes eingeben: `http-server`. Die Web-App wird auf einem lokalen Webserver geöffnet [http://127.0.0.1:8080/](http://127.0.0.1:8080/).

## Das GeoJSON-Format

Nachdem Sie Ihre Web-App eingerichtet haben und die Karte angezeigt wird, müssen Sie GPS-Daten aus Ihrem Speicherkonto abrufen und sie in einer Ebene aus Markierungen über der Karte anzeigen. Bevor wir das tun, sehen wir uns das [GeoJSON](https://wikipedia.org/wiki/GeoJSON) -Format an, das Azure Maps erfordert.

[GeoJSON](https://geojson.org/) ist eine offene JSON-Standardspezifikation mit einer speziellen Formatierung für geografische Daten. Sie können sich damit vertraut machen, indem Sie Beispieldaten mit [geojson.io](https://geojson.io)testen. Dieses nützliche Tool eignet sich auch zum Debuggen von GeoJSON-Dateien.

Beispieldaten im GeoJSON-Format sehen etwa so aus:

```json
{
  "type": "FeatureCollection",
  "features": [
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          -2.10237979888916,
          57.164918677004714
        ]
      }
    }
  ]
}
```

Besonders interessant ist, wie die Daten als `Feature` innerhalb eines `FeatureCollection`verschachtelt sind. Innerhalb dieses Objekts finden Sie `geometry` mit der `coordinates` für Längen- und Breitengrad.

✅ Achten Sie beim Erstellen Ihres GeoJSON besonders auf die Reihenfolge von `latitude` und `longitude` im Objekt, andernfalls werden Ihre Punkte nicht an den richtigen Stellen angezeigt! GeoJSON erwartet für Punkte die Daten in der Reihenfolge `lon,lat` und nicht `lat,lon`.

`Geometry` kann verschiedene Typen haben, beispielsweise einen einzelnen Punkt oder ein Polygon. In diesem Beispiel handelt es sich um einen Punkt mit zwei angegebenen Koordinaten: dem Längengrad und dem Breitengrad.

✅ Azure Maps unterstützt das standardmäßige GeoJSON-Format sowie einige [erweiterte Funktionen](https://docs.microsoft.com/azure/azure-maps/extend-geojson?WT.mc_id=academic-17441-jabenn) , darunter die Möglichkeit, Kreise und andere Geometrien zu zeichnen.

## GPS-Daten mithilfe von GeoJSON auf einer Karte darstellen

Nun können Sie Daten aus dem Speicher abrufen, den Sie in der vorherigen Lektion eingerichtet haben. Zur Erinnerung: Die Daten sind als mehrere Dateien im Blob-Speicher abgelegt. Sie müssen die Dateien daher abrufen und analysieren, damit Azure Maps die Daten verwenden kann.

### Aufgabe – den Zugriff einer Webseite auf den Speicher konfigurieren

Wenn Sie einen Aufruf an Ihren Speicher senden, um die Daten abzurufen, werden Sie möglicherweise überrascht sein, Fehler in der Konsole Ihres Browsers zu sehen. Das liegt daran, dass Sie Berechtigungen für [CORS](https://developer.mozilla.org/docs/Web/HTTP/CORS) für diesen Speicher festlegen müssen, damit externe Web-Apps seine Daten lesen können.

> 🎓 CORS steht für „Cross-Origin Resource Sharing“ und muss in Azure aus Sicherheitsgründen in der Regel ausdrücklich festgelegt werden. Dadurch wird verhindert, dass unerwartete Websites auf Ihre Daten zugreifen können.

1. Führen Sie den folgenden Befehl aus, um CORS zu aktivieren:

    ```sh
    az storage cors add --methods GET \
                        --origins "*" \
                        --services b \
                        --account-name <storage_name> \
                        --account-key <key1>
    ```

    Ersetzen Sie `<storage_name>` durch den Namen Ihres Speicherkontos. Ersetzen Sie `<key1>` durch den Kontoschlüssel Ihres Speicherkontos.

    This command allows any website (the wildcard `*` means any) to make a *GET* request, that is get data, from your storage account. The `--services b` means only apply this setting for blobs.

### Aufgabe – GPS-Daten aus dem Speicher laden

1. Ersetzen Sie den gesamten Inhalt der `init` Funktion durch den folgenden Code:

    ```javascript
    fetch("https://<storage_name>.blob.core.windows.net/gps-data/?restype=container&comp=list")
        .then(response => response.text())
        .then(str => new window.DOMParser().parseFromString(str, "text/xml"))
        .then(xml => {
            let blobList = Array.from(xml.querySelectorAll("Url"));
                blobList.forEach(async blobUrl => {
                    loadJSON(blobUrl.innerHTML)                
        });
    })
    .then( response => {
        map = new atlas.Map('myMap', {
            center: [-122.26473, 47.73444],
            zoom: 14,
            authOptions: {
                authType: "subscriptionKey",
                subscriptionKey: "<subscription_key>",
    
            }
        });
        map.events.add('ready', function () {
            var source = new atlas.source.DataSource();
            map.sources.add(source);
            map.layers.add(new atlas.layer.BubbleLayer(source));
            source.add(features);
        })
    })
    ```

    Ersetzen Sie `<storage_name>` durch den Namen Ihres Speicherkontos. Ersetzen Sie `<subscription_key>` durch den API-Schlüssel Ihres Azure Maps-Kontos.

    There are several things happening here. First, the code fetches your GPS data from your blob container using a URL endpoint built using your storage account name. This URL retrieves from `gps-data`, indicating the resource type is a container (`restype=container`), and lists information about all the blobs. This list won't return the blobs themselves, but will return a URL for each blob that can be used to load the blob data.

    > 💁 You can put this URL into your browser to see details of all the blobs in your container. Each item will have a `Url` property that you can also load in your browser to see the contents of the blob.

    This code then loads each blob, calling a `loadJSON` function, which will be created next. It then creates the map control, and adds code to the `ready` event. This event is called when the map is displayed on the web page.

    The ready event creates an Azure Maps data source - a container that contains GeoJSON data that will be populated later. This data source is then used to create a bubble layer - that is a set of circles on the map centered over each point in the GeoJSON.

1. Fügen Sie die `loadJSON` Funktion unterhalb der `init` Funktion zu Ihrem Skriptblock hinzu:

    ```javascript
    var map, features;

    function loadJSON(file) {
        var xhr = new XMLHttpRequest();
        features = [];
        xhr.onreadystatechange = function () {
            if (xhr.readyState === XMLHttpRequest.DONE) {
                if (xhr.status === 200) {
                    gps = JSON.parse(xhr.responseText)
                    features.push(
                        new atlas.data.Feature(new atlas.data.Point([parseFloat(gps.gps.lon), parseFloat(gps.gps.lat)]))
                    )
                }
            }
        };
        xhr.open("GET", file, true);
        xhr.send();
    }    
    ```

    Diese Funktion wird von der Fetch-Routine aufgerufen, um die JSON-Daten zu durchlaufen und sie in GeoJSON-Längen- und Breitengradkoordinaten umzuwandeln.
    Nach dem Parsen werden die Daten als Teil eines GeoJSON `Feature`. Die Karte wird initialisiert und kleine Kreise erscheinen entlang des Pfads, den Ihre Daten darstellen:

1. Laden Sie die HTML-Seite in Ihrem Browser. Die Karte wird geladen, anschließend werden alle GPS-Daten aus dem Speicher geladen und auf der Karte dargestellt.

    ![Eine Karte des Saint Edward State Park in der Nähe von Seattle mit Kreisen, die einen Pfad am Rand des Parks zeigen](../../../../../translated_images/de/map-path.896832e72dc696ff.webp)

> 💁 Diesen Code finden Sie im [Code](../../../../../3-transport/lessons/3-visualize-location-data/code) Ordner.

---

## 🚀 Herausforderung

Es ist schön, statische Daten als Markierungen auf einer Karte anzeigen zu können. Können Sie diese Web-App so erweitern, dass sie Animationen hinzufügt und den zeitlichen Verlauf der Markierungen anhand der JSON-Dateien mit Zeitstempeln darstellt? Hier finden Sie [einige Beispiele](https://azuremapscodesamples.azurewebsites.net/) für Animationen in Karten.

## Quiz nach der Vorlesung

[Quiz nach der Vorlesung](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/26)

## Wiederholung und Selbststudium

Azure Maps eignet sich besonders gut für die Arbeit mit IoT-Geräten.

* Informieren Sie sich über einige der Anwendungsfälle in der [Azure Maps-Dokumentation auf Microsoft Docs](https://docs.microsoft.com/azure/azure-maps/tutorial-iot-hub-maps?WT.mc_id=academic-17441-jabenn).
* Vertiefen Sie Ihre Kenntnisse zur Kartenerstellung und zu Wegpunkten mit dem [selbstgesteuerten Lernmodul „Erstellen Sie Ihre erste App zur Routenplanung mit Azure Maps“ auf Microsoft Learn](https://docs.microsoft.com/learn/modules/create-your-first-app-with-azure-maps/?WT.mc_id=academic-17441-jabenn).

## Aufgabe

[Stellen Sie Ihre App bereit](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Haftungsausschluss**:
Dieses Dokument wurde mit dem KI-Übersetzungsdienst [Co-op Translator](https://github.com/Azure/co-op-translator) übersetzt. Obwohl wir uns um Genauigkeit bemühen, beachten Sie bitte, dass automatisierte Übersetzungen Fehler oder Ungenauigkeiten enthalten können. Das Originaldokument in seiner Ursprungssprache gilt als maßgebliche Quelle. Bei kritischen Informationen wird eine professionelle menschliche Übersetzung empfohlen. Wir übernehmen keine Haftung für Missverständnisse oder Fehlinterpretationen, die aus der Verwendung dieser Übersetzung entstehen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->