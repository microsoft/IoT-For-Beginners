# Configureer je microfoon en luidsprekers - Raspberry Pi

In dit deel van de les voeg je een microfoon en luidsprekers toe aan je Raspberry Pi.

## Hardware

De Raspberry Pi heeft een microfoon nodig.

De Pi heeft geen ingebouwde microfoon. Je moet een externe microfoon aansluiten. Dat kan op verschillende manieren:

* USB-microfoon
* USB-headset
* USB-speakerphone alles-in-één
* USB-audioadapter en microfoon met een 3,5mm-aansluiting
* [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html)

> 💁 Niet alle Bluetooth-microfoons worden ondersteund door de Raspberry Pi. Als je een Bluetooth-microfoon of -headset hebt, kun je problemen ondervinden met koppelen of audio opnemen.

Raspberry Pi's hebben een 3,5mm-koptelefoonaansluiting. Je kunt hierop een koptelefoon, headset of luidspreker aansluiten. Je kunt ook luidsprekers aansluiten via:

* HDMI-audio via een monitor of tv
* USB-luidsprekers
* USB-headset
* USB-speakerphone alles-in-één
* [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html) met een aangesloten luidspreker, via de 3,5mm-aansluiting of de JST-poort

## De microfoon en luidsprekers aansluiten en configureren

De microfoon en luidsprekers moeten worden aangesloten en geconfigureerd.

### Taak - de microfoon aansluiten en configureren

1. Sluit de microfoon op de juiste manier aan. Sluit hem bijvoorbeeld aan via een van de USB-poorten.

1. Als je de ReSpeaker 2-Mics Pi HAT gebruikt, kun je de Grove-basis-HAT verwijderen en de ReSpeaker-HAT ervoor in de plaats zetten.

    ![Een Raspberry Pi met een ReSpeaker-HAT](../../../../../translated_images/nl/pi-respeaker-hat.f00fabe7dd039a93.webp)

    Je hebt later in deze les een Grove-knop nodig, maar deze HAT heeft er al een ingebouwd. De Grove-basis-HAT is dus niet nodig.

    Zodra de HAT is geplaatst, moet je stuurprogramma's installeren. Raadpleeg de [aan de slag-instructies van Seeed](https://wiki.seeedstudio.com/ReSpeaker_2_Mics_Pi_HAT_Raspberry/#getting-started) voor instructies voor het installeren van stuurprogramma's.

    > ⚠️ In de instructies wordt `git` gebruikt om een repository te klonen. Als je `git` niet op je Pi hebt geïnstalleerd, kun je dit installeren door de volgende opdracht uit te voeren:
    >
    > ```sh
    > sudo apt install git --yes
    > ```

1. Voer de volgende opdracht uit in de terminal op de Pi, of maak verbinding via VS Code en een externe SSH-sessie, om informatie over de aangesloten microfoon te bekijken:

    ```sh
    arecord -l
    ```

    Je ziet een lijst met aangesloten microfoons. Die ziet er ongeveer zo uit:

    ```output
    pi@raspberrypi:~ $ arecord -l
    **** List of CAPTURE Hardware Devices ****
    card 1: M0 [eMeet M0], device 0: USB Audio [USB Audio]
      Subdevices: 1/1
      Subdevice #0: subdevice #0
    ```

    Als je ervan uitgaat dat je maar één microfoon hebt, zie je maar één item. Microfoons configureren kan lastig zijn in Linux. Daarom is het het eenvoudigst om maar één microfoon te gebruiken en alle andere los te koppelen.

    Note down the card number, as you will need this later. In the output above the card number is 1.

### Taak - de luidspreker aansluiten en configureren

1. Sluit de luidsprekers op de juiste manier aan.

