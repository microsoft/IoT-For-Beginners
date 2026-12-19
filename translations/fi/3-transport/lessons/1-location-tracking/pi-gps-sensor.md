# GPS-tietojen lukeminen – Raspberry Pi

Tässä oppitunnin osassa lisäät Raspberry Pi -laitteeseesi GPS-anturin ja luet siitä arvoja.

## Laitteisto

Raspberry Pi tarvitsee GPS-anturin.

Käytettävä anturi on [Grove GPS Air530 -anturi](https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html). Tässä anturissa voidaan käyttää useita GPS-järjestelmiä, joten paikannus on nopea ja tarkka. Anturissa on kaksi osaa: anturin elektroniikka ja ohuella johdolla siihen liitetty ulkoinen antenni, joka vastaanottaa satelliittien radioaaltoja.

Tämä on UART-anturi, joten se lähettää GPS-tietoja UART-yhteyden kautta.

## GPS-anturin yhdistäminen

Grove GPS -anturin voi yhdistää Raspberry Pi -laitteeseen.

### Tehtävä – yhdistä GPS-anturi

Yhdistä GPS-anturi.

![Grove GPS -anturi](../../../../../translated_images/fi/grove-gps-sensor.247943bf69b03f0d.webp)

1. Liitä Grove-kaapelin toinen pää GPS-anturin liitäntään. Kaapeli sopii siihen vain yhdellä tavalla.

1. Kun Raspberry Pi on sammutettuna, liitä Grove-kaapelin toinen pää Pi-laitteeseen kiinnitetyn Grove Base -hatin UART-liitäntään, jossa lukee **UART** . Tämä liitäntä on keskimmäisellä rivillä SD-korttipaikan puoleisessa reunassa, vastakkaisessa päässä USB-portteihin ja Ethernet-liitäntään nähden.

    ![Grove GPS -anturi yhdistettynä UART-liitäntään](../../../../../translated_images/fi/pi-gps-sensor.1f99ee2b2f652891.webp)

1. Sijoita GPS-anturi niin, että siihen liitetyllä antennilla on esteetön näkymä taivaalle – mieluiten avoimen ikkunan viereen tai ulos. Selkeä signaali on helpompi saada, kun antennin tiellä ei ole mitään.

## GPS-anturin ohjelmointi

Nyt Raspberry Pi voidaan ohjelmoida käyttämään siihen liitettyä GPS-anturia.

### Tehtävä – ohjelmoi GPS-anturi

Ohjelmoi laite.

1. Käynnistä Pi ja odota, että se käynnistyy

1. GPS-anturissa on kaksi merkkivaloa: sininen valo vilkkuu, kun tietoja lähetetään, ja vihreä valo vilkkuu sekunnin välein, kun satelliiteilta vastaanotetaan tietoja. Varmista, että sininen valo vilkkuu, kun käynnistät Pi-laitteen. Vihreä valo alkaa vilkkua muutaman minuutin kuluttua. Jos näin ei käy, antennin paikkaa on ehkä muutettava.

1. Käynnistä VS Code suoraan Pi-laitteessa tai muodosta yhteys Remote SSH -laajennuksella.

    > ⚠️ Katso tarvittaessa [oppitunnin 1 ohjeet VS Coden käyttöönottoon ja käynnistämiseen](../../../1-getting-started/lessons/1-introduction-to-iot/pi.md).

1. Uudemmissa Raspberry Pi -versioissa, jotka tukevat Bluetoothia, Bluetoothin käyttämän sarjaportin ja Grove UART -portin käyttämän sarjaportin välillä on ristiriita. Korjaa se seuraavasti:

    1. Muokkaa VS Coden päätteessä tiedostoa `/boot/config.txt` komennolla `nano`, joka on sisäänrakennettu päätteen tekstieditori:

        ```sh
        sudo nano /boot/config.txt
        ```

        > Tätä tiedostoa ei voi muokata VS Codessa, sillä sitä on muokattava komennolla `sudo` käyttöoikeuksilla eli korotetuilla käyttöoikeuksilla. VS Code ei toimi näillä käyttöoikeuksilla.

    1. Use your cursor keys to navigate to the end of the file. then copy the code below and paste it on the end of the file:

        ```ini
        dtoverlay=pi3-miniuart-bt
        dtoverlay=pi3-disable-bt
        enable_uart=1
        ```

        Voit liittää tekstiä laitteesi tavallisilla pikanäppäimillä (`Ctrl+v` Windowsissa, Linuxissa tai Raspberry Pi OS:ssä, `Cmd+v` macOS:ssä).

    1. Save this file and exit nano by pressing `Ctrl+x`. Press `y` when asked if you want to save the modified buffer, then press `enter` to confirm you want to overwrite `/boot/config.txt`.

        > If you make a mistake, you can exit without saving, then repeat these steps.

    1. Edit the `/boot/cmdline.txt` file in nano with the following command:

        ```sh
        sudo nano /boot/cmdline.txt
        ```

    1. Tiedostossa on useita avain/arvopareja, jotka on erotettu välilyönneillä. Poista kaikki avain/arvoparit, joiden avain on `console`. Ne näyttävät luultavasti jotakuinkin tältä:

        ```output
        console=serial0,115200 console=tty1 
        ```

        Voit siirtyä näihin kohtiin nuolinäppäimillä ja poistaa ne tavallisilla `del` tai `backspace` näppäimillä.

        For example, if your original file looks like this:

        ```output
        console=serial0,115200 console=tty1 root=PARTUUID=058e2867-02 rootfstype=ext4 elevator=deadline fsck.repair=yes rootwait
        ```

        Uuden version pitäisi näyttää tältä:

        ```output
        root=PARTUUID=058e2867-02 rootfstype=ext4 elevator=deadline fsck.repair=yes rootwait
        ```

    1. Tallenna tiedosto ja poistu nanosta yllä olevien ohjeiden mukaan

    1. Reboot your Pi, then reconnect in VS Code once the Pi has rebooted.

