# ನಿಮ್ಮ ಅಪ್ಲಿಕೇಶನ್‌ನ ತರ್ಕವನ್ನು ಕ್ಲೌಡ್‌ಗೆ ಸ್ಥಳಾಂತರಿಸಿ

![ಈ ಪಾಠದ ಸ್ಕೆಚ್‌ನೋಟ್ ಅವಲೋಕನ](../../../../../translated_images/kn/lesson-9.dfe99c8e891f48e1.webp)

> ಸ್ಕೆಚ್‌ನೋಟ್ ರಚಿಸಿದವರು [Nitya Narasimhan](https://github.com/nitya). ದೊಡ್ಡ ಆವೃತ್ತಿಯನ್ನು ನೋಡಲು ಚಿತ್ರದ ಮೇಲೆ ಕ್ಲಿಕ್ ಮಾಡಿ.


ಈ ಪಾಠವನ್ನು ಇದರ ಭಾಗವಾಗಿ ಬೋಧಿಸಲಾಯಿತು [IoT for Beginners Project 2 - Digital Agriculture ಸರಣಿ](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) ಇಂದಿನ [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![ಸರ್ವರ್‌ಲೆಸ್ ಕೋಡ್ ಬಳಸಿ ನಿಮ್ಮ IoT ಸಾಧನವನ್ನು ನಿಯಂತ್ರಿಸಿ](https://img.youtube.com/vi/VVZDcs5u1_I/0.jpg)](https://youtu.be/VVZDcs5u1_I)

## ಪೂರ್ವ-ಪಾಠದ ರಸಪ್ರಶ್ನೆ

[ಪೂರ್ವ-ಪಾಠದ ರಸಪ್ರಶ್ನೆ](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/17)

## ಪರಿಚಯ

ಕಳೆದ ಪಾಠದಲ್ಲಿ, ನಿಮ್ಮ ಸಸ್ಯದ ಮಣ್ಣಿನ ತೇವಾಂಶ ಮೇಲ್ವಿಚಾರಣೆ ಮತ್ತು ರಿಲೇ ನಿಯಂತ್ರಣವನ್ನು ಕ್ಲೌಡ್-ಆಧಾರಿತ IoT ಸೇವೆಗೆ ಹೇಗೆ ಸಂಪರ್ಕಿಸುವುದು ಎಂಬುದನ್ನು ನೀವು ಕಲಿತಿದ್ದೀರಿ. ಮುಂದಿನ ಹಂತವೆಂದರೆ ರಿಲೇಯ ಸಮಯವನ್ನು ನಿಯಂತ್ರಿಸುವ ಸರ್ವರ್ ಕೋಡ್ ಅನ್ನು ಕ್ಲೌಡ್‌ಗೆ ಸ್ಥಳಾಂತರಿಸುವುದು. ಈ ಪಾಠದಲ್ಲಿ ಸರ್ವರ್‌ಲೆಸ್ ಫಂಕ್ಷನ್‌ಗಳನ್ನು ಬಳಸಿ ಇದನ್ನು ಹೇಗೆ ಮಾಡುವುದು ಎಂಬುದನ್ನು ನೀವು ಕಲಿಯುವಿರಿ.

ಈ ಪಾಠದಲ್ಲಿ ನಾವು ಇವುಗಳನ್ನು ನೋಡುತ್ತೇವೆ:

* [ಸರ್ವರ್‌ಲೆಸ್ ಎಂದರೇನು?](#what-is-serverless)
* [ಸರ್ವರ್‌ಲೆಸ್ ಅಪ್ಲಿಕೇಶನ್ ರಚಿಸಿ](#create-a-serverless-application)
* [IoT Hub ಈವೆಂಟ್ ಟ್ರಿಗರ್ ರಚಿಸಿ](#create-an-iot-hub-event-trigger)
* [ಸರ್ವರ್‌ಲೆಸ್ ಕೋಡ್‌ನಿಂದ ನೇರ ವಿಧಾನ ವಿನಂತಿಗಳನ್ನು ಕಳುಹಿಸಿ](#send-direct-method-requests-from-serverless-code)
* [ನಿಮ್ಮ ಸರ್ವರ್‌ಲೆಸ್ ಕೋಡ್ ಅನ್ನು ಕ್ಲೌಡ್‌ಗೆ ನಿಯೋಜಿಸಿ](#deploy-your-serverless-code-to-the-cloud)

## ಸರ್ವರ್‌ಲೆಸ್ ಎಂದರೇನು?

ಸರ್ವರ್‌ಲೆಸ್ ಅಥವಾ ಸರ್ವರ್‌ಲೆಸ್ ಕಂಪ್ಯೂಟಿಂಗ್ ಎಂದರೆ, ವಿವಿಧ ರೀತಿಯ ಈವೆಂಟ್‌ಗಳಿಗೆ ಪ್ರತಿಕ್ರಿಯೆಯಾಗಿ ಕ್ಲೌಡ್‌ನಲ್ಲಿ ಕಾರ್ಯಗತಗೊಳ್ಳುವ ಸಣ್ಣ ಕೋಡ್ ಬ್ಲಾಕ್‌ಗಳನ್ನು ರಚಿಸುವುದು. ಈವೆಂಟ್ ಸಂಭವಿಸಿದಾಗ ನಿಮ್ಮ ಕೋಡ್ ಕಾರ್ಯಗತಗೊಳ್ಳುತ್ತದೆ ಮತ್ತು ಆ ಈವೆಂಟ್‌ಗೆ ಸಂಬಂಧಿಸಿದ ಡೇಟಾವನ್ನು ಅದಕ್ಕೆ ಒದಗಿಸಲಾಗುತ್ತದೆ. ಈ ಈವೆಂಟ್‌ಗಳು ವೆಬ್ ವಿನಂತಿಗಳು, ಸರದಿಗೆ ಸೇರಿಸಲಾದ ಸಂದೇಶಗಳು, ಡೇಟಾಬೇಸ್‌ನಲ್ಲಿನ ಡೇಟಾ ಬದಲಾವಣೆಗಳು ಅಥವಾ IoT ಸಾಧನಗಳು IoT ಸೇವೆಗೆ ಕಳುಹಿಸುವ ಸಂದೇಶಗಳು ಸೇರಿದಂತೆ ಅನೇಕ ಮೂಲಗಳಿಂದ ಬರಬಹುದು.

![IoT ಸೇವೆಯಿಂದ ಸರ್ವರ್‌ಲೆಸ್ ಸೇವೆಗೆ ಕಳುಹಿಸಲಾಗುವ ಈವೆಂಟ್‌ಗಳು; ಹಲವು ಫಂಕ್ಷನ್‌ಗಳು ಒಂದೇ ಸಮಯದಲ್ಲಿ ಕಾರ್ಯಗತಗೊಳ್ಳುವ ಮೂಲಕ ಅವೆಲ್ಲವನ್ನೂ ಒಂದೇ ಸಮಯದಲ್ಲಿ ಸಂಸ್ಕರಿಸುತ್ತವೆ](../../../../../translated_images/kn/iot-messages-to-serverless.0194da1cc0732bb7.webp)

> 💁 ನೀವು ಹಿಂದೆ ಡೇಟಾಬೇಸ್ ಟ್ರಿಗರ್‌ಗಳನ್ನು ಬಳಸಿದ್ದರೆ, ಸಾಲನ್ನು ಸೇರಿಸುವಂತಹ ಈವೆಂಟ್‌ನಿಂದ ಕೋಡ್ ಟ್ರಿಗರ್ ಆಗುವ ಇದೇ ಪ್ರಕ್ರಿಯೆ ಎಂದು ಇದನ್ನು ಪರಿಗಣಿಸಬಹುದು.

![ಒಂದೇ ಸಮಯದಲ್ಲಿ ಅನೇಕ ಈವೆಂಟ್‌ಗಳನ್ನು ಕಳುಹಿಸಿದಾಗ, ಅವೆಲ್ಲವನ್ನೂ ಒಂದೇ ಸಮಯದಲ್ಲಿ ನಿರ್ವಹಿಸಲು ಸರ್ವರ್‌ಲೆಸ್ ಸೇವೆಯ ಸಾಮರ್ಥ್ಯ ಹೆಚ್ಚುತ್ತದೆ](../../../../../translated_images/kn/serverless-scaling.f8c769adf0413fd1.webp)

ಈವೆಂಟ್ ಸಂಭವಿಸಿದಾಗ ಮಾತ್ರ ನಿಮ್ಮ ಕೋಡ್ ಕಾರ್ಯಗತಗೊಳ್ಳುತ್ತದೆ; ಬೇರೆ ಸಮಯದಲ್ಲಿ ನಿಮ್ಮ ಕೋಡ್ ಚಾಲನೆಯಲ್ಲಿರುವುದಿಲ್ಲ. ಈವೆಂಟ್ ಸಂಭವಿಸಿದಾಗ, ನಿಮ್ಮ ಕೋಡ್ ಲೋಡ್ ಆಗಿ ಕಾರ್ಯಗತಗೊಳ್ಳುತ್ತದೆ. ಇದರಿಂದ ಸರ್ವರ್‌ಲೆಸ್ ಬಹಳಷ್ಟು ವಿಸ್ತರಿಸಬಲ್ಲದು - ಒಂದೇ ಸಮಯದಲ್ಲಿ ಅನೇಕ ಈವೆಂಟ್‌ಗಳು ಸಂಭವಿಸಿದರೆ, ಕ್ಲೌಡ್ ಪೂರೈಕೆದಾರರು ತಮ್ಮ ಬಳಿ ಲಭ್ಯವಿರುವ ಯಾವುದೇ ಸರ್ವರ್‌ಗಳಲ್ಲಿ ನಿಮ್ಮ ಫಂಕ್ಷನ್ ಅನ್ನು ನಿಮಗೆ ಬೇಕಾದಷ್ಟು ಬಾರಿ ಒಂದೇ ಸಮಯದಲ್ಲಿ ಚಲಾಯಿಸಬಹುದು. ಇದರ ಒಂದು ಅನನುಕೂಲವೆಂದರೆ ಈವೆಂಟ್‌ಗಳ ನಡುವೆ ಮಾಹಿತಿಯನ್ನು ಹಂಚಿಕೊಳ್ಳಬೇಕಾದರೆ, ಅದನ್ನು ಮೆಮೊರಿಯಲ್ಲಿ ಸಂಗ್ರಹಿಸುವ ಬದಲು ಡೇಟಾಬೇಸ್‌ನಂತಹ ಸ್ಥಳದಲ್ಲಿ ಉಳಿಸಬೇಕು.

ನಿಮ್ಮ ಕೋಡ್ ಅನ್ನು ಈವೆಂಟ್‌ನ ವಿವರಗಳನ್ನು ಪ್ಯಾರಾಮೀಟರ್ ಆಗಿ ಸ್ವೀಕರಿಸುವ ಫಂಕ್ಷನ್ ರೂಪದಲ್ಲಿ ಬರೆಯಲಾಗುತ್ತದೆ. ಈ ಸರ್ವರ್‌ಲೆಸ್ ಫಂಕ್ಷನ್‌ಗಳನ್ನು ಬರೆಯಲು ನೀವು ಹಲವು ಬಗೆಯ ಪ್ರೋಗ್ರಾಮಿಂಗ್ ಭಾಷೆಗಳನ್ನು ಬಳಸಬಹುದು.

> 🎓 ಸರ್ವರ್‌ಲೆಸ್ ಅನ್ನು Functions as a service ಎಂದೂ ಕರೆಯುತ್ತಾರೆ (FaaS) ಏಕೆಂದರೆ ಪ್ರತಿ ಈವೆಂಟ್ ಟ್ರಿಗರ್ ಅನ್ನು ಕೋಡ್‌ನಲ್ಲಿನ ಫಂಕ್ಷನ್ ಆಗಿ ಕಾರ್ಯಗತಗೊಳಿಸಲಾಗುತ್ತದೆ.

ಹೆಸರಿನ ಹೊರತಾಗಿಯೂ, ಸರ್ವರ್‌ಲೆಸ್ ನಿಜವಾಗಿಯೂ ಸರ್ವರ್‌ಗಳನ್ನು ಬಳಸುತ್ತದೆ. ಈ ಹೆಸರಿನ ಕಾರಣವೆಂದರೆ, ಡೆವಲಪರ್ ಆಗಿ ನಿಮ್ಮ ಕೋಡ್ ಅನ್ನು ಚಲಾಯಿಸಲು ಬೇಕಾದ ಸರ್ವರ್‌ಗಳ ಬಗ್ಗೆ ನೀವು ಕಾಳಜಿ ವಹಿಸುವುದಿಲ್ಲ; ಈವೆಂಟ್‌ಗೆ ಪ್ರತಿಕ್ರಿಯೆಯಾಗಿ ನಿಮ್ಮ ಕೋಡ್ ಕಾರ್ಯಗತಗೊಳ್ಳುವುದು ಮಾತ್ರ ನಿಮಗೆ ಮುಖ್ಯ. ಕ್ಲೌಡ್ ಪೂರೈಕೆದಾರರು ಸರ್ವರ್‌ಲೆಸ್ *ರನ್‌ಟೈಮ್* ಸರ್ವರ್‌ಗಳ ಹಂಚಿಕೆ, ನೆಟ್‌ವರ್ಕಿಂಗ್, ಸಂಗ್ರಹಣೆ, CPU, ಮೆಮೊರಿ ಮತ್ತು ನಿಮ್ಮ ಕೋಡ್ ಕಾರ್ಯಗತಗೊಳಿಸಲು ಅಗತ್ಯವಿರುವ ಉಳಿದೆಲ್ಲವನ್ನೂ ನಿರ್ವಹಿಸುತ್ತದೆ. ಈ ಮಾದರಿಯಲ್ಲಿ ನೀವು ಪ್ರತಿ ಸರ್ವರ್‌ಗೆ ಪಾವತಿಸಲು ಸಾಧ್ಯವಿಲ್ಲ, ಏಕೆಂದರೆ ನಿರ್ದಿಷ್ಟ ಸರ್ವರ್ ಇಲ್ಲ. ಬದಲಿಗೆ, ನಿಮ್ಮ ಕೋಡ್ ಚಾಲನೆಯಲ್ಲಿರುವ ಸಮಯಕ್ಕೆ ಮತ್ತು ಬಳಸಿದ ಮೆಮೊರಿಯ ಪ್ರಮಾಣಕ್ಕೆ ಪಾವತಿಸುತ್ತೀರಿ.

> 💰 ಕ್ಲೌಡ್‌ನಲ್ಲಿ ಕೋಡ್ ಚಲಾಯಿಸಲು ಸರ್ವರ್‌ಲೆಸ್ ಅತ್ಯಂತ ಅಗ್ಗದ ವಿಧಾನಗಳಲ್ಲಿ ಒಂದಾಗಿದೆ. ಉದಾಹರಣೆಗೆ, ಇದನ್ನು ಬರೆಯುವ ಸಮಯದಲ್ಲಿ, ಒಂದು ಕ್ಲೌಡ್ ಪೂರೈಕೆದಾರರು ಶುಲ್ಕ ವಿಧಿಸಲು ಪ್ರಾರಂಭಿಸುವ ಮೊದಲು ನಿಮ್ಮ ಎಲ್ಲಾ ಸರ್ವರ್‌ಲೆಸ್ ಫಂಕ್ಷನ್‌ಗಳನ್ನು ಒಟ್ಟಾಗಿ ತಿಂಗಳಿಗೆ 1,000,000 ಬಾರಿ ಕಾರ್ಯಗತಗೊಳಿಸಲು ಅವಕಾಶ ನೀಡುತ್ತಾರೆ; ಅದಾದ ನಂತರ ಪ್ರತಿ 1,000,000 ಕಾರ್ಯಗತಗೊಳಿಸುವಿಕೆಗಳಿಗೆ US$0.20 ಶುಲ್ಕ ವಿಧಿಸುತ್ತಾರೆ. ನಿಮ್ಮ ಕೋಡ್ ಚಾಲನೆಯಲ್ಲಿಲ್ಲದಿದ್ದಾಗ, ನೀವು ಪಾವತಿಸುವುದಿಲ್ಲ.

IoT ಡೆವಲಪರ್ ಆಗಿ, ಸರ್ವರ್‌ಲೆಸ್ ಮಾದರಿ ನಿಮಗೆ ಸೂಕ್ತವಾಗಿದೆ. ನಿಮ್ಮ ಕ್ಲೌಡ್‌ನಲ್ಲಿ ಹೋಸ್ಟ್ ಮಾಡಲಾದ IoT ಸೇವೆಗೆ ಸಂಪರ್ಕಗೊಂಡಿರುವ ಯಾವುದೇ IoT ಸಾಧನದಿಂದ ಕಳುಹಿಸಲಾದ ಸಂದೇಶಗಳಿಗೆ ಪ್ರತಿಕ್ರಿಯೆಯಾಗಿ ಕರೆಯಲ್ಪಡುವ ಫಂಕ್ಷನ್ ಅನ್ನು ನೀವು ಬರೆಯಬಹುದು. ನಿಮ್ಮ ಕೋಡ್ ಕಳುಹಿಸಲಾದ ಎಲ್ಲಾ ಸಂದೇಶಗಳನ್ನು ನಿರ್ವಹಿಸುತ್ತದೆ, ಆದರೆ ಅಗತ್ಯವಿದ್ದಾಗ ಮಾತ್ರ ಚಾಲನೆಯಲ್ಲಿರುತ್ತದೆ.

✅ MQTT ಮೂಲಕ ಸಂದೇಶಗಳನ್ನು ಆಲಿಸುವ ಸರ್ವರ್ ಕೋಡ್ ಆಗಿ ನೀವು ಬರೆದ ಕೋಡ್ ಅನ್ನು ಹಿಂದಿರುಗಿ ನೋಡಿ. ಸರ್ವರ್‌ಲೆಸ್ ಬಳಸಿ ಇದು ಕ್ಲೌಡ್‌ನಲ್ಲಿ ಹೇಗೆ ಕಾರ್ಯನಿರ್ವಹಿಸಬಹುದು? ಸರ್ವರ್‌ಲೆಸ್ ಕಂಪ್ಯೂಟಿಂಗ್‌ಗೆ ಬೆಂಬಲ ನೀಡಲು ಕೋಡ್ ಅನ್ನು ಹೇಗೆ ಬದಲಾಯಿಸಬಹುದು ಎಂದು ನೀವು ಭಾವಿಸುತ್ತೀರಿ?

> 💁 ಕೋಡ್ ಕಾರ್ಯಗತಗೊಳಿಸುವುದರ ಜೊತೆಗೆ ಇತರ ಕ್ಲೌಡ್ ಸೇವೆಗಳಿಗೂ ಸರ್ವರ್‌ಲೆಸ್ ಮಾದರಿ ವಿಸ್ತರಿಸುತ್ತಿದೆ. ಉದಾಹರಣೆಗೆ, ಕ್ಲೌಡ್‌ನಲ್ಲಿ ಸರ್ವರ್‌ಲೆಸ್ ಬೆಲೆ ಮಾದರಿಯನ್ನು ಬಳಸುವ ಸರ್ವರ್‌ಲೆಸ್ ಡೇಟಾಬೇಸ್‌ಗಳು ಲಭ್ಯವಿವೆ. ಡೇಟಾಬೇಸ್‌ಗೆ ಮಾಡುವ ವಿನಂತಿಗೆ, ಉದಾಹರಣೆಗೆ ಪ್ರಶ್ನೆ ಅಥವಾ ಸೇರಿಸುವ ಕಾರ್ಯಕ್ಕೆ, ಸಾಮಾನ್ಯವಾಗಿ ಆ ವಿನಂತಿಯನ್ನು ಪೂರೈಸಲು ಮಾಡಿದ ಕೆಲಸದ ಪ್ರಮಾಣದ ಆಧಾರದ ಮೇಲೆ ನೀವು ಪಾವತಿಸುತ್ತೀರಿ. ಉದಾಹರಣೆಗೆ, ಪ್ರಾಥಮಿಕ ಕೀಲಿಯನ್ನು ಬಳಸಿಕೊಂಡು ಒಂದು ಸಾಲನ್ನು ಆಯ್ಕೆ ಮಾಡುವುದಕ್ಕೆ, ಹಲವು ಟೇಬಲ್‌ಗಳನ್ನು ಜೋಡಿಸಿ ಸಾವಿರಾರು ಸಾಲುಗಳನ್ನು ಹಿಂದಿರುಗಿಸುವ ಸಂಕೀರ್ಣ ಕಾರ್ಯಾಚರಣೆಯಿಗಿಂತ ಕಡಿಮೆ ವೆಚ್ಚವಾಗುತ್ತದೆ.

## ಸರ್ವರ್‌ಲೆಸ್ ಅಪ್ಲಿಕೇಶನ್ ರಚಿಸಿ

Microsoft‌ನ ಸರ್ವರ್‌ಲೆಸ್ ಕಂಪ್ಯೂಟಿಂಗ್ ಸೇವೆಯನ್ನು Azure Functions ಎಂದು ಕರೆಯಲಾಗುತ್ತದೆ.

![Azure Functions ಲೋಗೋ](../../../../../translated_images/kn/azure-functions-logo.1cfc8e3204c9c44a.webp)

ಕೆಳಗಿನ ಕಿರು ವೀಡಿಯೊದಲ್ಲಿ Azure Functions ಕುರಿತು ಅವಲೋಕನವಿದೆ

[![Azure Functions ಅವಲೋಕನದ ವೀಡಿಯೊ](https://img.youtube.com/vi/8-jz5f_JyEQ/0.jpg)](https://www.youtube.com/watch?v=8-jz5f_JyEQ)

> 🎥 ವೀಡಿಯೊ ವೀಕ್ಷಿಸಲು ಮೇಲಿನ ಚಿತ್ರದ ಮೇಲೆ ಕ್ಲಿಕ್ ಮಾಡಿ

✅ ಸ್ವಲ್ಪ ಸಮಯ ತೆಗೆದುಕೊಂಡು, Azure Functions‌ನ ಅವಲೋಕನವನ್ನು ಸಂಶೋಧಿಸಿ ಓದಿ [Microsoft Azure Functions ದಾಖಲೆಗಳಲ್ಲಿ](https://docs.microsoft.com/azure/azure-functions/functions-overview?WT.mc_id=academic-17441-jabenn).

Azure Functions ಬರೆಯಲು, ನಿಮಗೆ ಬೇಕಾದ ಭಾಷೆಯಲ್ಲಿ Azure Functions ಅಪ್ಲಿಕೇಶನ್‌ನಿಂದ ಪ್ರಾರಂಭಿಸಿ. ಆರಂಭದಿಂದಲೇ Azure Functions Python, JavaScript, TypeScript, C#, F#, Java ಮತ್ತು Powershell ಅನ್ನು ಬೆಂಬಲಿಸುತ್ತದೆ. ಈ ಪಾಠದಲ್ಲಿ Python‌ನಲ್ಲಿ Azure Functions ಅಪ್ಲಿಕೇಶನ್ ಬರೆಯುವುದನ್ನು ನೀವು ಕಲಿಯುವಿರಿ.

> 💁 HTTP ವಿನಂತಿಗಳನ್ನು ಬೆಂಬಲಿಸುವ ಯಾವುದೇ ಭಾಷೆಯಲ್ಲಿ ನಿಮ್ಮ ಫಂಕ್ಷನ್‌ಗಳನ್ನು ಬರೆಯಲು Azure Functions ಕಸ್ಟಮ್ ಹ್ಯಾಂಡ್ಲರ್‌ಗಳನ್ನೂ ಬೆಂಬಲಿಸುತ್ತದೆ; ಇದರಲ್ಲಿ COBOL ನಂತಹ ಹಳೆಯ ಭಾಷೆಗಳೂ ಸೇರಿವೆ.

Functions ಅಪ್ಲಿಕೇಶನ್‌ಗಳು ಒಂದು ಅಥವಾ ಹೆಚ್ಚಿನ *ಟ್ರಿಗರ್‌ಗಳನ್ನು* ಹೊಂದಿರುತ್ತವೆ - ಈವೆಂಟ್‌ಗಳಿಗೆ ಪ್ರತಿಕ್ರಿಯಿಸುವ ಫಂಕ್ಷನ್‌ಗಳು. ಒಂದೇ Functions ಅಪ್ಲಿಕೇಶನ್‌ನಲ್ಲಿ ಅನೇಕ ಟ್ರಿಗರ್‌ಗಳನ್ನು ಹೊಂದಿರಬಹುದು; ಅವೆಲ್ಲವೂ ಸಾಮಾನ್ಯ ಕಾನ್ಫಿಗರೇಶನ್ ಅನ್ನು ಹಂಚಿಕೊಳ್ಳುತ್ತವೆ. ಉದಾಹರಣೆಗೆ, ನಿಮ್ಮ Functions ಅಪ್ಲಿಕೇಶನ್‌ನ ಕಾನ್ಫಿಗರೇಶನ್ ಫೈಲ್‌ನಲ್ಲಿ ನಿಮ್ಮ IoT Hub‌ನ ಸಂಪರ್ಕ ವಿವರಗಳನ್ನು ಇರಿಸಬಹುದು; ಅಪ್ಲಿಕೇಶನ್‌ನಲ್ಲಿರುವ ಎಲ್ಲಾ ಫಂಕ್ಷನ್‌ಗಳು ಇದನ್ನು ಬಳಸಿ ಸಂಪರ್ಕ ಸಾಧಿಸಿ ಈವೆಂಟ್‌ಗಳನ್ನು ಆಲಿಸಬಹುದು.

### ಕಾರ್ಯ - Azure Functions ಟೂಲಿಂಗ್ ಅನ್ನು ಸ್ಥಾಪಿಸಿ

> ಇದನ್ನು ಬರೆಯುವ ಸಮಯದಲ್ಲಿ, Python ಪ್ರಾಜೆಕ್ಟ್‌ಗಳೊಂದಿಗೆ Azure Functions ಕೋಡ್ ಟೂಲ್‌ಗಳು Apple Silicon‌ನಲ್ಲಿ ಸಂಪೂರ್ಣವಾಗಿ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತಿಲ್ಲ. ಆದ್ದರಿಂದ ನೀವು Intel-ಆಧಾರಿತ Mac, Windows PC ಅಥವಾ Linux PC ಬಳಸಬೇಕಾಗುತ್ತದೆ.

Azure Functions‌ನ ಒಂದು ಉತ್ತಮ ವೈಶಿಷ್ಟ್ಯವೆಂದರೆ ಅವುಗಳನ್ನು ಸ್ಥಳೀಯವಾಗಿ ಚಲಾಯಿಸಬಹುದು. ಕ್ಲೌಡ್‌ನಲ್ಲಿ ಬಳಸುವ ಅದೇ ರನ್‌ಟೈಮ್ ಅನ್ನು ನಿಮ್ಮ ಕಂಪ್ಯೂಟರ್‌ನಲ್ಲಿ ಚಲಾಯಿಸಬಹುದು; ಇದರಿಂದ IoT ಸಂದೇಶಗಳಿಗೆ ಪ್ರತಿಕ್ರಿಯಿಸುವ ಕೋಡ್ ಬರೆದು ಸ್ಥಳೀಯವಾಗಿ ಚಲಾಯಿಸಬಹುದು. ಈವೆಂಟ್‌ಗಳನ್ನು ನಿರ್ವಹಿಸುವಾಗ ನಿಮ್ಮ ಕೋಡ್ ಅನ್ನು ಡೀಬಗ್ ಕೂಡ ಮಾಡಬಹುದು. ನಿಮ್ಮ ಕೋಡ್ ಬಗ್ಗೆ ನಿಮಗೆ ತೃಪ್ತಿಯಾದ ನಂತರ, ಅದನ್ನು ಕ್ಲೌಡ್‌ಗೆ ನಿಯೋಜಿಸಬಹುದು.

Azure Functions ಟೂಲಿಂಗ್ CLI ಆಗಿ ಲಭ್ಯವಿದ್ದು, ಇದನ್ನು Azure Functions Core Tools ಎಂದು ಕರೆಯಲಾಗುತ್ತದೆ.

1. ಇಲ್ಲಿನ ಸೂಚನೆಗಳನ್ನು ಅನುಸರಿಸಿ Azure Functions core tools ಅನ್ನು ಸ್ಥಾಪಿಸಿ [Azure Functions Core Tools ದಸ್ತಾವೇಜು](https://docs.microsoft.com/azure/azure-functions/functions-run-local?WT.mc_id=academic-17441-jabenn)

1. VS Code ಗಾಗಿ Azure Functions ವಿಸ್ತರಣೆಯನ್ನು ಸ್ಥಾಪಿಸಿ. ಈ ವಿಸ್ತರಣೆಯು Azure Functions ರಚಿಸಲು, ಡೀಬಗ್ ಮಾಡಲು ಮತ್ತು ನಿಯೋಜಿಸಲು ಬೆಂಬಲ ಒದಗಿಸುತ್ತದೆ. ನೋಡಿ [Azure Functions ವಿಸ್ತರಣೆಯ ದಸ್ತಾವೇಜು](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-azuretools.vscode-azurefunctions) VS Code‌ನಲ್ಲಿ ಈ ವಿಸ್ತರಣೆಯನ್ನು ಸ್ಥಾಪಿಸುವ ಸೂಚನೆಗಳಿಗಾಗಿ.

ನಿಮ್ಮ Azure Functions ಅಪ್ಲಿಕೇಶನ್ ಅನ್ನು ಕ್ಲೌಡ್‌ಗೆ ನಿಯೋಜಿಸಿದಾಗ, ಅಪ್ಲಿಕೇಶನ್ ಫೈಲ್‌ಗಳು ಮತ್ತು ಲಾಗ್ ಫೈಲ್‌ಗಳಂತಹವುಗಳನ್ನು ಸಂಗ್ರಹಿಸಲು ಸ್ವಲ್ಪ ಪ್ರಮಾಣದ ಕ್ಲೌಡ್ ಸಂಗ್ರಹಣೆಯನ್ನು ಬಳಸಬೇಕಾಗುತ್ತದೆ. ನಿಮ್ಮ Functions ಅಪ್ಲಿಕೇಶನ್ ಅನ್ನು ಸ್ಥಳೀಯವಾಗಿ ಚಲಾಯಿಸಿದಾಗಲೂ ಕ್ಲೌಡ್ ಸಂಗ್ರಹಣೆಗೆ ಸಂಪರ್ಕಿಸಬೇಕು. ಆದರೆ ನೈಜ ಕ್ಲೌಡ್ ಸಂಗ್ರಹಣೆಯನ್ನು ಬಳಸುವ ಬದಲು, [Azurite](https://github.com/Azure/Azurite)ಎಂಬ ಸಂಗ್ರಹಣೆ ಎಮ್ಯುಲೇಟರ್ ಅನ್ನು ಬಳಸಬಹುದು. ಇದು ಸ್ಥಳೀಯವಾಗಿ ಚಲಿಸಿದರೂ ಕ್ಲೌಡ್ ಸಂಗ್ರಹಣೆಯಂತೆ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತದೆ.

> 🎓 Azure Functions ಬಳಸುವ ಸಂಗ್ರಹಣೆಯು Azure Storage Account ಆಗಿರುತ್ತದೆ. ಈ ಖಾತೆಗಳು ಫೈಲ್‌ಗಳು, ಬ್ಲಾಬ್‌ಗಳು, ಟೇಬಲ್‌ಗಳಲ್ಲಿನ ಡೇಟಾ ಅಥವಾ ಸರದಿಗಳಲ್ಲಿನ ಡೇಟಾವನ್ನು ಸಂಗ್ರಹಿಸಬಹುದು. Functions ಅಪ್ಲಿಕೇಶನ್ ಮತ್ತು ವೆಬ್ ಅಪ್ಲಿಕೇಶನ್‌ನಂತಹ ಹಲವು ಅಪ್ಲಿಕೇಶನ್‌ಗಳ ನಡುವೆ ನೀವು ಒಂದು ಸಂಗ್ರಹಣೆ ಖಾತೆಯನ್ನು ಹಂಚಿಕೊಳ್ಳಬಹುದು.

1. Azurite ಒಂದು Node.js ಅಪ್ಲಿಕೇಶನ್ ಆಗಿರುವುದರಿಂದ, ನೀವು Node.js ಅನ್ನು ಸ್ಥಾಪಿಸಬೇಕಾಗುತ್ತದೆ. ಡೌನ್‌ಲೋಡ್ ಮತ್ತು ಸ್ಥಾಪನೆಯ ಸೂಚನೆಗಳನ್ನು ಇಲ್ಲಿ ಕಾಣಬಹುದು [Node.js ವೆಬ್‌ಸೈಟ್](https://nodejs.org/). ನೀವು Mac ಬಳಸುತ್ತಿದ್ದರೆ, ಇದನ್ನು ಇಲ್ಲಿಂದಲೂ ಸ್ಥಾಪಿಸಬಹುದು [Homebrew](https://formulae.brew.sh/formula/node).

1. ಕೆಳಗಿನ ಆಜ್ಞೆಯನ್ನು ಬಳಸಿ Azurite ಅನ್ನು ಸ್ಥಾಪಿಸಿ (`npm` Node.js ಅನ್ನು ಸ್ಥಾಪಿಸಿದಾಗ ಸ್ಥಾಪಿಸಲಾಗುವ ಒಂದು ಟೂಲ್):

    ```sh
    npm install -g azurite
    ```

1. ಎಂಬ ಹೆಸರಿನ ಫೋಲ್ಡರ್ ರಚಿಸಿ `azurite` ಡೇಟಾವನ್ನು ಸಂಗ್ರಹಿಸಲು Azurite ಬಳಸುವಂತೆ:

    ```sh
    mkdir azurite
    ```

1. ಈ ಹೊಸ ಫೋಲ್ಡರ್ ಅನ್ನು ಒದಗಿಸಿ Azurite ಅನ್ನು ಚಲಾಯಿಸಿ:

    ```sh
    azurite --location azurite
    ```

    Azurite ಸಂಗ್ರಹಣೆ ಎಮ್ಯುಲೇಟರ್ ಪ್ರಾರಂಭವಾಗಿ, ಸ್ಥಳೀಯ Functions ರನ್‌ಟೈಮ್ ಸಂಪರ್ಕಿಸಲು ಸಿದ್ಧವಾಗುತ್ತದೆ.

    ```output
    ➜  ~ azurite --location azurite  
    Azurite Blob service is starting at http://127.0.0.1:10000
    Azurite Blob service is successfully listening at http://127.0.0.1:10000
    Azurite Queue service is starting at http://127.0.0.1:10001
    Azurite Queue service is successfully listening at http://127.0.0.1:10001
    Azurite Table service is starting at http://127.0.0.1:10002
    Azurite Table service is successfully listening at http://127.0.0.1:10002
    ```

### ಕಾರ್ಯ - Azure Functions ಪ್ರಾಜೆಕ್ಟ್ ರಚಿಸಿ

ಹೊಸ Functions ಅಪ್ಲಿಕೇಶನ್ ರಚಿಸಲು Azure Functions CLI ಅನ್ನು ಬಳಸಬಹುದು.

1. ನಿಮ್ಮ Functions ಅಪ್ಲಿಕೇಶನ್‌ಗಾಗಿ ಫೋಲ್ಡರ್ ರಚಿಸಿ ಮತ್ತು ಅದಕ್ಕೆ ನ್ಯಾವಿಗೇಟ್ ಮಾಡಿ. ಇದಕ್ಕೆ ಈ ಹೆಸರಿಡಿ `soil-moisture-trigger`

    ```sh
    mkdir soil-moisture-trigger
    cd soil-moisture-trigger
    ```

1. ಈ ಫೋಲ್ಡರ್‌ನಲ್ಲಿ Python ವರ್ಚುವಲ್ ಪರಿಸರವನ್ನು ರಚಿಸಿ:

    ```sh
    python3 -m venv .venv
    ```

1. ವರ್ಚುವಲ್ ಪರಿಸರವನ್ನು ಸಕ್ರಿಯಗೊಳಿಸಿ:

    * Windows‌ನಲ್ಲಿ:
        * ನೀವು Command Prompt ಅಥವಾ Windows Terminal ಮೂಲಕ Command Prompt ಬಳಸುತ್ತಿದ್ದರೆ, ಹೀಗೆ ಚಲಾಯಿಸಿ:

            ```cmd
            .venv\Scripts\activate.bat
            ```

        * ನೀವು PowerShell ಬಳಸುತ್ತಿದ್ದರೆ, ಹೀಗೆ ಚಲಾಯಿಸಿ:

            ```powershell
            .\.venv\Scripts\Activate.ps1
            ```

    * macOS ಅಥವಾ Linux‌ನಲ್ಲಿ, ಹೀಗೆ ಚಲಾಯಿಸಿ:

        ```cmd
        source ./.venv/bin/activate
        ```

    > 💁 ಈ ಆಜ್ಞೆಗಳನ್ನು ವರ್ಚುವಲ್ ಪರಿಸರವನ್ನು ರಚಿಸಲು ಆಜ್ಞೆಯನ್ನು ಚಲಾಯಿಸಿದ ಅದೇ ಸ್ಥಳದಿಂದ ಚಲಾಯಿಸಬೇಕು. ನೀವು ಎಂದಿಗೂ `.venv` ಫೋಲ್ಡರ್‌ಗೆ ನ್ಯಾವಿಗೇಟ್ ಮಾಡುವ ಅಗತ್ಯವಿಲ್ಲ. ಸಕ್ರಿಯಗೊಳಿಸುವ ಆಜ್ಞೆ, ಪ್ಯಾಕೇಜ್‌ಗಳನ್ನು ಸ್ಥಾಪಿಸುವ ಯಾವುದೇ ಆಜ್ಞೆಗಳು ಅಥವಾ ಕೋಡ್ ಚಲಾಯಿಸುವ ಆಜ್ಞೆಗಳನ್ನು ವರ್ಚುವಲ್ ಪರಿಸರವನ್ನು ರಚಿಸಿದಾಗ ನೀವು ಇದ್ದ ಫೋಲ್ಡರ್‌ನಿಂದಲೇ ಚಲಾಯಿಸಬೇಕು.

1. ಈ ಫೋಲ್ಡರ್‌ನಲ್ಲಿ Functions ಅಪ್ಲಿಕೇಶನ್ ರಚಿಸಲು ಕೆಳಗಿನ ಆಜ್ಞೆಯನ್ನು ಚಲಾಯಿಸಿ:

    ```sh
    func init --worker-runtime python soil-moisture-trigger
    ```

    ಇದು ಪ್ರಸ್ತುತ ಫೋಲ್ಡರ್‌ನಲ್ಲಿ ಮೂರು ಫೈಲ್‌ಗಳನ್ನು ರಚಿಸುತ್ತದೆ:

    * `host.json` - this JSON document contains settings for your Functions app. You won't need to modify these settings.
    * `local.settings.json` - this JSON document contains settings your app would use when running locally, such as connection strings for your IoT Hub. These settings are local only, and should not be added to source code control. When you deploy the app to the cloud, these settings are not deployed, instead your settings are loaded from application settings. This will be covered later in this lesson.
    * `requirements.txt` - this is a [Pip requirements file](https://pip.pypa.io/en/stable/user_guide/#requirements-files) that contains the Pip packages needed to run your Functions app.

1. ಈ `local.settings.json` ಫೈಲ್‌ನಲ್ಲಿ Functions ಅಪ್ಲಿಕೇಶನ್ ಬಳಸುವ ಸಂಗ್ರಹಣೆ ಖಾತೆಯ ಸೆಟ್ಟಿಂಗ್ ಇದೆ. ಪೂರ್ವನಿಯೋಜಿತವಾಗಿ ಇದು ಖಾಲಿಯಾಗಿರುವುದರಿಂದ, ಇದಕ್ಕೆ ಮೌಲ್ಯವನ್ನು ನಿಗದಿಪಡಿಸಬೇಕು. Azurite ಸ್ಥಳೀಯ ಸಂಗ್ರಹಣೆ ಎಮ್ಯುಲೇಟರ್‌ಗೆ ಸಂಪರ್ಕಿಸಲು, ಈ ಮೌಲ್ಯವನ್ನು ಕೆಳಗಿನಂತೆ ಹೊಂದಿಸಿ:

    ```json
    "AzureWebJobsStorage": "UseDevelopmentStorage=true",
    ```

1. requirements ಫೈಲ್ ಬಳಸಿ ಅಗತ್ಯವಿರುವ Pip ಪ್ಯಾಕೇಜ್‌ಗಳನ್ನು ಸ್ಥಾಪಿಸಿ:

    ```sh
    pip install -r requirements.txt
    ```

    > 💁 ಅಗತ್ಯವಿರುವ Pip ಪ್ಯಾಕೇಜ್‌ಗಳು ಈ ಫೈಲ್‌ನಲ್ಲಿರಬೇಕು. ಆಗ Functions ಅಪ್ಲಿಕೇಶನ್ ಅನ್ನು ಕ್ಲೌಡ್‌ಗೆ ನಿಯೋಜಿಸಿದಾಗ, ಸರಿಯಾದ ಪ್ಯಾಕೇಜ್‌ಗಳನ್ನು ಸ್ಥಾಪಿಸಿರುವುದನ್ನು ರನ್‌ಟೈಮ್ ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಬಹುದು.

1. ಎಲ್ಲವೂ ಸರಿಯಾಗಿ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತಿದೆಯೇ ಎಂದು ಪರೀಕ್ಷಿಸಲು, ನೀವು Functions ರನ್‌ಟೈಮ್ ಅನ್ನು ಪ್ರಾರಂಭಿಸಬಹುದು. ಇದನ್ನು ಮಾಡಲು ಕೆಳಗಿನ ಆಜ್ಞೆಯನ್ನು ಚಲಾಯಿಸಿ:

    ```sh
    func start
    ```

    ರನ್‌ಟೈಮ್ ಪ್ರಾರಂಭವಾಗುವುದನ್ನು ಮತ್ತು ಯಾವುದೇ ಜಾಬ್ ಫಂಕ್ಷನ್‌ಗಳನ್ನು ಕಂಡುಹಿಡಿಯಲಾಗಿಲ್ಲ ಎಂದು ವರದಿ ಮಾಡುವುದನ್ನು ನೀವು ನೋಡುತ್ತೀರಿ (ಟ್ರಿಗರ್‌ಗಳು).

    ```output
    (.venv) ➜  soil-moisture-trigger func start
    Found Python version 3.9.1 (python3).
    
    Azure Functions Core Tools
    Core Tools Version:       3.0.3442 Commit hash: 6bfab24b2743f8421475d996402c398d2fe4a9e0  (64-bit)
    Function Runtime Version: 3.0.15417.0
    
    [2021-05-05T01:24:46.795Z] No job functions found.
    ```

    > ⚠️ ಫೈರ್‌ವಾಲ್ ಸೂಚನೆ ಕಾಣಿಸಿಕೊಂಡರೆ, ಪ್ರವೇಶವನ್ನು ಅನುಮತಿಸಿ; ಏಕೆಂದರೆ `func` ಅಪ್ಲಿಕೇಶನ್‌ಗೆ ನಿಮ್ಮ ನೆಟ್‌ವರ್ಕ್‌ನಿಂದ ಓದಲು ಮತ್ತು ಅದಕ್ಕೆ ಬರೆಯಲು ಸಾಧ್ಯವಾಗಬೇಕು.

    > ⚠️ If you are using macOS, there may be warnings in the output:
    >
    > ```output
    > (.venv) ➜  soil-moisture-trigger func start
    > Found Python version 3.9.1 (python3).
    >
    > Azure Functions Core Tools
    > Core Tools Version:       3.0.3442 Commit hash: 6bfab24b2743f8421475d996402c398d2fe4a9e0  (64-bit)
    > Function Runtime Version: 3.0.15417.0
    >
    > [2021-06-16T08:18:28.315Z] Cannot create directory for shared memory usage: /dev/shm/AzureFunctions
    > [2021-06-16T08:18:28.316Z] System.IO.FileSystem: Access to the path '/dev/shm/AzureFunctions' is denied. Operation not permitted.
    > [2021-06-16T08:18:30.361Z] No job functions found.
    > ```
    >
    > Functions ಅಪ್ಲಿಕೇಶನ್ ಸರಿಯಾಗಿ ಪ್ರಾರಂಭವಾಗಿ ಚಾಲನೆಯಲ್ಲಿರುವ ಫಂಕ್ಷನ್‌ಗಳನ್ನು ಪಟ್ಟಿ ಮಾಡಿದರೆ, ಇವುಗಳನ್ನು ನೀವು ನಿರ್ಲಕ್ಷಿಸಬಹುದು. ಇಲ್ಲಿ ಉಲ್ಲೇಖಿಸಿದಂತೆ [Microsoft Docs Q&A ಯಲ್ಲಿನ ಈ ಪ್ರಶ್ನೆಯಲ್ಲಿ](https://docs.microsoft.com/answers/questions/396617/azure-functions-core-tools-error-osx-devshmazurefu.html?WT.mc_id=academic-17441-jabenn) ಇದನ್ನು ನಿರ್ಲಕ್ಷಿಸಬಹುದು.

1. ಒತ್ತುವ ಮೂಲಕ Functions ಅಪ್ಲಿಕೇಶನ್ ಅನ್ನು ನಿಲ್ಲಿಸಿ `ctrl+c`.

1. ಪ್ರಸ್ತುತ ಫೋಲ್ಡರ್ ಅನ್ನು VS Code‌ನಲ್ಲಿ ತೆರೆಯಿರಿ. ಅದಕ್ಕಾಗಿ VS Code ತೆರೆಯಿರಿ ಮತ್ತು ನಂತರ ಈ ಫೋಲ್ಡರ್ ತೆರೆಯಿರಿ, ಅಥವಾ ಈ ಕೆಳಗಿನ ಆಜ್ಞೆಯನ್ನು ಚಲಾಯಿಸಿ:

    ```sh
    code .
    ```

    VS Code ನಿಮ್ಮ Functions ಪ್ರಾಜೆಕ್ಟ್ ಅನ್ನು ಪತ್ತೆಹಚ್ಚಿ, ಹೀಗೆ ಹೇಳುವ ಅಧಿಸೂಚನೆಯನ್ನು ತೋರಿಸುತ್ತದೆ:

    ```output
    Detected an Azure Functions Project in folder "soil-moisture-trigger" that may have been created outside of
    VS Code. Initialize for optimal use with VS Code?
    ```

    ![ಅಧಿಸೂಚನೆ](../../../../../translated_images/kn/vscode-azure-functions-init-notification.bd19b49229963edb.webp)

    Select **Yes** from this notification.

1. VS Code ಟರ್ಮಿನಲ್‌ನಲ್ಲಿ Python ವರ್ಚುವಲ್ ಪರಿಸರ ಚಾಲನೆಯಲ್ಲಿದೆ ಎಂಬುದನ್ನು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ. ಅಗತ್ಯವಿದ್ದರೆ ಅದನ್ನು ನಿಲ್ಲಿಸಿ ಮರುಪ್ರಾರಂಭಿಸಿ.

## IoT Hub ಈವೆಂಟ್ ಟ್ರಿಗರ್ ರಚಿಸಿ

Functions ಅಪ್ಲಿಕೇಶನ್ ನಿಮ್ಮ ಸರ್ವರ್‌ಲೆಸ್ ಕೋಡ್‌ನ ಚೌಕಟ್ಟಾಗಿದೆ. IoT Hub ಈವೆಂಟ್‌ಗಳಿಗೆ ಪ್ರತಿಕ್ರಿಯಿಸಲು, ಈ ಅಪ್ಲಿಕೇಶನ್‌ಗೆ IoT Hub ಟ್ರಿಗರ್ ಅನ್ನು ಸೇರಿಸಬಹುದು. ಈ ಟ್ರಿಗರ್ IoT Hubಗೆ ಕಳುಹಿಸಲಾದ ಸಂದೇಶಗಳ ಸ್ಟ್ರೀಮ್‌ಗೆ ಸಂಪರ್ಕ ಹೊಂದಿ ಅವುಗಳಿಗೆ ಪ್ರತಿಕ್ರಿಯಿಸಬೇಕು. ಈ ಸಂದೇಶಗಳ ಸ್ಟ್ರೀಮ್ ಪಡೆಯಲು, ನಿಮ್ಮ ಟ್ರಿಗರ್ IoT Hubs‌ನ *ಈವೆಂಟ್ ಹಬ್‌ಗೆ ಹೊಂದುವ ಎಂಡ್‌ಪಾಯಿಂಟ್*.

IoT Hub, Azure Event Hubs ಎಂಬ ಮತ್ತೊಂದು Azure ಸೇವೆಯನ್ನು ಆಧರಿಸಿದೆ. Event Hubs ಸಂದೇಶಗಳನ್ನು ಕಳುಹಿಸಲು ಮತ್ತು ಸ್ವೀಕರಿಸಲು ನಿಮಗೆ ಅವಕಾಶ ನೀಡುವ ಸೇವೆಯಾಗಿದೆ; IoT ಸಾಧನಗಳಿಗಾಗಿ ವೈಶಿಷ್ಟ್ಯಗಳನ್ನು ಸೇರಿಸುವ ಮೂಲಕ IoT Hub ಇದನ್ನು ವಿಸ್ತರಿಸುತ್ತದೆ. IoT Hubನಿಂದ ಸಂದೇಶಗಳನ್ನು ಓದಲು ನೀವು ಸಂಪರ್ಕಿಸುವ ವಿಧಾನವು Event Hubs ಬಳಸುವಾಗಿನಂತೆಯೇ ಇರುತ್ತದೆ.

✅ ಸಂಶೋಧಿಸಿ: ಇದರಲ್ಲಿರುವ Event Hubs‌ನ ಅವಲೋಕನವನ್ನು ಓದಿ [Azure Event Hubs ದಸ್ತಾವೇಜು](https://docs.microsoft.com/azure/event-hubs/event-hubs-about?WT.mc_id=academic-17441-jabenn). IoT Hubಗೆ ಹೋಲಿಸಿದರೆ ಮೂಲಭೂತ ವೈಶಿಷ್ಟ್ಯಗಳು ಹೇಗಿವೆ?

IoT ಸಾಧನವು IoT Hubಗೆ ಸಂಪರ್ಕಿಸಲು, ಅನುಮತಿ ಹೊಂದಿರುವ ಸಾಧನಗಳು ಮಾತ್ರ ಸಂಪರ್ಕಿಸಬಹುದು ಎಂಬುದನ್ನು ಖಚಿತಪಡಿಸುವ ರಹಸ್ಯ ಕೀಲಿಯನ್ನು ಬಳಸಬೇಕು. ಸಂದೇಶಗಳನ್ನು ಓದಲು ಸಂಪರ್ಕಿಸುವಾಗಲೂ ಇದೇ ಅನ್ವಯಿಸುತ್ತದೆ. ನಿಮ್ಮ ಕೋಡ್‌ಗೆ ರಹಸ್ಯ ಕೀಲಿಯ ಜೊತೆಗೆ IoT Hubನ ವಿವರಗಳನ್ನೂ ಹೊಂದಿರುವ ಸಂಪರ್ಕ ಸ್ಟ್ರಿಂಗ್ ಅಗತ್ಯವಿರುತ್ತದೆ.

> 💁 ನೀವು ಪಡೆಯುವ ಡೀಫಾಲ್ಟ್ ಸಂಪರ್ಕ ಸ್ಟ್ರಿಂಗ್‌ಗೆ **iothubowner** ಅನುಮತಿಗಳಿವೆ. ಇದನ್ನು ಬಳಸುವ ಯಾವುದೇ ಕೋಡ್‌ಗೆ IoT Hubನ ಮೇಲೆ ಪೂರ್ಣ ಅನುಮತಿಗಳನ್ನು ಇದು ನೀಡುತ್ತದೆ. ಆದರ್ಶವಾಗಿ, ಅಗತ್ಯವಿರುವ ಅತ್ಯಂತ ಕಡಿಮೆ ಮಟ್ಟದ ಅನುಮತಿಗಳೊಂದಿಗೆ ಸಂಪರ್ಕಿಸಬೇಕು. ಇದನ್ನು ಮುಂದಿನ ಪಾಠದಲ್ಲಿ ವಿವರಿಸಲಾಗುತ್ತದೆ.

ನಿಮ್ಮ ಟ್ರಿಗರ್ ಸಂಪರ್ಕಗೊಂಡ ನಂತರ, IoT Hubಗೆ ಕಳುಹಿಸಲಾದ ಪ್ರತಿಯೊಂದು ಸಂದೇಶಕ್ಕೂ—ಅದನ್ನು ಯಾವ ಸಾಧನ ಕಳುಹಿಸಿದೆ ಎಂಬುದನ್ನು ಲೆಕ್ಕಿಸದೆ—ಫಂಕ್ಷನ್‌ನೊಳಗಿನ ಕೋಡ್ ಕರೆಸಲ್ಪಡುತ್ತದೆ. ಸಂದೇಶವನ್ನು ಒಂದು ಪ್ಯಾರಾಮೀಟರ್ ಆಗಿ ಟ್ರಿಗರ್‌ಗೆ ನೀಡಲಾಗುತ್ತದೆ.

### ಕಾರ್ಯ - Event Hubಗೆ ಹೊಂದುವ ಎಂಡ್‌ಪಾಯಿಂಟ್‌ನ ಸಂಪರ್ಕ ಸ್ಟ್ರಿಂಗ್ ಪಡೆಯಿರಿ

1. IoT Hubನ Event Hubಗೆ ಹೊಂದುವ ಎಂಡ್‌ಪಾಯಿಂಟ್‌ನ ಸಂಪರ್ಕ ಸ್ಟ್ರಿಂಗ್ ಪಡೆಯಲು VS Code ಟರ್ಮಿನಲ್‌ನಲ್ಲಿ ಈ ಕೆಳಗಿನ ಆಜ್ಞೆಯನ್ನು ಚಲಾಯಿಸಿ:

    ```sh
    az iot hub connection-string show --default-eventhub \
                                      --output table \
                                      --hub-name <hub_name>
    ```

    ಇದನ್ನು ಬದಲಿಸಿ `<hub_name>` ನಿಮ್ಮ IoT Hubಗೆ ನೀವು ಬಳಸಿದ ಹೆಸರಿನಿಂದ.

1. VS Codeನಲ್ಲಿ, `local.settings.json` ಫೈಲ್ ತೆರೆಯಿರಿ. ಇದರೊಳಗಿನ `Values` ವಿಭಾಗಕ್ಕೆ ಈ ಕೆಳಗಿನ ಹೆಚ್ಚುವರಿ ಮೌಲ್ಯವನ್ನು ಸೇರಿಸಿ:

    ```json
    "IOT_HUB_CONNECTION_STRING": "<connection string>"
    ```

    ಇದನ್ನು ಬದಲಿಸಿ `<connection string>` ಹಿಂದಿನ ಹಂತದ ಮೌಲ್ಯದಿಂದ. ಇದನ್ನು ಮಾನ್ಯ JSON ಆಗಿಸಲು, ಮೇಲಿನ ಸಾಲಿನ ನಂತರ ಅಲ್ಪವಿರಾಮವನ್ನು ಸೇರಿಸಬೇಕಾಗುತ್ತದೆ.

### ಕಾರ್ಯ - ಈವೆಂಟ್ ಟ್ರಿಗರ್ ರಚಿಸಿ

ಈಗ ನೀವು ಈವೆಂಟ್ ಟ್ರಿಗರ್ ರಚಿಸಲು ಸಿದ್ಧರಾಗಿದ್ದೀರಿ.

1. VS Code ಟರ್ಮಿನಲ್‌ನಲ್ಲಿ, `soil-moisture-trigger` ಫೋಲ್ಡರ್‌ನೊಳಗಿನಿಂದ ಈ ಕೆಳಗಿನ ಆಜ್ಞೆಯನ್ನು ಚಲಾಯಿಸಿ:

    ```sh
    func new --name iot-hub-trigger --template "Azure Event Hub trigger"
    ```

    ಇದು ಹೊಸ Function ಅನ್ನು ರಚಿಸುತ್ತದೆ; ಅದರ ಹೆಸರು `iot-hub-trigger`. ಟ್ರಿಗರ್ IoT Hubನ Event Hubಗೆ ಹೊಂದುವ ಎಂಡ್‌ಪಾಯಿಂಟ್‌ಗೆ ಸಂಪರ್ಕಿಸುತ್ತದೆ, ಆದ್ದರಿಂದ ನೀವು event hub ಟ್ರಿಗರ್ ಬಳಸಬಹುದು. IoT Hubಗಾಗಿ ಪ್ರತ್ಯೇಕ ಟ್ರಿಗರ್ ಇಲ್ಲ.

ಇದು `soil-moisture-trigger` ಫೋಲ್ಡರ್‌ನೊಳಗೆ `iot-hub-trigger` ಎಂಬ ಫೋಲ್ಡರ್ ಅನ್ನು ರಚಿಸುತ್ತದೆ; ಅದರಲ್ಲಿ ಈ ಫಂಕ್ಷನ್ ಇರುತ್ತದೆ. ಈ ಫೋಲ್ಡರ್‌ನೊಳಗೆ ಈ ಕೆಳಗಿನ ಫೈಲ್‌ಗಳಿರುತ್ತವೆ:

* `__init__.py` - ಇದು ಟ್ರಿಗರ್ ಹೊಂದಿರುವ Python ಕೋಡ್ ಫೈಲ್. ಈ ಫೋಲ್ಡರ್ ಅನ್ನು Python ಮಾಡ್ಯೂಲ್ ಆಗಿ ಪರಿವರ್ತಿಸಲು ಸಾಮಾನ್ಯ Python ಫೈಲ್ ಹೆಸರಿಸುವ ನಿಯಮವನ್ನು ಇದು ಬಳಸುತ್ತದೆ.

    ಈ ಫೈಲ್‌ನಲ್ಲಿ ಈ ಕೆಳಗಿನ ಕೋಡ್ ಇರುತ್ತದೆ:

    ```python
    import logging

    import azure.functions as func


    def main(event: func.EventHubEvent):
        logging.info('Python EventHub trigger processed an event: %s',
                    event.get_body().decode('utf-8'))
    ```

    ಟ್ರಿಗರ್‌ನ ಮುಖ್ಯ ಭಾಗವು `main` ಫಂಕ್ಷನ್ ಆಗಿದೆ. IoT Hubನಿಂದ ಬರುವ ಈವೆಂಟ್‌ಗಳೊಂದಿಗೆ ಕರೆಸಲ್ಪಡುವುದು ಈ ಫಂಕ್ಷನ್. ಈ ಫಂಕ್ಷನ್‌ಗೆ `event` ಎಂಬ ಪ್ಯಾರಾಮೀಟರ್ ಇದೆ; ಅದರಲ್ಲಿ `EventHubEvent`ಇರುತ್ತದೆ. IoT Hubಗೆ ಸಂದೇಶ ಕಳುಹಿಸಿದಾಗಲೆಲ್ಲಾ, ಆ ಸಂದೇಶವನ್ನು `event`ಆಗಿ ಮತ್ತು ಹಿಂದಿನ ಪಾಠದಲ್ಲಿ ನೀವು ನೋಡಿದ ಅನೋಟೇಶನ್‌ಗಳಂತೆಯೇ ಇರುವ ಗುಣಲಕ್ಷಣಗಳೊಂದಿಗೆ ಈ ಫಂಕ್ಷನ್‌ಗೆ ಕಳುಹಿಸಲಾಗುತ್ತದೆ.

    The core of this function logs the event.

* `function.json` - ಇದರಲ್ಲಿ ಟ್ರಿಗರ್‌ನ ಕಾನ್ಫಿಗರೇಶನ್ ಇರುತ್ತದೆ. ಮುಖ್ಯ ಕಾನ್ಫಿಗರೇಶನ್ `bindings`ಎಂಬ ವಿಭಾಗದಲ್ಲಿದೆ. Azure Functions ಮತ್ತು ಇತರ Azure ಸೇವೆಗಳ ನಡುವಿನ ಸಂಪರ್ಕವನ್ನು binding ಎಂದು ಕರೆಯಲಾಗುತ್ತದೆ. ಈ ಫಂಕ್ಷನ್‌ಗೆ event hubಗೆ ಇನ್‌ಪುಟ್ binding ಇದೆ - ಇದು event hubಗೆ ಸಂಪರ್ಕಿಸಿ ಡೇಟಾವನ್ನು ಸ್ವೀಕರಿಸುತ್ತದೆ.

    > 💁 ನೀವು ಔಟ್‌ಪುಟ್ bindings ಕೂಡ ಹೊಂದಬಹುದು; ಆಗ ಫಂಕ್ಷನ್‌ನ ಔಟ್‌ಪುಟ್ ಮತ್ತೊಂದು ಸೇವೆಗೆ ಕಳುಹಿಸಲಾಗುತ್ತದೆ. ಉದಾಹರಣೆಗೆ, ಡೇಟಾಬೇಸ್‌ಗೆ ಔಟ್‌ಪುಟ್ binding ಸೇರಿಸಿ, ಫಂಕ್ಷನ್‌ನಿಂದ IoT Hub ಈವೆಂಟ್ ಅನ್ನು ಹಿಂತಿರುಗಿಸಬಹುದು; ಆಗ ಅದು ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಡೇಟಾಬೇಸ್‌ಗೆ ಸೇರಿಸಲಾಗುತ್ತದೆ.

    ✅ ಸಂಶೋಧಿಸಿ: ಇದರಲ್ಲಿರುವ bindings ಕುರಿತು ಓದಿ [Azure Functions ಟ್ರಿಗರ್‌ಗಳು ಮತ್ತು bindings ಪರಿಕಲ್ಪನೆಗಳ ದಸ್ತಾವೇಜು](https://docs.microsoft.com/azure/azure-functions/functions-triggers-bindings?WT.mc_id=academic-17441-jabenn&tabs=python).

    ಈ `bindings` ವಿಭಾಗದಲ್ಲಿ binding‌ನ ಕಾನ್ಫಿಗರೇಶನ್ ಇದೆ. ಗಮನಿಸಬೇಕಾದ ಮೌಲ್ಯಗಳು:

  * `"type": "eventHubTrigger"` - Event Hubನಿಂದ ಈವೆಂಟ್‌ಗಳನ್ನು ಆಲಿಸಬೇಕು ಎಂದು ಇದು ಫಂಕ್ಷನ್‌ಗೆ ತಿಳಿಸುತ್ತದೆ
  * `"name": "events"` - Event Hub ಈವೆಂಟ್‌ಗಳಿಗೆ ಬಳಸಬೇಕಾದ ಪ್ಯಾರಾಮೀಟರ್ ಹೆಸರು ಇದು. Python ಕೋಡ್‌ನಲ್ಲಿರುವ `main` ಫಂಕ್ಷನ್‌ನ ಪ್ಯಾರಾಮೀಟರ್ ಹೆಸರಿಗೆ ಇದು ಹೊಂದುತ್ತದೆ.
  * `"direction": "in"` - ಇದು ಇನ್‌ಪುಟ್ binding ಆಗಿದೆ; event hubನಿಂದ ಡೇಟಾ ಫಂಕ್ಷನ್‌ಗೆ ಬರುತ್ತದೆ
  * `"connection": ""` - ಸಂಪರ್ಕ ಸ್ಟ್ರಿಂಗ್ ಓದಲು ಯಾವ ಸೆಟ್ಟಿಂಗ್‌ನ ಹೆಸರನ್ನು ಬಳಸಬೇಕು ಎಂಬುದನ್ನು ಇದು ನಿರ್ಧರಿಸುತ್ತದೆ. ಸ್ಥಳೀಯವಾಗಿ ಚಲಾಯಿಸುವಾಗ, ಇದು ಈ ಸೆಟ್ಟಿಂಗ್ ಅನ್ನು `local.settings.json` ಫೈಲ್‌ನಿಂದ ಓದುತ್ತದೆ.

    > 💁 ಸಂಪರ್ಕ ಸ್ಟ್ರಿಂಗ್ ಅನ್ನು `function.json` ಫೈಲ್‌ನಲ್ಲಿ ಸಂಗ್ರಹಿಸಲಾಗುವುದಿಲ್ಲ; ಅದನ್ನು ಸೆಟ್ಟಿಂಗ್‌ಗಳಿಂದ ಓದಬೇಕು. ಇದರಿಂದ ನೀವು ಆಕಸ್ಮಿಕವಾಗಿ ಸಂಪರ್ಕ ಸ್ಟ್ರಿಂಗ್ ಅನ್ನು ಬಹಿರಂಗಪಡಿಸುವುದನ್ನು ತಡೆಯಬಹುದು.

1. ಇದರಲ್ಲಿ ಕಂಡುಬಂದ [Azure Functions ಟೆಂಪ್ಲೇಟ್‌ನ ದೋಷದಿಂದಾಗಿ](https://github.com/Azure/azure-functions-templates/issues/1250), `function.json` ಇದರಲ್ಲಿ `cardinality` ಕ್ಷೇತ್ರಕ್ಕೆ ತಪ್ಪಾದ ಮೌಲ್ಯವಿದೆ. ಈ ಕ್ಷೇತ್ರವನ್ನು `many` ಇಂದ `one`:

    ```json
    "cardinality": "one",
    ```

1. ಮೌಲ್ಯವನ್ನು ನವೀಕರಿಸಿ `"connection"` ನಲ್ಲಿ ಇರುವ `function.json` ಫೈಲ್‌ನ ಮೌಲ್ಯವು ನೀವು `local.settings.json` ಫೈಲ್‌ಗೆ ಸೇರಿಸಿದ ಹೊಸ ಮೌಲ್ಯವನ್ನು ಸೂಚಿಸುವಂತೆ ಮಾಡಿ:

    ```json
    "connection": "IOT_HUB_CONNECTION_STRING",
    ```

    > 💁 ನೆನಪಿಡಿ - ಇದು ಸೆಟ್ಟಿಂಗ್ ಅನ್ನು ಸೂಚಿಸಬೇಕು; ನಿಜವಾದ ಸಂಪರ್ಕ ಸ್ಟ್ರಿಂಗ್ ಅನ್ನು ಹೊಂದಿರಬಾರದು.

1. ಸಂಪರ್ಕ ಸ್ಟ್ರಿಂಗ್‌ನಲ್ಲಿ `eventHubName` ಮೌಲ್ಯವಿರುತ್ತದೆ; ಆದ್ದರಿಂದ `function.json` ಫೈಲ್‌ನಲ್ಲಿ ಇದಕ್ಕಿರುವ ಮೌಲ್ಯವನ್ನು ತೆರವುಗೊಳಿಸಬೇಕು. ಈ ಮೌಲ್ಯವನ್ನು ಖಾಲಿ ಸ್ಟ್ರಿಂಗ್‌ಗೆ ನವೀಕರಿಸಿ:

    ```json
    "eventHubName": "",
    ```

### ಕಾರ್ಯ - ಈವೆಂಟ್ ಟ್ರಿಗರ್ ಚಲಾಯಿಸಿ

1. ನೀವು IoT Hub ಈವೆಂಟ್ ಮಾನಿಟರ್ ಅನ್ನು ಚಲಾಯಿಸುತ್ತಿಲ್ಲ ಎಂಬುದನ್ನು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ. ಇದು Functions ಅಪ್ಲಿಕೇಶನ್‌ನೊಂದಿಗೆ ಒಂದೇ ಸಮಯದಲ್ಲಿ ಚಲಿಸಿದರೆ, Functions ಅಪ್ಲಿಕೇಶನ್‌ಗೆ ಸಂಪರ್ಕಿಸಲು ಮತ್ತು ಈವೆಂಟ್‌ಗಳನ್ನು ಸ್ವೀಕರಿಸಲು ಸಾಧ್ಯವಾಗುವುದಿಲ್ಲ.

    > 💁 ವಿಭಿನ್ನ *ಗ್ರಾಹಕ ಗುಂಪುಗಳನ್ನು*. ಬಳಸಿ ಹಲವು ಅಪ್ಲಿಕೇಶನ್‌ಗಳು IoT Hub ಎಂಡ್‌ಪಾಯಿಂಟ್‌ಗಳಿಗೆ ಸಂಪರ್ಕಿಸಬಹುದು. ಇವುಗಳನ್ನು ಮುಂದಿನ ಪಾಠದಲ್ಲಿ ವಿವರಿಸಲಾಗುತ್ತದೆ.

1. Functions ಅಪ್ಲಿಕೇಶನ್ ಚಲಾಯಿಸಲು, VS Code ಟರ್ಮಿನಲ್‌ನಿಂದ ಈ ಕೆಳಗಿನ ಆಜ್ಞೆಯನ್ನು ಚಲಾಯಿಸಿ

    ```sh
    func start
    ```

    Functions ಅಪ್ಲಿಕೇಶನ್ ಪ್ರಾರಂಭವಾಗುತ್ತದೆ ಮತ್ತು `iot-hub-trigger` ಫಂಕ್ಷನ್ ಅನ್ನು ಕಂಡುಹಿಡಿಯುತ್ತದೆ. ನಂತರ, ಕಳೆದ ದಿನದಲ್ಲಿ IoT Hubಗೆ ಈಗಾಗಲೇ ಕಳುಹಿಸಲಾದ ಯಾವುದೇ ಈವೆಂಟ್‌ಗಳನ್ನು ಇದು ಸಂಸ್ಕರಿಸುತ್ತದೆ.

    ```output
    (.venv) ➜  soil-moisture-trigger func start
    Found Python version 3.9.1 (python3).
    
    Azure Functions Core Tools
    Core Tools Version:       3.0.3442 Commit hash: 6bfab24b2743f8421475d996402c398d2fe4a9e0  (64-bit)
    Function Runtime Version: 3.0.15417.0
    
    Functions:
    
            iot-hub-trigger: eventHubTrigger
    
    For detailed output, run func with --verbose flag.
    [2021-05-05T02:44:07.517Z] Worker process started and initialized.
    [2021-05-05T02:44:09.202Z] Executing 'Functions.iot-hub-trigger' (Reason='(null)', Id=802803a5-eae9-4401-a1f4-176631456ce4)
    [2021-05-05T02:44:09.205Z] Trigger Details: PartitionId: 0, Offset: 1011240-1011632, EnqueueTimeUtc: 2021-05-04T19:04:04.2030000Z-2021-05-04T19:04:04.3900000Z, SequenceNumber: 2546-2547, Count: 2
    [2021-05-05T02:44:09.352Z] Python EventHub trigger processed an event: {"soil_moisture":628}
    [2021-05-05T02:44:09.354Z] Python EventHub trigger processed an event: {"soil_moisture":624}
    [2021-05-05T02:44:09.395Z] Executed 'Functions.iot-hub-trigger' (Succeeded, Id=802803a5-eae9-4401-a1f4-176631456ce4, Duration=245ms)
    ```

    ಫಂಕ್ಷನ್‌ಗೆ ಆಗುವ ಪ್ರತಿಯೊಂದು ಕರೆಯನ್ನೂ ಔಟ್‌ಪುಟ್‌ನಲ್ಲಿ ಒಂದು `Executing 'Functions.iot-hub-trigger'`/`Executed 'Functions.iot-hub-trigger'` ಬ್ಲಾಕ್ ಸುತ್ತುವರಿದಿರುತ್ತದೆ; ಇದರಿಂದ ಪ್ರತಿ ಫಂಕ್ಷನ್ ಕರೆಯಲ್ಲಿ ಎಷ್ಟು ಸಂದೇಶಗಳನ್ನು ಸಂಸ್ಕರಿಸಲಾಗಿದೆ ಎಂಬುದನ್ನು ನೀವು ನೋಡಬಹುದು.

1. ನಿಮ್ಮ IoT ಸಾಧನ ಚಲಿಸುತ್ತಿದೆ ಎಂಬುದನ್ನು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ. Functions ಅಪ್ಲಿಕೇಶನ್‌ನಲ್ಲಿ ಹೊಸ ಮಣ್ಣಿನ ತೇವಾಂಶದ ಸಂದೇಶಗಳು ಕಾಣಿಸಿಕೊಳ್ಳುವುದನ್ನು ನೀವು ನೋಡುತ್ತೀರಿ.

1. Functions ಅಪ್ಲಿಕೇಶನ್ ಅನ್ನು ನಿಲ್ಲಿಸಿ ಮರುಪ್ರಾರಂಭಿಸಿ. ಹಿಂದಿನ ಸಂದೇಶಗಳನ್ನು ಅದು ಮತ್ತೆ ಸಂಸ್ಕರಿಸುವುದಿಲ್ಲ; ಹೊಸ ಸಂದೇಶಗಳನ್ನು ಮಾತ್ರ ಸಂಸ್ಕರಿಸುತ್ತದೆ ಎಂಬುದನ್ನು ನೀವು ಗಮನಿಸುತ್ತೀರಿ.

> 💁 VS Code ನಿಮ್ಮ Functions ಅನ್ನು ಡೀಬಗ್ ಮಾಡಲು ಸಹ ಬೆಂಬಲಿಸುತ್ತದೆ. ಕೋಡ್‌ನ ಪ್ರತಿಯೊಂದು ಸಾಲಿನ ಆರಂಭದ ಪಕ್ಕದ ಅಂಚಿನಲ್ಲಿ ಕ್ಲಿಕ್ ಮಾಡುವ ಮೂಲಕ ಅಥವಾ ಸಾಲಿನ ಮೇಲೆ ಕರ್ಸರ್ ಇಟ್ಟು ಆಯ್ಕೆ ಮಾಡುವ ಮೂಲಕ ಬ್ರೇಕ್‌ಪಾಯಿಂಟ್‌ಗಳನ್ನು ಹೊಂದಿಸಬಹುದು *ಚಲಾಯಿಸಿ -> ಬ್ರೇಕ್‌ಪಾಯಿಂಟ್ ಟಾಗಲ್ ಮಾಡಿ*, ಅಥವಾ ಒತ್ತುವ ಮೂಲಕ `F9`. ಆಯ್ಕೆ ಮಾಡುವ ಮೂಲಕ ಡೀಬಗ್ಗರ್ ಅನ್ನು ಪ್ರಾರಂಭಿಸಬಹುದು *ಚಲಾಯಿಸಿ -> ಡೀಬಗ್ಗಿಂಗ್ ಪ್ರಾರಂಭಿಸಿ*, ಒತ್ತುವ ಮೂಲಕ `F5`, ಅಥವಾ *ಚಲಾಯಿಸಿ ಮತ್ತು ಡೀಬಗ್ ಮಾಡಿ* ಪೇನ್ ಆಯ್ಕೆಮಾಡಿ, ನಂತರ **ಡೀಬಗ್ಗಿಂಗ್ ಪ್ರಾರಂಭಿಸಿ** ಬಟನ್ ಆಯ್ಕೆಮಾಡಿ. ಹೀಗೆ ಮಾಡುವುದರಿಂದ ಸಂಸ್ಕರಿಸಲಾಗುತ್ತಿರುವ ಈವೆಂಟ್‌ಗಳ ವಿವರಗಳನ್ನು ನೋಡಬಹುದು.

#### ದೋಷನಿವಾರಣೆ

* ನಿಮಗೆ ಈ ಕೆಳಗಿನ ದೋಷ ಕಂಡುಬಂದರೆ:

    ```output
    The listener for function 'Functions.iot-hub-trigger' was unable to start. Microsoft.WindowsAzure.Storage: Connection refused. System.Net.Http: Connection refused. System.Private.CoreLib: Connection refused.
    ```

    Azurite ಚಲಿಸುತ್ತಿದೆ ಮತ್ತು ನೀವು `AzureWebJobsStorage` ಅನ್ನು `local.settings.json` ಫೈಲ್‌ನಲ್ಲಿ `UseDevelopmentStorage=true`.

* ಗೆ ಹೊಂದಿಸಿದ್ದೀರಿ ಎಂಬುದನ್ನು ಪರಿಶೀಲಿಸಿ.

    ```output
    System.Private.CoreLib: Exception while executing function: Functions.iot-hub-trigger. System.Private.CoreLib: Result: Failure Exception: AttributeError: 'list' object has no attribute 'get_body'
    ```

    ನಿಮಗೆ ಈ ಕೆಳಗಿನ ದೋಷ ಕಂಡುಬಂದರೆ: `cardinality` ನೀವು `function.json` ಅನ್ನು `one`.

* ಗೆ ಹೊಂದಿಸಿದ್ದೀರಿ ಎಂಬುದನ್ನು

    ```output
    Azure.Messaging.EventHubs: The path to an Event Hub may be specified as part of the connection string or as a separate value, but not both.  Please verify that your connection string does not have the `EntityPath` token if you are passing an explicit Event Hub name. (Parameter 'connectionString').
    ```

    ಫೈಲ್‌ನಲ್ಲಿ ಪರಿಶೀಲಿಸಿ. `eventHubName` ನಿಮಗೆ ಈ ಕೆಳಗಿನ ದೋಷ ಕಂಡುಬಂದರೆ: `function.json` ಫೈಲ್‌ನಲ್ಲಿ

## ಅನ್ನು ಖಾಲಿ ಸ್ಟ್ರಿಂಗ್‌ಗೆ ಹೊಂದಿಸಿದ್ದೀರಿ ಎಂಬುದನ್ನು ಪರಿಶೀಲಿಸಿ.

ಸರ್ವರ್‌ಲೆಸ್ ಕೋಡ್‌ನಿಂದ ನೇರ ವಿಧಾನ ವಿನಂತಿಗಳನ್ನು ಕಳುಹಿಸಿ *ಇಲ್ಲಿಯವರೆಗೆ ನಿಮ್ಮ Functions ಅಪ್ಲಿಕೇಶನ್ Event Hubಗೆ ಹೊಂದುವ ಎಂಡ್‌ಪಾಯಿಂಟ್ ಬಳಸಿ IoT Hubನಿಂದ ಸಂದೇಶಗಳನ್ನು ಆಲಿಸುತ್ತಿದೆ. ಈಗ ನೀವು IoT ಸಾಧನಕ್ಕೆ ಆಜ್ಞೆಗಳನ್ನು ಕಳುಹಿಸಬೇಕು. ಇದನ್ನು*. Registry Manager

ಮೂಲಕ IoT Hubಗೆ ಬೇರೆ ಸಂಪರ್ಕವನ್ನು ಬಳಸುವ ಮೂಲಕ ಮಾಡಲಾಗುತ್ತದೆ. Registry Manager ಎನ್ನುವುದು IoT Hubನಲ್ಲಿ ಯಾವ ಸಾಧನಗಳು ನೋಂದಾಯಿಸಲ್ಪಟ್ಟಿವೆ ಎಂಬುದನ್ನು ನೋಡಲು ಮತ್ತು cloud-to-device ಸಂದೇಶಗಳನ್ನು ಕಳುಹಿಸುವ ಮೂಲಕ, ನೇರ ವಿಧಾನ ವಿನಂತಿಗಳನ್ನು ಮಾಡುವ ಮೂಲಕ ಅಥವಾ ಸಾಧನದ twin ಅನ್ನು ನವೀಕರಿಸುವ ಮೂಲಕ ಆ ಸಾಧನಗಳೊಂದಿಗೆ ಸಂವಹನ ನಡೆಸಲು ನೆರವಾಗುವ ಸಾಧನವಾಗಿದೆ. IoT Hubನಿಂದ IoT ಸಾಧನಗಳನ್ನು ನೋಂದಾಯಿಸಲು, ನವೀಕರಿಸಲು ಅಥವಾ ಅಳಿಸಲು ಕೂಡ ನೀವು ಇದನ್ನು ಬಳಸಬಹುದು.

### Registry Managerಗೆ ಸಂಪರ್ಕಿಸಲು, ನಿಮಗೆ ಸಂಪರ್ಕ ಸ್ಟ್ರಿಂಗ್ ಅಗತ್ಯವಿದೆ.

1. ಕಾರ್ಯ - Registry Manager ಸಂಪರ್ಕ ಸ್ಟ್ರಿಂಗ್ ಪಡೆಯಿರಿ

    ```sh
    az iot hub connection-string show --policy-name service \
                                      --output table \
                                      --hub-name <hub_name>
    ```

    ಸಂಪರ್ಕ ಸ್ಟ್ರಿಂಗ್ ಪಡೆಯಲು, ಈ ಕೆಳಗಿನ ಆಜ್ಞೆಯನ್ನು ಚಲಾಯಿಸಿ: `<hub_name>` ಇದನ್ನು ಬದಲಿಸಿ

    The connection string is requested for the *ServiceConnect* policy using the `--policy-name service` parameter. When you request a connection string, you can specify what permissions that connection string will allow. The ServiceConnect policy allows your code to connect and send messages to IoT devices.

    ✅ Do some research: Read up on the different policies in the [IoT Hub permissions documentation](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-security#iot-hub-permissions?WT.mc_id=academic-17441-jabenn)

1. ನಿಮ್ಮ IoT Hubಗೆ ನೀವು ಬಳಸಿದ ಹೆಸರಿನಿಂದ. `local.settings.json` VS Codeನಲ್ಲಿ, `Values` ಫೈಲ್ ತೆರೆಯಿರಿ. ಇದರೊಳಗಿನ

    ```json
    "REGISTRY_MANAGER_CONNECTION_STRING": "<connection string>"
    ```

    ವಿಭಾಗಕ್ಕೆ ಈ ಕೆಳಗಿನ ಹೆಚ್ಚುವರಿ ಮೌಲ್ಯವನ್ನು ಸೇರಿಸಿ: `<connection string>` ಇದನ್ನು ಬದಲಿಸಿ

### ಹಿಂದಿನ ಹಂತದ ಮೌಲ್ಯದಿಂದ. ಇದನ್ನು ಮಾನ್ಯ JSON ಆಗಿಸಲು, ಮೇಲಿನ ಸಾಲಿನ ನಂತರ ಅಲ್ಪವಿರಾಮವನ್ನು ಸೇರಿಸಬೇಕಾಗುತ್ತದೆ.

1. ಕಾರ್ಯ - ಸಾಧನಕ್ಕೆ ನೇರ ವಿಧಾನ ವಿನಂತಿ ಕಳುಹಿಸಿ `requirements.txt` Registry Managerನ SDK Pip ಪ್ಯಾಕೇಜ್ ಮೂಲಕ ಲಭ್ಯವಿದೆ. ಈ ಪ್ಯಾಕೇಜ್‌ನ ಅವಲಂಬನೆಯನ್ನು ಸೇರಿಸಲು

    ```sh
    azure-iot-hub
    ```

1. ಫೈಲ್‌ಗೆ ಈ ಕೆಳಗಿನ ಸಾಲನ್ನು ಸೇರಿಸಿ:

    ```sh
    pip install -r requirements.txt
    ```

1. ವರ್ಚುವಲ್ ಪರಿಸರ ಸಕ್ರಿಯವಾಗಿದೆ ಎಂಬುದನ್ನು VS Code ಟರ್ಮಿನಲ್‌ನಲ್ಲಿ ಖಚಿತಪಡಿಸಿಕೊಂಡು, Pip ಪ್ಯಾಕೇಜ್‌ಗಳನ್ನು ಸ್ಥಾಪಿಸಲು ಈ ಕೆಳಗಿನ ಆಜ್ಞೆಯನ್ನು ಚಲಾಯಿಸಿ: `__init__.py` ಫೈಲ್‌ಗೆ ಈ ಕೆಳಗಿನ ಆಮದುಗಳನ್ನು ಸೇರಿಸಿ:

    ```python
    import json
    import os
    from azure.iot.hub import IoTHubRegistryManager
    from azure.iot.hub.models import CloudToDeviceMethod
    ```

    ಇದು ಕೆಲವು ಸಿಸ್ಟಮ್ ಲೈಬ್ರರಿಗಳ ಜೊತೆಗೆ Registry Manager ಜೊತೆ ಸಂವಹನ ನಡೆಸಲು ಮತ್ತು ನೇರ ವಿಧಾನ ವಿನಂತಿಗಳನ್ನು ಕಳುಹಿಸಲು ಬೇಕಾದ ಲೈಬ್ರರಿಗಳನ್ನು ಆಮದು ಮಾಡುತ್ತದೆ.

1. ಇದರೊಳಗಿನ ಕೋಡ್ ಅನ್ನು ತೆಗೆದುಹಾಕಿ `main` ವಿಧಾನದಿಂದ, ಆದರೆ ವಿಧಾನವನ್ನು ಹಾಗೆಯೇ ಉಳಿಸಿ.

1. ನಲ್ಲಿ `main` ವಿಧಾನಕ್ಕೆ ಈ ಕೆಳಗಿನ ಕೋಡ್ ಸೇರಿಸಿ:

    ```python
    body = json.loads(event.get_body().decode('utf-8'))
    device_id = event.iothub_metadata['connection-device-id']

    logging.info(f'Received message: {body} from {device_id}')
    ```

    ಈ ಕೋಡ್ IoT ಸಾಧನವು ಕಳುಹಿಸಿದ JSON ಸಂದೇಶವನ್ನು ಹೊಂದಿರುವ ಈವೆಂಟ್‌ನ ಬಾಡಿಯನ್ನು ಹೊರತೆಗೆಯುತ್ತದೆ.

    It then gets the device ID from the annotations passed with the message. The body of the event contains the message sent as telemetry, the `iothub_metadata` dictionary contains properties set by the IoT Hub such as the device ID of the sender, and the time that the message was sent.

    This information is then logged. You will see this logging in the terminal when you run the Function app locally.

1. ಇದರ ಕೆಳಗೆ, ಈ ಕೆಳಗಿನ ಕೋಡ್ ಸೇರಿಸಿ:

    ```python
    soil_moisture = body['soil_moisture']

    if soil_moisture > 450:
        direct_method = CloudToDeviceMethod(method_name='relay_on', payload='{}')
    else:
        direct_method = CloudToDeviceMethod(method_name='relay_off', payload='{}')
    ```

    ಈ ಕೋಡ್ ಸಂದೇಶದಿಂದ ಮಣ್ಣಿನ ತೇವಾಂಶವನ್ನು ಪಡೆಯುತ್ತದೆ. ನಂತರ ಅದು ಮಣ್ಣಿನ ತೇವಾಂಶವನ್ನು ಪರಿಶೀಲಿಸಿ, ಅದರ ಮೌಲ್ಯಕ್ಕೆ ಅನುಗುಣವಾಗಿ ನೇರ ವಿಧಾನ ವಿನಂತಿಗಾಗಿ ಸಹಾಯಕ ವರ್ಗವನ್ನು ರಚಿಸುತ್ತದೆ: `relay_on` ಅಥವಾ `relay_off` ನೇರ ವಿಧಾನದ ವಿನಂತಿಗೆ ಪೇಲೋಡ್ ಅಗತ್ಯವಿಲ್ಲ; ಆದ್ದರಿಂದ ಖಾಲಿ JSON ದಸ್ತಾವೇಜನ್ನು ಕಳುಹಿಸಲಾಗುತ್ತದೆ.

1. ಇದರ ಕೆಳಗೆ ಈ ಕೆಳಗಿನ ಕೋಡ್ ಸೇರಿಸಿ:

    ```python
    logging.info(f'Sending direct method request for {direct_method.method_name} for device {device_id}')

    registry_manager_connection_string = os.environ['REGISTRY_MANAGER_CONNECTION_STRING']
    registry_manager = IoTHubRegistryManager(registry_manager_connection_string)
    ```

    ಈ ಕೋಡ್ `REGISTRY_MANAGER_CONNECTION_STRING` ಅನ್ನು `local.settings.json` ನಿಂದ ಲೋಡ್ ಮಾಡುತ್ತದೆ. ಈ ಫೈಲ್‌ನಲ್ಲಿರುವ ಮೌಲ್ಯಗಳು ಪರಿಸರ ವೇರಿಯೇಬಲ್‌ಗಳಾಗಿ ಲಭ್ಯವಿರುತ್ತವೆ; ಅವುಗಳನ್ನು `os.environ` ಫಂಕ್ಷನ್ ಬಳಸಿ ಓದಬಹುದು. ಈ ಫಂಕ್ಷನ್ ಎಲ್ಲಾ ಪರಿಸರ ವೇರಿಯೇಬಲ್‌ಗಳ ನಿಘಂಟನ್ನು ಹಿಂತಿರುಗಿಸುತ್ತದೆ.

    > 💁 When this code is deployed to the cloud, the values in the `local.settings.json` file will be set as *Application Settings*, and these can be read from environment variables.

    The code then creates an instance of the Registry Manager helper class using the connection string.

1. ಇದರ ಕೆಳಗೆ ಈ ಕೋಡ್ ಸೇರಿಸಿ:

    ```python
    registry_manager.invoke_device_method(device_id, direct_method)

    logging.info('Direct method request sent!')
    ```

    ಟೆಲಿಮೆಟ್ರಿಯನ್ನು ಕಳುಹಿಸಿದ ಸಾಧನಕ್ಕೆ ನೇರ ವಿಧಾನ ವಿನಂತಿಯನ್ನು ಕಳುಹಿಸುವಂತೆ ಈ ಕೋಡ್ ರಿಜಿಸ್ಟ್ರಿ ಮ್ಯಾನೇಜರ್‌ಗೆ ತಿಳಿಸುತ್ತದೆ.

    > 💁 In the versions of the app you created in earlier lessons using MQTT, the relay control commands were sent to all devices. The code assumed you would only have one device. This version of the code sends the method request to a single device, so would work if you had multiple setups of moisture sensors and relays, sending the right direct method request to the right device.

1. Functions ಆ್ಯಪ್ ಅನ್ನು ರನ್ ಮಾಡಿ, ನಿಮ್ಮ IoT ಸಾಧನವು ಡೇಟಾ ಕಳುಹಿಸುತ್ತಿದೆಯೇ ಎಂದು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ. ಸಂದೇಶಗಳನ್ನು ಪ್ರಕ್ರಿಯೆಗೊಳಿಸುವುದನ್ನೂ ನೇರ ವಿಧಾನ ವಿನಂತಿಗಳನ್ನು ಕಳುಹಿಸುವುದನ್ನೂ ನೀವು ನೋಡುತ್ತೀರಿ. ಮಣ್ಣಿನ ತೇವಾಂಶ ಸಂವೇದಕವನ್ನು ಮಣ್ಣಿನೊಳಗೆ ಮತ್ತು ಹೊರಗೆ ಸರಿಸಿ; ಮೌಲ್ಯಗಳು ಬದಲಾಗುವುದನ್ನೂ ರಿಲೇ ಆನ್ ಮತ್ತು ಆಫ್ ಆಗುವುದನ್ನೂ ಗಮನಿಸಿ

> 💁 ಈ ಕೋಡ್ ಅನ್ನು ನೀವು ಇಲ್ಲಿ ಕಾಣಬಹುದು [ಕೋಡ್/ಕಾರ್ಯಗಳು](../../../../../2-farm/lessons/5-migrate-application-to-the-cloud/code/functions) ಫೋಲ್ಡರ್‌ನಲ್ಲಿ.

## ನಿಮ್ಮ ಸರ್ವರ್‌ಲೆಸ್ ಕೋಡ್ ಅನ್ನು ಕ್ಲೌಡ್‌ಗೆ ನಿಯೋಜಿಸಿ

ನಿಮ್ಮ ಕೋಡ್ ಈಗ ಸ್ಥಳೀಯವಾಗಿ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತಿದೆ, ಆದ್ದರಿಂದ ಮುಂದಿನ ಹಂತವೆಂದರೆ Functions App ಅನ್ನು ಕ್ಲೌಡ್‌ಗೆ ನಿಯೋಜಿಸುವುದು.

### ಕಾರ್ಯ - ಕ್ಲೌಡ್ ಸಂಪನ್ಮೂಲಗಳನ್ನು ರಚಿಸಿ

ನಿಮ್ಮ Functions ಆ್ಯಪ್ ಅನ್ನು Azure‌ನಲ್ಲಿರುವ Functions App ಸಂಪನ್ಮೂಲಕ್ಕೆ ನಿಯೋಜಿಸಬೇಕು. ಅದು ನಿಮ್ಮ IoT Hub‌ಗಾಗಿ ನೀವು ರಚಿಸಿದ Resource Group‌ನೊಳಗೆ ಇರಬೇಕು. ಸ್ಥಳೀಯವಾಗಿ ಚಾಲನೆಯಲ್ಲಿರುವ ಅನುಕರಿತ Storage Account‌ಗೆ ಬದಲಿಯಾಗಿ, Azure‌ನಲ್ಲಿ Storage Account ಕೂಡ ರಚಿಸಬೇಕಾಗುತ್ತದೆ.

1. Storage Account ರಚಿಸಲು ಈ ಕೆಳಗಿನ ಆಜ್ಞೆಯನ್ನು ಚಲಾಯಿಸಿ:

    ```sh
    az storage account create --resource-group soil-moisture-sensor \
                              --sku Standard_LRS \
                              --name <storage_name> 
    ```

    ಇದನ್ನು ಬದಲಿಸಿ `<storage_name>` ನಿಮ್ಮ Storage Account‌ಗೆ ಹೆಸರನ್ನು ನೀಡಿ. Storage Account ಅನ್ನು ಪ್ರವೇಶಿಸಲು ಬಳಸುವ URL‌ನ ಭಾಗವಾಗಿರುವುದರಿಂದ, ಈ ಹೆಸರು ಜಾಗತಿಕವಾಗಿ ವಿಶಿಷ್ಟವಾಗಿರಬೇಕು. ಈ ಹೆಸರಿಗೆ ಸಣ್ಣ ಇಂಗ್ಲಿಷ್ ಅಕ್ಷರಗಳು ಮತ್ತು ಸಂಖ್ಯೆಗಳನ್ನಷ್ಟೇ ಬಳಸಬಹುದು; ಬೇರೆ ಯಾವುದೇ ಅಕ್ಷರಗಳನ್ನು ಬಳಸುವಂತಿಲ್ಲ ಮತ್ತು ಹೆಸರಿನ ಉದ್ದವು 24 ಅಕ್ಷರಗಳಿಗೆ ಸೀಮಿತವಾಗಿದೆ. ಉದಾಹರಣೆಗೆ `sms` ಎಂಬ ಹೆಸರನ್ನು ಬಳಸಿ, ಕೊನೆಯಲ್ಲಿ ಕೆಲವು ಯಾದೃಚ್ಛಿಕ ಪದಗಳು ಅಥವಾ ನಿಮ್ಮ ಹೆಸರಿನಂತಹ ವಿಶಿಷ್ಟ ಗುರುತನ್ನು ಸೇರಿಸಿ.

    The `--sku Standard_LRS` selects the pricing tier, selecting the lowest cost general-purpose account. There isn't a free tier of storage, and you pay for what you use. The costs are relatively low, with the most expensive storage at less than US$0.05 per month per gigabyte stored.

    ✅ Read up on pricing on the [Azure Storage Account pricing page](https://azure.microsoft.com/pricing/details/storage/?WT.mc_id=academic-17441-jabenn)

1. Function App ರಚಿಸಲು ಈ ಕೆಳಗಿನ ಆಜ್ಞೆಯನ್ನು ಚಲಾಯಿಸಿ:

    ```sh
    az functionapp create --resource-group soil-moisture-sensor \
                          --runtime python \
                          --functions-version 3 \
                          --os-type Linux \
                          --consumption-plan-location <location> \
                          --storage-account <storage_name> \
                          --name <functions_app_name>
    ```

    ಇದನ್ನು ಬದಲಿಸಿ `<location>` ಹಿಂದಿನ ಪಾಠದಲ್ಲಿ Resource Group ರಚಿಸುವಾಗ ನೀವು ಬಳಸಿದ ಸ್ಥಳದೊಂದಿಗೆ.

    Replace `<storage_name>` with the name of the storage account you created in the previous step.

    Replace `<functions_app_name>` with a unique name for your Functions App. This will need to be globally unique as it forms part of a URL that can be used to access the Functions App. Use something like `soil-moisture-sensor-` and add a unique identifier on the end, like some random words or your name.

    The `--functions-version 3` option sets the version of Azure Functions to use. Version 3 is the latest version.

    The `--os-type Linux` tells the Functions runtime to use Linux as the OS to host these functions. Functions can be hosted on Linux or Windows, depending on the programming language used. Python apps are only supported on Linux.

### ಕಾರ್ಯ - ನಿಮ್ಮ ಅಪ್ಲಿಕೇಶನ್ ಸೆಟ್ಟಿಂಗ್‌ಗಳನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ

ನಿಮ್ಮ Functions App ಅನ್ನು ಅಭಿವೃದ್ಧಿಪಡಿಸುವಾಗ, ನಿಮ್ಮ IoT Hub‌ನ ಸಂಪರ್ಕ ಸ್ಟ್ರಿಂಗ್‌ಗಳಿಗಾಗಿ ಕೆಲವು ಸೆಟ್ಟಿಂಗ್‌ಗಳನ್ನು `local.settings.json` ಫೈಲ್‌ನಲ್ಲಿ ಸಂಗ್ರಹಿಸಿದ್ದೀರಿ. ನಿಮ್ಮ ಕೋಡ್ ಅವುಗಳನ್ನು ಬಳಸಲು ಸಾಧ್ಯವಾಗುವಂತೆ, ಇವುಗಳನ್ನು Azure‌ನಲ್ಲಿರುವ ನಿಮ್ಮ Function App‌ನ Application Settings‌ಗೆ ಬರೆಯಬೇಕು.

> 🎓 `local.settings.json` ಫೈಲ್ ಸ್ಥಳೀಯ ಅಭಿವೃದ್ಧಿ ಸೆಟ್ಟಿಂಗ್‌ಗಳಿಗಾಗಿ ಮಾತ್ರ. ಇವುಗಳನ್ನು GitHub‌ನಂತಹ ಮೂಲ ಕೋಡ್ ನಿಯಂತ್ರಣಕ್ಕೆ ಸೇರಿಸಬಾರದು. ಕ್ಲೌಡ್‌ಗೆ ನಿಯೋಜಿಸಿದಾಗ Application Settings ಅನ್ನು ಬಳಸಲಾಗುತ್ತದೆ. Application Settings ಎಂಬುದು ಕ್ಲೌಡ್‌ನಲ್ಲಿ ಇರಿಸಲಾದ ಕೀ/ಮೌಲ್ಯ ಜೋಡಿಗಳಾಗಿವೆ. ನಿಮ್ಮ ಕೋಡ್‌ನಲ್ಲಿ ಅಥವಾ IoT Hub‌ಗೆ ಸಂಪರ್ಕಿಸುವಾಗ ರನ್‌ಟೈಮ್ ಮೂಲಕ, ಪರಿಸರ ವೇರಿಯೇಬಲ್‌ಗಳಿಂದ ಇವುಗಳನ್ನು ಓದಲಾಗುತ್ತದೆ.

1. ಸೆಟ್ಟಿಂಗ್ ಹೊಂದಿಸಲು ಈ ಕೆಳಗಿನ ಆಜ್ಞೆಯನ್ನು ಚಲಾಯಿಸಿ `IOT_HUB_CONNECTION_STRING` Functions App‌ನ Application Settings‌ನಲ್ಲಿ:

    ```sh
    az functionapp config appsettings set --resource-group soil-moisture-sensor \
                                          --name <functions_app_name> \
                                          --settings "IOT_HUB_CONNECTION_STRING=<connection string>"
    ```

    ಇದನ್ನು ಬದಲಿಸಿ `<functions_app_name>` ನಿಮ್ಮ Functions App‌ಗೆ ನೀವು ಬಳಸಿದ ಹೆಸರಿನೊಂದಿಗೆ.

    Replace `<connection string>` with the value of `IOT_HUB_CONNECTION_STRING` from your `local.settings.json` file.

1. ಮೇಲಿನ ಹಂತವನ್ನು ಪುನರಾವರ್ತಿಸಿ, ಆದರೆ ಇದರ ಮೌಲ್ಯವನ್ನು ಹೊಂದಿಸಿ `REGISTRY_MANAGER_CONNECTION_STRING` ನಿಮ್ಮ `local.settings.json` ಫೈಲ್‌ನಲ್ಲಿರುವ ಅನುಗುಣವಾದ ಮೌಲ್ಯಕ್ಕೆ.

ಈ ಆಜ್ಞೆಗಳನ್ನು ಚಲಾಯಿಸಿದಾಗ, Function App‌ನ ಎಲ್ಲ Application Settings‌ಗಳ ಪಟ್ಟಿಯನ್ನೂ ಅವು ತೋರಿಸುತ್ತವೆ. ನಿಮ್ಮ ಮೌಲ್ಯಗಳನ್ನು ಸರಿಯಾಗಿ ಹೊಂದಿಸಲಾಗಿದೆಯೇ ಎಂದು ಪರಿಶೀಲಿಸಲು ಇದನ್ನು ಬಳಸಬಹುದು.

> 💁 ಇದಕ್ಕಾಗಿ ಈಗಾಗಲೇ ಒಂದು ಮೌಲ್ಯ ಹೊಂದಿಸಿರುವುದನ್ನು ನೀವು ನೋಡುತ್ತೀರಿ `AzureWebJobsStorage`. ನಿಮ್ಮ `local.settings.json` ಫೈಲ್‌ನಲ್ಲಿ, ಸ್ಥಳೀಯ ಸಂಗ್ರಹಣೆ ಎಮ್ಯುಲೇಟರ್ ಬಳಸಲು ಇದಕ್ಕೆ ಮೌಲ್ಯವನ್ನು ಹೊಂದಿಸಲಾಗಿತ್ತು. ನೀವು Functions App ರಚಿಸಿದಾಗ, Storage Account ಅನ್ನು ಪ್ಯಾರಾಮೀಟರ್ ಆಗಿ ಒದಗಿಸಿದ್ದೀರಿ; ಈ ಸೆಟ್ಟಿಂಗ್‌ನಲ್ಲಿ ಅದನ್ನು ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಹೊಂದಿಸಲಾಗುತ್ತದೆ.

### ಕಾರ್ಯ - ನಿಮ್ಮ Functions App ಅನ್ನು ಕ್ಲೌಡ್‌ಗೆ ನಿಯೋಜಿಸಿ

ಈಗ Functions App ಸಿದ್ಧವಾಗಿದೆ; ನಿಮ್ಮ ಕೋಡ್ ಅನ್ನು ನಿಯೋಜಿಸಬಹುದು.

1. ನಿಮ್ಮ Functions App ಅನ್ನು ಪ್ರಕಟಿಸಲು VS Code ಟರ್ಮಿನಲ್‌ನಿಂದ ಈ ಕೆಳಗಿನ ಆಜ್ಞೆಯನ್ನು ಚಲಾಯಿಸಿ:

    ```sh
    func azure functionapp publish <functions_app_name>
    ```

    ಇದನ್ನು ಬದಲಿಸಿ `<functions_app_name>` ನಿಮ್ಮ Functions App‌ಗೆ ನೀವು ಬಳಸಿದ ಹೆಸರಿನೊಂದಿಗೆ.

ಕೋಡ್ ಅನ್ನು ಪ್ಯಾಕೇಜ್ ಮಾಡಿ Functions App‌ಗೆ ಕಳುಹಿಸಲಾಗುತ್ತದೆ; ಅಲ್ಲಿ ಅದನ್ನು ನಿಯೋಜಿಸಿ ಪ್ರಾರಂಭಿಸಲಾಗುತ್ತದೆ. ಕನ್ಸೋಲ್‌ನಲ್ಲಿ ಸಾಕಷ್ಟು ಔಟ್‌ಪುಟ್ ಕಾಣಿಸುತ್ತದೆ. ಕೊನೆಯಲ್ಲಿ ನಿಯೋಜನೆಯ ದೃಢೀಕರಣ ಮತ್ತು ನಿಯೋಜಿಸಲಾದ ಫಂಕ್ಷನ್‌ಗಳ ಪಟ್ಟಿ ಇರುತ್ತದೆ. ಈ ಸಂದರ್ಭದಲ್ಲಿ, ಆ ಪಟ್ಟಿಯಲ್ಲಿ ಟ್ರಿಗರ್ ಮಾತ್ರ ಇರುತ್ತದೆ.

```output
Deployment successful.
Remote build succeeded!
Syncing triggers...
Functions in soil-moisture-sensor:
    iot-hub-trigger - [eventHubTrigger]
```

ನಿಮ್ಮ IoT ಸಾಧನ ಚಾಲನೆಯಲ್ಲಿದೆ ಎಂದು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ. ಮಣ್ಣಿನ ತೇವಾಂಶವನ್ನು ಹೊಂದಿಸುವ ಮೂಲಕ ಅಥವಾ ಸಂವೇದಕವನ್ನು ಮಣ್ಣಿನೊಳಗೆ ಮತ್ತು ಹೊರಗೆ ಸರಿಸುವ ಮೂಲಕ ತೇವಾಂಶದ ಮಟ್ಟವನ್ನು ಬದಲಾಯಿಸಿ. ಮಣ್ಣಿನ ತೇವಾಂಶ ಬದಲಾದಂತೆ ರಿಲೇ ಆನ್ ಮತ್ತು ಆಫ್ ಆಗುವುದನ್ನು ನೀವು ನೋಡುತ್ತೀರಿ.

---

## 🚀 ಸವಾಲು

ಹಿಂದಿನ ಪಾಠದಲ್ಲಿ, ರಿಲೇ ಆನ್ ಆಗಿದ್ದಾಗ ಮತ್ತು ಅದು ಆಫ್ ಆದ ನಂತರ ಸ್ವಲ್ಪ ಸಮಯದವರೆಗೆ MQTT ಸಂದೇಶಗಳ ಚಂದಾದಾರಿಕೆಯನ್ನು ರದ್ದುಗೊಳಿಸುವ ಮೂಲಕ ರಿಲೇಯ ಸಮಯವನ್ನು ನೀವು ನಿರ್ವಹಿಸಿದ್ದೀರಿ. ಇಲ್ಲಿ ಈ ವಿಧಾನವನ್ನು ಬಳಸಲು ಸಾಧ್ಯವಿಲ್ಲ - ನಿಮ್ಮ IoT Hub ಟ್ರಿಗರ್‌ನ ಚಂದಾದಾರಿಕೆಯನ್ನು ರದ್ದುಗೊಳಿಸಲು ಸಾಧ್ಯವಿಲ್ಲ.

ನಿಮ್ಮ Functions App‌ನಲ್ಲಿ ಇದನ್ನು ನಿರ್ವಹಿಸಲು ಇರುವ ವಿವಿಧ ವಿಧಾನಗಳ ಬಗ್ಗೆ ಯೋಚಿಸಿ.

## ಉಪನ್ಯಾಸದ ನಂತರದ ರಸಪ್ರಶ್ನೆ

[ಉಪನ್ಯಾಸದ ನಂತರದ ರಸಪ್ರಶ್ನೆ](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/18)

## ಪುನರಾವಲೋಕನ ಮತ್ತು ಸ್ವಯಂ ಅಧ್ಯಯನ

* ಇಲ್ಲಿ ಸರ್ವರ್‌ಲೆಸ್ ಕಂಪ್ಯೂಟಿಂಗ್ ಕುರಿತು ಓದಿ [ವಿಕಿಪೀಡಿಯಾದ ಸರ್ವರ್‌ಲೆಸ್ ಕಂಪ್ಯೂಟಿಂಗ್ ಪುಟ](https://wikipedia.org/wiki/Serverless_computing)
* ಕೆಲವು ಹೆಚ್ಚುವರಿ ಉದಾಹರಣೆಗಳೊಂದಿಗೆ Azure‌ನಲ್ಲಿ ಸರ್ವರ್‌ಲೆಸ್ ಬಳಸುವ ಬಗ್ಗೆ ಓದಿ [ನಿಮ್ಮ IoT ಅಗತ್ಯಗಳಿಗಾಗಿ ಸರ್ವರ್‌ಲೆಸ್ ಬಳಸಿ - Azure ಬ್ಲಾಗ್ ಪೋಸ್ಟ್](https://azure.microsoft.com/blog/go-serverless-for-your-iot-needs/?WT.mc_id=academic-17441-jabenn)
* ಇಲ್ಲಿ Azure Functions ಕುರಿತು ಇನ್ನಷ್ಟು ತಿಳಿಯಿರಿ [Azure Functions YouTube ಚಾನೆಲ್](https://www.youtube.com/c/AzureFunctions)

## ನಿಯೋಜನೆ

[ಹಸ್ತಚಾಲಿತ ರಿಲೇ ನಿಯಂತ್ರಣವನ್ನು ಸೇರಿಸಿ](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ಅಸ್ವೀಕಾರ**:
ಈ ದಸ್ತಾವೇಜು AI ಅನುವಾದ ಸೇವೆ [Co-op Translator](https://github.com/Azure/co-op-translator) ಬಳಸಿ ಅನುವಾದಿಸಲಾಗಿದೆ. ನಾವು ನಿಖರತೆಯನ್ನು ಸಾಧಿಸಲು ಪ್ರಯತ್ನಿಸುತ್ತಿದ್ದರೂ, ದಯವಿಟ್ಟು ಗಮನಿಸಿ, ಸ್ವಯಂಚಾಲಿತ ಅನುವಾದಗಳಲ್ಲಿ ದೋಷಗಳು ಅಥವಾ ಅಸಡ್ಡೆಗಳು ಇರಬಹುದು. ಮೂಲ ಭಾಷೆಯಲ್ಲಿರುವ ಮೂಲ ದಸ್ತಾವೇಜು ಪ್ರಾಮಾಣಿಕ ಮೂಲವೆಂದು ಪರಿಗಣಿಸಬೇಕು. ಪ್ರಮುಖ ಮಾಹಿತಿಗಾಗಿ, ವೃತ್ತಿಪರ ಮಾನವ ಅನುವಾದವನ್ನು ಶಿಫಾರಸು ಮಾಡಲಾಗುತ್ತದೆ. ಈ ಅನುವಾದವನ್ನು ಬಳಸುವ ಮೂಲಕ ಉಂಟಾಗುವ ಯಾವುದೇ ತಪ್ಪು ಅರ್ಥಗಳ ಅಥವಾ ತಪ್ಪು ವ್ಯಾಖ್ಯಾನಗಳ ಬಗ್ಗೆ ನಾವು ಹೊಣೆಗಾರರಲ್ಲ.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->