1. Voer de volgende opdracht uit in de terminal op de Pi, of maak verbinding via VS Code en een externe SSH-sessie, om informatie over de aangesloten luidsprekers te bekijken:

    ```sh
    aplay -l
    ```

    Je ziet een lijst met aangesloten luidsprekers. Die ziet er ongeveer zo uit:

    ```output
    pi@raspberrypi:~ $ aplay -l
    **** List of PLAYBACK Hardware Devices ****
    card 0: Headphones [bcm2835 Headphones], device 0: bcm2835 Headphones [bcm2835 Headphones]
      Subdevices: 8/8
      Subdevice #0: subdevice #0
      Subdevice #1: subdevice #1
      Subdevice #2: subdevice #2
      Subdevice #3: subdevice #3
      Subdevice #4: subdevice #4
      Subdevice #5: subdevice #5
      Subdevice #6: subdevice #6
      Subdevice #7: subdevice #7
    card 1: M0 [eMeet M0], device 0: USB Audio [USB Audio]
      Subdevices: 1/1
      Subdevice #0: subdevice #0
    ```

    Je ziet altijd `card 0: Headphones` omdat dit de ingebouwde koptelefoonaansluiting is. Als je extra luidsprekers hebt aangesloten, zoals een USB-luidspreker, zie je die hier ook staan.

1. Als je een extra luidspreker gebruikt in plaats van een luidspreker of koptelefoon die op de ingebouwde koptelefoonaansluiting is aangesloten, moet je die als standaard instellen. Voer daarvoor de volgende opdracht uit:

    ```sh
    sudo nano /usr/share/alsa/alsa.conf
    ```

    Hiermee wordt een configuratiebestand geopend in `nano`, een teksteditor voor de terminal. Blader met de pijltjestoetsen op je toetsenbord omlaag tot je de volgende regel vindt:

    ```output
    defaults.pcm.card 0
    ```

    Wijzig de waarde van `0` in het kaartnummer van de kaart die je wilt gebruiken uit de lijst die werd weergegeven na de opdracht `aplay -l`. In de bovenstaande uitvoer staat bijvoorbeeld een tweede geluidskaart met de naam `card 1: M0 [eMeet M0], device 0: USB Audio [USB Audio]`, met kaartnummer 1. Om deze te gebruiken, zou ik de regel als volgt aanpassen:

    ```output
    defaults.pcm.card 1
    ```

    Stel deze waarde in op het juiste kaartnummer. Je kunt met de pijltjestoetsen op je toetsenbord naar het nummer navigeren en vervolgens het oude nummer verwijderen en het nieuwe nummer typen, zoals je normaal gesproken tekstbestanden bewerkt.

1. Sla de wijzigingen op en sluit het bestand door op `Ctrl+x`te drukken. Druk op `y` om het bestand op te slaan en vervolgens op `return` om de bestandsnaam te selecteren.

### Taak - de microfoon en luidspreker testen

1. Voer de volgende opdracht uit om 5 seconden audio op te nemen via de microfoon:

    ```sh
    arecord --format=S16_LE --duration=5 --rate=16000 --file-type=wav out.wav
    ```

    Maak geluid terwijl deze opdracht wordt uitgevoerd, bijvoorbeeld door te praten, zingen, beatboxen, een instrument te bespelen of iets anders te doen.

1. Na 5 seconden stopt de opname. Voer de volgende opdracht uit om de audio af te spelen:

    ```sh
    aplay --format=S16_LE --rate=16000 out.wav
    ```

    Je hoort de audio via de luidsprekers worden afgespeeld. Pas indien nodig het uitvoervolume van je luidspreker aan.

1. Als je het volume van de ingebouwde microfoonaansluiting wilt aanpassen of de versterking van de microfoon wilt wijzigen, kun je het hulpprogramma `alsamixer` gebruiken. Meer informatie over dit hulpprogramma vind je op de [Linux-manpagina van alsamixer](https://linux.die.net/man/1/alsamixer)

1. Als er fouten optreden bij het afspelen van de audio, controleer dan welke kaart je hebt ingesteld als `defaults.pcm.card` in het bestand `alsa.conf` . file

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dit document is vertaald met behulp van de AI vertaaldienst [Co-op Translator](https://github.com/Azure/co-op-translator). Hoewel we streven naar nauwkeurigheid, dient u er rekening mee te houden dat geautomatiseerde vertalingen fouten of onnauwkeurigheden kunnen bevatten. Het originele document in de oorspronkelijke taal moet worden beschouwd als de gezaghebbende bron. Voor kritieke informatie wordt professionele menselijke vertaling aanbevolen. Wij zijn niet aansprakelijk voor eventuele misverstanden of verkeerde interpretaties die voortvloeien uit het gebruik van deze vertaling.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->