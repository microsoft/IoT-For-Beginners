# Branje podatkov GPS – navidezna strojna oprema IoT

V tem delu lekcije boste navidezni napravi IoT dodali senzor GPS in odčitavali njegove vrednosti.

## Navidezna strojna oprema

Navidezna naprava IoT bo uporabljala simuliran senzor GPS, do katerega je mogoče dostopati prek UART-a prek zaporednih vrat.

Fizični senzor GPS ima anteno za sprejem radijskih valov satelitov GPS in pretvorbo signalov GPS v podatke GPS. Navidezna različica to simulira tako, da lahko nastavite zemljepisno širino in dolžino, pošljete surove stavke NMEA ali naložite datoteko GPX z več lokacijami, ki jih je mogoče vračati zaporedoma.

> 🎓 Stavke NMEA bomo obravnavali pozneje v tej lekciji

### Dodajanje senzorja v CounterFit

Če želite uporabiti navidezni senzor GPS, ga morate dodati v aplikacijo CounterFit.

#### Naloga – dodajte senzor v CounterFit

Dodajte senzor GPS v aplikacijo CounterFit.

1. V računalniku ustvarite novo aplikacijo Python v mapi z imenom `gps-sensor` z eno samo datoteko z imenom `app.py` in navideznim okoljem Python ter dodajte pakete pip za CounterFit.

    > ⚠️ Po potrebi si lahko ogledate [navodila za ustvarjanje in nastavitev projekta CounterFit Python v 1. lekciji](../../../1-getting-started/lessons/1-introduction-to-iot/virtual-device.md).

1. Namestite dodaten paket Pip, da namestite prilagoditveni modul CounterFit, ki lahko komunicira s senzorji, ki uporabljajo UART, prek zaporedne povezave. Paket namestite v terminalu, v katerem je aktivirano navidezno okolje.

    ```sh
    pip install counterfit-shims-serial
    ```

1. Prepričajte se, da se spletna aplikacija CounterFit izvaja.

1. Ustvarite senzor GPS:

    1. V polju *Ustvari senzor* v podoknu *Senzorji* odprite spustni seznam v polju *Vrsta senzorja* in izberite *UART GPS*.

    1. Pustite vrednost za *Vrata* nastavljeno na */dev/ttyAMA0*

    1. Izberite gumb **Dodaj** za ustvarjanje senzorja GPS na vratih `/dev/ttyAMA0`

    ![Nastavitve senzorja GPS](../../../../../translated_images/sl/counterfit-create-gps-sensor.6385dc9357d85ad1.webp)

    Senzor GPS bo ustvarjen in prikazan na seznamu senzorjev.

    ![Ustvarjeni senzor GPS](../../../../../translated_images/sl/counterfit-gps-sensor.3fbb15af0a536756.webp)

## Programiranje senzorja GPS

Navidezno napravo IoT lahko zdaj programirate za uporabo navideznega senzorja GPS.

### Naloga – programirajte senzor GPS

Programirajte aplikacijo za senzor GPS.

1. Prepričajte se, da je aplikacija `gps-sensor` odprta v VS Code

1. Odprite `app.py` datoteko

1. Na vrh datoteke dodajte to kodo `app.py` za povezavo aplikacije s CounterFit:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. Pod to kodo dodajte naslednjo kodo za uvoz nekaterih potrebnih knjižnic, vključno s knjižnico za zaporedna vrata CounterFit:

    ```python
    import time
    import counterfit_shims_serial
    
    serial = counterfit_shims_serial.Serial('/dev/ttyAMA0')
    ```

    Ta koda uvozi modul `serial` iz paketa pip `counterfit_shims_serial` . Nato se poveže z `/dev/ttyAMA0` zaporednimi vrati – to je naslov zaporednih vrat, ki jih navidezni senzor GPS uporablja za svoja vrata UART.

