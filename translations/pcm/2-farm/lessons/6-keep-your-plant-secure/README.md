# Make sure your plant dey safe

![Sketchnote wey give overview of this lesson](../../../../../translated_images/pcm/lesson-10.829c86b80b9403bb.webp)

> Sketchnote na by [Nitya Narasimhan](https://github.com/nitya). Click the image to see am bigger.

## Quiz before lesson

[Quiz before lesson](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/19)

## Introduction

For the last few lessons, you don create IoT device wey dey monitor soil and connect am to cloud. But wetin go happen if hackers wey dey work for rival farmer fit take control of your IoT devices? Wetin if dem send high soil moisture readings so your plants no go ever get water, or turn on your watering system make e dey run all the time, kill your plants because dem get too much water, and make you spend plenty money on water?

For this lesson, you go learn how to secure IoT devices. Since na the last lesson for this project, you go also learn how to clean up your cloud resources and reduce any possible costs.

For this lesson, we go cover:

* [Why you need to secure IoT devices?](#why-do-you-need-to-secure-iot-devices)
* [Cryptography](#cryptography)
* [Secure your IoT devices](#secure-your-iot-devices)
* [Generate and use X.509 certificate](#generate-and-use-an-x.509-certificates)

> 🗑 Na the last lesson for this project, so after you finish this lesson and the assignment, no forget to clean up your cloud services. You go need the services to finish the assignment, so make sure say you finish am first.
>
> Check [the guide to clean up your project](../../../clean-up.md) if you need instructions on how to do am.

## Why you need to secure IoT devices?

IoT security mean say na only devices wey suppose connect go fit connect to your cloud IoT service and send telemetry to am, and na only your cloud service go fit send commands to your devices. IoT data fit also be personal, including medical or private data, so your whole application need to consider security to stop anybody from leaking this data.

If your IoT application no secure, plenty risks dey:

* Fake device fit send wrong data, make your application respond the wrong way. For example, dem fit send high soil moisture readings all the time, so your irrigation system no go ever turn on and your plants go die because dem no get water
* People wey no get permission fit read data from IoT devices, including personal or important business data
* Hackers fit send commands to control device in a way wey fit damage the device or hardware wey connect to am
* When hackers connect to IoT device, dem fit use am to enter other networks and access private systems
* People wey get bad intention fit access personal data and use am to blackmail person

These things dey happen for real life, and dem dey happen all the time. Some examples don come up for earlier lessons, but here be some more:

* For 2018, hackers use open WiFi access point on fish tank thermostat to enter casino network and steal data. [The Hacker News - Dem hack casino through thermometer for internet-connected fish tank](https://thehackernews.com/2018/04/iot-hacking-thermometer.html)
* For 2016, Mirai Botnet launch denial of service attack against Dyn, an Internet service provider, and shut down big parts of the Internet. This botnet use malware to connect to IoT devices like DVRs and cameras wey dey use default usernames and passwords, then use dem to launch the attack. [The Guardian - Experts say DDoS attack wey disrupt internet na the biggest of its kind for history](https://www.theguardian.com/technology/2016/oct/26/ddos-attack-dyn-mirai-botnet)
* Spiral Toys make database of people wey use their CloudPets connected toys dey available to everybody for Internet. [Troy Hunt - Data from connected CloudPets teddy bears leak and dem demand ransom, exposing children voice messages](https://www.troyhunt.com/data-from-connected-cloudpets-teddy-bears-leaked-and-ransomed-exposing-kids-voice-messages/).
* Strava tag runners wey you run pass and show their routes, so strangers fit know where you dey live. [Kim Komndo - Fitness app fit lead stranger straight to your house — change this setting](https://www.komando.com/security-privacy/strava-fitness-app-privacy/755349/).

✅ Do some research: Search for more examples of IoT hacks and IoT data leaks, especially with personal items like toothbrushes or scales wey connect to Internet. Think about how these hacks fit affect the victims or customers.

> 💁 Security na big topic, and this lesson go only cover some of the basics about connecting your device to cloud. Other topics wey we no go cover include checking for data changes as e dey move, hacking devices directly, or changes to device settings. IoT hacking na serious threat, and tools like [Azure Defender for IoT](https://azure.microsoft.com/services/azure-defender-for-iot/?WT.mc_id=academic-17441-jabenn) don dey developed. These tools dey similar to antivirus and security tools wey you fit get for your computer, but dem design am for small IoT devices wey no get plenty power.

## Cryptography

When device connect to IoT service, e dey use ID to identify itself. The problem be say person fit clone this ID — hacker fit set up bad device wey use the same ID as real device but dey send fake data.

![Both real and harmful devices fit use the same ID to send telemetry](../../../../../translated_images/pcm/iot-device-and-hacked-device-connecting.e0671675df74d6d9.webp)

One way to solve this na to change the data wey dem dey send into scrambled format, using some value wey only the device and cloud know to scramble the data. Dem dey call this process *encryption*, and the value wey dem use to encrypt the data na *encryption key*.

![If dem use encryption, na encrypted messages dem go accept; dem go reject the others](../../../../../translated_images/pcm/iot-device-and-hacked-device-connecting-encryption.5941aff601fc978f.webp)

The cloud service fit then change the data back to readable format, using process wey dem dey call *decryption*, using either the same encryption key or *decryption key*. If the key no fit decrypt the encrypted message, dem don hack the device and dem go reject the message.

The technique for encrypting and decrypting na *cryptography*.

### Early cryptography

The earliest types of cryptography na substitution ciphers, and dem don dey since 3,500 years ago. Substitution ciphers dey replace one letter with another. For example, [Caesar cipher](https://wikipedia.org/wiki/Caesar_cipher) dey shift the alphabet by a set number. Na only the person wey send the encrypted message and the person wey suppose receive am know how many letters to shift.

The [Vigenère cipher](https://wikipedia.org/wiki/Vigenère_cipher) carry this idea further by using words to encrypt text, so each letter for the original text shift by different number, instead of always shifting by the same number of letters.

People use cryptography for plenty different things, like protecting potter glaze recipe for ancient Mesopotamia, writing secret love notes for India, or keeping ancient Egyptian magic spells secret.

### Modern cryptography

Modern cryptography don advance well-well, so e hard to crack pass the old methods. Modern cryptography dey use complicated maths to encrypt data, with too many possible keys for brute force attacks to work.

People dey use cryptography for plenty different ways to make communication secure. If you dey read this page for GitHub, you fit notice say the website address start with *HTTPS*, meaning say the communication between your browser and GitHub web servers dey encrypted. If person fit read the internet traffic wey dey pass between your browser and GitHub, dem no go fit read the data because e dey encrypted. Your computer fit even encrypt all the data for your hard drive, so if person steal am, dem no go fit read any of your data without your password.

> 🎓 HTTPS mean HyperText Transfer Protocol **Secure**

Unfortunately, no be everything dey secure. Some devices no get security at all, some dey use keys wey easy to crack, and sometimes all devices of the same type dey use the same key. People don report say some very personal IoT devices all get the same password to connect to dem through WiFi or Bluetooth. If you fit connect to your own device, you fit connect to another person own. Once you connect, you fit access private data or control their device.

> 💁 Even though modern cryptography complex and people claim say e fit take billions of years to break encryption, quantum computing don make am possible to break all known encryption within very short time!

### Symmetric and asymmetric keys

Encryption get two types — symmetric and asymmetric.

**Symmetric** encryption dey use the same key to encrypt and decrypt data. Both the sender and receiver need to know the same key. This na the less secure type, because dem need to share the key somehow. Before sender fit send encrypted message to receiver, e fit need to send the key to the receiver first.

![Symmetric key encryption dey use the same key to encrypt and decrypt message](../../../../../translated_images/pcm/send-message-symmetric-key.a2e8ad0d495896ff.webp)

If person steal the key as e dey move, or hacker enter sender or receiver device and find the key, dem fit crack the encryption.

![Symmetric key encryption dey secure only if hacker no get the key — if dem get am, dem fit intercept and decrypt the message](../../../../../translated_images/pcm/send-message-symmetric-key-hacker.e7cb53db1707adfb.webp)

**Asymmetric** encryption dey use 2 keys — encryption key and decryption key, wey dem dey call public/private key pair. Dem dey use the public key to encrypt message, but e no fit decrypt am. Dem dey use the private key to decrypt message, but e no fit encrypt am.

![Asymmetric encryption dey use different keys to encrypt and decrypt. Dem dey send the encryption key to anybody wey wan send message, so dem fit encrypt the message before dem send am to the person wey get the keys](../../../../../translated_images/pcm/send-message-asymmetric.7abe327c62615b8c.webp)

The receiver dey share their public key, and the sender dey use am to encrypt the message. After dem send the message, the receiver go decrypt am with their private key. Asymmetric encryption more secure because the receiver keep the private key private and no dey share am. Anybody fit get the public key because na only to encrypt messages dem fit use am.

Symmetric encryption dey faster than asymmetric encryption, but asymmetric more secure. Some systems dey use both — dem use asymmetric encryption to encrypt and share the symmetric key, then use the symmetric key to encrypt all data. This make sharing the symmetric key between sender and receiver more secure, and make encrypting and decrypting data faster.

## Secure your IoT devices

You fit secure IoT devices with symmetric or asymmetric encryption. Symmetric easier, but e no too secure.

### Symmetric keys

When you set up your IoT device to work with IoT Hub, you use connection string. Example connection string be:

```output
HostName=soil-moisture-sensor.azure-devices.net;DeviceId=soil-moisture-sensor;SharedAccessKey=Bhry+ind7kKEIDxubK61RiEHHRTrPl7HUow8cEm/mU0=
```

This connection string get three parts wey semi-colons separate, and each part get key and value:

| Key | Value | Description |
| --- | ----- | ----------- |
| HostName | `soil-moisture-sensor.azure-devices.net` | The URL of the IoT Hub |
| DeviceId | `soil-moisture-sensor` | The device unique ID |
| SharedAccessKey | `Bhry+ind7kKEIDxubK61RiEHHRTrPl7HUow8cEm/mU0=` | Symmetric key wey the device and IoT Hub know |

The last part of this connection string, the `SharedAccessKey`, na the symmetric key wey both the device and IoT Hub know. The device no dey send this key to cloud, and cloud no dey send am to the device. Instead, dem dey use am to encrypt data wey dem send or receive.

✅ Do experiment. Wetin you think go happen if you change the `SharedAccessKey` part of the connection string when you dey connect your IoT device? Try am.

When the device first try to connect, e dey send shared access signature (SAS) token wey get the IoT Hub URL, timestamp wey show when the access signature go expire (usually 1 day from the current time), and signature. This signature get the URL and expiry time encrypted with the shared access key from the connection string.

The IoT Hub dey decrypt this signature with the shared access key, and if the value after decryption match the URL and expiry time, dem go allow the device to connect. E go also check say the current time no pass the expiry time, to stop bad device from capturing real device SAS token and using am.

This na simple and clever way to confirm say the sender na the correct device. When the sender send known data both in decrypted and encrypted form, the server fit check the device by making sure say when e decrypt the encrypted data, the result match the decrypted version wey dem send. If dem match, the sender and receiver get the same symmetric encryption key.

> 💁 Because the token get expiry time, your IoT device need to know the correct time, wey e usually dey get from [NTP](https://wikipedia.org/wiki/Network_Time_Protocol) server. If the time no correct, the connection go fail.

After dem connect, dem go encrypt all data wey the device send to IoT Hub, or IoT Hub send to the device, with the shared access key.

✅ Wetin you think go happen if plenty devices dey use the same connection string?

> 💁 E no good for security make you store dis key inside code. If hacker get your source code, dem fit get your key. E go still harder when you dey release code, because you go need compile am again with updated key for every device. E better make you load dis key from hardware security module — chip wey dey inside IoT device and dey store encrypted values wey your code fit read.
>
> When you dey learn IoT, e dey easier sometimes to put the key inside code, as you do for earlier lesson, but you gats make sure say dem no check in dis key to public source code control.

Devices get 2 keys, and 2 connection strings wey match dem. Dis one allow you change the keys — na to switch from one key to another if person compromise the first one, then generate the first key again.

### X.509 certificates

When you dey use asymmetric encryption with public/private key pair, you need give your public key to anybody wey wan send you data. The wahala be, how the person wey receive your key go know for sure say na really your public key, no be another person wey dey pretend to be you? Instead of giving person a key, you fit give am your public key inside certificate wey trusted third party don verify, and dem dey call am X.509 certificate.

X.509 certificates na digital documents wey get the public key part of the public/private key pair. Na usually one of many trusted organizations wey dem dey call [Certification authorities](https://wikipedia.org/wiki/Certificate_authority) (CAs), dey issue dem, and the CA dey sign dem digitally to show say the key dey valid and na you get am. You trust the certificate and say the public key belong to the person wey the certificate talk say e belong to, because you trust the CA, just as you go trust passport or driver license because you trust the country wey issue am. Certificates cost money, so you fit also 'self-sign' — na to create certificate by yourself and sign am yourself, for testing.

> 💁 Make you no ever use self-signed certificate for production release.

Dis certificates get plenty fields inside, including who the public key belong to, details of the CA wey issue am, how long e go remain valid, and the public key itself. Before you use certificate, e good make you verify am by checking say the original CA sign am.

✅ You fit read the full list of fields wey dey inside the certificate for the [Microsoft Understanding X.509 Public Key Certificates tutorial](https://docs.microsoft.com/azure/iot-hub/tutorial-x509-certificates?WT.mc_id=academic-17441-jabenn#certificate-fields)

When you dey use X.509 certificates, both the sender and the person wey receive am go get their own public and private keys, and both go still get X.509 certificates wey contain the public key. Dem go then exchange X.509 certificates somehow, use each other public keys to encrypt the data wey dem send, and use their own private key to decrypt the data wey dem receive.

![Instead of sharing public key, you fit share certificate. The person wey use the certificate fit check say na you send am by confirming with the certificate authority wey sign am.](../../../../../translated_images/pcm/send-message-certificate.9cc576ac1e46b76e.webp)

One big benefit of using X.509 certificates na say dem fit share am between devices. You fit create one certificate, upload am to IoT Hub, and use am for all your devices. Each device just need to know the private key to decrypt the messages wey e receive from IoT Hub.

Microsoft publish the certificate wey your device dey use to encrypt messages wey e send to IoT Hub. Na the same certificate wey plenty Azure services dey use, and sometimes dem dey build am inside the SDKs

> 💁 Remember, public key na public thing. You fit only use Azure public key to encrypt data wey you send to Azure, you no fit use am to decrypt data, so anybody fit share am everywhere, including inside source code. For example, you fit see am for the [Azure IoT C SDK source code](https://github.com/Azure/azure-iot-sdk-c/blob/master/certs/certs.c).

✅ Plenty technical talk dey around X.509 certificates. You fit read the meaning of some terms wey you fit come across for [The layman’s guide to X.509 certificate jargon](https://techcommunity.microsoft.com/t5/internet-of-things/the-layman-s-guide-to-x-509-certificate-jargon/ba-p/2203540?WT.mc_id=academic-17441-jabenn)

## Generate and use X.509 certificate

Na these steps you go follow to generate X.509 certificate:

1. Create public/private key pair. One of the algorithms wey dem dey use pass to generate public/private key pair na the one wey dem dey call [Rivest–Shamir–Adleman](https://wikipedia.org/wiki/RSA_(cryptosystem))(RSA).

1. Send the public key with the data wey go with am for signing, either by CA or by self-signing

Azure CLI get commands to create new device identity for IoT Hub, and automatically generate public/private key pair and create self-signed certificate.

> 💁 If you wan see all the steps one by one instead of using Azure CLI, you fit find am for the [Using OpenSSL to create self-signed certificates tutorial inside Microsoft IoT Hub documentation](https://docs.microsoft.com/azure/iot-hub/tutorial-x509-self-sign?WT.mc_id=academic-17441-jabenn)

### Task - create device identity with X.509 certificate

1. Run dis command to register the new device identity and automatically generate the keys and certificates:

    ```sh
    az iot hub device-identity create --device-id soil-moisture-sensor-x509 \
                                      --am x509_thumbprint \
                                      --output-dir . \
                                      --hub-name <hub_name>
    ```

    Change `<hub_name>` to the name wey you use for your IoT Hub.

    This will create a device with an ID of `soil-moisture-sensor-x509` to distinguish from the device identity you created in the last lesson. This command will also create 2 files in the current directory:

    * `soil-moisture-sensor-x509-key.pem` - this file contains the private key for the device.
    * `soil-moisture-sensor-x509-cert.pem` - this is the X.509 certificate file for the device.

    Keep these files safe! The private key file should not be checked into public source code control.

### Task - use X.509 certificate for your device code

Follow the guide wey match your device to connect your IoT device to cloud with X.509 certificate:

* [Arduino - Wio Terminal](wio-terminal-x509.md)
* [Single-board computer - Raspberry Pi/Virtual IoT device](single-board-computer-x509.md)

---

## 🚀 Challenge

You fit create, manage, and delete Azure services like Resource Groups and IoT Hubs in different ways. One way na to use the [Azure Portal](https://portal.azure.com?WT.mc_id=academic-17441-jabenn) — web interface wey get GUI to help you manage your Azure services.

Go to [portal.azure.com](https://portal.azure.com?WT.mc_id=academic-17441-jabenn) and check the portal. See whether you fit use am create IoT Hub, then delete am.

**Hint** - when you dey create services through the portal, you no need create Resource Group before you start; you fit create am while you dey create the service. Make sure say you delete am when you don finish!

You fit find plenty documentation, tutorials and guides about Azure Portal for the [Azure portal documentation](https://docs.microsoft.com/azure/azure-portal/?WT.mc_id=academic-17441-jabenn).

## Quiz after lecture

[Quiz after lecture](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/20)

## Review and study by yourself

* Read about the history of cryptography for the [History of cryptography page on Wikipedia](https://wikipedia.org/wiki/History_of_cryptography).
* Read about X.509 certificates for the [X.509 page on Wikipedia](https://wikipedia.org/wiki/X.509).

## Assignment

[Build new IoT device](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dis document don translate wit AI translation service [Co-op Translator](https://github.com/Azure/co-op-translator). Even tho we dey try make am correct, abeg make you know say automated translation fit get errors or mistakes. Di original document for dia own language na im be di correct source. For important info, make person wey sabi human translation do am. We no go responsible for any misunderstanding or wrong understanding wey fit happen because of dis translation.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->