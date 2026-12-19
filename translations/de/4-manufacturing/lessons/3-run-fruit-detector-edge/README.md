# Führen Sie Ihren Fruchtdetektor am Edge aus

![Eine Sketchnote-Übersicht zu dieser Lektion](../../../../../translated_images/de/lesson-17.bc333c3c35ba8e42.webp)

> Sketchnote von [Nitya Narasimhan](https://github.com/nitya). Klicken Sie auf das Bild, um eine größere Version anzuzeigen.

Dieses Video gibt einen Überblick über die Ausführung von Bildklassifikatoren auf IoT-Geräten – das Thema dieser Lektion.

[![Custom Vision AI auf Azure IoT Edge](https://img.youtube.com/vi/_K5fqGLO8us/0.jpg)](https://www.youtube.com/watch?v=_K5fqGLO8us)

## Quiz vor der Lektion

[Quiz vor der Lektion](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/33)

## Einführung

In der letzten Lektion haben Sie Ihren Bildklassifikator verwendet, um reifes und unreifes Obst zu klassifizieren. Dazu haben Sie ein von der Kamera Ihres IoT-Geräts aufgenommenes Bild über das Internet an einen Clouddienst gesendet. Diese Aufrufe dauern eine gewisse Zeit, kosten Geld und können je nach Art der verwendeten Bilddaten Auswirkungen auf den Datenschutz haben.

In dieser Lektion erfahren Sie, wie Sie (ML) Modelle am Edge ausführen – auf IoT-Geräten in Ihrem eigenen Netzwerk statt in der Cloud. Sie erfahren mehr über die Vor- und Nachteile von Edge Computing im Vergleich zu Cloud Computing, wie Sie Ihr KI-Modell am Edge bereitstellen und wie Sie von Ihrem IoT-Gerät darauf zugreifen.

In dieser Lektion behandeln wir:

* [Edge Computing](#edge-computing)
* [Azure IoT Edge](#Azure-IoT-Edge)
* [Ein IoT Edge-Gerät registrieren](#register-an-iot-edge-device)
* [Ein IoT Edge-Gerät einrichten](#set-up-an-iot-edge-device)
* [Ihr Modell exportieren](#export-your-model)
* [Ihren Container für die Bereitstellung vorbereiten](#prepare-your-container-for-deployment)
* [Ihren Container bereitstellen](#deploy-your-container)
* [Ihr IoT Edge-Gerät verwenden](#use-your-iot-edge-device)

## Edge Computing

Beim Edge Computing werden Computer eingesetzt, die IoT-Daten möglichst nahe am Ort ihrer Erzeugung verarbeiten. Statt diese Verarbeitung in der Cloud durchzuführen, wird sie an den Rand der Cloud verlagert – in Ihr internes Netzwerk.

![Ein Architekturdiagramm mit Internetdiensten in der Cloud und IoT-Geräten in einem lokalen Netzwerk](../../../../../translated_images/de/cloud-without-edge.b4da641f6022c95e.webp)

In den bisherigen Lektionen haben Ihre Geräte Daten erfasst und zur Analyse an die Cloud gesendet, wo serverlose Funktionen oder KI-Modelle ausgeführt wurden.

![Ein Architekturdiagramm mit IoT-Geräten in einem lokalen Netzwerk, die eine Verbindung zu Edge-Geräten herstellen, welche ihrerseits mit der Cloud verbunden sind](../../../../../translated_images/de/cloud-with-edge.1e26462c62c126fe.webp)

Beim Edge Computing werden einige Clouddienste aus der Cloud auf Computer verlagert, die sich im selben Netzwerk wie die IoT-Geräte befinden. Sie kommunizieren nur bei Bedarf mit der Cloud. Sie können beispielsweise KI-Modelle auf Edge-Geräten ausführen, um den Reifegrad von Obst zu analysieren, und nur Analyseergebnisse an die Cloud senden, etwa die Anzahl reifer und unreifer Früchte.

✅ Denken Sie an die IoT-Anwendungen, die Sie bisher erstellt haben. Welche Teile davon könnten an den Edge verlagert werden?

### Vorteile

Die Vorteile von Edge Computing sind:

1. **Geschwindigkeit** – Edge Computing eignet sich ideal für zeitkritische Daten, da Aktionen im selben Netzwerk wie das Gerät ausgeführt werden, statt Aufrufe über das Internet zu senden. Dadurch sind höhere Geschwindigkeiten möglich, da interne Netzwerke wesentlich schneller sein können als Internetverbindungen und die Daten eine deutlich kürzere Strecke zurücklegen.

    > 💁 Auch wenn Glasfaserkabel für Internetverbindungen Daten mit Lichtgeschwindigkeit übertragen können, dauert es eine gewisse Zeit, bis Daten Cloudanbieter rund um die Welt erreichen. Wenn Sie beispielsweise Daten aus Europa an Clouddienste in den USA senden, benötigt allein die Übertragung der Daten durch ein Glasfaserkabel über den Atlantik mindestens 28 ms. Dabei sind die Zeit für den Weg zum Transatlantikkabel, die Umwandlung elektrischer in Lichtsignale und zurück am anderen Ende sowie der Weg vom Glasfaserkabel zum Cloudanbieter noch nicht berücksichtigt.

    Beim Edge Computing wird außerdem weniger Netzwerkverkehr benötigt. Dadurch sinkt das Risiko, dass Ihre Daten aufgrund einer Überlastung der begrenzten Bandbreite Ihrer Internetverbindung langsamer übertragen werden.

1. **Fernzugriff** – Edge Computing funktioniert auch bei eingeschränkter oder fehlender Verbindung oder wenn eine dauerhafte Verbindung zu teuer ist. Das ist beispielsweise bei Einsätzen in humanitären Katastrophengebieten mit begrenzter Infrastruktur oder in Entwicklungsländern der Fall.

1. **Geringere Kosten** – Werden Datenerfassung, Speicherung und Analyse sowie das Auslösen von Aktionen auf einem Edge-Gerät durchgeführt, sinkt die Nutzung von Clouddiensten. Dadurch können sich die Gesamtkosten Ihrer IoT-Anwendung verringern. In letzter Zeit sind vermehrt Geräte für Edge Computing auf den Markt gekommen, beispielsweise KI-Beschleunigerplatinen wie das [Jetson Nano von NVIDIA](https://developer.nvidia.com/embedded/jetson-nano-developer-kit), auf denen KI-Workloads mithilfe GPU-basierter Hardware auf Geräten ausgeführt werden können, die weniger als US$100.

1. **Datenschutz und Sicherheit** – Beim Edge Computing bleiben die Daten in Ihrem Netzwerk und werden nicht in die Cloud hochgeladen. Dies ist häufig für sensible und personenbezogene Daten vorzuziehen, insbesondere weil die Daten nach der Analyse nicht gespeichert werden müssen. Dadurch verringert sich das Risiko von Datenlecks erheblich. Beispiele hierfür sind medizinische Daten und Aufnahmen von Überwachungskameras.

1. **Umgang mit unsicheren Geräten** – Wenn Sie Geräte mit bekannten Sicherheitslücken haben, die Sie nicht direkt mit Ihrem Netzwerk oder dem Internet verbinden möchten, können Sie sie mit einem separaten Netzwerk verbinden, an das ein IoT Edge-Gateway angeschlossen ist. Dieses Edge-Gerät kann dann ebenfalls mit Ihrem umfassenderen Netzwerk oder dem Internet verbunden sein und den Datenverkehr in beide Richtungen verwalten.

1. **Unterstützung inkompatibler Geräte** – Wenn Sie Geräte haben, die keine Verbindung zu IoT Hub herstellen können, etwa Geräte, die nur HTTP-Verbindungen verwenden können, oder Geräte, die ausschließlich Bluetooth zur Verbindung nutzen, können Sie ein IoT Edge-Gerät als Gateway einsetzen, das Nachrichten an IoT Hub weiterleitet.

✅ Recherchieren Sie: Welche weiteren Vorteile könnte Edge Computing haben?

### Nachteile

Edge Computing hat auch Nachteile. In manchen Fällen ist die Cloud möglicherweise die bessere Wahl:

1. **Skalierbarkeit und Flexibilität** – Cloud Computing kann sich in Echtzeit an Netzwerk- und Datenanforderungen anpassen, indem Server und andere Ressourcen hinzugefügt oder reduziert werden. Für zusätzliche Edge-Computer müssen manuell weitere Geräte hinzugefügt werden.

1. **Zuverlässigkeit und Ausfallsicherheit** – Cloud Computing bietet häufig mehrere Server an verschiedenen Standorten für Redundanz und Notfallwiederherstellung. Um am Edge dieselbe Redundanz zu erreichen, sind hohe Investitionen und umfangreiche Konfigurationsarbeiten erforderlich.

1. **Wartung** – Cloudanbieter kümmern sich um Systemwartung und Updates.

✅ Recherchieren Sie: Welche weiteren Nachteile könnte Edge Computing haben?

Die Nachteile sind im Grunde das Gegenteil der Vorteile der Cloud: Sie müssen diese Geräte selbst entwickeln und verwalten, statt auf das Fachwissen und die Skalierbarkeit von Cloudanbietern zurückzugreifen.

Einige Risiken werden durch die Eigenschaften von Edge Computing abgemildert. Wenn beispielsweise ein Edge-Gerät in einer Fabrik Maschinendaten erfasst, müssen Sie bestimmte Notfallszenarien nicht berücksichtigen. Fällt der Strom in der Fabrik aus, brauchen Sie kein Ersatz-Edge-Gerät, denn auch die Maschinen, die die vom Edge-Gerät verarbeiteten Daten erzeugen, haben keinen Strom.

Bei IoT-Systemen ist oft eine Kombination aus Cloud und Edge Computing sinnvoll. Dabei werden die jeweiligen Dienste entsprechend den Anforderungen des Systems, seiner Kunden und seiner Betreiber eingesetzt.

## Azure IoT Edge

![Das Azure IoT Edge-Logo](../../../../../translated_images/de/azure-iot-edge-logo.c1c076749b5cba2e.webp)

Azure IoT Edge ist ein Dienst, mit dem Sie Workloads aus der Cloud an den Edge verlagern können. Sie richten ein Gerät als Edge-Gerät ein und können dann über die Cloud Code auf diesem Edge-Gerät bereitstellen. So können Sie die Möglichkeiten der Cloud und des Edge kombinieren.

> 🎓 *Workloads* ist ein Begriff für jeden Dienst, der eine bestimmte Aufgabe ausführt, etwa KI-Modelle, Anwendungen oder serverlose Funktionen.

Sie können beispielsweise einen Bildklassifikator in der Cloud trainieren und ihn anschließend aus der Cloud auf einem Edge-Gerät bereitstellen. Ihr IoT-Gerät sendet Bilder dann zur Klassifizierung an das Edge-Gerät, statt sie über das Internet zu übertragen. Wenn Sie eine neue Version des Modells bereitstellen möchten, können Sie es in der Cloud trainieren und mithilfe von IoT Edge das Modell auf dem Edge-Gerät aktualisieren.

> 🎓 Software, die auf IoT Edge bereitgestellt wird, wird als *Module*. bezeichnet. IoT Edge führt standardmäßig Module aus, die mit IoT Hub kommunizieren, etwa die `edgeAgent` und `edgeHub` Module. Wenn Sie einen Bildklassifikator bereitstellen, wird er als zusätzliches Modul bereitgestellt.

IoT Edge ist in IoT Hub integriert. Daher können Sie Edge-Geräte mit demselben Dienst verwalten, den Sie auch für die Verwaltung von IoT-Geräten verwenden würden – mit derselben Sicherheitsstufe.

IoT Edge führt Code aus *Containern* – eigenständigen Anwendungen, die isoliert von den übrigen Anwendungen auf Ihrem Computer ausgeführt werden. Wenn Sie einen Container ausführen, verhält er sich wie ein separater Computer innerhalb Ihres Computers, auf dem eigene Software, Dienste und Anwendungen laufen. Meist können Container nicht auf Elemente Ihres Computers zugreifen, es sei denn, Sie geben beispielsweise einen Ordner für den Container frei. Der Container stellt dann Dienste über einen offenen Port bereit, mit dem Sie sich verbinden oder den Sie für Ihr Netzwerk freigeben können.

![Eine Webanfrage, die an einen Container weitergeleitet wird](../../../../../translated_images/de/container-web-browser.4ee81dd4f0d8838c.webp)

Sie können beispielsweise einen Container mit einer Website auf Port 80, dem standardmäßigen HTTP-Port, verwenden und diesen Port dann ebenfalls auf Port 80 Ihres Computers freigeben.

✅ Recherchieren Sie: Informieren Sie sich über Container und Dienste wie Docker oder Moby.

Mit Custom Vision können Sie Bildklassifikatoren herunterladen und als Container bereitstellen, entweder direkt auf einem Gerät oder über IoT Edge. Sobald sie in einem Container ausgeführt werden, können Sie über dieselbe REST-API wie bei der Cloudversion darauf zugreifen. Der Endpunkt verweist dabei jedoch auf das Edge-Gerät, auf dem der Container ausgeführt wird.

## Ein IoT Edge-Gerät registrieren

Um ein IoT Edge-Gerät zu verwenden, muss es in IoT Hub registriert werden.

### Aufgabe – Ein IoT Edge-Gerät registrieren

1. Erstellen Sie in der Ressourcengruppe `fruit-quality-detector` einen IoT Hub. Geben Sie ihm einen eindeutigen Namen, der auf `fruit-quality-detector`.

1. basiert. Registrieren Sie in Ihrem IoT Hub ein IoT Edge-Gerät namens `fruit-quality-detector-edge` . Der dazugehörige Befehl ähnelt dem für die Registrierung eines Geräts ohne Edge verwendeten Befehl. Sie müssen jedoch das Flag `--edge-enabled` übergeben.

    ```sh
    az iot hub device-identity create --edge-enabled \
                                      --device-id fruit-quality-detector-edge \
                                      --hub-name <hub_name>
    ```

    Ersetzen Sie `<hub_name>` durch den Namen Ihres IoT Hub.

1. Rufen Sie mit dem folgenden Befehl die Verbindungszeichenfolge für Ihr Gerät ab:

    ```sh
    az iot hub device-identity connection-string show --device-id fruit-quality-detector-edge \
                                                      --output table \
                                                      --hub-name <hub_name>
    ```

    Ersetzen Sie `<hub_name>` durch den Namen Ihres IoT Hub.

    Take a copy of the connection string that is shown in the output.

## Ein IoT Edge-Gerät einrichten

Nachdem Sie die Registrierung des Edge-Geräts in IoT Hub erstellt haben, können Sie das Edge-Gerät einrichten.

### Aufgabe – IoT Edge Runtime installieren und starten

**Die IoT Edge Runtime führt nur Linux-Container aus.** Sie kann unter Linux oder unter Windows mithilfe virtueller Linux-Computer ausgeführt werden.

* Wenn Sie einen Raspberry Pi als IoT-Gerät verwenden, läuft darauf eine unterstützte Linux-Version, auf der die IoT Edge Runtime ausgeführt werden kann. Folgen Sie der Anleitung [Azure IoT Edge für Linux installieren in der Microsoft-Dokumentation](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge?WT.mc_id=academic-17441-jabenn) um IoT Edge zu installieren und die Verbindungszeichenfolge festzulegen.

    > 💁 Denken Sie daran: Raspberry Pi OS ist eine Variante von Debian Linux.

* Wenn Sie keinen Raspberry Pi, sondern einen Linux-Computer verwenden, können Sie die IoT Edge Runtime darauf ausführen. Folgen Sie der Anleitung [Azure IoT Edge für Linux installieren in der Microsoft-Dokumentation](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge?WT.mc_id=academic-17441-jabenn) um IoT Edge zu installieren und die Verbindungszeichenfolge festzulegen.

* Wenn Sie Windows verwenden, können Sie die IoT Edge Runtime in einer virtuellen Linux-Maschine installieren. Folgen Sie dazu dem Abschnitt [IoT Edge Runtime installieren und starten im Schnellstart Bereitstellen Ihres ersten IoT Edge-Moduls auf einem Windows-Gerät in der Microsoft-Dokumentation](https://docs.microsoft.com/azure/iot-edge/quickstart?WT.mc_id=academic-17441-jabenn#install-and-start-the-iot-edge-runtime). Sie können aufhören, sobald Sie den Abschnitt *Ein Modul bereitstellen* erreichen.

* Wenn Sie macOS verwenden, können Sie einen virtuellen Computer (VM) in der Cloud erstellen und als IoT Edge-Gerät verwenden. Dabei handelt es sich um Computer, die Sie in der Cloud erstellen und über das Internet aufrufen können. Sie können eine Linux-VM mit installierter IoT Edge Runtime erstellen. Folgen Sie der Anleitung [Virtuellen Computer mit IoT Edge erstellen](vm-iotedge.md) für die entsprechenden Schritte.

## Ihr Modell exportieren

Damit der Klassifikator am Edge ausgeführt werden kann, muss er aus Custom Vision exportiert werden. Custom Vision kann zwei Arten von Modellen generieren: Standardmodelle und kompakte Modelle. Kompakte Modelle verwenden verschiedene Techniken, um die Modellgröße zu verringern, sodass sie klein genug sind, um auf IoT-Geräte heruntergeladen und dort bereitgestellt zu werden.

Als Sie den Bildklassifikator erstellt haben, verwendeten Sie die Domäne *Food* . Diese Modellversion ist für das Training mit Lebensmittelbildern optimiert. In Custom Vision können Sie die Domäne Ihres Projekts ändern und anhand Ihrer Trainingsdaten ein neues Modell mit der neuen Domäne trainieren. Alle von Custom Vision unterstützten Domänen sind sowohl als Standard- als auch als kompakte Version verfügbar.

### Aufgabe – Trainieren Sie Ihr Modell mit der kompakten Domäne (kompakten) Food

1. Öffnen Sie das Custom Vision-Portal unter [CustomVision.ai](https://customvision.ai) und melden Sie sich an, falls es noch nicht geöffnet ist. Öffnen Sie dann Ihr `fruit-quality-detector` Projekt.

1. Wählen Sie die Schaltfläche **Einstellungen** aus (das ⚙-Symbol)

1. Wählen Sie in der Liste *Domänen* die Option *Food (kompakt)*

1. Unter *Exportfunktionen*, stellen Sie sicher, dass *Basisplattformen (Tensorflow, CoreML, ONNX, ...)* ausgewählt ist.

1. Wählen Sie unten auf der Seite „Einstellungen“ **Änderungen speichern**.

1. Trainieren Sie das Modell mit der Schaltfläche **Trainieren** und wählen Sie *Schnelltraining*.

### Aufgabe – Modell exportieren

Sobald das Modell trainiert wurde, muss es als Container exportiert werden.

1. Wählen Sie die Registerkarte **Leistung** und suchen Sie Ihre neueste Iteration, die mit der kompakten Domäne trainiert wurde.

1. Wählen Sie die Schaltfläche **Exportieren** oben aus.

1. Wählen Sie **DockerFile**, und wählen Sie dann eine Version aus, die zu Ihrem Edge-Gerät passt:

    * Wenn Sie IoT Edge auf einem Linux- oder Windows-Computer oder einer virtuellen Maschine ausführen, wählen Sie die *Linux* Version aus.
    * Wenn Sie IoT Edge auf einem Raspberry Pi ausführen, wählen Sie die *ARM (Raspberry Pi 3)* Version aus.

    > 🎓 Docker ist eines der beliebtesten Tools zur Verwaltung von Containern. Eine DockerFile enthält eine Reihe von Anweisungen zum Einrichten des Containers.

1. Wählen Sie **Exportieren** aus, damit Custom Vision die entsprechenden Dateien erstellt, und wählen Sie dann **Herunterladen** aus, um sie als ZIP-Datei herunterzuladen.

1. Speichern Sie die Dateien auf Ihrem Computer und entpacken Sie anschließend den Ordner.

## Container für die Bereitstellung vorbereiten

![Container werden erstellt und anschließend in eine Containerregistrierung übertragen. Von dort werden sie mithilfe von IoT Edge auf einem Edge-Gerät bereitgestellt.](../../../../../translated_images/de/container-edge-flow.c246050dd60ceefd.webp)

Nachdem Sie Ihr Modell heruntergeladen haben, muss es in einen Container eingebunden und anschließend in eine Containerregistrierung übertragen werden – einen Online-Speicherort, an dem Sie Container speichern können. IoT Edge kann den Container dann aus der Registrierung herunterladen und auf Ihr Gerät übertragen.

![Logo der Azure Container Registry](../../../../../translated_images/de/azure-container-registry-logo.09494206991d4b29.webp)

Die Containerregistrierung, die Sie in dieser Lektion verwenden, ist Azure Container Registry. Dies ist kein kostenloser Dienst. Um Kosten zu sparen, sollten Sie daher [Ihr Projekt bereinigen](../../../clean-up.md) sobald Sie fertig sind.

> 💁 Die Kosten für die Verwendung einer Azure Container Registry finden Sie auf der [Preisseite von Azure Container Registry](https://azure.microsoft.com/pricing/details/container-registry/?WT.mc_id=academic-17441-jabenn)

### Aufgabe – Docker installieren

Zum Erstellen und Bereitstellen des Klassifikators müssen Sie möglicherweise [Docker](https://www.docker.com/).

installieren. Dies ist nur erforderlich, wenn Sie den Container auf einem anderen Gerät erstellen möchten als dem, auf dem Sie IoT Edge installiert haben. Bei der Installation von IoT Edge wird Docker automatisch installiert.

1. Wenn Sie den Docker-Container auf einem anderen Gerät als Ihrem IoT Edge-Gerät erstellen, folgen Sie den Installationsanweisungen auf der [Docker-Installationsseite](https://www.docker.com/products/docker-desktop) um Docker Desktop oder die Docker-Engine zu installieren. Stellen Sie sicher, dass Docker nach der Installation ausgeführt wird.

### Aufgabe – Containerregistrierungsressource erstellen

1. Führen Sie den folgenden Befehl in Ihrem Terminal oder an der Eingabeaufforderung aus, um eine Azure Container Registry-Ressource zu erstellen:

    ```sh
    az acr create --resource-group fruit-quality-detector \
                  --sku Basic \
                  --name <Container registry name>
    ```

    Ersetzen Sie `<Container registry name>` durch einen eindeutigen Namen für Ihre Containerregistrierung, der nur Buchstaben und Zahlen enthält. Orientieren Sie sich dabei an `fruitqualitydetector`. Dieser Name wird Teil der URL für den Zugriff auf die Containerregistrierung und muss daher global eindeutig sein.

1. Melden Sie sich mit dem folgenden Befehl bei Azure Container Registry an:

    ```sh
    az acr login --name <Container registry name>
    ```

    Ersetzen Sie `<Container registry name>` durch den Namen Ihrer Containerregistrierung.

1. Versetzen Sie die Containerregistrierung mit dem folgenden Befehl in den Administratormodus, damit Sie ein Kennwort generieren können:

    ```sh
    az acr update --admin-enabled true \
                 --name <Container registry name>
    ```

    Ersetzen Sie `<Container registry name>` durch den Namen Ihrer Containerregistrierung.

1. Generieren Sie mit dem folgenden Befehl Kennwörter für Ihre Containerregistrierung:

    ```sh
     az acr credential renew --password-name password \
                             --output table \
                             --name <Container registry name>
    ```

    Ersetzen Sie `<Container registry name>` durch den Namen Ihrer Containerregistrierung.

    Take a copy of the value of `PASSWORD`, as you will need this later.

### Aufgabe – Container erstellen

Bei dem, was Sie aus Custom Vision heruntergeladen haben, handelte es sich um eine DockerFile mit Anweisungen zum Erstellen des Containers sowie um Anwendungscode, der im Container ausgeführt wird. Dieser Code hostet Ihr Custom-Vision-Modell und stellt eine REST-API für dessen Aufruf bereit. Mit Docker können Sie aus der DockerFile einen Container mit einem Tag erstellen und ihn anschließend in Ihre Containerregistrierung übertragen.

> 🎓 Container erhalten ein Tag, das ihren Namen und ihre Version festlegt. Wenn Sie einen Container aktualisieren müssen, können Sie ihn mit demselben Tag, aber einer neueren Version erstellen.

1. Öffnen Sie Ihr Terminal oder die Eingabeaufforderung und wechseln Sie zum entpackten Modell, das Sie aus Custom Vision heruntergeladen haben.

1. Führen Sie den folgenden Befehl aus, um das Image zu erstellen und mit einem Tag zu versehen:

    ```sh
    docker build --platform <platform> -t <Container registry name>.azurecr.io/classifier:v1 .
    ```

    Ersetzen Sie `<platform>` durch die Plattform, auf der dieser Container ausgeführt wird. Wenn Sie IoT Edge auf einem Raspberry Pi ausführen, setzen Sie diesen Wert auf `linux/armhf`, andernfalls auf `linux/amd64`.

    > 💁 If you are running this command from the device you are running IoT Edge from, such as running this from your Raspberry Pi, you can omit the `--platform <platform>` part as it defaults to the current platform.

    Replace `<Container registry name>` with the name you used for your container registry.

    > 💁 If you are running on Linux or Raspberry Pi OS you nay need to use `sudo` to run this command.

    Docker will build the image, configuring all the software needed. The image will then be tagged as `classifier:v1`.

    ```output
    ➜  d4ccc45da0bb478bad287128e1274c3c.DockerFile.Linux docker build --platform linux/amd64 -t  fruitqualitydetectorjimb.azurecr.io/classifier:v1 .
    [+] Building 102.4s (11/11) FINISHED
     => [internal] load build definition from Dockerfile
     => => transferring dockerfile: 131B
     => [internal] load .dockerignore
     => => transferring context: 2B
     => [internal] load metadata for docker.io/library/python:3.7-slim
     => [internal] load build context
     => => transferring context: 905B
     => [1/6] FROM docker.io/library/python:3.7-slim@sha256:b21b91c9618e951a8cbca5b696424fa5e820800a88b7e7afd66bba0441a764d6
     => => resolve docker.io/library/python:3.7-slim@sha256:b21b91c9618e951a8cbca5b696424fa5e820800a88b7e7afd66bba0441a764d6
     => => sha256:b4d181a07f8025e00e0cb28f1cc14613da2ce26450b80c54aea537fa93cf3bda 27.15MB / 27.15MB
     => => sha256:de8ecf497b753094723ccf9cea8a46076e7cb845f333df99a6f4f397c93c6ea9 2.77MB / 2.77MB
     => => sha256:707b80804672b7c5d8f21e37c8396f319151e1298d976186b4f3b76ead9f10c8 10.06MB / 10.06MB
     => => sha256:b21b91c9618e951a8cbca5b696424fa5e820800a88b7e7afd66bba0441a764d6 1.86kB / 1.86kB
     => => sha256:44073386687709c437586676b572ff45128ff1f1570153c2f727140d4a9accad 1.37kB / 1.37kB
     => => sha256:3d94f0f2ca798607808b771a7766f47ae62a26f820e871dd488baeccc69838d1 8.31kB / 8.31kB
     => => sha256:283715715396fd56d0e90355125fd4ec57b4f0773f306fcd5fa353b998beeb41 233B / 233B
     => => sha256:8353afd48f6b84c3603ea49d204bdcf2a1daada15f5d6cad9cc916e186610a9f 2.64MB / 2.64MB
     => => extracting sha256:b4d181a07f8025e00e0cb28f1cc14613da2ce26450b80c54aea537fa93cf3bda
     => => extracting sha256:de8ecf497b753094723ccf9cea8a46076e7cb845f333df99a6f4f397c93c6ea9
     => => extracting sha256:707b80804672b7c5d8f21e37c8396f319151e1298d976186b4f3b76ead9f10c8
     => => extracting sha256:283715715396fd56d0e90355125fd4ec57b4f0773f306fcd5fa353b998beeb41
     => => extracting sha256:8353afd48f6b84c3603ea49d204bdcf2a1daada15f5d6cad9cc916e186610a9f
     => [2/6] RUN pip install -U pip
     => [3/6] RUN pip install --no-cache-dir numpy~=1.17.5 tensorflow~=2.0.2 flask~=1.1.2 pillow~=7.2.0
     => [4/6] RUN pip install --no-cache-dir mscviplib==2.200731.16
     => [5/6] COPY app /app
     => [6/6] WORKDIR /app
     => exporting to image
     => => exporting layers
     => => writing image sha256:1846b6f134431f78507ba7c079358ed66d944c0e185ab53428276bd822400386
     => => naming to fruitqualitydetectorjimb.azurecr.io/classifier:v1
    ```

### Aufgabe – Container in Ihre Containerregistrierung übertragen

1. Verwenden Sie den folgenden Befehl, um Ihren Container in Ihre Containerregistrierung zu übertragen:

    ```sh
    docker push <Container registry name>.azurecr.io/classifier:v1
    ```

    Ersetzen Sie `<Container registry name>` durch den Namen Ihrer Containerregistrierung.

    > 💁 If you are running Linux you nay need to use `sudo` to run this command.

    The container will be pushed to the container registry.

    ```output
    ➜  d4ccc45da0bb478bad287128e1274c3c.DockerFile.Linux docker push fruitqualitydetectorjimb.azurecr.io/classifier:v1
    The push refers to repository [fruitqualitydetectorjimb.azurecr.io/classifier]
    5f70bf18a086: Pushed 
    8a1ba9294a22: Pushed 
    56cf27184a76: Pushed 
    b32154f3f5dd: Pushed 
    36103e9a3104: Pushed 
    e2abb3cacca0: Pushed 
    4213fd357bbe: Pushed 
    7ea163ba4dce: Pushed 
    537313a13d90: Pushed 
    764055ebc9a7: Pushed 
    v1: digest: sha256:ea7894652e610de83a5a9e429618e763b8904284253f4fa0c9f65f0df3a5ded8 size: 2423
    ```

1. Um die Übertragung zu überprüfen, können Sie die Container in Ihrer Registrierung mit dem folgenden Befehl auflisten:

    ```sh
    az acr repository list --output table \
                           --name <Container registry name> 
    ```

    Ersetzen Sie `<Container registry name>` durch den Namen Ihrer Containerregistrierung.

    ```output
    ➜  d4ccc45da0bb478bad287128e1274c3c.DockerFile.Linux az acr repository list --name fruitqualitydetectorjimb --output table
    Result
    ----------
    classifier
    ```

    Ihr Klassifikator wird in der Ausgabe aufgeführt.

## Container bereitstellen

Ihr Container kann jetzt auf Ihrem IoT Edge-Gerät bereitgestellt werden. Dazu müssen Sie ein Bereitstellungsmanifest definieren – ein JSON-Dokument, in dem die Module aufgeführt sind, die auf dem Edge-Gerät bereitgestellt werden sollen.

### Aufgabe – Bereitstellungsmanifest erstellen

1. Erstellen Sie eine neue Datei namens `deployment.json` an einem beliebigen Ort auf Ihrem Computer.

1. Fügen Sie der Datei Folgendes hinzu:

    ```json
    {
        "content": {
            "modulesContent": {
                "$edgeAgent": {
                    "properties.desired": {
                        "schemaVersion": "1.1",
                        "runtime": {
                            "type": "docker",
                            "settings": {
                                "minDockerVersion": "v1.25",
                                "loggingOptions": "",
                                "registryCredentials": {
                                    "ClassifierRegistry": {
                                        "username": "<Container registry name>",
                                        "password": "<Container registry password>",
                                        "address": "<Container registry name>.azurecr.io"
                                      }
                                }
                            }
                        },
                        "systemModules": {
                            "edgeAgent": {
                                "type": "docker",
                                "settings": {
                                    "image": "mcr.microsoft.com/azureiotedge-agent:1.1",
                                    "createOptions": "{}"
                                }
                            },
                            "edgeHub": {
                                "type": "docker",
                                "status": "running",
                                "restartPolicy": "always",
                                "settings": {
                                    "image": "mcr.microsoft.com/azureiotedge-hub:1.1",
                                    "createOptions": "{\"HostConfig\":{\"PortBindings\":{\"5671/tcp\":[{\"HostPort\":\"5671\"}],\"8883/tcp\":[{\"HostPort\":\"8883\"}],\"443/tcp\":[{\"HostPort\":\"443\"}]}}}"
                                }
                            }
                        },
                        "modules": {
                            "ImageClassifier": {
                                "version": "1.0",
                                "type": "docker",
                                "status": "running",
                                "restartPolicy": "always",
                                "settings": {
                                    "image": "<Container registry name>.azurecr.io/classifier:v1",
                                    "createOptions": "{\"ExposedPorts\": {\"80/tcp\": {}},\"HostConfig\": {\"PortBindings\": {\"80/tcp\": [{\"HostPort\": \"80\"}]}}}"
                                }
                            }
                        }
                    }
                },
                "$edgeHub": {
                    "properties.desired": {
                        "schemaVersion": "1.1",
                        "routes": {
                            "upstream": "FROM /messages/* INTO $upstream"
                        },
                        "storeAndForwardConfiguration": {
                            "timeToLiveSecs": 7200
                        }
                    }
                }
            }
        }
    }
    ```

    > 💁 Diese Datei finden Sie im Ordner [code-deployment/deployment](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-deployment/deployment) .

    Replace the three instances of`<Container registry name>` with the name you used for your container registry. One is in the `ImageClassifier` module section, the other two are in the `registryCredentials` section.

    Replace `<Container registry password>` in the `registryCredentials` section with your container registry password.

1. Führen Sie im Ordner mit Ihrem Bereitstellungsmanifest den folgenden Befehl aus:

    ```sh
    az iot edge set-modules --device-id fruit-quality-detector-edge \
                            --content deployment.json \
                            --hub-name <hub_name>
    ```

    Ersetzen Sie `<hub_name>` durch den Namen Ihres IoT Hub.

    The image classifier module will be deployed to your edge device.

### Aufgabe – Ausführung des Klassifikators überprüfen

1. Stellen Sie eine Verbindung mit dem IoT Edge-Gerät her:

    * Wenn Sie IoT Edge auf einem Raspberry Pi ausführen, stellen Sie über Ihr Terminal oder eine SSH-Remotesitzung in VS Code eine Verbindung per SSH her.
    * Wenn Sie IoT Edge in einem Linux-Container unter Windows ausführen, folgen Sie den Schritten in der Anleitung [Konfiguration erfolgreich überprüfen](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge-on-windows?WT.mc_id=academic-17441-jabenn&view=iotedge-2018-06&tabs=powershell#verify-successful-configuration) um eine Verbindung mit dem IoT Edge-Gerät herzustellen.
    * Wenn Sie IoT Edge auf einer virtuellen Maschine ausführen, können Sie sich per SSH mit dem Computer verbinden, indem Sie `adminUsername` und `password` verwenden, die Sie beim Erstellen der VM festgelegt haben. Verwenden Sie dazu entweder die IP-Adresse oder den DNS-Namen:

        ```sh
        ssh <adminUsername>@<IP address>
        ```

        Oder:

        ```sh
        ssh <adminUsername>@<DNS Name>
        ```

        Geben Sie bei Aufforderung Ihr Kennwort ein.

1. Führen Sie nach dem Herstellen der Verbindung den folgenden Befehl aus, um die Liste der IoT Edge-Module abzurufen:

    ```sh
    iotedge list
    ```

    > 💁 Möglicherweise müssen Sie diesen Befehl mit `sudo`.

    You will see the running modules:

    ```output
    jim@fruit-quality-detector-jimb:~$ iotedge list
    NAME             STATUS           DESCRIPTION      CONFIG
    ImageClassifier  running          Up 42 minutes    fruitqualitydetectorjimb.azurecr.io/classifier:v1
    edgeAgent        running          Up 42 minutes    mcr.microsoft.com/azureiotedge-agent:1.1
    edgeHub          running          Up 42 minutes    mcr.microsoft.com/azureiotedge-hub:1.1
    ```

1. Überprüfen Sie mit dem folgenden Befehl die Protokolle des Image-Klassifikatormoduls:

    ```sh
    iotedge logs ImageClassifier
    ```

    > 💁 Möglicherweise müssen Sie diesen Befehl mit `sudo`.

    ```output
    jim@fruit-quality-detector-jimb:~$ iotedge logs ImageClassifier
    2021-07-05 20:30:15.387144: I tensorflow/core/platform/cpu_feature_guard.cc:142] Your CPU supports instructions that this TensorFlow binary was not compiled to use: AVX2 FMA
    2021-07-05 20:30:15.392185: I tensorflow/core/platform/profile_utils/cpu_utils.cc:94] CPU Frequency: 2394450000 Hz
    2021-07-05 20:30:15.392712: I tensorflow/compiler/xla/service/service.cc:168] XLA service 0x55ed9ac83470 executing computations on platform Host. Devices:
    2021-07-05 20:30:15.392806: I tensorflow/compiler/xla/service/service.cc:175]   StreamExecutor device (0): Host, Default Version
    Loading model...Success!
    Loading labels...2 found. Success!
     * Serving Flask app "app" (lazy loading)
     * Environment: production
       WARNING: This is a development server. Do not use it in a production deployment.
       Use a production WSGI server instead.
     * Debug mode: off
     * Running on http://0.0.0.0:80/ (Press CTRL+C to quit)
    ```

### Aufgabe – Bildklassifikator testen

1. Sie können den Bildklassifikator mit CURL testen. Verwenden Sie dazu die IP-Adresse oder den Hostnamen des Computers, auf dem der IoT Edge-Agent ausgeführt wird. Ermitteln Sie die IP-Adresse:

    * Wenn Sie denselben Computer verwenden, auf dem IoT Edge ausgeführt wird, können Sie `localhost` als Hostnamen verwenden.
    * Wenn Sie eine VM verwenden, können Sie entweder die IP-Adresse oder den DNS-Namen der VM verwenden.
    * Andernfalls können Sie die IP-Adresse des Computers ermitteln, auf dem IoT Edge ausgeführt wird:
      * Folgen Sie unter Windows 10 der Anleitung [IP-Adresse ermitteln](https://support.microsoft.com/windows/find-your-ip-address-f21a9bbc-c582-55cd-35e0-73431160a1b9?WT.mc_id=academic-17441-jabenn)
      * Folgen Sie unter macOS der Anleitung [So finden Sie Ihre IP-Adresse auf einem Mac](https://www.hellotech.com/guide/for/how-to-find-ip-address-on-mac)
      * Folgen Sie unter Linux dem Abschnitt zum Ermitteln Ihrer privaten IP-Adresse in der Anleitung [So finden Sie Ihre IP-Adresse unter Linux](https://opensource.com/article/18/5/how-find-ip-address-linux)

1. Sie können den Container mit einer lokalen Datei testen, indem Sie den folgenden curl-Befehl ausführen:

    ```sh
    curl --location \
         --request POST 'http://<IP address or name>/image' \
         --header 'Content-Type: image/png' \
         --data-binary '@<file_Name>' 
    ```

    Ersetzen Sie `<IP address or name>` durch die IP-Adresse oder den Hostnamen des Computers, auf dem IoT Edge ausgeführt wird. Ersetzen Sie `<file_Name>` durch den Namen der zu testenden Datei.

    You will see the prediction results in the output:

    ```output
    {
        "created": "2021-07-05T21:44:39.573181",
        "id": "",
        "iteration": "",
        "predictions": [
            {
                "boundingBox": null,
                "probability": 0.9995615482330322,
                "tagId": "",
                "tagName": "ripe"
            },
            {
                "boundingBox": null,
                "probability": 0.0004384400090202689,
                "tagId": "",
                "tagName": "unripe"
            }
        ],
        "project": ""
    }
    ```

    > 💁 Hier muss kein Vorhersageschlüssel angegeben werden, da keine Azure-Ressource verwendet wird. Stattdessen würde die Sicherheit im internen Netzwerk entsprechend den internen Sicherheitsanforderungen konfiguriert, anstatt sich auf einen öffentlichen Endpunkt und einen API-Schlüssel zu verlassen.

## IoT Edge-Gerät verwenden

Nachdem Ihr Bildklassifikator nun auf einem IoT Edge-Gerät bereitgestellt wurde, können Sie ihn von Ihrem IoT-Gerät aus verwenden.

### Aufgabe – IoT Edge-Gerät verwenden

Folgen Sie der passenden Anleitung, um Bilder mithilfe des IoT Edge-Klassifikators zu klassifizieren:

* [Arduino – Wio Terminal](wio-terminal.md)
* [Einplatinencomputer – Raspberry Pi/Virtuelles IoT-Gerät](single-board-computer.md)

### Modell erneut trainieren

Ein Nachteil der Ausführung von Bildklassifikatoren auf IoT Edge ist, dass sie nicht mit Ihrem Custom-Vision-Projekt verbunden sind. Wenn Sie in Custom Vision die Registerkarte **Vorhersagen** aufrufen, sehen Sie dort keine Bilder, die mit dem Edge-basierten Klassifikator klassifiziert wurden.

Dieses Verhalten ist zu erwarten: Bilder werden zur Klassifizierung nicht in die Cloud gesendet und sind daher dort nicht verfügbar. Ein Vorteil von IoT Edge ist der Datenschutz, da die Bilder Ihr Netzwerk nicht verlassen. Ein weiterer Vorteil ist, dass der Betrieb offline möglich ist. Es ist also nicht nötig, Bilder hochzuladen, wenn das Gerät keine Internetverbindung hat. Der Nachteil betrifft die Verbesserung Ihres Modells: Sie müssten eine andere Möglichkeit implementieren, Bilder zu speichern, damit sie manuell neu klassifiziert werden können, um den Bildklassifikator zu verbessern und erneut zu trainieren.

✅ Überlegen Sie, wie Bilder hochgeladen werden könnten, um den Klassifikator erneut zu trainieren.

---

## 🚀 Herausforderung

Die Ausführung von KI-Modellen auf Edge-Geräten kann schneller sein als in der Cloud, da der Umweg über das Netzwerk kürzer ist. Sie kann aber auch langsamer sein, weil die Hardware, auf der das Modell ausgeführt wird, möglicherweise nicht so leistungsfähig ist wie die Cloud.

Führen Sie Zeitmessungen durch und vergleichen Sie, ob der Aufruf Ihres Edge-Geräts schneller oder langsamer ist als der Aufruf der Cloud. Überlegen Sie, welche Gründe den Unterschied oder das Ausbleiben eines Unterschieds erklären könnten. Informieren Sie sich über Möglichkeiten, KI-Modelle mithilfe spezialisierter Hardware schneller auf Edge-Geräten auszuführen.

## Quiz nach der Lektion

[Quiz nach der Lektion](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/34)

## Rückblick und Selbststudium

* Lesen Sie mehr über Container auf der [Wikipedia-Seite zur Virtualisierung auf Betriebssystemebene](https://wikipedia.org/wiki/OS-level_virtualization)
* Lesen Sie mehr über Edge Computing und insbesondere darüber, wie 5G dazu beitragen kann, Edge Computing auszuweiten, im Artikel [Was ist Edge Computing und warum ist es wichtig? auf NetworkWorld](https://www.networkworld.com/article/3224893/what-is-edge-computing-and-how-it-s-changing-the-network.html)
* Erfahren Sie mehr über die Ausführung von KI-Diensten in IoT Edge, indem Sie sich die Folge [Erfahren Sie, wie Sie Azure IoT Edge mit einem vorgefertigten KI-Dienst für die Spracherkennung auf Edge-Geräten verwenden](https://channel9.msdn.com/Shows/Learn-Live/Sharpen-Your-AI-Edge-Skills-Episode-4-Learn-How-to-Use-Azure-IoT-Edge-on-a-Pre-Built-AI-Service-on-t?WT.mc_id=academic-17441-jabenn)

## Aufgabe

[Weitere Dienste auf dem Edge-Gerät ausführen](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Haftungsausschluss**:
Dieses Dokument wurde mit dem KI-Übersetzungsdienst [Co-op Translator](https://github.com/Azure/co-op-translator) übersetzt. Obwohl wir uns um Genauigkeit bemühen, beachten Sie bitte, dass automatisierte Übersetzungen Fehler oder Ungenauigkeiten enthalten können. Das Originaldokument in seiner Ursprungssprache gilt als maßgebliche Quelle. Bei kritischen Informationen wird eine professionelle menschliche Übersetzung empfohlen. Wir übernehmen keine Haftung für Missverständnisse oder Fehlinterpretationen, die aus der Verwendung dieser Übersetzung entstehen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->