# Citirea datelor GPS – Raspberry Pi

În această parte a lecției, vei adăuga un senzor GPS la Raspberry Pi și vei citi valorile furnizate de acesta.

## Hardware

Raspberry Pi are nevoie de un senzor GPS.

Senzorul pe care îl vei folosi este un [senzor Grove GPS Air530](https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html). Acest senzor se poate conecta la mai multe sisteme GPS pentru o localizare rapidă și precisă. Senzorul este alcătuit din 2 părți: componentele electronice principale ale senzorului și o antenă externă, conectată printr-un fir subțire, care captează undele radio de la sateliți.

Acesta este un senzor UART, așadar trimite date GPS prin UART.

## Conectarea senzorului GPS

Senzorul GPS Grove poate fi conectat la Raspberry Pi.

### Sarcină – conectează senzorul GPS

Conectează senzorul GPS.

![Un senzor GPS Grove](../../../../../translated_images/ro/grove-gps-sensor.247943bf69b03f0d.webp)

1. Introdu un capăt al unui cablu Grove în mufa senzorului GPS. Cablul poate fi introdus doar într-un singur sens.

1. Cu Raspberry Pi oprit, conectează celălalt capăt al cablului Grove la mufa UART marcată cu **UART** de pe Grove Base Hat-ul atașat la Pi. Această mufă se află pe rândul din mijloc, pe partea cea mai apropiată de slotul pentru cardul SD, la capătul opus porturilor USB și mufei Ethernet.

    ![Senzorul GPS Grove conectat la mufa UART](../../../../../translated_images/ro/pi-gps-sensor.1f99ee2b2f652891.webp)

1. Așază senzorul GPS astfel încât antena atașată să aibă vizibilitate spre cer, ideal lângă o fereastră deschisă sau afară. Este mai ușor să obții un semnal clar dacă nu există obstacole în calea antenei.

## Programarea senzorului GPS

Acum, Raspberry Pi poate fi programat să utilizeze senzorul GPS conectat.

### Sarcină – programează senzorul GPS

Programează dispozitivul.

1. Pornește Pi și așteaptă să se încarce.

1. Senzorul GPS are 2 LED-uri: un LED albastru care clipește când se transmit date și un LED verde care clipește în fiecare secundă când primește date de la sateliți. Asigură-te că LED-ul albastru clipește când pornești Pi. După câteva minute, LED-ul verde va clipi; dacă nu se întâmplă acest lucru, poate fi necesar să repoziționezi antena.

1. Pornește VS Code direct pe Pi sau conectează-te prin extensia Remote SSH.

    > ⚠️ Poți consulta [instrucțiunile pentru configurarea și pornirea VS Code din lecția 1, dacă este nevoie](../../../1-getting-started/lessons/1-introduction-to-iot/pi.md).

1. În versiunile mai noi de Raspberry Pi care acceptă Bluetooth, există un conflict între portul serial folosit de Bluetooth și cel folosit de portul UART Grove. Pentru a rezolva problema, urmează acești pași:

    1. Din terminalul VS Code, editează `/boot/config.txt` fișierul folosind `nano`, un editor de text integrat în terminal, cu următoarea comandă:

        ```sh
        sudo nano /boot/config.txt
        ```

        > Acest fișier nu poate fi editat în VS Code, deoarece trebuie să îl editezi folosind comanda `sudo` și permisiuni ridicate. VS Code nu rulează cu acest nivel de permisiuni.

    1. Use your cursor keys to navigate to the end of the file. then copy the code below and paste it on the end of the file:

        ```ini
        dtoverlay=pi3-miniuart-bt
        dtoverlay=pi3-disable-bt
        enable_uart=1
        ```

        Poți lipi textul folosind comenzile rapide obișnuite de la tastatură pentru dispozitivul tău (`Ctrl+v` pe Windows, Linux sau Raspberry Pi OS, `Cmd+v` pe macOS).

    1. Save this file and exit nano by pressing `Ctrl+x`. Press `y` when asked if you want to save the modified buffer, then press `enter` to confirm you want to overwrite `/boot/config.txt`.

        > If you make a mistake, you can exit without saving, then repeat these steps.

    1. Edit the `/boot/cmdline.txt` file in nano with the following command:

        ```sh
        sudo nano /boot/cmdline.txt
        ```

    1. Acest fișier conține mai multe perechi de chei/valori separate prin spații. Elimină toate perechile cheie/valoare pentru cheia `console`. Probabil vor arăta cam așa:

        ```output
        console=serial0,115200 console=tty1 
        ```

        Poți naviga la aceste intrări folosind tastele săgeți, apoi le poți șterge folosind tastele obișnuite `del` sau `backspace` .

        For example, if your original file looks like this:

        ```output
        console=serial0,115200 console=tty1 root=PARTUUID=058e2867-02 rootfstype=ext4 elevator=deadline fsck.repair=yes rootwait
        ```

        Noua versiune va fi:

        ```output
        root=PARTUUID=058e2867-02 rootfstype=ext4 elevator=deadline fsck.repair=yes rootwait
        ```

    1. Urmează pașii de mai sus pentru a salva acest fișier și a ieși din nano

    1. Reboot your Pi, then reconnect in VS Code once the Pi has rebooted.

1. Din terminal, creează un dosar nou în directorul `pi` principal al utilizatorului, numit `gps-sensor`. Creează în acest dosar un fișier numit `app.py`.

1. Deschide acest dosar în VS Code

1. Modulul GPS trimite date UART printr-un port serial. Instalează pachetul `pyserial` Pip pentru a comunica cu portul serial din codul Python:

    ```sh
    pip3 install pyserial
    ```

1. Adaugă următorul cod în fișierul `app.py` :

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

    Acest cod importă modulul `serial` din pachetul `pyserial` Pip. Apoi se conectează la portul `/dev/ttyAMA0` serial – aceasta este adresa portului serial pe care Grove Pi Base Hat îl folosește pentru portul său UART. Apoi șterge toate datele existente din această conexiune serială.

    Next a function called `print_gps_data` is defined that prints out the line passed to it to the console.

    Next the code loops forever, reading as many lines of text as it can from the serial port in each loop. It calls the `print_gps_data` function for each line.

    After all the data has been read, the loop sleeps for 1 second, then tries again.

1. Rulează acest cod. Vei vedea datele brute de la senzorul GPS, ceva de genul:

    ```output
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    $GPGSA,A,1,,,,,,,,,,,,,,,*1E
    $BDGSA,A,1,,,,,,,,,,,,,,,*0F
    $GPGSV,1,1,00*79
    $BDGSV,1,1,00*68
    ```

    > Dacă primești una dintre următoarele erori când oprești și repornești codul, adaugă un bloc `try - except` în bucla while.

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

> 💁 Poți găsi acest cod în dosarul [code-gps/pi](../../../../../3-transport/lessons/1-location-tracking/code-gps/pi) .

😀 Programul senzorului GPS a funcționat cu succes!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Declinare a responsabilității**:
Acest document a fost tradus folosind serviciul de traducere AI [Co-op Translator](https://github.com/Azure/co-op-translator). În timp ce ne străduim pentru acuratețe, vă rugăm să rețineți că traducerile automate pot conține erori sau inexactități. Documentul original în limba sa nativă trebuie considerat sursa autorizată. Pentru informații critice, se recomandă traducerea profesională realizată de un om. Nu ne asumăm responsabilitatea pentru eventualele neînțelegeri sau interpretări greșite care decurg din utilizarea acestei traduceri.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->