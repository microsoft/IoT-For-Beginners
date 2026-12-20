# GPS డేటాను చదవడం - Raspberry Pi

ఈ పాఠంలోని ఈ భాగంలో, మీరు మీ Raspberry Piకి GPS సెన్సర్‌ను జోడించి, దాని నుంచి విలువలను చదువుతారు.

## హార్డ్‌వేర్

Raspberry Piకి GPS సెన్సర్ అవసరం.

మీరు ఉపయోగించబోయే సెన్సర్ [Grove GPS Air530 సెన్సర్](https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html). ఈ సెన్సర్ వేగంగా, ఖచ్చితంగా స్థానాన్ని నిర్ధారించేందుకు అనేక GPS వ్యవస్థలకు అనుసంధానమవుతుంది. ఈ సెన్సర్‌లో 2 భాగాలు ఉంటాయి - సెన్సర్‌లోని ప్రధాన ఎలక్ట్రానిక్స్, అలాగే ఉపగ్రహాల నుంచి రేడియో తరంగాలను అందుకునేందుకు సన్నని వైర్‌తో అనుసంధానించిన బాహ్య యాంటెన్నా.

ఇది UART సెన్సర్, కాబట్టి GPS డేటాను UART ద్వారా పంపుతుంది.

## GPS సెన్సర్‌ను అనుసంధానించండి

Grove GPS సెన్సర్‌ను Raspberry Piకి అనుసంధానించవచ్చు.

### పని - GPS సెన్సర్‌ను అనుసంధానించండి

GPS సెన్సర్‌ను అనుసంధానించండి.

![ఒక Grove GPS సెన్సర్](../../../../../translated_images/te/grove-gps-sensor.247943bf69b03f0d.webp)

1. Grove కేబుల్‌ యొక్క ఒక చివరను GPS సెన్సర్‌లోని సాకెట్‌లోకి చొప్పించండి. అది ఒక దిశలో మాత్రమే లోపలికి వెళ్తుంది.

1. Raspberry Piకి విద్యుత్ సరఫరా ఆపివేసి, Grove కేబుల్‌ యొక్క మరొక చివరను ఇలా గుర్తించబడిన UART సాకెట్‌కు అనుసంధానించండి **UART** Piకి అమర్చిన Grove Base Hatపై. ఈ సాకెట్ మధ్య వరుసలో, SD Card స్లాట్‌కు దగ్గరగా ఉండే వైపున, USB పోర్ట్‌లు మరియు ఈథర్నెట్ సాకెట్‌కు అవతలి చివరలో ఉంటుంది.

    ![UART సాకెట్‌కు అనుసంధానించిన Grove GPS సెన్సర్](../../../../../translated_images/te/pi-gps-sensor.1f99ee2b2f652891.webp)

1. జోడించిన యాంటెన్నాకు ఆకాశం కనిపించేలా GPS సెన్సర్‌ను ఉంచండి - వీలైతే తెరిచిన కిటికీ పక్కన లేదా బయట ఉంచండి. యాంటెన్నాకు అడ్డుగా ఏమీ లేకపోతే స్పష్టమైన సిగ్నల్‌ను పొందడం సులభం.

## GPS సెన్సర్‌కు ప్రోగ్రామ్ రాయండి

ఇప్పుడు Raspberry Piకి అనుసంధానించిన GPS సెన్సర్‌ను ఉపయోగించేలా ప్రోగ్రామ్ రాయవచ్చు.

### పని - GPS సెన్సర్‌కు ప్రోగ్రామ్ రాయండి

పరికరానికి ప్రోగ్రామ్ రాయండి.

1. Piకి విద్యుత్ సరఫరా చేసి, అది బూట్ అయ్యే వరకు వేచి ఉండండి

