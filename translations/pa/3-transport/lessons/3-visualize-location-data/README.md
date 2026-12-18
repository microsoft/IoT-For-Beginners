# ਟਿਕਾਣੇ ਦੇ ਡਾਟੇ ਦੀ ਕਲਪਨਾਤਮਕ ਪੇਸ਼ਕਾਰੀ

![ਇਸ ਪਾਠ ਦਾ ਸਕੈਚਨੋਟ ਝਲਕ](../../../../../translated_images/pa/lesson-13.a259db1485021be7.webp)

> ਸਕੈਚਨੋਟ ਬਣਾਇਆ [Nitya Narasimhan](https://github.com/nitya)। ਵੱਡੇ ਰੂਪ ਵਿੱਚ ਦੇਖਣ ਲਈ ਚਿੱਤਰ 'ਤੇ ਕਲਿੱਕ ਕਰੋ।

ਇਹ ਵੀਡੀਓ IoT ਨਾਲ Azure Maps ਦੀ ਜਾਣ-ਪਛਾਣ ਕਰਵਾਉਂਦੀ ਹੈ। ਇਹ ਉਹ ਸੇਵਾ ਹੈ ਜਿਸ ਬਾਰੇ ਇਸ ਪਾਠ ਵਿੱਚ ਚਰਚਾ ਕੀਤੀ ਜਾਵੇਗੀ।

[![Azure Maps - Microsoft Azure ਦਾ ਐਂਟਰਪ੍ਰਾਈਜ਼ ਟਿਕਾਣਾ ਪਲੇਟਫਾਰਮ](https://img.youtube.com/vi/P5i2GFTtb2s/0.jpg)](https://www.youtube.com/watch?v=P5i2GFTtb2s)

> 🎥 ਵੀਡੀਓ ਦੇਖਣ ਲਈ ਉੱਪਰ ਦਿੱਤੇ ਚਿੱਤਰ 'ਤੇ ਕਲਿੱਕ ਕਰੋ

## ਪਾਠ ਤੋਂ ਪਹਿਲਾਂ ਦੀ ਕਵਿਜ਼

[ਪਾਠ ਤੋਂ ਪਹਿਲਾਂ ਦੀ ਕਵਿਜ਼](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/25)

## ਜਾਣ-ਪਛਾਣ

ਪਿਛਲੇ ਪਾਠ ਵਿੱਚ ਤੁਸੀਂ ਸਿੱਖਿਆ ਸੀ ਕਿ ਸਰਵਰਲੈੱਸ ਕੋਡ ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਆਪਣੇ ਸੈਂਸਰਾਂ ਤੋਂ GPS ਡਾਟਾ ਕਲਾਉਡ ਵਿੱਚ ਸਟੋਰੇਜ ਕੰਟੇਨਰ ਵਿੱਚ ਕਿਵੇਂ ਸੰਭਾਲਣਾ ਹੈ। ਹੁਣ ਤੁਸੀਂ ਜਾਣੋਗੇ ਕਿ Azure ਨਕਸ਼ੇ 'ਤੇ ਇਨ੍ਹਾਂ ਬਿੰਦੂਆਂ ਨੂੰ ਕਿਵੇਂ ਦਿਖਾਉਣਾ ਹੈ। ਤੁਸੀਂ ਸਿੱਖੋਗੇ ਕਿ ਵੈੱਬ ਪੰਨੇ 'ਤੇ ਨਕਸ਼ਾ ਕਿਵੇਂ ਬਣਾਉਣਾ ਹੈ, GeoJSON ਡਾਟਾ ਫਾਰਮੈਟ ਕੀ ਹੈ ਅਤੇ ਇਸਦੀ ਵਰਤੋਂ ਕਰਕੇ ਇਕੱਠੇ ਕੀਤੇ ਸਾਰੇ GPS ਬਿੰਦੂਆਂ ਨੂੰ ਆਪਣੇ ਨਕਸ਼ੇ 'ਤੇ ਕਿਵੇਂ ਦਰਸਾਉਣਾ ਹੈ।

ਇਸ ਪਾਠ ਵਿੱਚ ਅਸੀਂ ਇਹ ਵਿਸ਼ੇ ਕਵਰ ਕਰਾਂਗੇ:

* [ਡਾਟਾ ਵਿਜ਼ੁਅਲਾਈਜ਼ੇਸ਼ਨ ਕੀ ਹੈ](#what-is-data-visualization)
* [ਨਕਸ਼ਾ ਸੇਵਾਵਾਂ](#map-services)
* [Azure Maps ਸਰੋਤ ਬਣਾਉਣਾ](#create-an-azure-maps-resource)
* [ਵੈੱਬ ਪੰਨੇ 'ਤੇ ਨਕਸ਼ਾ ਦਿਖਾਉਣਾ](#show-a-map-on-a-web-page)
* [GeoJSON ਫਾਰਮੈਟ](#the-geojson-format)
* [GeoJSON ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਨਕਸ਼ੇ 'ਤੇ GPS ਡਾਟਾ ਦਰਸਾਉਣਾ](#plot-gps-data-on-a-map-using-geojson)

> 💁 ਇਸ ਪਾਠ ਵਿੱਚ ਥੋੜ੍ਹੀ ਜਿਹੀ HTML ਅਤੇ JavaScript ਸ਼ਾਮਲ ਹੋਵੇਗੀ। ਜੇ ਤੁਸੀਂ HTML ਅਤੇ JavaScript ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਵੈੱਬ ਵਿਕਾਸ ਬਾਰੇ ਹੋਰ ਸਿੱਖਣਾ ਚਾਹੁੰਦੇ ਹੋ, ਤਾਂ ਵੇਖੋ [ਸ਼ੁਰੂਆਤੀਆਂ ਲਈ ਵੈੱਬ ਵਿਕਾਸ](https://github.com/microsoft/Web-Dev-For-Beginners).

## ਡਾਟਾ ਵਿਜ਼ੁਅਲਾਈਜ਼ੇਸ਼ਨ ਕੀ ਹੈ

ਨਾਮ ਤੋਂ ਹੀ ਪਤਾ ਲੱਗਦਾ ਹੈ ਕਿ ਡਾਟਾ ਵਿਜ਼ੁਅਲਾਈਜ਼ੇਸ਼ਨ ਦਾ ਮਤਲਬ ਡਾਟੇ ਨੂੰ ਇਸ ਤਰ੍ਹਾਂ ਦਿਖਾਉਣਾ ਹੈ ਕਿ ਇਨਸਾਨਾਂ ਲਈ ਉਸਨੂੰ ਸਮਝਣਾ ਆਸਾਨ ਹੋ ਜਾਵੇ। ਆਮ ਤੌਰ 'ਤੇ ਇਸਨੂੰ ਚਾਰਟਾਂ ਅਤੇ ਗ੍ਰਾਫਾਂ ਨਾਲ ਜੋੜਿਆ ਜਾਂਦਾ ਹੈ, ਪਰ ਡਾਟੇ ਨੂੰ ਚਿੱਤਰਾਂ ਰਾਹੀਂ ਦਰਸਾਉਣ ਦਾ ਕੋਈ ਵੀ ਢੰਗ ਇਸ ਵਿੱਚ ਸ਼ਾਮਲ ਹੈ, ਜੋ ਲੋਕਾਂ ਨੂੰ ਡਾਟਾ ਬਿਹਤਰ ਸਮਝਣ ਅਤੇ ਫ਼ੈਸਲੇ ਕਰਨ ਵਿੱਚ ਮਦਦ ਕਰੇ।

ਇੱਕ ਸਧਾਰਨ ਉਦਾਹਰਨ ਲਵੋ—ਫਾਰਮ ਵਾਲੇ ਪ੍ਰੋਜੈਕਟ ਵਿੱਚ ਤੁਸੀਂ ਮਿੱਟੀ ਦੀ ਨਮੀ ਦੀਆਂ ਰੀਡਿੰਗਾਂ ਇਕੱਠੀਆਂ ਕੀਤੀਆਂ ਸਨ। 1 ਜੂਨ 2021 ਨੂੰ ਹਰ ਘੰਟੇ ਇਕੱਠੇ ਕੀਤੇ ਮਿੱਟੀ ਦੀ ਨਮੀ ਦੇ ਡਾਟੇ ਦੀ ਸਾਰਣੀ ਕੁਝ ਇਸ ਤਰ੍ਹਾਂ ਹੋ ਸਕਦੀ ਹੈ:

| ਤਾਰੀਖ             | ਰੀਡਿੰਗ |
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

ਇਨਸਾਨ ਵਜੋਂ ਇਸ ਡਾਟੇ ਨੂੰ ਸਮਝਣਾ ਔਖਾ ਹੋ ਸਕਦਾ ਹੈ। ਇਹ ਬਿਨਾਂ ਕਿਸੇ ਅਰਥ ਦੇ ਅੰਕਾਂ ਦੀ ਲੰਮੀ ਲੜੀ ਹੈ। ਇਸ ਡਾਟੇ ਨੂੰ ਵਿਜ਼ੁਅਲਾਈਜ਼ ਕਰਨ ਦਾ ਪਹਿਲਾ ਕਦਮ ਇਸਨੂੰ ਰੇਖਾ-ਚਾਰਟ 'ਤੇ ਦਰਸਾਉਣਾ ਹੋ ਸਕਦਾ ਹੈ:

![ਉੱਪਰ ਦਿੱਤੇ ਡਾਟੇ ਦਾ ਰੇਖਾ-ਚਾਰਟ](../../../../../translated_images/pa/chart-soil-moisture.fd6d9d0cdc0b5f75.webp)

ਇਸ ਨੂੰ ਹੋਰ ਬਿਹਤਰ ਬਣਾਉਣ ਲਈ 450 ਦੀ ਮਿੱਟੀ-ਨਮੀ ਰੀਡਿੰਗ 'ਤੇ ਸਵੈਚਾਲਿਤ ਸਿੰਚਾਈ ਪ੍ਰਣਾਲੀ ਕਦੋਂ ਚਾਲੂ ਹੋਈ, ਇਹ ਦਿਖਾਉਣ ਵਾਲੀ ਰੇਖਾ ਜੋੜੀ ਜਾ ਸਕਦੀ ਹੈ:

![450 'ਤੇ ਰੇਖਾ ਵਾਲਾ ਮਿੱਟੀ ਦੀ ਨਮੀ ਦਾ ਰੇਖਾ-ਚਾਰਟ](../../../../../translated_images/pa/chart-soil-moisture-relay.fbb391236d34a64d.webp)

ਇਹ ਚਾਰਟ ਬਹੁਤ ਤੇਜ਼ੀ ਨਾਲ ਸਿਰਫ਼ ਇਹ ਨਹੀਂ ਦਿਖਾਉਂਦਾ ਕਿ ਮਿੱਟੀ ਦੀ ਨਮੀ ਦਾ ਪੱਧਰ ਕੀ ਸੀ, ਸਗੋਂ ਇਹ ਵੀ ਦਿਖਾਉਂਦਾ ਹੈ ਕਿ ਸਿੰਚਾਈ ਪ੍ਰਣਾਲੀ ਕਿਹੜੇ ਬਿੰਦੂਆਂ 'ਤੇ ਚਾਲੂ ਹੋਈ।

ਚਾਰਟ ਡਾਟੇ ਨੂੰ ਵਿਜ਼ੁਅਲਾਈਜ਼ ਕਰਨ ਦਾ ਇਕੱਲਾ ਸਾਧਨ ਨਹੀਂ ਹਨ। ਮੌਸਮ ਦੀ ਨਿਗਰਾਨੀ ਕਰਨ ਵਾਲੇ IoT ਉਪਕਰਣਾਂ ਦੀਆਂ ਵੈੱਬ ਐਪਾਂ ਜਾਂ ਮੋਬਾਈਲ ਐਪਾਂ ਹੋ ਸਕਦੀਆਂ ਹਨ, ਜੋ ਮੌਸਮ ਦੀਆਂ ਸਥਿਤੀਆਂ ਨੂੰ ਚਿੰਨ੍ਹਾਂ ਨਾਲ ਦਰਸਾਉਂਦੀਆਂ ਹਨ—ਜਿਵੇਂ ਬੱਦਲਵਾਲੇ ਦਿਨਾਂ ਲਈ ਬੱਦਲ ਦਾ ਚਿੰਨ੍ਹ, ਮੀਂਹ ਵਾਲੇ ਦਿਨਾਂ ਲਈ ਮੀਂਹ ਦੇ ਬੱਦਲ ਦਾ ਚਿੰਨ੍ਹ ਆਦਿ। ਡਾਟੇ ਨੂੰ ਵਿਜ਼ੁਅਲਾਈਜ਼ ਕਰਨ ਦੇ ਅਣਗਿਣਤ ਤਰੀਕੇ ਹਨ; ਕਈ ਗੰਭੀਰ ਅਤੇ ਕੁਝ ਮਨੋਰੰਜਕ।

✅ ਸੋਚੋ ਕਿ ਤੁਸੀਂ ਡਾਟੇ ਨੂੰ ਕਿਹੜੇ-ਕਿਹੜੇ ਢੰਗਾਂ ਨਾਲ ਵਿਜ਼ੁਅਲਾਈਜ਼ ਹੁੰਦਾ ਦੇਖਿਆ ਹੈ। ਕਿਹੜੇ ਤਰੀਕੇ ਸਭ ਤੋਂ ਸਪਸ਼ਟ ਸਨ ਅਤੇ ਤੁਹਾਨੂੰ ਸਭ ਤੋਂ ਤੇਜ਼ੀ ਨਾਲ ਫ਼ੈਸਲੇ ਕਰਨ ਵਿੱਚ ਮਦਦਗਾਰ ਰਹੇ?

ਸਭ ਤੋਂ ਵਧੀਆ ਵਿਜ਼ੁਅਲਾਈਜ਼ੇਸ਼ਨ ਇਨਸਾਨਾਂ ਨੂੰ ਤੇਜ਼ੀ ਨਾਲ ਫ਼ੈਸਲੇ ਕਰਨ ਦੇ ਯੋਗ ਬਣਾਉਂਦੀਆਂ ਹਨ। ਉਦਾਹਰਨ ਲਈ, ਉਦਯੋਗਿਕ ਮਸ਼ੀਨਰੀ ਦੀਆਂ ਹਰ ਕਿਸਮ ਦੀਆਂ ਰੀਡਿੰਗਾਂ ਦਿਖਾਉਣ ਵਾਲੇ ਗੇਜਾਂ ਦੀ ਲੰਮੀ ਕਤਾਰ ਨੂੰ ਸਮਝਣਾ ਔਖਾ ਹੈ, ਪਰ ਕੁਝ ਗ਼ਲਤ ਹੋਣ 'ਤੇ ਝਪਕਦੀ ਲਾਲ ਬੱਤੀ ਇਨਸਾਨ ਨੂੰ ਫ਼ੈਸਲਾ ਕਰਨ ਵਿੱਚ ਮਦਦ ਕਰਦੀ ਹੈ। ਕਈ ਵਾਰ ਸਭ ਤੋਂ ਵਧੀਆ ਵਿਜ਼ੁਅਲਾਈਜ਼ੇਸ਼ਨ ਝਪਕਦੀ ਬੱਤੀ ਹੁੰਦੀ ਹੈ!

GPS ਡਾਟੇ ਨਾਲ ਕੰਮ ਕਰਦੇ ਸਮੇਂ, ਇਸਨੂੰ ਨਕਸ਼ੇ 'ਤੇ ਦਰਸਾਉਣਾ ਸਭ ਤੋਂ ਸਪਸ਼ਟ ਵਿਜ਼ੁਅਲਾਈਜ਼ੇਸ਼ਨ ਹੋ ਸਕਦੀ ਹੈ। ਉਦਾਹਰਨ ਲਈ, ਡਿਲੀਵਰੀ ਟਰੱਕਾਂ ਦਾ ਨਕਸ਼ਾ ਪ੍ਰੋਸੈਸਿੰਗ ਪਲਾਂਟ ਦੇ ਕਰਮਚਾਰੀਆਂ ਨੂੰ ਇਹ ਜਾਣਨ ਵਿੱਚ ਮਦਦ ਕਰ ਸਕਦਾ ਹੈ ਕਿ ਟਰੱਕ ਕਦੋਂ ਪਹੁੰਚਣਗੇ। ਜੇ ਇਸ ਨਕਸ਼ੇ 'ਤੇ ਟਰੱਕਾਂ ਦੀ ਮੌਜੂਦਾ ਥਾਂ 'ਤੇ ਸਿਰਫ਼ ਉਨ੍ਹਾਂ ਦੀਆਂ ਤਸਵੀਰਾਂ ਹੀ ਨਹੀਂ, ਸਗੋਂ ਟਰੱਕਾਂ ਵਿੱਚ ਕੀ ਹੈ ਇਸਦਾ ਅੰਦਾਜ਼ਾ ਵੀ ਹੋਵੇ, ਤਾਂ ਪਲਾਂਟ ਦੇ ਕਰਮਚਾਰੀ ਉਸ ਮੁਤਾਬਕ ਯੋਜਨਾ ਬਣਾ ਸਕਦੇ ਹਨ—ਜੇ ਉਹ ਨੇੜੇ ਕੋਈ ਰੈਫ੍ਰਿਜਰੇਟਡ ਟਰੱਕ ਦੇਖਣ, ਤਾਂ ਉਨ੍ਹਾਂ ਨੂੰ ਪਤਾ ਲੱਗੇਗਾ ਕਿ ਫਰਿੱਜ ਵਿੱਚ ਥਾਂ ਤਿਆਰ ਕਰਨੀ ਹੈ।

## ਨਕਸ਼ਾ ਸੇਵਾਵਾਂ

ਨਕਸ਼ਿਆਂ ਨਾਲ ਕੰਮ ਕਰਨਾ ਇੱਕ ਦਿਲਚਸਪ ਅਭਿਆਸ ਹੈ, ਅਤੇ ਚੁਣਨ ਲਈ ਕਈ ਵਿਕਲਪ ਹਨ, ਜਿਵੇਂ Bing Maps, Leaflet, Open Street Maps ਅਤੇ Google Maps। ਇਸ ਪਾਠ ਵਿੱਚ ਤੁਸੀਂ ਜਾਣੋਗੇ [Azure Maps](https://azure.microsoft.com/services/azure-maps/?WT.mc_id=academic-17441-jabenn) ਅਤੇ ਇਹ ਤੁਹਾਡੇ GPS ਡਾਟੇ ਨੂੰ ਕਿਵੇਂ ਦਿਖਾ ਸਕਦੇ ਹਨ।

![Azure Maps ਦਾ ਲੋਗੋ](../../../../../translated_images/pa/azure-maps-logo.35d01dcfbd81fe61.webp)

Azure Maps "ਭੂ-ਸਥਾਨਕ ਸੇਵਾਵਾਂ ਅਤੇ SDKs ਦਾ ਸੰਗ੍ਰਹਿ ਹੈ, ਜੋ ਵੈੱਬ ਅਤੇ ਮੋਬਾਈਲ ਐਪਲੀਕੇਸ਼ਨਾਂ ਨੂੰ ਭੂਗੋਲਿਕ ਸੰਦਰਭ ਦੇਣ ਲਈ ਨਵੇਂ ਨਕਸ਼ਾ ਡਾਟੇ ਦੀ ਵਰਤੋਂ ਕਰਦਾ ਹੈ।" ਡਿਵੈਲਪਰਾਂ ਨੂੰ ਸੁੰਦਰ, ਇੰਟਰਐਕਟਿਵ ਨਕਸ਼ੇ ਬਣਾਉਣ ਲਈ ਟੂਲ ਦਿੱਤੇ ਜਾਂਦੇ ਹਨ, ਜੋ ਸਿਫ਼ਾਰਸ਼ ਕੀਤੇ ਆਵਾਜਾਈ ਮਾਰਗ ਦੇਣ, ਟ੍ਰੈਫ਼ਿਕ ਘਟਨਾਵਾਂ ਬਾਰੇ ਜਾਣਕਾਰੀ ਦੇਣ, ਇਮਾਰਤਾਂ ਦੇ ਅੰਦਰ ਦਿਸ਼ਾ-ਨਿਰਦੇਸ਼ ਦੇਣ, ਖੋਜ ਦੀ ਸਹੂਲਤ ਦੇਣ, ਉਚਾਈ ਦੀ ਜਾਣਕਾਰੀ ਅਤੇ ਮੌਸਮ ਸੇਵਾਵਾਂ ਦੇਣ ਵਰਗੇ ਕੰਮ ਕਰ ਸਕਦੇ ਹਨ।

✅ ਕੁਝ [ਨਕਸ਼ਾ ਕੋਡ ਦੇ ਨਮੂਨਿਆਂ](https://docs.microsoft.com/samples/browse?WT.mc_id=academic-17441-jabenn&products=azure-maps)

ਨਕਸ਼ਿਆਂ ਨੂੰ ਖਾਲੀ ਕੈਨਵਸ, ਟਾਈਲਾਂ, ਸੈਟੇਲਾਈਟ ਚਿੱਤਰਾਂ, ਸੜਕਾਂ ਉੱਪਰ ਦਰਸਾਏ ਸੈਟੇਲਾਈਟ ਚਿੱਤਰਾਂ, ਵੱਖ-ਵੱਖ ਕਿਸਮਾਂ ਦੇ ਗ੍ਰੇਸਕੇਲ ਨਕਸ਼ਿਆਂ, ਉਚਾਈ ਦਿਖਾਉਣ ਲਈ ਛਾਂ ਵਾਲੇ ਨਕਸ਼ਿਆਂ, ਰਾਤ ਦੇ ਦ੍ਰਿਸ਼ ਵਾਲੇ ਨਕਸ਼ਿਆਂ ਅਤੇ ਉੱਚ-ਕਾਂਟ੍ਰਾਸਟ ਨਕਸ਼ੇ ਵਜੋਂ ਦਿਖਾਇਆ ਜਾ ਸਕਦਾ ਹੈ। ਤੁਸੀਂ ਆਪਣੇ ਨਕਸ਼ਿਆਂ ਨੂੰ [Azure Event Grid](https://azure.microsoft.com/services/event-grid/?WT.mc_id=academic-17441-jabenn)ਨਾਲ ਜੋੜ ਕੇ ਉਨ੍ਹਾਂ 'ਤੇ ਰੀਅਲ-ਟਾਈਮ ਅੱਪਡੇਟ ਪ੍ਰਾਪਤ ਕਰ ਸਕਦੇ ਹੋ। ਵੱਖ-ਵੱਖ ਕੰਟਰੋਲ ਚਾਲੂ ਕਰਕੇ ਤੁਸੀਂ ਆਪਣੇ ਨਕਸ਼ਿਆਂ ਦੇ ਵਿਹਾਰ ਅਤੇ ਦਿੱਖ ਨੂੰ ਨਿਯੰਤਰਿਤ ਕਰ ਸਕਦੇ ਹੋ, ਤਾਂ ਜੋ ਨਕਸ਼ਾ ਪਿੰਚ, ਖਿੱਚਣ ਅਤੇ ਕਲਿੱਕ ਵਰਗੀਆਂ ਕਿਰਿਆਵਾਂ 'ਤੇ ਪ੍ਰਤੀਕਿਰਿਆ ਕਰੇ। ਨਕਸ਼ੇ ਦੀ ਦਿੱਖ ਨਿਯੰਤਰਿਤ ਕਰਨ ਲਈ ਤੁਸੀਂ ਬੁਲਬੁਲੇ, ਰੇਖਾਵਾਂ, ਬਹੁਭੁਜਾਂ, ਹੀਟ ਮੈਪਾਂ ਅਤੇ ਹੋਰ ਚੀਜ਼ਾਂ ਵਾਲੀਆਂ ਪਰਤਾਂ ਜੋੜ ਸਕਦੇ ਹੋ। ਤੁਸੀਂ ਕਿਹੜੀ ਕਿਸਮ ਦਾ ਨਕਸ਼ਾ ਲਾਗੂ ਕਰਦੇ ਹੋ, ਇਹ ਤੁਹਾਡੇ SDK ਦੀ ਚੋਣ 'ਤੇ ਨਿਰਭਰ ਕਰਦਾ ਹੈ।

ਤੁਸੀਂ ਇਸ ਦੀ [REST API](https://docs.microsoft.com/javascript/api/azure-maps-rest/?WT.mc_id=academic-17441-jabenn&view=azure-maps-typescript-latest)ਜਾਂ [Web SDK](https://docs.microsoft.com/azure/azure-maps/how-to-use-map-control?WT.mc_id=academic-17441-jabenn)ਜਾਂ, ਜੇ ਤੁਸੀਂ ਮੋਬਾਈਲ ਐਪ ਬਣਾ ਰਹੇ ਹੋ, ਤਾਂ ਇਸ ਦੇ [Android SDK](https://docs.microsoft.com/azure/azure-maps/how-to-use-android-map-control-library?WT.mc_id=academic-17441-jabenn&pivots=programming-language-java-android).

ਦੀ ਵਰਤੋਂ ਕਰਕੇ Azure Maps APIs ਤੱਕ ਪਹੁੰਚ ਕਰ ਸਕਦੇ ਹੋ।

## Azure Maps ਸਰੋਤ ਬਣਾਓ

ਤੁਹਾਡਾ ਪਹਿਲਾ ਕਦਮ Azure Maps ਖਾਤਾ ਬਣਾਉਣਾ ਹੈ।

### ਕੰਮ - Azure Maps ਸਰੋਤ ਬਣਾਓ

1. ਆਪਣੇ Terminal ਜਾਂ Command Prompt ਤੋਂ ਹੇਠਾਂ ਦਿੱਤੀ ਕਮਾਂਡ ਚਲਾ ਕੇ ਆਪਣੇ `gps-sensor` ਸਰੋਤ ਸਮੂਹ ਵਿੱਚ Azure Maps ਸਰੋਤ ਬਣਾਓ:

    ```sh
    az maps account create --name gps-sensor \
                           --resource-group gps-sensor \
                           --accept-tos \
                           --sku S1
    ```

    ਇਸ ਨਾਲ Azure Maps ਸਰੋਤ ਬਣੇਗਾ, ਜਿਸਦਾ ਨਾਮ ਹੋਵੇਗਾ `gps-sensor`। ਵਰਤਿਆ ਜਾ ਰਿਹਾ ਟੀਅਰ ਹੈ `S1`, ਜੋ ਇੱਕ ਭੁਗਤਾਨਯੋਗ ਟੀਅਰ ਹੈ ਅਤੇ ਕਈ ਵਿਸ਼ੇਸ਼ਤਾਵਾਂ ਦਿੰਦਾ ਹੈ, ਪਰ ਇਸ ਵਿੱਚ ਕਾਫ਼ੀ ਮਾਤਰਾ ਵਿੱਚ ਕਾਲਾਂ ਮੁਫ਼ਤ ਹਨ।

    > 💁 To see the cost of using Azure Maps, check out the [Azure Maps pricing page](https://azure.microsoft.com/pricing/details/azure-maps/?WT.mc_id=academic-17441-jabenn).

1. ਨਕਸ਼ਾ ਸਰੋਤ ਲਈ ਤੁਹਾਨੂੰ API ਕੁੰਜੀ ਦੀ ਲੋੜ ਹੋਵੇਗੀ। ਇਹ ਕੁੰਜੀ ਲੈਣ ਲਈ ਹੇਠਾਂ ਦਿੱਤੀ ਕਮਾਂਡ ਵਰਤੋ:

    ```sh
    az maps account keys list --name gps-sensor \
                              --resource-group gps-sensor \
                              --output table
    ```

    ਦੀ ਇੱਕ ਕਾਪੀ ਲਵੋ `PrimaryKey` ਮੁੱਲ।

## ਵੈੱਬ ਪੰਨੇ 'ਤੇ ਨਕਸ਼ਾ ਦਿਖਾਓ

ਹੁਣ ਤੁਸੀਂ ਅਗਲਾ ਕਦਮ ਚੁੱਕ ਸਕਦੇ ਹੋ, ਜੋ ਵੈੱਬ ਪੰਨੇ 'ਤੇ ਆਪਣਾ ਨਕਸ਼ਾ ਦਿਖਾਉਣਾ ਹੈ। ਅਸੀਂ ਸਿਰਫ਼ ਇੱਕ `html` ਫ਼ਾਈਲ ਤੁਹਾਡੀ ਛੋਟੀ ਵੈੱਬ ਐਪ ਲਈ ਵਰਤਾਂਗੇ; ਧਿਆਨ ਵਿੱਚ ਰੱਖੋ ਕਿ ਪ੍ਰੋਡਕਸ਼ਨ ਜਾਂ ਟੀਮ ਦੇ ਮਾਹੌਲ ਵਿੱਚ, ਤੁਹਾਡੀ ਵੈੱਬ ਐਪ ਵਿੱਚ ਸੰਭਵ ਹੈ ਕਿ ਹੋਰ ਵੀ ਕਈ ਹਿੱਸੇ ਹੋਣ!

### ਕੰਮ - ਵੈੱਬ ਪੰਨੇ 'ਤੇ ਨਕਸ਼ਾ ਦਿਖਾਓ

1. ਆਪਣੇ ਸਥਾਨਕ ਕੰਪਿਊਟਰ 'ਤੇ ਕਿਸੇ ਫੋਲਡਰ ਵਿੱਚ index.html ਨਾਮ ਦੀ ਫ਼ਾਈਲ ਬਣਾਓ। ਨਕਸ਼ਾ ਰੱਖਣ ਲਈ HTML ਮਾਰਕਅੱਪ ਸ਼ਾਮਲ ਕਰੋ:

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

    ਨਕਸ਼ਾ ਇਸ ਵਿੱਚ ਲੋਡ ਹੋਵੇਗਾ `myMap` `div`। ਕੁਝ ਸਟਾਈਲ ਇਸਨੂੰ ਪੰਨੇ ਦੀ ਪੂਰੀ ਚੌੜਾਈ ਅਤੇ ਉਚਾਈ ਵਿੱਚ ਫੈਲਾਉਣ ਦਿੰਦੀਆਂ ਹਨ।

    > 🎓 a `div` is a section of a web page that can be named and styled.

1. ਸ਼ੁਰੂਆਤੀ `<head>` ਟੈਗ ਦੇ ਹੇਠਾਂ, ਨਕਸ਼ੇ ਦੀ ਦਿੱਖ ਨਿਯੰਤਰਿਤ ਕਰਨ ਲਈ ਇੱਕ ਬਾਹਰੀ ਸਟਾਈਲ ਸ਼ੀਟ ਅਤੇ ਇਸਦਾ ਵਿਹਾਰ ਸੰਭਾਲਣ ਲਈ Web SDK ਤੋਂ ਇੱਕ ਬਾਹਰੀ ਸਕ੍ਰਿਪਟ ਸ਼ਾਮਲ ਕਰੋ:

    ```html
    <link rel="stylesheet" href="https://atlas.microsoft.com/sdk/javascript/mapcontrol/2/atlas.min.css" type="text/css" />
    <script src="https://atlas.microsoft.com/sdk/javascript/mapcontrol/2/atlas.min.js"></script>
    ```

    ਇਸ ਸਟਾਈਲ ਸ਼ੀਟ ਵਿੱਚ ਨਕਸ਼ੇ ਦੀ ਦਿੱਖ ਲਈ ਸੈਟਿੰਗਾਂ ਹਨ ਅਤੇ ਸਕ੍ਰਿਪਟ ਫ਼ਾਈਲ ਵਿੱਚ ਨਕਸ਼ਾ ਲੋਡ ਕਰਨ ਵਾਲਾ ਕੋਡ ਹੈ। ਇਹ ਕੋਡ ਸ਼ਾਮਲ ਕਰਨਾ C++ ਹੈਡਰ ਫ਼ਾਈਲਾਂ ਸ਼ਾਮਲ ਕਰਨ ਜਾਂ Python ਮੋਡੀਊਲ ਇੰਪੋਰਟ ਕਰਨ ਵਰਗਾ ਹੈ।

1. ਉਸ ਸਕ੍ਰਿਪਟ ਦੇ ਹੇਠਾਂ, ਨਕਸ਼ਾ ਸ਼ੁਰੂ ਕਰਨ ਲਈ ਇੱਕ ਸਕ੍ਰਿਪਟ ਬਲਾਕ ਸ਼ਾਮਲ ਕਰੋ।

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

    ਬਦਲੋ `<subscription_key>` ਨੂੰ ਆਪਣੇ Azure Maps ਖਾਤੇ ਦੀ API ਕੁੰਜੀ ਨਾਲ।

    If you open your `index.html` page in a web browser, you should see a map loaded, and focused on the Seattle area.

    ![A map showing Seattle, a city in Washington State, USA](../../../../../translated_images/pa/map-image.8fb2c53eb23ef39c.webp)

    ✅ Experiment with the zoom and center parameters to change your map display. You can add different coordinates corresponding to your data's latitude and longitude to re-center the map.

> 💁 ਵੈੱਬ ਐਪਾਂ ਨਾਲ ਸਥਾਨਕ ਤੌਰ 'ਤੇ ਕੰਮ ਕਰਨ ਦਾ ਇੱਕ ਬਿਹਤਰ ਤਰੀਕਾ [http-server](https://www.npmjs.com/package/http-server)ਇੰਸਟਾਲ ਕਰਨਾ ਹੈ। ਇਸ ਟੂਲ ਦੀ ਵਰਤੋਂ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ ਤੁਹਾਡੇ ਕੋਲ [node.js](https://nodejs.org/) ਅਤੇ [npm](https://www.npmjs.com/) ਇੰਸਟਾਲ ਹੋਣੇ ਚਾਹੀਦੇ ਹਨ। ਇਹ ਟੂਲ ਇੰਸਟਾਲ ਕਰਨ ਤੋਂ ਬਾਅਦ, ਤੁਸੀਂ ਆਪਣੇ `index.html` ਵਾਲੇ ਟਿਕਾਣੇ 'ਤੇ ਜਾ ਸਕਦੇ ਹੋ ਅਤੇ `http-server`ਟਾਈਪ ਕਰ ਸਕਦੇ ਹੋ। ਵੈੱਬ ਐਪ ਇੱਕ ਸਥਾਨਕ ਵੈੱਬ ਸਰਵਰ 'ਤੇ ਖੁੱਲ੍ਹੇਗੀ [http://127.0.0.1:8080/](http://127.0.0.1:8080/).

## GeoJSON ਫਾਰਮੈਟ

ਹੁਣ ਜਦੋਂ ਤੁਹਾਡੀ ਵੈੱਬ ਐਪ ਤਿਆਰ ਹੈ ਅਤੇ ਨਕਸ਼ਾ ਦਿਖਾ ਰਹੀ ਹੈ, ਤਾਂ ਤੁਹਾਨੂੰ ਆਪਣੇ ਸਟੋਰੇਜ ਖਾਤੇ ਤੋਂ GPS ਡਾਟਾ ਕੱਢ ਕੇ ਨਕਸ਼ੇ ਉੱਤੇ ਮਾਰਕਰਾਂ ਦੀ ਇੱਕ ਪਰਤ ਵਿੱਚ ਦਿਖਾਉਣਾ ਹੋਵੇਗਾ। ਇਸ ਤੋਂ ਪਹਿਲਾਂ, ਆਓ ਵੇਖੀਏ [GeoJSON](https://wikipedia.org/wiki/GeoJSON) ਫਾਰਮੈਟ, ਜਿਸਦੀ Azure Maps ਨੂੰ ਲੋੜ ਹੁੰਦੀ ਹੈ।

[GeoJSON](https://geojson.org/) ਇੱਕ ਖੁੱਲ੍ਹਾ ਮਿਆਰੀ JSON ਨਿਰਧਾਰਨ ਹੈ, ਜਿਸਦੀ ਵਿਸ਼ੇਸ਼ ਫਾਰਮੈਟਿੰਗ ਭੂਗੋਲਿਕ ਡਾਟੇ ਨੂੰ ਸੰਭਾਲਣ ਲਈ ਬਣਾਈ ਗਈ ਹੈ। ਤੁਸੀਂ ਨਮੂਨਾ ਡਾਟੇ ਦੀ ਜਾਂਚ ਕਰਕੇ ਇਸ ਬਾਰੇ ਸਿੱਖ ਸਕਦੇ ਹੋ [geojson.io](https://geojson.io), ਜੋ GeoJSON ਫ਼ਾਈਲਾਂ ਦੀ ਡੀਬੱਗਿੰਗ ਲਈ ਵੀ ਇੱਕ ਲਾਭਦਾਇਕ ਟੂਲ ਹੈ।

ਨਮੂਨਾ GeoJSON ਡਾਟਾ ਕੁਝ ਇਸ ਤਰ੍ਹਾਂ ਦਿਖਦਾ ਹੈ:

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

ਖ਼ਾਸ ਧਿਆਨ ਦੇਣ ਵਾਲੀ ਗੱਲ ਇਹ ਹੈ ਕਿ ਡਾਟਾ ਕਿਸ ਤਰ੍ਹਾਂ ਇੱਕ `Feature` ਦੇ ਅੰਦਰ ਇੱਕ `FeatureCollection`ਵਜੋਂ ਪਰਤਾਂ ਵਿੱਚ ਰੱਖਿਆ ਗਿਆ ਹੈ। ਉਸ ਆਬਜੈਕਟ ਵਿੱਚ `geometry` ਮਿਲਦੇ ਹਨ, ਜਿਨ੍ਹਾਂ ਵਿੱਚ `coordinates` ਅਕਸ਼ਾਂਸ਼ ਅਤੇ ਦੇਸ਼ਾਂਤਰ ਦਰਸਾਉਂਦੇ ਹਨ।

✅ ਆਪਣਾ geoJSON ਬਣਾਉਂਦੇ ਸਮੇਂ, `latitude` ਅਤੇ `longitude` ਦੇ ਕ੍ਰਮ ਵੱਲ ਧਿਆਨ ਦਿਓ, ਨਹੀਂ ਤਾਂ ਤੁਹਾਡੇ ਬਿੰਦੂ ਸਹੀ ਥਾਂ 'ਤੇ ਨਹੀਂ ਦਿਖਣਗੇ! GeoJSON ਬਿੰਦੂਆਂ ਲਈ ਡਾਟਾ ਇਸ ਕ੍ਰਮ ਵਿੱਚ ਹੋਣ ਦੀ ਉਮੀਦ ਕਰਦਾ ਹੈ `lon,lat` ਨਾ ਕਿ `lat,lon`.

`Geometry` ਵੱਖ-ਵੱਖ ਕਿਸਮਾਂ ਦੇ ਹੋ ਸਕਦੇ ਹਨ, ਜਿਵੇਂ ਇਕੱਲਾ ਬਿੰਦੂ ਜਾਂ ਬਹੁਭੁਜ। ਇਸ ਉਦਾਹਰਨ ਵਿੱਚ ਇਹ ਦੋ ਨਿਰਦੇਸ਼ਾਂਕਾਂ ਵਾਲਾ ਇੱਕ ਬਿੰਦੂ ਹੈ—ਦੇਸ਼ਾਂਤਰ ਅਤੇ ਅਕਸ਼ਾਂਸ਼।

✅ Azure Maps ਮਿਆਰੀ GeoJSON ਦੇ ਨਾਲ ਕੁਝ [ਵਾਧੂ ਵਿਸ਼ੇਸ਼ਤਾਵਾਂ](https://docs.microsoft.com/azure/azure-maps/extend-geojson?WT.mc_id=academic-17441-jabenn) ਦਾ ਵੀ ਸਮਰਥਨ ਕਰਦਾ ਹੈ, ਜਿਨ੍ਹਾਂ ਵਿੱਚ ਚੱਕਰ ਅਤੇ ਹੋਰ ਜਿਆਮਿਤੀ ਆਕਾਰ ਬਣਾਉਣ ਦੀ ਸਮਰੱਥਾ ਸ਼ਾਮਲ ਹੈ।

## GeoJSON ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਨਕਸ਼ੇ 'ਤੇ GPS ਡਾਟਾ ਦਰਸਾਓ

ਹੁਣ ਤੁਸੀਂ ਪਿਛਲੇ ਪਾਠ ਵਿੱਚ ਬਣਾਈ ਸਟੋਰੇਜ ਤੋਂ ਡਾਟਾ ਵਰਤਣ ਲਈ ਤਿਆਰ ਹੋ। ਯਾਦ ਦਿਵਾਉਣ ਲਈ, ਇਹ ਬਲੌਬ ਸਟੋਰੇਜ ਵਿੱਚ ਕਈ ਫ਼ਾਈਲਾਂ ਵਜੋਂ ਸੰਭਾਲਿਆ ਹੋਇਆ ਹੈ, ਇਸ ਲਈ ਤੁਹਾਨੂੰ ਫ਼ਾਈਲਾਂ ਪ੍ਰਾਪਤ ਕਰਕੇ ਉਨ੍ਹਾਂ ਨੂੰ ਪਾਰਸ ਕਰਨਾ ਹੋਵੇਗਾ ਤਾਂ ਜੋ Azure Maps ਡਾਟੇ ਦੀ ਵਰਤੋਂ ਕਰ ਸਕੇ।

### ਕੰਮ - ਵੈੱਬ ਪੰਨੇ ਤੋਂ ਪਹੁੰਚ ਲਈ ਸਟੋਰੇਜ ਕੌਂਫਿਗਰ ਕਰੋ

ਇਹ ਇਸ ਕਰਕੇ ਹੈ ਕਿ ਤੁਹਾਨੂੰ ਇਜਾਜ਼ਤਾਂ ਸੈੱਟ ਕਰਨ ਦੀ ਲੋੜ ਹੈ [CORS](https://developer.mozilla.org/docs/Web/HTTP/CORS) ਇਸ ਸਟੋਰੇਜ ਉੱਤੇ, ਤਾਂ ਜੋ ਬਾਹਰੀ ਵੈੱਬ ਐਪਾਂ ਇਸਦਾ ਡਾਟਾ ਪੜ੍ਹ ਸਕਣ।

> 🎓 CORS ਦਾ ਅਰਥ “Cross-Origin Resource Sharing” ਹੈ ਅਤੇ ਸੁਰੱਖਿਆ ਕਾਰਨਾਂ ਕਰਕੇ ਇਸਨੂੰ ਆਮ ਤੌਰ 'ਤੇ Azure ਵਿੱਚ ਸਪਸ਼ਟ ਤੌਰ 'ਤੇ ਸੈੱਟ ਕਰਨ ਦੀ ਲੋੜ ਹੁੰਦੀ ਹੈ। ਇਹ ਉਹਨਾਂ ਸਾਈਟਾਂ ਨੂੰ ਤੁਹਾਡੇ ਡਾਟੇ ਤੱਕ ਪਹੁੰਚਣ ਤੋਂ ਰੋਕਦਾ ਹੈ ਜਿਨ੍ਹਾਂ ਦੀ ਤੁਸੀਂ ਉਮੀਦ ਨਹੀਂ ਕਰਦੇ।

1. CORS ਨੂੰ ਚਾਲੂ ਕਰਨ ਲਈ ਹੇਠਾਂ ਦਿੱਤੀ ਕਮਾਂਡ ਚਲਾਓ:

    ```sh
    az storage cors add --methods GET \
                        --origins "*" \
                        --services b \
                        --account-name <storage_name> \
                        --account-key <key1>
    ```

    ਨੂੰ ਬਦਲੋ `<storage_name>` ਨਾਲ, ਜੋ ਤੁਹਾਡੇ ਸਟੋਰੇਜ ਖਾਤੇ ਦਾ ਨਾਮ ਹੈ। `<key1>` ਨੂੰ ਆਪਣੇ ਸਟੋਰੇਜ ਖਾਤੇ ਦੀ ਕੁੰਜੀ ਨਾਲ ਬਦਲੋ।

    This command allows any website (the wildcard `*` means any) to make a *GET* request, that is get data, from your storage account. The `--services b` means only apply this setting for blobs.

### ਕੰਮ - ਸਟੋਰੇਜ ਤੋਂ GPS ਡਾਟਾ ਲੋਡ ਕਰੋ

1. ਦੇ ਪੂਰੇ ਮੌਜੂਦਾ ਸਮੱਗਰੀ ਨੂੰ ਬਦਲੋ `init` ਫੰਕਸ਼ਨ ਨੂੰ ਹੇਠਾਂ ਦਿੱਤੇ ਕੋਡ ਨਾਲ ਬਦਲੋ:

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

    ਨੂੰ ਬਦਲੋ `<storage_name>` ਨਾਲ, ਜੋ ਤੁਹਾਡੇ ਸਟੋਰੇਜ ਖਾਤੇ ਦਾ ਨਾਮ ਹੈ। `<subscription_key>` ਨੂੰ ਆਪਣੇ Azure Maps ਖਾਤੇ ਦੀ API ਕੁੰਜੀ ਨਾਲ ਬਦਲੋ।

    There are several things happening here. First, the code fetches your GPS data from your blob container using a URL endpoint built using your storage account name. This URL retrieves from `gps-data`, indicating the resource type is a container (`restype=container`), and lists information about all the blobs. This list won't return the blobs themselves, but will return a URL for each blob that can be used to load the blob data.

    > 💁 You can put this URL into your browser to see details of all the blobs in your container. Each item will have a `Url` property that you can also load in your browser to see the contents of the blob.

    This code then loads each blob, calling a `loadJSON` function, which will be created next. It then creates the map control, and adds code to the `ready` event. This event is called when the map is displayed on the web page.

    The ready event creates an Azure Maps data source - a container that contains GeoJSON data that will be populated later. This data source is then used to create a bubble layer - that is a set of circles on the map centered over each point in the GeoJSON.

1. ਫੰਕਸ਼ਨ ਨੂੰ ਆਪਣੇ ਸਕ੍ਰਿਪਟ ਬਲਾਕ ਵਿੱਚ ਜੋੜੋ, `loadJSON` ਫੰਕਸ਼ਨ ਦੇ ਹੇਠਾਂ: `init` ਫੰਕਸ਼ਨ:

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

    ਇਹ ਫੰਕਸ਼ਨ JSON ਡਾਟੇ ਨੂੰ ਪਾਰਸ ਕਰਨ ਅਤੇ ਇਸਨੂੰ geoJSON ਵਜੋਂ ਪੜ੍ਹੇ ਜਾ ਸਕਣ ਵਾਲੇ ਲੰਬਕਾਰ ਅਤੇ ਵਿਥਕਾਰ ਕੋਆਰਡੀਨੇਟਾਂ ਵਿੱਚ ਬਦਲਣ ਲਈ fetch ਰੂਟੀਨ ਵੱਲੋਂ ਕਾਲ ਕੀਤਾ ਜਾਂਦਾ ਹੈ।
    ਪਾਰਸ ਕਰਨ ਤੋਂ ਬਾਅਦ, ਡਾਟਾ geoJSON `Feature`ਦੇ ਹਿੱਸੇ ਵਜੋਂ ਸੈੱਟ ਕੀਤਾ ਜਾਂਦਾ ਹੈ। ਨਕਸ਼ਾ ਸ਼ੁਰੂ ਹੋਵੇਗਾ ਅਤੇ ਉਸ ਰਾਹ ਦੇ ਆਲੇ-ਦੁਆਲੇ ਛੋਟੇ ਬੁਲਬੁਲੇ ਦਿਖਾਈ ਦੇਣਗੇ ਜਿਸਨੂੰ ਤੁਹਾਡਾ ਡਾਟਾ ਦਰਸਾ ਰਿਹਾ ਹੈ:

1. HTML ਪੰਨੇ ਨੂੰ ਆਪਣੇ ਬ੍ਰਾਊਜ਼ਰ ਵਿੱਚ ਖੋਲ੍ਹੋ। ਇਹ ਨਕਸ਼ਾ ਲੋਡ ਕਰੇਗਾ, ਫਿਰ ਸਟੋਰੇਜ ਤੋਂ ਸਾਰਾ GPS ਡਾਟਾ ਲੋਡ ਕਰਕੇ ਨਕਸ਼ੇ ਉੱਤੇ ਦਰਸਾਏਗਾ।

    ![ਸੀਐਟਲ ਨੇੜੇ ਸੇਂਟ ਐਡਵਰਡ ਸਟੇਟ ਪਾਰਕ ਦਾ ਨਕਸ਼ਾ, ਜਿਸ ਵਿੱਚ ਪਾਰਕ ਦੇ ਕਿਨਾਰੇ ਦੁਆਲੇ ਰਸਤਾ ਦਿਖਾਉਂਦੇ ਚੱਕਰ ਹਨ](../../../../../translated_images/pa/map-path.896832e72dc696ff.webp)

> 💁 ਤੁਸੀਂ ਇਹ ਕੋਡ [ਕੋਡ](../../../../../3-transport/lessons/3-visualize-location-data/code) ਫੋਲਡਰ ਵਿੱਚ ਲੱਭ ਸਕਦੇ ਹੋ।

---

## 🚀 ਚੁਣੌਤੀ

ਨਕਸ਼ੇ ਉੱਤੇ ਸਥਿਰ ਡਾਟੇ ਨੂੰ ਨਿਸ਼ਾਨਾਂ ਵਜੋਂ ਦਿਖਾਉਣਾ ਵਧੀਆ ਹੈ। ਕੀ ਤੁਸੀਂ timestamp ਵਾਲੀਆਂ json ਫਾਈਲਾਂ ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਇਸ ਵੈੱਬ ਐਪ ਨੂੰ ਬਿਹਤਰ ਬਣਾ ਸਕਦੇ ਹੋ, ਤਾਂ ਜੋ ਐਨੀਮੇਸ਼ਨ ਜੋੜੀ ਜਾ ਸਕੇ ਅਤੇ ਸਮੇਂ ਦੇ ਨਾਲ ਨਿਸ਼ਾਨਾਂ ਦਾ ਰਸਤਾ ਦਿਖਾਇਆ ਜਾ ਸਕੇ? ਇੱਥੇ [ਕੁਝ ਉਦਾਹਰਨਾਂ](https://azuremapscodesamples.azurewebsites.net/) ਨਕਸ਼ਿਆਂ ਵਿੱਚ ਐਨੀਮੇਸ਼ਨ ਦੀ ਵਰਤੋਂ ਕਰਨ ਦੀਆਂ ਦਿੱਤੀਆਂ ਗਈਆਂ ਹਨ।

## ਲੈਕਚਰ ਤੋਂ ਬਾਅਦ ਦੀ ਕਵਿਜ਼

[ਲੈਕਚਰ ਤੋਂ ਬਾਅਦ ਦੀ ਕਵਿਜ਼](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/26)

## ਸਮੀਖਿਆ ਅਤੇ ਸਵੈ-ਅਧਿਐਨ

Azure Maps ਖ਼ਾਸ ਤੌਰ 'ਤੇ IoT ਡਿਵਾਈਸਾਂ ਨਾਲ ਕੰਮ ਕਰਨ ਲਈ ਲਾਭਦਾਇਕ ਹੈ।

* ਵਰਤੋਂ ਦੇ ਕੁਝ ਤਰੀਕਿਆਂ ਬਾਰੇ [Microsoft docs ਉੱਤੇ Azure Maps ਦੇ ਦਸਤਾਵੇਜ਼](https://docs.microsoft.com/azure/azure-maps/tutorial-iot-hub-maps?WT.mc_id=academic-17441-jabenn).
* ਨਕਸ਼ੇ ਬਣਾਉਣ ਅਤੇ ਵੇਪੁਆਇੰਟਾਂ ਬਾਰੇ ਆਪਣਾ ਗਿਆਨ [Microsoft Learn ਉੱਤੇ Azure Maps ਨਾਲ ਆਪਣੀ ਪਹਿਲੀ ਰੂਟ-ਖੋਜ ਐਪ ਬਣਾਓ ਵਾਲੇ ਸਵੈ-ਨਿਰਦੇਸ਼ਿਤ ਸਿੱਖਣ ਮੋਡੀਊਲ ਨਾਲ ਵਧਾਓ](https://docs.microsoft.com/learn/modules/create-your-first-app-with-azure-maps/?WT.mc_id=academic-17441-jabenn).

## ਅਸਾਈਨਮੈਂਟ

[ਆਪਣੀ ਐਪ ਡਿਪਲੌਇ ਕਰੋ](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ਅਸਵੀਕਾਰੋਪਣ**:
ਇਸ ਦਸਤਾਵੇਜ਼ ਦਾ ਅਨੁਵਾਦ ਏਆਈ ਅਨੁਵਾਦ ਸੇਵਾ [Co-op Translator](https://github.com/Azure/co-op-translator) ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਕੀਤਾ ਗਿਆ ਹੈ। ਜਦੋਂ ਕਿ ਅਸੀਂ ਸਹੀਤਾਵਾਂ ਲਈ ਯਤਨਸ਼ੀਲ ਹਾਂ, ਕਿਰਪਾ ਕਰਕੇ ਧਿਆਨ ਰੱਖੋ ਕਿ ਸਵੈਚਾਲਿਤ ਅਨੁਵਾਦਾਂ ਵਿੱਚ ਗਲਤੀਆਂ ਜਾਂ ਅਸਮੱਤਿਆਵਾਂ ਹੋ ਸਕਦੀਆਂ ਹਨ। ਮੂਲ ਦਸਤਾਵੇਜ਼ ਆਪਣੀ ਮੂਲ ਭਾਸ਼ਾ ਵਿੱਚ ਅਧਿਕਾਰਕ ਸਰੋਤ ਮੰਨਿਆ ਜਾਣਾ ਚਾਹੀਦਾ ਹੈ। ਜਰੂਰੀ ਜਾਣਕਾਰੀ ਲਈ, ਪੇਸ਼ੇਵਰ ਮਨੁੱਖੀ ਅਨੁਵਾਦ ਦੀ ਸਿਫ਼ਾਰਸ਼ ਕੀਤੀ ਜਾਂਦੀ ਹੈ। ਅਸੀਂ ਇਸ ਅਨੁਵਾਦ ਦੇ ਉਪਯੋਗ ਤੋਂ ਪੈਦਾ ਹੋਣ ਵਾਲੀਆਂ ਕਿਸੇ ਵੀ ਗਲਤਫਹਿਮੀਆਂ ਜਾਂ ਗਲਤ ਵਿਆਖਿਆਵਾਂ ਲਈ ਜਵਾਬਦੇਹ ਨਹੀਂ ਹਾਂ।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->