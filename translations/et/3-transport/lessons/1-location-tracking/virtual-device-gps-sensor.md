# GPS-andmete lugemine – virtuaalne IoT-riistvara

Selles õppetunni osas lisad oma virtuaalsele IoT-seadmele GPS-anduri ja loed sellelt väärtusi.

## Virtuaalne riistvara

Virtuaalne IoT-seade kasutab simuleeritud GPS-andurit, millele pääseb ligi jadapordi kaudu UART-i abil.

Füüsilisel GPS-anduril on antenn, mis püüab kinni GPS-satelliitide raadiolained ja teisendab GPS-signaalid GPS-andmeteks. Virtuaalne versioon simuleerib seda, võimaldades määrata laius- ja pikkuskraadi, saata töötlemata NMEA-lauseid või laadida üles mitme asukohaga GPX-faili, mille asukohad tagastatakse järjestikku.

> 🎓 NMEA-lauseid käsitletakse hiljem selles õppetunnis

### Anduri lisamine CounterFiti

Virtuaalse GPS-anduri kasutamiseks tuleb see CounterFiti rakendusse lisada

#### Ülesanne – lisa andur CounterFiti

Lisa GPS-andur CounterFiti rakendusse.

1. Loo arvutis uus Pythoni rakendus kausta nimega `gps-sensor` ja ühe failiga nimega `app.py` ning Pythoni virtuaalkeskkonnaga, ja lisa CounterFiti Pipi paketid.

    > ⚠️ Vajaduse korral vaata [1. õppetunni juhiseid CounterFiti Pythoni projekti loomiseks ja seadistamiseks](../../../1-getting-started/lessons/1-introduction-to-iot/virtual-device.md).

1. Paigalda täiendav Pipi pakett, et lisada CounterFiti vahendusmoodul, mis saab jadühenduse kaudu suhelda UART-põhiste anduritega. Paigalda see terminalis, kus virtuaalkeskkond on aktiveeritud.

    ```sh
    pip install counterfit-shims-serial
    ```

1. Veendu, et CounterFiti veebirakendus töötab

1. Loo GPS-andur:

    1. Jaotises *Loo andur* asuvas kastis *Andurid* rippmenüüst *Anduri tüüp* vali *UART GPS*.

    1. Jäta *Port* väärtuseks */dev/ttyAMA0*

    1. Klõpsa nuppu **Lisa** GPS-anduri loomiseks pordis `/dev/ttyAMA0`

    ![GPS-anduri sätted](../../../../../translated_images/et/counterfit-create-gps-sensor.6385dc9357d85ad1.webp)

    GPS-andur luuakse ja see ilmub andurite loendisse.

    ![Loodud GPS-andur](../../../../../translated_images/et/counterfit-gps-sensor.3fbb15af0a536756.webp)

## GPS-anduri programmeerimine

Virtuaalse IoT-seadme saab nüüd programmeerida virtuaalset GPS-andurit kasutama.

### Ülesanne – programmeeri GPS-andur

Programmeerige GPS-anduri rakendus.

1. Veendu, et `gps-sensor` rakendus on VS Code'is avatud

1. Ava fail `app.py` fail

1. Lisa järgmine kood faili `app.py` ülaossa, et ühendada rakendus CounterFitiga:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. Lisa selle järele järgmine kood vajalike teekide, sealhulgas CounterFiti jadapordi teegi importimiseks:

    ```python
    import time
    import counterfit_shims_serial
    
    serial = counterfit_shims_serial.Serial('/dev/ttyAMA0')
    ```

    See kood impordib mooduli `serial` Pipi paketist `counterfit_shims_serial` . Seejärel loob see ühenduse jadapordiga `/dev/ttyAMA0` – see on virtuaalse GPS-anduri UART-pordi jaoks kasutatav jadapordi aadress.

1. Lisa selle järele järgmine kood jadapordist lugemiseks ja väärtuste konsooli väljastamiseks:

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

    Määratletakse funktsioon nimega `print_gps_data` , mis väljastab sellele edastatud rea konsooli.

    Next the code loops forever, reading as many lines of text as it can from the serial port in each loop. It calls the `print_gps_data` function for each line.

    After all the data has been read, the loop sleeps for 1 second, then tries again.

1. Käivita see kood teises terminalis kui CounterFiti rakendus, et CounterFiti rakendus saaks edasi töötada.

1. Muuda CounterFiti rakenduses GPS-anduri väärtust. Seda saab teha ühel järgmistest viisidest:

    * Määra **Allikas** väärtuseks `Lat/Lon`, seejärel määra konkreetsed laius- ja pikkuskraadid ning GPS-positsiooni määramiseks kasutatavate satelliitide arv. See väärtus saadetakse ainult üks kord, seega märgi ruut **Korda** , et andmeid saadetaks igal sekundil uuesti.

      ![GPS-andur, kus on valitud laius- ja pikkuskraad](../../../../../translated_images/et/counterfit-gps-sensor-latlon.008c867d75464fbe.webp)

    * Määra **Allikas** väärtuseks `NMEA` ja lisa tekstikasti mõned NMEA-laused. Kõik need väärtused saadetakse, kusjuures enne iga uut GGA-positsiooni (fikseerimise) lauset saab lugeda, ootab rakendus 1 sekundi.

      ![GPS-andur, millele on määratud NMEA-laused](../../../../../translated_images/et/counterfit-gps-sensor-nmea.c62eea442171e17e.webp)

      Nende lausete genereerimiseks saad kasutada näiteks tööriista [nmeagen.org](https://www.nmeagen.org) ja joonistada kaardile. Need väärtused saadetakse ainult üks kord, seega märgi ruut **Korda** , et andmeid saadetaks uuesti üks sekund pärast nende kõigi saatmist.

    * Määra **Allikas** väärtuseks GPX-fail ja laadi üles GPX-fail, mis sisaldab raja asukohti. GPX-faile saab alla laadida mitmelt tuntud kaardi- ja matkarajalt, näiteks saidilt [AllTrails](https://www.alltrails.com/). Need failid sisaldavad raja mitut GPS-asukohta ning GPS-andur tagastab iga järgmise asukoha 1-sekundiliste vahedega.

      ![GPS-andur, millele on määratud GPX-fail](../../../../../translated_images/et/counterfit-gps-sensor-gpxfile.8310b063ce8a425c.webp)

      Need väärtused saadetakse ainult üks kord, seega märgi ruut **Korda** , et andmeid saadetaks uuesti üks sekund pärast nende kõigi saatmist.

    Kui oled GPS-i sätted konfigureerinud, vali nupp **Määra** nende väärtuste andurile rakendamiseks.

1. Näed GPS-anduri töötlemata väljundit, mis näeb välja umbes selline:

    ```output
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    ```

> 💁 Selle koodi leiad kaustast [code-gps/virtual-device](../../../../../3-transport/lessons/1-location-tracking/code-gps/virtual-device) .

😀 GPS-anduri programm töötas edukalt!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Lahtiütlus**:
See dokument on tõlgitud kasutades AI tõlketeenust [Co-op Translator](https://github.com/Azure/co-op-translator). Kuigi me püüdleme täpsuse poole, palun pange tähele, et automatiseeritud tõlgetes võib esineda vigu või ebatäpsusi. Originaaldokument selle emakeeles tuleks pidada autoriteetseks allikaks. Olulise teabe puhul soovitatakse kasutada professionaalset inimtõlget. Me ei vastuta selle tõlkega seotud eksimustest või valesti mõistmistest.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->