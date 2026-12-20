# GPS duomenų nuskaitymas – Raspberry Pi

Šioje pamokos dalyje prie Raspberry Pi prijungsite GPS jutiklį ir nuskaitysite iš jo duomenis.

## Aparatinė įranga

Raspberry Pi reikia GPS jutiklio.

Naudosite [Grove GPS Air530 jutiklį](https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html). Šis jutiklis gali prisijungti prie kelių GPS sistemų, kad padėtis būtų nustatoma greitai ir tiksliai. Jutiklį sudaro 2 dalys – pagrindinė elektronika ir išorinė antena, plonu laidu prijungta radijo bangoms iš palydovų priimti.

Tai UART jutiklis, todėl GPS duomenis siunčia per UART.

## Prijunkite GPS jutiklį

Grove GPS jutiklį galima prijungti prie Raspberry Pi.

### Užduotis – prijunkite GPS jutiklį

Prijunkite GPS jutiklį.

![Grove GPS jutiklis](../../../../../translated_images/lt/grove-gps-sensor.247943bf69b03f0d.webp)

1. Vieną Grove kabelio galą įkiškite į GPS jutiklio lizdą. Jį galima įkišti tik viena kryptimi.

1. Išjungę Raspberry Pi, kitą Grove kabelio galą prijunkite prie UART lizdo, pažymėto **UART** , prie Pi pritvirtintoje Grove Base HAT plokštėje. Šis lizdas yra vidurinėje eilėje, SD kortelės lizdui artimesniame šone, priešingame USB prievadams ir eterneto lizdui.

    ![Grove GPS jutiklis, prijungtas prie UART lizdo](../../../../../translated_images/lt/pi-gps-sensor.1f99ee2b2f652891.webp)

1. Padėkite GPS jutiklį taip, kad pritvirtinta antena būtų atviroje vietoje, geriausia prie atviro lango arba lauke. Aiškesnį signalą lengviau gauti, kai antenos niekas neužstoja.

## Programuokite GPS jutiklį

Dabar Raspberry Pi galima užprogramuoti naudoti prijungtą GPS jutiklį.

### Užduotis – užprogramuokite GPS jutiklį

Užprogramuokite įrenginį.

1. Įjunkite Pi ir palaukite, kol jis bus paleistas.

1. GPS jutiklyje yra 2 šviesos diodai: mėlynas mirksi, kai siunčiami duomenys, o žalias mirksi kas sekundę, kai gaunami duomenys iš palydovų. Įjungę Pi įsitikinkite, kad mėlynas šviesos diodas mirksi. Po kelių minučių pradės mirksėti žalias šviesos diodas; jei taip nenutiks, gali tekti pakeisti antenos vietą.

1. Paleiskite VS Code tiesiogiai Pi įrenginyje arba prisijunkite naudodami Remote SSH plėtinį.

    > ⚠️ Jei reikia, žr. [1-ojoje pamokoje pateiktas VS Code sąrankos ir paleidimo instrukcijas](../../../1-getting-started/lessons/1-introduction-to-iot/pi.md).

