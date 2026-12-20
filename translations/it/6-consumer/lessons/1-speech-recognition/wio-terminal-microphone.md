# Configura il microfono e gli altoparlanti - Wio Terminal

In questa parte della lezione aggiungerai altoparlanti al tuo Wio Terminal. Wio Terminal ha già un microfono integrato, che può essere usato per acquisire il parlato.

## Hardware

Wio Terminal ha già un microfono integrato, che può essere usato per acquisire audio per il riconoscimento vocale.

![Il microfono di Wio Terminal](../../../../../translated_images/it/wio-mic.3f8c843dbe8ad917.webp)

Per aggiungere un altoparlante, puoi usare il [ReSpeaker 2-Mics Pi Hat](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html). Si tratta di una scheda esterna che contiene 2 microfoni MEMS, oltre a un connettore per altoparlante e a una presa per cuffie.

![Il ReSpeaker 2-Mics Pi Hat](../../../../../translated_images/it/respeaker.f5d19d1c6b14ab16.webp)

Dovrai aggiungere delle cuffie, un altoparlante con jack da 3,5 mm oppure un altoparlante con connessione JST, come il [Mono Enclosed Speaker - 2W 6 Ohm](https://www.seeedstudio.com/Mono-Enclosed-Speaker-2W-6-Ohm-p-2832.html).

Per collegare il ReSpeaker 2-Mics Pi Hat ti serviranno 40 cavetti jumper pin-to-pin (chiamati anche maschio-maschio) .

> 💁 Se sai saldare, puoi usare la [40 Pin Raspberry Pi Hat Adapter Board For Wio Terminal](https://www.seeedstudio.com/40-Pin-Raspberry-Pi-Hat-Adapter-Board-For-Wio-Terminal-p-4730.html) per collegare il ReSpeaker.

Ti servirà anche una scheda SD per scaricare e riprodurre l'audio. Wio Terminal supporta solo schede SD fino a 16 GB, che devono essere formattate come FAT32 o exFAT.

### Attività - collega il ReSpeaker Pi Hat

1. Con Wio Terminal spento, collega il ReSpeaker 2-Mics Pi Hat a Wio Terminal usando i cavetti jumper e le prese GPIO sul retro di Wio Terminal:

    I pin devono essere collegati in questo modo:

    ![Schema dei pin](../../../../../translated_images/it/wio-respeaker-wiring-0.767f80aa65081038.webp)

1. Posiziona ReSpeaker e Wio Terminal con le prese GPIO rivolte verso l'alto e sul lato sinistro.

1. Inizia dalla presa in alto a sinistra delle prese GPIO di ReSpeaker. Collega un cavetto jumper pin-to-pin dalla presa in alto a sinistra di ReSpeaker alla presa in alto a sinistra di Wio Terminal.

1. Ripeti l'operazione per tutte le prese GPIO sul lato sinistro. Assicurati che i pin siano inseriti saldamente.

    ![Un ReSpeaker con i pin sul lato sinistro collegati ai pin sul lato sinistro di Wio Terminal](../../../../../translated_images/it/wio-respeaker-wiring-1.8d894727f2ba2400.webp)

    ![Un ReSpeaker con i pin sul lato sinistro collegati ai pin sul lato sinistro di Wio Terminal](../../../../../translated_images/it/wio-respeaker-wiring-2.329e1cbd306e754f.webp)

    > 💁 Se i cavetti jumper sono collegati in nastri, tienili tutti insieme: sarà più facile verificare di aver collegato tutti i cavi nell'ordine corretto.

1. Ripeti la procedura usando le prese GPIO sul lato destro di ReSpeaker e Wio Terminal. Questi cavi devono passare intorno a quelli già collegati.

    ![Un ReSpeaker con i pin sul lato destro collegati ai pin sul lato destro di Wio Terminal](../../../../../translated_images/it/wio-respeaker-wiring-3.75b0be447e2fa930.webp)

    ![Un ReSpeaker con i pin sul lato destro collegati ai pin sul lato destro di Wio Terminal](../../../../../translated_images/it/wio-respeaker-wiring-4.aa9cd434d8779437.webp)

    > 💁 Se i cavetti jumper sono collegati in nastri, dividili in due nastri. Fanne passare uno per ciascun lato dei cavi già presenti.

    > 💁 Puoi usare del nastro adesivo per tenere insieme i pin e impedire che qualcuno si stacchi mentre li colleghi tutti.
    >
    > ![I pin fissati con il nastro adesivo](../../../../../translated_images/it/wio-respeaker-wiring-5.af117c20acf622f3.webp)

1. Dovrai aggiungere un altoparlante.

    * Se usi un altoparlante con un cavo JST, collegalo alla porta JST di ReSpeaker.

      ![Un altoparlante collegato a ReSpeaker con un cavo JST](../../../../../translated_images/it/respeaker-jst-speaker.a441d177809df945.webp)

    * Se usi un altoparlante con jack da 3,5 mm o delle cuffie, inseriscili nella presa jack da 3,5 mm.

      ![Un altoparlante collegato a ReSpeaker tramite la presa jack da 3,5 mm](../../../../../translated_images/it/respeaker-35mm-speaker.ad79ef4f128c7751.webp)

### Attività - configura la scheda SD

1. Collega la scheda SD al computer, usando un lettore esterno se non hai uno slot per schede SD.

1. Formatta la scheda SD usando lo strumento appropriato sul computer e assicurati di scegliere un file system FAT32 o exFAT.

1. Inserisci la scheda SD nello slot per schede SD sul lato sinistro di Wio Terminal, appena sotto il pulsante di accensione. Assicurati di inserirla completamente finché non scatta in posizione: potrebbe servirti uno strumento sottile o un'altra scheda SD per spingerla fino in fondo.

    ![Inserimento della scheda SD nello slot sotto l'interruttore di accensione](../../../../../translated_images/it/wio-sd-card.acdcbe322fa4ee7f.webp)

    > 💁 Per espellere la scheda SD, spingila leggermente verso l'interno: verrà espulsa. Ti servirà uno strumento sottile, come un cacciavite a testa piatta o un'altra scheda SD.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Questo documento è stato tradotto utilizzando il servizio di traduzione AI [Co-op Translator](https://github.com/Azure/co-op-translator). Sebbene ci impegniamo per garantire la precisione, si prega di notare che le traduzioni automatizzate possono contenere errori o imprecisioni. Il documento originale nella sua lingua nativa deve essere considerato la fonte autorevole. Per informazioni critiche, si raccomanda una traduzione professionale effettuata da un essere umano. Non siamo responsabili per eventuali malintesi o interpretazioni errate derivanti dall’uso di questa traduzione.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->