1. Luo päätteessä uusi kansio käyttäjän `pi` kotihakemistoon nimellä `gps-sensor`. Luo tähän kansioon tiedosto nimeltä `app.py`.

1. Avaa tämä kansio VS Codessa

1. GPS-moduuli lähettää UART-tietoja sarjaportin kautta. Asenna `pyserial` Pip-paketti, jotta Python-koodisi voi käyttää sarjaporttia:

    ```sh
    pip3 install pyserial
    ```

1. Lisää seuraava koodi `app.py` tiedostoon:

    ```python
    import time
    import serial
    
    serial = serial.Serial('/dev/ttyAMA0', 9600, timeout=1)
    serial.reset_input_buffer()
    serial.flush()
    
    def print_gps_data(line):
        print(line.rstrip())
    
    while True:
        line = serial.readline().decode('utf-8')
    
        while len(line) > 0:
            print_gps_data(line)
            line = serial.readline().decode('utf-8')
    
        time.sleep(1)
    ```

    Tämä koodi tuo `serial` moduulin `pyserial` Pip-paketista. Sitten se muodostaa yhteyden `/dev/ttyAMA0` sarjaporttiin – tämä on sen sarjaportin osoite, jota Grove Pi Base Hat käyttää UART-porttinaan. Tämän jälkeen se tyhjentää sarjayhteydessä olevat tiedot.

    Next a function called `print_gps_data` is defined that prints out the line passed to it to the console.

    Next the code loops forever, reading as many lines of text as it can from the serial port in each loop. It calls the `print_gps_data` function for each line.

    After all the data has been read, the loop sleeps for 1 second, then tries again.

1. Suorita tämä koodi. Näet GPS-anturin raakadataa, esimerkiksi seuraavanlaista tulostetta:

    ```output
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    $GPGSA,A,1,,,,,,,,,,,,,,,*1E
    $BDGSA,A,1,,,,,,,,,,,,,,,*0F
    $GPGSV,1,1,00*79
    $BDGSV,1,1,00*68
    ```

    > Jos saat jonkin seuraavista virheistä pysäyttäessäsi ja käynnistäessäsi koodin uudelleen, lisää `try - except` lohko while-silmukkaasi.

      ```output
      UnicodeDecodeError: 'utf-8' codec can't decode byte 0x93 in position 0: invalid start byte
      UnicodeDecodeError: 'utf-8' codec can't decode byte 0xf1 in position 0: invalid continuation byte
      ```

    ```python
    while True:
        try:
            line = serial.readline().decode('utf-8')
              
            while len(line) > 0:
                print_gps_data()
                line = serial.readline().decode('utf-8')
      
        # There's a random chance the first byte being read is part way through a character.
        # Read another full line and continue.

        except UnicodeDecodeError:
            line = serial.readline().decode('utf-8')

    time.sleep(1)
    ```

> 💁 Löydät tämän koodin kansiosta [code-gps/pi](../../../../../3-transport/lessons/1-location-tracking/code-gps/pi) .

😀 GPS-anturiohjelmasi toimii onnistuneesti!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vastuuvapauslauseke**:
Tämä asiakirja on käännetty käyttämällä tekoälypohjaista käännöspalvelua [Co-op Translator](https://github.com/Azure/co-op-translator). Vaikka pyrimme tarkkuuteen, otathan huomioon, että automaattiset käännökset saattavat sisältää virheitä tai epätarkkuuksia. Alkuperäinen asiakirja sen alkuperäiskielellä on virallinen lähde. Tärkeissä asioissa suositellaan ammattimaista ihmiskäännöstä. Emme ole vastuussa tämän käännöksen käytöstä aiheutuvista väärinymmärryksistä tai tulkinnoista.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->