1. GPS సెన్సర్‌లో 2 LEDలు ఉంటాయి - డేటా ప్రసారం అవుతున్నప్పుడు మెరిసే నీలం LED, ఉపగ్రహాల నుంచి డేటా అందుతున్నప్పుడు ప్రతి సెకనుకు మెరిసే ఆకుపచ్చ LED. Piకి విద్యుత్ సరఫరా చేసినప్పుడు నీలం LED మెరుస్తోందని నిర్ధారించుకోండి. కొన్ని నిమిషాల తర్వాత ఆకుపచ్చ LED మెరుస్తుంది - అలా జరగకపోతే, యాంటెన్నా స్థానాన్ని మార్చాల్సి రావచ్చు.

1. Piలోనే VS Codeను ప్రారంభించండి లేదా Remote SSH extension ద్వారా కనెక్ట్ అవ్వండి.

    > ⚠️ అవసరమైతే, [VS Codeను సెటప్ చేసి ప్రారంభించే సూచనల కోసం పాఠం 1ను చూడండి](../../../1-getting-started/lessons/1-introduction-to-iot/pi.md).

1. Bluetoothకు మద్దతు ఇచ్చే Raspberry Pi యొక్క కొత్త సంచికల్లో, Bluetooth ఉపయోగించే సీరియల్ పోర్ట్‌కు, Grove UART పోర్ట్ ఉపయోగించే పోర్ట్‌కు మధ్య విరోధం ఉంటుంది. దీన్ని పరిష్కరించడానికి, ఈ క్రింది విధంగా చేయండి:

    1. VS Code టెర్మినల్ నుంచి, ఈ ఆదేశంతో `/boot/config.txt` ఫైల్‌ను `nano`అంతర్నిర్మిత టెర్మినల్ టెక్స్ట్ ఎడిటర్‌ను ఉపయోగించి సవరించండి:

        ```sh
        sudo nano /boot/config.txt
        ```

        > ఈ ఫైల్‌ను VS Codeలో సవరించలేరు, ఎందుకంటే దీన్ని `sudo` అనుమతులతో, అంటే అధిక స్థాయి అనుమతితో సవరించాలి. VS Codeకు ఈ అనుమతి ఉండదు.

    1. Use your cursor keys to navigate to the end of the file. then copy the code below and paste it on the end of the file:

        ```ini
        dtoverlay=pi3-miniuart-bt
        dtoverlay=pi3-disable-bt
        enable_uart=1
        ```

        మీ పరికరానికి సాధారణ కీబోర్డ్ షార్ట్‌కట్‌లను ఉపయోగించి పేస్ట్ చేయవచ్చు (`Ctrl+v` Windows, Linux లేదా Raspberry Pi OSలో, `Cmd+v` macOSలో).

    1. Save this file and exit nano by pressing `Ctrl+x`. Press `y` when asked if you want to save the modified buffer, then press `enter` to confirm you want to overwrite `/boot/config.txt`.

        > If you make a mistake, you can exit without saving, then repeat these steps.

    1. Edit the `/boot/cmdline.txt` file in nano with the following command:

        ```sh
        sudo nano /boot/cmdline.txt
        ```

    1. ఈ ఫైల్‌లో అనేక కీ/విలువ జతలు ఖాళీలతో వేరు చేయబడి ఉంటాయి. ఏవైనా కీ/విలువ జతలను `console`కి సంబంధించినవి తొలగించండి. అవి బహుశా ఇలా కనిపిస్తాయి:

        ```output
        console=serial0,115200 console=tty1 
        ```

        కర్సర్ కీలను ఉపయోగించి ఈ ఎంట్రీల వద్దకు వెళ్లి, సాధారణ `del` లేదా `backspace` కీలను ఉపయోగించి తొలగించవచ్చు.

        For example, if your original file looks like this:

        ```output
        console=serial0,115200 console=tty1 root=PARTUUID=058e2867-02 rootfstype=ext4 elevator=deadline fsck.repair=yes rootwait
        ```

        కొత్త సంచిక ఇలా ఉంటుంది:

        ```output
        root=PARTUUID=058e2867-02 rootfstype=ext4 elevator=deadline fsck.repair=yes rootwait
        ```

    1. ఈ ఫైల్‌ను సేవ్ చేసి nano నుంచి నిష్క్రమించడానికి పైన తెలిపిన దశలను అనుసరించండి

    1. Reboot your Pi, then reconnect in VS Code once the Pi has rebooted.