1. Naujesniuose Raspberry Pi modeliuose, palaikančiuose Bluetooth, kyla konfliktas tarp Bluetooth naudojamo nuosekliojo prievado ir Grove UART lizdo naudojamo prievado. Norėdami tai išspręsti, atlikite šiuos veiksmus:

    1. VS Code terminale redaguokite failą `/boot/config.txt` naudodami `nano`, integruotą terminalo teksto rengyklę. Įveskite šią komandą:

        ```sh
        sudo nano /boot/config.txt
        ```

        > Šio failo negalima redaguoti naudojant VS Code, nes jį reikia redaguoti su `sudo` teisėmis, suteikiančiomis didesnes prieigos teises. VS Code šių teisių neturi.

    1. Use your cursor keys to navigate to the end of the file. then copy the code below and paste it on the end of the file:

        ```ini
        dtoverlay=pi3-miniuart-bt
        dtoverlay=pi3-disable-bt
        enable_uart=1
        ```

        Galite įklijuoti naudodami įprastus savo įrenginio sparčiuosius klavišus (`Ctrl+v` „Windows“, „Linux“ arba Raspberry Pi OS sistemoje, `Cmd+v` „macOS“ sistemoje).

    1. Save this file and exit nano by pressing `Ctrl+x`. Press `y` when asked if you want to save the modified buffer, then press `enter` to confirm you want to overwrite `/boot/config.txt`.

        > If you make a mistake, you can exit without saving, then repeat these steps.

    1. Edit the `/boot/cmdline.txt` file in nano with the following command:

        ```sh
        sudo nano /boot/cmdline.txt
        ```

    1. Šiame faile yra keletas raktų/reikšmių porų, atskirtų tarpais. Pašalinkite visas rakto/reikšmių poras, skirtas raktui `console`. Jos tikriausiai atrodys maždaug taip:

        ```output
        console=serial0,115200 console=tty1 
        ```

        Prie šių įrašų galite pereiti rodyklių klavišais, o tada ištrinti naudodami įprastus `del` arba `backspace` klavišus.

        For example, if your original file looks like this:

        ```output
        console=serial0,115200 console=tty1 root=PARTUUID=058e2867-02 rootfstype=ext4 elevator=deadline fsck.repair=yes rootwait
        ```

        Naujoji versija atrodys taip:

        ```output
        root=PARTUUID=058e2867-02 rootfstype=ext4 elevator=deadline fsck.repair=yes rootwait
        ```

    1. Atlikite anksčiau aprašytus veiksmus, kad išsaugotumėte šį failą ir uždarytumėte nano

    1. Reboot your Pi, then reconnect in VS Code once the Pi has rebooted.

1. Terminale sukurkite naują aplanką naudotojo `pi` namų kataloge pavadinimu `gps-sensor`. Šiame aplanke sukurkite failą pavadinimu `app.py`.

1. Atidarykite šį aplanką VS Code

1. GPS modulis siunčia UART duomenis per nuoseklųjį prievadą. Įdiekite `pyserial` Pip paketą, kad Python kodas galėtų palaikyti ryšį su nuosekliuoju prievadu:

    ```sh
    pip3 install pyserial
    ```

1. Įtraukite šį kodą į failą `app.py` :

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

    Šis kodas importuoja modulį `serial` iš `pyserial` Pip paketo. Tada jis prisijungia prie nuosekliojo prievado `/dev/ttyAMA0` – tai nuosekliojo prievado adresas, kurį Grove Pi Base HAT naudoja UART lizdui. Tada išvalomi visi esami šio nuosekliojo ryšio duomenys.

    Next a function called `print_gps_data` is defined that prints out the line passed to it to the console.

    Next the code loops forever, reading as many lines of text as it can from the serial port in each loop. It calls the `print_gps_data` function for each line.

    After all the data has been read, the loop sleeps for 1 second, then tries again.

1. Paleiskite šį kodą. Pamatysite neapdorotą GPS jutiklio išvestį, panašią į šią:

    ```output
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    $GPGSA,A,1,,,,,,,,,,,,,,,*1E
    $BDGSA,A,1,,,,,,,,,,,,,,,*0F
    $GPGSV,1,1,00*79
    $BDGSV,1,1,00*68
    ```

    > Jei sustabdant ir iš naujo paleidžiant kodą pasirodo viena iš šių klaidų, įtraukite `try - except` bloką į while ciklą.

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

> 💁 Šį kodą rasite aplanke [code-gps/pi](../../../../../3-transport/lessons/1-location-tracking/code-gps/pi) .

😀 GPS jutiklio programa veikia sėkmingai!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Atsakomybės apribojimas**:
Šis dokumentas buvo išverstas naudojant dirbtinio intelekto vertimo paslaugą [Co-op Translator](https://github.com/Azure/co-op-translator). Nors siekiame tikslumo, prašome atkreipti dėmesį, kad automatiniai vertimai gali turėti klaidų ar netikslumų. Originalus dokumentas jo gimtąja kalba laikomas autoritetingu šaltiniu. Svarbiai informacijai rekomenduojama naudoti profesionalų žmogiškąjį vertimą. Mes neatsakome už jokius nesusipratimus ar neteisingą interpretaciją, kilusią naudojantis šiuo vertimu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->