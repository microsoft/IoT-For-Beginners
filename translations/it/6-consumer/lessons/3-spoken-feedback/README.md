# Imposta un timer e fornisci un feedback vocale

![Una panoramica di questa lezione sotto forma di sketchnote](../../../../../translated_images/it/lesson-23.f38483e1d4df4828.webp)

> Sketchnote di [Nitya Narasimhan](https://github.com/nitya). Fai clic sull’immagine per visualizzarne una versione più grande.

## Quiz pre-lezione

[Quiz pre-lezione](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/45)

## Introduzione

Gli assistenti smart non sono dispositivi di comunicazione unidirezionale. Tu parli con loro e loro rispondono:

«Alexa, imposta un timer di 3 minuti»

«Ok, il timer è impostato su 3 minuti»

Nelle ultime 2 lezioni hai imparato a convertire il parlato in testo e poi a estrarre da quel testo una richiesta per impostare un timer. In questa lezione imparerai a impostare il timer sul dispositivo IoT, a rispondere all’utente con una conferma vocale e ad avvisarlo quando il timer è scaduto.

In questa lezione tratteremo:

* [Sintesi vocale](#text-to-speech)
* [Impostare il timer](#set-the-timer)
* [Convertire il testo in parlato](#convert-text-to-speech)

## Sintesi vocale

La sintesi vocale, come suggerisce il nome, è il processo di conversione del testo in audio che contiene le parole pronunciate. Il principio di base consiste nel scomporre le parole del testo nei suoni che le compongono (noti come fonemi), e nell’assemblare l’audio corrispondente a quei suoni, utilizzando registrazioni audio preregistrate oppure audio generato da modelli di IA.

![Le tre fasi tipiche dei sistemi di sintesi vocale](../../../../../translated_images/it/tts-overview.193843cf3f5ee09f.webp)

I sistemi di sintesi vocale prevedono in genere 3 fasi:

* Analisi del testo
* Analisi linguistica
* Generazione della forma d’onda

### Analisi del testo

L’analisi del testo consiste nel prendere il testo fornito e convertirlo in parole che possano essere utilizzate per generare il parlato. Per esempio, se converti «Hello world», non è necessaria alcuna analisi del testo: le due parole possono essere convertite in parlato. Se invece hai «1234», potrebbe essere necessario convertirlo nelle parole «One thousand, two hundred thirty four» oppure «One, two, three, four», a seconda del contesto. In «I have 1234 apples» diventerebbe «One thousand, two hundred thirty four», mentre in «The child counted 1234» diventerebbe «One, two, three, four».

Le parole generate variano non solo in base alla lingua, ma anche alla variante regionale di quella lingua. Per esempio, nell’inglese americano 120 si dice «One hundred twenty», mentre nell’inglese britannico si dice «One hundred and twenty», con l’aggiunta di «and» dopo le centinaia.

✅ Altri esempi che richiedono l’analisi del testo sono «in» come abbreviazione di inch e «st» come abbreviazione di saint e street. Ti vengono in mente altri esempi nella tua lingua di parole ambigue senza contesto?

Una volta definite, le parole vengono inviate all’analisi linguistica.

### Analisi linguistica

L’analisi linguistica scompone le parole in fonemi. I fonemi dipendono non solo dalle lettere utilizzate, ma anche dalle altre lettere presenti nella parola. Per esempio, in inglese il suono della «a» in «car» è diverso da quello in «care». L’inglese ha 44 fonemi diversi per le 26 lettere dell’alfabeto; alcuni sono condivisi da lettere diverse, come il fonema iniziale di «circle» e «serpent».

✅ Fai una ricerca: quali sono i fonemi della tua lingua?

Una volta convertite le parole in fonemi, è necessario aggiungere dati per gestire l’intonazione, modificando il tono o la durata in base al contesto. Per esempio, in inglese un aumento dell’intonazione può trasformare una frase in una domanda: un tono più alto sull’ultima parola indica una domanda.

Per esempio, la frase «You have an apple» è un’affermazione che dice che hai una mela. Se il tono sale alla fine, aumentando sulla parola «apple», la frase diventa la domanda «You have an apple?», che chiede se hai una mela. L’analisi linguistica deve utilizzare il punto interrogativo finale per decidere di aumentare il tono.

Una volta generati, i fonemi possono essere inviati alla generazione della forma d’onda per produrre l’output audio.

### Generazione della forma d’onda

I primi sistemi elettronici di sintesi vocale utilizzavano singole registrazioni audio per ogni fonema, producendo voci molto monotone e robotiche. L’analisi linguistica generava i fonemi, che venivano caricati da un database di suoni e assemblati per creare l’audio.

✅ Fai una ricerca: trova alcune registrazioni audio dei primi sistemi di sintesi vocale. Confrontale con la sintesi vocale moderna, come quella utilizzata negli assistenti smart.

I sistemi più moderni di generazione della forma d’onda utilizzano modelli di ML basati sul deep learning (reti neurali molto grandi che funzionano in modo simile ai neuroni del cervello) per produrre voci più naturali, indistinguibili da quelle umane.

> 💁 Alcuni di questi modelli di ML possono essere riaddestrati tramite transfer learning per imitare la voce di persone reali. Ciò significa che usare la voce come sistema di sicurezza, pratica sempre più diffusa tra le banche, non è più una buona idea: chiunque disponga di una registrazione di pochi minuti della tua voce può impersonarti.

Questi grandi modelli di ML vengono addestrati per combinare tutte e tre le fasi in sistemi di sintesi vocale end-to-end.

## Impostare il timer

Per impostare il timer, il dispositivo IoT deve chiamare l’endpoint REST che hai creato utilizzando codice serverless, quindi usare il numero di secondi restituito per impostare un timer.

### Attività: chiamare la funzione serverless per ottenere la durata del timer

Segui la guida pertinente per chiamare l’endpoint REST dal tuo dispositivo IoT e impostare un timer per la durata richiesta:

* [Arduino - Wio Terminal](wio-terminal-set-timer.md)
* [Computer a scheda singola - Raspberry Pi/dispositivo IoT virtuale](single-board-computer-set-timer.md)

## Convertire il testo in parlato

Lo stesso servizio vocale utilizzato per convertire il parlato in testo può essere usato per convertire il testo in parlato, che può poi essere riprodotto da un altoparlante del dispositivo IoT. Il testo da convertire viene inviato al servizio vocale insieme al tipo di audio richiesto (ad esempio, la frequenza di campionamento), e viene restituito un flusso di dati binari contenente l’audio.

Quando invii questa richiesta, la invii utilizzando *Speech Synthesis Markup Language* (SSML), un linguaggio di markup basato su XML per le applicazioni di sintesi vocale. Questo specifica non solo il testo da convertire, ma anche la lingua del testo e la voce da utilizzare; per alcune o tutte le parole del testo può persino specificare la velocità, il volume e il tono.

Per esempio, questo SSML definisce una richiesta per convertire in parlato il testo «Your 3 minute 5 second time has been set» utilizzando una voce in inglese britannico chiamata `en-GB-MiaNeural`

```xml
<speak version='1.0' xml:lang='en-GB'>
    <voice xml:lang='en-GB' name='en-GB-MiaNeural'>
        Your 3 minute 5 second time has been set
    </voice>
</speak>
```

> 💁 La maggior parte dei sistemi di sintesi vocale dispone di più voci per lingue diverse, con accenti pertinenti, per esempio una voce in inglese britannico con accento inglese e una voce in inglese neozelandese con accento neozelandese.

### Attività: convertire il testo in parlato

Segui la guida pertinente per convertire il testo in parlato utilizzando il tuo dispositivo IoT:

* [Arduino - Wio Terminal](wio-terminal-text-to-speech.md)
* [Computer a scheda singola - Raspberry Pi](pi-text-to-speech.md)
* [Computer a scheda singola - dispositivo virtuale](virtual-device-text-to-speech.md)

---

## 🚀 Sfida

SSML offre diversi modi per modificare la pronuncia delle parole, ad esempio aggiungendo enfasi a determinate parole, inserendo pause o cambiando il tono. Prova alcune di queste opzioni: invia dal tuo dispositivo IoT diversi testi SSML e confronta i risultati. Puoi leggere altre informazioni su SSML, compreso come modificare la pronuncia delle parole, nella [Speech Synthesis Markup Language (SSML) Versione 1.1 della specifica del World Wide Web Consortium](https://www.w3.org/TR/speech-synthesis11/).

## Quiz post-lezione

[Quiz post-lezione](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/46)

## Ripasso e studio autonomo

* Leggi altre informazioni sulla sintesi vocale nella [pagina sulla sintesi vocale di Wikipedia](https://wikipedia.org/wiki/Speech_synthesis)
* Leggi altre informazioni su come i criminali usano la sintesi vocale per rubare nella [notizia della BBC sulle «voci false che aiutano i criminali informatici a rubare denaro»](https://www.bbc.com/news/technology-48908736)
* Scopri di più sui rischi che le versioni sintetizzate delle loro voci comportano per i doppiatori nell’articolo [questo articolo di Vice spiega come una causa su TikTok evidenzi i danni dell’IA ai doppiatori](https://www.vice.com/en/article/z3xqwj/this-tiktok-lawsuit-is-highlighting-how-ai-is-screwing-over-voice-actors)

## Compito

[Annullare il timer](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Questo documento è stato tradotto utilizzando il servizio di traduzione AI [Co-op Translator](https://github.com/Azure/co-op-translator). Sebbene ci impegniamo per garantire la precisione, si prega di notare che le traduzioni automatizzate possono contenere errori o imprecisioni. Il documento originale nella sua lingua nativa deve essere considerato la fonte autorevole. Per informazioni critiche, si raccomanda una traduzione professionale effettuata da un essere umano. Non siamo responsabili per eventuali malintesi o interpretazioni errate derivanti dall’uso di questa traduzione.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->