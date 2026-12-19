# Migrieren Sie Ihre Pflanze in die Cloud

![Ein Sketchnote-Überblick über diese Lektion](../../../../../translated_images/de/lesson-8.3f21f3c11159e6a0.webp)

> Sketchnote von [Nitya Narasimhan](https://github.com/nitya). Klicken Sie auf das Bild, um eine größere Version anzuzeigen.

Diese Lektion wurde im Rahmen der Reihe [IoT for Beginners – Projekt 2: Digitale Landwirtschaft](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) von [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![Verbinden Sie Ihr Gerät über Azure IoT Hub mit der Cloud](https://img.youtube.com/vi/bNxjopXkhvk/0.jpg)](https://youtu.be/bNxjopXkhvk)

## Quiz vor der Lektion

[Quiz vor der Lektion](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/15)

## Einführung

In der letzten Lektion haben Sie gelernt, wie Sie Ihre Pflanze mit einem MQTT-Broker verbinden und ein Relais über Servercode steuern, der lokal ausgeführt wird. Dies bildet den Kern eines automatisierten Bewässerungssystems mit Internetverbindung, wie es für einzelne Pflanzen zu Hause ebenso wie auf kommerziellen Farmen eingesetzt wird.

Das IoT-Gerät kommunizierte mit einem öffentlichen MQTT-Broker, um die Prinzipien zu demonstrieren. Das ist jedoch nicht die zuverlässigste oder sicherste Methode. In dieser Lektion lernen Sie die Cloud und die IoT-Funktionen kennen, die von öffentlichen Cloud-Diensten bereitgestellt werden. Außerdem erfahren Sie, wie Sie Ihre Pflanze vom öffentlichen MQTT-Broker zu einem dieser Cloud-Dienste migrieren.

In dieser Lektion behandeln wir Folgendes:

* [Was ist die Cloud?](#what-is-the-cloud)
* [Ein Cloud-Abonnement erstellen](#create-a-cloud-subscription)
* [Cloud-IoT-Dienste](#cloud-iot-services)
* [Einen IoT-Dienst in der Cloud erstellen](#create-an-iot-service-in-the-cloud)
* [Mit IoT Hub kommunizieren](#communicate-with-iot-hub)
* [Ihr Gerät mit dem IoT-Dienst verbinden](#connect-your-device-to-the-iot-service)

## Was ist die Cloud?

Bevor es die Cloud gab und ein Unternehmen seinen Mitarbeitenden Dienste bereitstellen wollte, (etwa Datenbanken oder Dateispeicher,)oder der Öffentlichkeit, (etwa Websites,)richtete es ein Rechenzentrum ein und betrieb es. Das konnte von einem Raum mit wenigen Computern bis hin zu einem Gebäude mit vielen Computern reichen. Das Unternehmen verwaltete alles, darunter:

* Computer kaufen
* Hardwarewartung
* Stromversorgung und Kühlung
* Netzwerk
* Sicherheit, einschließlich der Absicherung des Gebäudes und der Software auf den Computern
* Softwareinstallation und Updates

Das konnte sehr teuer sein, eine Vielzahl qualifizierter Mitarbeitender erfordern und sich bei Bedarf nur sehr langsam ändern. Musste sich beispielsweise ein Onlineshop auf eine geschäftige Feiertagssaison vorbereiten, musste er Monate im Voraus planen, zusätzliche Hardware zu kaufen, zu konfigurieren und zu installieren sowie die Software für den Verkaufsprozess einzurichten. Nach der Feiertagssaison, wenn die Verkäufe wieder zurückgingen, blieben die bereits bezahlten Computer bis zur nächsten Hochsaison ungenutzt.

✅ Glauben Sie, dass Unternehmen so schnell handeln könnten? Wenn ein Online-Bekleidungshändler plötzlich beliebt würde, weil eine prominente Person mit seiner Kleidung gesehen wurde, könnte er seine Rechenleistung schnell genug erhöhen, um den plötzlichen Anstieg der Bestellungen zu bewältigen?

### Der Computer von jemand anderem

Die Cloud wird oft scherzhaft als „der Computer von jemand anderem“ bezeichnet. Die ursprüngliche Idee war einfach: Statt Computer zu kaufen, mietet man den Computer von jemand anderem. Dieser Jemand, ein Cloud-Computing-Anbieter, betreibt riesige Rechenzentren. Er ist für den Kauf und die Installation der Hardware, Stromversorgung und Kühlung, Netzwerke, Gebäudesicherheit, Hardware- und Softwareupdates und alles Weitere verantwortlich. Als Kunde mieten Sie die Computer, die Sie benötigen, und bei steigender Nachfrage weitere; sinkt die Nachfrage, verringern Sie die Anzahl der gemieteten Computer. Diese Cloud-Rechenzentren befinden sich überall auf der Welt.

![Ein Microsoft-Cloud-Rechenzentrum](../../../../../translated_images/de/azure-region-existing.73f704604f2aa6cb.webp)
![Geplante Erweiterung eines Microsoft-Cloud-Rechenzentrums](../../../../../translated_images/de/azure-region-planned-expansion.a5074a1e8af74f15.webp)

Diese Rechenzentren können mehrere Quadratkilometer groß sein. Die obigen Bilder wurden vor einigen Jahren in einem Microsoft-Cloud-Rechenzentrum aufgenommen und zeigen dessen ursprüngliche Größe sowie eine geplante Erweiterung. Das für die Erweiterung gerodete Gebiet ist über 5 Quadratkilometer groß.

> 💁 Diese Rechenzentren benötigen so viel Strom, dass einige über eigene Kraftwerke verfügen. Aufgrund ihrer Größe und der hohen Investitionen der Cloud-Anbieter sind sie in der Regel sehr umweltfreundlich. Sie sind effizienter als eine große Anzahl kleiner Rechenzentren, laufen größtenteils mit erneuerbarer Energie und Cloud-Anbieter bemühen sich, Abfall zu reduzieren, den Wasserverbrauch zu senken und Wälder wieder aufzuforsten, um die für den Bau von Rechenzentren gerodeten Flächen auszugleichen. Mehr darüber, wie sich ein Cloud-Anbieter für Nachhaltigkeit einsetzt, erfahren Sie auf der [Azure-Website zum Thema Nachhaltigkeit](https://azure.microsoft.com/global-infrastructure/sustainability/?WT.mc_id=academic-17441-jabenn).

✅ Recherchieren Sie: Informieren Sie sich über die großen Cloud-Anbieter, etwa [Azure von Microsoft](https://azure.microsoft.com/?WT.mc_id=academic-17441-jabenn) oder [GCP von Google](https://cloud.google.com). Wie viele Rechenzentren haben sie und wo auf der Welt befinden sie sich?

Die Nutzung der Cloud senkt die Kosten für Unternehmen und ermöglicht es ihnen, sich auf ihre Kernkompetenzen zu konzentrieren, während das Fachwissen zum Cloud-Computing beim Anbieter liegt. Unternehmen müssen keine Rechenzentrumsflächen mehr mieten oder kaufen, verschiedene Anbieter für Konnektivität und Strom bezahlen oder Fachkräfte beschäftigen. Stattdessen können sie dem Cloud-Anbieter eine monatliche Rechnung zahlen, der sich um alles kümmert.

Der Cloud-Anbieter kann dann durch Skaleneffekte die Kosten senken: Er kauft Computer in großen Mengen zu niedrigeren Preisen, investiert in Werkzeuge, die den Wartungsaufwand verringern, und entwickelt und baut sogar eigene Hardware, um sein Cloud-Angebot zu verbessern.

### Microsoft Azure

Azure ist die Entwicklercloud von Microsoft und die Cloud, die Sie in diesen Lektionen verwenden werden. Das folgende Video bietet einen kurzen Überblick über Azure:

[![Video: Azure im Überblick](../../../../../translated_images/de/what-is-azure-video-thumbnail.20174db09e03bbb8.webp)](https://www.microsoft.com/videoplayer/embed/RE4Ibng?WT.mc_id=academic-17441-jabenn)

## Ein Cloud-Abonnement erstellen

Um Cloud-Dienste zu nutzen, müssen Sie ein Abonnement bei einem Cloud-Anbieter abschließen. In dieser Lektion melden Sie sich für ein Microsoft-Azure-Abonnement an. Wenn Sie bereits ein Azure-Abonnement haben, können Sie diese Aufgabe überspringen. Die hier beschriebenen Abonnementdetails waren zum Zeitpunkt der Erstellung aktuell, können sich aber ändern.

> 💁 Wenn Sie diese Lektionen über Ihre Schule aufrufen, steht Ihnen möglicherweise bereits ein Azure-Abonnement zur Verfügung. Fragen Sie bei Ihrer Lehrkraft nach.

Es gibt zwei verschiedene Arten kostenloser Azure-Abonnements, für die Sie sich anmelden können:

* **Azure for Students** – Dies ist ein Abonnement für Studierende ab 18 Jahren. Für die Anmeldung benötigen Sie keine Kreditkarte. Sie verwenden Ihre Schul-E-Mail-Adresse, um Ihren Studierendenstatus nachzuweisen. Bei der Anmeldung erhalten Sie US$100 Guthaben für Cloudressourcen sowie kostenlose Dienste, darunter eine kostenlose Version eines IoT-Dienstes. Das Abonnement gilt 12 Monate lang und kann jedes Jahr verlängert werden, solange Sie studieren.

* **Kostenloses Azure-Abonnement** – Dies ist ein Abonnement für alle, die nicht studieren. Für die Anmeldung benötigen Sie eine Kreditkarte. Ihre Karte wird jedoch nicht belastet; sie dient lediglich dazu, zu überprüfen, dass Sie ein echter Mensch und kein Bot sind. Sie erhalten $200 Guthaben, das Sie in den ersten 30 Tagen für beliebige Dienste nutzen können, sowie kostenlose Tarife für Azure-Dienste. Sobald Ihr Guthaben aufgebraucht ist, wird Ihre Karte nicht belastet, es sei denn, Sie wechseln zu einem nutzungsbasierten Abonnement.

> 💁 Microsoft bietet auch ein Azure for Students Starter-Abonnement für Studierende unter 18 Jahren an. Zum Zeitpunkt der Erstellung unterstützte dieses jedoch keine IoT-Dienste.

### Aufgabe – Für ein kostenloses Cloud-Abonnement anmelden

Wenn Sie mindestens 18 Jahre alt sind und studieren, können Sie sich für ein Azure for Students-Abonnement anmelden. Dazu müssen Sie Ihre Identität mit einer Schul-E-Mail-Adresse bestätigen. Dafür gibt es zwei Möglichkeiten:

* Melden Sie sich für das GitHub Student Developer Pack an unter [education.github.com/pack](https://education.github.com/pack). Dadurch erhalten Sie Zugriff auf eine Reihe von Tools und Angeboten, darunter GitHub und Microsoft Azure. Sobald Sie sich für das Developer Pack angemeldet haben, können Sie anschließend das Angebot Azure for Students aktivieren.

* Melden Sie sich direkt für ein Azure for Students-Konto an unter [azure.microsoft.com/free/students](https://azure.microsoft.com/free/students/?WT.mc_id=academic-17441-jabenn).

> ⚠️ Wenn Ihre Schul-E-Mail-Adresse nicht erkannt wird, erstellen Sie ein [Issue in diesem Repository](https://github.com/Microsoft/IoT-For-Beginners/issues) und wir prüfen, ob sie zur Zulassungsliste für Azure for Students hinzugefügt werden kann.

Wenn Sie nicht studieren oder keine gültige Schul-E-Mail-Adresse haben, können Sie sich für ein kostenloses Azure-Abonnement anmelden.

* Melden Sie sich für ein kostenloses Azure-Abonnement an unter [azure.microsoft.com/free](https://azure.microsoft.com/free/?WT.mc_id=academic-17441-jabenn)

## Cloud-IoT-Dienste

Der öffentliche MQTT-Testbroker, den Sie bisher verwendet haben, eignet sich hervorragend zum Lernen, hat aber als Werkzeug für den kommerziellen Einsatz einige Nachteile:

* Zuverlässigkeit – Es ist ein kostenloser Dienst ohne Garantien, der jederzeit abgeschaltet werden kann
* Sicherheit – Der Dienst ist öffentlich, sodass jeder Ihre Telemetriedaten abhören oder Befehle zum Steuern Ihrer Hardware senden könnte
* Leistung – Der Dienst ist nur für wenige Testnachrichten ausgelegt und würde daher eine große Nachrichtenmenge nicht bewältigen
* Erkennung – Es gibt keine Möglichkeit festzustellen, welche Geräte verbunden sind

IoT-Dienste in der Cloud lösen diese Probleme. Sie werden von großen Cloud-Anbietern betrieben, die umfassend in Zuverlässigkeit investieren und auftretende Probleme beheben. Sicherheitsfunktionen sind integriert, damit Hacker weder Ihre Daten lesen noch unerlaubte Befehle senden können. Außerdem bieten sie eine hohe Leistung und können täglich viele Millionen Nachrichten verarbeiten. Dabei nutzen sie die Skalierbarkeit der Cloud, um sich dem Bedarf anzupassen.

> 💁 Für diese Vorteile zahlen Sie zwar eine monatliche Gebühr, doch die meisten Cloud-Anbieter bieten eine kostenlose Version ihres IoT-Dienstes an, bei der die Anzahl der Nachrichten pro Tag oder der verbundenen Geräte begrenzt ist. Diese kostenlose Version reicht Entwicklern normalerweise mehr als aus, um den Dienst kennenzulernen. In dieser Lektion verwenden Sie eine kostenlose Version.

IoT-Geräte verbinden sich mit einem Cloud-Dienst entweder über ein Geräte-SDK, (eine Bibliothek mit Code für die Funktionen des Dienstes,)oder direkt über ein Kommunikationsprotokoll wie MQTT oder HTTP. Das Geräte-SDK ist normalerweise der einfachste Weg, da es Ihnen alles abnimmt, etwa festzulegen, welche Topics veröffentlicht oder abonniert werden und wie die Sicherheit gehandhabt wird.

![Geräte verbinden sich über ein Geräte-SDK mit einem Dienst. Auch Servercode verbindet sich über ein SDK mit dem Dienst](../../../../../translated_images/de/iot-service-connectivity.7e873847921a5d6f.webp)

Ihr Gerät kommuniziert dann über diesen Dienst mit anderen Teilen Ihrer Anwendung – ähnlich wie Sie über MQTT Telemetriedaten gesendet und Befehle empfangen haben. Dazu wird üblicherweise ein Dienst-SDK oder eine ähnliche Bibliothek verwendet. Nachrichten werden von Ihrem Gerät an den Dienst gesendet, wo andere Komponenten Ihrer Anwendung sie lesen können. Anschließend können Nachrichten zurück an Ihr Gerät gesendet werden.

![Geräte ohne gültigen geheimen Schlüssel können keine Verbindung zum IoT-Dienst herstellen](../../../../../translated_images/de/iot-service-allowed-denied-connection.818b0063ac213fb8.webp)

Diese Dienste gewährleisten Sicherheit, indem sie alle Geräte kennen, die eine Verbindung herstellen und Daten senden dürfen. Dazu werden die Geräte entweder vorab beim Dienst registriert oder erhalten geheime Schlüssel oder Zertifikate, mit denen sie sich bei ihrer ersten Verbindung beim Dienst registrieren können. Unbekannte Geräte können keine Verbindung herstellen: Der Dienst weist den Verbindungsversuch zurück und ignoriert die von ihnen gesendeten Nachrichten.

✅ Recherchieren Sie: Welche Nachteile hat ein offener IoT-Dienst, mit dem sich beliebige Geräte oder beliebiger Code verbinden können? Finden Sie konkrete Beispiele dafür, dass Hacker dies ausgenutzt haben?

Andere Komponenten Ihrer Anwendung können sich mit dem IoT-Dienst verbinden, Informationen zu allen verbundenen oder registrierten Geräten abrufen und direkt mit ihnen kommunizieren – einzeln oder in Gruppen.

> 💁 IoT-Dienste bieten außerdem weitere Funktionen, und die Cloud-Anbieter stellen zusätzliche Dienste und Anwendungen bereit, die mit dem IoT-Dienst verbunden werden können. Wenn Sie beispielsweise alle von allen Geräten gesendeten Telemetriedaten in einer Datenbank speichern möchten, sind dafür normalerweise nur wenige Klicks im Konfigurationstool des Cloud-Anbieters nötig, um den Dienst mit einer Datenbank zu verbinden und die Daten dorthin zu streamen.

## Einen IoT-Dienst in der Cloud erstellen

Nachdem Sie nun ein Azure-Abonnement haben, können Sie sich für einen IoT-Dienst anmelden. Der IoT-Dienst von Microsoft heißt Azure IoT Hub.

![Das Azure-IoT-Hub-Logo](../../../../../translated_images/de/azure-iot-hub-logo.28a19de76d0a1932.webp)

Das folgende Video bietet einen kurzen Überblick über Azure IoT Hub:

[![Video: Azure IoT Hub im Überblick](https://img.youtube.com/vi/smuZaZZXKsU/0.jpg)](https://www.youtube.com/watch?v=smuZaZZXKsU)

> 🎥 Klicken Sie auf das Bild oben, um ein Video anzusehen

✅ Nehmen Sie sich einen Moment Zeit, um zu recherchieren und die Übersicht über IoT Hub in der [Microsoft-IoT-Hub-Dokumentation](https://docs.microsoft.com/azure/iot-hub/about-iot-hub?WT.mc_id=academic-17441-jabenn).

Die in Azure verfügbaren Cloud-Dienste lassen sich über ein webbasiertes Portal oder eine Befehlszeilenschnittstelle konfigurieren, (CLI). Für diese Aufgabe verwenden Sie die CLI.

### Aufgabe – Azure CLI installieren

Um die Azure CLI zu verwenden, müssen Sie sie zunächst auf Ihrem PC oder Mac installieren.

1. Folgen Sie den Anweisungen in der [Azure-CLI-Dokumentation](https://docs.microsoft.com/cli/azure/install-azure-cli?WT.mc_id=academic-17441-jabenn) , um die CLI zu installieren.

1. Die Azure CLI unterstützt verschiedene Erweiterungen, die Funktionen zur Verwaltung zahlreicher Azure-Dienste hinzufügen. Installieren Sie die IoT-Erweiterung, indem Sie den folgenden Befehl über die Befehlszeile oder das Terminal ausführen:

    ```sh
    az extension add --name azure-iot
    ```

1. Führen Sie in der Befehlszeile oder im Terminal den folgenden Befehl aus, um sich über die Azure CLI bei Ihrem Azure-Abonnement anzumelden.

    ```sh
    az login
    ```

    A web page will be launched in your default browser. Log in using the account you used to sign up for your Azure subscription. Once you are logged in, you can close the browser tab.

1. Wenn du mehrere Azure-Abonnements hast, zum Beispiel eines, das dir von deiner Schule bereitgestellt wurde, und dein eigenes Azure for Students-Abonnement, musst du das gewünschte auswählen. Führe den folgenden Befehl aus, um alle Abonnements aufzulisten, auf die du Zugriff hast:

    ```sh
    az account list --output table
    ```

    In der Ausgabe siehst du den Namen jedes Abonnements zusammen mit seiner `SubscriptionId`.

    ```output
    ➜  ~ az account list --output table
    Name                    CloudName    SubscriptionId                        State    IsDefault
    ----------------------  -----------  ------------------------------------  -------  -----------
    School-subscription     AzureCloud   cb30cde9-814a-42f0-a111-754cb788e4e1  Enabled  True
    Azure for Students      AzureCloud   fa51c31b-162c-4599-add6-781def2e1fbf  Enabled  False
    ```

    Um das gewünschte Abonnement auszuwählen, verwende den folgenden Befehl:

    ```sh
    az account set --subscription <SubscriptionId>
    ```

    Ersetze `<SubscriptionId>` durch die ID des Abonnements, das du verwenden möchtest. Führe nach diesem Befehl den Befehl zum Auflisten deiner Konten erneut aus. Du wirst sehen, dass die Spalte `IsDefault` für das Abonnement, das du gerade festgelegt hast, als `True` markiert ist.

### Aufgabe – Ressourcengruppe erstellen

Azure-Dienste wie IoT Hub-Instanzen, virtuelle Computer, Datenbanken oder KI-Dienste werden als **Ressourcen**. Jede Ressource muss sich in einer **Ressourcengruppe**, einer logischen Gruppierung aus einer oder mehreren Ressourcen, befinden.

> 💁 Mithilfe von Ressourcengruppen kannst du mehrere Dienste gleichzeitig verwalten. Wenn du beispielsweise alle Lektionen dieses Projekts abgeschlossen hast, kannst du die Ressourcengruppe löschen. Dadurch werden automatisch alle darin enthaltenen Ressourcen gelöscht.

1. Auf der ganzen Welt gibt es mehrere Azure-Rechenzentren, die in Regionen unterteilt sind. Wenn du eine Azure-Ressource oder Ressourcengruppe erstellst, musst du angeben, wo sie erstellt werden soll. Führe den folgenden Befehl aus, um eine Liste der Standorte abzurufen:

    ```sh
    az account list-locations --output table
    ```

    Du siehst eine Liste der Standorte. Diese Liste ist lang.

    > 💁 At the time of writing, there are 65 locations you can deploy to.

    ```output
        ➜  ~ az account list-locations --output table
    DisplayName               Name                 RegionalDisplayName
    ------------------------  -------------------  -------------------------------------
    East US                   eastus               (US) East US
    East US 2                 eastus2              (US) East US 2
    South Central US          southcentralus       (US) South Central US
    ...
    ```

    Notiere dir den Wert aus der `Name` Spalte der Region, die dir am nächsten liegt. Eine Karte der Regionen findest du auf der [Seite zu den Azure-Geografien](https://azure.microsoft.com/global-infrastructure/geographies/?WT.mc_id=academic-17441-jabenn).

1. Führe den folgenden Befehl aus, um eine Ressourcengruppe namens `soil-moisture-sensor`. Ressourcengruppennamen müssen innerhalb deines Abonnements eindeutig sein.

    ```sh
    az group create --name soil-moisture-sensor \
                    --location <location>
    ```

    Ersetze `<location>` durch den Standort, den du im vorherigen Schritt ausgewählt hast.

### Aufgabe – IoT Hub erstellen

Jetzt kannst du eine IoT Hub-Ressource in deiner Ressourcengruppe erstellen.

1. Verwende den folgenden Befehl, um deine IoT Hub-Ressource zu erstellen:

    ```sh
    az iot hub create --resource-group soil-moisture-sensor \
                      --sku F1 \
                      --partition-count 2 \
                      --name <hub_name>
    ```

    Ersetze `<hub_name>` durch einen Namen für deinen Hub. Dieser Name muss global eindeutig sein – das heißt, kein anderer IoT Hub, der von irgendjemandem erstellt wurde, darf denselben Namen haben. Der Name wird in einer URL verwendet, die auf den Hub verweist, und muss daher eindeutig sein. Verwende zum Beispiel `soil-moisture-sensor-` und füge am Ende eine eindeutige Kennung hinzu, etwa ein paar zufällige Wörter oder deinen Namen.

    The `--sku F1` option tells it to use a free tier. The free tier supports 8,000 messages a day along with most of the features of the full-price tiers.

    > 🎓 Different pricing levels of Azure services are referred to as tiers. Each tier has a different cost and provides different features or data volumes.

    > 💁 If you want to learn more about pricing, you can check out the [Azure IoT Hub pricing guide](https://azure.microsoft.com/pricing/details/iot-hub/?WT.mc_id=academic-17441-jabenn).

    The `--partition-count 2` option defines how many streams of data the IoT Hub supports, more partitions reduce data blocking when multiple things read and write from the IoT Hub. Partitions are outside the scope of these lessons, but this value needs to be set to create a free tier IoT Hub.

    > 💁 You can only have one free tier IoT Hub per subscription.

Der IoT Hub wird erstellt. Es kann ungefähr eine Minute dauern, bis der Vorgang abgeschlossen ist.

## Mit IoT Hub kommunizieren

In der vorherigen Lektion hast du MQTT verwendet und Nachrichten über verschiedene Topics hin- und hergesendet, wobei die verschiedenen Topics unterschiedliche Zwecke hatten. Statt Nachrichten über verschiedene Topics zu senden, bietet IoT Hub mehrere festgelegte Möglichkeiten, über die das Gerät mit dem Hub oder der Hub mit dem Gerät kommunizieren kann.

> 💁 Unter der Haube kann diese Kommunikation zwischen IoT Hub und deinem Gerät MQTT, HTTPS oder AMQP verwenden.

* Vom Gerät zur Cloud (D2C) Nachrichten – dies sind Nachrichten, die von einem Gerät an IoT Hub gesendet werden, zum Beispiel Telemetriedaten. Deine Anwendung kann sie anschließend aus IoT Hub auslesen.

    > 🎓 Unter der Haube verwendet IoT Hub einen Azure-Dienst namens [Event Hubs](https://docs.microsoft.com/azure/event-hubs/?WT.mc_id=academic-17441-jabenn). Wenn du Code zum Auslesen der an den Hub gesendeten Nachrichten schreibst, werden diese oft als Ereignisse bezeichnet.

* Von der Cloud zum Gerät (C2D) Nachrichten – dies sind Nachrichten, die von Anwendungscode über einen IoT Hub an ein IoT-Gerät gesendet werden

* Direkte Methodenaufrufe – dies sind Nachrichten, die von Anwendungscode über einen IoT Hub an ein IoT-Gerät gesendet werden, um das Gerät zu einer Aktion aufzufordern, zum Beispiel zur Steuerung eines Aktors. Diese Nachrichten erfordern eine Antwort, damit dein Anwendungscode feststellen kann, ob sie erfolgreich verarbeitet wurden.

* Gerätezwillinge – dies sind JSON-Dokumente, die zwischen dem Gerät und IoT Hub synchronisiert werden. Sie werden verwendet, um Einstellungen oder andere Eigenschaften zu speichern, die entweder vom Gerät gemeldet oder auf dem Gerät festgelegt werden sollen (als gewünscht) von IoT Hub.

IoT Hub kann Nachrichten und direkte Methodenaufrufe für einen konfigurierbaren Zeitraum speichern (standardmäßig einen Tag). Wenn also ein Gerät oder Anwendungscode die Verbindung verliert, kann es nach der erneuten Verbindung weiterhin Nachrichten abrufen, die während der Offlinezeit gesendet wurden. Gerätezwillinge werden dauerhaft in IoT Hub gespeichert. Daher kann sich ein Gerät jederzeit erneut verbinden und den aktuellen Gerätezwilling abrufen.

✅ Recherchiere ein wenig: Weitere Informationen zu diesen Nachrichtentypen findest du in den [Richtlinien zur Kommunikation vom Gerät zur Cloud](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-d2c-guidance?WT.mc_id=academic-17441-jabenn), sowie in den [Richtlinien zur Kommunikation von der Cloud zum Gerät](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-c2d-guidance?WT.mc_id=academic-17441-jabenn) in der IoT Hub-Dokumentation.

## Gerät mit dem IoT-Dienst verbinden

Sobald der Hub erstellt ist, kann dein IoT-Gerät eine Verbindung zu ihm herstellen. Nur registrierte Geräte können eine Verbindung zu einem Dienst herstellen, daher musst du dein Gerät zuerst registrieren. Bei der Registrierung erhältst du eine Verbindungszeichenfolge, mit der sich das Gerät verbinden kann. Diese Verbindungszeichenfolge ist gerätespezifisch und enthält Informationen über den IoT Hub, das Gerät und einen geheimen Schlüssel, der diesem Gerät die Verbindung ermöglicht.

> 🎓 Verbindungszeichenfolge ist ein allgemeiner Begriff für einen Text, der Verbindungsdetails enthält. Solche Zeichenfolgen werden für Verbindungen zu IoT Hubs, Datenbanken und vielen anderen Diensten verwendet. Sie bestehen normalerweise aus einer Kennung für den Dienst, zum Beispiel einer URL, sowie Sicherheitsinformationen wie einem geheimen Schlüssel. Diese Angaben werden an SDKs übergeben, um eine Verbindung zum Dienst herzustellen.

> ⚠️ Verbindungszeichenfolgen müssen sicher aufbewahrt werden! Sicherheit wird in einer späteren Lektion ausführlicher behandelt.

### Aufgabe – IoT-Gerät registrieren

Das IoT-Gerät kann mithilfe der Azure CLI bei deinem IoT Hub registriert werden.

1. Führe den folgenden Befehl aus, um ein Gerät zu registrieren:

    ```sh
    az iot hub device-identity create --device-id soil-moisture-sensor \
                                      --hub-name <hub_name>
    ```

    Ersetze `<hub_name>` durch den Namen, den du für deinen IoT Hub verwendet hast.

    This will create a device with an ID of `soil-moisture-sensor`.

1. Wenn dein IoT-Gerät mithilfe des SDK eine Verbindung zu deinem IoT Hub herstellt, muss es eine Verbindungszeichenfolge verwenden, die die URL des Hubs sowie einen geheimen Schlüssel enthält. Führe den folgenden Befehl aus, um die Verbindungszeichenfolge abzurufen:

    ```sh
    az iot hub device-identity connection-string show --device-id soil-moisture-sensor \
                                                      --output table \
                                                      --hub-name <hub_name>
    ```

    Ersetze `<hub_name>` durch den Namen, den du für deinen IoT Hub verwendet hast.

1. Speichere die in der Ausgabe angezeigte Verbindungszeichenfolge, da du sie später benötigst.

### Aufgabe – IoT-Gerät mit der Cloud verbinden

Folge der passenden Anleitung, um dein IoT-Gerät mit der Cloud zu verbinden:

* [Arduino – Wio Terminal](wio-terminal-connect-hub.md)
* [Einplatinencomputer – Raspberry Pi/Virtuelles IoT-Gerät](single-board-computer-connect-hub.md)

### Aufgabe – Ereignisse überwachen

Vorerst musst du deinen Servercode nicht aktualisieren. Stattdessen kannst du die Azure CLI verwenden, um Ereignisse von deinem IoT-Gerät zu überwachen.

1. Stelle sicher, dass dein IoT-Gerät läuft und Telemetriewerte zur Bodenfeuchtigkeit sendet

1. Führe den folgenden Befehl in der Eingabeaufforderung oder im Terminal aus, um die an deinen IoT Hub gesendeten Nachrichten zu überwachen:

    ```sh
    az iot hub monitor-events --hub-name <hub_name>
    ```

    Ersetze `<hub_name>` durch den Namen, den du für deinen IoT Hub verwendet hast.

    You will see messages appear in the console output as they are sent by your IoT device.

    ```output
    Starting event monitor, use ctrl-c to stop...
    {
        "event": {
            "origin": "soil-moisture-sensor",
            "module": "",
            "interface": "",
            "component": "",
            "payload": "{\"soil_moisture\": 376}"
        }
    },
    {
        "event": {
            "origin": "soil-moisture-sensor",
            "module": "",
            "interface": "",
            "component": "",
            "payload": "{\"soil_moisture\": 381}"
        }
    }
    ```

    Der Inhalt von `payload` entspricht der von deinem IoT-Gerät gesendeten Nachricht.

    > At the time of writing, the `az iot` extension is not fully working on Apple Silicon. If you are using an Apple Silicon device, you will need to monitor the messages a different way, such as using the [Azure IoT Tools for Visual Studio Code](https://docs.microsoft.com/en-us/azure/iot-hub/iot-hub-vscode-iot-toolkit-cloud-device-messaging).

1. Diesen Nachrichten werden automatisch verschiedene Eigenschaften hinzugefügt, zum Beispiel der Zeitpunkt, zu dem sie gesendet wurden. Diese werden als *Annotationen*. bezeichnet. Verwende den folgenden Befehl, um alle Nachrichtenannotationen anzuzeigen:

    ```sh
    az iot hub monitor-events --properties anno --hub-name <hub_name>
    ```

    Ersetze `<hub_name>` durch den Namen, den du für deinen IoT Hub verwendet hast.

    You will see messages appear in the console output as they are sent by your IoT device.

    ```output
    Starting event monitor, use ctrl-c to stop...
    {
        "event": {
            "origin": "soil-moisture-sensor",
            "module": "",
            "interface": "",
            "component": "",
            "properties": {},
            "annotations": {
                "iothub-connection-device-id": "soil-moisture-sensor",
                "iothub-connection-auth-method": "{\"scope\":\"device\",\"type\":\"sas\",\"issuer\":\"iothub\",\"acceptingIpFilterRule\":null}",
                "iothub-connection-auth-generation-id": "637553997165220462",
                "iothub-enqueuedtime": 1619976150288,
                "iothub-message-source": "Telemetry",
                "x-opt-sequence-number": 1379,
                "x-opt-offset": "550576",
                "x-opt-enqueued-time": 1619976150277
            },
            "payload": "{\"soil_moisture\": 381}"
        }
    }
    ```

    Die Zeitangaben in den Annotationen sind in [UNIX-Zeit](https://wikipedia.org/wiki/Unix_time)angegeben und stellen die Anzahl der Sekunden seit Mitternacht am 1<sup>.</sup> Januar 1970 dar.

    Exit the event monitor when you are done.

### Aufgabe – IoT-Gerät steuern

Du kannst die Azure CLI auch verwenden, um direkte Methoden auf deinem IoT-Gerät aufzurufen.

1. Führe den folgenden Befehl in der Eingabeaufforderung oder im Terminal aus, um die Methode `relay_on` auf dem IoT-Gerät aufzurufen:

    ```sh
    az iot hub invoke-device-method --device-id soil-moisture-sensor \
                                    --method-name relay_on \
                                    --method-payload '{}' \
                                    --hub-name <hub_name>
    ```

    Ersetze `<hub_name>` durch den Namen, den du für deinen IoT Hub verwendet hast.

    This sends a direct method request for the method specified by `method-name`. Direct methods can take a payload containing data for the method, and this can be specified in the `method-payload` parameter as JSON.

    You will see the relay turn on, and the corresponding output from your IoT device:

    ```output
    Direct method received -  relay_on
    ```

1. Wiederhole den vorherigen Schritt, setze jedoch `--method-name` auf `relay_off`. Du siehst, wie sich das Relais ausschaltet, und die entsprechende Ausgabe des IoT-Geräts wird angezeigt.

---

## 🚀 Herausforderung

Die kostenlose Stufe von IoT Hub erlaubt 8.000 Nachrichten pro Tag. Der von dir geschriebene Code sendet alle 10 Sekunden eine Telemetrienachricht. Wie viele Nachrichten pro Tag ergibt das, wenn alle 10 Sekunden eine Nachricht gesendet wird?

Überlege, wie oft Messungen der Bodenfeuchtigkeit gesendet werden sollten. Wie kannst du deinen Code so ändern, dass du innerhalb der kostenlosen Stufe bleibst und so oft wie nötig, aber nicht zu oft prüfst? Was wäre, wenn du ein zweites Gerät hinzufügen möchtest?

## Quiz nach der Lektion

[Quiz nach der Lektion](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/16)

## Wiederholung und Selbststudium

Das IoT Hub SDK ist sowohl für Arduino als auch für Python Open Source. In den Code-Repositories auf GitHub gibt es zahlreiche Beispiele, die zeigen, wie man mit verschiedenen IoT Hub-Funktionen arbeitet.

* Wenn du ein Wio Terminal verwendest, sieh dir die [Arduino-Beispiele auf GitHub](https://github.com/Azure/azure-iot-pal-arduino/tree/master/pal/samples)
* an. Wenn du einen Raspberry Pi oder ein virtuelles Gerät verwendest, sieh dir die [Python-Beispiele auf GitHub](https://github.com/Azure/azure-iot-sdk-python/tree/master/azure-iot-hub/samples)

## Aufgabe

[Informiere dich über Cloud-Dienste](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Haftungsausschluss**:
Dieses Dokument wurde mit dem KI-Übersetzungsdienst [Co-op Translator](https://github.com/Azure/co-op-translator) übersetzt. Obwohl wir uns um Genauigkeit bemühen, beachten Sie bitte, dass automatisierte Übersetzungen Fehler oder Ungenauigkeiten enthalten können. Das Originaldokument in seiner Ursprungssprache gilt als maßgebliche Quelle. Bei kritischen Informationen wird eine professionelle menschliche Übersetzung empfohlen. Wir übernehmen keine Haftung für Missverständnisse oder Fehlinterpretationen, die aus der Verwendung dieser Übersetzung entstehen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->