1. టెర్మినల్ నుంచి, `pi` యూజర్ హోమ్ డైరెక్టరీలో `gps-sensor`అనే కొత్త ఫోల్డర్‌ను సృష్టించండి. ఈ ఫోల్డర్‌లో `app.py`.

1. అనే ఫైల్‌ను సృష్టించండి

1. GPS మాడ్యూల్ సీరియల్ పోర్ట్ ద్వారా UART డేటాను పంపుతుంది. మీ Python కోడ్ నుంచి సీరియల్ పోర్ట్‌తో కమ్యూనికేట్ చేయడానికి `pyserial` Pip ప్యాకేజీని ఇన్‌స్టాల్ చేయండి:

    ```sh
    pip3 install pyserial
    ```

1. క్రింది కోడ్‌ను మీ `app.py` ఫైల్‌కు జోడించండి:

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

    ఈ కోడ్ `serial` మాడ్యూల్‌ను `pyserial` Pip ప్యాకేజీ నుంచి దిగుమతి చేసుకుంటుంది. ఆ తర్వాత `/dev/ttyAMA0` సీరియల్ పోర్ట్‌కు కనెక్ట్ అవుతుంది - Grove Pi Base Hatలోని UART పోర్ట్ ఉపయోగించే సీరియల్ పోర్ట్ చిరునామా ఇది. ఆపై ఈ సీరియల్ కనెక్షన్‌లో ఉన్న పాత డేటాను తొలగిస్తుంది.

    Next a function called `print_gps_data` is defined that prints out the line passed to it to the console.

    Next the code loops forever, reading as many lines of text as it can from the serial port in each loop. It calls the `print_gps_data` function for each line.

    After all the data has been read, the loop sleeps for 1 second, then tries again.

1. ఈ కోడ్‌ను అమలు చేయండి. GPS సెన్సర్ నుంచి ఈ క్రింది విధంగా ముడి అవుట్‌పుట్ కనిపిస్తుంది:

    ```output
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    $GPGSA,A,1,,,,,,,,,,,,,,,*1E
    $BDGSA,A,1,,,,,,,,,,,,,,,*0F
    $GPGSV,1,1,00*79
    $BDGSV,1,1,00*68
    ```

    > మీ కోడ్‌ను ఆపి మళ్లీ ప్రారంభించేటప్పుడు ఈ క్రింది లోపాల్లో ఏదైనా వస్తే, మీ while లూప్‌కు ఒక `try - except` బ్లాక్‌ను జోడించండి.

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

> 💁 ఈ కోడ్‌ను [code-gps/pi](../../../../../3-transport/lessons/1-location-tracking/code-gps/pi) ఫోల్డర్‌లో కనుగొనవచ్చు.

😀 మీ GPS సెన్సర్ ప్రోగ్రామ్ విజయవంతంగా పనిచేసింది!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**అస్వీకరణ**:
ఈ పత్రం AI అనువాద సేవ [Co-op Translator](https://github.com/Azure/co-op-translator) ఉపయోగించి అనువదించబడింది. మేము ఖచ్చితత్వానికి ప్రయత్నిస్తున్నప్పటికీ, ఆటోమేటెడ్ అనువాదాలు తప్పులు లేదా అసమగ్రతలను కలిగి ఉండవచ్చు. దాని స్వదేశ భాషలో ఉన్న అసలు పత్రాన్ని అధికారం కలిగిన మూలంగా పరిగణించాలి. కీలకమైన సమాచారం కోసం, ప్రొఫెషనల్ మానవ అనువాదాన్ని సిఫారసు చేస్తాము. ఈ అనువాదం ఉపయోగం వల్ల కలిగే ఏవైనా అపార్థాలు లేదా తప్పుదారులు కోసం మేము బాధ్యత వహించము.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->