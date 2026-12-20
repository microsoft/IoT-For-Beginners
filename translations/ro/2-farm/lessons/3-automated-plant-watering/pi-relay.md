# Controlul unui releu - Raspberry Pi

În această parte a lecției, vei adăuga un releu la Raspberry Pi, pe lângă senzorul de umiditate a solului, și îl vei controla în funcție de nivelul de umiditate a solului.

## Hardware

Raspberry Pi are nevoie de un releu.

Releul pe care îl vei folosi este un [releu Grove](https://www.seeedstudio.com/Grove-Relay.html), un releu normal deschis (ceea ce înseamnă că circuitul de ieșire este deschis sau deconectat atunci când nu este trimis niciun semnal către releu) care poate gestiona circuite de ieșire de până la 250 V și 10 A.

Acesta este un actuator digital, deci se conectează la un pin digital de pe Grove Base Hat.

### Conectează releul

Releul Grove poate fi conectat la Raspberry Pi.

#### Sarcină

Conectează releul.

![Un releu Grove](../../../../../translated_images/ro/grove-relay.d426958ca210fbd0.webp)

1. Introdu un capăt al unui cablu Grove în mufa releului. Poate fi introdus într-un singur sens.

1. Cu Raspberry Pi oprit, conectează celălalt capăt al cablului Grove la mufa digitală marcată cu **D5** de pe Grove Base Hat atașat la Pi. Această mufă este a doua din stânga, pe rândul de mufe de lângă pinii GPIO. Lasă senzorul de umiditate a solului conectat la mufa **A0** .

![Releul Grove conectat la mufa D5, iar senzorul de umiditate a solului conectat la mufa A0](../../../../../translated_images/ro/pi-relay-and-soil-moisture-sensor.02f3198975b8c53e.webp)

1. Introdu senzorul de umiditate a solului în sol, dacă nu ai făcut deja acest lucru în lecția anterioară.

## Programează releul

Acum, Raspberry Pi poate fi programat să folosească releul conectat.

### Sarcină

Programează dispozitivul.

1. Pornește Pi și așteaptă să se inițializeze

1. Deschide `soil-moisture-sensor` proiectul din lecția anterioară în VS Code, dacă nu este deja deschis. Vei adăuga cod la acest proiect.

1. Adaugă următorul cod în fișierul `app.py` de mai jos de importurile existente:

    ```python
    from grove.grove_relay import GroveRelay
    ```

    Această instrucțiune importă `GroveRelay` din bibliotecile Python Grove, pentru a interacționa cu releul Grove.

1. Adaugă următorul cod sub declarația clasei `ADC` pentru a crea o instanță de `GroveRelay` :

    ```python
    relay = GroveRelay(5)
    ```

    Acest lucru creează un releu folosind pinul **D5**, pinul digital la care ai conectat releul.

1. Pentru a verifica dacă releul funcționează, adaugă următoarele în bucla `while True:` :

    ```python
    relay.on()
    time.sleep(.5)
    relay.off()
    ```

    Codul pornește releul, așteaptă 0,5 secunde, apoi îl oprește.

1. Rulează aplicația Python. Releul se va porni și se va opri la fiecare 10 secunde, cu o pauză de o jumătate de secundă între pornire și oprire. Vei auzi releul făcând clic când se pornește și apoi când se oprește. Un LED de pe placa Grove se va aprinde când releul este pornit, apoi se va stinge când releul este oprit.

    ![Releul se pornește și se oprește](../../../../../images/relay-turn-on-off.gif)

## Controlează releul în funcție de umiditatea solului

Acum că releul funcționează, acesta poate fi controlat ca răspuns la valorile măsurate ale umidității solului.

### Sarcină

Controlează releul.

1. Șterge cele 3 linii de cod pe care le-ai adăugat pentru a testa releul. Înlocuiește-le cu următorul cod:

    ```python
    if soil_moisture > 450:
        print("Soil Moisture is too low, turning relay on.")
        relay.on()
    else:
        print("Soil Moisture is ok, turning relay off.")
        relay.off()
    ```

    Acest cod verifică nivelul de umiditate a solului măsurat de senzor. Dacă valoarea depășește 450, pornește releul, iar când scade sub 450, îl oprește.

    > 💁 Remember the capacitive soil moisture sensor reads the lower the soil moisture level, the more moisture there is in the soil and vice versa.

1. Rulează aplicația Python. Vei vedea că releul se pornește sau se oprește în funcție de nivelul de umiditate a solului. Încearcă în sol uscat, apoi adaugă apă.

    ```output
    Soil Moisture: 638
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 452
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 347
    Soil Moisture is ok, turning relay off.
    ```

> 💁 Poți găsi acest cod în folderul [code-relay/pi](../../../../../2-farm/lessons/3-automated-plant-watering/code-relay/pi) .

😀 Programul în care senzorul de umiditate a solului controlează un releu a funcționat cu succes!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Declinare a responsabilității**:
Acest document a fost tradus folosind serviciul de traducere AI [Co-op Translator](https://github.com/Azure/co-op-translator). În timp ce ne străduim pentru acuratețe, vă rugăm să rețineți că traducerile automate pot conține erori sau inexactități. Documentul original în limba sa nativă trebuie considerat sursa autorizată. Pentru informații critice, se recomandă traducerea profesională realizată de un om. Nu ne asumăm responsabilitatea pentru eventualele neînțelegeri sau interpretări greșite care decurg din utilizarea acestei traduceri.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->