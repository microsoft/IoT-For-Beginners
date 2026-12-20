# Proteggi la tua pianta

![Una panoramica illustrata di questa lezione](../../../../../translated_images/it/lesson-10.829c86b80b9403bb.webp)

> Schema illustrato di [Nitya Narasimhan](https://github.com/nitya). Fai clic sull'immagine per visualizzarla in dimensioni maggiori.

## Quiz prima della lezione

[Quiz prima della lezione](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/19)

## Introduzione

Nelle ultime lezioni hai creato un dispositivo IoT per monitorare il suolo e lo hai connesso al cloud. Ma cosa succederebbe se degli hacker al servizio di un agricoltore rivale riuscissero a prendere il controllo dei tuoi dispositivi IoT? E se inviassero letture elevate dell'umidità del suolo, impedendo così di annaffiare le piante, oppure attivassero il sistema di irrigazione ininterrottamente, uccidendo le piante per eccesso d'acqua e facendoti spendere una fortuna?

In questa lezione imparerai a proteggere i dispositivi IoT. Essendo l'ultima lezione di questo progetto, imparerai anche a eliminare le risorse cloud, riducendo così eventuali costi.

In questa lezione vedremo:

* [Perché è necessario proteggere i dispositivi IoT?](#why-do-you-need-to-secure-iot-devices)
* [Crittografia](#cryptography)
* [Proteggi i tuoi dispositivi IoT](#secure-your-iot-devices)
* [Generare e usare un certificato X.509](#generate-and-use-an-x.509-certificates)

> 🗑 Questa è l'ultima lezione di questo progetto, quindi dopo averla completata e aver svolto il compito, non dimenticare di eliminare i servizi cloud. Ti serviranno per completare il compito, quindi assicurati di svolgerlo prima.
>
> Consulta [la guida per ripulire il progetto](../../../clean-up.md) per le istruzioni, se necessario.

## Perché è necessario proteggere i dispositivi IoT?

La sicurezza IoT consiste nel garantire che solo i dispositivi previsti possano connettersi al servizio IoT cloud e inviargli dati di telemetria, e che solo il servizio cloud possa inviare comandi ai dispositivi. I dati IoT possono inoltre essere personali, inclusi dati medici o intimi, quindi è necessario considerare la sicurezza nell'intera applicazione per impedire che vengano divulgati.

Se la tua applicazione IoT non è sicura, ci sono diversi rischi:

* Un dispositivo contraffatto potrebbe inviare dati errati, facendo sì che l'applicazione reagisca in modo scorretto. Per esempio, potrebbe inviare continuamente letture elevate dell'umidità del suolo, impedendo l'attivazione del sistema di irrigazione e facendo morire le piante per mancanza d'acqua
* Utenti non autorizzati potrebbero leggere i dati dei dispositivi IoT, inclusi dati personali o informazioni aziendali essenziali
* Gli hacker potrebbero inviare comandi per controllare un dispositivo in modo da danneggiarlo o danneggiare l'hardware collegato
* Connettendosi a un dispositivo IoT, gli hacker possono usarlo per accedere ad altre reti e raggiungere sistemi privati
* Utenti malintenzionati potrebbero accedere a dati personali e usarli per ricattare le persone

Questi scenari sono reali e accadono continuamente. Nelle lezioni precedenti ne sono stati presentati alcuni esempi, ma eccone altri:

* Nel 2018, gli hacker hanno sfruttato un punto di accesso WiFi aperto su un termostato per acquari per accedere alla rete di un casinò e rubare dati. [The Hacker News - Il casinò viene hackerato attraverso il termometro dell'acquario connesso a Internet](https://thehackernews.com/2018/04/iot-hacking-thermometer.html)
* Nel 2016, la botnet Mirai ha lanciato un attacco denial-of-service contro Dyn, un provider di servizi Internet, mettendo fuori uso gran parte di Internet. Questa botnet ha usato un malware per connettersi a dispositivi IoT, come DVR e telecamere, che utilizzavano nomi utente e password predefiniti, e da lì ha lanciato l'attacco. [The Guardian - L'attacco DDoS che ha interrotto Internet è stato il più grande del suo genere nella storia, affermano gli esperti](https://www.theguardian.com/technology/2016/oct/26/ddos-attack-dyn-mirai-botnet)
* Spiral Toys aveva reso accessibile pubblicamente su Internet un database degli utenti dei suoi giocattoli connessi CloudPets. [Troy Hunt - Dati degli orsetti connessi CloudPets divulgati e tenuti in ostaggio, con l'esposizione dei messaggi vocali dei bambini](https://www.troyhunt.com/data-from-connected-cloudpets-teddy-bears-leaked-and-ransomed-exposing-kids-voice-messages/).
* Strava identificava i corridori che avevi superato e mostrava i loro percorsi, consentendo agli estranei di capire facilmente dove abiti. [Kim Komando - L'app per il fitness potrebbe condurre uno sconosciuto direttamente a casa tua: modifica questa impostazione](https://www.komando.com/security-privacy/strava-fitness-app-privacy/755349/).

✅ Fai una ricerca: trova altri esempi di attacchi informatici ai dispositivi IoT e violazioni di dati IoT, soprattutto relativi a oggetti personali come spazzolini da denti o bilance connessi a Internet. Rifletti sulle conseguenze che questi attacchi potrebbero avere sulle vittime o sui clienti.

> 💁 La sicurezza è un argomento vastissimo e questa lezione tratterà solo alcune nozioni di base sulla connessione del dispositivo al cloud. Altri temi non trattati includono il monitoraggio delle modifiche ai dati durante il trasferimento, l'hacking diretto dei dispositivi e le modifiche alle configurazioni dei dispositivi. L'hacking IoT è una minaccia tale che sono stati sviluppati strumenti come [Azure Defender for IoT](https://azure.microsoft.com/services/azure-defender-for-iot/?WT.mc_id=academic-17441-jabenn) Questi strumenti sono simili agli antivirus e agli strumenti di sicurezza che potresti avere sul computer, ma sono progettati per dispositivi IoT piccoli e a basso consumo.

## Crittografia

Quando un dispositivo si connette a un servizio IoT, usa un ID per identificarsi. Il problema è che questo ID può essere clonato: un hacker potrebbe configurare un dispositivo dannoso che usa lo stesso ID di un dispositivo autentico, ma invia dati falsi.

![Dispositivi autentici e dannosi potrebbero usare lo stesso ID per inviare dati di telemetria](../../../../../translated_images/it/iot-device-and-hacked-device-connecting.e0671675df74d6d9.webp)

Per risolvere il problema, si convertono i dati inviati in un formato cifrato, usando un valore noto soltanto al dispositivo e al cloud. Questo processo si chiama *cifratura*, e il valore usato per cifrare i dati si chiama *chiave di cifratura*.

![Se si usa la cifratura, vengono accettati solo i messaggi cifrati; gli altri vengono rifiutati](../../../../../translated_images/it/iot-device-and-hacked-device-connecting-encryption.5941aff601fc978f.webp)

Il servizio cloud può quindi riconvertire i dati in un formato leggibile, usando un processo chiamato *decifratura*, che utilizza la stessa chiave di cifratura oppure una *chiave di decifratura*. Se il messaggio cifrato non può essere decifrato con la chiave, significa che il dispositivo è stato compromesso e il messaggio viene rifiutato.

La tecnica usata per cifrare e decifrare si chiama *crittografia*.

### La crittografia antica

Le prime forme di crittografia erano i cifrari a sostituzione, risalenti a 3.500 anni fa. I cifrari a sostituzione prevedono di sostituire una lettera con un'altra. Per esempio, il [cifrario di Cesare](https://wikipedia.org/wiki/Caesar_cipher) consiste nello spostare le lettere dell'alfabeto di un numero prestabilito di posizioni; solo il mittente del messaggio cifrato e il destinatario previsto sanno di quante lettere spostarle.

Il [cifrario di Vigenère](https://wikipedia.org/wiki/Vigenère_cipher) si spinse oltre usando parole per cifrare il testo, in modo che ogni lettera del testo originale venisse spostata di un numero diverso di posizioni, anziché sempre dello stesso numero.

La crittografia veniva usata per vari scopi, ad esempio per proteggere la ricetta dello smalto per ceramiche nell'antica Mesopotamia, scrivere messaggi d'amore segreti in India o mantenere segrete le formule magiche dell'antico Egitto.

### La crittografia moderna

La crittografia moderna è molto più avanzata, rendendo più difficile decifrarla rispetto ai metodi antichi. Usa calcoli matematici complessi per cifrare i dati e un numero talmente elevato di chiavi possibili da rendere impraticabili gli attacchi di forza bruta.

La crittografia viene utilizzata in molti modi diversi per proteggere le comunicazioni. Se stai leggendo questa pagina su GitHub, potresti notare che l'indirizzo del sito web inizia con *HTTPS*, il che significa che la comunicazione tra il tuo browser e i server web di GitHub è cifrata. Se qualcuno riuscisse a leggere il traffico Internet che passa tra il tuo browser e GitHub, non potrebbe leggere i dati perché sono cifrati. Il computer potrebbe persino cifrare tutti i dati presenti sul disco rigido, così se qualcuno lo rubasse non potrebbe leggerli senza la tua password.

> 🎓 HTTPS è l'acronimo di HyperText Transfer Protocol **Secure**

Purtroppo non tutto è sicuro. Alcuni dispositivi non hanno alcuna protezione, altri usano chiavi facili da decifrare e, talvolta, tutti i dispositivi dello stesso tipo usano la stessa chiave. Sono stati segnalati dispositivi IoT molto personali che usano tutti la stessa password per connettersi tramite WiFi o Bluetooth. Se riesci a connetterti al tuo dispositivo, puoi connetterti anche a quello di qualcun altro. Una volta connesso, potresti accedere a dati molto privati o controllare il dispositivo di un'altra persona.

> 💁 Nonostante la complessità della crittografia moderna e l'affermazione che decifrare i messaggi cifrati potrebbe richiedere miliardi di anni, l'avvento del calcolo quantistico ha reso possibile decifrare tutta la crittografia conosciuta in pochissimo tempo!

### Chiavi simmetriche e asimmetriche

Esistono due tipi di cifratura: simmetrica e asimmetrica.

**La cifratura simmetrica** usa la stessa chiave per cifrare e decifrare i dati. Sia il mittente sia il destinatario devono conoscere la stessa chiave. È il tipo meno sicuro, perché la chiave deve essere condivisa in qualche modo. Per inviare un messaggio cifrato a un destinatario, il mittente potrebbe dovergli prima inviare la chiave.

![La cifratura a chiave simmetrica usa la stessa chiave per cifrare e decifrare un messaggio](../../../../../translated_images/it/send-message-symmetric-key.a2e8ad0d495896ff.webp)

Se la chiave viene rubata durante il trasferimento, oppure se il mittente o il destinatario vengono hackerati e la chiave viene trovata, la cifratura può essere violata.

![La cifratura a chiave simmetrica è sicura solo se un hacker non ottiene la chiave; altrimenti può intercettare e decifrare il messaggio](../../../../../translated_images/it/send-message-symmetric-key-hacker.e7cb53db1707adfb.webp)

**La cifratura asimmetrica** usa due chiavi, una per la cifratura e una per la decifratura, dette rispettivamente/chiave pubblica e chiave privata. La chiave pubblica serve a cifrare il messaggio, ma non può essere usata per decifrarlo; la chiave privata serve a decifrare il messaggio, ma non può essere usata per cifrarlo.

![La cifratura asimmetrica usa chiavi diverse per cifrare e decifrare. La chiave di cifratura viene inviata a tutti i mittenti, che possono usarla per cifrare un messaggio prima di inviarlo al destinatario che possiede le chiavi](../../../../../translated_images/it/send-message-asymmetric.7abe327c62615b8c.webp)

Il destinatario condivide la propria chiave pubblica e il mittente la usa per cifrare il messaggio. Una volta ricevuto il messaggio, il destinatario lo decifra con la propria chiave privata. La cifratura asimmetrica è più sicura, perché la chiave privata resta riservata al destinatario e non viene mai condivisa. Chiunque può avere la chiave pubblica, perché serve solo a cifrare i messaggi.

La cifratura simmetrica è più veloce di quella asimmetrica, mentre quella asimmetrica è più sicura. Alcuni sistemi usano entrambe: la cifratura asimmetrica cifra e condivide la chiave simmetrica, che viene poi usata per cifrare tutti i dati. In questo modo è più sicuro condividere la chiave simmetrica tra mittente e destinatario, e la cifratura e la decifratura dei dati sono più rapide.

## Proteggi i tuoi dispositivi IoT

I dispositivi IoT possono essere protetti usando la cifratura simmetrica o asimmetrica. Quella simmetrica è più semplice, ma meno sicura.

### Chiavi simmetriche

Quando hai configurato il dispositivo IoT per interagire con IoT Hub, hai usato una stringa di connessione. Ecco un esempio di stringa di connessione:

```output
HostName=soil-moisture-sensor.azure-devices.net;DeviceId=soil-moisture-sensor;SharedAccessKey=Bhry+ind7kKEIDxubK61RiEHHRTrPl7HUow8cEm/mU0=
```

Questa stringa di connessione è composta da tre parti separate da punti e virgola, ognuna formata da una chiave e un valore:

| Chiave | Valore | Descrizione |
| --- | ----- | ----------- |
| HostName | `soil-moisture-sensor.azure-devices.net` | L'URL di IoT Hub |
| DeviceId | `soil-moisture-sensor` | L'ID univoco del dispositivo |
| SharedAccessKey | `Bhry+ind7kKEIDxubK61RiEHHRTrPl7HUow8cEm/mU0=` | Una chiave simmetrica conosciuta dal dispositivo e da IoT Hub |

L'ultima parte di questa stringa di connessione, `SharedAccessKey`, è la chiave simmetrica conosciuta sia dal dispositivo sia da IoT Hub. Questa chiave non viene mai inviata dal dispositivo al cloud né dal cloud al dispositivo. Viene invece usata per cifrare i dati inviati o ricevuti.

✅ Fai un esperimento. Cosa pensi che succederebbe se modificassi la parte `SharedAccessKey` della stringa di connessione usata quando connetti il tuo dispositivo IoT? Prova.

Quando il dispositivo tenta di connettersi per la prima volta, invia una firma di accesso condiviso (SAS) un token composto dall'URL di IoT Hub, da una data e ora di scadenza della firma di accesso (di solito un giorno dopo l'ora corrente)e da una firma. Questa firma è composta dall'URL e dall'ora di scadenza cifrati con la chiave di accesso condivisa della stringa di connessione.

IoT Hub decifra questa firma con la chiave di accesso condivisa e, se il valore decifrato corrisponde all'URL e alla scadenza, consente al dispositivo di connettersi. Verifica anche che l'ora corrente preceda la scadenza, per impedire a un dispositivo dannoso di acquisire il token SAS di un dispositivo autentico e usarlo.

È un metodo efficace per verificare che il mittente sia il dispositivo corretto. Inviando gli stessi dati noti in forma sia decifrata sia cifrata, il server può verificare il dispositivo controllando che, una volta decifrati i dati cifrati, il risultato corrisponda alla versione decifrata inviata. Se corrispondono, significa che mittente e destinatario hanno la stessa chiave di cifratura simmetrica.

> 💁 A causa dell'ora di scadenza, il dispositivo IoT deve conoscere l'ora esatta, che di solito si legge da un server [NTP](https://wikipedia.org/wiki/Network_Time_Protocol) . Se l'ora non è esatta, la connessione non riuscirà.

Dopo la connessione, tutti i dati inviati dal dispositivo a IoT Hub, o da IoT Hub al dispositivo, vengono cifrati con la chiave di accesso condivisa.

✅ Cosa pensi che succederebbe se più dispositivi condividessero la stessa stringa di connessione?

> 💁 È una cattiva pratica di sicurezza memorizzare questa chiave nel codice. Se un hacker ottiene il codice sorgente, può ottenere anche la chiave. Inoltre, distribuire il codice è più complicato, perché dovresti ricompilarlo con una chiave aggiornata per ogni dispositivo. È meglio caricare questa chiave da un modulo di sicurezza hardware, ovvero un chip sul dispositivo IoT che memorizza valori crittografati leggibili dal codice.
>
> Quando si impara l'IoT, spesso è più facile inserire la chiave nel codice, come hai fatto in una lezione precedente, ma devi assicurarti che questa chiave non venga inserita nel controllo del codice sorgente pubblico.

I dispositivi hanno 2 chiavi e 2 stringhe di connessione corrispondenti. Questo consente di ruotare le chiavi, ovvero passare da una chiave all'altra se la prima viene compromessa e rigenerare la prima chiave.

### Certificati X.509

Quando si usa la crittografia asimmetrica con una/coppia di chiavi pubblica e privata, è necessario fornire la propria chiave pubblica a chiunque voglia inviarti dati. Il problema è: come può il destinatario della chiave essere sicuro che sia davvero la tua chiave pubblica e non quella di qualcun altro che finge di essere te? Invece di fornire una chiave, puoi fornire la tua chiave pubblica all'interno di un certificato verificato da una terza parte fidata, chiamato certificato X.509.

I certificati X.509 sono documenti digitali che contengono la parte della chiave pubblica della/coppia di chiavi pubblica e privata. In genere sono rilasciati da una delle diverse organizzazioni fidate chiamate [autorità di certificazione](https://wikipedia.org/wiki/Certificate_authority) (AC), e firmati digitalmente dall'AC per indicare che la chiave è valida e proviene da te. Ti fidi del certificato e del fatto che la chiave pubblica appartenga alla persona indicata dal certificato, perché ti fidi dell'AC, proprio come ti fideresti di un passaporto o di una patente perché ti fidi del paese che li rilascia. I certificati sono a pagamento, quindi puoi anche crearne uno «autofirmato», ovvero un certificato creato e firmato da te, a scopo di test.

> 💁 Non dovresti mai usare un certificato autofirmato per una versione destinata alla produzione.

Questi certificati contengono diversi campi, tra cui l'identità del proprietario della chiave pubblica, i dati dell'AC che l'ha rilasciato, la durata della sua validità e la chiave pubblica stessa. Prima di usare un certificato, è buona norma verificarlo controllando che sia stato firmato dall'AC originale.

✅ Puoi leggere un elenco completo dei campi del certificato nel [tutorial Microsoft Understanding X.509 Public Key Certificates](https://docs.microsoft.com/azure/iot-hub/tutorial-x509-certificates?WT.mc_id=academic-17441-jabenn#certificate-fields)

Quando si usano certificati X.509, sia il mittente sia il destinatario hanno le proprie chiavi pubbliche e private, oltre a certificati X.509 che contengono la chiave pubblica. Si scambiano quindi i certificati X.509 in qualche modo, usando le chiavi pubbliche reciproche per crittografare i dati che inviano e la propria chiave privata per decrittografare i dati ricevuti.

![Invece di condividere una chiave pubblica, puoi condividere un certificato. Chi lo usa può verificare che provenga da te controllando con l'autorità di certificazione che lo ha firmato.](../../../../../translated_images/it/send-message-certificate.9cc576ac1e46b76e.webp)

Un grande vantaggio dei certificati X.509 è che possono essere condivisi tra dispositivi. Puoi creare un certificato, caricarlo in IoT Hub e usarlo per tutti i tuoi dispositivi. Ogni dispositivo deve solo conoscere la chiave privata per decrittografare i messaggi che riceve da IoT Hub.

Il certificato usato dal dispositivo per crittografare i messaggi inviati a IoT Hub è pubblicato da Microsoft. È lo stesso certificato usato da molti servizi Azure e talvolta è integrato negli SDK

> 💁 Ricorda, una chiave pubblica è proprio questo: pubblica. La chiave pubblica di Azure può essere usata solo per crittografare i dati inviati ad Azure, non per decrittografarli, quindi può essere condivisa ovunque, anche nel codice sorgente. Ad esempio, puoi trovarla nel [codice sorgente di Azure IoT C SDK](https://github.com/Azure/azure-iot-sdk-c/blob/master/certs/certs.c).

✅ I certificati X.509 sono pieni di termini tecnici. Puoi leggere le definizioni di alcuni dei termini che potresti incontrare in [Guida semplificata ai termini tecnici dei certificati X.509](https://techcommunity.microsoft.com/t5/internet-of-things/the-layman-s-guide-to-x-509-certificate-jargon/ba-p/2203540?WT.mc_id=academic-17441-jabenn)

## Generare e usare un certificato X.509

I passaggi per generare un certificato X.509 sono:

1. Creare una coppia di chiavi/pubblica e privata. Uno degli algoritmi più usati per generare una coppia di chiavi/pubblica e privata si chiama [Rivest–Shamir–Adleman](https://wikipedia.org/wiki/RSA_(cryptosystem))(RSA).

1. Inviare la chiave pubblica con i dati associati per la firma, da parte di un'AC oppure tramite autofirma

Azure CLI include comandi per creare una nuova identità del dispositivo in IoT Hub e generare automaticamente la coppia di chiavi/pubblica e privata, oltre a creare un certificato autofirmato.

> 💁 Se vuoi vedere i passaggi nel dettaglio, invece di usare Azure CLI, puoi trovarli nel [tutorial Using OpenSSL to create self-signed certificates nella documentazione di Microsoft IoT Hub](https://docs.microsoft.com/azure/iot-hub/tutorial-x509-self-sign?WT.mc_id=academic-17441-jabenn)

### Attività: creare un'identità del dispositivo usando un certificato X.509

1. Esegui il comando seguente per registrare la nuova identità del dispositivo, generando automaticamente le chiavi e i certificati:

    ```sh
    az iot hub device-identity create --device-id soil-moisture-sensor-x509 \
                                      --am x509_thumbprint \
                                      --output-dir . \
                                      --hub-name <hub_name>
    ```

    Sostituisci `<hub_name>` con il nome che hai usato per il tuo IoT Hub.

    This will create a device with an ID of `soil-moisture-sensor-x509` to distinguish from the device identity you created in the last lesson. This command will also create 2 files in the current directory:

    * `soil-moisture-sensor-x509-key.pem` - this file contains the private key for the device.
    * `soil-moisture-sensor-x509-cert.pem` - this is the X.509 certificate file for the device.

    Keep these files safe! The private key file should not be checked into public source code control.

### Attività: usare il certificato X.509 nel codice del dispositivo

Segui la guida pertinente per connettere il tuo dispositivo IoT al cloud usando il certificato X.509:

* [Arduino - Wio Terminal](wio-terminal-x509.md)
* [Computer a scheda singola - Raspberry Pi/Dispositivo IoT virtuale](single-board-computer-x509.md)

---

## 🚀 Sfida

Esistono diversi modi per creare, gestire ed eliminare servizi Azure, come i gruppi di risorse e gli IoT Hub. Un modo è usare il [portale Azure](https://portal.azure.com?WT.mc_id=academic-17441-jabenn) - un'interfaccia web con GUI per gestire i servizi Azure.

Vai su [portal.azure.com](https://portal.azure.com?WT.mc_id=academic-17441-jabenn) e prova il portale. Verifica se riesci a creare un IoT Hub usando il portale e poi a eliminarlo.

**Suggerimento** - quando crei servizi tramite il portale, non è necessario creare prima un gruppo di risorse: puoi crearne uno durante la creazione del servizio. Assicurati di eliminarlo al termine!

Puoi trovare molta documentazione, tutorial e guide sul portale Azure nella [documentazione del portale Azure](https://docs.microsoft.com/azure/azure-portal/?WT.mc_id=academic-17441-jabenn).

## Quiz post-lezione

[Quiz post-lezione](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/20)

## Ripasso e studio autonomo

* Approfondisci la storia della crittografia nella pagina [Storia della crittografia su Wikipedia](https://wikipedia.org/wiki/History_of_cryptography).
* Approfondisci i certificati X.509 nella pagina [X.509 su Wikipedia](https://wikipedia.org/wiki/X.509).

## Compito

[Costruire un nuovo dispositivo IoT](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Questo documento è stato tradotto utilizzando il servizio di traduzione AI [Co-op Translator](https://github.com/Azure/co-op-translator). Sebbene ci impegniamo per garantire la precisione, si prega di notare che le traduzioni automatizzate possono contenere errori o imprecisioni. Il documento originale nella sua lingua nativa deve essere considerato la fonte autorevole. Per informazioni critiche, si raccomanda una traduzione professionale effettuata da un essere umano. Non siamo responsabili per eventuali malintesi o interpretazioni errate derivanti dall’uso di questa traduzione.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->