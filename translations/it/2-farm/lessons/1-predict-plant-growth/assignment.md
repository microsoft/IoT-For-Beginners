# Visualizzare i dati GDD usando un Jupyter Notebook

## Istruzioni

In questa lezione hai raccolto dati GDD usando un sensore IoT. Per ottenere dati GDD affidabili, devi raccogliere dati per più giorni. Per visualizzare i dati della temperatura e calcolare i GDD, puoi usare strumenti come [Jupyter Notebooks](https://jupyter.org) per analizzare i dati.

Inizia raccogliendo dati per alcuni giorni. Dovrai assicurarti che il codice del server sia sempre in esecuzione mentre il dispositivo IoT è attivo, modificando le impostazioni di gestione dell'alimentazione oppure eseguendo qualcosa come [questo script Python per mantenere attivo il sistema](https://github.com/jaqsparow/keep-system-active).

Una volta raccolti i dati sulla temperatura, puoi usare il Jupyter Notebook in questo repository per visualizzarli e calcolare i GDD. I notebook Jupyter combinano codice e istruzioni in blocchi chiamati *celle*, spesso contenenti codice Python. Puoi leggere le istruzioni e poi eseguire ogni blocco di codice, uno alla volta. Puoi anche modificare il codice. Per esempio, in questo notebook puoi modificare la temperatura di base usata per calcolare i GDD della tua pianta.

1. Crea una cartella chiamata `gdd-calculation`

1. Scarica il [gdd.ipynb](./code-notebook/gdd.ipynb) file e copialo nella `gdd-calculation` cartella.

1. Copia il `temperature.csv` file creato dal server MQTT

1. Crea un nuovo ambiente virtuale Python nella `gdd-calculation` cartella.

1. Installa alcuni pacchetti pip per i notebook Jupyter, insieme alle librerie necessarie per gestire e tracciare i dati:

    ```sh
    pip install --upgrade pip
    pip install pandas
    pip install matplotlib
    pip install jupyter
    ```

1. Avvia il notebook in Jupyter:

    ```sh
    jupyter notebook gdd.ipynb
    ```

    Jupyter si avvierà e aprirà il notebook nel browser. Segui le istruzioni nel notebook per visualizzare le temperature misurate e calcolare i gradi giorno di crescita.

    ![The jupyter notebook](../../../../../translated_images/it/gdd-jupyter-notebook.c5b52cf21094f158.webp)

## Criteri di valutazione

| Criteri | Eccellente | Adeguato | Da migliorare |
| -------- | --------- | -------- | ----------------- |
| Acquisizione dei dati | Acquisire almeno 2 giorni completi di dati | Acquisire almeno 1 giorno completo di dati | Acquisire alcuni dati |
| Calcolo dei GDD | Eseguire correttamente il notebook e calcolare i GDD | Eseguire correttamente il notebook | Impossibile eseguire il notebook |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Questo documento è stato tradotto utilizzando il servizio di traduzione AI [Co-op Translator](https://github.com/Azure/co-op-translator). Sebbene ci impegniamo per garantire la precisione, si prega di notare che le traduzioni automatizzate possono contenere errori o imprecisioni. Il documento originale nella sua lingua nativa deve essere considerato la fonte autorevole. Per informazioni critiche, si raccomanda una traduzione professionale effettuata da un essere umano. Non siamo responsabili per eventuali malintesi o interpretazioni errate derivanti dall’uso di questa traduzione.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->