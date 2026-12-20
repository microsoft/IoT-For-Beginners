# మీ ఫ్రూట్ డిటెక్టర్‌ను ఎడ్జ్‌లో అమలు చేయండి

![ఈ పాఠం యొక్క స్కెచ్‌నోట్ అవలోకనం](../../../../../translated_images/te/lesson-17.bc333c3c35ba8e42.webp)

> స్కెచ్‌నోట్ రూపొందించినవారు [Nitya Narasimhan](https://github.com/nitya). పెద్ద సంస్కరణను చూడటానికి చిత్రంపై క్లిక్ చేయండి.

IoT పరికరాల్లో ఇమేజ్ క్లాసిఫైయర్‌లను ఎలా అమలు చేయాలో ఈ వీడియో వివరిస్తుంది. ఈ పాఠంలో ఇదే అంశం చర్చించబడుతుంది.

[![Azure IoT Edgeలో Custom Vision AI](https://img.youtube.com/vi/_K5fqGLO8us/0.jpg)](https://www.youtube.com/watch?v=_K5fqGLO8us)

## పాఠానికి ముందు క్విజ్

[పాఠానికి ముందు క్విజ్](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/33)

## పరిచయం

గత పాఠంలో, మీ ఇమేజ్ క్లాసిఫైయర్‌ను ఉపయోగించి పండిన, పండని పండ్లను వర్గీకరించారు. ఇందుకోసం మీ IoT పరికరంలోని కెమెరాతో తీసిన చిత్రాన్ని ఇంటర్నెట్ ద్వారా క్లౌడ్ సేవకు పంపారు. ఈ అభ్యర్థనలకు సమయం పడుతుంది, ఖర్చవుతుంది; మీరు ఉపయోగిస్తున్న చిత్ర డేటా రకాన్ని బట్టి, గోప్యతాపరమైన చిక్కులు కూడా ఉండవచ్చు.

ఈ పాఠంలో, మెషీన్ లెర్నింగ్ (ML) మోడళ్లను ఎడ్జ్‌లో—క్లౌడ్‌లో కాకుండా, మీ స్వంత నెట్‌వర్క్‌లోని IoT పరికరాల్లో—ఎలా అమలు చేయాలో నేర్చుకుంటారు. ఎడ్జ్ కంప్యూటింగ్, క్లౌడ్ కంప్యూటింగ్‌ల ప్రయోజనాలు, లోపాలు; మీ AI మోడల్‌ను ఎడ్జ్‌కు ఎలా అమలు చేయాలి; మీ IoT పరికరం నుంచి దాన్ని ఎలా యాక్సెస్ చేయాలి అనే విషయాలు తెలుసుకుంటారు.

ఈ పాఠంలో మనం చర్చించేవి:

* [ఎడ్జ్ కంప్యూటింగ్](#edge-computing)
* [Azure IoT Edge](#Azure-IoT-Edge)
* [IoT Edge పరికరాన్ని నమోదు చేయడం](#register-an-iot-edge-device)
* [IoT Edge పరికరాన్ని సెటప్ చేయడం](#set-up-an-iot-edge-device)
* [మీ మోడల్‌ను ఎగుమతి చేయడం](#export-your-model)
* [మీ కంటెయినర్‌ను అమలుకు సిద్ధం చేయడం](#prepare-your-container-for-deployment)
* [మీ కంటెయినర్‌ను అమలు చేయడం](#deploy-your-container)
* [మీ IoT Edge పరికరాన్ని ఉపయోగించడం](#use-your-iot-edge-device)

## ఎడ్జ్ కంప్యూటింగ్

ఎడ్జ్ కంప్యూటింగ్‌లో, IoT డేటా ఉత్పత్తి అయ్యే ప్రదేశానికి వీలైనంత దగ్గరగా కంప్యూటర్లను ఉంచి, ఆ డేటాను ప్రాసెస్ చేస్తారు. ఈ ప్రాసెసింగ్‌ను క్లౌడ్‌లో చేయడానికి బదులుగా, క్లౌడ్ అంచున ఉన్న మీ అంతర్గత నెట్‌వర్క్‌కు మారుస్తారు.

![క్లౌడ్‌లోని ఇంటర్నెట్ సేవలు, స్థానిక నెట్‌వర్క్‌లోని IoT పరికరాలను చూపించే ఆర్కిటెక్చర్ రేఖాచిత్రం](../../../../../translated_images/te/cloud-without-edge.b4da641f6022c95e.webp)

ఇప్పటివరకు పాఠాల్లో, పరికరాలు డేటాను సేకరించి, విశ్లేషణ కోసం క్లౌడ్‌కు పంపడం చూశారు; అక్కడ సర్వర్‌లెస్ ఫంక్షన్‌లు లేదా AI మోడళ్లను అమలు చేశారు.

![స్థానిక నెట్‌వర్క్‌లోని IoT పరికరాలు ఎడ్జ్ పరికరాలకు అనుసంధానమై, ఆ ఎడ్జ్ పరికరాలు క్లౌడ్‌కు అనుసంధానమయ్యే విధానాన్ని చూపించే ఆర్కిటెక్చర్ రేఖాచిత్రం](../../../../../translated_images/te/cloud-with-edge.1e26462c62c126fe.webp)

ఎడ్జ్ కంప్యూటింగ్‌లో, క్లౌడ్ సేవల్లో కొన్నింటిని క్లౌడ్ నుంచి తీసి, IoT పరికరాలు ఉన్న అదే నెట్‌వర్క్‌లోని కంప్యూటర్లకు మారుస్తారు; అవసరమైనప్పుడు మాత్రమే అవి క్లౌడ్‌తో కమ్యూనికేట్ చేస్తాయి. ఉదాహరణకు, పండ్లు పండాయో లేదో విశ్లేషించడానికి ఎడ్జ్ పరికరాల్లో AI మోడళ్లను అమలు చేయవచ్చు. పండిన పండ్లు, పండని పండ్ల సంఖ్య వంటి విశ్లేషణ ఫలితాలను మాత్రమే క్లౌడ్‌కు పంపవచ్చు.

✅ ఇప్పటివరకు మీరు రూపొందించిన IoT అప్లికేషన్‌ల గురించి ఆలోచించండి. వాటిలోని ఏ భాగాలను ఎడ్జ్‌కు మార్చవచ్చు?

### ప్రయోజనాలు

ఎడ్జ్ కంప్యూటింగ్ వల్ల కలిగే ప్రయోజనాలు:

1. **వేగం** - పరికరంతో ఉన్న అదే నెట్‌వర్క్‌లో చర్యలు చేపడతారు, ఇంటర్నెట్ ద్వారా అభ్యర్థనలు పంపాల్సిన అవసరం ఉండదు కాబట్టి, సమయ-సున్నితమైన డేటాకు ఎడ్జ్ కంప్యూటింగ్ అనువైనది. అంతర్గత నెట్‌వర్క్‌లు ఇంటర్నెట్ కనెక్షన్‌ల కంటే చాలా వేగంగా పనిచేయగలవు; డేటా ప్రయాణించాల్సిన దూరం కూడా చాలా తక్కువ. అందువల్ల వేగం పెరుగుతుంది.

    > 💁 ఇంటర్నెట్ కనెక్షన్‌లలో ఆప్టికల్ కేబుళ్లను ఉపయోగించడం వల్ల డేటా కాంతి వేగంతో ప్రయాణించగలిగినా, క్లౌడ్ ప్రొవైడర్ల వరకు ప్రపంచం చుట్టూ ప్రయాణించడానికి డేటాకు సమయం పట్టవచ్చు. ఉదాహరణకు, మీరు యూరప్ నుంచి USలోని క్లౌడ్ సేవలకు డేటాను పంపితే, అట్లాంటిక్ మహాసముద్రాన్ని ఆప్టికల్ కేబుల్‌లో దాటడానికి డేటాకు కనీసం 28ms పడుతుంది. డేటాను ట్రాన్స్‌అట్లాంటిక్ కేబుల్‌ వరకు తీసుకెళ్లడానికి పట్టే సమయం, విద్యుత్ సంకేతాలను కాంతి సంకేతాలుగా మార్చి అవతలి వైపు మళ్లీ తిరిగి మార్చడానికి పట్టే సమయం, ఆప్టికల్ కేబుల్ నుంచి క్లౌడ్ ప్రొవైడర్ వరకు వెళ్లడానికి పట్టే సమయం ఇందులో లెక్కించలేదు.

    ఎడ్జ్ కంప్యూటింగ్‌కు తక్కువ నెట్‌వర్క్ ట్రాఫిక్ కూడా అవసరం. దీనివల్ల ఇంటర్నెట్ కనెక్షన్‌కు అందుబాటులో ఉన్న పరిమిత బ్యాండ్‌విడ్త్‌లో రద్దీ కారణంగా మీ డేటా నెమ్మదించే ప్రమాదం తగ్గుతుంది.

1. **దూర ప్రాంతాల్లోనూ అందుబాటు** - కనెక్టివిటీ పరిమితంగా ఉన్నా, అసలు లేకపోయినా లేదా నిరంతరం ఉపయోగించడానికి కనెక్టివిటీ చాలా ఖరీదైనదైనా, ఎడ్జ్ కంప్యూటింగ్ పనిచేస్తుంది. ఉదాహరణకు, మౌలిక సదుపాయాలు పరిమితంగా ఉన్న మానవతా విపత్తు ప్రాంతాల్లో లేదా అభివృద్ధి చెందుతున్న దేశాల్లో పని చేస్తున్నప్పుడు ఇది ఉపయోగపడుతుంది.

1. **తక్కువ ఖర్చులు** - ఎడ్జ్ పరికరంలో డేటా సేకరణ, నిల్వ, విశ్లేషణ, చర్యల ప్రారంభం వంటివి చేయడం వల్ల క్లౌడ్ సేవల వినియోగం తగ్గుతుంది; దాంతో మీ IoT అప్లికేషన్ మొత్తం ఖర్చు తగ్గవచ్చు. ఇటీవల, NVIDIAకి చెందిన [Jetson Nano](https://developer.nvidia.com/embedded/jetson-nano-developer-kit)వంటి AI యాక్సిలరేటర్ బోర్డులతో సహా, ఎడ్జ్ కంప్యూటింగ్ కోసం రూపొందించిన పరికరాలు పెరిగాయి. GPU-ఆధారిత హార్డ్‌వేర్‌ను ఉపయోగించి, US$100 కంటే తక్కువ ధర కలిగిన పరికరాల్లో AI పనిభారాలను ఇవి అమలు చేయగలవు.$100.

1. **గోప్యత, భద్రత** - ఎడ్జ్ కంప్యూటింగ్‌తో డేటా మీ నెట్‌వర్క్‌లోనే ఉంటుంది; క్లౌడ్‌కు అప్‌లోడ్ చేయబడదు. సున్నితమైన, వ్యక్తిగతంగా గుర్తించగలిగే సమాచారానికి ఇది తరచుగా మెరుగైన ఎంపిక. ముఖ్యంగా, విశ్లేషణ తర్వాత డేటాను నిల్వ చేయాల్సిన అవసరం ఉండదు కాబట్టి, డేటా లీక్‌ల ప్రమాదం చాలా వరకు తగ్గుతుంది. వైద్య డేటా, భద్రతా కెమెరాల దృశ్యాలు దీనికి ఉదాహరణలు.

1. **భద్రత లేని పరికరాల నిర్వహణ** - మీకు తెలిసిన భద్రతా లోపాలున్న పరికరాలు ఉంటే, వాటిని నేరుగా మీ నెట్‌వర్క్‌కు లేదా ఇంటర్నెట్‌కు కనెక్ట్ చేయకూడదనుకుంటే, వాటిని గేట్‌వే IoT Edge పరికరానికి అనుసంధానించిన ప్రత్యేక నెట్‌వర్క్‌కు కనెక్ట్ చేయవచ్చు. ఈ ఎడ్జ్ పరికరాన్ని మీ విస్తృత నెట్‌వర్క్‌కు లేదా ఇంటర్నెట్‌కు కూడా అనుసంధానించి, డేటా రాకపోకలను నిర్వహించవచ్చు.

1. **అననుకూల పరికరాలకు మద్దతు** - ఉదాహరణకు, HTTP కనెక్షన్‌లను మాత్రమే ఉపయోగించి కనెక్ట్ అయ్యే పరికరాలు లేదా కనెక్ట్ కావడానికి Bluetooth మాత్రమే కలిగిన పరికరాలు వంటి, IoT Hubకు కనెక్ట్ కాలేని పరికరాలు మీ వద్ద ఉంటే, సందేశాలను IoT Hubకు ఫార్వార్డ్ చేసే గేట్‌వే పరికరంగా IoT Edge పరికరాన్ని ఉపయోగించవచ్చు.

✅ కొంత పరిశోధన చేయండి: ఎడ్జ్ కంప్యూటింగ్ వల్ల ఇంకా ఏ ఇతర ప్రయోజనాలు ఉండవచ్చు?

### ప్రతికూలతలు

ఎడ్జ్ కంప్యూటింగ్‌లో కొన్ని ప్రతికూలతలు ఉన్నాయి; ఇలాంటి సందర్భాల్లో క్లౌడ్ మెరుగైన ఎంపిక కావచ్చు:

1. **స్కేలు, సౌలభ్యం** - సర్వర్‌లు, ఇతర వనరులను జోడించడం లేదా తగ్గించడం ద్వారా క్లౌడ్ కంప్యూటింగ్ నెట్‌వర్క్, డేటా అవసరాలకు తక్షణం అనుగుణంగా మారగలదు. మరిన్ని ఎడ్జ్ కంప్యూటర్లను జోడించాలంటే, పరికరాలను చేతితో జోడించాలి.

1. **విశ్వసనీయత, వైఫల్యాలను తట్టుకునే సామర్థ్యం** - క్లౌడ్ కంప్యూటింగ్‌లో పునరావృత వ్యవస్థ, విపత్తు పునరుద్ధరణ కోసం తరచుగా పలు ప్రాంతాల్లో అనేక సర్వర్‌లు ఉంటాయి. ఎడ్జ్‌లోనూ ఇదే స్థాయి పునరావృత వ్యవస్థను ఏర్పాటు చేయాలంటే భారీ పెట్టుబడులు, చాలా కాన్ఫిగరేషన్ పని అవసరం.

1. **నిర్వహణ** - క్లౌడ్ సేవా ప్రదాతలు వ్యవస్థ నిర్వహణ, నవీకరణలను అందిస్తారు.

✅ కొంత పరిశోధన చేయండి: ఎడ్జ్ కంప్యూటింగ్‌కు ఇంకా ఏ ఇతర ప్రతికూలతలు ఉండవచ్చు?

క్లౌడ్‌ను ఉపయోగించడం వల్ల కలిగే ప్రయోజనాలకు ఇవి నిజానికి వ్యతిరేకమైనవే—క్లౌడ్ ప్రొవైడర్ల నైపుణ్యం, విస్తృత వనరులపై ఆధారపడటానికి బదులుగా, ఈ పరికరాలను మీరే నిర్మించి నిర్వహించాలి.

ఎడ్జ్ కంప్యూటింగ్ స్వభావం వల్లే కొన్ని ప్రమాదాలు తగ్గుతాయి. ఉదాహరణకు, కర్మాగారంలోని యంత్రాల నుంచి డేటాను సేకరించే ఎడ్జ్ పరికరం మీ వద్ద ఉంటే, కొన్ని విపత్తు పునరుద్ధరణ పరిస్థితుల గురించి ఆలోచించాల్సిన అవసరం ఉండదు. కర్మాగారానికి విద్యుత్ సరఫరా నిలిచిపోతే, మరో ఎడ్జ్ పరికరాన్ని బ్యాకప్‌గా ఉంచాల్సిన అవసరం లేదు; ఎందుకంటే, ఎడ్జ్ పరికరం ప్రాసెస్ చేసే డేటాను ఉత్పత్తి చేసే యంత్రాలకూ విద్యుత్ ఉండదు.

IoT వ్యవస్థల కోసం, తరచుగా క్లౌడ్, ఎడ్జ్ కంప్యూటింగ్‌ల మిశ్రమాన్ని ఉపయోగించడం మంచిది. వ్యవస్థ, దాని కస్టమర్లు, నిర్వహకుల అవసరాలను బట్టి ప్రతి సేవను ఉపయోగించవచ్చు.

## Azure IoT Edge

![Azure IoT Edge లోగో](../../../../../translated_images/te/azure-iot-edge-logo.c1c076749b5cba2e.webp)

క్లౌడ్‌లోని పనిభారాలను ఎడ్జ్‌కు తరలించడంలో సహాయపడే సేవ Azure IoT Edge. మీరు ఒక పరికరాన్ని ఎడ్జ్ పరికరంగా సెటప్ చేసి, క్లౌడ్ నుంచి ఆ ఎడ్జ్ పరికరానికి కోడ్‌ను అమలు చేయవచ్చు. దీంతో క్లౌడ్, ఎడ్జ్‌ల సామర్థ్యాలను కలిపి ఉపయోగించవచ్చు.

> 🎓 *పనిభారాలు* అనే పదం, AI మోడళ్లు, అప్లికేషన్‌లు లేదా సర్వర్‌లెస్ ఫంక్షన్‌లు వంటి, ఏదైనా పని చేసే సేవను సూచిస్తుంది.

ఉదాహరణకు, క్లౌడ్‌లో ఇమేజ్ క్లాసిఫైయర్‌కు శిక్షణ ఇచ్చి, ఆ తర్వాత క్లౌడ్ నుంచే దాన్ని ఎడ్జ్ పరికరానికి అమలు చేయవచ్చు. అప్పుడు మీ IoT పరికరం చిత్రాలను ఇంటర్నెట్ ద్వారా పంపకుండా, వర్గీకరణ కోసం ఎడ్జ్ పరికరానికి పంపుతుంది. మోడల్ యొక్క కొత్త సంస్కరణను అమలు చేయాలంటే, దానికి క్లౌడ్‌లో శిక్షణ ఇచ్చి, IoT Edgeను ఉపయోగించి ఎడ్జ్ పరికరంలోని మోడల్‌ను కొత్త సంస్కరణకు నవీకరించవచ్చు.

> 🎓 IoT Edgeకు అమలు చేసే సాఫ్ట్‌వేర్‌ను *మాడ్యూల్స్*. అంటారు. డిఫాల్ట్‌గా, IoT Edge, IoT Hubతో కమ్యూనికేట్ చేసే `edgeAgent` మరియు `edgeHub` మాడ్యూల్స్ వంటి మాడ్యూల్స్‌ను అమలు చేస్తుంది. ఇమేజ్ క్లాసిఫైయర్‌ను అమలు చేసినప్పుడు, దాన్ని అదనపు మాడ్యూల్‌గా అమలు చేస్తారు.

IoT Edge, IoT Hubలో అంతర్నిర్మితంగా ఉంటుంది. అందువల్ల, IoT పరికరాలను నిర్వహించడానికి ఉపయోగించే అదే సేవతో, అదే స్థాయి భద్రతతో ఎడ్జ్ పరికరాలను కూడా నిర్వహించవచ్చు.

IoT Edge కోడ్‌ను *కంటెయినర్ల* నుంచి అమలు చేస్తుంది - ఇవి మీ కంప్యూటర్‌లోని మిగతా అప్లికేషన్‌లకు వేరుగా, స్వతంత్రంగా పనిచేసే అప్లికేషన్‌లు. కంటెయినర్‌ను అమలు చేసినప్పుడు, అది మీ కంప్యూటర్‌లో నడిచే ప్రత్యేక కంప్యూటర్‌లా పనిచేస్తుంది; దానిలో స్వంత సాఫ్ట్‌వేర్, సేవలు, అప్లికేషన్‌లు ఉంటాయి. సాధారణంగా, కంటెయినర్‌తో ఫోల్డర్ వంటి వాటిని పంచుకోవాలని మీరు ఎంచుకుంటే తప్ప, అది మీ కంప్యూటర్‌లోని దేనినీ యాక్సెస్ చేయలేదు. ఆ తర్వాత కంటెయినర్, మీరు కనెక్ట్ కావడానికి లేదా మీ నెట్‌వర్క్‌కు అందుబాటులో ఉంచడానికి వీలైన ఓపెన్ పోర్ట్ ద్వారా సేవలను అందిస్తుంది.

![కంటెయినర్‌కు మళ్లించబడిన వెబ్ అభ్యర్థన](../../../../../translated_images/te/container-web-browser.4ee81dd4f0d8838c.webp)

ఉదాహరణకు, డిఫాల్ట్ HTTP పోర్ట్ అయిన 80వ పోర్ట్‌లో వెబ్‌సైట్‌ను నడిపే కంటెయినర్‌ను ఏర్పాటు చేయవచ్చు. ఆపై మీ కంప్యూటర్‌లోనూ 80వ పోర్ట్ ద్వారా దాన్ని అందుబాటులో ఉంచవచ్చు.

✅ కొంత పరిశోధన చేయండి: కంటెయినర్లు, Docker లేదా Moby వంటి సేవల గురించి చదవండి.

ఇమేజ్ క్లాసిఫైయర్‌లను డౌన్‌లోడ్ చేసి, కంటెయినర్లుగా అమలు చేయడానికి లేదా IoT Edge ద్వారా అమలు చేయడానికి Custom Visionను ఉపయోగించవచ్చు. అవి కంటెయినర్‌లో అమలవుతున్నప్పుడు, క్లౌడ్ సంస్కరణలోని అదే REST APIని ఉపయోగించి వాటిని యాక్సెస్ చేయవచ్చు; అయితే ఎండ్‌పాయింట్, కంటెయినర్‌ను అమలు చేస్తున్న ఎడ్జ్ పరికరాన్ని సూచిస్తుంది.

## IoT Edge పరికరాన్ని నమోదు చేయడం

IoT Edge పరికరాన్ని ఉపయోగించాలంటే, దాన్ని IoT Hubలో నమోదు చేయాలి.

### పని - IoT Edge పరికరాన్ని నమోదు చేయండి

1. లో ఒక IoT Hubను సృష్టించండి `fruit-quality-detector` వనరుల సమూహం. దీనికి ప్రత్యేకమైన పేరును ఇవ్వండి; ఆ పేరు `fruit-quality-detector`.

1. అని పిలువబడే IoT Edge పరికరాన్ని మీ IoT Hubలో నమోదు చేయండి. దీనికోసం ఉపయోగించే ఆదేశం, ఎడ్జ్ కాని పరికరాన్ని నమోదు చేయడానికి ఉపయోగించిన ఆదేశాన్ని పోలి ఉంటుంది; అయితే, మీరు `fruit-quality-detector-edge` ఫ్లాగ్‌ను జోడించాలి. `--edge-enabled` ఫ్లాగ్.

    ```sh
    az iot hub device-identity create --edge-enabled \
                                      --device-id fruit-quality-detector-edge \
                                      --hub-name <hub_name>
    ```

    ను మార్చి, `<hub_name>` ను మీ IoT Hub పేరుతో భర్తీ చేయండి.

1. కింది ఆదేశాన్ని ఉపయోగించి మీ పరికరం కోసం కనెక్షన్ స్ట్రింగ్‌ను పొందండి:

    ```sh
    az iot hub device-identity connection-string show --device-id fruit-quality-detector-edge \
                                                      --output table \
                                                      --hub-name <hub_name>
    ```

    ను మార్చి, `<hub_name>` ను మీ IoT Hub పేరుతో భర్తీ చేయండి.

    Take a copy of the connection string that is shown in the output.

## IoT Edge పరికరాన్ని సెటప్ చేయడం

మీ IoT Hubలో ఎడ్జ్ పరికర నమోదు సృష్టించిన తర్వాత, ఎడ్జ్ పరికరాన్ని సెటప్ చేయవచ్చు.

### పని - IoT Edge Runtimeను ఇన్‌స్టాల్ చేసి ప్రారంభించండి

**IoT Edge runtime, Linux కంటెయినర్లను మాత్రమే అమలు చేస్తుంది.** దీన్ని Linuxలో లేదా Linux Virtual Machinesను ఉపయోగించి Windowsలో అమలు చేయవచ్చు.

* మీరు Raspberry Piని IoT పరికరంగా ఉపయోగిస్తుంటే, అందులో మద్దతు ఉన్న Linux సంస్కరణ నడుస్తుంది; అది IoT Edge runtimeను హోస్ట్ చేయగలదు. ఈ సూచనలను అనుసరించండి: [Microsoft డాక్స్‌లోని Linux కోసం Azure IoT Edgeను ఇన్‌స్టాల్ చేసే మార్గదర్శి](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge?WT.mc_id=academic-17441-jabenn) IoT Edgeను ఇన్‌స్టాల్ చేసి, కనెక్షన్ స్ట్రింగ్‌ను సెట్ చేయడానికి.

    > 💁 గుర్తుంచుకోండి, Raspberry Pi OS అనేది Debian Linux యొక్క ఒక రూపాంతరం.

* మీరు Raspberry Piని ఉపయోగించకపోయినా, Linux కంప్యూటర్ మీ వద్ద ఉంటే, దానిలో IoT Edge runtimeను అమలు చేయవచ్చు. ఈ సూచనలను అనుసరించండి: [Microsoft డాక్స్‌లోని Linux కోసం Azure IoT Edgeను ఇన్‌స్టాల్ చేసే మార్గదర్శి](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge?WT.mc_id=academic-17441-jabenn) IoT Edgeను ఇన్‌స్టాల్ చేసి, కనెక్షన్ స్ట్రింగ్‌ను సెట్ చేయడానికి.

* మీరు Windowsను ఉపయోగిస్తుంటే, Linux Virtual Machineలో IoT Edge runtimeను ఇన్‌స్టాల్ చేయవచ్చు. ఇందుకోసం ఈ సూచనలను అనుసరించండి: [Microsoft డాక్స్‌లోని Windows పరికరానికి మీ మొదటి IoT Edge మాడ్యూల్‌ను అమలు చేసే క్విక్‌స్టార్ట్‌లోని IoT Edge runtimeను ఇన్‌స్టాల్ చేసి ప్రారంభించే విభాగం](https://docs.microsoft.com/azure/iot-edge/quickstart?WT.mc_id=academic-17441-jabenn#install-and-start-the-iot-edge-runtime). మీరు ఈ దశకు చేరుకున్నప్పుడు ఆపవచ్చు: *మాడ్యూల్‌ను అమలు చేయండి* విభాగం.

* మీరు macOSను ఉపయోగిస్తుంటే, వర్చువల్ మెషీన్‌ను సృష్టించవచ్చు (VM) క్లౌడ్‌లో, దాన్ని మీ IoT Edge పరికరంగా ఉపయోగించవచ్చు. ఇవి క్లౌడ్‌లో సృష్టించి, ఇంటర్నెట్ ద్వారా యాక్సెస్ చేయగల కంప్యూటర్లు. IoT Edge ఇన్‌స్టాల్ చేసిన Linux VMను సృష్టించవచ్చు. ఈ సూచనలను అనుసరించండి: [IoT Edge నడుస్తున్న వర్చువల్ మెషీన్‌ను సృష్టించే మార్గదర్శి](vm-iotedge.md) దీన్ని ఎలా చేయాలో సూచనల కోసం.

## మీ మోడల్‌ను ఎగుమతి చేయడం

క్లాసిఫైయర్‌ను ఎడ్జ్‌లో అమలు చేయాలంటే, దాన్ని Custom Vision నుంచి ఎగుమతి చేయాలి. Custom Vision రెండు రకాల మోడళ్లను రూపొందించగలదు - ప్రామాణిక మోడళ్లు, కాంపాక్ట్ మోడళ్లు. మోడల్ పరిమాణాన్ని తగ్గించడానికి కాంపాక్ట్ మోడళ్లు వివిధ పద్ధతులను ఉపయోగిస్తాయి. దీనివల్ల, IoT పరికరాల్లో డౌన్‌లోడ్ చేసి అమలు చేయడానికి అవి సరిపడా చిన్నవిగా ఉంటాయి.

ఇమేజ్ క్లాసిఫైయర్‌ను సృష్టించినప్పుడు, మీరు *Food* డొమైన్‌ను ఉపయోగించారు. ఇది ఆహార చిత్రాలపై శిక్షణకు అనుకూలీకరించిన మోడల్ సంస్కరణ. Custom Visionలో, మీ శిక్షణ డేటాను ఉపయోగించి కొత్త డొమైన్‌తో కొత్త మోడల్‌కు శిక్షణ ఇవ్వడానికి, మీ ప్రాజెక్ట్ డొమైన్‌ను మార్చవచ్చు. Custom Vision మద్దతిచ్చే అన్ని డొమైన్‌లు ప్రామాణిక, కాంపాక్ట్ రూపాల్లో అందుబాటులో ఉన్నాయి.

### పని - Food (కాంపాక్ట్) డొమైన్‌ను ఉపయోగించి మీ మోడల్‌కు శిక్షణ ఇవ్వండి

1. Custom Vision పోర్టల్‌ను తెరవండి: [CustomVision.ai](https://customvision.ai) అవసరమైతే సైన్ ఇన్ చేయండి. ఆపై మీ `fruit-quality-detector` ప్రాజెక్ట్‌ను తెరవండి.

1. ఎంచుకోండి **సెట్టింగ్‌లు** బటన్‌ను (⚙ చిహ్నం)

1. లోని *డొమైన్‌లు* జాబితాలో, ఎంచుకోండి *Food (కాంపాక్ట్)*

1. కింద *ఎగుమతి సామర్థ్యాలు*, ఎంచుకున్నారని నిర్ధారించుకోండి *ప్రాథమిక ప్లాట్‌ఫారమ్‌లు (Tensorflow, CoreML, ONNX, ...)* ఎంచుకోబడింది.

1. సెట్టింగ్‌ల పేజీ దిగువన, **మార్పులను సేవ్ చేయి**.

1. దీనితో మోడల్‌కు మళ్లీ శిక్షణ ఇవ్వండి **శిక్షణ** బటన్‌ను ఎంచుకుని, *త్వరిత శిక్షణ*.

### పని - మీ మోడల్‌ను ఎగుమతి చేయండి

మోడల్‌కు శిక్షణ ఇచ్చిన తర్వాత, దాన్ని కంటైనర్‌గా ఎగుమతి చేయాలి.

1. ఎంచుకోండి **పనితీరు** ట్యాబ్‌ను, కాంపాక్ట్ డొమైన్‌ను ఉపయోగించి శిక్షణ పొందిన మీ తాజా పునరావృతిని కనుగొనండి.

1. ఎంచుకోండి **ఎగుమతి** ఎగువన ఉన్న బటన్.

1. ఎంచుకోండి **DockerFile**, ఆపై మీ ఎడ్జ్ పరికరానికి సరిపోయే సంస్కరణను ఎంచుకోండి:

    * మీరు Linux కంప్యూటర్, Windows కంప్యూటర్ లేదా వర్చువల్ మెషీన్‌లో IoT Edgeని నడుపుతున్నట్లయితే, *Linux* సంస్కరణను ఎంచుకోండి.
    * మీరు Raspberry Piలో IoT Edgeని నడుపుతున్నట్లయితే, *ARM (Raspberry Pi 3)* సంస్కరణను ఎంచుకోండి.

    > 🎓 కంటైనర్‌లను నిర్వహించడానికి Docker అత్యంత ప్రజాదరణ పొందిన సాధనాల్లో ఒకటి; DockerFile అనేది కంటైనర్‌ను ఎలా సెటప్ చేయాలో తెలిపే సూచనల సమాహారం.

1. ఎంచుకోండి **ఎగుమతి** Custom Vision సంబంధిత ఫైళ్లను సృష్టించడానికి, ఆపై **డౌన్‌లోడ్ చేయి** వాటిని zip ఫైల్‌లో డౌన్‌లోడ్ చేయడానికి.

1. ఫైళ్లను మీ కంప్యూటర్‌లో సేవ్ చేసి, ఆపై ఫోల్డర్‌ను అన్‌జిప్ చేయండి.

## మీ కంటైనర్‌ను విస్తరణకు సిద్ధం చేయండి

![కంటైనర్‌లను నిర్మించి, కంటైనర్ రిజిస్ట్రీకి పంపిస్తారు; ఆపై IoT Edgeని ఉపయోగించి కంటైనర్ రిజిస్ట్రీ నుంచి ఎడ్జ్ పరికరానికి విస్తరిస్తారు](../../../../../translated_images/te/container-edge-flow.c246050dd60ceefd.webp)

మీరు మీ మోడల్‌ను డౌన్‌లోడ్ చేసిన తర్వాత, దాన్ని కంటైనర్‌గా నిర్మించి, కంటైనర్ రిజిస్ట్రీకి పంపాలి - కంటైనర్‌లను నిల్వ చేయగల ఆన్‌లైన్ ప్రదేశం. ఆ తర్వాత IoT Edge రిజిస్ట్రీ నుంచి కంటైనర్‌ను డౌన్‌లోడ్ చేసి మీ పరికరానికి పంపగలదు.

![Azure Container Registry లోగో](../../../../../translated_images/te/azure-container-registry-logo.09494206991d4b29.webp)

ఈ పాఠం కోసం మీరు ఉపయోగించబోయే కంటైనర్ రిజిస్ట్రీ Azure Container Registry. ఇది ఉచిత సేవ కాదు, కాబట్టి ఖర్చు తగ్గించడానికి మీరు [మీ ప్రాజెక్ట్‌ను శుభ్రం చేయండి](../../../clean-up.md) పూర్తయిన తర్వాత.

> 💁 Azure Container Registryని ఉపయోగించే ఖర్చులను మీరు ఇక్కడ చూడవచ్చు: [Azure Container Registry ధరల పేజీ](https://azure.microsoft.com/pricing/details/container-registry/?WT.mc_id=academic-17441-jabenn)

### పని - Dockerను ఇన్‌స్టాల్ చేయండి

క్లాసిఫైయర్‌ను నిర్మించి, విస్తరించడానికి, మీరు [Docker](https://www.docker.com/).

మీరు IoT Edgeని ఇన్‌స్టాల్ చేసిన పరికరం కాకుండా వేరే పరికరంలో మీ కంటైనర్‌ను నిర్మించాలని అనుకుంటే మాత్రమే దీన్ని చేయాలి - IoT Edgeని ఇన్‌స్టాల్ చేసే సమయంలో Docker కూడా మీ కోసం ఇన్‌స్టాల్ అవుతుంది.

1. మీ IoT Edge పరికరం కాకుండా వేరే పరికరంలో Docker కంటైనర్‌ను నిర్మిస్తుంటే, Dockerను ఇన్‌స్టాల్ చేయడానికి [Docker ఇన్‌స్టాల్ పేజీ](https://www.docker.com/products/docker-desktop) లోని సూచనలను అనుసరించి Docker Desktop లేదా Docker engineను ఇన్‌స్టాల్ చేయండి. ఇన్‌స్టాలేషన్ తర్వాత అది నడుస్తోందని నిర్ధారించుకోండి.

### పని - కంటైనర్ రిజిస్ట్రీ వనరును సృష్టించండి

1. Azure Container Registry వనరును సృష్టించడానికి మీ టెర్మినల్ లేదా కమాండ్ ప్రాంప్ట్‌లో కింది ఆదేశాన్ని అమలు చేయండి:

    ```sh
    az acr create --resource-group fruit-quality-detector \
                  --sku Basic \
                  --name <Container registry name>
    ```

    దీన్ని `<Container registry name>` మీ కంటైనర్ రిజిస్ట్రీకి అక్షరాలు, సంఖ్యలు మాత్రమే ఉపయోగించి ప్రత్యేకమైన పేరుతో మార్చండి. దీన్ని దీని ఆధారంగా రూపొందించండి `fruitqualitydetector`. కంటైనర్ రిజిస్ట్రీని యాక్సెస్ చేసే URLలో ఈ పేరు భాగమవుతుంది, కాబట్టి ఇది ప్రపంచవ్యాప్తంగా ప్రత్యేకంగా ఉండాలి.

1. కింది ఆదేశంతో Azure Container Registryకి లాగిన్ అవ్వండి:

    ```sh
    az acr login --name <Container registry name>
    ```

    దీన్ని `<Container registry name>` మీ కంటైనర్ రిజిస్ట్రీకి మీరు ఉపయోగించిన పేరుతో మార్చండి.

1. కింది ఆదేశంతో పాస్‌వర్డ్‌ను రూపొందించగలిగేలా కంటైనర్ రిజిస్ట్రీని అడ్మిన్ మోడ్‌లోకి సెట్ చేయండి:

    ```sh
    az acr update --admin-enabled true \
                 --name <Container registry name>
    ```

    దీన్ని `<Container registry name>` మీ కంటైనర్ రిజిస్ట్రీకి మీరు ఉపయోగించిన పేరుతో మార్చండి.

1. కింది ఆదేశంతో మీ కంటైనర్ రిజిస్ట్రీ కోసం పాస్‌వర్డ్‌లను రూపొందించండి:

    ```sh
     az acr credential renew --password-name password \
                             --output table \
                             --name <Container registry name>
    ```

    దీన్ని `<Container registry name>` మీ కంటైనర్ రిజిస్ట్రీకి మీరు ఉపయోగించిన పేరుతో మార్చండి.

    Take a copy of the value of `PASSWORD`, as you will need this later.

### పని - మీ కంటైనర్‌ను నిర్మించండి

Custom Vision నుంచి మీరు డౌన్‌లోడ్ చేసింది, కంటైనర్‌ను ఎలా నిర్మించాలో తెలిపే సూచనలతో కూడిన DockerFile. దానితో పాటు, మీ Custom Vision మోడల్‌ను హోస్ట్ చేయడానికి కంటైనర్‌లో అమలయ్యే అప్లికేషన్ కోడ్, దాన్ని పిలవడానికి REST API కూడా ఉన్నాయి. Dockerను ఉపయోగించి DockerFile నుంచి ట్యాగ్ చేసిన కంటైనర్‌ను నిర్మించి, ఆపై దాన్ని మీ కంటైనర్ రిజిస్ట్రీకి పంపవచ్చు.

> 🎓 కంటైనర్‌లకు పేరు, సంస్కరణను నిర్వచించే ట్యాగ్ ఇస్తారు. కంటైనర్‌ను అప్‌డేట్ చేయాల్సి వచ్చినప్పుడు, అదే ట్యాగ్‌తో కానీ కొత్త సంస్కరణతో నిర్మించవచ్చు.

1. మీ టెర్మినల్ లేదా కమాండ్ ప్రాంప్ట్‌ను తెరిచి, Custom Vision నుంచి డౌన్‌లోడ్ చేసిన అన్‌జిప్ చేసిన మోడల్ ఉన్న ప్రదేశానికి వెళ్లండి.

1. ఇమేజ్‌ను నిర్మించి, ట్యాగ్ చేయడానికి కింది ఆదేశాన్ని అమలు చేయండి:

    ```sh
    docker build --platform <platform> -t <Container registry name>.azurecr.io/classifier:v1 .
    ```

    దీన్ని `<platform>` ఈ కంటైనర్ అమలయ్యే ప్లాట్‌ఫారమ్‌తో మార్చండి. మీరు Raspberry Piలో IoT Edgeని నడుపుతున్నట్లయితే, దీన్ని ఇలా సెట్ చేయండి `linux/armhf`, లేకపోతే దీన్ని ఇలా సెట్ చేయండి `linux/amd64`.

    > 💁 If you are running this command from the device you are running IoT Edge from, such as running this from your Raspberry Pi, you can omit the `--platform <platform>` part as it defaults to the current platform.

    Replace `<Container registry name>` with the name you used for your container registry.

    > 💁 If you are running on Linux or Raspberry Pi OS you nay need to use `sudo` to run this command.

    Docker will build the image, configuring all the software needed. The image will then be tagged as `classifier:v1`.

    ```output
    ➜  d4ccc45da0bb478bad287128e1274c3c.DockerFile.Linux docker build --platform linux/amd64 -t  fruitqualitydetectorjimb.azurecr.io/classifier:v1 .
    [+] Building 102.4s (11/11) FINISHED
     => [internal] load build definition from Dockerfile
     => => transferring dockerfile: 131B
     => [internal] load .dockerignore
     => => transferring context: 2B
     => [internal] load metadata for docker.io/library/python:3.7-slim
     => [internal] load build context
     => => transferring context: 905B
     => [1/6] FROM docker.io/library/python:3.7-slim@sha256:b21b91c9618e951a8cbca5b696424fa5e820800a88b7e7afd66bba0441a764d6
     => => resolve docker.io/library/python:3.7-slim@sha256:b21b91c9618e951a8cbca5b696424fa5e820800a88b7e7afd66bba0441a764d6
     => => sha256:b4d181a07f8025e00e0cb28f1cc14613da2ce26450b80c54aea537fa93cf3bda 27.15MB / 27.15MB
     => => sha256:de8ecf497b753094723ccf9cea8a46076e7cb845f333df99a6f4f397c93c6ea9 2.77MB / 2.77MB
     => => sha256:707b80804672b7c5d8f21e37c8396f319151e1298d976186b4f3b76ead9f10c8 10.06MB / 10.06MB
     => => sha256:b21b91c9618e951a8cbca5b696424fa5e820800a88b7e7afd66bba0441a764d6 1.86kB / 1.86kB
     => => sha256:44073386687709c437586676b572ff45128ff1f1570153c2f727140d4a9accad 1.37kB / 1.37kB
     => => sha256:3d94f0f2ca798607808b771a7766f47ae62a26f820e871dd488baeccc69838d1 8.31kB / 8.31kB
     => => sha256:283715715396fd56d0e90355125fd4ec57b4f0773f306fcd5fa353b998beeb41 233B / 233B
     => => sha256:8353afd48f6b84c3603ea49d204bdcf2a1daada15f5d6cad9cc916e186610a9f 2.64MB / 2.64MB
     => => extracting sha256:b4d181a07f8025e00e0cb28f1cc14613da2ce26450b80c54aea537fa93cf3bda
     => => extracting sha256:de8ecf497b753094723ccf9cea8a46076e7cb845f333df99a6f4f397c93c6ea9
     => => extracting sha256:707b80804672b7c5d8f21e37c8396f319151e1298d976186b4f3b76ead9f10c8
     => => extracting sha256:283715715396fd56d0e90355125fd4ec57b4f0773f306fcd5fa353b998beeb41
     => => extracting sha256:8353afd48f6b84c3603ea49d204bdcf2a1daada15f5d6cad9cc916e186610a9f
     => [2/6] RUN pip install -U pip
     => [3/6] RUN pip install --no-cache-dir numpy~=1.17.5 tensorflow~=2.0.2 flask~=1.1.2 pillow~=7.2.0
     => [4/6] RUN pip install --no-cache-dir mscviplib==2.200731.16
     => [5/6] COPY app /app
     => [6/6] WORKDIR /app
     => exporting to image
     => => exporting layers
     => => writing image sha256:1846b6f134431f78507ba7c079358ed66d944c0e185ab53428276bd822400386
     => => naming to fruitqualitydetectorjimb.azurecr.io/classifier:v1
    ```

### పని - మీ కంటైనర్‌ను కంటైనర్ రిజిస్ట్రీకి పంపండి

1. మీ కంటైనర్‌ను కంటైనర్ రిజిస్ట్రీకి పంపడానికి కింది ఆదేశాన్ని ఉపయోగించండి:

    ```sh
    docker push <Container registry name>.azurecr.io/classifier:v1
    ```

    దీన్ని `<Container registry name>` మీ కంటైనర్ రిజిస్ట్రీకి మీరు ఉపయోగించిన పేరుతో మార్చండి.

    > 💁 If you are running Linux you nay need to use `sudo` to run this command.

    The container will be pushed to the container registry.

    ```output
    ➜  d4ccc45da0bb478bad287128e1274c3c.DockerFile.Linux docker push fruitqualitydetectorjimb.azurecr.io/classifier:v1
    The push refers to repository [fruitqualitydetectorjimb.azurecr.io/classifier]
    5f70bf18a086: Pushed 
    8a1ba9294a22: Pushed 
    56cf27184a76: Pushed 
    b32154f3f5dd: Pushed 
    36103e9a3104: Pushed 
    e2abb3cacca0: Pushed 
    4213fd357bbe: Pushed 
    7ea163ba4dce: Pushed 
    537313a13d90: Pushed 
    764055ebc9a7: Pushed 
    v1: digest: sha256:ea7894652e610de83a5a9e429618e763b8904284253f4fa0c9f65f0df3a5ded8 size: 2423
    ```

1. పంపడం జరిగిందో లేదో నిర్ధారించడానికి, కింది ఆదేశంతో మీ రిజిస్ట్రీలోని కంటైనర్‌లను జాబితా చేయవచ్చు:

    ```sh
    az acr repository list --output table \
                           --name <Container registry name> 
    ```

    దీన్ని `<Container registry name>` మీ కంటైనర్ రిజిస్ట్రీకి మీరు ఉపయోగించిన పేరుతో మార్చండి.

    ```output
    ➜  d4ccc45da0bb478bad287128e1274c3c.DockerFile.Linux az acr repository list --name fruitqualitydetectorjimb --output table
    Result
    ----------
    classifier
    ```

    అవుట్‌పుట్‌లో మీ క్లాసిఫైయర్ జాబితా చేయబడినట్లు కనిపిస్తుంది.

## మీ కంటైనర్‌ను విస్తరించండి

ఇప్పుడు మీ కంటైనర్‌ను మీ IoT Edge పరికరానికి విస్తరించవచ్చు. విస్తరించడానికి, మీరు విస్తరణ మానిఫెస్ట్‌ను నిర్వచించాలి - అంటే ఎడ్జ్ పరికరానికి విస్తరించాల్సిన మాడ్యూళ్ల జాబితాను చూపే JSON డాక్యుమెంట్.

### పని - విస్తరణ మానిఫెస్ట్‌ను సృష్టించండి

1. దీనిపేరుతో కొత్త ఫైల్‌ను సృష్టించండి `deployment.json` మీ కంప్యూటర్‌లో ఎక్కడైనా.

1. ఈ ఫైల్‌కు కింది వాటిని జోడించండి:

    ```json
    {
        "content": {
            "modulesContent": {
                "$edgeAgent": {
                    "properties.desired": {
                        "schemaVersion": "1.1",
                        "runtime": {
                            "type": "docker",
                            "settings": {
                                "minDockerVersion": "v1.25",
                                "loggingOptions": "",
                                "registryCredentials": {
                                    "ClassifierRegistry": {
                                        "username": "<Container registry name>",
                                        "password": "<Container registry password>",
                                        "address": "<Container registry name>.azurecr.io"
                                      }
                                }
                            }
                        },
                        "systemModules": {
                            "edgeAgent": {
                                "type": "docker",
                                "settings": {
                                    "image": "mcr.microsoft.com/azureiotedge-agent:1.1",
                                    "createOptions": "{}"
                                }
                            },
                            "edgeHub": {
                                "type": "docker",
                                "status": "running",
                                "restartPolicy": "always",
                                "settings": {
                                    "image": "mcr.microsoft.com/azureiotedge-hub:1.1",
                                    "createOptions": "{\"HostConfig\":{\"PortBindings\":{\"5671/tcp\":[{\"HostPort\":\"5671\"}],\"8883/tcp\":[{\"HostPort\":\"8883\"}],\"443/tcp\":[{\"HostPort\":\"443\"}]}}}"
                                }
                            }
                        },
                        "modules": {
                            "ImageClassifier": {
                                "version": "1.0",
                                "type": "docker",
                                "status": "running",
                                "restartPolicy": "always",
                                "settings": {
                                    "image": "<Container registry name>.azurecr.io/classifier:v1",
                                    "createOptions": "{\"ExposedPorts\": {\"80/tcp\": {}},\"HostConfig\": {\"PortBindings\": {\"80/tcp\": [{\"HostPort\": \"80\"}]}}}"
                                }
                            }
                        }
                    }
                },
                "$edgeHub": {
                    "properties.desired": {
                        "schemaVersion": "1.1",
                        "routes": {
                            "upstream": "FROM /messages/* INTO $upstream"
                        },
                        "storeAndForwardConfiguration": {
                            "timeToLiveSecs": 7200
                        }
                    }
                }
            }
        }
    }
    ```

    > 💁 ఈ ఫైల్‌ను మీరు ఈ ఫోల్డర్‌లో కనుగొనవచ్చు: [code-deployment/deployment](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-deployment/deployment) ఫోల్డర్.

    Replace the three instances of`<Container registry name>` with the name you used for your container registry. One is in the `ImageClassifier` module section, the other two are in the `registryCredentials` section.

    Replace `<Container registry password>` in the `registryCredentials` section with your container registry password.

1. మీ విస్తరణ మానిఫెస్ట్ ఉన్న ఫోల్డర్ నుంచి కింది ఆదేశాన్ని అమలు చేయండి:

    ```sh
    az iot edge set-modules --device-id fruit-quality-detector-edge \
                            --content deployment.json \
                            --hub-name <hub_name>
    ```

    దీన్ని `<hub_name>` మీ IoT Hub పేరుతో మార్చండి.

    The image classifier module will be deployed to your edge device.

### పని - క్లాసిఫైయర్ నడుస్తోందో లేదో నిర్ధారించండి

1. IoT Edge పరికరానికి కనెక్ట్ అవ్వండి:

    * IoT Edgeని నడపడానికి Raspberry Piని ఉపయోగిస్తుంటే, మీ టెర్మినల్ నుంచి SSH ద్వారా లేదా VS Codeలోని రిమోట్ SSH సెషన్ ద్వారా కనెక్ట్ అవ్వండి
    * Windowsలో Linux కంటైనర్‌లో IoT Edgeని నడుపుతున్నట్లయితే, [కాన్ఫిగరేషన్ విజయవంతమైందో నిర్ధారించే గైడ్](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge-on-windows?WT.mc_id=academic-17441-jabenn&view=iotedge-2018-06&tabs=powershell#verify-successful-configuration) లోని దశలను అనుసరించి IoT Edge పరికరానికి కనెక్ట్ అవ్వండి.
    * వర్చువల్ మెషీన్‌లో IoT Edgeని నడుపుతున్నట్లయితే, దీనిని ఉపయోగించి మెషీన్‌లోకి SSH చేయవచ్చు `adminUsername` మరియు `password` మీరు VMని సృష్టించేటప్పుడు సెట్ చేసిన దాన్ని ఉపయోగించి, IP చిరునామా లేదా DNS పేరుతో కనెక్ట్ అవ్వండి:

        ```sh
        ssh <adminUsername>@<IP address>
        ```

        లేదా:

        ```sh
        ssh <adminUsername>@<DNS Name>
        ```

        ప్రాంప్ట్ చేసినప్పుడు మీ పాస్‌వర్డ్‌ను నమోదు చేయండి

1. కనెక్ట్ అయిన తర్వాత, IoT Edge మాడ్యూళ్ల జాబితాను పొందడానికి కింది ఆదేశాన్ని అమలు చేయండి:

    ```sh
    iotedge list
    ```

    > 💁 ఈ ఆదేశాన్ని దీనితో అమలు చేయాల్సి రావచ్చు `sudo`.

    You will see the running modules:

    ```output
    jim@fruit-quality-detector-jimb:~$ iotedge list
    NAME             STATUS           DESCRIPTION      CONFIG
    ImageClassifier  running          Up 42 minutes    fruitqualitydetectorjimb.azurecr.io/classifier:v1
    edgeAgent        running          Up 42 minutes    mcr.microsoft.com/azureiotedge-agent:1.1
    edgeHub          running          Up 42 minutes    mcr.microsoft.com/azureiotedge-hub:1.1
    ```

1. కింది ఆదేశంతో Image classifier మాడ్యూల్ లాగ్‌లను తనిఖీ చేయండి:

    ```sh
    iotedge logs ImageClassifier
    ```

    > 💁 ఈ ఆదేశాన్ని దీనితో అమలు చేయాల్సి రావచ్చు `sudo`.

    ```output
    jim@fruit-quality-detector-jimb:~$ iotedge logs ImageClassifier
    2021-07-05 20:30:15.387144: I tensorflow/core/platform/cpu_feature_guard.cc:142] Your CPU supports instructions that this TensorFlow binary was not compiled to use: AVX2 FMA
    2021-07-05 20:30:15.392185: I tensorflow/core/platform/profile_utils/cpu_utils.cc:94] CPU Frequency: 2394450000 Hz
    2021-07-05 20:30:15.392712: I tensorflow/compiler/xla/service/service.cc:168] XLA service 0x55ed9ac83470 executing computations on platform Host. Devices:
    2021-07-05 20:30:15.392806: I tensorflow/compiler/xla/service/service.cc:175]   StreamExecutor device (0): Host, Default Version
    Loading model...Success!
    Loading labels...2 found. Success!
     * Serving Flask app "app" (lazy loading)
     * Environment: production
       WARNING: This is a development server. Do not use it in a production deployment.
       Use a production WSGI server instead.
     * Debug mode: off
     * Running on http://0.0.0.0:80/ (Press CTRL+C to quit)
    ```

### పని - ఇమేజ్ క్లాసిఫైయర్‌ను పరీక్షించండి

1. IoT Edge ఏజెంట్ నడుస్తున్న కంప్యూటర్ యొక్క IP చిరునామా లేదా హోస్ట్ పేరును ఉపయోగించి ఇమేజ్ క్లాసిఫైయర్‌ను పరీక్షించడానికి CURLను ఉపయోగించవచ్చు. IP చిరునామాను కనుగొనండి:

    * మీరు IoT Edge నడుస్తున్న అదే మెషీన్‌లో ఉంటే, `localhost` ను హోస్ట్ పేరుగా ఉపయోగించవచ్చు.
    * VMను ఉపయోగిస్తుంటే, VM యొక్క IP చిరునామా లేదా DNS పేరును ఉపయోగించవచ్చు
    * లేకపోతే, IoT Edge నడుస్తున్న మెషీన్ యొక్క IP చిరునామాను పొందవచ్చు:
      * Windows 10లో, [మీ IP చిరునామాను కనుగొనే గైడ్](https://support.microsoft.com/windows/find-your-ip-address-f21a9bbc-c582-55cd-35e0-73431160a1b9?WT.mc_id=academic-17441-jabenn)
      * macOSలో, [Macలో మీ IP చిరునామాను ఎలా కనుగొనాలో తెలిపే గైడ్](https://www.hellotech.com/guide/for/how-to-find-ip-address-on-mac)
      * Linuxలో, [Linuxలో మీ IP చిరునామాను ఎలా కనుగొనాలో తెలిపే గైడ్](https://opensource.com/article/18/5/how-find-ip-address-linux)

1. కింది curl ఆదేశాన్ని అమలు చేసి, స్థానిక ఫైల్‌తో కంటైనర్‌ను పరీక్షించవచ్చు:

    ```sh
    curl --location \
         --request POST 'http://<IP address or name>/image' \
         --header 'Content-Type: image/png' \
         --data-binary '@<file_Name>' 
    ```

    దీన్ని `<IP address or name>` IoT Edge నడుస్తున్న కంప్యూటర్ యొక్క IP చిరునామా లేదా హోస్ట్ పేరుతో మార్చండి. దీన్ని `<file_Name>` పరీక్షించాల్సిన ఫైల్ పేరుతో మార్చండి.

    You will see the prediction results in the output:

    ```output
    {
        "created": "2021-07-05T21:44:39.573181",
        "id": "",
        "iteration": "",
        "predictions": [
            {
                "boundingBox": null,
                "probability": 0.9995615482330322,
                "tagId": "",
                "tagName": "ripe"
            },
            {
                "boundingBox": null,
                "probability": 0.0004384400090202689,
                "tagId": "",
                "tagName": "unripe"
            }
        ],
        "project": ""
    }
    ```

    > 💁 ఇక్కడ prediction key అందించాల్సిన అవసరం లేదు, ఎందుకంటే ఇది Azure వనరును ఉపయోగించడం లేదు. బదులుగా, పబ్లిక్ ఎండ్‌పాయింట్‌, API కీపై ఆధారపడకుండా, అంతర్గత భద్రతా అవసరాలకు అనుగుణంగా అంతర్గత నెట్‌వర్క్‌లో భద్రతను కాన్ఫిగర్ చేయాలి.

## మీ IoT Edge పరికరాన్ని ఉపయోగించండి

ఇప్పుడు మీ Image Classifierను IoT Edge పరికరానికి విస్తరించారు కాబట్టి, దాన్ని మీ IoT పరికరం నుంచి ఉపయోగించవచ్చు.

### పని - మీ IoT Edge పరికరాన్ని ఉపయోగించండి

IoT Edge క్లాసిఫైయర్‌ను ఉపయోగించి చిత్రాలను వర్గీకరించడానికి సంబంధిత గైడ్‌ను అనుసరించండి:

* [Arduino - Wio Terminal](wio-terminal.md)
* [సింగిల్-బోర్డ్ కంప్యూటర్ - Raspberry Pi/వర్చువల్ IoT పరికరం](single-board-computer.md)

### మోడల్‌కు మళ్లీ శిక్షణ ఇవ్వడం

IoT Edgeలో ఇమేజ్ క్లాసిఫైయర్‌లను నడపడంలో ఉన్న ప్రతికూలతల్లో ఒకటి, అవి మీ Custom Vision ప్రాజెక్ట్‌కు కనెక్ట్ అయి ఉండవు. Custom Visionలోని **అంచనాలు** ట్యాబ్‌ను చూస్తే, ఎడ్జ్ ఆధారిత క్లాసిఫైయర్‌తో వర్గీకరించిన చిత్రాలు కనిపించవు.

ఇది ఆశించిన ప్రవర్తనే - వర్గీకరణ కోసం చిత్రాలు క్లౌడ్‌కు పంపబడవు, కాబట్టి అవి క్లౌడ్‌లో అందుబాటులో ఉండవు. IoT Edgeని ఉపయోగించడంలో ఒక ప్రయోజనం గోప్యత: చిత్రాలు మీ నెట్‌వర్క్‌ను దాటి బయటకు వెళ్లవు. మరో ప్రయోజనం ఆఫ్‌లైన్‌లో పని చేయగలగడం; పరికరానికి ఇంటర్నెట్ కనెక్షన్ లేనప్పుడు చిత్రాలను అప్‌లోడ్ చేయాల్సిన అవసరం ఉండదు. ప్రతికూలత ఏమిటంటే, మీ మోడల్‌ను మెరుగుపరచడం - ఇమేజ్ క్లాసిఫైయర్‌ను మెరుగుపరచి మళ్లీ శిక్షణ ఇవ్వడానికి, చిత్రాలను మాన్యువల్‌గా మళ్లీ వర్గీకరించగలిగే మరో నిల్వ పద్ధతిని అమలు చేయాలి.

✅ క్లాసిఫైయర్‌కు మళ్లీ శిక్షణ ఇవ్వడానికి చిత్రాలను అప్‌లోడ్ చేసే మార్గాల గురించి ఆలోచించండి.

---

## 🚀 సవాలు

ఎడ్జ్ పరికరాల్లో AI మోడళ్లను నడపడం క్లౌడ్‌లో నడపడం కంటే వేగంగా ఉండవచ్చు - నెట్‌వర్క్ ప్రయాణ దూరం తక్కువగా ఉంటుంది. మోడల్‌ను నడిపే హార్డ్‌వేర్ క్లౌడ్‌లోని దానికంటే తక్కువ శక్తివంతమైనదైతే, అది నెమ్మదిగా కూడా ఉండవచ్చు.

సమయాలను కొలిచి, మీ ఎడ్జ్ పరికరానికి చేసే కాల్ క్లౌడ్‌కు చేసే కాల్ కంటే వేగంగా ఉందో నెమ్మదిగా ఉందో పోల్చండి. ఈ తేడాకు, లేదా తేడా లేకపోవడానికి గల కారణాల గురించి ఆలోచించండి. ప్రత్యేక హార్డ్‌వేర్‌ను ఉపయోగించి ఎడ్జ్‌లో AI మోడళ్లను మరింత వేగంగా నడిపే మార్గాలను పరిశోధించండి.

## ఉపన్యాసం తర్వాతి క్విజ్

[ఉపన్యాసం తర్వాతి క్విజ్](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/34)

## సమీక్ష & స్వీయ అధ్యయనం

* కంటైనర్‌ల గురించి మరింత చదవండి: [వికీపీడియాలో OS-స్థాయి వర్చువలైజేషన్ పేజీ](https://wikipedia.org/wiki/OS-level_virtualization)
* ఎడ్జ్ కంప్యూటింగ్ గురించి మరింత చదవండి; 5G ఎడ్జ్ కంప్యూటింగ్‌ను విస్తరించడంలో ఎలా సహాయపడుతుందనే అంశంపై దృష్టి సారించే [NetworkWorldలో ‘ఎడ్జ్ కంప్యూటింగ్ అంటే ఏమిటి, అది ఎందుకు ముఖ్యం?’ అనే వ్యాసం](https://www.networkworld.com/article/3224893/what-is-edge-computing-and-how-it-s-changing-the-network.html)
* IoT Edgeలో AI సేవలను నడపడం గురించి మరింత తెలుసుకోవడానికి, [Microsoft Channel9లో Learn Live భాగంగా, Edgeలో ముందే నిర్మించిన AI సేవతో భాషను గుర్తించడానికి Azure IoT Edgeను ఎలా ఉపయోగించాలో తెలిపే ఎపిసోడ్‌ను చూడండి](https://channel9.msdn.com/Shows/Learn-Live/Sharpen-Your-AI-Edge-Skills-Episode-4-Learn-How-to-Use-Azure-IoT-Edge-on-a-Pre-Built-AI-Service-on-t?WT.mc_id=academic-17441-jabenn)

## అసైన్‌మెంట్

[ఎడ్జ్‌లో ఇతర సేవలను నడపండి](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**అస్వీకరణ**:
ఈ పత్రం AI అనువాద సేవ [Co-op Translator](https://github.com/Azure/co-op-translator) ఉపయోగించి అనువదించబడింది. మేము ఖచ్చితత్వానికి ప్రయత్నిస్తున్నప్పటికీ, ఆటోమేటెడ్ అనువాదాలు తప్పులు లేదా అసమగ్రతలను కలిగి ఉండవచ్చు. దాని స్వదేశ భాషలో ఉన్న అసలు పత్రాన్ని అధికారం కలిగిన మూలంగా పరిగణించాలి. కీలకమైన సమాచారం కోసం, ప్రొఫెషనల్ మానవ అనువాదాన్ని సిఫారసు చేస్తాము. ఈ అనువాదం ఉపయోగం వల్ల కలిగే ఏవైనా అపార్థాలు లేదా తప్పుదారులు కోసం మేము బాధ్యత వహించము.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->