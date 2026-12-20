# సామీప్యాన్ని గుర్తించండి - Raspberry Pi

ఈ పాఠంలోని ఈ భాగంలో, మీరు మీ Raspberry Piకి సామీప్య సెన్సార్‌ను జోడించి, దాని నుంచి దూరాన్ని చదువుతారు.

## హార్డ్‌వేర్

Raspberry Piకి సామీప్య సెన్సార్ అవసరం.

మీరు ఉపయోగించబోయే సెన్సార్ [Grove Time of Flight దూర సెన్సార్](https://www.seeedstudio.com/Grove-Time-of-Flight-Distance-Sensor-VL53L0X.html). ఈ సెన్సార్ దూరాన్ని గుర్తించడానికి లేజర్ రేంజింగ్ మాడ్యూల్‌ను ఉపయోగిస్తుంది. దీని పరిధి 10mm నుంచి 2000mm వరకు ఉంటుంది (1cm - 2m), ఈ పరిధిలోని విలువలను చాలా ఖచ్చితంగా నివేదిస్తుంది. అయితే 1000mm కంటే ఎక్కువ దూరాలకు 8109mm అని నివేదిస్తుంది.

లేజర్ రేంజ్‌ఫైండర్ సెన్సార్ వెనుకవైపు, Grove సాకెట్‌కు ఎదురుగా ఉంటుంది.

ఇది ఒక I<sup>2</sup>C సెన్సార్.

### Time of Flight సెన్సార్‌ను కనెక్ట్ చేయండి

Grove Time of Flight సెన్సార్‌ను Raspberry Piకి కనెక్ట్ చేయవచ్చు.

#### పని - Time of Flight సెన్సార్‌ను కనెక్ట్ చేయండి

Time of Flight సెన్సార్‌ను కనెక్ట్ చేయండి.

![Grove Time of Flight సెన్సార్](../../../../../translated_images/te/grove-time-of-flight-sensor.d82ff2165bfded9f.webp)

1. Grove కేబుల్ యొక్క ఒక చివరను Time of Flight సెన్సార్‌లోని సాకెట్‌కు జోడించండి. అది ఒక దిశలో మాత్రమే సరిపోతుంది.

1. Raspberry Piకి విద్యుత్ సరఫరా ఆపివేసి, Grove కేబుల్ యొక్క మరో చివరను ఈ I<sup>2</sup>C సాకెట్లలో ఒకదానికి కనెక్ట్ చేయండి; వాటిపై **I<sup>2</sup>C** అని గుర్తు ఉంటుంది. ఇవి Piకి అమర్చిన Grove Base hatలో కింది వరుసలో, GPI పిన్‌లకు ఎదురుగా మరియు కెమెరా కేబుల్ స్లాట్ పక్కన ఉంటాయి.

![I squared C సాకెట్‌కు కనెక్ట్ చేసిన Grove Time of Flight సెన్సార్](../../../../../translated_images/te/pi-time-of-flight-sensor.58c8dc04eb3bfb57.webp)

## Time of Flight సెన్సార్‌ను ప్రోగ్రామ్ చేయండి

ఇప్పుడు జోడించిన Time of Flight సెన్సార్‌ను ఉపయోగించేలా Raspberry Piని ప్రోగ్రామ్ చేయవచ్చు.

### పని - Time of Flight సెన్సార్‌ను ప్రోగ్రామ్ చేయండి

పరికరాన్ని ప్రోగ్రామ్ చేయండి.

1. Piకి విద్యుత్ సరఫరా చేసి, అది బూట్ అయ్యేవరకు వేచి ఉండండి.

1. తెరవండి `fruit-quality-detector` కోడ్‌ను VS Codeలో; Piలో నేరుగా తెరవవచ్చు లేదా Remote SSH ఎక్స్‌టెన్షన్ ద్వారా కనెక్ట్ కావచ్చు.

1. VL53L0X Time-of-Flight దూర సెన్సార్‌తో పనిచేసే Python ప్యాకేజీ అయిన rpi-vl53l0x Pip ప్యాకేజీని ఇన్‌స్టాల్ చేయండి. ఈ pip ఆదేశాన్ని ఉపయోగించి దాన్ని ఇన్‌స్టాల్ చేయండి

    ```sh
    pip install rpi-vl53l0x
    ```

1. ఈ ప్రాజెక్ట్‌లో ఈ పేరుతో కొత్త ఫైల్‌ను సృష్టించండి: `distance-sensor.py`.

    > 💁 అనేక IoT పరికరాలను అనుకరించడానికి సులభమైన మార్గం ఏమిటంటే, ప్రతి పరికరానికి వేరే Python ఫైల్‌ను ఉపయోగించి, వాటిని ఒకేసారి అమలు చేయడం.

1. ఈ ఫైల్‌కు కింది కోడ్‌ను జోడించండి:

    ```python
    import time
    
    from grove.i2c import Bus
    from rpi_vl53l0x.vl53l0x import VL53L0X
    ```

    ఇది Grove I<sup>2</sup>C బస్ లైబ్రరీని, అలాగే Grove Time of Flight సెన్సార్‌లోని ప్రధాన సెన్సార్ హార్డ్‌వేర్ కోసం ఒక సెన్సార్ లైబ్రరీని దిగుమతి చేస్తుంది.

1. దీని కింద, సెన్సార్‌ను ఉపయోగించడానికి కింది కోడ్‌ను జోడించండి:

    ```python
    distance_sensor = VL53L0X(bus = Bus().bus)
    distance_sensor.begin()    
    ```

    ఈ కోడ్ Grove I<sup>2</sup>C బస్‌ను ఉపయోగించి దూర సెన్సార్‌ను ప్రకటించి, ఆపై సెన్సార్‌ను ప్రారంభిస్తుంది.

1. చివరగా, దూరాలను చదవడానికి నిరంతర లూప్‌ను జోడించండి:

    ```python
    while True:
        distance_sensor.wait_ready()
        print(f'Distance = {distance_sensor.get_distance()} mm')
        time.sleep(1)
    ```

    ఈ కోడ్ సెన్సార్ నుంచి చదవడానికి విలువ సిద్ధమయ్యే వరకు వేచి ఉండి, ఆపై దాన్ని కన్సోల్‌లో ముద్రిస్తుంది.

1. ఈ కోడ్‌ను అమలు చేయండి.

    > 💁 ఈ ఫైల్ పేరు `distance-sensor.py`! దీన్ని Python ద్వారా అమలు చేయండి; అయితే ఈ విధంగా కాదు `app.py`.

1. కన్సోల్‌లో దూర కొలతలు కనిపిస్తాయి. వస్తువులను సెన్సార్‌కు దగ్గరగా ఉంచితే, దూర కొలత ఇలా కనిపిస్తుంది:

    ```output
    pi@raspberrypi:~/fruit-quality-detector $ python3 distance_sensor.py 
    Distance = 29 mm
    Distance = 28 mm
    Distance = 30 mm
    Distance = 151 mm
    ```

    రేంజ్‌ఫైండర్ సెన్సార్ వెనుకవైపు ఉంటుంది. కాబట్టి దూరాన్ని కొలిచేటప్పుడు సరైన వైపును ఉపయోగిస్తున్నారని నిర్ధారించుకోండి.

    ![The rangefinder on the back of the time of flight sensor pointing at a banana](../../../../../translated_images/te/time-of-flight-banana.079921ad8b1496e4.webp)

> 💁 ఈ కోడ్‌ను మీరు [code-proximity/pi](../../../../../4-manufacturing/lessons/4-trigger-fruit-detector/code-proximity/pi) ఫోల్డర్‌లో కనుగొనవచ్చు.

😀 మీ సామీప్య సెన్సార్ ప్రోగ్రామ్ విజయవంతమైంది!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**అస్వీకరణ**:
ఈ పత్రం AI అనువాద సేవ [Co-op Translator](https://github.com/Azure/co-op-translator) ఉపయోగించి అనువదించబడింది. మేము ఖచ్చితత్వానికి ప్రయత్నిస్తున్నప్పటికీ, ఆటోమేటెడ్ అనువాదాలు తప్పులు లేదా అసమగ్రతలను కలిగి ఉండవచ్చు. దాని స్వదేశ భాషలో ఉన్న అసలు పత్రాన్ని అధికారం కలిగిన మూలంగా పరిగణించాలి. కీలకమైన సమాచారం కోసం, ప్రొఫెషనల్ మానవ అనువాదాన్ని సిఫారసు చేస్తాము. ఈ అనువాదం ఉపయోగం వల్ల కలిగే ఏవైనా అపార్థాలు లేదా తప్పుదారులు కోసం మేము బాధ్యత వహించము.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->