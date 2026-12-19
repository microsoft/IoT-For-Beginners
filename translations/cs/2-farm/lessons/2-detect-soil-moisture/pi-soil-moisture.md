# Měření vlhkosti půdy – Raspberry Pi

V této části lekce připojíte ke svému Raspberry Pi kapacitní snímač vlhkosti půdy a přečtete z něj naměřené hodnoty.

## Hardware

Raspberry Pi potřebuje kapacitní snímač vlhkosti půdy.

Senzor, který použijete, je [kapacitní snímač vlhkosti půdy](https://www.seeedstudio.com/Grove-Capacitive-Moisture-Sensor-Corrosion-Resistant.html), který měří vlhkost půdy zjišťováním její kapacity – vlastnosti, která se mění spolu s vlhkostí půdy. S rostoucí vlhkostí půdy napětí klesá.

Jde o analogový senzor, takže používá analogový pin a 10bitový ADC na Grove Base Hat připojeném k Pi, který převádí napětí na digitální signál v rozsahu 1–1 023. Ten se pak odesílá přes I<sup>2</sup>C prostřednictvím pinů GPIO na Pi.

### Připojení snímače vlhkosti půdy

Snímač vlhkosti půdy Grove lze připojit k Raspberry Pi.

#### Úkol – připojte snímač vlhkosti půdy

Připojte snímač vlhkosti půdy.

![Snímač vlhkosti půdy Grove](../../../../../translated_images/cs/grove-capacitive-soil-moisture-sensor.e7f0776cce30e78b.webp)

1. Zasuňte jeden konec kabelu Grove do konektoru na snímači vlhkosti půdy. Lze jej zasunout pouze jedním směrem.

1. Když je Raspberry Pi vypnuté, připojte druhý konec kabelu Grove k analogovému konektoru označenému **A0** na Grove Base Hat připojeném k Pi. Tento konektor je druhý zprava v řadě konektorů vedle pinů GPIO.

![Snímač vlhkosti půdy Grove připojený ke konektoru A0](../../../../../translated_images/cs/pi-soil-moisture-sensor.fdd7eb2393792cf6.webp)

1. Zasuňte snímač vlhkosti půdy do půdy. Je na něm vyznačená nejvyšší poloha – bílá čára napříč snímačem. Zasuňte snímač až po tuto čáru, ale nepřekračujte ji.

![Snímač vlhkosti půdy Grove v půdě](../../../../../translated_images/cs/soil-moisture-sensor-in-soil.bfad91002bda5e96.webp)

## Programování snímače vlhkosti půdy

Raspberry Pi lze nyní naprogramovat tak, aby používalo připojený snímač vlhkosti půdy.

### Úkol – naprogramujte snímač vlhkosti půdy

Naprogramujte zařízení.

1. Zapněte Pi a počkejte, až se spustí

1. Spusťte VS Code přímo na Pi nebo se připojte pomocí rozšíření Remote SSH.

    > ⚠️ V případě potřeby můžete nahlédnout do [pokynů k nastavení a spuštění VS Code v lekci 1 kurzu nightlight](../../../1-getting-started/lessons/1-introduction-to-iot/pi.md).

1. V terminálu vytvořte novou složku v `pi` domovském adresáři uživatele s názvem `soil-moisture-sensor`. V této složce vytvořte soubor s názvem `app.py`.

1. Otevřete tuto složku ve VS Code

1. Do souboru `app.py` přidejte následující kód pro import potřebných knihoven:

    ```python
    import time
    from grove.adc import ADC
    ```

    Příkaz `import time` importuje `time` modul, který se použije později v tomto úkolu.

    The `from grove.adc import ADC` statement imports the `ADC` from the Grove Python libraries. This library has code to interact with the analog to digital converter on the Pi base hat and read voltages from analog sensors.

1. Níže přidejte následující kód, kterým vytvoříte instanci třídy `ADC` :

    ```python
    adc = ADC()
    ```

1. Přidejte nekonečnou smyčku, která čte hodnoty z tohoto ADC na pinu A0 a zapisuje výsledek do konzole. Smyčka pak může mezi jednotlivými odečty čekat 10 sekund.

    ```python
    while True:
        soil_moisture = adc.read(0)
        print("Soil moisture:", soil_moisture)

        time.sleep(10)
    ```

1. Spusťte aplikaci Python. V konzoli se zobrazí naměřené hodnoty vlhkosti půdy. Přidejte do půdy trochu vody nebo vyjměte snímač z půdy a sledujte, jak se hodnota mění.

    ```output
    pi@raspberrypi:~/soil-moisture-sensor $ python3 app.py 
    Soil moisture: 615
    Soil moisture: 612
    Soil moisture: 498
    Soil moisture: 493
    Soil moisture: 490
    Soil Moisture: 388
    ```

    V ukázkovém výstupu výše vidíte, že po přidání vody napětí klesá.

> 💁 Tento kód najdete ve složce [code/pi](../../../../../2-farm/lessons/2-detect-soil-moisture/code/pi) adresáři.

😀 Program pro snímač vlhkosti půdy funguje správně!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Prohlášení o omezení odpovědnosti**:
Tento dokument byl přeložen pomocí AI překladatelské služby [Co-op Translator](https://github.com/Azure/co-op-translator). Přestože usilujeme o co největší přesnost, mějte prosím na paměti, že automatizované překlady mohou obsahovat chyby nebo nepřesnosti. Originální dokument v jeho mateřském jazyce by měl být považován za autoritativní zdroj. Pro kritické informace se doporučuje profesionální lidský překlad. Nejsme odpovědní za jakékoli nedorozumění nebo nesprávné interpretace vzniklé použitím tohoto překladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->