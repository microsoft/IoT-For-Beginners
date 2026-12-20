# ಸ್ಥಳದ ಡೇಟಾವನ್ನು ದೃಶ್ಯೀಕರಿಸಿ

![ಈ ಪಾಠದ ಚಿತ್ರಸೂಚಿ ಅವಲೋಕನ](../../../../../translated_images/kn/lesson-13.a259db1485021be7.webp)

> ಚಿತ್ರಸೂಚಿಯ ರಚನೆ [Nitya Narasimhan](https://github.com/nitya). ದೊಡ್ಡ ಆವೃತ್ತಿಯನ್ನು ನೋಡಲು ಚಿತ್ರದ ಮೇಲೆ ಕ್ಲಿಕ್ ಮಾಡಿ.

ಈ ವೀಡಿಯೊದಲ್ಲಿ IoT ಜೊತೆಗಿನ Azure Maps ಸೇವೆಯ ಅವಲೋಕನವಿದೆ. ಈ ಪಾಠದಲ್ಲಿ ಈ ಸೇವೆಯ ಕುರಿತು ತಿಳಿಯಲಿದ್ದೀರಿ.

[![Azure Maps - Microsoft Azure ಎಂಟರ್‌ಪ್ರೈಸ್ ಸ್ಥಳ ವೇದಿಕೆ](https://img.youtube.com/vi/P5i2GFTtb2s/0.jpg)](https://www.youtube.com/watch?v=P5i2GFTtb2s)

> 🎥 ವೀಡಿಯೊವನ್ನು ವೀಕ್ಷಿಸಲು ಮೇಲಿನ ಚಿತ್ರದ ಮೇಲೆ ಕ್ಲಿಕ್ ಮಾಡಿ

## ಪೂರ್ವ-ಉಪನ್ಯಾಸ ರಸಪ್ರಶ್ನೆ

[ಪೂರ್ವ-ಉಪನ್ಯಾಸ ರಸಪ್ರಶ್ನೆ](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/25)

## ಪರಿಚಯ

ಹಿಂದಿನ ಪಾಠದಲ್ಲಿ, ಸರ್ವರ್‌ಲೆಸ್ ಕೋಡ್ ಬಳಸಿ ನಿಮ್ಮ ಸೆನ್ಸರ್‌ಗಳಿಂದ GPS ಡೇಟಾವನ್ನು ಕ್ಲೌಡ್‌ನಲ್ಲಿರುವ ಸ್ಟೋರೇಜ್ ಕಂಟೇನರ್‌ಗೆ ಉಳಿಸುವುದನ್ನು ನೀವು ಕಲಿತಿದ್ದೀರಿ. ಈಗ Azure ನಕ್ಷೆಯಲ್ಲಿ ಆ ಬಿಂದುಗಳನ್ನು ಹೇಗೆ ದೃಶ್ಯೀಕರಿಸುವುದು ಎಂಬುದನ್ನು ತಿಳಿಯಲಿದ್ದೀರಿ. ವೆಬ್ ಪುಟದಲ್ಲಿ ನಕ್ಷೆಯನ್ನು ಹೇಗೆ ರಚಿಸುವುದು, GeoJSON ಡೇಟಾ ಸ್ವರೂಪದ ಕುರಿತು ಮತ್ತು ಸೆರೆಹಿಡಿದ ಎಲ್ಲಾ GPS ಬಿಂದುಗಳನ್ನು ನಿಮ್ಮ ನಕ್ಷೆಯಲ್ಲಿ ಗುರುತಿಸಲು ಅದನ್ನು ಹೇಗೆ ಬಳಸುವುದು ಎಂಬುದನ್ನು ಕಲಿಯುವಿರಿ.

ಈ ಪಾಠದಲ್ಲಿ ನಾವು ಇವುಗಳನ್ನು ಒಳಗೊಳ್ಳುತ್ತೇವೆ:

* [ಡೇಟಾ ದೃಶ್ಯೀಕರಣ ಎಂದರೇನು](#what-is-data-visualization)
* [ನಕ್ಷೆ ಸೇವೆಗಳು](#map-services)
* [Azure Maps ಸಂಪನ್ಮೂಲವನ್ನು ರಚಿಸಿ](#create-an-azure-maps-resource)
* [ವೆಬ್ ಪುಟದಲ್ಲಿ ನಕ್ಷೆಯನ್ನು ತೋರಿಸಿ](#show-a-map-on-a-web-page)
* [GeoJSON ಸ್ವರೂಪ](#the-geojson-format)
* [GeoJSON ಬಳಸಿ ನಕ್ಷೆಯಲ್ಲಿ GPS ಡೇಟಾವನ್ನು ಗುರುತಿಸಿ](#plot-gps-data-on-a-map-using-geojson)

> 💁 ಈ ಪಾಠದಲ್ಲಿ ಸ್ವಲ್ಪ HTML ಮತ್ತು JavaScript ಬಳಸಲಾಗುತ್ತದೆ. HTML ಮತ್ತು JavaScript ಬಳಸಿ ವೆಬ್ ಅಭಿವೃದ್ಧಿಯ ಕುರಿತು ಇನ್ನಷ್ಟು ತಿಳಿಯಲು ಬಯಸಿದರೆ, ಇದನ್ನು ನೋಡಿ [ಆರಂಭಿಕರಿಗಾಗಿ ವೆಬ್ ಅಭಿವೃದ್ಧಿ](https://github.com/microsoft/Web-Dev-For-Beginners).

## ಡೇಟಾ ದೃಶ್ಯೀಕರಣ ಎಂದರೇನು

ಹೆಸರೇ ಸೂಚಿಸುವಂತೆ, ಡೇಟಾ ದೃಶ್ಯೀಕರಣ ಎಂದರೆ ಮಾನವರಿಗೆ ಅರ್ಥಮಾಡಿಕೊಳ್ಳಲು ಸುಲಭವಾಗುವ ರೀತಿಯಲ್ಲಿ ಡೇಟಾವನ್ನು ದೃಶ್ಯರೂಪದಲ್ಲಿ ತೋರಿಸುವುದು. ಇದನ್ನು ಸಾಮಾನ್ಯವಾಗಿ ಚಾರ್ಟ್‌ಗಳು ಮತ್ತು ಗ್ರಾಫ್‌ಗಳೊಂದಿಗೆ ಸಂಯೋಜಿಸಲಾಗುತ್ತದೆ. ಆದರೆ, ಡೇಟಾವನ್ನು ಉತ್ತಮವಾಗಿ ಅರ್ಥಮಾಡಿಕೊಳ್ಳುವುದಷ್ಟೇ ಅಲ್ಲದೆ ನಿರ್ಧಾರಗಳನ್ನು ತೆಗೆದುಕೊಳ್ಳಲು ಸಹಾಯ ಮಾಡುವ ಯಾವುದೇ ಚಿತ್ರಾತ್ಮಕ ನಿರೂಪಣೆಯೂ ಇದರಲ್ಲಿ ಸೇರಿದೆ.

ಸರಳ ಉದಾಹರಣೆಯೊಂದನ್ನು ತೆಗೆದುಕೊಳ್ಳೋಣ - ಹಿಂದಿನ ಕೃಷಿ ಯೋಜನೆಯಲ್ಲಿ, ಮಣ್ಣಿನ ತೇವಾಂಶದ ಅಳತೆಗಳನ್ನು ನೀವು ಸೆರೆಹಿಡಿದಿದ್ದೀರಿ. 2021ರ ಜೂನ್ 1ರಂದು ಪ್ರತಿ ಗಂಟೆಗೆ ಸೆರೆಹಿಡಿದ ಮಣ್ಣಿನ ತೇವಾಂಶದ ಡೇಟಾದ ಕೋಷ್ಟಕವು ಹೀಗಿರಬಹುದು:

| ದಿನಾಂಕ             | ಅಳತೆ |
| ---------------- | ------: |
| 01/06/2021 00:00 |     257 |
| 01/06/2021 01:00 |     268 |
| 01/06/2021 02:00 |     295 |
| 01/06/2021 03:00 |     305 |
| 01/06/2021 04:00 |     325 |
| 01/06/2021 05:00 |     359 |
| 01/06/2021 06:00 |     398 |
| 01/06/2021 07:00 |     410 |
| 01/06/2021 08:00 |     429 |
| 01/06/2021 09:00 |     451 |
| 01/06/2021 10:00 |     460 |
| 01/06/2021 11:00 |     452 |
| 01/06/2021 12:00 |     420 |
| 01/06/2021 13:00 |     408 |
| 01/06/2021 14:00 |     431 |
| 01/06/2021 15:00 |     462 |
| 01/06/2021 16:00 |     432 |
| 01/06/2021 17:00 |     402 |
| 01/06/2021 18:00 |     387 |
| 01/06/2021 19:00 |     360 |
| 01/06/2021 20:00 |     358 |
| 01/06/2021 21:00 |     354 |
| 01/06/2021 22:00 |     356 |
| 01/06/2021 23:00 |     362 |

ಮಾನವನಾಗಿ ಆ ಡೇಟಾವನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳುವುದು ಕಷ್ಟವಾಗಬಹುದು. ಅರ್ಥವಿಲ್ಲದ ಸಂಖ್ಯೆಗಳ ರಾಶಿಯಂತೆ ಕಾಣುತ್ತದೆ. ಈ ಡೇಟಾವನ್ನು ದೃಶ್ಯೀಕರಿಸುವ ಮೊದಲ ಹಂತವಾಗಿ, ಅದನ್ನು ರೇಖಾಚಿತ್ರದಲ್ಲಿ ಗುರುತಿಸಬಹುದು:

![ಮೇಲಿನ ಡೇಟಾದ ರೇಖಾಚಿತ್ರ](../../../../../translated_images/kn/chart-soil-moisture.fd6d9d0cdc0b5f75.webp)

ಮಣ್ಣಿನ ತೇವಾಂಶದ ಅಳತೆ 450 ಇದ್ದಾಗ ಸ್ವಯಂಚಾಲಿತ ನೀರುಹಾಯಿಸುವ ವ್ಯವಸ್ಥೆ ಯಾವಾಗ ಚಾಲನೆಯಾಯಿತು ಎಂಬುದನ್ನು ಸೂಚಿಸುವ ರೇಖೆಯನ್ನು ಸೇರಿಸುವ ಮೂಲಕ ಇದನ್ನು ಇನ್ನಷ್ಟು ಉತ್ತಮಗೊಳಿಸಬಹುದು:

![450ರಲ್ಲಿ ರೇಖೆಯನ್ನು ಹೊಂದಿರುವ ಮಣ್ಣಿನ ತೇವಾಂಶದ ರೇಖಾಚಿತ್ರ](../../../../../translated_images/kn/chart-soil-moisture-relay.fbb391236d34a64d.webp)

ಮಣ್ಣಿನ ತೇವಾಂಶದ ಮಟ್ಟಗಳು ಎಷ್ಟಿದ್ದವು ಎಂಬುದನ್ನಷ್ಟೇ ಅಲ್ಲದೆ, ನೀರುಹಾಯಿಸುವ ವ್ಯವಸ್ಥೆ ಚಾಲನೆಯಾದ ಬಿಂದುಗಳನ್ನೂ ಈ ಚಾರ್ಟ್ ತ್ವರಿತವಾಗಿ ತೋರಿಸುತ್ತದೆ.

ಡೇಟಾವನ್ನು ದೃಶ್ಯೀಕರಿಸುವ ಏಕೈಕ ಸಾಧನ ಚಾರ್ಟ್‌ಗಳಲ್ಲ. ಹವಾಮಾನವನ್ನು ಟ್ರ್ಯಾಕ್ ಮಾಡುವ IoT ಸಾಧನಗಳಿಗೆ ಹವಾಮಾನ ಪರಿಸ್ಥಿತಿಗಳನ್ನು ಸಂಕೇತಗಳ ಮೂಲಕ ತೋರಿಸುವ ವೆಬ್ ಅಥವಾ ಮೊಬೈಲ್ ಆ್ಯಪ್‌ಗಳಿರಬಹುದು; ಉದಾಹರಣೆಗೆ ಮೋಡ ಕವಿದ ದಿನಗಳಿಗೆ ಮೋಡದ ಸಂಕೇತ, ಮಳೆಯ ದಿನಗಳಿಗೆ ಮಳೆಮೋಡದ ಸಂಕೇತ ಇತ್ಯಾದಿ. ಡೇಟಾವನ್ನು ದೃಶ್ಯೀಕರಿಸಲು ಅನೇಕ ವಿಧಾನಗಳಿವೆ; ಕೆಲವು ಗಂಭೀರವಾದವು, ಇನ್ನು ಕೆಲವು ವಿನೋದಮಯವಾದವು.

✅ ನೀವು ಡೇಟಾವನ್ನು ದೃಶ್ಯೀಕರಿಸಿರುವ ವಿಧಾನಗಳ ಕುರಿತು ಯೋಚಿಸಿ. ಯಾವ ವಿಧಾನಗಳು ಅತ್ಯಂತ ಸ್ಪಷ್ಟವಾಗಿದ್ದವು ಮತ್ತು ತ್ವರಿತವಾಗಿ ನಿರ್ಧಾರಗಳನ್ನು ತೆಗೆದುಕೊಳ್ಳಲು ನಿಮಗೆ ಸಹಾಯ ಮಾಡಿದವು?

ಅತ್ಯುತ್ತಮ ದೃಶ್ಯೀಕರಣಗಳು ಮಾನವರಿಗೆ ತ್ವರಿತವಾಗಿ ನಿರ್ಧಾರಗಳನ್ನು ತೆಗೆದುಕೊಳ್ಳಲು ಸಹಾಯ ಮಾಡುತ್ತವೆ. ಉದಾಹರಣೆಗೆ, ಕೈಗಾರಿಕಾ ಯಂತ್ರಗಳಿಂದ ಬರುವ ಎಲ್ಲ ರೀತಿಯ ಅಳತೆಗಳನ್ನು ತೋರಿಸುವ ಗೇಜ್‌ಗಳ ಸಾಲನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳುವುದು ಕಷ್ಟ. ಆದರೆ ಏನಾದರೂ ತಪ್ಪಾದಾಗ ಮಿನುಗುವ ಕೆಂಪು ದೀಪವು ಮಾನವನಿಗೆ ನಿರ್ಧಾರ ತೆಗೆದುಕೊಳ್ಳಲು ಸಹಾಯ ಮಾಡುತ್ತದೆ. ಕೆಲವೊಮ್ಮೆ ಅತ್ಯುತ್ತಮ ದೃಶ್ಯೀಕರಣವೆಂದರೆ ಮಿನುಗುವ ದೀಪ!

GPS ಡೇಟಾದೊಂದಿಗೆ ಕೆಲಸ ಮಾಡುವಾಗ, ಡೇಟಾವನ್ನು ನಕ್ಷೆಯಲ್ಲಿ ಗುರುತಿಸುವುದೇ ಅತ್ಯಂತ ಸ್ಪಷ್ಟವಾದ ದೃಶ್ಯೀಕರಣವಾಗಿರಬಹುದು. ಉದಾಹರಣೆಗೆ, ವಿತರಣಾ ಟ್ರಕ್‌ಗಳನ್ನು ತೋರಿಸುವ ನಕ್ಷೆಯು ಸಂಸ್ಕರಣಾ ಘಟಕದ ಕೆಲಸಗಾರರಿಗೆ ಟ್ರಕ್‌ಗಳು ಯಾವಾಗ ತಲುಪುತ್ತವೆ ಎಂಬುದನ್ನು ತಿಳಿಯಲು ಸಹಾಯ ಮಾಡುತ್ತದೆ. ಟ್ರಕ್‌ಗಳ ಪ್ರಸ್ತುತ ಸ್ಥಳಗಳ ಚಿತ್ರಗಳಷ್ಟೇ ಅಲ್ಲದೆ, ಟ್ರಕ್‌ನಲ್ಲಿರುವ ವಸ್ತುಗಳ ಬಗ್ಗೆಯೂ ಈ ನಕ್ಷೆ ಮಾಹಿತಿ ನೀಡಿದರೆ, ಘಟಕದ ಕೆಲಸಗಾರರು ಅದಕ್ಕೆ ತಕ್ಕಂತೆ ಯೋಜಿಸಬಹುದು - ಹತ್ತಿರದಲ್ಲಿ ಶೀತಲೀಕೃತ ಟ್ರಕ್ ಇರುವುದನ್ನು ಕಂಡರೆ, ಫ್ರಿಜ್‌ನಲ್ಲಿ ಜಾಗ ಸಿದ್ಧಪಡಿಸಬೇಕೆಂದು ಅವರಿಗೆ ತಿಳಿಯುತ್ತದೆ.

## ನಕ್ಷೆ ಸೇವೆಗಳು

ನಕ್ಷೆಗಳೊಂದಿಗೆ ಕೆಲಸ ಮಾಡುವುದು ಆಸಕ್ತಿದಾಯಕ ಅಭ್ಯಾಸ. Bing Maps, Leaflet, Open Street Maps ಮತ್ತು Google Maps ಸೇರಿದಂತೆ ಆಯ್ಕೆ ಮಾಡಲು ಹಲವು ನಕ್ಷೆಗಳಿವೆ. ಈ ಪಾಠದಲ್ಲಿ ನೀವು [Azure Maps](https://azure.microsoft.com/services/azure-maps/?WT.mc_id=academic-17441-jabenn) ಮತ್ತು ಅವು ನಿಮ್ಮ GPS ಡೇಟಾವನ್ನು ಹೇಗೆ ತೋರಿಸಬಲ್ಲವು ಎಂಬುದನ್ನು ಕಲಿಯುವಿರಿ.

![Azure Maps ಲೋಗೋ](../../../../../translated_images/kn/azure-maps-logo.35d01dcfbd81fe61.webp)

Azure Maps ಎಂದರೆ “ವೆಬ್ ಮತ್ತು ಮೊಬೈಲ್ ಅಪ್ಲಿಕೇಶನ್‌ಗಳಿಗೆ ಭೌಗೋಳಿಕ ಸಂದರ್ಭ ಒದಗಿಸಲು ನವೀಕೃತ ನಕ್ಷೆ ಡೇಟಾವನ್ನು ಬಳಸುವ ಭೂಸ್ಥಳಿಕ ಸೇವೆಗಳು ಮತ್ತು SDKಗಳ ಸಂಗ್ರಹ.” ಸುಂದರವಾದ, ಸಂವಾದಾತ್ಮಕ ನಕ್ಷೆಗಳನ್ನು ರಚಿಸಲು ಡೆವಲಪರ್‌ಗಳಿಗೆ ಸಾಧನಗಳನ್ನು ಒದಗಿಸಲಾಗುತ್ತದೆ. ಶಿಫಾರಸು ಮಾಡಿದ ಟ್ರಾಫಿಕ್ ಮಾರ್ಗಗಳನ್ನು ಒದಗಿಸುವುದು, ಟ್ರಾಫಿಕ್ ಘಟನೆಗಳ ಮಾಹಿತಿ ನೀಡುವುದು, ಒಳಾಂಗಣ ನ್ಯಾವಿಗೇಶನ್, ಹುಡುಕಾಟ ಸಾಮರ್ಥ್ಯಗಳು, ಎತ್ತರದ ಮಾಹಿತಿ, ಹವಾಮಾನ ಸೇವೆಗಳು ಮತ್ತು ಇನ್ನೂ ಹಲವು ಕೆಲಸಗಳನ್ನು ಈ ನಕ್ಷೆಗಳು ಮಾಡಬಲ್ಲವು.

ಕೆಲವು [ನಕ್ಷೆ ಕೋಡ್ ಮಾದರಿಗಳೊಂದಿಗೆ ಪ್ರಯೋಗಿಸಿ](https://docs.microsoft.com/samples/browse?WT.mc_id=academic-17441-jabenn&products=azure-maps)

ನಕ್ಷೆಗಳನ್ನು ಖಾಲಿ ಕ್ಯಾನ್ವಾಸ್, ಟೈಲ್‌ಗಳು, ಉಪಗ್ರಹ ಚಿತ್ರಗಳು, ರಸ್ತೆಗಳು ಮೇಲ್ಬರಹವಾಗಿರುವ ಉಪಗ್ರಹ ಚಿತ್ರಗಳು, ವಿವಿಧ ರೀತಿಯ ಗ್ರೇಸ್ಕೇಲ್ ನಕ್ಷೆಗಳು, ಎತ್ತರವನ್ನು ತೋರಿಸಲು ಛಾಯೆ ನೀಡಿದ ಉಬ್ಬು-ತಗ್ಗುಗಳಿರುವ ನಕ್ಷೆಗಳು, ರಾತ್ರಿ ವೀಕ್ಷಣೆಯ ನಕ್ಷೆಗಳು ಮತ್ತು ಹೆಚ್ಚಿನ ಕಾಂಟ್ರಾಸ್ಟ್ ನಕ್ಷೆಗಳಾಗಿ ತೋರಿಸಬಹುದು. ನಿಮ್ಮ ನಕ್ಷೆಗಳನ್ನು [Azure Event Grid](https://azure.microsoft.com/services/event-grid/?WT.mc_id=academic-17441-jabenn)ನೊಂದಿಗೆ ಸಂಯೋಜಿಸುವ ಮೂಲಕ ಅವುಗಳಿಗೆ ನೈಜ-ಸಮಯದ ನವೀಕರಣಗಳನ್ನು ಪಡೆಯಬಹುದು. ಪಿಂಚ್, ಡ್ರ್ಯಾಗ್ ಮತ್ತು ಕ್ಲಿಕ್‌ನಂತಹ ಘಟನೆಗಳಿಗೆ ನಕ್ಷೆ ಪ್ರತಿಕ್ರಿಯಿಸುವಂತೆ ವಿವಿಧ ನಿಯಂತ್ರಣಗಳನ್ನು ಸಕ್ರಿಯಗೊಳಿಸಿ ಅದರ ನಡವಳಿಕೆ ಮತ್ತು ನೋಟವನ್ನು ನಿಯಂತ್ರಿಸಬಹುದು. ನಕ್ಷೆಯ ನೋಟವನ್ನು ನಿಯಂತ್ರಿಸಲು, ಬಬಲ್‌ಗಳು, ರೇಖೆಗಳು, ಬಹುಭುಜಾಕೃತಿಗಳು, ಹೀಟ್ ಮ್ಯಾಪ್‌ಗಳು ಮತ್ತು ಇನ್ನೂ ಹಲವು ಅಂಶಗಳನ್ನು ಒಳಗೊಂಡಿರುವ ಲೇಯರ್‌ಗಳನ್ನು ಸೇರಿಸಬಹುದು. ನೀವು ಯಾವ ನಕ್ಷೆ ಶೈಲಿಯನ್ನು ಅಳವಡಿಸುತ್ತೀರಿ ಎಂಬುದು ನಿಮ್ಮ SDK ಆಯ್ಕೆಯನ್ನು ಅವಲಂಬಿಸಿರುತ್ತದೆ.

ಇದರ [REST API](https://docs.microsoft.com/javascript/api/azure-maps-rest/?WT.mc_id=academic-17441-jabenn&view=azure-maps-typescript-latest)ಅಥವಾ [Web SDK](https://docs.microsoft.com/azure/azure-maps/how-to-use-map-control?WT.mc_id=academic-17441-jabenn)ಅಥವಾ, ನೀವು ಮೊಬೈಲ್ ಆ್ಯಪ್ ನಿರ್ಮಿಸುತ್ತಿದ್ದರೆ, ಇದರ [Android SDK](https://docs.microsoft.com/azure/azure-maps/how-to-use-android-map-control-library?WT.mc_id=academic-17441-jabenn&pivots=programming-language-java-android).

ಈ ಪಾಠದಲ್ಲಿ, ನಕ್ಷೆಯನ್ನು ಚಿತ್ರಿಸಲು ಮತ್ತು ನಿಮ್ಮ ಸೆನ್ಸರ್‌ನ GPS ಸ್ಥಳಗಳ ಮಾರ್ಗವನ್ನು ತೋರಿಸಲು ವೆಬ್ SDK ಬಳಸುವಿರಿ.

## Azure Maps ಸಂಪನ್ಮೂಲವನ್ನು ರಚಿಸಿ

ನಿಮ್ಮ ಮೊದಲ ಹಂತ Azure Maps ಖಾತೆಯನ್ನು ರಚಿಸುವುದು.

### ಕಾರ್ಯ - Azure Maps ಸಂಪನ್ಮೂಲವನ್ನು ರಚಿಸಿ

1. ನಿಮ್ಮ ಟರ್ಮಿನಲ್ ಅಥವಾ ಕಮಾಂಡ್ ಪ್ರಾಂಪ್ಟ್‌ನಿಂದ ಈ ಕೆಳಗಿನ ಆಜ್ಞೆಯನ್ನು ಚಲಾಯಿಸಿ, ನಿಮ್ಮ `gps-sensor` ಸಂಪನ್ಮೂಲ ಗುಂಪಿನಲ್ಲಿ Azure Maps ಸಂಪನ್ಮೂಲವನ್ನು ರಚಿಸಿ:

    ```sh
    az maps account create --name gps-sensor \
                           --resource-group gps-sensor \
                           --accept-tos \
                           --sku S1
    ```

    ಇದರಿಂದ `gps-sensor`ಎಂಬ Azure Maps ಸಂಪನ್ಮೂಲ ರಚನೆಯಾಗುತ್ತದೆ. ಬಳಸಲಾಗುತ್ತಿರುವ ಶ್ರೇಣಿ `S1`ಆಗಿದ್ದು, ಇದು ಹಲವು ವೈಶಿಷ್ಟ್ಯಗಳನ್ನು ಒಳಗೊಂಡಿರುವ ಪಾವತಿಸಬೇಕಾದ ಶ್ರೇಣಿಯಾಗಿದೆ; ಆದರೆ ಸಾಕಷ್ಟು ಪ್ರಮಾಣದ ಕರೆಗಳನ್ನು ಉಚಿತವಾಗಿ ಮಾಡಬಹುದು.

    > 💁 To see the cost of using Azure Maps, check out the [Azure Maps pricing page](https://azure.microsoft.com/pricing/details/azure-maps/?WT.mc_id=academic-17441-jabenn).

1. ನಕ್ಷೆ ಸಂಪನ್ಮೂಲಕ್ಕಾಗಿ ನಿಮಗೆ API ಕೀ ಅಗತ್ಯವಿದೆ. ಈ ಕೀಯನ್ನು ಪಡೆಯಲು ಈ ಕೆಳಗಿನ ಆಜ್ಞೆಯನ್ನು ಬಳಸಿ:

    ```sh
    az maps account keys list --name gps-sensor \
                              --resource-group gps-sensor \
                              --output table
    ```

    ಇದರ `PrimaryKey` ಮೌಲ್ಯದ ಪ್ರತಿಯನ್ನು ತೆಗೆದುಕೊಳ್ಳಿ.

## ವೆಬ್ ಪುಟದಲ್ಲಿ ನಕ್ಷೆಯನ್ನು ತೋರಿಸಿ

ಈಗ ಮುಂದಿನ ಹಂತವಾಗಿ ನಿಮ್ಮ ನಕ್ಷೆಯನ್ನು ವೆಬ್ ಪುಟದಲ್ಲಿ ತೋರಿಸಬಹುದು. ನಾವು ಕೇವಲ ಒಂದು `html` ಫೈಲ್ ಅನ್ನು ನಿಮ್ಮ ಸಣ್ಣ ವೆಬ್ ಆ್ಯಪ್‌ಗಾಗಿ ಬಳಸುತ್ತೇವೆ; ಉತ್ಪಾದನಾ ಅಥವಾ ತಂಡದ ಪರಿಸರದಲ್ಲಿ ನಿಮ್ಮ ವೆಬ್ ಆ್ಯಪ್‌ನಲ್ಲಿ ಬಹುಶಃ ಇನ್ನೂ ಅನೇಕ ಭಾಗಗಳಿರುತ್ತವೆ ಎಂಬುದನ್ನು ಗಮನದಲ್ಲಿಡಿ!

### ಕಾರ್ಯ - ವೆಬ್ ಪುಟದಲ್ಲಿ ನಕ್ಷೆಯನ್ನು ತೋರಿಸಿ

1. ನಿಮ್ಮ ಸ್ಥಳೀಯ ಕಂಪ್ಯೂಟರ್‌ನಲ್ಲಿರುವ ಯಾವುದಾದರೂ ಫೋಲ್ಡರ್‌ನಲ್ಲಿ index.html ಎಂಬ ಫೈಲ್ ರಚಿಸಿ. ನಕ್ಷೆಯನ್ನು ಇರಿಸಲು HTML ಮಾರ್ಕಪ್ ಸೇರಿಸಿ:

    ```html
    <html>
    <head>
        <style>
            #myMap {
                width:100%;
                height:100%;
            }
        </style>
    </head>
    
    <body onload="init()">
        <div id="myMap"></div>
    </body>
    </html>
    ```

    ನಕ್ಷೆಯು `myMap` `div`ನಲ್ಲಿ ಲೋಡ್ ಆಗುತ್ತದೆ. ಕೆಲವು ಶೈಲಿಗಳು ಪುಟದ ಅಗಲ ಮತ್ತು ಎತ್ತರವನ್ನು ಸಂಪೂರ್ಣವಾಗಿ ಆವರಿಸಲು ಅನುವು ಮಾಡಿಕೊಡುತ್ತವೆ.

    > 🎓 a `div` is a section of a web page that can be named and styled.

1. ಆರಂಭಿಕ `<head>` ಟ್ಯಾಗ್‌ನ ಕೆಳಗೆ, ನಕ್ಷೆಯ ಪ್ರದರ್ಶನವನ್ನು ನಿಯಂತ್ರಿಸಲು ಬಾಹ್ಯ ಸ್ಟೈಲ್‌ಶೀಟ್ ಮತ್ತು ಅದರ ನಡವಳಿಕೆಯನ್ನು ನಿರ್ವಹಿಸಲು Web SDKಯಿಂದ ಬಾಹ್ಯ ಸ್ಕ್ರಿಪ್ಟ್ ಸೇರಿಸಿ:

    ```html
    <link rel="stylesheet" href="https://atlas.microsoft.com/sdk/javascript/mapcontrol/2/atlas.min.css" type="text/css" />
    <script src="https://atlas.microsoft.com/sdk/javascript/mapcontrol/2/atlas.min.js"></script>
    ```

    ಈ ಸ್ಟೈಲ್‌ಶೀಟ್ ನಕ್ಷೆಯ ನೋಟಕ್ಕೆ ಸಂಬಂಧಿಸಿದ ಸೆಟ್ಟಿಂಗ್‌ಗಳನ್ನು ಹೊಂದಿದೆ; ಸ್ಕ್ರಿಪ್ಟ್ ಫೈಲ್ ನಕ್ಷೆಯನ್ನು ಲೋಡ್ ಮಾಡುವ ಕೋಡ್ ಅನ್ನು ಹೊಂದಿದೆ. ಈ ಕೋಡ್ ಸೇರಿಸುವುದು C++ ಹೆಡರ್ ಫೈಲ್‌ಗಳನ್ನು ಸೇರಿಸುವ ಅಥವಾ Python ಮಾಡ್ಯೂಲ್‌ಗಳನ್ನು ಆಮದು ಮಾಡುವುದಕ್ಕೆ ಹೋಲುತ್ತದೆ.

1. ಆ ಸ್ಕ್ರಿಪ್ಟ್‌ನ ಕೆಳಗೆ, ನಕ್ಷೆಯನ್ನು ಪ್ರಾರಂಭಿಸಲು ಸ್ಕ್ರಿಪ್ಟ್ ಬ್ಲಾಕ್ ಸೇರಿಸಿ.

    ```javascript
    <script type='text/javascript'>
        function init() {
            var map = new atlas.Map('myMap', {
                center: [-122.26473, 47.73444],
                zoom: 12,
                authOptions: {
                    authType: "subscriptionKey",
                    subscriptionKey: "<subscription_key>",

                }
            });
        }
    </script>
    ```

    ಇದನ್ನು ಬದಲಾಯಿಸಿ `<subscription_key>` ನಿಮ್ಮ Azure Maps ಖಾತೆಯ API ಕೀಯಿಂದ.

    If you open your `index.html` page in a web browser, you should see a map loaded, and focused on the Seattle area.

    ![A map showing Seattle, a city in Washington State, USA](../../../../../translated_images/kn/map-image.8fb2c53eb23ef39c.webp)

    ✅ Experiment with the zoom and center parameters to change your map display. You can add different coordinates corresponding to your data's latitude and longitude to re-center the map.

> 💁 ಸ್ಥಳೀಯವಾಗಿ ವೆಬ್ ಆ್ಯಪ್‌ಗಳೊಂದಿಗೆ ಕೆಲಸ ಮಾಡಲು ಉತ್ತಮ ವಿಧಾನವೆಂದರೆ [http-server](https://www.npmjs.com/package/http-server)ಅನ್ನು ಸ್ಥಾಪಿಸುವುದು. ಈ ಉಪಕರಣವನ್ನು ಬಳಸುವ ಮೊದಲು ನಿಮಗೆ [node.js](https://nodejs.org/) ಮತ್ತು [npm](https://www.npmjs.com/) ಸ್ಥಾಪಿಸಿರಬೇಕು. ಆ ಉಪಕರಣಗಳನ್ನು ಸ್ಥಾಪಿಸಿದ ನಂತರ, ನಿಮ್ಮ `index.html` ಫೈಲ್ ಇರುವ ಸ್ಥಳಕ್ಕೆ ಹೋಗಿ ಮತ್ತು ಟೈಪ್ ಮಾಡಿ `http-server`. ವೆಬ್ ಆ್ಯಪ್ ಸ್ಥಳೀಯ ವೆಬ್‌ಸರ್ವರ್‌ನಲ್ಲಿ ತೆರೆಯುತ್ತದೆ [http://127.0.0.1:8080/](http://127.0.0.1:8080/).

## GeoJSON ಸ್ವರೂಪ

ನಕ್ಷೆಯನ್ನು ತೋರಿಸುವ ನಿಮ್ಮ ವೆಬ್ ಆ್ಯಪ್ ಸಿದ್ಧವಾಗಿರುವುದರಿಂದ, ಈಗ ನಿಮ್ಮ ಸ್ಟೋರೇಜ್ ಖಾತೆಯಿಂದ GPS ಡೇಟಾವನ್ನು ಪಡೆದು ನಕ್ಷೆಯ ಮೇಲಿನ ಮಾರ್ಕರ್‌ಗಳ ಲೇಯರ್‌ನಲ್ಲಿ ತೋರಿಸಬೇಕು. ಅದನ್ನು ಮಾಡುವ ಮೊದಲು, Azure Maps‌ಗೆ ಅಗತ್ಯವಿರುವ [GeoJSON](https://wikipedia.org/wiki/GeoJSON) ಸ್ವರೂಪವನ್ನು ನೋಡೋಣ.

[GeoJSON](https://geojson.org/) ಭೌಗೋಳಿಕ-ನಿರ್ದಿಷ್ಟ ಡೇಟಾವನ್ನು ನಿರ್ವಹಿಸಲು ವಿಶೇಷ ಫಾರ್ಮ್ಯಾಟಿಂಗ್ ಹೊಂದಿರುವ ಮುಕ್ತ ಪ್ರಮಾಣಿತ JSON ನಿರ್ದಿಷ್ಟತೆಯಾಗಿದೆ. ಮಾದರಿ ಡೇಟಾವನ್ನು ಬಳಸಿ ಪರೀಕ್ಷಿಸುವ ಮೂಲಕ ಇದರ ಕುರಿತು ತಿಳಿಯಬಹುದು [geojson.io](https://geojson.io); ಇದು GeoJSON ಫೈಲ್‌ಗಳ ದೋಷನಿವಾರಣೆಗೂ ಉಪಯುಕ್ತ ಸಾಧನವಾಗಿದೆ.

ಮಾದರಿ GeoJSON ಡೇಟಾ ಹೀಗಿರುತ್ತದೆ:

```json
{
  "type": "FeatureCollection",
  "features": [
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          -2.10237979888916,
          57.164918677004714
        ]
      }
    }
  ]
}
```

ಡೇಟಾವು ಈ ರೀತಿಯಾಗಿ ಒಳಗೆ ಹಂತಗೊಳಿಸಿರುವುದನ್ನು ಗಮನಿಸಬಹುದು: `Feature` ಒಳಗೆ `FeatureCollection`ಆ ಆಬ್ಜೆಕ್ಟ್‌ನೊಳಗೆ ಕಾಣಬಹುದು `geometry` ಇವುಗಳೊಂದಿಗೆ `coordinates` ಅಕ್ಷಾಂಶ ಮತ್ತು ರೇಖಾಂಶವನ್ನು ಸೂಚಿಸುತ್ತದೆ.

✅ ನಿಮ್ಮ geoJSON ರಚಿಸುವಾಗ, ಇವುಗಳ ಕ್ರಮಕ್ಕೆ ಗಮನ ಕೊಡಿ: `latitude` ಮತ್ತು `longitude` ಆಬ್ಜೆಕ್ಟ್‌ನಲ್ಲಿ. ಇಲ್ಲದಿದ್ದರೆ ನಿಮ್ಮ ಬಿಂದುಗಳು ಸರಿಯಾದ ಸ್ಥಳದಲ್ಲಿ ಕಾಣಿಸುವುದಿಲ್ಲ! GeoJSON ಬಿಂದುಗಳಿಗೆ ಡೇಟಾವನ್ನು ಈ ಕ್ರಮದಲ್ಲಿ ನಿರೀಕ್ಷಿಸುತ್ತದೆ: `lon,lat` ಇದರ ಬದಲಾಗಿ `lat,lon`.

`Geometry` ವಿವಿಧ ಪ್ರಕಾರಗಳನ್ನು ಹೊಂದಿರಬಹುದು; ಉದಾಹರಣೆಗೆ ಒಂದೇ ಬಿಂದು ಅಥವಾ ಬಹುಭುಜಾಕೃತಿ. ಈ ಉದಾಹರಣೆಯಲ್ಲಿ, ರೇಖಾಂಶ ಮತ್ತು ಅಕ್ಷಾಂಶ ಎಂಬ ಎರಡು ನಿರ್ದೇಶಾಂಕಗಳನ್ನು ಸೂಚಿಸಿರುವ ಬಿಂದುವಿದೆ.

✅ Azure Maps ಪ್ರಮಾಣಿತ GeoJSON ಜೊತೆಗೆ ಕೆಲವು [ವರ್ಧಿತ ವೈಶಿಷ್ಟ್ಯಗಳನ್ನು](https://docs.microsoft.com/azure/azure-maps/extend-geojson?WT.mc_id=academic-17441-jabenn) ಬೆಂಬಲಿಸುತ್ತದೆ; ಇವುಗಳಲ್ಲಿ ವೃತ್ತಗಳು ಮತ್ತು ಇತರ ಜ್ಯಾಮಿತೀಯ ಆಕಾರಗಳನ್ನು ಚಿತ್ರಿಸುವ ಸಾಮರ್ಥ್ಯವೂ ಸೇರಿದೆ.

## GeoJSON ಬಳಸಿ ನಕ್ಷೆಯಲ್ಲಿ GPS ಡೇಟಾವನ್ನು ಗುರುತಿಸಿ

ಹಿಂದಿನ ಪಾಠದಲ್ಲಿ ನೀವು ನಿರ್ಮಿಸಿದ ಸ್ಟೋರೇಜ್‌ನಿಂದ ಡೇಟಾವನ್ನು ಬಳಸಲು ಈಗ ಸಿದ್ಧರಾಗಿದ್ದೀರಿ. ನೆನಪಿಗಾಗಿ, ಅದು ಬ್ಲಾಬ್ ಸ್ಟೋರೇಜ್‌ನಲ್ಲಿರುವ ಹಲವಾರು ಫೈಲ್‌ಗಳಾಗಿ ಸಂಗ್ರಹಿಸಲಾಗಿದೆ. ಆದ್ದರಿಂದ ನೀವು ಆ ಫೈಲ್‌ಗಳನ್ನು ಪಡೆದು ಪಾರ್ಸ್ ಮಾಡಬೇಕು, ಇದರಿಂದ Azure Maps ಆ ಡೇಟಾವನ್ನು ಬಳಸಬಹುದು.

### ಕಾರ್ಯ - ವೆಬ್ ಪುಟದಿಂದ ಪ್ರವೇಶಿಸಬಹುದಾಗುವಂತೆ ಸ್ಟೋರೇಜ್ ಅನ್ನು ಕಾನ್ಫಿಗರ್ ಮಾಡಿ

ಡೇಟಾವನ್ನು ಪಡೆಯಲು ನಿಮ್ಮ ಸಂಗ್ರಹಣೆಗೆ ವಿನಂತಿ ಕಳುಹಿಸಿದರೆ, ನಿಮ್ಮ ಬ್ರೌಸರ್‌ನ ಕನ್ಸೋಲ್‌ನಲ್ಲಿ ದೋಷಗಳು ಕಾಣಿಸಿಕೊಳ್ಳುವುದನ್ನು ನೋಡಿ ನಿಮಗೆ ಆಶ್ಚರ್ಯವಾಗಬಹುದು. ಏಕೆಂದರೆ ಅನುಮತಿಗಳನ್ನು ಹೊಂದಿಸುವ ಅಗತ್ಯವಿದೆ [CORS](https://developer.mozilla.org/docs/Web/HTTP/CORS) ಬಾಹ್ಯ ವೆಬ್ ಅಪ್ಲಿಕೇಶನ್‌ಗಳು ಅದರ ಡೇಟಾವನ್ನು ಓದಲು ಅವಕಾಶ ನೀಡಲು ಈ ಸಂಗ್ರಹಣೆಯಲ್ಲಿ.

> 🎓 CORS ಎಂದರೆ "Cross-Origin Resource Sharing" (ಕ್ರಾಸ್-ಆರಿಜಿನ್ ಸಂಪನ್ಮೂಲ ಹಂಚಿಕೆ) ಎಂದರ್ಥ. ಭದ್ರತಾ ಕಾರಣಗಳಿಗಾಗಿ ಸಾಮಾನ್ಯವಾಗಿ ಇದನ್ನು Azure ನಲ್ಲಿ ಸ್ಪಷ್ಟವಾಗಿ ಹೊಂದಿಸಬೇಕಾಗುತ್ತದೆ. ನೀವು ನಿರೀಕ್ಷಿಸದ ತಾಣಗಳು ನಿಮ್ಮ ಡೇಟಾವನ್ನು ಪ್ರವೇಶಿಸುವುದನ್ನು ಇದು ತಡೆಯುತ್ತದೆ.

1. CORS ಅನ್ನು ಸಕ್ರಿಯಗೊಳಿಸಲು ಈ ಕೆಳಗಿನ ಆಜ್ಞೆಯನ್ನು ಚಲಾಯಿಸಿ:

    ```sh
    az storage cors add --methods GET \
                        --origins "*" \
                        --services b \
                        --account-name <storage_name> \
                        --account-key <key1>
    ```

    ಇದನ್ನು ಬದಲಿಸಿ `<storage_name>` ನಿಮ್ಮ ಸಂಗ್ರಹಣಾ ಖಾತೆಯ ಹೆಸರಿನಿಂದ. ಇದನ್ನು ಬದಲಿಸಿ `<key1>` ನಿಮ್ಮ ಸಂಗ್ರಹಣಾ ಖಾತೆಯ ಕೀ ಮೂಲಕ.

    This command allows any website (the wildcard `*` means any) to make a *GET* request, that is get data, from your storage account. The `--services b` means only apply this setting for blobs.

### ಕಾರ್ಯ - ಸಂಗ್ರಹಣೆಯಿಂದ GPS ಡೇಟಾವನ್ನು ಲೋಡ್ ಮಾಡಿ

1. ಇದರ ಸಂಪೂರ್ಣ ವಿಷಯವನ್ನು ಬದಲಿಸಿ `init` ಕೆಳಗಿನ ಕೋಡ್‌ನೊಂದಿಗೆ ಕಾರ್ಯ:

    ```javascript
    fetch("https://<storage_name>.blob.core.windows.net/gps-data/?restype=container&comp=list")
        .then(response => response.text())
        .then(str => new window.DOMParser().parseFromString(str, "text/xml"))
        .then(xml => {
            let blobList = Array.from(xml.querySelectorAll("Url"));
                blobList.forEach(async blobUrl => {
                    loadJSON(blobUrl.innerHTML)                
        });
    })
    .then( response => {
        map = new atlas.Map('myMap', {
            center: [-122.26473, 47.73444],
            zoom: 14,
            authOptions: {
                authType: "subscriptionKey",
                subscriptionKey: "<subscription_key>",
    
            }
        });
        map.events.add('ready', function () {
            var source = new atlas.source.DataSource();
            map.sources.add(source);
            map.layers.add(new atlas.layer.BubbleLayer(source));
            source.add(features);
        })
    })
    ```

    ಇದನ್ನು ಬದಲಿಸಿ `<storage_name>` ನಿಮ್ಮ ಸಂಗ್ರಹಣಾ ಖಾತೆಯ ಹೆಸರಿನಿಂದ. ಇದನ್ನು ಬದಲಿಸಿ `<subscription_key>` ನಿಮ್ಮ Azure Maps ಖಾತೆಯ API ಕೀಯಿಂದ.

    There are several things happening here. First, the code fetches your GPS data from your blob container using a URL endpoint built using your storage account name. This URL retrieves from `gps-data`, indicating the resource type is a container (`restype=container`), and lists information about all the blobs. This list won't return the blobs themselves, but will return a URL for each blob that can be used to load the blob data.

    > 💁 You can put this URL into your browser to see details of all the blobs in your container. Each item will have a `Url` property that you can also load in your browser to see the contents of the blob.

    This code then loads each blob, calling a `loadJSON` function, which will be created next. It then creates the map control, and adds code to the `ready` event. This event is called when the map is displayed on the web page.

    The ready event creates an Azure Maps data source - a container that contains GeoJSON data that will be populated later. This data source is then used to create a bubble layer - that is a set of circles on the map centered over each point in the GeoJSON.

1. ಇದನ್ನು ಸೇರಿಸಿ `loadJSON` ಕಾರ್ಯವನ್ನು ನಿಮ್ಮ ಸ್ಕ್ರಿಪ್ಟ್ ಬ್ಲಾಕ್‌ಗೆ, ಇದರ ಕೆಳಗೆ `init` ಕಾರ್ಯ:

    ```javascript
    var map, features;

    function loadJSON(file) {
        var xhr = new XMLHttpRequest();
        features = [];
        xhr.onreadystatechange = function () {
            if (xhr.readyState === XMLHttpRequest.DONE) {
                if (xhr.status === 200) {
                    gps = JSON.parse(xhr.responseText)
                    features.push(
                        new atlas.data.Feature(new atlas.data.Point([parseFloat(gps.gps.lon), parseFloat(gps.gps.lat)]))
                    )
                }
            }
        };
        xhr.open("GET", file, true);
        xhr.send();
    }    
    ```

    ಈ ಕಾರ್ಯವನ್ನು fetch ಕಾರ್ಯವಿಧಾನವು JSON ಡೇಟಾವನ್ನು ಪಾರ್ಸ್ ಮಾಡಲು ಮತ್ತು ಅದನ್ನು GeoJSON ನಲ್ಲಿ ರೇಖಾಂಶ ಮತ್ತು ಅಕ್ಷಾಂಶ ನಿರ್ದೇಶಾಂಕಗಳಾಗಿ ಓದಬಹುದಾದ ರೂಪಕ್ಕೆ ಪರಿವರ್ತಿಸಲು ಕರೆಯುತ್ತದೆ.
    ಪಾರ್ಸ್ ಮಾಡಿದ ನಂತರ, ಡೇಟಾವನ್ನು GeoJSON ನ ಭಾಗವಾಗಿ ಹೊಂದಿಸಲಾಗುತ್ತದೆ `Feature`. ನಕ್ಷೆಯನ್ನು ಆರಂಭಿಸಲಾಗುತ್ತದೆ ಮತ್ತು ನಿಮ್ಮ ಡೇಟಾ ಗುರುತಿಸುತ್ತಿರುವ ಮಾರ್ಗದ ಸುತ್ತಲೂ ಸಣ್ಣ ಗುಳ್ಳೆಗಳು ಕಾಣಿಸಿಕೊಳ್ಳುತ್ತವೆ:

1. ನಿಮ್ಮ ಬ್ರೌಸರ್‌ನಲ್ಲಿ HTML ಪುಟವನ್ನು ಲೋಡ್ ಮಾಡಿ. ಅದು ನಕ್ಷೆಯನ್ನು ಲೋಡ್ ಮಾಡುತ್ತದೆ, ನಂತರ ಸಂಗ್ರಹಣೆಯಿಂದ ಎಲ್ಲ GPS ಡೇಟಾವನ್ನು ಲೋಡ್ ಮಾಡಿ ನಕ್ಷೆಯಲ್ಲಿ ಗುರುತಿಸುತ್ತದೆ.

    ![ಸಿಯಾಟಲ್ ಬಳಿಯ ಸೇಂಟ್ ಎಡ್ವರ್ಡ್ ಸ್ಟೇಟ್ ಪಾರ್ಕ್‌ನ ನಕ್ಷೆ; ಉದ್ಯಾನದ ಅಂಚಿನ ಸುತ್ತಲಿನ ಮಾರ್ಗವನ್ನು ತೋರಿಸುವ ವೃತ್ತಗಳು](../../../../../translated_images/kn/map-path.896832e72dc696ff.webp)

> 💁 ಈ ಕೋಡ್ ಅನ್ನು ನೀವು ಇಲ್ಲಿ ಕಾಣಬಹುದು [code](../../../../../3-transport/lessons/3-visualize-location-data/code) ಫೋಲ್ಡರ್.

---

## 🚀 ಸವಾಲು

ನಕ್ಷೆಯಲ್ಲಿ ಸ್ಥಿರ ಡೇಟಾವನ್ನು ಗುರುತುಗಳಾಗಿ ಪ್ರದರ್ಶಿಸಲು ಸಾಧ್ಯವಾಗುವುದು ಉತ್ತಮ. ಸಮಯಮುದ್ರೆಯಿರುವ json ಫೈಲ್‌ಗಳನ್ನು ಬಳಸಿ, ಅನಿಮೇಶನ್ ಸೇರಿಸಿ ಮತ್ತು ಕಾಲಕ್ರಮೇಣ ಗುರುತುಗಳ ಮಾರ್ಗವನ್ನು ತೋರಿಸುವಂತೆ ಈ ವೆಬ್ ಅಪ್ಲಿಕೇಶನ್ ಅನ್ನು ಸುಧಾರಿಸಬಹುದೇ? ನಕ್ಷೆಗಳಲ್ಲಿ ಅನಿಮೇಶನ್ ಬಳಸುವ ಕೆಲವು [ಉದಾಹರಣೆಗಳು ಇಲ್ಲಿವೆ](https://azuremapscodesamples.azurewebsites.net/) .

## ಉಪನ್ಯಾಸದ ನಂತರದ ರಸಪ್ರಶ್ನೆ

[ಉಪನ್ಯಾಸದ ನಂತರದ ರಸಪ್ರಶ್ನೆ](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/26)

## ಪುನರವಲೋಕನ ಮತ್ತು ಸ್ವಯಂ ಅಧ್ಯಯನ

IoT ಸಾಧನಗಳೊಂದಿಗೆ ಕೆಲಸ ಮಾಡಲು Azure Maps ವಿಶೇಷವಾಗಿ ಉಪಯುಕ್ತವಾಗಿದೆ.

* ಕೆಲವು ಬಳಕೆಗಳ ಕುರಿತು ಇಲ್ಲಿ ಸಂಶೋಧಿಸಿ [Microsoft docs ನಲ್ಲಿರುವ Azure Maps ದಸ್ತಾವೇಜುಗಳು](https://docs.microsoft.com/azure/azure-maps/tutorial-iot-hub-maps?WT.mc_id=academic-17441-jabenn).
* ನಕ್ಷೆ ರಚನೆ ಮತ್ತು ಮಾರ್ಗಸೂಚಕ ಬಿಂದುಗಳ ಕುರಿತು ನಿಮ್ಮ ಜ್ಞಾನವನ್ನು ಹೆಚ್ಚಿಸಿಕೊಳ್ಳಿ; ಇದಕ್ಕಾಗಿ [Microsoft Learn ನಲ್ಲಿರುವ Azure Maps‌ನೊಂದಿಗೆ ನಿಮ್ಮ ಮೊದಲ ಮಾರ್ಗ ಹುಡುಕುವ ಅಪ್ಲಿಕೇಶನ್ ರಚಿಸಿ ಎಂಬ ಸ್ವಯಂ-ಮಾರ್ಗದರ್ಶಿತ ಕಲಿಕಾ ಘಟಕವನ್ನು ಬಳಸಿ](https://docs.microsoft.com/learn/modules/create-your-first-app-with-azure-maps/?WT.mc_id=academic-17441-jabenn).

## ಕಾರ್ಯಯೋಜನೆ

[ನಿಮ್ಮ ಅಪ್ಲಿಕೇಶನ್ ಅನ್ನು ನಿಯೋಜಿಸಿ](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ಅಸ್ವೀಕಾರ**:
ಈ ದಸ್ತಾವೇಜು AI ಅನುವಾದ ಸೇವೆ [Co-op Translator](https://github.com/Azure/co-op-translator) ಬಳಸಿ ಅನುವಾದಿಸಲಾಗಿದೆ. ನಾವು ನಿಖರತೆಯನ್ನು ಸಾಧಿಸಲು ಪ್ರಯತ್ನಿಸುತ್ತಿದ್ದರೂ, ದಯವಿಟ್ಟು ಗಮನಿಸಿ, ಸ್ವಯಂಚಾಲಿತ ಅನುವಾದಗಳಲ್ಲಿ ದೋಷಗಳು ಅಥವಾ ಅಸಡ್ಡೆಗಳು ಇರಬಹುದು. ಮೂಲ ಭಾಷೆಯಲ್ಲಿರುವ ಮೂಲ ದಸ್ತಾವೇಜು ಪ್ರಾಮಾಣಿಕ ಮೂಲವೆಂದು ಪರಿಗಣಿಸಬೇಕು. ಪ್ರಮುಖ ಮಾಹಿತಿಗಾಗಿ, ವೃತ್ತಿಪರ ಮಾನವ ಅನುವಾದವನ್ನು ಶಿಫಾರಸು ಮಾಡಲಾಗುತ್ತದೆ. ಈ ಅನುವಾದವನ್ನು ಬಳಸುವ ಮೂಲಕ ಉಂಟಾಗುವ ಯಾವುದೇ ತಪ್ಪು ಅರ್ಥಗಳ ಅಥವಾ ತಪ್ಪು ವ್ಯಾಖ್ಯಾನಗಳ ಬಗ್ಗೆ ನಾವು ಹೊಣೆಗಾರರಲ್ಲ.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->