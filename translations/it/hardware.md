# Hardware

La **T** dell'IoT sta per **Things** e si riferisce ai dispositivi che interagiscono con il mondo che ci circonda. Ogni progetto si basa su hardware del mondo reale disponibile per studenti e appassionati. A seconda delle preferenze personali, delle conoscenze o preferenze in materia di linguaggi di programmazione, degli obiettivi di apprendimento e della disponibilità, è possibile scegliere tra due opzioni di hardware IoT. Abbiamo anche fornito una versione di «hardware virtuale» per chi non ha accesso all'hardware o vuole saperne di più prima di decidere se acquistarlo.

> 💁 Non è necessario acquistare hardware IoT per completare gli esercizi. Puoi fare tutto usando hardware IoT virtuale.

Le opzioni di hardware fisico sono Arduino e Raspberry Pi. Ogni piattaforma presenta vantaggi e svantaggi, tutti trattati in una delle lezioni introduttive. Se non hai ancora deciso quale piattaforma hardware usare, puoi consultare [la seconda lezione del primo progetto](./1-getting-started/lessons/2-deeper-dive/README.md) per decidere quale piattaforma hardware ti interessa di più imparare a usare.

L'hardware specifico è stato scelto per ridurre la complessità delle lezioni e degli esercizi. Anche se potrebbero funzionare altri componenti hardware, non possiamo garantire che tutti gli esercizi siano compatibili con il tuo dispositivo senza hardware aggiuntivo. Per esempio, molti dispositivi Arduino non hanno il Wi-Fi, necessario per connettersi al cloud: è stato scelto il Wio Terminal perché ha il Wi-Fi integrato.

Ti serviranno anche alcuni oggetti non tecnici, come del terriccio o una pianta in vaso, e della frutta o della verdura.

## Acquista i kit

![Il logo di Seeed Studios](../../translated_images/it/seeed-logo.74732b6b482b6e8e.webp)

Seeed Studios ha gentilmente reso disponibile tutto l'hardware in comodi kit da acquistare:

### Arduino - Wio Terminal

**[IoT per principianti con Seeed e Microsoft - Wio Terminal Starter Kit](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Wio-Terminal-Starter-Kit-p-5006.html)**

[![Il kit hardware Wio Terminal](../../translated_images/it/wio-hardware-kit.4c70c48b85e4283a.webp)](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Wio-Terminal-Starter-Kit-p-5006.html)

### Raspberry Pi

**[IoT per principianti con Seeed e Microsoft - Raspberry Pi 4 Starter Kit](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Raspberry-Pi-Starter-Kit-p-5004.html)**

[![Il kit hardware Raspberry Pi Terminal](../../translated_images/it/pi-hardware-kit.26dbadaedb7dd44c.webp)](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Raspberry-Pi-Starter-Kit-p-5004.html)

## Arduino

Tutto il codice per i dispositivi Arduino è in C++. Per completare tutti gli esercizi ti servirà quanto segue:

### Hardware Arduino

