# Konfigurer mikrofonen og høyttalerne dine – Raspberry Pi

I denne delen av leksjonen skal du koble en mikrofon og høyttalere til Raspberry Pi-en din.

## Maskinvare

Raspberry Pi trenger en mikrofon.

Pi-en har ikke innebygd mikrofon, så du må koble til en ekstern mikrofon. Det finnes flere måter å gjøre dette på:

* USB-mikrofon
* USB-hodesett
* USB-høyttalertelefon med alt-i-ett-design
* USB-lydadapter og mikrofon med 3,5 mm-kontakt
* [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html)

> 💁 Raspberry Pi støtter ikke alle Bluetooth-mikrofoner. Hvis du har en Bluetooth-mikrofon eller et Bluetooth-hodesett, kan du derfor få problemer med sammenkobling eller lydopptak.

Raspberry Pi-enheter har en 3,5 mm hodetelefonkontakt. Du kan bruke den til å koble til hodetelefoner, et hodesett eller en høyttaler. Du kan også koble til høyttalere ved hjelp av:

* HDMI-lyd via en skjerm eller TV
* USB-høyttalere
* USB-hodesett
* USB-høyttalertelefon med alt-i-ett-design
* [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html) med en tilkoblet høyttaler, enten til 3,5 mm-kontakten eller JST-porten

## Koble til og konfigurer mikrofonen og høyttalerne

Mikrofonen og høyttalerne må kobles til og konfigureres.

### Oppgave – koble til og konfigurer mikrofonen

1. Koble til mikrofonen på egnet måte. Du kan for eksempel koble den til via en av USB-portene.

1. Hvis du bruker ReSpeaker 2-Mics Pi HAT, kan du ta av Grove base hat og sette ReSpeaker-hatten på plass i stedet.

    ![En Raspberry Pi med en ReSpeaker-hatt](../../../../../translated_images/no/pi-respeaker-hat.f00fabe7dd039a93.webp)

    Du trenger en Grove-knapp senere i denne leksjonen, men det er innebygd en i denne hatten, så du trenger ikke Grove base hat.

    Når hatten er satt på plass, må du installere noen drivere. Se [Seeeds veiledning for å komme i gang](https://wiki.seeedstudio.com/ReSpeaker_2_Mics_Pi_HAT_Raspberry/#getting-started) for instruksjoner om driverinstallasjon.

    > ⚠️ Instruksjonene bruker `git` til å klone et repositorium. Hvis du ikke har `git` installert på Pi-en din, kan du installere det ved å kjøre følgende kommando:
    >
    > ```sh
    > sudo apt install git --yes
    > ```

1. Kjør følgende kommando i terminalen på Pi-en, eller mens du er tilkoblet via VS Code og en ekstern SSH-økt, for å se informasjon om den tilkoblede mikrofonen:

    ```sh
    arecord -l
    ```

    Du får se en liste over tilkoblede mikrofoner. Den vil ligne på følgende:

    ```output
    pi@raspberrypi:~ $ arecord -l
    **** List of CAPTURE Hardware Devices ****
    card 1: M0 [eMeet M0], device 0: USB Audio [USB Audio]
      Subdevices: 1/1
      Subdevice #0: subdevice #0
    ```

    Hvis du bare har én mikrofon, bør du bare se én oppføring. Det kan være vanskelig å konfigurere mikrofoner i Linux, så det enkleste er å bare bruke én mikrofon og koble fra eventuelle andre.

    Note down the card number, as you will need this later. In the output above the card number is 1.

### Oppgave – koble til og konfigurer høyttaleren

1. Koble til høyttalerne på egnet måte.

1. Kjør følgende kommando i terminalen på Pi-en, eller mens du er tilkoblet via VS Code og en ekstern SSH-økt, for å se informasjon om de tilkoblede høyttalerne:

    ```sh
    aplay -l
    ```

    Du får se en liste over tilkoblede høyttalere. Den vil ligne på følgende:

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

    Du vil alltid se `card 0: Headphones` siden dette er den innebygde hodetelefonkontakten. Hvis du har koblet til ekstra høyttalere, for eksempel en USB-høyttaler, vil du også se dem oppført her.

1. Hvis du bruker en ekstra høyttaler, og ikke en høyttaler eller hodetelefoner som er koblet til den innebygde hodetelefonkontakten, må du angi den som standard. Kjør følgende kommando for å gjøre dette:

    ```sh
    sudo nano /usr/share/alsa/alsa.conf
    ```

    Dette åpner en konfigurasjonsfil i `nano`, et terminalbasert tekstredigeringsprogram. Bla ned med piltastene på tastaturet til du finner følgende linje:

    ```output
    defaults.pcm.card 0
    ```

    Endre verdien fra `0` til kortnummeret til kortet du vil bruke, fra listen som kom tilbake da du kjørte `aplay -l`. I eksemplet ovenfor finnes det et ekstra lydkort som heter `card 1: M0 [eMeet M0], device 0: USB Audio [USB Audio]`, med kortnummer 1. Hvis jeg vil bruke dette, endrer jeg linjen til:

    ```output
    defaults.pcm.card 1
    ```

    Angi riktig kortnummer her. Gå til nummeret med piltastene på tastaturet, og slett det gamle nummeret og skriv inn det nye som vanlig når du redigerer tekstfiler.

1. Lagre endringene og lukk filen ved å trykke `Ctrl+x`. Trykk på `y` for å lagre filen, og deretter på `return` for å velge filnavnet.

### Oppgave – test mikrofonen og høyttaleren

1. Kjør følgende kommando for å ta opp fem sekunder med lyd via mikrofonen:

    ```sh
    arecord --format=S16_LE --duration=5 --rate=16000 --file-type=wav out.wav
    ```

    Mens denne kommandoen kjører, lager du lyd inn i mikrofonen, for eksempel ved å snakke, synge, beatbokse, spille et instrument eller gjøre hva du måtte ønske.

1. Etter fem sekunder stopper opptaket. Kjør følgende kommando for å spille av lyden:

    ```sh
    aplay --format=S16_LE --rate=16000 out.wav
    ```

    Du hører lyden bli spilt av gjennom høyttalerne. Juster lydstyrken på høyttaleren etter behov.

1. Hvis du vil justere volumet på den innebygde mikrofoninngangen eller forsterkningen til mikrofonen, kan du bruke `alsamixer` verktøyet. Du kan lese mer om dette verktøyet på [manualsiden for Linux alsamixer](https://linux.die.net/man/1/alsamixer)

1. Hvis du får feil når du spiller av lyden, bør du kontrollere kortet du har angitt som `defaults.pcm.card` i `alsa.conf` filen.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokumentet er oversatt ved hjelp av AI-oversettelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selv om vi streber etter nøyaktighet, vær oppmerksom på at automatiske oversettelser kan inneholde feil eller unøyaktigheter. Det opprinnelige dokumentet på originalspråket skal betraktes som den autoritative kilden. For kritisk informasjon anbefales profesjonell menneskelig oversettelse. Vi er ikke ansvarlige for eventuelle misforståelser eller feiltolkninger som oppstår ved bruk av denne oversettelsen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->