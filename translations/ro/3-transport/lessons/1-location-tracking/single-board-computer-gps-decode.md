# Decodarea datelor GPS - Hardware IoT virtual și Raspberry Pi

În această parte a lecției, veți decodifica mesajele NMEA citite de senzorul GPS de către Raspberry Pi sau dispozitivul IoT virtual și veți extrage latitudinea și longitudinea.

## Decodarea datelor GPS

După ce datele NMEA brute au fost citite de la portul serial, acestea pot fi decodificate folosind o bibliotecă NMEA cu sursă deschisă.

### Sarcină - decodarea datelor GPS

Programați dispozitivul să decodifice datele GPS.

1. Deschideți proiectul `gps-sensor` aplicației, dacă nu este deja deschis

1. Instalați pachetul `pynmea2` Pip. Acest pachet conține cod pentru decodificarea mesajelor NMEA.

    ```sh
    pip3 install pynmea2
    ```

1. Adăugați următorul cod la importurile din fișierul `app.py` pentru a importa modulul `pynmea2` :

    ```python
    import pynmea2
    ```

1. Înlocuiți conținutul funcției `print_gps_data` cu următoarele:

    ```python
    msg = pynmea2.parse(line)
    if msg.sentence_type == 'GGA':
        lat = pynmea2.dm_to_sd(msg.lat)
        lon = pynmea2.dm_to_sd(msg.lon)

        if msg.lat_dir == 'S':
            lat = lat * -1

        if msg.lon_dir == 'W':
            lon = lon * -1

        print(f'{lat},{lon} - from {msg.num_sats} satellites')
    ```

    Acest cod va folosi biblioteca `pynmea2` pentru a analiza linia citită de la portul serial UART.

    If the sentence type of the message is `GGA`, then this is a position fix message, and is processed. The latitude and longitude values are read from the message and converted to decimal degrees from the NMEA `(d)ddmm.mmmm` format.  The `dm_to_sd` function does this conversion.

    The direction of the latitude is then checked, and if the latitude is south, then the value is converted to a negative number. Same with the longitude, if it is west then it is converted to a negative number.

    Finally the coordinates are printed to the console, along with the number of satellites used to get the location.

1. Rulați codul. Dacă folosiți un dispozitiv IoT virtual, asigurați-vă că aplicația CounterFit rulează și că sunt trimise datele GPS.

    ```output
    pi@raspberrypi:~/gps-sensor $ python3 app.py 
    47.6423109,-122.1390293 - from 3 satellites
    ```

> 💁 Puteți găsi acest cod în folderul [code-gps-decode/virtual-device](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/virtual-device) folder, sau folderul [code-gps-decode/pi](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/pi) folder.

😀 Programul senzorului GPS, cu decodificarea datelor, a funcționat cu succes!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Declinare a responsabilității**:
Acest document a fost tradus folosind serviciul de traducere AI [Co-op Translator](https://github.com/Azure/co-op-translator). În timp ce ne străduim pentru acuratețe, vă rugăm să rețineți că traducerile automate pot conține erori sau inexactități. Documentul original în limba sa nativă trebuie considerat sursa autorizată. Pentru informații critice, se recomandă traducerea profesională realizată de un om. Nu ne asumăm responsabilitatea pentru eventualele neînțelegeri sau interpretări greșite care decurg din utilizarea acestei traduceri.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->