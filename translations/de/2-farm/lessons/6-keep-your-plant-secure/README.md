# Sichere deine Pflanze

![Sketchnote-Übersicht zu dieser Lektion](../../../../../translated_images/de/lesson-10.829c86b80b9403bb.webp)

> Sketchnote von [Nitya Narasimhan](https://github.com/nitya). Klicke auf das Bild, um es größer anzuzeigen.

## Quiz vor der Lektion

[Quiz vor der Lektion](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/19)

## Einführung

In den letzten Lektionen hast du ein IoT-Gerät zur Bodenüberwachung erstellt und mit der Cloud verbunden. Aber was wäre, wenn Hackern, die für einen konkurrierenden Landwirt arbeiten, die Kontrolle über deine IoT-Geräte gelänge? Was wäre, wenn sie hohe Bodenfeuchtigkeitswerte meldeten, sodass deine Pflanzen nie bewässert würden, oder dein Bewässerungssystem ständig laufen ließen, wodurch deine Pflanzen durch Überwässerung eingingen und du ein kleines Vermögen für Wasser ausgeben müsstest?

In dieser Lektion lernst du, wie man IoT-Geräte schützt. Da dies die letzte Lektion dieses Projekts ist, lernst du außerdem, wie du deine Cloud-Ressourcen bereinigst und so mögliche Kosten senkst.

In dieser Lektion behandeln wir:

* [Warum müssen IoT-Geräte geschützt werden?](#why-do-you-need-to-secure-iot-devices)
* [Kryptografie](#cryptography)
* [Schütze deine IoT-Geräte](#secure-your-iot-devices)
* [Ein X.509-Zertifikat erstellen und verwenden](#generate-and-use-an-x.509-certificates)

> 🗑 Dies ist die letzte Lektion dieses Projekts. Vergiss daher nicht, deine Cloud-Dienste zu bereinigen, nachdem du diese Lektion und die Aufgabe abgeschlossen hast. Für die Aufgabe benötigst du die Dienste noch. Schließe sie also unbedingt zuerst ab.
>
> Sieh bei Bedarf in der Anleitung [zum Bereinigen deines Projekts](../../../clean-up.md) nach, wie du dabei vorgehst.

## Warum müssen IoT-Geräte geschützt werden?

Bei der IoT-Sicherheit geht es darum, sicherzustellen, dass sich nur erwartete Geräte mit deinem IoT-Clouddienst verbinden und Telemetriedaten an ihn senden können und dass nur dein Clouddienst Befehle an deine Geräte senden kann. IoT-Daten können auch persönlicher Natur sein und medizinische oder intime Daten enthalten. Daher muss die Sicherheit in der gesamten Anwendung berücksichtigt werden, um zu verhindern, dass diese Daten offengelegt werden.

Wenn deine IoT-Anwendung nicht sicher ist, bestehen verschiedene Risiken:

* Ein gefälschtes Gerät könnte falsche Daten senden und dazu führen, dass deine Anwendung falsch reagiert. Es könnte zum Beispiel ständig hohe Bodenfeuchtigkeitswerte melden, sodass sich dein Bewässerungssystem nie einschaltet und deine Pflanzen wegen Wassermangels eingehen.
* Unbefugte Nutzer könnten Daten von IoT-Geräten lesen, darunter persönliche oder geschäftskritische Daten.
* Hacker könnten Befehle senden, um ein Gerät so zu steuern, dass es oder angeschlossene Hardware beschädigt werden könnte.
* Indem sie sich mit einem IoT-Gerät verbinden, können Hacker auf weitere Netzwerke zugreifen und so Zugang zu privaten Systemen erhalten.
* Böswillige Nutzer könnten auf persönliche Daten zugreifen und diese für Erpressungen verwenden.

Das sind reale Szenarien, die ständig vorkommen. Einige Beispiele wurden in früheren Lektionen genannt. Hier sind weitere:

* 2018 nutzten Hacker einen offenen WLAN-Zugangspunkt an einem Aquarienthermostat, um sich Zugang zum Netzwerk eines Casinos zu verschaffen und Daten zu stehlen. [The Hacker News – Casino gehackt, indem das mit dem Internet verbundene Aquarienthermometer ausgenutzt wurde](https://thehackernews.com/2018/04/iot-hacking-thermometer.html)
* 2016 startete das Mirai-Botnet einen Denial-of-Service-Angriff gegen Dyn, einen Internetanbieter, und legte große Teile des Internets lahm. Dieses Botnet nutzte Schadsoftware, um sich mit IoT-Geräten wie DVRs und Kameras zu verbinden, bei denen die Standardbenutzernamen und -passwörter verwendet wurden, und startete von dort aus den Angriff. [The Guardian – DDoS-Angriff, der das Internet lahmlegte, war Experten zufolge der größte seiner Art in der Geschichte](https://www.theguardian.com/technology/2016/oct/26/ddos-attack-dyn-mirai-botnet)
* Spiral Toys stellte eine Datenbank mit Nutzern seiner vernetzten CloudPets-Spielzeuge öffentlich über das Internet bereit. [Troy Hunt – Daten von vernetzten CloudPets-Teddybären offengelegt und als Lösegeld gefordert; Sprachnachrichten von Kindern betroffen](https://www.troyhunt.com/data-from-connected-cloudpets-teddy-bears-leaked-and-ransomed-exposing-kids-voice-messages/).
* Strava kennzeichnete Läufer, an denen du vorbeigelaufen warst, und zeigte deren Routen an. So konnten Fremde praktisch herausfinden, wo du wohnst. [Kim Komndo – Fitness-App könnte Fremde direkt zu dir nach Hause führen – ändere diese Einstellung](https://www.komando.com/security-privacy/strava-fitness-app-privacy/755349/).

✅ Recherchiere: Suche nach weiteren Beispielen für IoT-Hacks und Sicherheitsverletzungen bei IoT-Daten, insbesondere bei persönlichen Gegenständen wie mit dem Internet verbundenen Zahnbürsten oder Waagen. Überlege, welche Folgen diese Hacks für die Opfer oder Kunden haben könnten.

> 💁 Sicherheit ist ein sehr umfangreiches Thema. In dieser Lektion werden nur einige Grundlagen dazu behandelt, wie du dein Gerät mit der Cloud verbindest. Andere Themen, die nicht behandelt werden, sind die Überwachung von Datenänderungen während der Übertragung, das direkte Hacken von Geräten und Änderungen an Gerätekonfigurationen. IoT-Hacking stellt eine so große Bedrohung dar, dass Tools wie [Azure Defender for IoT](https://azure.microsoft.com/services/azure-defender-for-iot/?WT.mc_id=academic-17441-jabenn) entwickelt wurden. Diese Tools ähneln den Antiviren- und Sicherheitsprogrammen, die du vielleicht auf deinem Computer hast, sind jedoch speziell für kleine IoT-Geräte mit geringem Stromverbrauch entwickelt.

## Kryptografie

Wenn sich ein Gerät mit einem IoT-Dienst verbindet, verwendet es eine ID, um sich zu identifizieren. Das Problem ist, dass diese ID geklont werden kann – ein Hacker könnte ein bösartiges Gerät einrichten, das dieselbe ID wie ein echtes Gerät verwendet, aber gefälschte Daten sendet.

![Sowohl gültige als auch bösartige Geräte könnten dieselbe ID verwenden, um Telemetriedaten zu senden](../../../../../translated_images/de/iot-device-and-hacked-device-connecting.e0671675df74d6d9.webp)

Eine Möglichkeit, dies zu verhindern, besteht darin, die gesendeten Daten in ein verschlüsseltes Format umzuwandeln. Dazu wird ein Wert verwendet, der nur dem Gerät und der Cloud bekannt ist. Dieser Vorgang wird als *Verschlüsselung*, bezeichnet, und der zum Verschlüsseln der Daten verwendete Wert heißt *Verschlüsselungsschlüssel*.

![Wenn Verschlüsselung verwendet wird, werden nur verschlüsselte Nachrichten akzeptiert; andere werden abgelehnt](../../../../../translated_images/de/iot-device-and-hacked-device-connecting-encryption.5941aff601fc978f.webp)

Der Clouddienst kann die Daten dann mithilfe eines als *Entschlüsselung*, bezeichneten Vorgangs wieder in ein lesbares Format umwandeln. Dabei wird entweder derselbe Verschlüsselungsschlüssel oder ein *Entschlüsselungsschlüssel*. verwendet. Kann die Nachricht mit dem Schlüssel nicht entschlüsselt werden, wurde das Gerät gehackt und die Nachricht wird abgelehnt.

Die Technik zum Ver- und Entschlüsseln wird als *Kryptografie*.

### Frühe Kryptografie

Zu den ältesten Formen der Kryptografie gehören Substitutionschiffren, die bis vor 3.500 Jahren zurückreichen. Bei Substitutionschiffren wird ein Buchstabe durch einen anderen ersetzt. Bei der [Caesar-Chiffre](https://wikipedia.org/wiki/Caesar_cipher) wird beispielsweise das Alphabet um eine festgelegte Anzahl von Stellen verschoben. Nur der Absender der verschlüsselten Nachricht und der vorgesehene Empfänger wissen, um wie viele Buchstaben die Verschiebung erfolgt.

Die [Vigenère-Chiffre](https://wikipedia.org/wiki/Vigenère_cipher) ging noch einen Schritt weiter und verwendete Wörter, um Text zu verschlüsseln. Dadurch wurde jeder Buchstabe des ursprünglichen Textes um eine andere Anzahl von Stellen verschoben, statt immer um dieselbe Anzahl.

Kryptografie wurde für viele verschiedene Zwecke eingesetzt, etwa zum Schutz eines Töpferglasurrezepts im alten Mesopotamien, zum Schreiben geheimer Liebesbotschaften in Indien oder zum Geheimhalten altägyptischer Zaubersprüche.

### Moderne Kryptografie

Moderne Kryptografie ist viel fortschrittlicher und lässt sich schwerer knacken als frühe Methoden. Sie verwendet komplexe Mathematik, um Daten mit so vielen möglichen Schlüsseln zu verschlüsseln, dass Brute-Force-Angriffe praktisch unmöglich sind.

Kryptografie wird auf vielfältige Weise für sichere Kommunikation eingesetzt. Wenn du diese Seite auf GitHub liest, fällt dir vielleicht auf, dass die Website-Adresse mit *HTTPS*, beginnt. Das bedeutet, dass die Kommunikation zwischen deinem Browser und den Webservern von GitHub verschlüsselt ist. Selbst wenn jemand den Internetverkehr zwischen deinem Browser und GitHub mitlesen könnte, wären die Daten für diese Person nicht lesbar, da sie verschlüsselt sind. Vielleicht verschlüsselt dein Computer sogar alle Daten auf deiner Festplatte, sodass jemand, der sie stiehlt, ohne dein Passwort keine deiner Daten lesen kann.

> 🎓 HTTPS steht für HyperText Transfer Protocol **Secure**

Leider ist nicht alles sicher. Manche Geräte bieten keinerlei Sicherheit, andere sind mit leicht zu knackenden Schlüsseln geschützt oder verwenden manchmal sogar alle denselben Schlüssel für Geräte desselben Typs. Es gibt Berichte über sehr persönliche IoT-Geräte, die alle dasselbe Passwort für die Verbindung über WLAN oder Bluetooth verwenden. Wenn du dich mit deinem eigenen Gerät verbinden kannst, kannst du dich auch mit dem Gerät einer anderen Person verbinden. Nach der Verbindung könntest du auf sehr private Daten zugreifen oder das Gerät der anderen Person steuern.

> 💁 Trotz der Komplexität moderner Kryptografie und der Behauptung, dass das Knacken einer Verschlüsselung Milliarden von Jahren dauern kann, hat der Aufstieg des Quantencomputings die Möglichkeit eröffnet, alle bekannten Verschlüsselungsverfahren in sehr kurzer Zeit zu knacken.!

### Symmetrische und asymmetrische Schlüssel

Es gibt zwei Arten der Verschlüsselung – symmetrische und asymmetrische.

**Symmetrische** Verschlüsselung verwendet denselben Schlüssel, um Daten zu ver- und entschlüsseln. Sowohl der Absender als auch der Empfänger müssen denselben Schlüssel kennen. Dies ist die unsicherste Art, da der Schlüssel irgendwie geteilt werden muss. Bevor ein Absender eine verschlüsselte Nachricht an einen Empfänger senden kann, muss er diesem möglicherweise zuerst den Schlüssel übermitteln.

![Bei der Verschlüsselung mit einem symmetrischen Schlüssel wird derselbe Schlüssel zum Ver- und Entschlüsseln einer Nachricht verwendet](../../../../../translated_images/de/send-message-symmetric-key.a2e8ad0d495896ff.webp)

Wird der Schlüssel während der Übertragung gestohlen oder werden der Absender oder der Empfänger gehackt und der Schlüssel entdeckt, kann die Verschlüsselung geknackt werden.

![Die Verschlüsselung mit einem symmetrischen Schlüssel ist nur sicher, solange ein Hacker nicht an den Schlüssel gelangt – andernfalls kann er die Nachricht abfangen und entschlüsseln.](../../../../../translated_images/de/send-message-symmetric-key-hacker.e7cb53db1707adfb.webp)

**Asymmetrische** Verschlüsselung verwendet zwei Schlüssel – einen Verschlüsselungs- und einen Entschlüsselungsschlüssel, die als öffentlicher/privater Schlüsselpaar bezeichnet werden. Mit dem öffentlichen Schlüssel wird die Nachricht verschlüsselt, aber nicht entschlüsselt. Mit dem privaten Schlüssel wird sie entschlüsselt, aber nicht verschlüsselt.

![Bei der asymmetrischen Verschlüsselung werden unterschiedliche Schlüssel zum Ver- und Entschlüsseln verwendet. Der Verschlüsselungsschlüssel wird an alle Absender von Nachrichten weitergegeben, damit sie eine Nachricht vor dem Senden an den Empfänger, der die Schlüssel besitzt, verschlüsseln können.](../../../../../translated_images/de/send-message-asymmetric.7abe327c62615b8c.webp)

Der Empfänger gibt seinen öffentlichen Schlüssel weiter, und der Absender verwendet ihn zum Verschlüsseln der Nachricht. Nach dem Senden entschlüsselt der Empfänger sie mit seinem privaten Schlüssel. Die asymmetrische Verschlüsselung ist sicherer, da der private Schlüssel beim Empfänger geheim bleibt und niemals weitergegeben wird. Jeder kann den öffentlichen Schlüssel besitzen, da er nur zum Verschlüsseln von Nachrichten verwendet werden kann.

Symmetrische Verschlüsselung ist schneller als asymmetrische, asymmetrische ist jedoch sicherer. Manche Systeme verwenden beides: Sie nutzen asymmetrische Verschlüsselung, um den symmetrischen Schlüssel zu verschlüsseln und weiterzugeben, und anschließend den symmetrischen Schlüssel, um alle Daten zu verschlüsseln. So lässt sich der symmetrische Schlüssel sicherer zwischen Absender und Empfänger teilen und Daten lassen sich schneller ver- und entschlüsseln.

## Schütze deine IoT-Geräte

IoT-Geräte lassen sich mit symmetrischer oder asymmetrischer Verschlüsselung schützen. Die symmetrische Verschlüsselung ist einfacher, aber weniger sicher.

### Symmetrische Schlüssel

Als du dein IoT-Gerät für die Kommunikation mit IoT Hub eingerichtet hast, hast du eine Verbindungszeichenfolge verwendet. Eine beispielhafte Verbindungszeichenfolge sieht so aus:

```output
HostName=soil-moisture-sensor.azure-devices.net;DeviceId=soil-moisture-sensor;SharedAccessKey=Bhry+ind7kKEIDxubK61RiEHHRTrPl7HUow8cEm/mU0=
```

Diese Verbindungszeichenfolge besteht aus drei durch Semikolons getrennten Teilen. Jeder Teil enthält einen Schlüssel und einen Wert:

| Schlüssel | Wert | Beschreibung |
| --- | ----- | ----------- |
| HostName | `soil-moisture-sensor.azure-devices.net` | Die URL von IoT Hub |
| DeviceId | `soil-moisture-sensor` | Die eindeutige ID des Geräts |
| SharedAccessKey | `Bhry+ind7kKEIDxubK61RiEHHRTrPl7HUow8cEm/mU0=` | Ein symmetrischer Schlüssel, der dem Gerät und IoT Hub bekannt ist |

Der letzte Teil dieser Verbindungszeichenfolge, `SharedAccessKey`, ist der symmetrische Schlüssel, der sowohl dem Gerät als auch IoT Hub bekannt ist. Dieser Schlüssel wird niemals vom Gerät an die Cloud oder von der Cloud an das Gerät gesendet. Stattdessen wird er zum Verschlüsseln der gesendeten oder empfangenen Daten verwendet.

✅ Führe ein Experiment durch. Was glaubst du, passiert, wenn du den `SharedAccessKey` Teil der Verbindungszeichenfolge änderst, während du dein IoT-Gerät verbindest? Probiere es aus.

Wenn das Gerät zum ersten Mal versucht, eine Verbindung herzustellen, sendet es eine Shared Access Signature ( (SAS) )-Token, das die URL von IoT Hub, einen Zeitstempel für den Ablauf der Zugriffssignatur (normalerweise einen Tag nach der aktuellen Zeit)und eine Signatur enthält. Diese Signatur besteht aus der URL und dem Ablaufzeitpunkt, die mit dem gemeinsamen Zugriffsschlüssel aus der Verbindungszeichenfolge verschlüsselt wurden.

IoT Hub entschlüsselt diese Signatur mit dem gemeinsamen Zugriffsschlüssel. Stimmen der entschlüsselte Wert mit der URL und dem Ablaufzeitpunkt überein, darf das Gerät eine Verbindung herstellen. Außerdem wird überprüft, ob der aktuelle Zeitpunkt vor dem Ablauf liegt. So wird verhindert, dass ein bösartiges Gerät das SAS-Token eines echten Geräts abfängt und verwendet.

Dies ist eine elegante Möglichkeit, zu überprüfen, ob der Absender das richtige Gerät ist. Wenn bekannte Daten sowohl in entschlüsselter als auch in verschlüsselter Form gesendet werden, kann der Server das Gerät überprüfen, indem er sicherstellt, dass das Ergebnis beim Entschlüsseln der verschlüsselten Daten mit der gesendeten entschlüsselten Version übereinstimmt. Stimmt es überein, verfügen Absender und Empfänger über denselben symmetrischen Verschlüsselungsschlüssel.

> 💁 Wegen des Ablaufzeitpunkts muss dein IoT-Gerät die genaue Uhrzeit kennen, die normalerweise von einem [NTP](https://wikipedia.org/wiki/Network_Time_Protocol) Server abgerufen wird. Ist die Uhrzeit nicht korrekt, schlägt die Verbindung fehl.

Nach dem Verbindungsaufbau werden alle Daten, die vom Gerät an IoT Hub oder von IoT Hub an das Gerät gesendet werden, mit dem gemeinsamen Zugriffsschlüssel verschlüsselt.

✅ Was glaubst du, passiert, wenn mehrere Geräte dieselbe Verbindungszeichenfolge verwenden?

> 💁 Es ist keine gute Sicherheitspraxis, diesen Schlüssel im Code zu speichern. Wenn ein Hacker an Ihren Quellcode gelangt, kann er auch Ihren Schlüssel erhalten. Bei der Veröffentlichung des Codes ist das ebenfalls schwieriger, da Sie ihn für jedes Gerät mit einem aktualisierten Schlüssel neu kompilieren müssten. Besser ist es, diesen Schlüssel aus einem Hardware-Sicherheitsmodul zu laden – einem Chip im IoT-Gerät, der verschlüsselte Werte speichert, die von Ihrem Code gelesen werden können.
>
> Beim Erlernen von IoT ist es oft einfacher, den Schlüssel wie in einer früheren Lektion im Code zu speichern. Sie müssen jedoch sicherstellen, dass dieser Schlüssel nicht in eine öffentliche Quellcodeverwaltung eingecheckt wird.

Geräte verfügen über zwei Schlüssel und zwei entsprechende Verbindungszeichenfolgen. So können Sie die Schlüssel rotieren, also von einem Schlüssel zu einem anderen wechseln, falls der erste kompromittiert wird, und den ersten Schlüssel neu generieren.

### X.509-Zertifikate

Wenn Sie asymmetrische Verschlüsselung mit einem öffentlichen/privaten Schlüsselpaar verwenden, müssen Sie Ihren öffentlichen Schlüssel allen mitteilen, die Ihnen Daten senden möchten. Das Problem ist: Wie kann der Empfänger Ihres Schlüssels sicher sein, dass es sich tatsächlich um Ihren öffentlichen Schlüssel handelt und nicht um den einer anderen Person, die sich als Sie ausgibt? Statt einen Schlüssel bereitzustellen, können Sie Ihren öffentlichen Schlüssel in einem Zertifikat bereitstellen, das von einer vertrauenswürdigen dritten Partei überprüft wurde und als X.509-Zertifikat bezeichnet wird.

X.509-Zertifikate sind digitale Dokumente, die den Teil des öffentlichen Schlüssels eines öffentlichen/privaten Schlüsselpaars enthalten. Sie werden üblicherweise von einer von mehreren vertrauenswürdigen Organisationen ausgestellt, den sogenannten [Zertifizierungsstellen](https://wikipedia.org/wiki/Certificate_authority) (CAs), und von der CA digital signiert, um anzugeben, dass der Schlüssel gültig ist und von Ihnen stammt. Sie vertrauen dem Zertifikat und darauf, dass der öffentliche Schlüssel von der Person stammt, die im Zertifikat genannt wird, weil Sie der CA vertrauen – ähnlich wie Sie einem Reisepass oder Führerschein vertrauen, weil Sie dem ausstellenden Land vertrauen. Zertifikate kosten Geld. Zu Testzwecken können Sie daher auch ein Zertifikat selbst erstellen und signieren – also ein selbstsigniertes Zertifikat erstellen.

> 💁 Verwenden Sie niemals ein selbstsigniertes Zertifikat für eine Produktivversion.

Diese Zertifikate enthalten mehrere Felder, darunter Angaben dazu, von wem der öffentliche Schlüssel stammt, Informationen zur ausstellenden CA, die Gültigkeitsdauer und den öffentlichen Schlüssel selbst. Es empfiehlt sich, ein Zertifikat vor der Verwendung zu überprüfen, indem Sie kontrollieren, ob es von der ursprünglichen CA signiert wurde.

✅ Eine vollständige Liste der Felder im Zertifikat finden Sie im [Microsoft-Tutorial Understanding X.509 Public Key Certificates](https://docs.microsoft.com/azure/iot-hub/tutorial-x509-certificates?WT.mc_id=academic-17441-jabenn#certificate-fields)

Bei der Verwendung von X.509-Zertifikaten verfügen sowohl Sender als auch Empfänger über eigene öffentliche und private Schlüssel sowie jeweils über X.509-Zertifikate, die den öffentlichen Schlüssel enthalten. Anschließend tauschen sie ihre X.509-Zertifikate auf irgendeine Weise aus. Sie verwenden dabei die öffentlichen Schlüssel des jeweils anderen, um die gesendeten Daten zu verschlüsseln, und den eigenen privaten Schlüssel, um die empfangenen Daten zu entschlüsseln.

![Anstatt einen öffentlichen Schlüssel weiterzugeben, können Sie ein Zertifikat weitergeben. Der Nutzer des Zertifikats kann überprüfen, ob es von Ihnen stammt, indem er sich an die Zertifizierungsstelle wendet, die es signiert hat.](../../../../../translated_images/de/send-message-certificate.9cc576ac1e46b76e.webp)

Ein großer Vorteil von X.509-Zertifikaten ist, dass sie geräteübergreifend verwendet werden können. Sie können ein Zertifikat erstellen, es in IoT Hub hochladen und für alle Ihre Geräte verwenden. Jedes Gerät muss dann nur den privaten Schlüssel kennen, um die von IoT Hub empfangenen Nachrichten zu entschlüsseln.

Das Zertifikat, das Ihr Gerät zum Verschlüsseln der an IoT Hub gesendeten Nachrichten verwendet, wird von Microsoft veröffentlicht. Es ist dasselbe Zertifikat, das viele Azure-Dienste verwenden, und ist manchmal in die SDKs integriert.

> 💁 Denken Sie daran: Ein öffentlicher Schlüssel ist genau das – öffentlich. Der öffentliche Azure-Schlüssel kann nur zum Verschlüsseln von an Azure gesendeten Daten verwendet werden, nicht zum Entschlüsseln. Daher kann er überall weitergegeben werden, auch im Quellcode. Sie finden ihn zum Beispiel im [Quellcode des Azure IoT C SDK](https://github.com/Azure/azure-iot-sdk-c/blob/master/certs/certs.c).

✅ Bei X.509-Zertifikaten gibt es viele Fachbegriffe. Definitionen einiger Begriffe, denen Sie begegnen könnten, finden Sie in [The layman’s guide to X.509 certificate jargon](https://techcommunity.microsoft.com/t5/internet-of-things/the-layman-s-guide-to-x-509-certificate-jargon/ba-p/2203540?WT.mc_id=academic-17441-jabenn)

## Ein X.509-Zertifikat generieren und verwenden

Die Schritte zum Generieren eines X.509-Zertifikats sind:

1. Erstellen Sie ein öffentliches/privates Schlüsselpaar. Einer der am weitesten verbreiteten Algorithmen zum Generieren eines öffentlichen/privaten Schlüsselpaars heißt [Rivest–Shamir–Adleman](https://wikipedia.org/wiki/RSA_(cryptosystem))(RSA).

1. Reichen Sie den öffentlichen Schlüssel mit den zugehörigen Daten zur Signierung ein – entweder bei einer CA oder durch Selbstsignierung.

Die Azure CLI enthält Befehle zum Erstellen einer neuen Geräteidentität in IoT Hub. Dabei werden automatisch das öffentliche/private Schlüsselpaar generiert und ein selbstsigniertes Zertifikat erstellt.

> 💁 Wenn Sie die einzelnen Schritte im Detail sehen möchten, anstatt die Azure CLI zu verwenden, finden Sie diese im Tutorial [Using OpenSSL to create self-signed certificates in der Microsoft IoT Hub-Dokumentation](https://docs.microsoft.com/azure/iot-hub/tutorial-x509-self-sign?WT.mc_id=academic-17441-jabenn)

### Aufgabe – eine Geräteidentität mit einem X.509-Zertifikat erstellen

1. Führen Sie den folgenden Befehl aus, um die neue Geräteidentität zu registrieren und dabei automatisch Schlüssel und Zertifikate zu generieren:

    ```sh
    az iot hub device-identity create --device-id soil-moisture-sensor-x509 \
                                      --am x509_thumbprint \
                                      --output-dir . \
                                      --hub-name <hub_name>
    ```

    Ersetzen Sie `<hub_name>` durch den Namen Ihres IoT Hub.

    This will create a device with an ID of `soil-moisture-sensor-x509` to distinguish from the device identity you created in the last lesson. This command will also create 2 files in the current directory:

    * `soil-moisture-sensor-x509-key.pem` - this file contains the private key for the device.
    * `soil-moisture-sensor-x509-cert.pem` - this is the X.509 certificate file for the device.

    Keep these files safe! The private key file should not be checked into public source code control.

### Aufgabe – das X.509-Zertifikat in Ihrem Gerätecode verwenden

Befolgen Sie die entsprechende Anleitung, um Ihr IoT-Gerät mithilfe des X.509-Zertifikats mit der Cloud zu verbinden:

* [Arduino – Wio Terminal](wio-terminal-x509.md)
* [Einplatinencomputer – Raspberry Pi/Virtuelles IoT-Gerät](single-board-computer-x509.md)

---

## 🚀 Herausforderung

Es gibt mehrere Möglichkeiten, Azure-Dienste wie Ressourcengruppen und IoT Hubs zu erstellen, zu verwalten und zu löschen. Eine davon ist das [Azure-Portal](https://portal.azure.com?WT.mc_id=academic-17441-jabenn) – eine webbasierte Oberfläche mit grafischer Benutzeroberfläche zur Verwaltung Ihrer Azure-Dienste.

Rufen Sie [portal.azure.com](https://portal.azure.com?WT.mc_id=academic-17441-jabenn) auf und sehen Sie sich das Portal an. Versuchen Sie, über das Portal einen IoT Hub zu erstellen und ihn anschließend zu löschen.

**Tipp** – wenn Sie Dienste über das Portal erstellen, müssen Sie nicht vorab eine Ressourcengruppe anlegen. Sie können eine beim Erstellen des Dienstes erstellen. Denken Sie daran, sie nach Abschluss zu löschen.!

Viele Dokumentationen, Tutorials und Anleitungen zum Azure-Portal finden Sie in der [Azure-Portal-Dokumentation](https://docs.microsoft.com/azure/azure-portal/?WT.mc_id=academic-17441-jabenn).

## Quiz nach der Lektion

[Quiz nach der Lektion](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/20)

## Wiederholung und Selbststudium

* Lesen Sie auf der folgenden Seite mehr über die Geschichte der Kryptografie: [Wikipedia-Seite zur Geschichte der Kryptografie](https://wikipedia.org/wiki/History_of_cryptography).
* Lesen Sie auf der folgenden Seite mehr über X.509-Zertifikate: [Wikipedia-Seite zu X.509](https://wikipedia.org/wiki/X.509).

## Aufgabe

[Ein neues IoT-Gerät erstellen](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Haftungsausschluss**:
Dieses Dokument wurde mit dem KI-Übersetzungsdienst [Co-op Translator](https://github.com/Azure/co-op-translator) übersetzt. Obwohl wir uns um Genauigkeit bemühen, beachten Sie bitte, dass automatisierte Übersetzungen Fehler oder Ungenauigkeiten enthalten können. Das Originaldokument in seiner Ursprungssprache gilt als maßgebliche Quelle. Bei kritischen Informationen wird eine professionelle menschliche Übersetzung empfohlen. Wir übernehmen keine Haftung für Missverständnisse oder Fehlinterpretationen, die aus der Verwendung dieser Übersetzung entstehen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->