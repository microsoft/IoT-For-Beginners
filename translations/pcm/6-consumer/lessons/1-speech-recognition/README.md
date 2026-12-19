# Use IoT device take recognize speech

![Sketchnote wey show wetin dis lesson dey teach](../../../../../translated_images/pcm/lesson-21.e34de51354d6606f.webp)

> Sketchnote na by [Nitya Narasimhan](https://github.com/nitya). Click di picture make e big pass.

Dis video dey give overview of Azure speech service, na topic wey we go cover for dis lesson:

[![How to start to use your Cognitive Services Speech resource from Microsoft Azure YouTube channel](https://img.youtube.com/vi/iW0Fw0l3mrA/0.jpg)](https://www.youtube.com/watch?v=iW0Fw0l3mrA)

> 🎥 Click di picture wey dey up to watch video

## Quiz before lesson

[Quiz before lesson](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/41)

## Introduction

'Alexa, set timer for 12 minutes'

'Alexa, wetin time remain for di timer'

'Alexa, set timer for 8 minutes wey dem call steam broccoli'

Smart devices dey show face more and more. No be only smart speakers like HomePods, Echos and Google Homes, but dem dey inside our phones, watches, and even light fittings and thermostats.

> 💁 I get at least 19 devices for my house wey get voice assistants, and na only the ones wey I know about be dat!

Voice control dey make things easier to access because e allow people wey movement dey hard for dem to use devices. E fit be permanent disability like person wey dem born without arms, or temporary disability like broken arms, or when your hands full with shopping or small pikin. Being able to control our houses with our voice instead of our hands dey open up plenty ways to access things. To shout 'Hey Siri, close my garage door' while you dey change baby and manage stubborn toddler fit make life small better, but e dey work.

One popular way people dey use voice assistants na to set timers, especially kitchen timers. To set plenty timers with only your voice dey help well-well for kitchen - no need to stop kneading dough, stirring soup, or clean dumpling filling from your hands before you use physical timer.

For dis lesson, you go learn how to add voice recognition to IoT devices. You go learn about microphones as sensors, how to capture audio from microphone wey connect to IoT device, and how to use AI change wetin e hear to text. For di rest of dis project, you go build smart kitchen timer wey fit set timers with your voice for different languages.

For dis lesson, we go cover:

* [Microphones](#microphones)
* [Capture audio from your IoT device](#capture-audio-from-your-iot-device)
* [Speech to text](#speech-to-text)
* [Change speech to text](#convert-speech-to-text)

## Microphones

Microphones na analog sensors wey dey change sound waves to electrical signals. Vibration for air dey make parts inside microphone move small-small, and dem dey cause small changes for electrical signals. Dem dey amplify di changes after dat to make electrical output.

### Different microphone types

Microphones dey come for plenty different types:

* Dynamic - Dynamic microphones get magnet wey dem attach to diaphragm wey dey move. E dey move inside wire coil and create electrical current. Dis na opposite of most loudspeakers, wey dey use electrical current to move magnet inside wire coil, move diaphragm and create sound. E mean say dem fit use speakers as dynamic microphones, and dynamic microphones as speakers. For devices like intercoms where person dey either listen or talk, but no dey do both together, one device fit work as speaker and microphone.

    Dynamic microphones no need power to work; na di microphone itself dey create di electrical signal.

    ![Patti Smith dey sing enter Shure SM58 (dynamic cardioid type) microphone](../../../../../translated_images/pcm/dynamic-mic.8babac890a2d80df.webp)

* Ribbon - Ribbon microphones dey similar to dynamic microphones, but dem get metal ribbon instead of diaphragm. Di ribbon dey move inside magnetic field and create electrical current. Like dynamic microphones, ribbon microphones no need power to work.

    ![Edmund Lowe, American actor, dey stand for radio microphone (wey dem label for (NBC) Blue Network), dey hold script, 1942](../../../../../translated_images/pcm/ribbon-mic.eacc8e092c7441ca.webp)

* Condenser - Condenser microphones get thin metal diaphragm and fixed metal backplate. Dem dey apply electricity to both of dem, and as diaphragm dey vibrate, di static charge between di plates dey change and create signal. Condenser microphones need power to work - dem dey call am *Phantom power*.

    ![C451B small-diaphragm condenser microphone by AKG Acoustics](../../../../../translated_images/pcm/condenser-mic.6f6ed5b76ca19e0e.webp)

* MEMS - Microelectromechanical systems microphones, or MEMS, na microphones wey dey on chip. Dem get diaphragm wey pressure dey affect, and dem carve am onto silicon chip. E dey work like condenser microphone. Dis microphones fit tiny well-well, and dem fit put dem inside circuitry.

    ![MEMS microphone wey dey on circuit board](../../../../../translated_images/pcm/mems-microphone.80574019e1f5e4d9.webp)

    For di picture wey dey up, di chip wey get label **LEFT** na MEMS microphone, and e get tiny diaphragm wey no reach one millimeter wide.

✅ Do small research: Which microphones dey around you - whether na for your computer, phone, headset or other devices. Wetin type of microphones dem be?

### Digital audio

Audio na analog signal wey carry plenty fine details. To change dis signal to digital, dem need to sample di audio thousands of times every second.

> 🎓 Sampling na to change audio signal to digital value wey represent di signal for dat time.

![Line chart wey show signal, with separate points for fixed intervals](../../../../../translated_images/pcm/sampling.6f4fadb3f2d9dfe7.webp)

Dem dey sample digital audio with Pulse Code Modulation, or PCM. PCM dey involve reading di signal voltage, then choosing di nearest separate value to dat voltage based on size wey dem set.

> 💁 You fit think of PCM as di sensor version of pulse width modulation, or PWM (Dem don cover PWM before for [lesson 3 of di getting started project](../../../1-getting-started/lessons/3-sensors-and-actuators/README.md#pulse-width-modulation)). PCM dey change analog signal to digital, while PWM dey change digital signal to analog.

For example, most streaming music services dey provide 16-bit or 24-bit audio. Dis one mean say dem dey change voltage to value wey fit inside 16-bit integer, or 24-bit integer. 16-bit audio dey fit di value inside number wey range from -32,768 to 32,767, while 24-bit dey range from −8,388,608 to 8,388,607. Di more bits wey dey, di closer di sample go be to wetin our ears really hear.

> 💁 You fit don hear about 8-bit audio, wey people dey often call LoFi. Dem dey sample dis audio with only 8-bits, so e range from -128 to 127. Di first computer audio no pass 8 bits because of hardware limits, so people dey often see am for old-school games.

Dem dey take dis samples thousands of times every second, with clear sample rates wey dem dey measure for KHz (thousands of readings every second). Streaming music services dey use 48KHz for most audio, but some 'lossless' audio dey use up to 96KHz or even 192KHz. Di higher di sample rate, di closer di audio go be to di original, up to one point. People dey argue whether humans fit hear difference above 48KHz.

✅ Do small research: If you dey use streaming music service, wetin sample rate and size e dey use? If you dey use CDs, wetin be di sample rate and size of CD audio?

Plenty different formats dey for audio data. You don probably hear about mp3 files - audio data wey dem compress to make am smaller without losing any quality. Dem dey often save uncompressed audio as WAV file - dis file get 44 bytes of header information, then raw audio data follow. Di header dey contain information like sample rate (for example, 16000 for 16KHz) and sample size (16 for 16-bit), and di number of channels. After di header, di WAV file get di raw audio data.

> 🎓 Channels mean how many different audio streams dey make up di audio. For example, stereo audio with left and right get 2 channels. For 7.1 surround sound for home theater system, e go get 8.

### Audio data size

Audio data big well-well. For example, if you capture uncompressed 16-bit audio at 16KHz (rate wey good enough to use with speech to text model), e go use 32KB of data for every second of audio:

* 16-bit mean say 2 bytes dey for each sample (1 byte na 8 bits).
* 16KHz na 16,000 samples every second.
* 16,000 x 2 bytes = 32,000 bytes every second.

E fit sound like small data, but if you dey use microcontroller wey memory no plenty, dis one fit be plenty. For example, Wio Terminal get 192KB memory, and e need use am store program code and variables. Even if your program code small well-well, you no fit capture more than 5 seconds of audio.

Microcontrollers fit use extra storage like SD cards or flash memory. When you dey build IoT device wey dey capture audio, you go need make sure say you get extra storage, and say your code dey write audio wey microphone capture straight to dat storage. When you dey send am go cloud, stream am from storage to web request. Dis way, you no go run out of memory because you try hold all di audio data inside memory at once.

## Capture audio from your IoT device

You fit connect microphone to your IoT device to capture audio, ready to change am to text. You fit also connect speakers to play audio. Dem go use dis for later lessons to give audio feedback, but e good make you set up speakers now so you fit test di microphone.

### Task - set up your microphone and speakers

Follow di guide wey match your IoT device to set up di microphone and speakers:

* [Arduino - Wio Terminal](wio-terminal-microphone.md)
* [Single-board computer - Raspberry Pi](pi-microphone.md)
* [Single-board computer - Virtual device](virtual-device-microphone.md)

### Task - capture audio

Follow di guide wey match your IoT device to capture audio:

* [Arduino - Wio Terminal](wio-terminal-audio.md)
* [Single-board computer - Raspberry Pi](pi-audio.md)
* [Single-board computer - Virtual device](virtual-device-audio.md)

## Speech to text

Speech to text, or speech recognition, na to use AI change words wey dey inside audio signal to text.

### Speech recognition models

To change speech to text, dem dey group samples from audio signal together and feed dem enter machine learning model wey dey use Recurrent Neural network (RNN). Dis na type of machine learning model wey fit use old data to make decision about new data wey dey come in. For example, RNN fit detect one group of audio samples as sound 'Hel', and when e receive another one wey e think say na sound 'lo', e fit join am with di sound wey come before, see say 'Hello' na correct word, and choose am as di result.

ML models dey always accept data wey get di same size every time. Di image classifier wey you build for one earlier lesson dey resize images to one fixed size and process dem. Speech models dey do di same thing; dem need to process audio chunks wey get fixed size. Di speech models need to join results from plenty predictions to get di answer, so dem fit know di difference between 'Hi' and 'Highway', or 'flock' and 'floccinaucinihilipilification'.

Speech models don also advance reach where dem fit understand context, and fit correct words wey dem detect as dem process more sounds. For example, if you talk say "I went to the shops to get two bananas and an apple too", you go use three words wey sound di same but spelling no be di same - to, two and too. Speech models fit understand di context and use di correct spelling of di word.

> 💁 Some speech services dey allow you customize dem so dem go work better for noisy places like factories, or with industry words like chemical names. Dem dey train dis customizations by giving dem sample audio and transcription, and dem dey use transfer learning, just like how you train image classifier with only small number of images for earlier lesson.

### Privacy

When you dey use speech to text for consumer IoT device, privacy matter well-well. Dis devices dey listen to audio all di time, so as consumer, you no go want make everything wey you talk dey go cloud and turn to text. E no go only use plenty Internet bandwidth, e go also cause serious privacy problems, especially when some smart device companies dey randomly choose audio for [people to check against di text wey dem generate, to help improve their model](https://www.theverge.com/2019/4/10/18305378/amazon-alexa-ai-voice-assistant-annotation-listen-private-recordings).

You only want your smart device to send audio go cloud for processing when you dey use am, no be when e hear audio for your house, wey fit include private meetings or intimate interactions. Na so most smart devices dey work: dem get *wake word*, one key phrase like "Alexa", "Hey Siri", or "OK Google" wey dey make di device 'wake up' and listen to wetin you dey talk until e detect say you don pause for your speech, wey show say you don finish to talk to di device.

> 🎓 Dem dey also call wake word detection *Keyword spotting* or *Keyword recognition*.

Dem dey detect these wake words for di device, no be for cloud. These smart devices get small AI models wey dey run for di device, dey listen for di wake word, and once dem detect am, dem start to stream di audio go cloud make dem recognize am. These models dey specialize well-well, and dem only dey listen for di wake word.

> 💁 Some tech companies dey add more privacy to their devices by dey do some speech-to-text conversion for di device. Apple don announce say as part of their 2021 iOS and macOS updates, dem go support speech-to-text conversion for device, and fit handle plenty requests without needing to use cloud. Na because their devices get powerful processors wey fit run ML models.

✅ Wetin you think be di privacy and ethical effects of storing di audio wey dem send go cloud? Make dem store this audio, and if yes, how? You think say using recordings for law enforcement worth losing privacy?

Wake word detection dey usually use one technique wey dem call TinyML, wey mean say dem dey convert ML models so dem fit run for microcontrollers. These models small in size, and dem dey use very little power to run.

To avoid di wahala of training and using wake word model, di smart timer wey you dey build for this lesson go use button to turn on speech recognition.

> 💁 If you wan try create wake word detection model wey go run for Wio Terminal or Raspberry Pi, check out this [Edge Impulse tutorial on responding to your voice](https://docs.edgeimpulse.com/docs/responding-to-your-voice). If you wan use your computer do this, you fit try di [Microsoft Docs quickstart on getting started with Custom Keyword](https://docs.microsoft.com/azure/cognitive-services/speech-service/keyword-recognition-overview?WT.mc_id=academic-17441-jabenn).

## Convert speech to text

![Speech services logo](../../../../../translated_images/pcm/azure-speech-logo.a1f08c4befb0159f.webp)

Just like image classification for one earlier project, some AI services don already dey ready to take speech as audio file and convert am to text. One such service na Speech Service, wey be part of Cognitive Services, pre-built AI services wey you fit use for your apps.

### Task - set up speech AI resource

1. Create Resource Group for this project wey dem call `smart-timer`

1. Use this command to create free speech resource:

    ```sh
    az cognitiveservices account create --name smart-timer \
                                        --resource-group smart-timer \
                                        --kind SpeechServices \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    Change `<location>` with di location wey you use when you create di Resource Group.

1. You go need API key to access di speech resource from your code. Run this command to get di key:

    ```sh
    az cognitiveservices account keys list --name smart-timer \
                                           --resource-group smart-timer \
                                           --output table
    ```

    Copy one of di keys.

### Task - convert speech to text

Follow di guide wey fit your IoT device to convert speech to text:

* [Arduino - Wio Terminal](wio-terminal-speech-to-text.md)
* [Single-board computer - Raspberry Pi](pi-speech-to-text.md)
* [Single-board computer - Virtual device](virtual-device-speech-to-text.md)

---

## 🚀 Challenge

Speech recognition don dey around for long time, and e dey improve steady. Research wetin e fit do now and compare how e don change over time, including how accurate machine transcriptions dey compared to human ones.

Wetin you think say go happen for speech recognition in future?

## Quiz after lecture

[Quiz after lecture](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/42)

## Review & Study by yourself

* Read about different microphone types and how dem dey work for di [article on di difference between dynamic and condenser microphones for Musician's HQ](https://musicianshq.com/whats-the-difference-between-dynamic-and-condenser-microphones/).
* Read more about Cognitive Services speech service for di [speech service documentation for Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/?WT.mc_id=academic-17441-jabenn)
* Read about keyword spotting for di [keyword recognition documentation for Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/keyword-recognition-overview?WT.mc_id=academic-17441-jabenn)

## Assignment

[](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dis document don translate wit AI translation service [Co-op Translator](https://github.com/Azure/co-op-translator). Even tho we dey try make am correct, abeg make you know say automated translation fit get errors or mistakes. Di original document for dia own language na im be di correct source. For important info, make person wey sabi human translation do am. We no go responsible for any misunderstanding or wrong understanding wey fit happen because of dis translation.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->