# ਟਿਕਾਣੇ ਦੇ ਡੇਟਾ ਦੀ ਕਲਪਨਾਤਮਕ ਪੇਸ਼ਕਾਰੀ

![ਇਸ ਪਾਠ ਦਾ ਸਕੈਚਨੋਟ ਝਲਕ](../../../../../translated_images/pa/lesson-13.a259db1485021be7.webp)

> ਸਕੈਚਨੋਟ ਬਣਾਇਆ [ਨਿਤਿਆ ਨਰਸਿਮਹਨ](https://github.com/nitya)। ਵੱਡੇ ਰੂਪ ਵਿੱਚ ਦੇਖਣ ਲਈ ਚਿੱਤਰ 'ਤੇ ਕਲਿੱਕ ਕਰੋ।

ਇਹ ਵੀਡੀਓ Azure Maps with IoT ਦੀ ਸੰਖੇਪ ਜਾਣਕਾਰੀ ਦਿੰਦੀ ਹੈ। ਇਸ ਸੇਵਾ ਬਾਰੇ ਇਸ ਪਾਠ ਵਿੱਚ ਚਰਚਾ ਕੀਤੀ ਜਾਵੇਗੀ।

[![Azure Maps - Microsoft Azure ਦਾ ਐਂਟਰਪ੍ਰਾਈਜ਼ ਲੋਕੇਸ਼ਨ ਪਲੇਟਫਾਰਮ](https://img.youtube.com/vi/P5i2GFTtb2s/0.jpg)](https://www.youtube.com/watch?v=P5i2GFTtb2s)

> 🎥 ਵੀਡੀਓ ਦੇਖਣ ਲਈ ਉੱਪਰ ਦਿੱਤੇ ਚਿੱਤਰ 'ਤੇ ਕਲਿੱਕ ਕਰੋ

## ਪਾਠ-ਪੂਰਵ ਕਵਿਜ਼

[ਪਾਠ-ਪੂਰਵ ਕਵਿਜ਼](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/25)

## ਜਾਣ-ਪਛਾਣ

ਪਿਛਲੇ ਪਾਠ ਵਿੱਚ ਤੁਸੀਂ ਸਿੱਖਿਆ ਸੀ ਕਿ ਸਰਵਰਲੈੱਸ ਕੋਡ ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਆਪਣੇ ਸੈਂਸਰਾਂ ਤੋਂ GPS ਡੇਟਾ ਕਲਾਊਡ ਵਿੱਚ ਸਟੋਰੇਜ ਕੰਟੇਨਰ ਵਿੱਚ ਕਿਵੇਂ ਸੰਭਾਲਣਾ ਹੈ। ਹੁਣ ਤੁਸੀਂ ਜਾਣੋਗੇ ਕਿ Azure ਨਕਸ਼ੇ 'ਤੇ ਇਹਨਾਂ ਬਿੰਦੂਆਂ ਦੀ ਕਲਪਨਾਤਮਕ ਪੇਸ਼ਕਾਰੀ ਕਿਵੇਂ ਕਰਨੀ ਹੈ। ਤੁਸੀਂ ਸਿੱਖੋਗੇ ਕਿ ਵੈੱਬ ਪੇਜ 'ਤੇ ਨਕਸ਼ਾ ਕਿਵੇਂ ਬਣਾਉਣਾ ਹੈ, GeoJSON ਡੇਟਾ ਫਾਰਮੈਟ ਕੀ ਹੈ ਅਤੇ ਆਪਣੇ ਨਕਸ਼ੇ 'ਤੇ ਕੈਪਚਰ ਕੀਤੇ ਸਾਰੇ GPS ਬਿੰਦੂ ਦਰਸਾਉਣ ਲਈ ਇਸਦੀ ਵਰਤੋਂ ਕਿਵੇਂ ਕਰਨੀ ਹੈ।

ਇਸ ਪਾਠ ਵਿੱਚ ਅਸੀਂ ਇਹਨਾਂ ਵਿਸ਼ਿਆਂ ਨੂੰ ਕਵਰ ਕਰਾਂਗੇ:

* [ਡੇਟਾ ਦੀ ਕਲਪਨਾਤਮਕ ਪੇਸ਼ਕਾਰੀ ਕੀ ਹੈ](#what-is-data-visualization)
* [ਨਕਸ਼ਾ ਸੇਵਾਵਾਂ](#map-services)
* [Azure Maps ਸਰੋਤ ਬਣਾਓ](#create-an-azure-maps-resource)
* [ਵੈੱਬ ਪੇਜ 'ਤੇ ਨਕਸ਼ਾ ਦਿਖਾਓ](#show-a-map-on-a-web-page)
* [GeoJSON ਫਾਰਮੈਟ](#the-geojson-format)
* [GeoJSON ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਨਕਸ਼ੇ 'ਤੇ GPS ਡੇਟਾ ਦਰਸਾਓ](#plot-gps-data-on-a-map-using-geojson)

> 💁 ਇਸ ਪਾਠ ਵਿੱਚ ਥੋੜ੍ਹੀ ਜਿਹੀ HTML ਅਤੇ JavaScript ਦੀ ਵਰਤੋਂ ਹੋਵੇਗੀ। ਜੇਕਰ ਤੁਸੀਂ HTML ਅਤੇ JavaScript ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਵੈੱਬ ਵਿਕਾਸ ਬਾਰੇ ਹੋਰ ਸਿੱਖਣਾ ਚਾਹੁੰਦੇ ਹੋ, ਤਾਂ ਵੇਖੋ [ਸ਼ੁਰੂਆਤੀਆਂ ਲਈ ਵੈੱਬ ਵਿਕਾਸ](https://github.com/microsoft/Web-Dev-For-Beginners).

## ਡੇਟਾ ਦੀ ਕਲਪਨਾਤਮਕ ਪੇਸ਼ਕਾਰੀ ਕੀ ਹੈ

ਜਿਵੇਂ ਕਿ ਨਾਮ ਤੋਂ ਪਤਾ ਲੱਗਦਾ ਹੈ, ਡੇਟਾ ਦੀ ਕਲਪਨਾਤਮਕ ਪੇਸ਼ਕਾਰੀ ਦਾ ਮਤਲਬ ਡੇਟਾ ਨੂੰ ਇਸ ਤਰੀਕੇ ਨਾਲ ਦਰਸਾਉਣਾ ਹੈ ਕਿ ਲੋਕਾਂ ਲਈ ਇਸਨੂੰ ਸਮਝਣਾ ਆਸਾਨ ਹੋਵੇ। ਆਮ ਤੌਰ 'ਤੇ ਇਸਦਾ ਸੰਬੰਧ ਚਾਰਟਾਂ ਅਤੇ ਗ੍ਰਾਫਾਂ ਨਾਲ ਜੋੜਿਆ ਜਾਂਦਾ ਹੈ, ਪਰ ਅਸਲ ਵਿੱਚ ਡੇਟਾ ਨੂੰ ਤਸਵੀਰਾਂ ਰਾਹੀਂ ਪੇਸ਼ ਕਰਨ ਦਾ ਕੋਈ ਵੀ ਤਰੀਕਾ ਇਸ ਵਿੱਚ ਸ਼ਾਮਲ ਹੈ, ਜਿਸ ਨਾਲ ਲੋਕ ਨਾ ਸਿਰਫ਼ ਡੇਟਾ ਨੂੰ ਬਿਹਤਰ ਸਮਝ ਸਕਣ, ਸਗੋਂ ਫ਼ੈਸਲੇ ਵੀ ਕਰ ਸਕਣ।

ਇੱਕ ਸਧਾਰਨ ਉਦਾਹਰਨ ਲਓ - ਫਾਰਮ ਪ੍ਰੋਜੈਕਟ ਵਿੱਚ ਤੁਸੀਂ ਮਿੱਟੀ ਦੀ ਨਮੀ ਦੇ ਮਾਪ ਕੈਪਚਰ ਕੀਤੇ ਸਨ। 1 ਜੂਨ 2021 ਨੂੰ ਹਰ ਘੰਟੇ ਕੈਪਚਰ ਕੀਤੇ ਮਿੱਟੀ ਦੀ ਨਮੀ ਦੇ ਡੇਟਾ ਦੀ ਸਾਰਣੀ ਕੁਝ ਇਸ ਤਰ੍ਹਾਂ ਹੋ ਸਕਦੀ ਹੈ:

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

ਇਨਸਾਨਾਂ ਲਈ ਇਸ ਡੇਟਾ ਨੂੰ ਸਮਝਣਾ ਔਖਾ ਹੋ ਸਕਦਾ ਹੈ। ਇਹ ਬਿਨਾਂ ਕਿਸੇ ਅਰਥ ਦੇ ਅੰਕਾਂ ਦੀ ਕੰਧ ਹੈ। ਇਸ ਡੇਟਾ ਦੀ ਕਲਪਨਾਤਮਕ ਪੇਸ਼ਕਾਰੀ ਵੱਲ ਪਹਿਲੇ ਕਦਮ ਵਜੋਂ, ਇਸਨੂੰ ਲਾਈਨ ਚਾਰਟ 'ਤੇ ਦਰਸਾਇਆ ਜਾ ਸਕਦਾ ਹੈ:

![ਉੱਪਰਲੇ ਡੇਟਾ ਦਾ ਲਾਈਨ ਚਾਰਟ](../../../../../translated_images/pa/chart-soil-moisture.fd6d9d0cdc0b5f75.webp)

ਇਸਨੂੰ ਹੋਰ ਸੁਧਾਰਨ ਲਈ 450 ਦੀ ਮਿੱਟੀ ਦੀ ਨਮੀ ਰੀਡਿੰਗ 'ਤੇ ਸਵੈਚਾਲਿਤ ਸਿੰਚਾਈ ਪ੍ਰਣਾਲੀ ਕਦੋਂ ਚਾਲੂ ਹੋਈ, ਇਹ ਦੱਸਣ ਵਾਸਤੇ ਇੱਕ ਲਾਈਨ ਜੋੜੀ ਜਾ ਸਕਦੀ ਹੈ:

![450 'ਤੇ ਲਾਈਨ ਵਾਲਾ ਮਿੱਟੀ ਦੀ ਨਮੀ ਦਾ ਲਾਈਨ ਚਾਰਟ](../../../../../translated_images/pa/chart-soil-moisture-relay.fbb391236d34a64d.webp)

ਇਹ ਚਾਰਟ ਬਹੁਤ ਜਲਦੀ ਦਿਖਾਉਂਦਾ ਹੈ ਕਿ ਮਿੱਟੀ ਦੀ ਨਮੀ ਦਾ ਪੱਧਰ ਕੀ ਸੀ ਅਤੇ ਕਿਹੜੇ ਬਿੰਦੂਆਂ 'ਤੇ ਸਿੰਚਾਈ ਪ੍ਰਣਾਲੀ ਚਾਲੂ ਹੋਈ।

ਡੇਟਾ ਦੀ ਕਲਪਨਾਤਮਕ ਪੇਸ਼ਕਾਰੀ ਲਈ ਚਾਰਟ ਹੀ ਇਕੱਲਾ ਸਾਧਨ ਨਹੀਂ ਹਨ। ਮੌਸਮ ਨੂੰ ਟ੍ਰੈਕ ਕਰਨ ਵਾਲੇ IoT ਡਿਵਾਈਸਾਂ ਵਿੱਚ ਵੈੱਬ ਐਪਾਂ ਜਾਂ ਮੋਬਾਈਲ ਐਪਾਂ ਹੋ ਸਕਦੀਆਂ ਹਨ, ਜੋ ਮੌਸਮ ਦੀਆਂ ਸਥਿਤੀਆਂ ਨੂੰ ਚਿੰਨ੍ਹਾਂ ਰਾਹੀਂ ਦਰਸਾਉਂਦੀਆਂ ਹਨ; ਜਿਵੇਂ ਬੱਦਲਵਾਈ ਵਾਲੇ ਦਿਨਾਂ ਲਈ ਬੱਦਲ ਦਾ ਚਿੰਨ੍ਹ, ਮੀਂਹ ਵਾਲੇ ਦਿਨਾਂ ਲਈ ਮੀਂਹ ਵਾਲਾ ਬੱਦਲ, ਆਦਿ। ਡੇਟਾ ਨੂੰ ਪੇਸ਼ ਕਰਨ ਦੇ ਬਹੁਤ ਸਾਰੇ ਤਰੀਕੇ ਹਨ—ਕੁਝ ਗੰਭੀਰ ਅਤੇ ਕੁਝ ਮਨੋਰੰਜਕ।

✅ ਡੇਟਾ ਨੂੰ ਕਲਪਨਾਤਮਕ ਤੌਰ 'ਤੇ ਦਰਸਾਉਣ ਦੇ ਉਹਨਾਂ ਤਰੀਕਿਆਂ ਬਾਰੇ ਸੋਚੋ ਜੋ ਤੁਸੀਂ ਵੇਖੇ ਹਨ। ਕਿਹੜੇ ਤਰੀਕੇ ਸਭ ਤੋਂ ਸਪੱਸ਼ਟ ਸਨ ਅਤੇ ਤੁਹਾਨੂੰ ਸਭ ਤੋਂ ਤੇਜ਼ੀ ਨਾਲ ਫ਼ੈਸਲੇ ਕਰਨ ਵਿੱਚ ਮਦਦ ਮਿਲੀ?

ਸਭ ਤੋਂ ਵਧੀਆ ਕਲਪਨਾਤਮਕ ਪੇਸ਼ਕਾਰੀਆਂ ਲੋਕਾਂ ਨੂੰ ਜਲਦੀ ਫ਼ੈਸਲੇ ਕਰਨ ਦੇ ਯੋਗ ਬਣਾਉਂਦੀਆਂ ਹਨ। ਉਦਾਹਰਨ ਲਈ, ਉਦਯੋਗਿਕ ਮਸ਼ੀਨਰੀ ਦੀਆਂ ਹਰ ਕਿਸਮ ਦੀਆਂ ਰੀਡਿੰਗਾਂ ਦਿਖਾਉਣ ਵਾਲੇ ਗੇਜਾਂ ਦੀ ਇੱਕ ਕੰਧ ਨੂੰ ਸਮਝਣਾ ਔਖਾ ਹੁੰਦਾ ਹੈ, ਪਰ ਕੁਝ ਗ਼ਲਤ ਹੋਣ 'ਤੇ ਚਮਕਦੀ ਲਾਲ ਬੱਤੀ ਇਨਸਾਨ ਨੂੰ ਫ਼ੈਸਲਾ ਕਰਨ ਵਿੱਚ ਮਦਦ ਕਰਦੀ ਹੈ। ਕਈ ਵਾਰ ਸਭ ਤੋਂ ਵਧੀਆ ਕਲਪਨਾਤਮਕ ਪੇਸ਼ਕਾਰੀ ਇੱਕ ਚਮਕਦੀ ਬੱਤੀ ਹੁੰਦੀ ਹੈ!

GPS ਡੇਟਾ ਨਾਲ ਕੰਮ ਕਰਦੇ ਸਮੇਂ, ਡੇਟਾ ਨੂੰ ਨਕਸ਼ੇ 'ਤੇ ਦਰਸਾਉਣਾ ਇਸਦੀ ਸਭ ਤੋਂ ਸਪੱਸ਼ਟ ਕਲਪਨਾਤਮਕ ਪੇਸ਼ਕਾਰੀ ਹੋ ਸਕਦੀ ਹੈ। ਉਦਾਹਰਨ ਲਈ, ਡਿਲੀਵਰੀ ਟਰੱਕਾਂ ਨੂੰ ਦਿਖਾਉਣ ਵਾਲਾ ਨਕਸ਼ਾ ਪ੍ਰੋਸੈਸਿੰਗ ਪਲਾਂਟ ਦੇ ਕਰਮਚਾਰੀਆਂ ਨੂੰ ਇਹ ਜਾਣਨ ਵਿੱਚ ਮਦਦ ਕਰ ਸਕਦਾ ਹੈ ਕਿ ਟਰੱਕ ਕਦੋਂ ਪਹੁੰਚਣਗੇ। ਜੇਕਰ ਨਕਸ਼ਾ ਟਰੱਕਾਂ ਦੀਆਂ ਮੌਜੂਦਾ ਥਾਵਾਂ 'ਤੇ ਸਿਰਫ਼ ਉਹਨਾਂ ਦੀਆਂ ਤਸਵੀਰਾਂ ਹੀ ਨਹੀਂ ਦਿਖਾਉਂਦਾ, ਸਗੋਂ ਟਰੱਕ ਵਿੱਚ ਮੌਜੂਦ ਸਮਾਨ ਬਾਰੇ ਵੀ ਜਾਣਕਾਰੀ ਦਿੰਦਾ ਹੈ, ਤਾਂ ਪਲਾਂਟ ਦੇ ਕਰਮਚਾਰੀ ਉਸ ਮੁਤਾਬਕ ਯੋਜਨਾ ਬਣਾ ਸਕਦੇ ਹਨ—ਜੇਕਰ ਉਹ ਨੇੜੇ ਇੱਕ ਰੈਫ੍ਰਿਜਰੇਟਿਡ ਟਰੱਕ ਦੇਖਦੇ ਹਨ, ਤਾਂ ਉਹਨਾਂ ਨੂੰ ਪਤਾ ਲੱਗੇਗਾ ਕਿ ਫਰਿੱਜ ਵਿੱਚ ਜਗ੍ਹਾ ਤਿਆਰ ਕਰਨੀ ਹੈ।

## ਨਕਸ਼ਾ ਸੇਵਾਵਾਂ

ਨਕਸ਼ਿਆਂ ਨਾਲ ਕੰਮ ਕਰਨਾ ਇੱਕ ਦਿਲਚਸਪ ਅਭਿਆਸ ਹੈ, ਅਤੇ ਚੁਣਨ ਲਈ ਕਈ ਨਕਸ਼ੇ ਹਨ, ਜਿਵੇਂ Bing Maps, Leaflet, Open Street Maps ਅਤੇ Google Maps। ਇਸ ਪਾਠ ਵਿੱਚ ਤੁਸੀਂ ਸਿੱਖੋਗੇ [Azure Maps](https://azure.microsoft.com/services/azure-maps/?WT.mc_id=academic-17441-jabenn) ਅਤੇ ਇਹ ਤੁਹਾਡੇ GPS ਡੇਟਾ ਨੂੰ ਕਿਵੇਂ ਦਿਖਾ ਸਕਦੇ ਹਨ।

![Azure Maps ਦਾ ਲੋਗੋ](../../../../../translated_images/pa/azure-maps-logo.35d01dcfbd81fe61.webp)

Azure Maps “ਭੂ-ਸਥਾਨਕ ਸੇਵਾਵਾਂ ਅਤੇ SDKs ਦਾ ਇੱਕ ਸਮੂਹ ਹੈ, ਜੋ ਵੈੱਬ ਅਤੇ ਮੋਬਾਈਲ ਐਪਲੀਕੇਸ਼ਨਾਂ ਨੂੰ ਭੂਗੋਲਿਕ ਸੰਦਰਭ ਦੇਣ ਲਈ ਨਵੇਂ ਨਕਸ਼ਾ ਡੇਟਾ ਦੀ ਵਰਤੋਂ ਕਰਦਾ ਹੈ।” ਡਿਵੈਲਪਰਾਂ ਨੂੰ ਸੁੰਦਰ, ਇੰਟਰਐਕਟਿਵ ਨਕਸ਼ੇ ਬਣਾਉਣ ਲਈ ਟੂਲ ਦਿੱਤੇ ਜਾਂਦੇ ਹਨ, ਜੋ ਸਿਫ਼ਾਰਸ਼ ਕੀਤੇ ਟ੍ਰੈਫ਼ਿਕ ਰੂਟ ਦਿਖਾਉਣ, ਟ੍ਰੈਫ਼ਿਕ ਘਟਨਾਵਾਂ ਬਾਰੇ ਜਾਣਕਾਰੀ ਦੇਣ, ਅੰਦਰੂਨੀ ਨੈਵੀਗੇਸ਼ਨ ਅਤੇ ਖੋਜ ਸਮਰੱਥਾਵਾਂ ਪ੍ਰਦਾਨ ਕਰਨ, ਉਚਾਈ ਦੀ ਜਾਣਕਾਰੀ ਅਤੇ ਮੌਸਮ ਸੇਵਾਵਾਂ ਦੇਣ ਆਦਿ ਵਰਗੇ ਕੰਮ ਕਰ ਸਕਦੇ ਹਨ।

✅ ਕੁਝ [ਨਕਸ਼ਾ ਕੋਡ ਦੇ ਨਮੂਨਿਆਂ](https://docs.microsoft.com/samples/browse?WT.mc_id=academic-17441-jabenn&products=azure-maps)

ਨਕਸ਼ਿਆਂ ਨੂੰ ਖਾਲੀ ਕੈਨਵਸ, ਟਾਈਲਾਂ, ਸੈਟੇਲਾਈਟ ਚਿੱਤਰਾਂ, ਸੜਕਾਂ ਉੱਪਰ ਦਰਸਾਏ ਸੈਟੇਲਾਈਟ ਚਿੱਤਰਾਂ, ਵੱਖ-ਵੱਖ ਕਿਸਮਾਂ ਦੇ ਗ੍ਰੇਸਕੇਲ ਨਕਸ਼ਿਆਂ, ਉਚਾਈ ਦਿਖਾਉਣ ਲਈ ਛਾਂ ਵਾਲੇ ਨਕਸ਼ਿਆਂ, ਰਾਤ ਦੇ ਦ੍ਰਿਸ਼ ਵਾਲੇ ਨਕਸ਼ਿਆਂ ਅਤੇ ਉੱਚ ਕੰਟ੍ਰਾਸਟ ਵਾਲੇ ਨਕਸ਼ੇ ਵਜੋਂ ਦਿਖਾਇਆ ਜਾ ਸਕਦਾ ਹੈ। ਤੁਸੀਂ ਆਪਣੇ ਨਕਸ਼ਿਆਂ ਨੂੰ ਇਹਨਾਂ ਨਾਲ ਜੋੜ ਕੇ ਰੀਅਲ-ਟਾਈਮ ਅੱਪਡੇਟ ਪ੍ਰਾਪਤ ਕਰ ਸਕਦੇ ਹੋ [Azure Event Grid](https://azure.microsoft.com/services/event-grid/?WT.mc_id=academic-17441-jabenn)। ਨਕਸ਼ੇ ਨੂੰ ਚੁੰਮਣ, ਖਿੱਚਣ ਅਤੇ ਕਲਿੱਕ ਕਰਨ ਵਰਗੀਆਂ ਘਟਨਾਵਾਂ 'ਤੇ ਪ੍ਰਤੀਕਿਰਿਆ ਦੇਣ ਲਈ ਕਈ ਕੰਟਰੋਲ ਚਾਲੂ ਕਰਕੇ ਤੁਸੀਂ ਇਸਦੇ ਵਿਹਾਰ ਅਤੇ ਦਿੱਖ ਨੂੰ ਨਿਯੰਤਰਿਤ ਕਰ ਸਕਦੇ ਹੋ। ਨਕਸ਼ੇ ਦੀ ਦਿੱਖ ਨਿਯੰਤਰਿਤ ਕਰਨ ਲਈ, ਤੁਸੀਂ ਬੁਲਬੁਲੇ, ਲਾਈਨਾਂ, ਬਹੁਭੁਜ, ਹੀਟ ਮੈਪ ਅਤੇ ਹੋਰ ਚੀਜ਼ਾਂ ਵਾਲੀਆਂ ਪਰਤਾਂ ਜੋੜ ਸਕਦੇ ਹੋ। ਤੁਸੀਂ ਕਿਹੜੀ ਨਕਸ਼ਾ ਸ਼ੈਲੀ ਲਾਗੂ ਕਰਦੇ ਹੋ, ਇਹ ਤੁਹਾਡੀ SDK ਦੀ ਚੋਣ 'ਤੇ ਨਿਰਭਰ ਕਰਦਾ ਹੈ।

ਤੁਸੀਂ ਇਸਦੇ [REST API](https://docs.microsoft.com/javascript/api/azure-maps-rest/?WT.mc_id=academic-17441-jabenn&view=azure-maps-typescript-latest)ਦੀ ਵਰਤੋਂ ਕਰਕੇ Azure Maps APIs ਤੱਕ ਪਹੁੰਚ ਕਰ ਸਕਦੇ ਹੋ, ਇਸਦੇ [Web SDK](https://docs.microsoft.com/azure/azure-maps/how-to-use-map-control?WT.mc_id=academic-17441-jabenn)ਦੀ ਵਰਤੋਂ ਕਰਕੇ, ਜਾਂ ਜੇਕਰ ਤੁਸੀਂ ਮੋਬਾਈਲ ਐਪ ਬਣਾ ਰਹੇ ਹੋ ਤਾਂ ਇਸਦੇ [Android SDK](https://docs.microsoft.com/azure/azure-maps/how-to-use-android-map-control-library?WT.mc_id=academic-17441-jabenn&pivots=programming-language-java-android).

ਇਸ ਪਾਠ ਵਿੱਚ ਤੁਸੀਂ ਨਕਸ਼ਾ ਬਣਾਉਣ ਅਤੇ ਆਪਣੇ ਸੈਂਸਰ ਦੇ GPS ਟਿਕਾਣੇ ਦਾ ਰਸਤਾ ਦਿਖਾਉਣ ਲਈ ਵੈੱਬ SDK ਦੀ ਵਰਤੋਂ ਕਰੋਗੇ।

## Azure Maps ਸਰੋਤ ਬਣਾਓ

ਤੁਹਾਡਾ ਪਹਿਲਾ ਕਦਮ Azure Maps ਖਾਤਾ ਬਣਾਉਣਾ ਹੈ।

### ਕੰਮ - Azure Maps ਸਰੋਤ ਬਣਾਓ

1. ਆਪਣੇ ਟਰਮੀਨਲ ਜਾਂ ਕਮਾਂਡ ਪ੍ਰੌਂਪਟ ਤੋਂ ਹੇਠਾਂ ਦਿੱਤੀ ਕਮਾਂਡ ਚਲਾ ਕੇ ਆਪਣੇ `gps-sensor` ਸਰੋਤ ਸਮੂਹ ਵਿੱਚ Azure Maps ਸਰੋਤ ਬਣਾਓ:

    ```sh
    az maps account create --name gps-sensor \
                           --resource-group gps-sensor \
                           --accept-tos \
                           --sku S1
    ```

    ਇਸ ਨਾਲ Azure Maps ਸਰੋਤ ਬਣੇਗਾ, ਜਿਸਦਾ ਨਾਮ `gps-sensor`ਹੋਵੇਗਾ। ਵਰਤਿਆ ਜਾ ਰਿਹਾ ਟੀਅਰ `S1`ਹੈ, ਜੋ ਇੱਕ ਭੁਗਤਾਨਯੋਗ ਟੀਅਰ ਹੈ ਅਤੇ ਕਈ ਵਿਸ਼ੇਸ਼ਤਾਵਾਂ ਸਮੇਤ ਮੁਫ਼ਤ ਕਾਲਾਂ ਦੀ ਖੁੱਲ੍ਹੀ ਗਿਣਤੀ ਦਿੰਦਾ ਹੈ।

    > 💁 To see the cost of using Azure Maps, check out the [Azure Maps pricing page](https://azure.microsoft.com/pricing/details/azure-maps/?WT.mc_id=academic-17441-jabenn).

1. ਤੁਹਾਨੂੰ ਨਕਸ਼ਾ ਸਰੋਤ ਲਈ ਇੱਕ API ਕੁੰਜੀ ਦੀ ਲੋੜ ਹੋਵੇਗੀ। ਇਹ ਕੁੰਜੀ ਪ੍ਰਾਪਤ ਕਰਨ ਲਈ ਹੇਠਾਂ ਦਿੱਤੀ ਕਮਾਂਡ ਵਰਤੋ:

    ```sh
    az maps account keys list --name gps-sensor \
                              --resource-group gps-sensor \
                              --output table
    ```

    ਦੀ ਇੱਕ ਕਾਪੀ `PrimaryKey` ਮੁੱਲ ਦੀ ਬਣਾ ਲਓ।

## ਵੈੱਬ ਪੇਜ 'ਤੇ ਨਕਸ਼ਾ ਦਿਖਾਓ

ਹੁਣ ਤੁਸੀਂ ਅਗਲਾ ਕਦਮ ਚੁੱਕ ਸਕਦੇ ਹੋ, ਜੋ ਵੈੱਬ ਪੇਜ 'ਤੇ ਆਪਣਾ ਨਕਸ਼ਾ ਦਿਖਾਉਣਾ ਹੈ। ਅਸੀਂ ਸਿਰਫ਼ ਇੱਕ `html` ਫ਼ਾਈਲ ਤੁਹਾਡੀ ਛੋਟੀ ਵੈੱਬ ਐਪ ਲਈ ਵਰਤਾਂਗੇ; ਯਾਦ ਰੱਖੋ ਕਿ ਉਤਪਾਦਨ ਜਾਂ ਟੀਮ ਦੇ ਮਾਹੌਲ ਵਿੱਚ ਤੁਹਾਡੀ ਵੈੱਬ ਐਪ ਵਿੱਚ ਸੰਭਵ ਹੈ ਕਿ ਹੋਰ ਵੀ ਕਈ ਹਿੱਸੇ ਹੋਣ!

### ਕੰਮ - ਵੈੱਬ ਪੇਜ 'ਤੇ ਨਕਸ਼ਾ ਦਿਖਾਓ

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

    ਨਕਸ਼ਾ ਇਸ ਵਿੱਚ ਲੋਡ ਹੋਵੇਗਾ `myMap` `div`। ਕੁਝ ਸਟਾਈਲਾਂ ਇਸਨੂੰ ਪੇਜ ਦੀ ਪੂਰੀ ਚੌੜਾਈ ਅਤੇ ਉਚਾਈ ਵਿੱਚ ਫੈਲਣ ਦਿੰਦੀਆਂ ਹਨ।

    > 🎓 a `div` is a section of a web page that can be named and styled.

1. ਸ਼ੁਰੂਆਤੀ `<head>` ਟੈਗ ਦੇ ਹੇਠਾਂ, ਨਕਸ਼ੇ ਦੀ ਦਿੱਖ ਨੂੰ ਨਿਯੰਤਰਿਤ ਕਰਨ ਲਈ ਇੱਕ ਬਾਹਰੀ ਸਟਾਈਲ ਸ਼ੀਟ ਅਤੇ ਇਸਦੇ ਵਿਹਾਰ ਨੂੰ ਸੰਭਾਲਣ ਲਈ Web SDK ਤੋਂ ਇੱਕ ਬਾਹਰੀ ਸਕ੍ਰਿਪਟ ਸ਼ਾਮਲ ਕਰੋ:

    ```html
    <link rel="stylesheet" href="https://atlas.microsoft.com/sdk/javascript/mapcontrol/2/atlas.min.css" type="text/css" />
    <script src="https://atlas.microsoft.com/sdk/javascript/mapcontrol/2/atlas.min.js"></script>
    ```

    ਇਸ ਸਟਾਈਲ ਸ਼ੀਟ ਵਿੱਚ ਨਕਸ਼ੇ ਦੀ ਦਿੱਖ ਲਈ ਸੈਟਿੰਗਾਂ ਹਨ, ਅਤੇ ਸਕ੍ਰਿਪਟ ਫ਼ਾਈਲ ਵਿੱਚ ਨਕਸ਼ਾ ਲੋਡ ਕਰਨ ਲਈ ਕੋਡ ਹੈ। ਇਹ ਕੋਡ ਜੋੜਨਾ C++ ਹੈਡਰ ਫ਼ਾਈਲਾਂ ਸ਼ਾਮਲ ਕਰਨ ਜਾਂ Python ਮੋਡੀਊਲ ਇੰਪੋਰਟ ਕਰਨ ਵਰਗਾ ਹੈ।

1. ਉਸ ਸਕ੍ਰਿਪਟ ਦੇ ਹੇਠਾਂ, ਨਕਸ਼ਾ ਸ਼ੁਰੂ ਕਰਨ ਲਈ ਇੱਕ ਸਕ੍ਰਿਪਟ ਬਲਾਕ ਜੋੜੋ।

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

    ਨੂੰ ਬਦਲ ਕੇ `<subscription_key>` ਆਪਣੇ Azure Maps ਖਾਤੇ ਦੀ API ਕੁੰਜੀ ਪਾਓ।

    If you open your `index.html` page in a web browser, you should see a map loaded, and focused on the Seattle area.

    ![A map showing Seattle, a city in Washington State, USA](../../../../../translated_images/pa/map-image.8fb2c53eb23ef39c.webp)

    ✅ Experiment with the zoom and center parameters to change your map display. You can add different coordinates corresponding to your data's latitude and longitude to re-center the map.

> 💁 ਸਥਾਨਕ ਤੌਰ 'ਤੇ ਵੈੱਬ ਐਪਾਂ ਨਾਲ ਕੰਮ ਕਰਨ ਦਾ ਇੱਕ ਬਿਹਤਰ ਤਰੀਕਾ ਹੈ [http-server](https://www.npmjs.com/package/http-server)ਇੰਸਟਾਲ ਕਰਨਾ। ਤੁਹਾਨੂੰ [node.js](https://nodejs.org/) ਅਤੇ [npm](https://www.npmjs.com/) ਇਹ ਟੂਲ ਵਰਤਣ ਤੋਂ ਪਹਿਲਾਂ ਇੰਸਟਾਲ ਕਰਨੇ ਹੋਣਗੇ। ਇਹ ਟੂਲ ਇੰਸਟਾਲ ਹੋਣ ਤੋਂ ਬਾਅਦ, ਤੁਸੀਂ ਆਪਣੇ `index.html` ਫ਼ਾਈਲ ਦੇ ਟਿਕਾਣੇ 'ਤੇ ਜਾ ਸਕਦੇ ਹੋ ਅਤੇ ਇਹ ਟਾਈਪ ਕਰ ਸਕਦੇ ਹੋ `http-server`। ਵੈੱਬ ਐਪ ਇੱਕ ਸਥਾਨਕ ਵੈੱਬਸਰਵਰ 'ਤੇ ਖੁੱਲ੍ਹੇਗੀ [http://127.0.0.1:8080/](http://127.0.0.1:8080/).

## GeoJSON ਫਾਰਮੈਟ

ਹੁਣ ਜਦੋਂ ਤੁਹਾਡੀ ਵੈੱਬ ਐਪ ਤਿਆਰ ਹੈ ਅਤੇ ਇਸ ਵਿੱਚ ਨਕਸ਼ਾ ਦਿਖਾਈ ਦੇ ਰਿਹਾ ਹੈ, ਤਾਂ ਤੁਹਾਨੂੰ ਆਪਣੇ ਸਟੋਰੇਜ ਖਾਤੇ ਤੋਂ GPS ਡੇਟਾ ਕੱਢ ਕੇ ਨਕਸ਼ੇ ਦੀ ਪਰਤ ਵਿੱਚ ਮਾਰਕਰਾਂ ਵਜੋਂ ਦਿਖਾਉਣਾ ਹੋਵੇਗਾ। ਇਸ ਤੋਂ ਪਹਿਲਾਂ, ਆਓ ਵੇਖੀਏ [GeoJSON](https://wikipedia.org/wiki/GeoJSON) ਫਾਰਮੈਟ, ਜਿਸਦੀ Azure Maps ਨੂੰ ਲੋੜ ਹੈ।

[GeoJSON](https://geojson.org/) ਇੱਕ ਖੁੱਲ੍ਹਾ ਮਿਆਰੀ JSON ਨਿਰਧਾਰਨ ਹੈ, ਜਿਸਦੀ ਖ਼ਾਸ ਫਾਰਮੈਟਿੰਗ ਭੂਗੋਲ-ਸੰਬੰਧੀ ਡੇਟਾ ਨੂੰ ਸੰਭਾਲਣ ਲਈ ਬਣਾਈ ਗਈ ਹੈ। ਤੁਸੀਂ ਨਮੂਨਾ ਡੇਟਾ ਦੀ ਜਾਂਚ ਕਰਕੇ ਇਸ ਬਾਰੇ ਸਿੱਖ ਸਕਦੇ ਹੋ [geojson.io](https://geojson.io)'ਤੇ, ਜੋ GeoJSON ਫ਼ਾਈਲਾਂ ਦੀ ਡੀਬੱਗਿੰਗ ਲਈ ਵੀ ਇੱਕ ਲਾਭਦਾਇਕ ਟੂਲ ਹੈ।

ਨਮੂਨਾ GeoJSON ਡੇਟਾ ਕੁਝ ਇਸ ਤਰ੍ਹਾਂ ਦਿਖਦਾ ਹੈ:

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

ਖ਼ਾਸ ਤੌਰ 'ਤੇ ਦਿਲਚਸਪ ਗੱਲ ਇਹ ਹੈ ਕਿ ਡੇਟਾ ਕਿਸ ਤਰ੍ਹਾਂ ਇੱਕ `Feature` ਦੇ ਅੰਦਰ `FeatureCollection`ਵਜੋਂ ਨੇਸਟ ਕੀਤਾ ਹੋਇਆ ਹੈ। ਉਸ ਆਬਜੈਕਟ ਦੇ ਅੰਦਰ ਮਿਲਦੇ ਹਨ `geometry` ਦੇ ਨਾਲ `coordinates` ਜੋ ਅਕਸ਼ਾਂਸ਼ ਅਤੇ ਦੇਸ਼ਾਂਤਰ ਦਰਸਾਉਂਦੇ ਹਨ।

✅ ਆਪਣਾ geoJSON ਬਣਾਉਂਦੇ ਸਮੇਂ, ਇਹਨਾਂ ਦੇ ਕ੍ਰਮ ਵੱਲ ਧਿਆਨ ਦਿਓ `latitude` ਅਤੇ `longitude` ਆਬਜੈਕਟ ਵਿੱਚ, ਨਹੀਂ ਤਾਂ ਤੁਹਾਡੇ ਬਿੰਦੂ ਸਹੀ ਥਾਵਾਂ 'ਤੇ ਨਹੀਂ ਦਿਖਾਈ ਦੇਣਗੇ! GeoJSON ਡੇਟਾ ਨੂੰ ਇਸ ਕ੍ਰਮ ਵਿੱਚ ਰੱਖਣ ਦੀ ਉਮੀਦ ਕਰਦਾ ਹੈ `lon,lat` ਬਿੰਦੂਆਂ ਲਈ, ਨਾ ਕਿ `lat,lon`.

`Geometry` ਦੀਆਂ ਵੱਖ-ਵੱਖ ਕਿਸਮਾਂ ਹੋ ਸਕਦੀਆਂ ਹਨ, ਜਿਵੇਂ ਇੱਕ ਇਕੱਲਾ ਬਿੰਦੂ ਜਾਂ ਬਹੁਭੁਜ। ਇਸ ਉਦਾਹਰਨ ਵਿੱਚ ਇਹ ਦੋ ਕੋਆਰਡੀਨੇਟਾਂ—ਦੇਸ਼ਾਂਤਰ ਅਤੇ ਅਕਸ਼ਾਂਸ਼—ਵਾਲਾ ਇੱਕ ਬਿੰਦੂ ਹੈ।

✅ Azure Maps ਮਿਆਰੀ GeoJSON ਦੇ ਨਾਲ ਕੁਝ [ਵਧੀਆਂ ਵਿਸ਼ੇਸ਼ਤਾਵਾਂ](https://docs.microsoft.com/azure/azure-maps/extend-geojson?WT.mc_id=academic-17441-jabenn) ਦਾ ਵੀ ਸਮਰਥਨ ਕਰਦਾ ਹੈ, ਜਿਨ੍ਹਾਂ ਵਿੱਚ ਚੱਕਰ ਅਤੇ ਹੋਰ ਜਿਆਮਿਤੀ ਆਕਾਰ ਬਣਾਉਣ ਦੀ ਸਮਰੱਥਾ ਸ਼ਾਮਲ ਹੈ।

## GeoJSON ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਨਕਸ਼ੇ 'ਤੇ GPS ਡੇਟਾ ਦਰਸਾਓ

ਹੁਣ ਤੁਸੀਂ ਪਿਛਲੇ ਪਾਠ ਵਿੱਚ ਬਣਾਈ ਸਟੋਰੇਜ ਤੋਂ ਡੇਟਾ ਵਰਤਣ ਲਈ ਤਿਆਰ ਹੋ। ਯਾਦ ਦਿਵਾਉਣ ਲਈ, ਇਹ ਬਲੌਬ ਸਟੋਰੇਜ ਵਿੱਚ ਕਈ ਫ਼ਾਈਲਾਂ ਵਜੋਂ ਸੰਭਾਲਿਆ ਗਿਆ ਹੈ, ਇਸ ਲਈ ਤੁਹਾਨੂੰ ਫ਼ਾਈਲਾਂ ਪ੍ਰਾਪਤ ਕਰਕੇ ਉਹਨਾਂ ਨੂੰ ਪਾਰਸ ਕਰਨਾ ਹੋਵੇਗਾ ਤਾਂ ਜੋ Azure Maps ਡੇਟਾ ਦੀ ਵਰਤੋਂ ਕਰ ਸਕੇ।

### ਕੰਮ - ਵੈੱਬ ਪੇਜ ਤੋਂ ਪਹੁੰਚ ਲਈ ਸਟੋਰੇਜ ਕੌਂਫਿਗਰ ਕਰੋ

ਜੇ ਤੁਸੀਂ ਡਾਟਾ ਪ੍ਰਾਪਤ ਕਰਨ ਲਈ ਆਪਣੀ ਸਟੋਰੇਜ ਨੂੰ ਕਾਲ ਕਰਦੇ ਹੋ, ਤਾਂ ਆਪਣੇ ਬ੍ਰਾਊਜ਼ਰ ਦੇ ਕੰਸੋਲ ਵਿੱਚ ਗਲਤੀਆਂ ਹੁੰਦੀਆਂ ਦੇਖ ਕੇ ਤੁਹਾਨੂੰ ਹੈਰਾਨੀ ਹੋ ਸਕਦੀ ਹੈ। ਇਹ ਇਸ ਕਰਕੇ ਹੈ ਕਿ ਤੁਹਾਨੂੰ ਇਸ ਲਈ ਇਜਾਜ਼ਤਾਂ ਸੈੱਟ ਕਰਨੀਆਂ ਪੈਣਗੀਆਂ [CORS](https://developer.mozilla.org/docs/Web/HTTP/CORS) ਇਸ ਸਟੋਰੇਜ 'ਤੇ, ਤਾਂ ਜੋ ਬਾਹਰੀ ਵੈੱਬ ਐਪਾਂ ਇਸਦਾ ਡਾਟਾ ਪੜ੍ਹ ਸਕਣ।

> 🎓 CORS ਦਾ ਪੂਰਾ ਨਾਮ "Cross-Origin Resource Sharing" ਹੈ ਅਤੇ ਸੁਰੱਖਿਆ ਕਾਰਨਾਂ ਕਰਕੇ ਇਸਨੂੰ ਆਮ ਤੌਰ 'ਤੇ Azure ਵਿੱਚ ਸਪਸ਼ਟ ਤੌਰ 'ਤੇ ਸੈੱਟ ਕਰਨਾ ਪੈਂਦਾ ਹੈ। ਇਹ ਉਹਨਾਂ ਸਾਈਟਾਂ ਨੂੰ ਤੁਹਾਡੇ ਡਾਟਾ ਤੱਕ ਪਹੁੰਚਣ ਤੋਂ ਰੋਕਦਾ ਹੈ ਜਿਨ੍ਹਾਂ ਦੀ ਤੁਸੀਂ ਉਮੀਦ ਨਹੀਂ ਕਰਦੇ।

1. CORS ਨੂੰ ਚਾਲੂ ਕਰਨ ਲਈ ਹੇਠਾਂ ਦਿੱਤੀ ਕਮਾਂਡ ਚਲਾਓ:

    ```sh
    az storage cors add --methods GET \
                        --origins "*" \
                        --services b \
                        --account-name <storage_name> \
                        --account-key <key1>
    ```

    ਬਦਲੋ `<storage_name>` ਨੂੰ ਆਪਣੇ ਸਟੋਰੇਜ ਖਾਤੇ ਦੇ ਨਾਮ ਨਾਲ ਬਦਲੋ। ਬਦਲੋ `<key1>` ਨੂੰ ਆਪਣੇ ਸਟੋਰੇਜ ਖਾਤੇ ਦੀ ਕੁੰਜੀ ਨਾਲ ਬਦਲੋ।

    This command allows any website (the wildcard `*` means any) to make a *GET* request, that is get data, from your storage account. The `--services b` means only apply this setting for blobs.

### ਕਾਰਜ - ਸਟੋਰੇਜ ਤੋਂ GPS ਡਾਟਾ ਲੋਡ ਕਰੋ

1. ਦੇ ਸਾਰੇ ਮੌਜੂਦਾ ਭਾਗ ਨੂੰ ਬਦਲੋ `init` ਫੰਕਸ਼ਨ ਨੂੰ ਹੇਠਾਂ ਦਿੱਤੇ ਕੋਡ ਨਾਲ ਬਦਲੋ:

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

    ਬਦਲੋ `<storage_name>` ਨੂੰ ਆਪਣੇ ਸਟੋਰੇਜ ਖਾਤੇ ਦੇ ਨਾਮ ਨਾਲ ਬਦਲੋ। ਬਦਲੋ `<subscription_key>` ਨੂੰ ਆਪਣੇ Azure Maps ਖਾਤੇ ਦੀ API ਕੁੰਜੀ ਨਾਲ ਬਦਲੋ।

    There are several things happening here. First, the code fetches your GPS data from your blob container using a URL endpoint built using your storage account name. This URL retrieves from `gps-data`, indicating the resource type is a container (`restype=container`), and lists information about all the blobs. This list won't return the blobs themselves, but will return a URL for each blob that can be used to load the blob data.

    > 💁 You can put this URL into your browser to see details of all the blobs in your container. Each item will have a `Url` property that you can also load in your browser to see the contents of the blob.

    This code then loads each blob, calling a `loadJSON` function, which will be created next. It then creates the map control, and adds code to the `ready` event. This event is called when the map is displayed on the web page.

    The ready event creates an Azure Maps data source - a container that contains GeoJSON data that will be populated later. This data source is then used to create a bubble layer - that is a set of circles on the map centered over each point in the GeoJSON.

1. ਫੰਕਸ਼ਨ ਨੂੰ `loadJSON` ਫੰਕਸ਼ਨ ਤੋਂ ਹੇਠਾਂ, ਆਪਣੇ ਸਕ੍ਰਿਪਟ ਬਲਾਕ ਵਿੱਚ `init` ਸ਼ਾਮਲ ਕਰੋ:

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

    ਇਹ ਫੰਕਸ਼ਨ JSON ਡਾਟਾ ਨੂੰ ਪਾਰਸ ਕਰਨ ਅਤੇ ਇਸਨੂੰ geoJSON ਵਜੋਂ ਲੰਬਕਾਰ ਅਤੇ ਅਕਸ਼ਾਂਸ਼ ਕੋਆਰਡੀਨੇਟਾਂ ਵਿੱਚ ਬਦਲਣ ਲਈ fetch ਰੁਟੀਨ ਵੱਲੋਂ ਕਾਲ ਕੀਤਾ ਜਾਂਦਾ ਹੈ।
    ਪਾਰਸ ਕਰਨ ਤੋਂ ਬਾਅਦ, ਡਾਟਾ geoJSON ਦੇ ਹਿੱਸੇ ਵਜੋਂ ਸੈੱਟ ਕੀਤਾ ਜਾਂਦਾ ਹੈ `Feature`. ਨਕਸ਼ਾ ਸ਼ੁਰੂ ਹੋ ਜਾਵੇਗਾ ਅਤੇ ਤੁਹਾਡੇ ਡਾਟਾ ਵੱਲੋਂ ਦਰਸਾਏ ਰਸਤੇ ਦੇ ਆਲੇ-ਦੁਆਲੇ ਛੋਟੇ ਬੁਲਬੁਲੇ ਦਿਖਾਈ ਦੇਣਗੇ:

1. HTML ਪੰਨਾ ਆਪਣੇ ਬ੍ਰਾਊਜ਼ਰ ਵਿੱਚ ਲੋਡ ਕਰੋ। ਇਹ ਨਕਸ਼ਾ ਲੋਡ ਕਰੇਗਾ, ਫਿਰ ਸਟੋਰੇਜ ਤੋਂ ਸਾਰਾ GPS ਡਾਟਾ ਲੋਡ ਕਰਕੇ ਇਸਨੂੰ ਨਕਸ਼ੇ 'ਤੇ ਦਰਸਾਏਗਾ।

    ![ਸੀਐਟਲ ਨੇੜੇ ਸੇਂਟ ਐਡਵਰਡ ਸਟੇਟ ਪਾਰਕ ਦਾ ਨਕਸ਼ਾ, ਜਿਸ ਵਿੱਚ ਪਾਰਕ ਦੇ ਕਿਨਾਰੇ ਦੇ ਆਲੇ-ਦੁਆਲੇ ਦਾ ਰਸਤਾ ਦਿਖਾਉਂਦੇ ਚੱਕਰ ਹਨ](../../../../../translated_images/pa/map-path.896832e72dc696ff.webp)

> 💁 ਤੁਸੀਂ ਇਹ ਕੋਡ [ਕੋਡ](../../../../../3-transport/lessons/3-visualize-location-data/code) ਫੋਲਡਰ ਵਿੱਚ ਲੱਭ ਸਕਦੇ ਹੋ।

---

## 🚀 ਚੁਣੌਤੀ

ਨਕਸ਼ੇ 'ਤੇ ਸਥਿਰ ਡਾਟਾ ਨੂੰ ਮਾਰਕਰਾਂ ਵਜੋਂ ਦਿਖਾਉਣਾ ਚੰਗਾ ਹੈ। ਕੀ ਤੁਸੀਂ ਟਾਈਮਸਟੈਂਪ ਵਾਲੀਆਂ json ਫਾਈਲਾਂ ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਐਨੀਮੇਸ਼ਨ ਜੋੜਨ ਅਤੇ ਸਮੇਂ ਦੇ ਨਾਲ ਮਾਰਕਰਾਂ ਦਾ ਰਸਤਾ ਦਿਖਾਉਣ ਲਈ ਇਸ ਵੈੱਬ ਐਪ ਨੂੰ ਬਿਹਤਰ ਬਣਾ ਸਕਦੇ ਹੋ? ਇੱਥੇ [ਕੁਝ ਉਦਾਹਰਨਾਂ](https://azuremapscodesamples.azurewebsites.net/) ਨਕਸ਼ਿਆਂ ਵਿੱਚ ਐਨੀਮੇਸ਼ਨ ਦੀ ਵਰਤੋਂ ਕਰਨ ਦੀਆਂ ਹਨ।

## ਲੈਕਚਰ ਤੋਂ ਬਾਅਦ ਦੀ ਕਵਿਜ਼

[ਲੈਕਚਰ ਤੋਂ ਬਾਅਦ ਦੀ ਕਵਿਜ਼](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/26)

## ਸਮੀਖਿਆ ਅਤੇ ਸਵੈ-ਅਧਿਐਨ

IoT ਡਿਵਾਈਸਾਂ ਨਾਲ ਕੰਮ ਕਰਨ ਲਈ Azure Maps ਖਾਸ ਤੌਰ 'ਤੇ ਲਾਭਦਾਇਕ ਹੈ।

* ਇਸ ਦੀਆਂ ਕੁਝ ਵਰਤੋਂਆਂ ਬਾਰੇ ਖੋਜ ਕਰੋ [Microsoft docs 'ਤੇ Azure Maps ਦਸਤਾਵੇਜ਼](https://docs.microsoft.com/azure/azure-maps/tutorial-iot-hub-maps?WT.mc_id=academic-17441-jabenn).
* ਨਕਸ਼ੇ ਬਣਾਉਣ ਅਤੇ ਵੇਪੁਆਇੰਟਾਂ ਬਾਰੇ ਆਪਣੀ ਜਾਣਕਾਰੀ ਵਧਾਓ [Microsoft Learn 'ਤੇ Azure Maps ਨਾਲ ਆਪਣੀ ਪਹਿਲੀ ਰੂਟ-ਖੋਜ ਐਪ ਬਣਾਓ ਸਵੈ-ਅਧਿਐਨ ਮੋਡੀਊਲ](https://docs.microsoft.com/learn/modules/create-your-first-app-with-azure-maps/?WT.mc_id=academic-17441-jabenn).

## ਅਸਾਈਨਮੈਂਟ

[ਆਪਣੀ ਐਪ ਡਿਪਲੌਇ ਕਰੋ](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ਅਸਵੀਕਾਰੋਪਣ**:
ਇਸ ਦਸਤਾਵੇਜ਼ ਦਾ ਅਨੁਵਾਦ ਏਆਈ ਅਨੁਵਾਦ ਸੇਵਾ [Co-op Translator](https://github.com/Azure/co-op-translator) ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਕੀਤਾ ਗਿਆ ਹੈ। ਜਦੋਂ ਕਿ ਅਸੀਂ ਸਹੀਤਾਵਾਂ ਲਈ ਯਤਨਸ਼ੀਲ ਹਾਂ, ਕਿਰਪਾ ਕਰਕੇ ਧਿਆਨ ਰੱਖੋ ਕਿ ਸਵੈਚਾਲਿਤ ਅਨੁਵਾਦਾਂ ਵਿੱਚ ਗਲਤੀਆਂ ਜਾਂ ਅਸਮੱਤਿਆਵਾਂ ਹੋ ਸਕਦੀਆਂ ਹਨ। ਮੂਲ ਦਸਤਾਵੇਜ਼ ਆਪਣੀ ਮੂਲ ਭਾਸ਼ਾ ਵਿੱਚ ਅਧਿਕਾਰਕ ਸਰੋਤ ਮੰਨਿਆ ਜਾਣਾ ਚਾਹੀਦਾ ਹੈ। ਜਰੂਰੀ ਜਾਣਕਾਰੀ ਲਈ, ਪੇਸ਼ੇਵਰ ਮਨੁੱਖੀ ਅਨੁਵਾਦ ਦੀ ਸਿਫ਼ਾਰਸ਼ ਕੀਤੀ ਜਾਂਦੀ ਹੈ। ਅਸੀਂ ਇਸ ਅਨੁਵਾਦ ਦੇ ਉਪਯੋਗ ਤੋਂ ਪੈਦਾ ਹੋਣ ਵਾਲੀਆਂ ਕਿਸੇ ਵੀ ਗਲਤਫਹਿਮੀਆਂ ਜਾਂ ਗਲਤ ਵਿਆਖਿਆਵਾਂ ਲਈ ਜਵਾਬਦੇਹ ਨਹੀਂ ਹਾਂ।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->