* [Wio Terminal](https://www.seeedstudio.com/Wio-Terminal-p-4509.html)
* *Opzionale* - cavo USB-C o adattatore da USB-A a USB-C. Wio Terminal ha una porta USB-C e viene fornito con un cavo da USB-C a USB-A. Se il tuo PC o Mac ha solo porte USB-C, ti servirà un cavo USB-C o un adattatore da USB-A a USB-C.

### Sensori e attuatori specifici per Arduino

Sono specifici per l'uso del dispositivo Arduino Wio Terminal e non sono pertinenti all'uso di Raspberry Pi.

* [ArduCam Mini 2MP Plus - OV2640](https://www.arducam.com/product/arducam-2mp-spi-camera-b0067-arduino/)
* [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html)
* [Fili jumper per breadboard](https://www.seeedstudio.com/Breadboard-Jumper-Wire-Pack-241mm-200mm-160mm-117m-p-234.html)
* Cuffie o un altro altoparlante con jack da 3,5 mm, oppure un altoparlante JST, ad esempio:
  * [Altoparlante mono chiuso - 2 W, 6 Ohm](https://www.seeedstudio.com/Mono-Enclosed-Speaker-2W-6-Ohm-p-2832.html)
* Scheda microSD da 16 GB o meno, insieme a un lettore per collegarla al computer se non ne hai uno integrato. **NOTA** - Wio Terminal supporta solo schede SD fino a 16 GB; non supporta capacità superiori.

## Raspberry Pi

Tutto il codice per i dispositivi Raspberry Pi è in Python. Per completare tutti gli esercizi ti servirà quanto segue:

### Hardware Raspberry Pi

* [Raspberry Pi](https://www.raspberrypi.org/products/raspberry-pi-4-model-b/)
  > 💁 Le versioni dalla Pi 2B in poi dovrebbero funzionare con gli esercizi di queste lezioni. Se prevedi di eseguire VS Code direttamente sulla Pi, ti serve una Pi 4 con almeno 2 GB di RAM. Se accedi alla Pi da remoto, funzionerà qualsiasi modello dalla Pi 2B in poi.
* Scheda microSD (Puoi acquistare kit Raspberry Pi che includono una scheda microSD), insieme a un lettore per collegarla al computer se non ne hai uno integrato.
* Alimentatore USB (Puoi acquistare kit Raspberry Pi 4 che includono un alimentatore). Se usi una Raspberry Pi 4, ti serve un alimentatore USB-C; i dispositivi precedenti richiedono un alimentatore micro-USB.

### Sensori e attuatori specifici per Raspberry Pi

Sono specifici per l'uso di Raspberry Pi e non sono pertinenti all'uso del dispositivo Arduino.

* [Grove Pi base hat](https://www.seeedstudio.com/Grove-Base-Hat-for-Raspberry-Pi.html)
* [Modulo fotocamera Raspberry Pi](https://www.raspberrypi.org/products/camera-module-v2/)
* Microfono e altoparlante:

  Usa uno dei seguenti (o equivalente):
  * Un qualsiasi microfono USB con un altoparlante USB, oppure un altoparlante con cavo jack da 3,5 mm, oppure l'uscita audio HDMI se la Raspberry Pi è collegata a un monitor o a un televisore con altoparlanti
  * Una qualsiasi cuffia USB con microfono integrato
  * [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html) con
    * Cuffie o un altro altoparlante con jack da 3,5 mm, oppure un altoparlante JST, ad esempio:
    * [Altoparlante mono chiuso - 2 W, 6 Ohm](https://www.seeedstudio.com/Mono-Enclosed-Speaker-2W-6-Ohm-p-2832.html)
  * [Vivavoce USB](https://www.amazon.com/USB-Speakerphone-Conference-Business-Microphones/dp/B07Q3D7F8S/ref=sr_1_1?dchild=1&keywords=m0&qid=1614647389&sr=8-1)
* [Sensore di luce Grove](https://www.seeedstudio.com/Grove-Light-Sensor-v1-2-LS06-S-phototransistor.html)
* [Pulsante Grove](https://www.seeedstudio.com/Grove-Button.html)

## Sensori e attuatori

La maggior parte dei sensori e degli attuatori necessari viene usata sia nei percorsi di apprendimento Arduino sia in quelli Raspberry Pi:

* [LED Grove](https://www.seeedstudio.com/Grove-LED-Pack-p-4364.html) x 2
* [Sensore Grove di umidità e temperatura](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-DHT11.html)
* [Sensore Grove capacitivo di umidità del terreno](https://www.seeedstudio.com/Grove-Capacitive-Moisture-Sensor-Corrosion-Resistant.html)
* [Relè Grove](https://www.seeedstudio.com/Grove-Relay.html)
* [GPS Grove (Air530)](https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html)
* [Sensore Grove di distanza Time of Flight](https://www.seeedstudio.com/Grove-Time-of-Flight-Distance-Sensor-VL53L0X.html)

## Hardware opzionale

Le lezioni sull'irrigazione automatizzata utilizzano un relè. Facoltativamente, puoi collegare questo relè a una pompa dell'acqua alimentata via USB usando l'hardware elencato qui sotto.

* [Pompa dell'acqua da 6 V](https://www.seeedstudio.com/6V-Mini-Water-Pump-p-1945.html)
* [Terminale USB](https://www.adafruit.com/product/3628)
* Tubi in silicone
* Fili rosso e nero
* Piccolo cacciavite a testa piatta

## Hardware virtuale

Il percorso con hardware virtuale fornisce simulatori per i sensori e gli attuatori, implementati in Python. A seconda dell'hardware di cui disponi, puoi eseguirlo sul tuo normale dispositivo di sviluppo, come un Mac o un PC, oppure su una Raspberry Pi, simulando solo l'hardware che non possiedi. Per esempio, se hai la fotocamera Raspberry Pi ma non i sensori Grove, potrai eseguire il codice del dispositivo virtuale sulla Pi e simulare i sensori Grove, usando però una fotocamera fisica.

L'hardware virtuale utilizzerà il [progetto CounterFit](https://github.com/CounterFit-IoT/CounterFit).

Per completare queste lezioni ti serviranno una webcam, un microfono e un'uscita audio, ad esempio altoparlanti o cuffie. Possono essere integrati o esterni e devono essere configurati per funzionare con il tuo sistema operativo e risultare disponibili per tutte le applicazioni.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Questo documento è stato tradotto utilizzando il servizio di traduzione AI [Co-op Translator](https://github.com/Azure/co-op-translator). Sebbene ci impegniamo per garantire la precisione, si prega di notare che le traduzioni automatizzate possono contenere errori o imprecisioni. Il documento originale nella sua lingua nativa deve essere considerato la fonte autorevole. Per informazioni critiche, si raccomanda una traduzione professionale effettuata da un essere umano. Non siamo responsabili per eventuali malintesi o interpretazioni errate derivanti dall’uso di questa traduzione.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->