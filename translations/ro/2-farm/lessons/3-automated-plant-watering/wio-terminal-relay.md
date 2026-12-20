# Controlul unui releu - Wio Terminal

În această parte a lecției, vei adăuga un releu la Wio Terminal, pe lângă senzorul de umiditate a solului, și îl vei controla în funcție de nivelul de umiditate a solului.

## Hardware

Wio Terminal are nevoie de un releu.

Releul pe care îl vei folosi este un [releu Grove](https://www.seeedstudio.com/Grove-Relay.html), un releu normal deschis (ceea ce înseamnă că circuitul de ieșire este deschis sau deconectat atunci când nu se transmite niciun semnal către releu) și poate suporta circuite de ieșire de până la 250 V și 10 A.

Acesta este un actuator digital, deci se conectează la pinii digitali ai Wio Terminal. Portul analogic//digital combinat este deja utilizat de senzorul de umiditate a solului, așa că acesta se conectează la celălalt port, care este un port I<sub>2</sub>C și digital.

### Conectarea releului

Releul Grove poate fi conectat la portul digital al Wio Terminal.

#### Sarcină

Conectează releul.

![Un releu Grove](../../../../../translated_images/ro/grove-relay.d426958ca210fbd0.webp)

1. Introdu un capăt al unui cablu Grove în mufa releului. Poate fi introdus într-un singur sens.

1. Cu Wio Terminal deconectat de la computer sau de la altă sursă de alimentare, conectează celălalt capăt al cablului Grove la mufa Grove din partea stângă a Wio Terminal, privind ecranul. Lasă senzorul de umiditate a solului conectat la mufa din dreapta.

![Releul Grove conectat la mufa din stânga, iar senzorul de umiditate a solului conectat la mufa din dreapta](../../../../../translated_images/ro/wio-relay-and-soil-moisture-sensor.ed722202d42babe0.webp)

1. Introdu senzorul de umiditate a solului în sol, dacă nu ai făcut deja acest lucru în lecția anterioară.

## Programarea releului

Acum poți programa Wio Terminal să folosească releul conectat.

### Sarcină

Programează dispozitivul.

1. Deschide `soil-moisture-sensor` proiectul din lecția anterioară în VS Code, dacă nu este deja deschis. Vei adăuga la acest proiect.

2. Nu există o bibliotecă pentru acest actuator — este un actuator digital controlat printr-un semnal de nivel ridicat sau scăzut. Pentru a-l porni, trimiți un semnal de nivel ridicat pinului (3,3 V), iar pentru a-l opri trimiți un semnal de nivel scăzut (0 V). Poți face acest lucru folosind funcția Arduino încorporată [`digitalWrite`](https://www.arduino.cc/reference/en/language/functions/digital-io/digitalwrite/) . Începe prin a adăuga următoarele la sfârșitul funcției `setup` pentru a configura portul I<sub>2</sub>C/și digital combinat ca pin de ieșire, pentru a trimite o tensiune către releu:

    ```cpp
    pinMode(PIN_WIRE_SCL, OUTPUT);
    ```

    `PIN_WIRE_SCL` este numărul portului pentru portul I<sub>2</sub>C/și digital.

1. Pentru a testa dacă releul funcționează, adaugă următoarele la funcția `loop` , sub ultima `delay`:

    ```cpp
    digitalWrite(PIN_WIRE_SCL, HIGH);
    delay(500);
    digitalWrite(PIN_WIRE_SCL, LOW);
    ```

    Codul trimite un semnal de nivel HIGH pinului la care este conectat releul pentru a-l porni, apoi așteaptă 500 ms ((jumătate de secundă)), apoi trimite un semnal de nivel LOW pentru a opri releul.

1. Compilează codul și încarcă-l pe Wio Terminal.

1. După încărcare, releul se va porni și se va opri la fiecare 10 secunde, cu o pauză de o jumătate de secundă între pornire și oprire. Vei auzi releul făcând clic la pornire, apoi la oprire. Un LED de pe placa Grove se va aprinde când releul este pornit și se va stinge când releul este oprit.

    ![Releul pornindu-se și oprindu-se](../../../../../images/relay-turn-on-off.gif)

## Controlarea releului în funcție de umiditatea solului

Acum că releul funcționează, îl poți controla în funcție de valorile măsurate ale umidității solului.

### Sarcină

Controlează releul.

1. Șterge cele 3 linii de cod pe care le-ai adăugat pentru a testa releul. Înlocuiește-le cu următorul cod:

    ```cpp
    if (soil_moisture > 450)
    {
        Serial.println("Soil Moisture is too low, turning relay on.");
        digitalWrite(PIN_WIRE_SCL, HIGH);
    }
    else
    {
        Serial.println("Soil Moisture is ok, turning relay off.");
        digitalWrite(PIN_WIRE_SCL, LOW);
    }
    ```

    Acest cod verifică nivelul de umiditate a solului măsurat de senzor. Dacă acesta depășește 450, pornește releul și îl oprește când scade sub 450.

    > 💁 Remember the capacitive soil moisture sensor reads the lower the soil moisture level, the more moisture there is in the soil and vice versa.

1. Compilează codul și încarcă-l pe Wio Terminal.

1. Monitorizează dispozitivul prin intermediul monitorului serial. Vei vedea releul pornindu-se sau oprindu-se în funcție de nivelul de umiditate a solului. Încearcă în sol uscat, apoi adaugă apă.

    ```output
    Soil Moisture: 638
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 452
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 347
    Soil Moisture is ok, turning relay off.
    ```

> 💁 Poți găsi acest cod în dosarul [code-relay/wio-terminal](../../../../../2-farm/lessons/3-automated-plant-watering/code-relay/wio-terminal) .

😀 Programul în care senzorul de umiditate a solului controlează un releu a funcționat cu succes!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Declinare a responsabilității**:
Acest document a fost tradus folosind serviciul de traducere AI [Co-op Translator](https://github.com/Azure/co-op-translator). În timp ce ne străduim pentru acuratețe, vă rugăm să rețineți că traducerile automate pot conține erori sau inexactități. Documentul original în limba sa nativă trebuie considerat sursa autorizată. Pentru informații critice, se recomandă traducerea profesională realizată de un om. Nu ne asumăm responsabilitatea pentru eventualele neînțelegeri sau interpretări greșite care decurg din utilizarea acestei traduceri.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->