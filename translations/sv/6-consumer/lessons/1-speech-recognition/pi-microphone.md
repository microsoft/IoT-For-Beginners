# Konfigurera mikrofonen och högtalarna - Raspberry Pi

I den här delen av lektionen lägger du till en mikrofon och högtalare till din Raspberry Pi.

## Maskinvara

Raspberry Pi behöver en mikrofon.

Pi-enheten har ingen inbyggd mikrofon, så du behöver ansluta en extern mikrofon. Det finns flera sätt att göra det på:

* USB-mikrofon
* USB-headset
* USB-högtalartelefon med allt-i-ett-funktion
* USB-ljudadapter och mikrofon med 3,5 mm-kontakt
* [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html)

> 💁 Bluetooth-mikrofoner stöds inte alltid av Raspberry Pi, så om du har en Bluetooth-mikrofon eller ett headset kan du få problem med parkoppling eller ljudupptagning.

Raspberry Pi-enheter har ett 3,5 mm-hörlursuttag. Du kan använda det för att ansluta hörlurar, ett headset eller en högtalare. Du kan också ansluta högtalare via:

* HDMI-ljud via en bildskärm eller TV
* USB-högtalare
* USB-headset
* USB-högtalartelefon med allt-i-ett-funktion
* [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html) med en högtalare ansluten, antingen till 3,5 mm-uttaget eller till JST-porten

## Anslut och konfigurera mikrofonen och högtalarna

Mikrofonen och högtalarna måste anslutas och konfigureras.

### Uppgift – anslut och konfigurera mikrofonen

1. Anslut mikrofonen på lämpligt sätt. Anslut den till exempel via en av USB-portarna.

1. Om du använder ReSpeaker 2-Mics Pi HAT kan du ta bort Grove-baskortet och sedan montera ReSpeaker-kortet på dess plats.

    ![En Raspberry Pi med ett ReSpeaker-kort](../../../../../translated_images/sv/pi-respeaker-hat.f00fabe7dd039a93.webp)

    Du behöver en Grove-knapp senare i den här lektionen, men det finns en inbyggd i det här kortet, så Grove-baskortet behövs inte.

    När kortet är monterat måste du installera några drivrutiner. Se [Seeeds kom igång-anvisningar](https://wiki.seeedstudio.com/ReSpeaker_2_Mics_Pi_HAT_Raspberry/#getting-started) för anvisningar om installation av drivrutiner.

    > ⚠️ Anvisningarna använder `git` för att klona ett kodförråd. Om du inte har `git` installerat på din Pi kan du installera det genom att köra följande kommando:
    >
    > ```sh
    > sudo apt install git --yes
    > ```

1. Kör följande kommando i terminalen på Pi-enheten, eller ansluten via VS Code och en fjärr-SSH-session, för att se information om den anslutna mikrofonen:

    ```sh
    arecord -l
    ```

    Du ser en lista över anslutna mikrofoner. Den bör se ut ungefär så här:

    ```output
    pi@raspberrypi:~ $ arecord -l
    **** List of CAPTURE Hardware Devices ****
    card 1: M0 [eMeet M0], device 0: USB Audio [USB Audio]
      Subdevices: 1/1
      Subdevice #0: subdevice #0
    ```

    Om du bara har en mikrofon bör du bara se en post. Det kan vara knepigt att konfigurera mikrofoner i Linux, så det enklaste är att bara använda en mikrofon och koppla från alla andra.

    Note down the card number, as you will need this later. In the output above the card number is 1.

### Uppgift – anslut och konfigurera högtalaren

1. Anslut högtalarna på lämpligt sätt.

1. Kör följande kommando i terminalen på Pi-enheten, eller ansluten via VS Code och en fjärr-SSH-session, för att se information om de anslutna högtalarna:

    ```sh
    aplay -l
    ```

    Du ser en lista över anslutna högtalare. Den bör se ut ungefär så här:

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

    Du kommer alltid att se `card 0: Headphones` eftersom detta är det inbyggda hörlursuttaget. Om du har anslutit fler högtalare, till exempel en USB-högtalare, visas även den här.

1. Om du använder en extra högtalare, och inte en högtalare eller ett par hörlurar anslutna till det inbyggda hörlursuttaget, måste du ställa in den som standard. Kör följande kommando för att göra det:

    ```sh
    sudo nano /usr/share/alsa/alsa.conf
    ```

    Detta öppnar en konfigurationsfil i `nano`, en terminalbaserad textredigerare. Bläddra nedåt med piltangenterna på tangentbordet tills du hittar följande rad:

    ```output
    defaults.pcm.card 0
    ```

    Ändra värdet från `0` till kortnumret för det kort du vill använda från listan som visades när du körde `aplay -l`. I utdata ovan finns till exempel ett andra ljudkort med namnet `card 1: M0 [eMeet M0], device 0: USB Audio [USB Audio]`, med kortnummer 1. Om jag vill använda det skulle jag ändra raden till:

    ```output
    defaults.pcm.card 1
    ```

    Ange rätt kortnummer här. Navigera till numret med piltangenterna på tangentbordet och ta sedan bort det gamla numret och skriv in det nya, som vanligt när du redigerar textfiler.

1. Spara ändringarna och stäng filen genom att trycka på `Ctrl+x`. Tryck på `y` för att spara filen och sedan på `return` för att välja filnamn.

### Uppgift – testa mikrofonen och högtalaren

1. Kör följande kommando för att spela in 5 sekunders ljud via mikrofonen:

    ```sh
    arecord --format=S16_LE --duration=5 --rate=16000 --file-type=wav out.wav
    ```

    Medan kommandot körs kan du låta mikrofonen fånga upp ljud, till exempel genom att prata, sjunga, beatboxa, spela ett instrument eller göra vad du vill.

1. Efter 5 sekunder avslutas inspelningen. Kör följande kommando för att spela upp ljudet:

    ```sh
    aplay --format=S16_LE --rate=16000 out.wav
    ```

    Du hör ljudet spelas upp via högtalarna. Justera högtalarens volym efter behov.

1. Om du behöver justera volymen för den inbyggda mikrofonporten eller förstärkningen för mikrofonen kan du använda verktyget `alsamixer` . Du kan läsa mer om det här verktyget på [manualsidan för Linux alsamixer](https://linux.die.net/man/1/alsamixer)

1. Om det uppstår fel när ljudet spelas upp kontrollerar du vilket kort du har ställt in som `defaults.pcm.card` i `alsa.conf` -filen.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfriskrivning**:
Detta dokument har översatts med hjälp av AI-översättningstjänsten [Co-op Translator](https://github.com/Azure/co-op-translator). Även om vi strävar efter noggrannhet, var vänlig notera att automatiska översättningar kan innehålla fel eller brister. Det ursprungliga dokumentet på dess modersmål bör betraktas som den auktoritativa källan. För kritisk information rekommenderas professionell mänsklig översättning. Vi ansvarar inte för några missförstånd eller feltolkningar som uppstår till följd av användningen av denna översättning.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->