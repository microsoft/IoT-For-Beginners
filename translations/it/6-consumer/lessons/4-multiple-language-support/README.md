# Supportare più lingue

![Una panoramica illustrata di questa lezione](../../../../../translated_images/it/lesson-24.4246968ed058510a.webp)

> Illustrazione di [Nitya Narasimhan](https://github.com/nitya). Fai clic sull’immagine per visualizzarla in formato più grande.

Questo video offre una panoramica dei servizi vocali di Azure e tratta la conversione da voce a testo e da testo a voce delle lezioni precedenti, oltre alla traduzione del parlato, argomento affrontato in questa lezione:

[![Riconoscere il parlato con poche righe di Python da Microsoft Build 2020](https://img.youtube.com/vi/h6xbpMPSGEA/0.jpg)](https://www.youtube.com/watch?v=h6xbpMPSGEA)

> 🎥 Fai clic sull’immagine qui sopra per guardare il video

## Quiz preliminare

[Quiz preliminare](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/47)

## Introduzione

Nelle ultime 3 lezioni hai imparato a convertire il parlato in testo, a comprendere il linguaggio e a convertire il testo in parlato, tutte operazioni basate sull’IA. Un altro ambito della comunicazione umana in cui l’IA può essere d’aiuto è la traduzione linguistica: convertire un testo da una lingua a un’altra, ad esempio dall’inglese al francese.

In questa lezione imparerai a usare l’IA per tradurre il testo, permettendo al tuo timer intelligente di interagire con gli utenti in più lingue.

In questa lezione tratteremo:

* [Tradurre il testo](#translate-text)
* [Servizi di traduzione](#translation-services)
* [Creare una risorsa Translator](#create-a-translator-resource)
* [Supportare più lingue nelle applicazioni con le traduzioni](#support-multiple-languages-in-applications-with-translations)
* [Tradurre il testo con un servizio di IA](#translate-text-using-an-ai-service)

> 🗑 Questa è l’ultima lezione del progetto: dopo averla completata e aver svolto l’attività, non dimenticare di eliminare i servizi cloud. Ti serviranno per completare l’attività, quindi assicurati di farlo prima.
>
> Consulta [la guida per ripulire il progetto](../../../clean-up.md) se hai bisogno di istruzioni su come procedere.

## Tradurre il testo

La traduzione testuale è un problema informatico oggetto di ricerca da oltre 70 anni e, solo ora, grazie ai progressi dell’IA e della potenza di calcolo, è vicina a una soluzione quasi all’altezza dei traduttori umani.

> 💁 Le origini risalgono persino più indietro, fino ad [Al-Kindi](https://wikipedia.org/wiki/Al-Kindi), crittografo arabo del IX secolo che sviluppò tecniche di traduzione linguistica

### Traduzione automatica

La traduzione testuale nacque come tecnologia nota come traduzione automatica ((MT)), in grado di tradurre tra diverse coppie di lingue. La MT funziona sostituendo le parole di una lingua con quelle di un’altra e aggiungendo tecniche per scegliere il modo corretto di tradurre frasi o parti di frasi quando una traduzione letterale non ha senso.

> 🎓 Quando i traduttori consentono di tradurre da una lingua a un’altra, si parla di *coppie linguistiche*. Strumenti diversi supportano coppie linguistiche diverse, e il supporto potrebbe non essere completo. Per esempio, un traduttore potrebbe supportare la coppia inglese-spagnolo e quella spagnolo-italiano, ma non la coppia inglese-italiano.

Per esempio, la traduzione di “Hello world” dall’inglese al francese può essere ottenuta con una sostituzione: “Bonjour” per “Hello” e “le monde” per “world”, ottenendo così la traduzione corretta “Bonjour le monde”.

Le sostituzioni non funzionano quando lingue diverse esprimono lo stesso concetto in modi diversi. Per esempio, la frase inglese “My name is Jim” si traduce in francese con “Je m'appelle Jim”, che letteralmente significa “Io mi chiamo Jim”. “Je” significa “io” in francese, “moi” significa “me”, ma si contrae con il verbo che inizia per vocale, diventando “m'”; “appelle” significa “chiamare” e “Jim” non viene tradotto perché è un nome, non una parola traducibile. Anche l’ordine delle parole diventa un problema: una semplice sostituzione di “Je m'appelle Jim” diventa “Io me chiamo Jim”, con un ordine delle parole diverso dall’inglese.

> 💁 Alcune parole non vengono mai tradotte: il mio nome è Jim, indipendentemente dalla lingua usata per presentarmi. Quando si traduce in lingue che utilizzano alfabeti diversi o lettere diverse per rappresentare gli stessi suoni, le parole possono essere *traslitterate*, ossia si scelgono lettere o caratteri che producono un suono simile a quello della parola originale.

Anche i modi di dire sono un problema per la traduzione. Si tratta di espressioni dal significato noto che differisce dall’interpretazione letterale delle parole. Per esempio, in inglese il modo di dire “I've got ants in my pants” non significa letteralmente avere formiche nei pantaloni, ma essere irrequieti. Se lo traducessi in tedesco, confonderesti chi ascolta, perché la versione tedesca significa “Ho dei bombi nel sedere”.

> 💁 Le diverse varianti regionali aggiungono ulteriori complessità. Nel modo di dire “ants in your pants”, nell’inglese americano “pants” indica i pantaloni, mentre nell’inglese britannico significa biancheria intima.

✅ Se parli più lingue, pensa a qualche espressione che non si traduce direttamente

I sistemi di traduzione automatica si basano su grandi database di regole che descrivono come tradurre determinate frasi e modi di dire, insieme a metodi statistici per scegliere le traduzioni più appropriate tra quelle possibili. Questi metodi statistici utilizzano enormi database di opere tradotte da esseri umani in più lingue per individuare la traduzione più probabile: una tecnica chiamata *traduzione automatica statistica*. Alcuni di questi sistemi usano rappresentazioni intermedie del linguaggio, che consentono di tradurre da una lingua a quella intermedia e poi da quest’ultima a un’altra lingua. In questo modo, per aggiungere altre lingue basta tradurre verso e dall’intermedio, invece che verso e da tutte le altre lingue.

### Traduzione neurale

La traduzione neurale sfrutta la potenza dell’IA per tradurre, in genere intere frasi con un unico modello. Questi modelli vengono addestrati su enormi insiemi di dati tradotti da esseri umani, come pagine web, libri e documenti delle Nazioni Unite.

I modelli di traduzione neurale sono generalmente più piccoli di quelli di traduzione automatica, perché non richiedono enormi database di frasi e modi di dire. I moderni servizi di IA che offrono traduzioni spesso combinano più tecniche, integrando la traduzione automatica statistica e quella neurale

Non esiste una traduzione perfetta tra nessuna coppia di lingue. Modelli di traduzione diversi producono risultati leggermente differenti a seconda dei dati usati per addestrarli. Le traduzioni non sono sempre simmetriche: se traduci una frase da una lingua a un’altra e poi di nuovo nella lingua di partenza, potresti ottenere una frase leggermente diversa.

✅ Prova diversi traduttori online, come [Bing Translate](https://www.bing.com/translator), [Google Translate](https://translate.google.com), oppure l’app Traduci di Apple. Confronta le versioni tradotte di alcune frasi. Prova anche a tradurre una frase in una lingua e poi a ritradurla in un’altra.

## Servizi di traduzione

Esistono diversi servizi di IA che le tue applicazioni possono usare per tradurre il parlato e il testo.

### Servizio Speech di Cognitive Services

![Il logo del servizio Speech](../../../../../translated_images/it/azure-speech-logo.a1f08c4befb0159f.webp)

Il servizio Speech che hai usato nelle ultime lezioni offre funzionalità di traduzione per il riconoscimento vocale. Quando riconosci il parlato, puoi richiedere non solo il testo pronunciato nella stessa lingua, ma anche in altre lingue.

> 💁 Questa funzionalità è disponibile solo tramite Speech SDK; l’API REST non include traduzioni.

### Servizio Translator di Cognitive Services

![Il logo del servizio Translator](../../../../../translated_images/it/azure-translator-logo.c6ed3a4a433edfd2.webp)

Il servizio Translator è un servizio di traduzione dedicato, in grado di tradurre testi da una lingua a una o più lingue di destinazione. Oltre alla traduzione, supporta numerose funzionalità aggiuntive, tra cui l’oscuramento delle espressioni volgari. Consente anche di specificare una traduzione per una determinata parola o frase, per gestire termini che non vuoi tradurre o per usare una traduzione specifica e ben nota.

Per esempio, traducendo in un’altra lingua, come il francese, la frase “I have a Raspberry Pi” riferita al computer a scheda singola, vorresti lasciare invariato il nome “Raspberry Pi”, senza tradurlo: “J’ai un Raspberry Pi” invece di “J’ai une pi aux framboises”.

## Creare una risorsa Translator

Per questa lezione ti servirà una risorsa Translator. Userai l’API REST per tradurre il testo.

### Attività: creare una risorsa Translator

1. Dal terminale o dal prompt dei comandi, esegui il comando seguente per creare una risorsa Translator nel tuo `smart-timer` gruppo di risorse.

    ```sh
    az cognitiveservices account create --name smart-timer-translator \
                                        --resource-group smart-timer \
                                        --kind TextTranslation \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    Sostituisci `<location>` con l’area geografica scelta quando hai creato il gruppo di risorse.

1. Recupera la chiave del servizio Translator:

    ```sh
    az cognitiveservices account keys list --name smart-timer-translator \
                                           --resource-group smart-timer \
                                           --output table
    ```

    Fai una copia di una delle chiavi.

## Supportare più lingue nelle applicazioni con le traduzioni

In un mondo ideale, l’intera applicazione dovrebbe comprendere il maggior numero possibile di lingue: dal riconoscimento del parlato alla comprensione del linguaggio, fino alle risposte vocali. Richiede molto lavoro, perciò i servizi di traduzione possono accelerare lo sviluppo della tua applicazione.

![Architettura di un timer intelligente che traduce dal giapponese all’inglese, elabora in inglese e poi traduce di nuovo in giapponese](../../../../../translated_images/it/translated-smart-timer.08ac20057fdc5c37.webp)

Immagina di creare un timer intelligente che usa l’inglese dall’inizio alla fine: comprende l’inglese parlato e lo converte in testo, esegue la comprensione del linguaggio in inglese, prepara risposte in inglese e risponde con parlato inglese. Per aggiungere il supporto al giapponese, potresti iniziare traducendo il parlato giapponese in testo inglese, mantenere invariato il nucleo dell’applicazione e tradurre il testo della risposta in giapponese prima di pronunciarla. Potresti così aggiungere rapidamente il supporto al giapponese e, in seguito, estenderlo a un’esperienza interamente in giapponese.

> 💁 Lo svantaggio di affidarsi alla traduzione automatica è che lingue e culture diverse esprimono le stesse cose in modi diversi, quindi la traduzione potrebbe non corrispondere all’espressione che ti aspetti.

La traduzione automatica apre anche nuove possibilità per app e dispositivi in grado di tradurre i contenuti creati dagli utenti man mano che vengono prodotti. Nella fantascienza compaiono spesso i “traduttori universali”, dispositivi capaci di tradurre le lingue aliene in quella che è (generalmente) l’inglese americano. Se si esclude la parte sugli alieni, questi dispositivi sono meno fantascientifici e più una realtà scientifica. Esistono già app e dispositivi che traducono in tempo reale il parlato e il testo scritto, combinando servizi vocali e di traduzione.

Un esempio è l’app per telefoni cellulari [Microsoft Translator](https://www.microsoft.com/translator/apps/?WT.mc_id=academic-17441-jabenn) , mostrata in questo video:

[![La funzione live di Microsoft Translator in azione](https://img.youtube.com/vi/16yAGeP2FuM/0.jpg)](https://www.youtube.com/watch?v=16yAGeP2FuM)

> 🎥 Fai clic sull’immagine qui sopra per guardare il video

Immagina di avere a disposizione un dispositivo del genere, soprattutto quando viaggi o interagisci con persone di cui non conosci la lingua. La presenza di dispositivi di traduzione automatica negli aeroporti o negli ospedali migliorerebbe notevolmente l’accessibilità.

✅ Fai qualche ricerca: esistono dispositivi IoT di traduzione disponibili in commercio? E funzionalità di traduzione integrate nei dispositivi intelligenti?

> 👽 Anche se non esistono veri traduttori universali che ci permettano di parlare con gli alieni, [Microsoft Translator supporta il klingon](https://www.microsoft.com/translator/blog/2013/05/14/announcing-klingon-for-bing-translator/?WT.mc_id=academic-17441-jabenn). Qapla’!

## Tradurre il testo con un servizio di IA

Puoi usare un servizio di IA per aggiungere questa funzionalità di traduzione al tuo timer intelligente.

### Attività: tradurre il testo con un servizio di IA

Segui la guida pertinente per tradurre il testo sul tuo dispositivo IoT:

* [Arduino - Wio Terminal](wio-terminal-translate-speech.md)
* [Computer a scheda singola - Raspberry Pi](pi-translate-speech.md)
* [Computer a scheda singola - dispositivo virtuale](virtual-device-translate-speech.md)

---

## 🚀 Sfida

In che modo la traduzione automatica può essere utile alle applicazioni IoT, oltre che ai dispositivi intelligenti? Pensa a diversi modi in cui le traduzioni possono essere d’aiuto, non solo per il parlato ma anche per il testo.

## Quiz finale

[Quiz finale](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/48)

## Ripasso e studio autonomo

* Approfondisci la traduzione automatica nella [pagina di Wikipedia sulla traduzione automatica](https://wikipedia.org/wiki/Machine_translation)
* Approfondisci la traduzione automatica neurale nella [pagina di Wikipedia sulla traduzione automatica neurale](https://wikipedia.org/wiki/Neural_machine_translation)
* Consulta l’elenco delle lingue supportate dai servizi vocali Microsoft nella [documentazione sul supporto di lingue e voci per il servizio Speech su Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn)

## Compito

[Creare un traduttore universale](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Questo documento è stato tradotto utilizzando il servizio di traduzione AI [Co-op Translator](https://github.com/Azure/co-op-translator). Sebbene ci impegniamo per garantire la precisione, si prega di notare che le traduzioni automatizzate possono contenere errori o imprecisioni. Il documento originale nella sua lingua nativa deve essere considerato la fonte autorevole. Per informazioni critiche, si raccomanda una traduzione professionale effettuata da un essere umano. Non siamo responsabili per eventuali malintesi o interpretazioni errate derivanti dall’uso di questa traduzione.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->