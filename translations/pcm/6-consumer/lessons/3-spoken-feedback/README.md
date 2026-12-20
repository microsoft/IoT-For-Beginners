# Set timer and give spoken feedback

![Sketchnote wey show wetin dis lesson cover](../../../../../translated_images/pcm/lesson-23.f38483e1d4df4828.webp)

> Sketchnote na work by [Nitya Narasimhan](https://github.com/nitya). Click di image make e big pass.

## Quiz before lesson

[Quiz before lesson](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/45)

## Introduction

Smart assistants no be device wey na only one side dey communicate. You go tok to dem, dem go answer you:

"Alexa, set a 3 minute timer"

"Okay, your timer don set for 3 minutes"

For di last 2 lessons, you learn how to take speech turn am to text, then pick out request to set timer from di text. For dis lesson, you go learn how to set timer for di IoT device, answer di user with spoken words to confirm di timer, and alert dem when di timer don finish.

For dis lesson we go cover:

* [Turn text to speech](#text-to-speech)
* [Set di timer](#set-the-timer)
* [Turn text to speech](#convert-text-to-speech)

## Turn text to speech

Turn text to speech, as di name show, na di process wey dem dey use turn text to audio wey get di text as spoken words. Di basic idea na to break di words for di text into di sounds wey dem make (wey dem dey call phonemes), then join audio for dose sounds together, either with audio wey dem record before or audio wey AI models generate.

![Di three stages wey text-to-speech systems dey usually get](../../../../../translated_images/pcm/tts-overview.193843cf3f5ee09f.webp)

Text-to-speech systems dey usually get 3 stages:

* Text analysis
* Linguistic analysis
* Wave-form generation

### Text analysis

Text analysis na to take di text wey dem provide, then turn am to words wey dem fit use generate speech. For example, if you turn "Hello world" to speech, you no need do text analysis; dem fit turn di two words to speech. But if you get "1234", dem fit need turn am either to di words "One thousand, two hundred thirty four" or "One, two, three, four", depending on di context. For "I have 1234 apples", e go be "One thousand, two hundred thirty four", but for "The child counted 1234", e go be "One, two, three, four".

Di words wey dem create no dey change only because of di language, but e fit change because of di locale for dat language too. For example, for American English, 120 na "One hundred twenty", but for British English na "One hundred and twenty", dem dey put "and" after di hundreds.

✅ Some other examples wey need text analysis na "in" wey dem dey use as short form of inch, and "st" wey fit mean saint or street. You fit think of other examples for your language of words wey fit get different meaning if context no dey?

Once dem don decide di words, dem go send dem for linguistic analysis.

### Linguistic analysis

Linguistic analysis dey break di words into phonemes. Phonemes no depend only on di letters dem use, but e depend on di other letters wey dey inside di word too. For example, for English, di 'a' sound for 'car' and 'care' no be di same. English get 44 different phonemes for di 26 letters for di alphabet; some letters share phonemes, like di same phoneme wey start 'circle' and 'serpent'.

✅ Do small research: Wetin be di phonemes for your language?

After dem don turn di words to phonemes, dem need add more data to help with intonation, wey mean to adjust tone or how long sound go last depending on di context. One example na for English, dem fit raise pitch to turn sentence to question; if pitch rise for di last word, e fit show say na question.

For example, di sentence "You have an apple" na statement wey dey talk say you get apple. If pitch rise for di end, and e rise for di word apple, di sentence go turn to question: "You have an apple?", wey dey ask if you get apple. Di linguistic analysis need use di question mark for di end decide to raise pitch.

Once dem don generate di phonemes, dem fit send dem for wave-form generation to produce di audio output.

### Wave-form generation

Di first electronic text-to-speech systems use one audio recording for each phoneme, so di voices sound very flat and like robot. Di linguistic analysis go produce phonemes, dem go load dem from database of sounds and join dem together to make audio.

✅ Do small research: Find some audio recordings from old speech synthesis systems. Compare dem with modern speech synthesis, like di one wey smart assistants dey use.

Newer wave-form generation dey use ML models wey dem build with deep learning (very big neural networks wey dey work in a way wey resemble neurons for brain) to produce voices wey sound more natural, and fit hard to tell apart from human voices.

> 💁 Dem fit train some of dese ML models again with transfer learning make dem sound like real people. Because of dis, e no make sense again to use voice as security system, even though banks dey try am more and more. Anybody wey get recording of just some minutes of your voice fit pretend to be you.

Dem dey train dese big ML models to combine all three steps into speech synthesizers wey work from beginning to end.

## Set di timer

To set di timer, your IoT device need call di REST endpoint wey you create with serverless code, then use di number of seconds wey e return to set timer.

### Task - call di serverless function to get di timer time

Follow di guide wey match your device to call di REST endpoint from your IoT device and set timer for di time wey you need:

* [Arduino - Wio Terminal](wio-terminal-set-timer.md)
* [Single-board computer - Raspberry Pi/Virtual IoT device](single-board-computer-set-timer.md)

## Turn text to speech

You fit use di same speech service wey you use turn speech to text to turn text back to speech, then play am through speaker for your IoT device. Dem go send di text wey dem need turn to di speech service, together with di type of audio wey dem need (like di sample rate), then e go return binary data wey contain di audio.

When you send dis request, you go send am with *Speech Synthesis Markup Language* (SSML), wey be markup language based on XML for speech synthesis applications. E dey set not only di text wey dem go turn, but di language of di text and di voice wey dem go use; dem fit even use am set speed, volume, and pitch for some or all di words for di text.

For example, dis SSML dey define request to turn di text "Your 3 minute 5 second time has been set" to speech with British English voice wey dem call `en-GB-MiaNeural`

```xml
<speak version='1.0' xml:lang='en-GB'>
    <voice xml:lang='en-GB' name='en-GB-MiaNeural'>
        Your 3 minute 5 second time has been set
    </voice>
</speak>
```

> 💁 Most text-to-speech systems get plenty voices for different languages, with accents wey match, like British English voice with English accent and New Zealand English voice with New Zealand accent.

### Task - turn text to speech

Follow di guide wey match your device to turn text to speech with your IoT device:

* [Arduino - Wio Terminal](wio-terminal-text-to-speech.md)
* [Single-board computer - Raspberry Pi](pi-text-to-speech.md)
* [Single-board computer - Virtual device](virtual-device-text-to-speech.md)

---

## 🚀 Challenge

SSML get ways to change how dem dey speak words, like to stress certain words, add pauses, or change pitch. Try some of dem, send different SSML from your IoT device and compare wetin come out. You fit read more about SSML, including how to change di way dem dey speak words for di [Speech Synthesis Markup Language (SSML) Version 1.1 specification from di World Wide Web consortium](https://www.w3.org/TR/speech-synthesis11/).

## Quiz after lesson

[Quiz after lesson](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/46)

## Review and study by yourself

* Read more about speech synthesis for di [speech synthesis page for Wikipedia](https://wikipedia.org/wiki/Speech_synthesis)
* Read more about how criminals dey use speech synthesis to steal for di [fake voices 'help cyber crooks steal cash' story for BBC news](https://www.bbc.com/news/technology-48908736)
* Learn more about di risks wey voice actors dey face from synthesized versions of their voices for di [this TikTok lawsuit is highlighting how AI is screwing over voice actors article for Vice](https://www.vice.com/en/article/z3xqwj/this-tiktok-lawsuit-is-highlighting-how-ai-is-screwing-over-voice-actors)

## Assignment

[Cancel di timer](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dis document don translate wit AI translation service [Co-op Translator](https://github.com/Azure/co-op-translator). Even tho we dey try make am correct, abeg make you know say automated translation fit get errors or mistakes. Di original document for dia own language na im be di correct source. For important info, make person wey sabi human translation do am. We no go responsible for any misunderstanding or wrong understanding wey fit happen because of dis translation.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->