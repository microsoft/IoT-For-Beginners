# Crea un ciclo di irrigazione più efficiente

## Istruzioni

In questa lezione hai visto come controllare un relè tramite i dati di un sensore e come il relè possa a sua volta controllare una pompa per un sistema di irrigazione. Per una determinata quantità di terreno, azionare una pompa per un periodo di tempo fisso dovrebbe avere sempre lo stesso effetto sull'umidità del suolo. Ciò significa che puoi stimare a quanti secondi di irrigazione corrisponde una determinata diminuzione della lettura dell'umidità del suolo. Puoi usare questi dati per creare un sistema di irrigazione più controllato.

Per questo esercizio, calcolerai per quanto tempo deve funzionare la pompa in caso di un determinato aumento dell'umidità del suolo.

> ⚠️ Se utilizzi hardware IoT virtuale, puoi seguire questo procedimento, ma simula i risultati aumentando manualmente la lettura dell'umidità del suolo di una quantità fissa per ogni secondo in cui il relè è attivo.

1. Inizia con il terreno asciutto. Misura l'umidità del suolo.

1. Aggiungi una quantità fissa d'acqua, azionando la pompa per 1 secondo oppure versandone una quantità fissa.

    > La pompa dovrebbe funzionare sempre a una velocità costante, quindi dovrebbe erogare la stessa quantità d'acqua per ogni secondo di funzionamento.

1. Attendi che il livello di umidità del suolo si stabilizzi, quindi rilevalo.

1. Ripeti questa procedura più volte e crea una tabella dei risultati. Di seguito è riportato un esempio di tabella.

    | Tempo totale di funzionamento della pompa | Umidità del suolo | Diminuzione |
    | --- | --: | -: |
    | Asciutto | 643 |  0 |
    | 1 s  | 621 | 22 |
    | 2 s  | 601 | 20 |
    | 3 s  | 579 | 22 |
    | 4 s  | 560 | 19 |
    | 5 s  | 539 | 21 |
    | 6 s  | 521 | 18 |

1. Calcola l'aumento medio dell'umidità del suolo per ogni secondo di irrigazione. Nell'esempio precedente, ogni secondo di irrigazione riduce la lettura in media di 20,3.

1. Usa questi dati per migliorare l'efficienza del codice lato server, azionando la pompa per il tempo necessario a portare l'umidità del suolo al livello richiesto.

## Rubrica di valutazione

| Criteri | Eccellente | Adeguato | Da migliorare |
| -------- | --------- | -------- | ----------------- |
| Rilevare i dati sull'umidità del suolo | È in grado di acquisire più letture dopo aver aggiunto quantità fisse d'acqua | È in grado di acquisire alcune letture dopo aver aggiunto quantità fisse d'acqua | Riesce ad acquisire solo una o due letture oppure non è in grado di usare quantità fisse d'acqua |
| Calibrare il codice lato server | È in grado di calcolare la diminuzione media della lettura dell'umidità del suolo e aggiornare il codice lato server di conseguenza | È in grado di calcolare una diminuzione media, ma non di aggiornare il codice lato server; oppure non è in grado di calcolare correttamente una media, ma usa questo valore per aggiornare correttamente il codice lato server | Non è in grado di calcolare una media né di aggiornare il codice lato server |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Questo documento è stato tradotto utilizzando il servizio di traduzione AI [Co-op Translator](https://github.com/Azure/co-op-translator). Sebbene ci impegniamo per garantire la precisione, si prega di notare che le traduzioni automatizzate possono contenere errori o imprecisioni. Il documento originale nella sua lingua nativa deve essere considerato la fonte autorevole. Per informazioni critiche, si raccomanda una traduzione professionale effettuata da un essere umano. Non siamo responsabili per eventuali malintesi o interpretazioni errate derivanti dall’uso di questa traduzione.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->