1. Pod to kodo dodajte naslednjo kodo za branje podatkov iz zaporednih vrat in izpis vrednosti v konzolo:

    ```python
    def print_gps_data(line):
        print(line.rstrip())
    
    while True:
        line = serial.readline().decode('utf-8')
    
        while len(line) > 0:
            print_gps_data(line)
            line = serial.readline().decode('utf-8')
    
        time.sleep(1)
    ```

    Določena je funkcija z imenom `print_gps_data` , ki v konzolo izpiše vrstico, ki ji je posredovana.

    Next the code loops forever, reading as many lines of text as it can from the serial port in each loop. It calls the `print_gps_data` function for each line.

    After all the data has been read, the loop sleeps for 1 second, then tries again.

1. Zaženite to kodo v drugem terminalu, kot je tisti, v katerem se izvaja aplikacija CounterFit, da bo aplikacija CounterFit še naprej delovala.

1. V aplikaciji CounterFit spremenite vrednost senzorja GPS. To lahko storite na enega od naslednjih načinov:

    * Nastavite **Vir** na `Lat/Lon`, nato pa nastavite izrecno zemljepisno širino, dolžino in število satelitov, uporabljenih za določitev položaja GPS. Ta vrednost bo poslana samo enkrat, zato potrdite polje **Ponavljaj** da se bodo podatki ponavljali vsako sekundo.

      ![Senzor GPS z izbrano možnostjo zemljepisne širine in dolžine](../../../../../translated_images/sl/counterfit-gps-sensor-latlon.008c867d75464fbe.webp)

    * Nastavite **Vir** na `NMEA` in v besedilno polje dodajte nekaj stavkov NMEA. Vse te vrednosti bodo poslane z 1-sekundnim zamikom pred vsakim novim stavkom GGA za (določitev položaja) ki ga je mogoče prebrati.

      ![Senzor GPS z nastavljenimi stavki NMEA](../../../../../translated_images/sl/counterfit-gps-sensor-nmea.c62eea442171e17e.webp)

      Za ustvarjanje teh stavkov lahko uporabite orodje, kot je [nmeagen.org](https://www.nmeagen.org) , tako da jih narišete na zemljevid. Te vrednosti bodo poslane samo enkrat, zato potrdite polje **Ponavljaj** da se bodo podatki ponovili eno sekundo po tem, ko bodo vsi poslani.

    * Nastavite **Vir** na datoteko GPX in naložite datoteko GPX z lokacijami poti. Datoteke GPX lahko prenesete z več priljubljenih spletnih mest za zemljevide in pohodništvo, kot je [AllTrails](https://www.alltrails.com/). Te datoteke vsebujejo več lokacij GPS, ki sestavljajo pot, senzor GPS pa bo vsako novo lokacijo vrnil v 1-sekundnih intervalih.

      ![Senzor GPS z nastavljeno datoteko GPX](../../../../../translated_images/sl/counterfit-gps-sensor-gpxfile.8310b063ce8a425c.webp)

      Te vrednosti bodo poslane samo enkrat, zato potrdite polje **Ponavljaj** da se bodo podatki ponovili eno sekundo po tem, ko bodo vsi poslani.

    Ko nastavite možnosti GPS, izberite gumb **Nastavi** za uporabo teh vrednosti v senzorju.

1. Prikazal se bo neobdelani izhod senzorja GPS, podoben temu:

    ```output
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    ```

> 💁 To kodo najdete v mapi [code-gps/virtual-device](../../../../../3-transport/lessons/1-location-tracking/code-gps/virtual-device) .

😀 Program za senzor GPS je uspešno deloval!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Omejitev odgovornosti**:
Ta dokument je bil preveden z uporabo AI prevajalske storitve [Co-op Translator](https://github.com/Azure/co-op-translator). Čeprav si prizadevamo za natančnost, vas prosimo, da upoštevate, da avtomatizirani prevodi lahko vsebujejo napake ali netočnosti. Izvirni dokument v njegovem izvirnem jeziku je treba obravnavati kot avtoritativni vir. Za kritične informacije je priporočljiv strokovni človeški prevod. Ne odgovarjamo za morebitna nesporazume ali napačne interpretacije, ki izhajajo iz uporabe tega prevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->