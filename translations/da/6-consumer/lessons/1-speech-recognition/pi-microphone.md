# Konfigurer din mikrofon og dine højttalere – Raspberry Pi

I denne del af lektionen føjer du en mikrofon og højttalere til din Raspberry Pi.

## Hardware

Raspberry Pi'en har brug for en mikrofon.

Pi'en har ikke en indbygget mikrofon, så du skal tilslutte en ekstern mikrofon. Det kan du gøre på flere måder:

* USB-mikrofon
* USB-headset
* USB-højttalertelefon med alt-i-en-funktion
* USB-lydadapter og mikrofon med et 3,5 mm jackstik
* [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html)

> 💁 Bluetooth-mikrofoner understøttes ikke alle på Raspberry Pi, så hvis du har en Bluetooth-mikrofon eller et Bluetooth-headset, kan du få problemer med at parre det eller optage lyd.

Raspberry Pi-enheder har et 3,5 mm hovedtelefonstik. Du kan bruge det til at tilslutte hovedtelefoner, et headset eller en højttaler. Du kan også tilslutte højttalere ved hjælp af:

* HDMI-lyd gennem en skærm eller et tv
* USB-højttalere
* USB-headset
* USB-højttalertelefon med alt-i-en-funktion
* [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html) med en tilsluttet højttaler, enten til 3,5 mm-stikket eller JST-porten

## Tilslut og konfigurer mikrofonen og højttalerne

Mikrofonen og højttalerne skal tilsluttes og konfigureres.

### Opgave – tilslut og konfigurer mikrofonen

1. Tilslut mikrofonen på den passende måde. Tilslut den f.eks. via en af USB-portene.

1. Hvis du bruger ReSpeaker 2-Mics Pi HAT, kan du fjerne Grove base HAT og sætte ReSpeaker HAT'en på dens plads.

    ![En Raspberry Pi med en ReSpeaker HAT](../../../../../translated_images/da/pi-respeaker-hat.f00fabe7dd039a93.webp)

    Du får brug for en Grove-knap senere i denne lektion, men der er indbygget en knap i denne HAT, så Grove base HAT er ikke nødvendig.

    Når HAT'en er monteret, skal du installere nogle drivere. Se [Seeeds vejledning til at komme i gang](https://wiki.seeedstudio.com/ReSpeaker_2_Mics_Pi_HAT_Raspberry/#getting-started) for instruktioner om driverinstallation.

    > ⚠️ Instruktionerne bruger `git` til at klone et repository. Hvis du ikke har `git` installeret på din Pi, kan du installere det ved at køre følgende kommando:
    >
    > ```sh
    > sudo apt install git --yes
    > ```

1. Kør følgende kommando i Terminal på Pi'en eller ved at oprette forbindelse via VS Code og en ekstern SSH-session for at få vist oplysninger om den tilsluttede mikrofon:

    ```sh
    arecord -l
    ```

    Du får vist en liste over tilsluttede mikrofoner. Den vil ligne følgende:

    ```output
    pi@raspberrypi:~ $ arecord -l
    **** List of CAPTURE Hardware Devices ****
    card 1: M0 [eMeet M0], device 0: USB Audio [USB Audio]
      Subdevices: 1/1
      Subdevice #0: subdevice #0
    ```

    Hvis du kun har én mikrofon, bør du kun se én post. Det kan være vanskeligt at konfigurere mikrofoner i Linux, så det er nemmest kun at bruge én mikrofon og frakoble eventuelle andre.

    Note down the card number, as you will need this later. In the output above the card number is 1.

### Opgave – tilslut og konfigurer højttaleren

1. Tilslut højttalerne på den passende måde.

1. Kør følgende kommando i Terminal på Pi'en eller ved at oprette forbindelse via VS Code og en ekstern SSH-session for at få vist oplysninger om de tilsluttede højttalere:

    ```sh
    aplay -l
    ```

    Du får vist en liste over tilsluttede højttalere. Den vil ligne følgende:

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

    Du vil altid se `card 0: Headphones` da dette er det indbyggede hovedtelefonstik. Hvis du har tilsluttet flere højttalere, f.eks. en USB-højttaler, vil den også blive vist her.

1. Hvis du bruger en ekstra højttaler og ikke en højttaler eller hovedtelefoner, der er tilsluttet det indbyggede hovedtelefonstik, skal du indstille den som standard. Det gør du ved at køre følgende kommando:

    ```sh
    sudo nano /usr/share/alsa/alsa.conf
    ```

    Dette åbner en konfigurationsfil i `nano`, en terminalbaseret teksteditor. Rul ned med piletasterne på tastaturet, indtil du finder følgende linje:

    ```output
    defaults.pcm.card 0
    ```

    Skift værdien fra `0` til kortnummeret på det kort, du vil bruge, fra listen, der blev vist efter kaldet til `aplay -l`. For eksempel er der i outputtet ovenfor et andet lydkort med navnet `card 1: M0 [eMeet M0], device 0: USB Audio [USB Audio]`, som bruger kort 1. Hvis jeg ville bruge dette kort, ville jeg ændre linjen til:

    ```output
    defaults.pcm.card 1
    ```

    Indstil denne værdi til det relevante kortnummer. Du kan navigere til nummeret med piletasterne på tastaturet og derefter slette og indtaste det nye nummer, som du normalt gør, når du redigerer tekstfiler.

1. Gem ændringerne, og luk filen ved at trykke på `Ctrl+x`. Tryk på `y` for at gemme filen, og derefter på `return` for at vælge filnavnet.

### Opgave – test mikrofonen og højttaleren

1. Kør følgende kommando for at optage 5 sekunders lyd via mikrofonen:

    ```sh
    arecord --format=S16_LE --duration=5 --rate=16000 --file-type=wav out.wav
    ```

    Mens kommandoen kører, skal du lave lyd i mikrofonen, f.eks. ved at tale, synge, beatboxe, spille på et instrument eller gøre, hvad du har lyst til.

1. Efter 5 sekunder stopper optagelsen. Kør følgende kommando for at afspille lyden:

    ```sh
    aplay --format=S16_LE --rate=16000 out.wav
    ```

    Du vil høre lyden blive afspillet gennem højttalerne. Juster højttalerens lydstyrke efter behov.

1. Hvis du har brug for at justere lydstyrken for den indbyggede mikrofonport eller mikrofonens forstærkning, kan du bruge `alsamixer` værktøjet. Du kan læse mere om dette værktøj på [manualsiden for Linux alsamixer](https://linux.die.net/man/1/alsamixer)

1. Hvis du får fejl under afspilning af lyden, skal du kontrollere det kort, du har angivet som `defaults.pcm.card` i filen `alsa.conf` .

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokument er blevet oversat ved hjælp af AI-oversættelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selvom vi bestræber os på nøjagtighed, skal du være opmærksom på, at automatiserede oversættelser kan indeholde fejl eller unøjagtigheder. Det originale dokument på dets oprindelige sprog bør betragtes som den autoritative kilde. For kritisk information anbefales professionel menneskelig oversættelse. Vi påtager os intet ansvar for misforståelser eller fejltolkninger, der opstår som følge af brugen af denne oversættelse.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->