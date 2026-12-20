# Wio Terminal

ది [Seeed Studios వారి Wio Terminal](https://www.seeedstudio.com/Wio-Terminal-p-4509.html) WiFi మరియు కొన్ని సెన్సర్లు, యాక్చుయేటర్లు అంతర్నిర్మితంగా ఉన్న, అలాగే [Grove](https://www.seeedstudio.com/category/Grove-c-1003.html).

![Seeed Studios వారి Wio Terminal](../../../../../translated_images/te/wio-terminal.b8299ee16587db9a.webp)

## సెటప్

మీ Wio Terminalను ఉపయోగించడానికి, మీ కంప్యూటర్‌లో కొన్ని ఉచిత సాఫ్ట్‌వేర్‌లను ఇన్‌స్టాల్ చేయాలి. WiFiకి కనెక్ట్ చేయడానికి ముందు Wio Terminal ఫర్మ్‌వేర్‌ను కూడా అప్‌డేట్ చేయాలి.

### పని - సెటప్

అవసరమైన సాఫ్ట్‌వేర్‌ను ఇన్‌స్టాల్ చేసి, ఫర్మ్‌వేర్‌ను అప్‌డేట్ చేయండి.

1. Visual Studio Codeను ఇన్‌స్టాల్ చేయండి (VS Code). మీ పరికర కోడ్‌ను C/C++లో రాయడానికి మీరు ఉపయోగించే ఎడిటర్ ఇది. VS Codeను ఇన్‌స్టాల్ చేసే సూచనల కోసం [VS Code డాక్యుమెంటేషన్‌ను](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) చూడండి.

    > 💁 Arduino అభివృద్ధి కోసం మరో ప్రసిద్ధ IDE [Arduino IDE](https://www.arduino.cc/en/software). మీకు ఈ సాధనం ఇప్పటికే పరిచయమైతే, VS Code మరియు PlatformIOకు బదులుగా దీన్ని ఉపయోగించవచ్చు; అయితే పాఠాల్లో VS Code ఉపయోగించే సూచనలు ఇవ్వబడతాయి.

1. VS Code PlatformIO ఎక్స్‌టెన్షన్‌ను ఇన్‌స్టాల్ చేయండి. ఇది మైక్రోకంట్రోలర్‌లను C/C++లో ప్రోగ్రామ్ చేయడానికి మద్దతు ఇచ్చే VS Code ఎక్స్‌టెన్షన్. ఈ ఎక్స్‌టెన్షన్‌ను VS Codeలో ఇన్‌స్టాల్ చేసే సూచనల కోసం [PlatformIO ఎక్స్‌టెన్షన్ డాక్యుమెంటేషన్‌ను](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=platformio.platformio-ide) చూడండి. C మరియు C++ కోడ్‌తో పనిచేయడానికి ఈ ఎక్స్‌టెన్షన్‌కు Microsoft C/C++ ఎక్స్‌టెన్షన్ అవసరం; C/C++ ఎక్స్‌టెన్షన్‌ను PlatformIOను ఇన్‌స్టాల్ చేసినప్పుడు స్వయంచాలకంగా ఇన్‌స్టాల్ చేస్తుంది.

1. మీ Wio Terminalను మీ కంప్యూటర్‌కు కనెక్ట్ చేయండి. Wio Terminal దిగువన USB-C పోర్ట్ ఉంటుంది; దాన్ని మీ కంప్యూటర్‌లోని USB పోర్ట్‌కు కనెక్ట్ చేయాలి. Wio Terminalతో USB-C నుంచి USB-A కేబుల్ వస్తుంది, కానీ మీ కంప్యూటర్‌లో USB-C పోర్ట్‌లు మాత్రమే ఉంటే, మీకు USB-C కేబుల్ లేదా USB-A నుంచి USB-C అడాప్టర్ అవసరం.

1. లోని సూచనలను అనుసరించండి [Wio Terminal Wiki WiFi Overview డాక్యుమెంటేషన్](https://wiki.seeedstudio.com/Wio-Terminal-Network-Overview/) మీ Wio Terminalను సెటప్ చేసి, ఫర్మ్‌వేర్‌ను అప్‌డేట్ చేయడానికి.

## హలో వరల్డ్

కొత్త ప్రోగ్రామింగ్ భాష లేదా సాంకేతికతను నేర్చుకోవడం ప్రారంభించినప్పుడు, సాధారణంగా 'హలో వరల్డ్' అప్లికేషన్‌ను రూపొందిస్తారు - అంటే, ఇలాంటి వచనాన్ని చూపించే చిన్న అప్లికేషన్ `"Hello World"` అన్ని సాధనాలు సరిగ్గా కాన్ఫిగర్ అయ్యాయని చూపించడానికి.

Wio Terminal కోసం Hello World యాప్, మైక్రోకంట్రోలర్ అభివృద్ధి కోసం Visual Studio Code సరిగ్గా PlatformIOతో ఇన్‌స్టాల్ చేసి సెటప్ చేశారో లేదో నిర్ధారిస్తుంది.

### PlatformIO ప్రాజెక్ట్‌ను సృష్టించండి

Wio Terminal కోసం కాన్ఫిగర్ చేసిన PlatformIOని ఉపయోగించి కొత్త ప్రాజెక్ట్‌ను సృష్టించడం మొదటి దశ.

#### పని - PlatformIO ప్రాజెక్ట్‌ను సృష్టించండి

PlatformIO ప్రాజెక్ట్‌ను సృష్టించండి.

1. Wio Terminalను మీ కంప్యూటర్‌కు కనెక్ట్ చేయండి

1. VS Codeను ప్రారంభించండి

1. PlatformIO చిహ్నం పక్కనున్న మెను బార్‌లో ఉంటుంది:

    ![Platform IO మెను ఎంపిక](../../../../../translated_images/te/vscode-platformio-menu.297be26b9733e5c4.webp)

    ఈ మెను అంశాన్ని ఎంచుకుని, ఆపై *PIO Home -> Open*

    ![Platform IO తెరవడానికి సంబంధించిన ఎంపిక](../../../../../translated_images/te/vscode-platformio-home-open.3f9a41bfd3f4da1c.webp)

1. స్వాగత స్క్రీన్‌లో **+ New Project** బటన్‌ను ఎంచుకోండి

    ![కొత్త ప్రాజెక్ట్ బటన్](../../../../../translated_images/te/vscode-platformio-welcome-new-button.ba6fc8a4c7b78cc8.webp)

1. Project Wizardలో ప్రాజెక్ట్‌ను *కాన్ఫిగర్ చేయండి*:

    1. మీ ప్రాజెక్ట్‌కు పేరు పెట్టండి `nightlight`

    1. కింద ఉన్న *Board* డ్రాప్‌డౌన్‌లో బోర్డులను ఫిల్టర్ చేయడానికి `WIO` అని టైప్ చేసి, *Seeeduino Wio Terminal*

    1. ఎంచుకోండి. *Frameworkను* అలాగే *Arduinoగా*

    1. ఉంచండి. *Use default location* చెక్‌బాక్స్‌ను అలాగే ఎంచి ఉంచండి లేదా దాన్ని అన్‌చెక్ చేసి మీ ప్రాజెక్ట్ కోసం ఒక స్థానాన్ని ఎంచుకోండి

    1. Finish **బటన్‌ను** ఎంచుకోండి

    ![పూర్తయిన ప్రాజెక్ట్ విజార్డ్](../../../../../translated_images/te/vscode-platformio-nightlight-project-wizard.5c64db4da6037420.webp)

    Wio Terminal కోసం కోడ్‌ను కంపైల్ చేయడానికి అవసరమైన భాగాలను PlatformIO డౌన్‌లోడ్ చేసి, మీ ప్రాజెక్ట్‌ను సృష్టిస్తుంది. దీనికి కొన్ని నిమిషాలు పట్టవచ్చు.

### PlatformIO ప్రాజెక్ట్‌ను పరిశీలించండి

PlatformIO విజార్డ్ సృష్టించిన అనేక ఫైళ్లు, ఫోల్డర్‌లను VS Code ఎక్స్‌ప్లోరర్ చూపిస్తుంది.

#### ఫోల్డర్‌లు

* `.pio` - ఈ ఫోల్డర్‌లో లైబ్రరీలు లేదా కంపైల్ చేసిన కోడ్ వంటి PlatformIOకి అవసరమైన తాత్కాలిక డేటా ఉంటుంది. దీన్ని తొలగిస్తే ఇది స్వయంచాలకంగా మళ్లీ సృష్టించబడుతుంది. GitHub వంటి సైట్‌లలో మీ ప్రాజెక్ట్‌ను పంచుకుంటే, దీన్ని సోర్స్ కోడ్ కంట్రోల్‌కు జోడించాల్సిన అవసరం లేదు.
* `.vscode` - ఈ ఫోల్డర్‌లో PlatformIO మరియు VS Code ఉపయోగించే కాన్ఫిగరేషన్ ఉంటుంది. దీన్ని తొలగిస్తే ఇది స్వయంచాలకంగా మళ్లీ సృష్టించబడుతుంది. GitHub వంటి సైట్‌లలో మీ ప్రాజెక్ట్‌ను పంచుకుంటే, దీన్ని సోర్స్ కోడ్ కంట్రోల్‌కు జోడించాల్సిన అవసరం లేదు.
* `include` - మీ కోడ్‌కు అదనపు లైబ్రరీలను జోడించినప్పుడు అవసరమయ్యే బాహ్య హెడర్ ఫైళ్ల కోసం ఈ ఫోల్డర్ ఉంటుంది. ఈ పాఠాల్లో మీరు ఈ ఫోల్డర్‌ను ఉపయోగించరు.
* `lib` - మీ కోడ్ నుంచి పిలవాలనుకునే బాహ్య లైబ్రరీల కోసం ఈ ఫోల్డర్ ఉంటుంది. ఈ పాఠాల్లో మీరు ఈ ఫోల్డర్‌ను ఉపయోగించరు.
* `src` - ఈ ఫోల్డర్‌లో మీ అప్లికేషన్‌కు సంబంధించిన ప్రధాన సోర్స్ కోడ్ ఉంటుంది. మొదట్లో, ఇందులో ఒకే ఫైల్ ఉంటుంది - `main.cpp`.
* `test` - మీ కోడ్ కోసం యూనిట్ పరీక్షలను ఈ ఫోల్డర్‌లో ఉంచుతారు

#### ఫైళ్లు

* `main.cpp` - ఈ ఫైల్ `src` ఫోల్డర్‌లో ఉంటుంది; ఇందులో మీ అప్లికేషన్‌కు ప్రవేశ బిందువు ఉంటుంది. ఈ ఫైల్‌ను తెరిస్తే, కింది కోడ్ కనిపిస్తుంది:

    ```cpp
    #include <Arduino.h>
    
    void setup() {
      // put your setup code here, to run once:
    }
    
    void loop() {
      // put your main code here, to run repeatedly:
    }
    ```

    పరికరం ప్రారంభమైనప్పుడు, Arduino ఫ్రేమ్‌వర్క్ `setup` ఫంక్షన్‌ను ఒకసారి అమలు చేసి, ఆపై `loop` పరికరం ఆపివేయబడే వరకు ఫంక్షన్‌ను పదే పదే అమలు చేస్తుంది.

* `.gitignore` - GitHubలోని రిపాజిటరీకి అప్‌లోడ్ చేయడం వంటి సందర్భాల్లో, మీ కోడ్‌ను git సోర్స్ కోడ్ కంట్రోల్‌కు జోడించేటప్పుడు విస్మరించాల్సిన ఫైళ్లు, డైరెక్టరీలను ఈ ఫైల్ జాబితా చేస్తుంది.

* `platformio.ini` - ఈ ఫైల్‌లో మీ పరికరం మరియు యాప్ కోసం కాన్ఫిగరేషన్ ఉంటుంది. ఈ ఫైల్‌ను తెరిస్తే, కింది కోడ్ కనిపిస్తుంది:

    ```ini
    [env:seeed_wio_terminal]
    platform = atmelsam
    board = seeed_wio_terminal
    framework = arduino
    ```

    ది `[env:seeed_wio_terminal]` విభాగంలో Wio Terminal కోసం కాన్ఫిగరేషన్ ఉంటుంది. మీ కోడ్‌ను `env` బహుళ బోర్డుల కోసం కంపైల్ చేయడానికి మీరు అనేక విభాగాలను కలిగి ఉండవచ్చు.

    The other values match the configuration from the project wizard:

  * `platform = atmelsam` Wio Terminal ఉపయోగించే హార్డ్‌వేర్‌ను నిర్వచిస్తుంది (ATSAMD51 ఆధారిత మైక్రోకంట్రోలర్)
  * `board = seeed_wio_terminal` మైక్రోకంట్రోలర్ బోర్డు రకాన్ని నిర్వచిస్తుంది (Wio Terminal)
  * `framework = arduino` ఈ ప్రాజెక్ట్ Arduino ఫ్రేమ్‌వర్క్‌ను ఉపయోగిస్తుందని నిర్వచిస్తుంది.

### Hello World యాప్‌ను రాయండి

ఇప్పుడు మీరు Hello World యాప్‌ను రాయడానికి సిద్ధంగా ఉన్నారు.

#### పని - Hello World యాప్‌ను రాయండి

Hello World యాప్‌ను రాయండి.

1. ను తెరవండి `main.cpp` VS Codeలో ఫైల్‌ను

1. కింది విధంగా ఉండేలా కోడ్‌ను మార్చండి:

    ```cpp
    #include <Arduino.h>

    void setup()
    {
        Serial.begin(9600);

        while (!Serial)
            ; // Wait for Serial to be ready
    
        delay(1000);
    }
    
    void loop()
    {
        Serial.println("Hello World");
        delay(5000);
    }
    ```

    ది `setup` ఫంక్షన్ సీరియల్ పోర్ట్‌కు కనెక్షన్‌ను ప్రారంభిస్తుంది - ఈ సందర్భంలో, Wio Terminalను మీ కంప్యూటర్‌కు కనెక్ట్ చేయడానికి ఉపయోగించే USB పోర్ట్‌కు. పరామితి `9600` అంటే [బాడ్ రేట్](https://wikipedia.org/wiki/Symbol_rate) (దీనిని Symbol rate అని కూడా అంటారు), లేదా సీరియల్ పోర్ట్ ద్వారా డేటా సెకనుకు ఎన్ని బిట్‌ల వేగంతో పంపబడుతుందో తెలిపే వేగం. ఈ సెట్టింగ్ అంటే 9,600 బిట్‌లు (0లు మరియు 1లు) డేటా ప్రతి సెకనుకు పంపబడుతుందని అర్థం. ఆ తర్వాత సీరియల్ పోర్ట్ సిద్ధంగా ఉండే వరకు వేచి ఉంటుంది.

    The `loop` function sends the line `Hello World!` to the serial port, so the characters of `Hello World!` along with a new line character. It then sleeps for 5,000 milliseconds or 5 seconds. After the `loop` ends, it is run again, and again, and so on all the time the microcontroller is powered on.

1. మీ Wio Terminalను అప్‌లోడ్ మోడ్‌లోకి మార్చండి. పరికరానికి కొత్త కోడ్‌ను అప్‌లోడ్ చేసిన ప్రతిసారీ ఇలా చేయాలి:

    1. పవర్ స్విచ్‌ను త్వరగా రెండుసార్లు కిందికి నొక్కండి - ప్రతిసారీ అది తిరిగి ఆన్ స్థానానికి వస్తుంది.

    1. USB పోర్ట్‌కు కుడి వైపున ఉన్న నీలి స్థితి LEDను చూడండి. అది పల్స్ అవుతూ ఉండాలి.
    
    [![Wio Terminalను అప్‌లోడ్ మోడ్‌లోకి ఎలా మార్చాలో చూపించే వీడియో](https://img.youtube.com/vi/LeKU_7zLRrQ/0.jpg)](https://youtu.be/LeKU_7zLRrQ)
    
    ఇలా ఎలా చేయాలో చూపించే వీడియోను చూడటానికి పై చిత్రంపై క్లిక్ చేయండి.

1. Wio Terminalకు కోడ్‌ను బిల్డ్ చేసి అప్‌లోడ్ చేయండి

    1. VS Code కమాండ్ పాలెట్‌ను తెరవండి

    1. టైప్ చేయండి `PlatformIO Upload` అప్‌లోడ్ ఎంపిక కోసం శోధించి, *PlatformIO: Upload*

        ![కమాండ్ పాలెట్‌లోని PlatformIO అప్‌లోడ్ ఎంపిక](../../../../../translated_images/te/vscode-platformio-upload-command-palette.9e0f49cf80d1f1c3.webp)

        అప్‌లోడ్ చేయడానికి ముందు అవసరమైతే PlatformIO కోడ్‌ను స్వయంచాలకంగా బిల్డ్ చేస్తుంది.

    1. కోడ్ కంపైల్ చేసి Wio Terminalకు అప్‌లోడ్ అవుతుంది

        > 💁 మీరు macOS ఉపయోగిస్తుంటే, *DISK NOT EJECTED PROPERLY* అనే నోటిఫికేషన్ కనిపిస్తుంది. ఫ్లాషింగ్ ప్రక్రియలో Wio Terminal ఒక డ్రైవ్‌గా మౌంట్ అవుతుంది; కంపైల్ చేసిన కోడ్ పరికరానికి రాసినప్పుడు అది డిస్‌కనెక్ట్ అవుతుంది కాబట్టి ఇలా జరుగుతుంది. ఈ నోటిఫికేషన్‌ను పట్టించుకోనవసరం లేదు.

    ⚠️ అప్‌లోడ్ పోర్ట్ అందుబాటులో లేదని పొరపాట్లు వస్తే, ముందుగా Wio Terminal మీ కంప్యూటర్‌కు కనెక్ట్ అయి ఉందని, స్క్రీన్ ఎడమ వైపున ఉన్న స్విచ్‌తో ఆన్ చేసి ఉందని, అప్‌లోడ్ మోడ్‌లో ఉందని నిర్ధారించుకోండి. దిగువన ఉన్న ఆకుపచ్చ లైట్ వెలుగుతూ, నీలి లైట్ పల్స్ అవుతూ ఉండాలి. ఇంకా పొరపాటు వస్తే, ఆన్/ఆఫ్ స్విచ్‌ను మళ్లీ త్వరగా రెండుసార్లు కిందికి నొక్కి Wio Terminalను అప్‌లోడ్ మోడ్‌లోకి బలవంతంగా మార్చి, మళ్లీ అప్‌లోడ్ చేయండి.

Wio Terminal నుంచి USB కేబుల్ ద్వారా పంపబడే డేటాను పర్యవేక్షించడానికి PlatformIOలో Serial Monitor ఉంది. ఇది `Serial.println("Hello World");` కమాండ్ పంపిన డేటాను పర్యవేక్షించడానికి మిమ్మల్ని అనుమతిస్తుంది.

1. VS Code కమాండ్ పాలెట్‌ను తెరవండి

1. టైప్ చేయండి `PlatformIO Serial` Serial Monitor ఎంపిక కోసం శోధించి, *PlatformIO: Serial Monitor*

    ![కమాండ్ పాలెట్‌లోని PlatformIO Serial Monitor ఎంపిక](../../../../../translated_images/te/vscode-platformio-serial-monitor-command-palette.b348ec841b8a1c14.webp)

    కొత్త టెర్మినల్ తెరుచుకుంటుంది; సీరియల్ పోర్ట్ ద్వారా పంపే డేటా ఈ టెర్మినల్‌లో నిరంతరం కనిపిస్తుంది:

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Hello World
    Hello World
    ```

    `Hello World` ప్రతి 5 సెకన్లకు సీరియల్ మానిటర్‌లో ప్రింట్ అవుతుంది.

> 💁 ఈ కోడ్‌ను [కోడ్/wio-terminal](../../../../../1-getting-started/lessons/1-introduction-to-iot/code/wio-terminal) ఫోల్డర్‌లో కనుగొనవచ్చు.

😀 మీ 'Hello World' ప్రోగ్రామ్ విజయవంతమైంది!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**అస్వీకరణ**:
ఈ పత్రం AI అనువాద సేవ [Co-op Translator](https://github.com/Azure/co-op-translator) ఉపయోగించి అనువదించబడింది. మేము ఖచ్చితత్వానికి ప్రయత్నిస్తున్నప్పటికీ, ఆటోమేటెడ్ అనువాదాలు తప్పులు లేదా అసమగ్రతలను కలిగి ఉండవచ్చు. దాని స్వదేశ భాషలో ఉన్న అసలు పత్రాన్ని అధికారం కలిగిన మూలంగా పరిగణించాలి. కీలకమైన సమాచారం కోసం, ప్రొఫెషనల్ మానవ అనువాదాన్ని సిఫారసు చేస్తాము. ఈ అనువాదం ఉపయోగం వల్ల కలిగే ఏవైనా అపార్థాలు లేదా తప్పుదారులు కోసం మేము బాధ్యత వహించము.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->