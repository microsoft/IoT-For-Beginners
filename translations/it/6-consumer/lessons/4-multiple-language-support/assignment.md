# Crea un traduttore universale

## Istruzioni

Un traduttore universale è un dispositivo in grado di tradurre tra più lingue, consentendo a persone che parlano lingue diverse di comunicare. Usa ciò che hai imparato nelle ultime lezioni per creare un traduttore universale usando 2 dispositivi IoT.

> Se non hai 2 dispositivi, segui i passaggi delle lezioni precedenti per configurare un dispositivo IoT virtuale da usare come uno dei dispositivi IoT.

Configura un dispositivo per una lingua e l'altro per una lingua diversa. Ogni dispositivo dovrebbe ricevere il parlato, convertirlo in testo, inviarlo all'altro dispositivo tramite IoT Hub e un'app Functions, quindi tradurlo e riprodurre il parlato tradotto.

> 💁 Suggerimento: quando invii il parlato da un dispositivo a un altro, invia anche la lingua in cui è espresso, così sarà più facile tradurlo. Potresti anche far registrare prima ogni dispositivo tramite IoT Hub e un'app Functions, trasmettendo la lingua supportata da memorizzare in Azure Storage. Potresti quindi usare un'app Functions per eseguire le traduzioni e inviare il testo tradotto al dispositivo IoT.

## Criteri di valutazione

| Criteri | Eccellente | Adeguato | Da migliorare |
| -------- | --------- | -------- | ----------------- |
| Crea un traduttore universale | È riuscito a creare un traduttore universale, convertendo il parlato rilevato da un dispositivo in parlato riprodotto da un altro dispositivo in una lingua diversa | È riuscito a far funzionare alcuni componenti, come l'acquisizione del parlato o la traduzione, ma non è riuscito a creare una soluzione completa dall'inizio alla fine | Non è riuscito a realizzare alcuna parte di un traduttore universale funzionante |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Questo documento è stato tradotto utilizzando il servizio di traduzione AI [Co-op Translator](https://github.com/Azure/co-op-translator). Sebbene ci impegniamo per garantire la precisione, si prega di notare che le traduzioni automatizzate possono contenere errori o imprecisioni. Il documento originale nella sua lingua nativa deve essere considerato la fonte autorevole. Per informazioni critiche, si raccomanda una traduzione professionale effettuata da un essere umano. Non siamo responsabili per eventuali malintesi o interpretazioni errate derivanti dall’uso di questa traduzione.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->