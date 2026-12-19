# ਜੀਓਫੈਂਸ

![ਇਸ ਪਾਠ ਦੀ ਸਕੈਚਨੋਟ ਸੰਖੇਪ ਝਲਕ](../../../../../translated_images/pa/lesson-14.63980c5150ae3c15.webp)

> ਸਕੈਚਨੋਟ ਦੇ ਰਚਨਾਕਾਰ [Nitya Narasimhan](https://github.com/nitya)। ਵੱਡੇ ਰੂਪ ਵਿੱਚ ਦੇਖਣ ਲਈ ਤਸਵੀਰ 'ਤੇ ਕਲਿੱਕ ਕਰੋ।

ਇਹ ਵੀਡੀਓ ਜੀਓਫੈਂਸਾਂ ਅਤੇ Azure Maps ਵਿੱਚ ਉਹਨਾਂ ਦੀ ਵਰਤੋਂ ਬਾਰੇ ਸੰਖੇਪ ਜਾਣਕਾਰੀ ਦਿੰਦੀ ਹੈ। ਇਸ ਪਾਠ ਵਿੱਚ ਇਹ ਵਿਸ਼ੇ ਕਵਰ ਕੀਤੇ ਜਾਣਗੇ:

[![Microsoft Developer IoT ਸ਼ੋਅ ਵੱਲੋਂ Azure Maps ਨਾਲ ਜੀਓਫੈਂਸਿੰਗ](https://img.youtube.com/vi/nsrgYhaYNVY/0.jpg)](https://www.youtube.com/watch?v=nsrgYhaYNVY)

> 🎥 ਵੀਡੀਓ ਦੇਖਣ ਲਈ ਉੱਪਰ ਦਿੱਤੀ ਤਸਵੀਰ 'ਤੇ ਕਲਿੱਕ ਕਰੋ

## ਪਾਠ ਤੋਂ ਪਹਿਲਾਂ ਦੀ ਕਵਿਜ਼

[ਪਾਠ ਤੋਂ ਪਹਿਲਾਂ ਦੀ ਕਵਿਜ਼](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/27)

## ਜਾਣ-ਪਛਾਣ

ਪਿਛਲੇ 3 ਪਾਠਾਂ ਵਿੱਚ, ਤੁਸੀਂ ਆਪਣੇ ਫਾਰਮ ਤੋਂ ਪ੍ਰੋਸੈਸਿੰਗ ਹੱਬ ਤੱਕ ਤੁਹਾਡੀ ਉਪਜ ਲਿਜਾਣ ਵਾਲੇ ਟਰੱਕਾਂ ਦਾ ਟਿਕਾਣਾ ਪਤਾ ਕਰਨ ਲਈ IoT ਦੀ ਵਰਤੋਂ ਕੀਤੀ ਹੈ। ਤੁਸੀਂ GPS ਡਾਟਾ ਇਕੱਠਾ ਕੀਤਾ, ਇਸਨੂੰ ਸੰਭਾਲਣ ਲਈ ਕਲਾਉਡ 'ਤੇ ਭੇਜਿਆ ਅਤੇ ਨਕਸ਼ੇ 'ਤੇ ਦਿਖਾਇਆ। ਤੁਹਾਡੀ ਸਪਲਾਈ ਚੇਨ ਦੀ ਕਾਰਗੁਜ਼ਾਰੀ ਵਧਾਉਣ ਦਾ ਅਗਲਾ ਕਦਮ ਇਹ ਹੈ ਕਿ ਜਦੋਂ ਕੋਈ ਟਰੱਕ ਪ੍ਰੋਸੈਸਿੰਗ ਹੱਬ 'ਤੇ ਪਹੁੰਚਣ ਵਾਲਾ ਹੋਵੇ ਤਾਂ ਤੁਹਾਨੂੰ ਸੂਚਨਾ ਮਿਲੇ, ਤਾਂ ਜੋ ਟਰੱਕ ਆਉਂਦੇ ਹੀ ਸਮਾਨ ਉਤਾਰਨ ਵਾਲਾ ਅਮਲਾ ਫੋਰਕਲਿਫਟਾਂ ਅਤੇ ਹੋਰ ਸਾਜ਼ੋ-ਸਾਮਾਨ ਨਾਲ ਤਿਆਰ ਹੋਵੇ। ਇਸ ਤਰ੍ਹਾਂ ਉਹ ਜਲਦੀ ਸਮਾਨ ਉਤਾਰ ਸਕਦੇ ਹਨ ਅਤੇ ਤੁਹਾਨੂੰ ਟਰੱਕ ਤੇ ਡਰਾਈਵਰ ਦੇ ਉਡੀਕ ਕਰਨ ਦਾ ਖ਼ਰਚਾ ਨਹੀਂ ਦੇਣਾ ਪਵੇਗਾ।

ਇਸ ਪਾਠ ਵਿੱਚ ਤੁਸੀਂ ਜੀਓਫੈਂਸਾਂ ਬਾਰੇ ਸਿੱਖੋਗੇ—ਨਿਰਧਾਰਤ ਭੂਗੋਲਿਕ ਖੇਤਰ, ਜਿਵੇਂ ਕਿ ਪ੍ਰੋਸੈਸਿੰਗ ਹੱਬ ਤੋਂ 2 ਕਿਮੀ ਦੀ ਡਰਾਈਵ ਦੇ ਅੰਦਰਲਾ ਇਲਾਕਾ—ਅਤੇ ਇਹ ਜਾਂਚਣਾ ਕਿ GPS ਕੋਆਰਡੀਨੇਟ ਜੀਓਫੈਂਸ ਦੇ ਅੰਦਰ ਹਨ ਜਾਂ ਬਾਹਰ, ਤਾਂ ਜੋ ਤੁਸੀਂ ਪਤਾ ਕਰ ਸਕੋ ਕਿ ਤੁਹਾਡਾ GPS ਸੈਂਸਰ ਕਿਸੇ ਖੇਤਰ ਵਿੱਚ ਪਹੁੰਚਿਆ ਹੈ ਜਾਂ ਉੱਥੋਂ ਨਿਕਲਿਆ ਹੈ।

ਇਸ ਪਾਠ ਵਿੱਚ ਅਸੀਂ ਇਹ ਵਿਸ਼ੇ ਕਵਰ ਕਰਾਂਗੇ:

* [ਜੀਓਫੈਂਸ ਕੀ ਹੁੰਦੇ ਹਨ](#what-are-geofences)
* [ਜੀਓਫੈਂਸ ਪਰਿਭਾਸ਼ਿਤ ਕਰਨਾ](#defining-a-geofence)
* [ਜੀਓਫੈਂਸ ਦੇ ਮੁਕਾਬਲੇ ਬਿੰਦੂਆਂ ਦੀ ਜਾਂਚ ਕਰਨਾ](#testing-points-against-a-geofence)
* [ਸਰਵਰਲੈੱਸ ਕੋਡ ਤੋਂ ਜੀਓਫੈਂਸਾਂ ਦੀ ਵਰਤੋਂ ਕਰਨਾ](#use-geofences-from-serverless-code)

> 🗑 ਇਹ ਇਸ ਪ੍ਰੋਜੈਕਟ ਦਾ ਆਖ਼ਰੀ ਪਾਠ ਹੈ, ਇਸ ਲਈ ਇਹ ਪਾਠ ਅਤੇ ਅਸਾਈਨਮੈਂਟ ਪੂਰੀ ਕਰਨ ਤੋਂ ਬਾਅਦ ਆਪਣੀਆਂ ਕਲਾਉਡ ਸੇਵਾਵਾਂ ਨੂੰ ਸਾਫ਼ ਕਰਨਾ ਨਾ ਭੁੱਲੋ। ਅਸਾਈਨਮੈਂਟ ਪੂਰੀ ਕਰਨ ਲਈ ਤੁਹਾਨੂੰ ਇਹ ਸੇਵਾਵਾਂ ਚਾਹੀਦੀਆਂ ਹੋਣਗੀਆਂ, ਇਸ ਲਈ ਪਹਿਲਾਂ ਅਸਾਈਨਮੈਂਟ ਪੂਰੀ ਕਰ ਲਵੋ।
>
> ਲੋੜ ਪੈਣ 'ਤੇ ਇਹ ਜਾਣਨ ਲਈ [ਆਪਣਾ ਪ੍ਰੋਜੈਕਟ ਸਾਫ਼ ਕਰਨ ਵਾਲੀ ਗਾਈਡ](../../../clean-up.md) ਵੇਖੋ ਕਿ ਇਹ ਕਿਵੇਂ ਕਰਨਾ ਹੈ।

## ਜੀਓਫੈਂਸ ਕੀ ਹੁੰਦੇ ਹਨ

ਜੀਓਫੈਂਸ ਅਸਲ-ਦੁਨੀਆ ਦੇ ਭੂਗੋਲਿਕ ਖੇਤਰ ਲਈ ਇੱਕ ਵਰਚੁਅਲ ਹੱਦ ਹੁੰਦੀ ਹੈ। ਜੀਓਫੈਂਸ ਚੱਕਰ ਹੋ ਸਕਦੇ ਹਨ, ਜਿਨ੍ਹਾਂ ਨੂੰ ਇੱਕ ਬਿੰਦੂ ਅਤੇ ਘੇਰੇ ਨਾਲ ਪਰਿਭਾਸ਼ਿਤ ਕੀਤਾ ਜਾਂਦਾ ਹੈ (ਉਦਾਹਰਨ ਲਈ, ਕਿਸੇ ਇਮਾਰਤ ਦੇ ਆਲੇ-ਦੁਆਲੇ 100 ਮੀਟਰ ਚੌੜਾ ਚੱਕਰ)ਜਾਂ ਕਿਸੇ ਖੇਤਰ ਨੂੰ ਘੇਰਦਾ ਬਹੁਭੁਜ, ਜਿਵੇਂ ਕਿ ਸਕੂਲ ਦਾ ਇਲਾਕਾ, ਸ਼ਹਿਰ ਦੀ ਹੱਦ ਜਾਂ ਯੂਨੀਵਰਸਿਟੀ ਜਾਂ ਦਫ਼ਤਰੀ ਕੈਂਪਸ।

![ਜੀਓਫੈਂਸਾਂ ਦੀਆਂ ਕੁਝ ਉਦਾਹਰਨਾਂ: Microsoft ਕੰਪਨੀ ਸਟੋਰ ਦੇ ਆਲੇ-ਦੁਆਲੇ ਗੋਲ ਜੀਓਫੈਂਸ ਅਤੇ Microsoft ਦੇ ਪੱਛਮੀ ਕੈਂਪਸ ਦੇ ਆਲੇ-ਦੁਆਲੇ ਬਹੁਭੁਜ ਜੀਓਫੈਂਸ](../../../../../translated_images/pa/geofence-examples.172fbc534665769f.webp)

> 💁 ਹੋ ਸਕਦਾ ਹੈ ਤੁਸੀਂ ਜਾਣੇ ਬਿਨਾਂ ਪਹਿਲਾਂ ਹੀ ਜੀਓਫੈਂਸਾਂ ਦੀ ਵਰਤੋਂ ਕੀਤੀ ਹੋਵੇ। ਜੇ ਤੁਸੀਂ iOS Reminders ਐਪ ਜਾਂ Google Keep ਵਿੱਚ ਟਿਕਾਣੇ ਦੇ ਆਧਾਰ 'ਤੇ ਕੋਈ ਰੀਮਾਈਂਡਰ ਸੈੱਟ ਕੀਤਾ ਹੈ, ਤਾਂ ਤੁਸੀਂ ਜੀਓਫੈਂਸ ਵਰਤੀ ਹੈ। ਇਹ ਐਪਾਂ ਦਿੱਤੇ ਗਏ ਟਿਕਾਣੇ ਦੇ ਆਧਾਰ 'ਤੇ ਜੀਓਫੈਂਸ ਬਣਾਉਂਦੀਆਂ ਹਨ ਅਤੇ ਤੁਹਾਡਾ ਫ਼ੋਨ ਜੀਓਫੈਂਸ ਵਿੱਚ ਦਾਖ਼ਲ ਹੋਣ 'ਤੇ ਤੁਹਾਨੂੰ ਸੂਚਨਾ ਦਿੰਦੀਆਂ ਹਨ।

ਕਈ ਕਾਰਨ ਹਨ ਜਿਨ੍ਹਾਂ ਕਰਕੇ ਤੁਸੀਂ ਇਹ ਜਾਣਨਾ ਚਾਹੋਗੇ ਕਿ ਕੋਈ ਵਾਹਨ ਜੀਓਫੈਂਸ ਦੇ ਅੰਦਰ ਹੈ ਜਾਂ ਬਾਹਰ:

* ਸਮਾਨ ਉਤਾਰਨ ਦੀ ਤਿਆਰੀ — ਵਾਹਨ ਦੇ ਸਾਈਟ 'ਤੇ ਪਹੁੰਚਣ ਦੀ ਸੂਚਨਾ ਮਿਲਣ ਨਾਲ ਅਮਲਾ ਸਮਾਨ ਉਤਾਰਨ ਲਈ ਤਿਆਰ ਹੋ ਸਕਦਾ ਹੈ ਅਤੇ ਵਾਹਨ ਦਾ ਉਡੀਕ ਸਮਾਂ ਘੱਟ ਜਾਂਦਾ ਹੈ। ਇਸ ਨਾਲ ਡਰਾਈਵਰ ਘੱਟ ਉਡੀਕ ਸਮੇਂ ਵਿੱਚ ਇੱਕ ਦਿਨ ਵਿੱਚ ਵੱਧ ਡਿਲਿਵਰੀਆਂ ਕਰ ਸਕਦਾ ਹੈ।
* ਟੈਕਸ ਨਿਯਮਾਂ ਦੀ ਪਾਲਣਾ — ਨਿਊਜ਼ੀਲੈਂਡ ਵਰਗੇ ਕੁਝ ਦੇਸ਼ਾਂ ਵਿੱਚ ਡੀਜ਼ਲ ਵਾਹਨਾਂ ਤੋਂ ਸੜਕ ਟੈਕਸ ਲਿਆ ਜਾਂਦਾ ਹੈ, ਜੋ ਸਿਰਫ਼ ਜਨਤਕ ਸੜਕਾਂ 'ਤੇ ਚਲਾਉਂਦੇ ਸਮੇਂ ਵਾਹਨ ਦੇ ਭਾਰ ਦੇ ਆਧਾਰ 'ਤੇ ਹੁੰਦਾ ਹੈ। ਜੀਓਫੈਂਸਾਂ ਦੀ ਵਰਤੋਂ ਨਾਲ ਤੁਸੀਂ ਫਾਰਮਾਂ ਜਾਂ ਲੱਕੜ ਕੱਟਣ ਵਾਲੇ ਖੇਤਰਾਂ ਵਰਗੀਆਂ ਥਾਵਾਂ ਦੀਆਂ ਨਿੱਜੀ ਸੜਕਾਂ ਦੇ ਮੁਕਾਬਲੇ ਜਨਤਕ ਸੜਕਾਂ 'ਤੇ ਚਲਾਈ ਦੂਰੀ ਦਾ ਹਿਸਾਬ ਰੱਖ ਸਕਦੇ ਹੋ।
* ਚੋਰੀ ਦੀ ਨਿਗਰਾਨੀ — ਜੇ ਕਿਸੇ ਵਾਹਨ ਨੂੰ ਸਿਰਫ਼ ਕਿਸੇ ਖਾਸ ਖੇਤਰ, ਜਿਵੇਂ ਫਾਰਮ, ਵਿੱਚ ਰਹਿਣਾ ਚਾਹੀਦਾ ਹੋਵੇ ਅਤੇ ਉਹ ਜੀਓਫੈਂਸ ਤੋਂ ਬਾਹਰ ਚਲਾ ਜਾਵੇ, ਤਾਂ ਹੋ ਸਕਦਾ ਹੈ ਕਿ ਉਹ ਚੋਰੀ ਹੋ ਗਿਆ ਹੋਵੇ।
* ਟਿਕਾਣੇ ਸੰਬੰਧੀ ਨਿਯਮਾਂ ਦੀ ਪਾਲਣਾ — ਕੰਮ ਵਾਲੀ ਥਾਂ, ਫਾਰਮ ਜਾਂ ਫੈਕਟਰੀ ਦੇ ਕੁਝ ਹਿੱਸਿਆਂ ਵਿੱਚ ਕੁਝ ਵਾਹਨਾਂ ਦਾ ਜਾਣਾ ਮਨਾਹੀ ਹੋ ਸਕਦਾ ਹੈ। ਮਿਸਾਲ ਵਜੋਂ, ਨਕਲੀ ਖਾਦ ਅਤੇ ਕੀਟਨਾਸ਼ਕ ਲਿਜਾਣ ਵਾਲੇ ਵਾਹਨਾਂ ਨੂੰ ਜੈਵਿਕ ਉਪਜ ਵਾਲੇ ਖੇਤਾਂ ਤੋਂ ਦੂਰ ਰੱਖਣਾ। ਜੇ ਕੋਈ ਵਾਹਨ ਜੀਓਫੈਂਸ ਵਿੱਚ ਦਾਖ਼ਲ ਹੁੰਦਾ ਹੈ, ਤਾਂ ਉਹ ਨਿਯਮਾਂ ਦੀ ਪਾਲਣਾ ਨਹੀਂ ਕਰ ਰਿਹਾ ਅਤੇ ਡਰਾਈਵਰ ਨੂੰ ਸੂਚਨਾ ਦਿੱਤੀ ਜਾ ਸਕਦੀ ਹੈ।

✅ ਕੀ ਤੁਸੀਂ ਜੀਓਫੈਂਸਾਂ ਦੇ ਹੋਰ ਵਰਤੋਂ ਬਾਰੇ ਸੋਚ ਸਕਦੇ ਹੋ?

Azure Maps, ਜਿਸ ਸੇਵਾ ਦੀ ਵਰਤੋਂ ਤੁਸੀਂ ਪਿਛਲੇ ਪਾਠ ਵਿੱਚ GPS ਡਾਟਾ ਦਿਖਾਉਣ ਲਈ ਕੀਤੀ ਸੀ, ਤੁਹਾਨੂੰ ਜੀਓਫੈਂਸ ਪਰਿਭਾਸ਼ਿਤ ਕਰਨ ਅਤੇ ਫਿਰ ਇਹ ਜਾਂਚਣ ਦੀ ਸਹੂਲਤ ਦਿੰਦੀ ਹੈ ਕਿ ਕੋਈ ਬਿੰਦੂ ਜੀਓਫੈਂਸ ਦੇ ਅੰਦਰ ਹੈ ਜਾਂ ਬਾਹਰ।

## ਜੀਓਫੈਂਸ ਪਰਿਭਾਸ਼ਿਤ ਕਰਨਾ

ਜੀਓਫੈਂਸਾਂ ਨੂੰ GeoJSON ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਪਰਿਭਾਸ਼ਿਤ ਕੀਤਾ ਜਾਂਦਾ ਹੈ। ਇਹ ਉਹੀ ਫਾਰਮੈਟ ਹੈ ਜੋ ਪਿਛਲੇ ਪਾਠ ਵਿੱਚ ਨਕਸ਼ੇ 'ਤੇ ਜੋੜੇ ਗਏ ਬਿੰਦੂਆਂ ਲਈ ਵਰਤਿਆ ਗਿਆ ਸੀ। ਇਸ ਮਾਮਲੇ ਵਿੱਚ, ਇਹ `FeatureCollection` ਮੁੱਲਾਂ ਦਾ `Point` ਹੋਣ ਦੀ ਬਜਾਏ, ਇੱਕ `FeatureCollection` ਰੱਖਣ ਵਾਲਾ `Polygon`.

```json
{
   "type": "FeatureCollection",
   "features": [
     {
       "type": "Feature",
       "geometry": {
         "type": "Polygon",
         "coordinates": [
           [
             [
               -122.13393688201903,
               47.63829579223815
             ],
             [
               -122.13389128446579,
               47.63782047131512
             ],
             [
               -122.13240802288054,
               47.63783312249837
             ],
             [
               -122.13238388299942,
               47.63829037035086
             ],
             [
               -122.13393688201903,
               47.63829579223815
             ]
           ]
         ]
       },
       "properties": {
         "geometryId": "1"
       }
     }
   ]
}
```

ਬਹੁਭੁਜ ਦੇ ਹਰ ਬਿੰਦੂ ਨੂੰ ਇੱਕ ਐਰੇ ਵਿੱਚ ਲੰਬਕਾਰ ਅਤੇ ਅਕਸ਼ਾਂਸ਼ ਦੀ ਜੋੜੀ ਵਜੋਂ ਪਰਿਭਾਸ਼ਿਤ ਕੀਤਾ ਜਾਂਦਾ ਹੈ, ਅਤੇ ਇਹ ਬਿੰਦੂ ਇੱਕ ਹੋਰ ਐਰੇ ਵਿੱਚ ਹੁੰਦੇ ਹਨ ਜਿਸਨੂੰ `coordinates`ਵਜੋਂ ਸੈੱਟ ਕੀਤਾ ਜਾਂਦਾ ਹੈ। ਪਿਛਲੇ ਪਾਠ ਵਿੱਚ ਇੱਕ `Point` ਵਿੱਚ, `coordinates` ਅਕਸ਼ਾਂਸ਼ ਅਤੇ ਲੰਬਕਾਰ ਦੇ 2 ਮੁੱਲਾਂ ਵਾਲਾ ਐਰੇ ਸੀ, ਜੋ ਇੱਕ `Polygon` ਲਈ ਸੀ; ਇਸ ਵਿੱਚ ਲੰਬਕਾਰ ਅਤੇ ਅਕਸ਼ਾਂਸ਼ ਦੇ 2 ਮੁੱਲਾਂ ਵਾਲੇ ਐਰੇਆਂ ਦਾ ਇੱਕ ਐਰੇ ਹੁੰਦਾ ਹੈ।

> 💁 ਯਾਦ ਰੱਖੋ, GeoJSON ਬਿੰਦੂਆਂ ਲਈ `longitude, latitude` ਦੀ ਵਰਤੋਂ ਕਰਦਾ ਹੈ, ਨਾ ਕਿ `latitude, longitude`

ਬਹੁਭੁਜ ਦੇ ਕੋਆਰਡੀਨੇਟਾਂ ਵਾਲੇ ਐਰੇ ਵਿੱਚ ਹਮੇਸ਼ਾ ਬਹੁਭੁਜ ਦੇ ਬਿੰਦੂਆਂ ਦੀ ਗਿਣਤੀ ਨਾਲੋਂ 1 ਐਂਟਰੀ ਵੱਧ ਹੁੰਦੀ ਹੈ। ਆਖ਼ਰੀ ਐਂਟਰੀ ਪਹਿਲੀ ਐਂਟਰੀ ਦੇ ਬਰਾਬਰ ਹੁੰਦੀ ਹੈ, ਜਿਸ ਨਾਲ ਬਹੁਭੁਜ ਬੰਦ ਹੋ ਜਾਂਦਾ ਹੈ। ਉਦਾਹਰਨ ਲਈ, ਆਇਤ ਲਈ 5 ਬਿੰਦੂ ਹੋਣਗੇ।

![ਕੋਆਰਡੀਨੇਟਾਂ ਵਾਲਾ ਇੱਕ ਆਇਤ](../../../../../translated_images/pa/polygon-points.302193da381cb415.webp)

ਉੱਪਰ ਦਿੱਤੀ ਤਸਵੀਰ ਵਿੱਚ ਇੱਕ ਆਇਤ ਹੈ। ਬਹੁਭੁਜ ਦੇ ਕੋਆਰਡੀਨੇਟ ਉੱਪਰਲੇ ਖੱਬੇ ਕੋਨੇ 47,-122 ਤੋਂ ਸ਼ੁਰੂ ਹੁੰਦੇ ਹਨ, ਫਿਰ ਸੱਜੇ ਵੱਲ 47,-121 ਤੱਕ ਜਾਂਦੇ ਹਨ, ਫਿਰ ਹੇਠਾਂ 46,-121 ਤੱਕ, ਫਿਰ ਸੱਜੇ ਵੱਲ 46,-122 ਤੱਕ ਅਤੇ ਫਿਰ ਵਾਪਸ ਉੱਪਰ ਸ਼ੁਰੂਆਤੀ ਬਿੰਦੂ 47,-122 'ਤੇ ਆ ਜਾਂਦੇ ਹਨ। ਇਸ ਤਰ੍ਹਾਂ ਬਹੁਭੁਜ ਦੇ 5 ਬਿੰਦੂ ਬਣਦੇ ਹਨ—ਉੱਪਰਲਾ ਖੱਬਾ, ਉੱਪਰਲਾ ਸੱਜਾ, ਹੇਠਲਾ ਸੱਜਾ, ਹੇਠਲਾ ਖੱਬਾ ਅਤੇ ਫਿਰ ਇਸਨੂੰ ਬੰਦ ਕਰਨ ਲਈ ਉੱਪਰਲਾ ਖੱਬਾ।

✅ ਆਪਣੇ ਘਰ ਜਾਂ ਸਕੂਲ ਦੇ ਆਲੇ-ਦੁਆਲੇ GeoJSON ਬਹੁਭੁਜ ਬਣਾਉਣ ਦੀ ਕੋਸ਼ਿਸ਼ ਕਰੋ। ਇਸ ਵਰਗੇ ਟੂਲ ਦੀ ਵਰਤੋਂ ਕਰੋ: [GeoJSON.io](https://geojson.io/).

### ਕੰਮ — ਜੀਓਫੈਂਸ ਪਰਿਭਾਸ਼ਿਤ ਕਰੋ

Azure Maps ਵਿੱਚ ਜੀਓਫੈਂਸ ਦੀ ਵਰਤੋਂ ਕਰਨ ਲਈ, ਪਹਿਲਾਂ ਇਸਨੂੰ ਤੁਹਾਡੇ Azure Maps ਖਾਤੇ 'ਤੇ ਅੱਪਲੋਡ ਕਰਨਾ ਪਵੇਗਾ। ਅੱਪਲੋਡ ਹੋਣ ਤੋਂ ਬਾਅਦ ਤੁਹਾਨੂੰ ਇੱਕ ਵਿਲੱਖਣ ID ਮਿਲੇਗੀ, ਜਿਸ ਦੀ ਵਰਤੋਂ ਤੁਸੀਂ ਜੀਓਫੈਂਸ ਦੇ ਮੁਕਾਬਲੇ ਕਿਸੇ ਬਿੰਦੂ ਦੀ ਜਾਂਚ ਕਰਨ ਲਈ ਕਰ ਸਕਦੇ ਹੋ। Azure Maps 'ਤੇ ਜੀਓਫੈਂਸ ਅੱਪਲੋਡ ਕਰਨ ਲਈ ਤੁਹਾਨੂੰ maps ਵੈੱਬ API ਦੀ ਵਰਤੋਂ ਕਰਨੀ ਪਵੇਗੀ। ਤੁਸੀਂ Azure Maps ਵੈੱਬ API ਨੂੰ ਇੱਕ ਟੂਲ ਰਾਹੀਂ ਕਾਲ ਕਰ ਸਕਦੇ ਹੋ ਜਿਸਨੂੰ [curl](https://curl.se).

> 🎓 Curl ਵੈੱਬ ਐਂਡਪੌਇੰਟਾਂ ਨੂੰ ਬੇਨਤੀਆਂ ਭੇਜਣ ਲਈ ਕਮਾਂਡ-ਲਾਈਨ ਟੂਲ ਹੈ

1. ਜੇ ਤੁਸੀਂ Linux, macOS ਜਾਂ Windows 10 ਦਾ ਨਵਾਂ ਵਰਜਨ ਵਰਤ ਰਹੇ ਹੋ, ਤਾਂ ਸੰਭਵ ਹੈ ਕਿ curl ਪਹਿਲਾਂ ਹੀ ਇੰਸਟਾਲ ਹੋਵੇ। ਜਾਂਚ ਕਰਨ ਲਈ ਆਪਣੇ ਟਰਮੀਨਲ ਜਾਂ ਕਮਾਂਡ ਲਾਈਨ ਵਿੱਚ ਇਹ ਚਲਾਓ:

    ```sh
    curl --version
    ```

    ਜੇ ਤੁਹਾਨੂੰ curl ਦੇ ਵਰਜਨ ਦੀ ਜਾਣਕਾਰੀ ਨਹੀਂ ਦਿਸਦੀ, ਤਾਂ ਤੁਹਾਨੂੰ ਇਸਨੂੰ ਇੱਥੋਂ ਇੰਸਟਾਲ ਕਰਨਾ ਪਵੇਗਾ: [curl ਡਾਊਨਲੋਡ ਪੰਨਾ](https://curl.se/download.html).

    > 💁 If you are experienced with Postman, then you can use that instead if you prefer.

1. ਇੱਕ ਬਹੁਭੁਜ ਵਾਲੀ GeoJSON ਫ਼ਾਈਲ ਬਣਾਓ। ਤੁਸੀਂ ਇਸਦੀ ਜਾਂਚ ਆਪਣੇ GPS ਸੈਂਸਰ ਨਾਲ ਕਰੋਗੇ, ਇਸ ਲਈ ਆਪਣੇ ਮੌਜੂਦਾ ਟਿਕਾਣੇ ਦੇ ਆਲੇ-ਦੁਆਲੇ ਇੱਕ ਬਹੁਭੁਜ ਬਣਾਓ। ਤੁਸੀਂ ਉੱਪਰ ਦਿੱਤੀ GeoJSON ਉਦਾਹਰਨ ਨੂੰ ਸੋਧ ਕੇ ਖ਼ੁਦ ਬਣਾ ਸਕਦੇ ਹੋ ਜਾਂ ਇਸ ਵਰਗੇ ਟੂਲ ਦੀ ਵਰਤੋਂ ਕਰ ਸਕਦੇ ਹੋ: [GeoJSON.io](https://geojson.io/).

    GeoJSON ਵਿੱਚ ਇਹ ਸ਼ਾਮਲ ਹੋਣਾ ਲਾਜ਼ਮੀ ਹੈ: `FeatureCollection`, ਜਿਸ ਵਿੱਚ ਇੱਕ `Feature` ਦੇ ਨਾਲ `geometry` ਕਿਸਮ `Polygon`.

    ਤੁਹਾਨੂੰ **ਲਾਜ਼ਮੀ ਤੌਰ 'ਤੇ** ਇੱਕ `properties` ਐਲੀਮੈਂਟ ਦੇ ਉਸੇ ਪੱਧਰ 'ਤੇ `geometry` ਐਲੀਮੈਂਟ ਵੀ ਜੋੜਨਾ ਪਵੇਗਾ, ਅਤੇ ਇਸ ਵਿੱਚ ਇੱਕ `geometryId`:

    ```json
    "properties": {
        "geometryId": "1"
    }
    ```

    ਜੇ ਤੁਸੀਂ [GeoJSON.io](https://geojson.io/)ਦੀ ਵਰਤੋਂ ਕਰਦੇ ਹੋ, ਤਾਂ ਤੁਹਾਨੂੰ ਇਸ ਆਈਟਮ ਨੂੰ ਖਾਲੀ `properties` ਐਲੀਮੈਂਟ ਵਿੱਚ ਹੱਥੀਂ ਜੋੜਨਾ ਪਵੇਗਾ—ਜਾਂ ਤਾਂ JSON ਫ਼ਾਈਲ ਡਾਊਨਲੋਡ ਕਰਨ ਤੋਂ ਬਾਅਦ, ਜਾਂ ਐਪ ਦੇ JSON ਐਡੀਟਰ ਵਿੱਚ।

    This `geometryId` must be unique in this file. You can upload multiple geofences as multiple `Features` in the `FeatureCollection` in the same GeoJSON file, as long as each one has a different `geometryId`. Polygons can have the same `geometryId` if they are uploaded from a different file at a different time.

1. ਇਸ ਫ਼ਾਈਲ ਨੂੰ ਇਸ ਨਾਮ ਨਾਲ ਸੰਭਾਲੋ: `geofence.json`ਅਤੇ ਆਪਣੇ ਟਰਮੀਨਲ ਜਾਂ ਕਨਸੋਲ ਵਿੱਚ ਉਸ ਟਿਕਾਣੇ 'ਤੇ ਜਾਓ ਜਿੱਥੇ ਇਹ ਸੰਭਾਲੀ ਗਈ ਹੈ।

1. GeoFence ਬਣਾਉਣ ਲਈ ਹੇਠਾਂ ਦਿੱਤੀ curl ਕਮਾਂਡ ਚਲਾਓ:

    ```sh
    curl --request POST 'https://atlas.microsoft.com/mapData/upload?api-version=1.0&dataFormat=geojson&subscription-key=<subscription_key>' \
         --header 'Content-Type: application/json' \
         --include \
         --data @geofence.json
    ```

    ਬਦਲੋ `<subscription_key>` URL ਵਿੱਚ ਇਸਨੂੰ ਆਪਣੇ Azure Maps ਖਾਤੇ ਦੀ API ਕੁੰਜੀ ਨਾਲ।

    The URL is used to upload map data via the `https://atlas.microsoft.com/mapData/upload` API. The call includes an `api-version` parameter to specify which Azure Maps API to use, this is to allow the API to change over time but maintain backwards compatibility. The data format that is uploaded is set to `geojson`.

    This will run the POST request to the upload API and return a list of response headers which includes a header called `location`

    ```output
    content-type: application/json
    location: https://us.atlas.microsoft.com/mapData/operations/1560ced6-3a80-46f2-84b2-5b1531820eab?api-version=1.0
    x-ms-azuremaps-region: West US 2
    x-content-type-options: nosniff
    strict-transport-security: max-age=31536000; includeSubDomains
    x-cache: CONFIG_NOCACHE
    date: Sat, 22 May 2021 21:34:57 GMT
    content-length: 0
    ```

    > 🎓 ਵੈੱਬ ਐਂਡਪੌਇੰਟ ਨੂੰ ਕਾਲ ਕਰਦੇ ਸਮੇਂ, ਤੁਸੀਂ ਕਾਲ ਵਿੱਚ ਪੈਰਾਮੀਟਰ ਇਸ ਤਰ੍ਹਾਂ ਜੋੜ ਸਕਦੇ ਹੋ ਕਿ ਇੱਕ `?` ਦੇ ਬਾਅਦ ਕੁੰਜੀ-ਮੁੱਲ ਜੋੜੇ `key=value`ਆਉਣ, ਅਤੇ ਕੁੰਜੀ-ਮੁੱਲ ਜੋੜਿਆਂ ਨੂੰ ਇੱਕ `&`.

1. Azure Maps ਇਸਨੂੰ ਤੁਰੰਤ ਪ੍ਰੋਸੈਸ ਨਹੀਂ ਕਰਦਾ, ਇਸ ਲਈ ਤੁਹਾਨੂੰ `location` ਹੈਡਰ ਵਿੱਚ ਦਿੱਤੇ URL ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਜਾਂਚਣਾ ਪਵੇਗਾ ਕਿ ਅੱਪਲੋਡ ਬੇਨਤੀ ਪੂਰੀ ਹੋਈ ਹੈ ਜਾਂ ਨਹੀਂ। ਸਥਿਤੀ ਵੇਖਣ ਲਈ ਇਸ ਟਿਕਾਣੇ 'ਤੇ GET ਬੇਨਤੀ ਭੇਜੋ। ਤੁਹਾਨੂੰ ਆਪਣੀ ਸਬਸਕ੍ਰਿਪਸ਼ਨ ਕੁੰਜੀ ਇਸਦੇ ਅੰਤ ਵਿੱਚ ਜੋੜਨੀ ਪਵੇਗੀ `location` URL ਵਿੱਚ `&subscription-key=<subscription_key>` ਦੇ ਅੰਤ 'ਤੇ ਜੋੜ ਕੇ, ਅਤੇ `<subscription_key>` ਨੂੰ ਆਪਣੇ Azure Maps ਖਾਤੇ ਦੀ API ਕੁੰਜੀ ਨਾਲ ਬਦਲ ਕੇ। ਹੇਠਾਂ ਦਿੱਤੀ ਕਮਾਂਡ ਚਲਾਓ:

    ```sh
    curl --request GET '<location>&subscription-key=<subscription_key>'
    ```

    ਬਦਲੋ `<location>` ਨੂੰ `location` ਹੈਡਰ ਦੇ ਮੁੱਲ ਨਾਲ, ਅਤੇ `<subscription_key>` ਨੂੰ ਆਪਣੇ Azure Maps ਖਾਤੇ ਦੀ API ਕੁੰਜੀ ਨਾਲ।

1. ਜਵਾਬ ਵਿੱਚ `status` ਦਾ ਮੁੱਲ ਜਾਂਚੋ। ਜੇ ਇਹ `Succeeded`ਨਹੀਂ ਹੈ, ਤਾਂ ਇੱਕ ਮਿੰਟ ਉਡੀਕੋ ਅਤੇ ਫਿਰ ਕੋਸ਼ਿਸ਼ ਕਰੋ।

1. ਜਦੋਂ ਸਥਿਤੀ `Succeeded`ਵਜੋਂ ਆ ਜਾਵੇ, ਤਾਂ ਜਵਾਬ ਵਿੱਚੋਂ `resourceLocation` ਵੇਖੋ। ਇਸ ਵਿੱਚ ਵਿਲੱਖਣ ID ਬਾਰੇ ਵੇਰਵੇ ਹਨ (ਜਿਸਨੂੰ UDID ਵੀ ਕਿਹਾ ਜਾਂਦਾ ਹੈ) GeoJSON ਆਬਜੈਕਟ ਲਈ। UDID ਦਾ ਮੁੱਲ `metadata/`ਤੋਂ ਬਾਅਦ ਆਉਂਦਾ ਹੈ, ਅਤੇ ਇਸ ਵਿੱਚ `api-version`ਸ਼ਾਮਲ ਨਹੀਂ ਹੁੰਦਾ। ਉਦਾਹਰਨ ਲਈ, ਜੇ `resourceLocation` ਇਹ ਸੀ:

    ```json
    {
      "resourceLocation": "https://us.atlas.microsoft.com/mapData/metadata/7c3776eb-da87-4c52-ae83-caadf980323a?api-version=1.0"
    }
    ```

    ਤਾਂ UDID ਇਹ ਹੋਵੇਗੀ: `7c3776eb-da87-4c52-ae83-caadf980323a`.

    Keep a copy of this UDID as you will need it to test the geofence.

## ਜੀਓਫੈਂਸ ਦੇ ਮੁਕਾਬਲੇ ਬਿੰਦੂਆਂ ਦੀ ਜਾਂਚ ਕਰੋ

ਬਹੁਭੁਜ Azure Maps 'ਤੇ ਅੱਪਲੋਡ ਹੋਣ ਤੋਂ ਬਾਅਦ, ਤੁਸੀਂ ਜਾਂਚ ਸਕਦੇ ਹੋ ਕਿ ਕੋਈ ਬਿੰਦੂ ਜੀਓਫੈਂਸ ਦੇ ਅੰਦਰ ਹੈ ਜਾਂ ਬਾਹਰ। ਇਸ ਲਈ ਤੁਸੀਂ ਵੈੱਬ API ਨੂੰ ਬੇਨਤੀ ਭੇਜਦੇ ਹੋ ਅਤੇ ਉਸ ਵਿੱਚ ਜੀਓਫੈਂਸ ਦੀ UDID ਦੇ ਨਾਲ ਜਾਂਚੇ ਜਾਣ ਵਾਲੇ ਬਿੰਦੂ ਦਾ ਅਕਸ਼ਾਂਸ਼ ਅਤੇ ਲੰਬਕਾਰ ਦਿੰਦੇ ਹੋ।

ਜਿਸਨੂੰ `searchBuffer`ਕਿਹਾ ਜਾਂਦਾ ਹੈ, ਉਹ ਮੁੱਲ ਵੀ ਇਸ ਬੇਨਤੀ ਨਾਲ ਭੇਜ ਸਕਦੇ ਹੋ। ਇਹ Maps API ਨੂੰ ਦੱਸਦਾ ਹੈ ਕਿ ਨਤੀਜੇ ਕਿੰਨੀ ਸ਼ੁੱਧਤਾ ਨਾਲ ਵਾਪਸ ਕਰਨੇ ਹਨ। ਇਸਦੀ ਲੋੜ ਇਸ ਕਰਕੇ ਹੈ ਕਿ GPS ਪੂਰੀ ਤਰ੍ਹਾਂ ਸ਼ੁੱਧ ਨਹੀਂ ਹੁੰਦਾ ਅਤੇ ਕਈ ਵਾਰ ਟਿਕਾਣੇ ਮੀਟਰਾਂ ਦੇ ਫ਼ਰਕ ਨਾਲ ਦਰਜ ਹੋ ਸਕਦੇ ਹਨ। ਖੋਜ ਬਫ਼ਰ ਦੀ ਮੂਲ ਸੈਟਿੰਗ 50m ਹੈ, ਪਰ ਤੁਸੀਂ 0m ਤੋਂ 500m ਤੱਕ ਦੇ ਮੁੱਲ ਸੈੱਟ ਕਰ ਸਕਦੇ ਹੋ।

ਜਦੋਂ API ਕਾਲ ਦੇ ਨਤੀਜੇ ਵਾਪਸ ਆਉਂਦੇ ਹਨ, ਤਾਂ ਨਤੀਜੇ ਦਾ ਇੱਕ ਹਿੱਸਾ `distance` ਹੁੰਦਾ ਹੈ, ਜੋ ਜੀਓਫੈਂਸ ਦੇ ਕਿਨਾਰੇ 'ਤੇ ਸਭ ਤੋਂ ਨੇੜਲੇ ਬਿੰਦੂ ਤੱਕ ਦੀ ਦੂਰੀ ਦੱਸਦਾ ਹੈ। ਬਿੰਦੂ ਜੀਓਫੈਂਸ ਤੋਂ ਬਾਹਰ ਹੋਵੇ ਤਾਂ ਮੁੱਲ ਸਕਾਰਾਤਮਕ ਅਤੇ ਅੰਦਰ ਹੋਵੇ ਤਾਂ ਨਕਾਰਾਤਮਕ ਹੁੰਦਾ ਹੈ। ਜੇ ਇਹ ਦੂਰੀ ਖੋਜ ਬਫ਼ਰ ਤੋਂ ਘੱਟ ਹੋਵੇ, ਤਾਂ ਅਸਲ ਦੂਰੀ ਮੀਟਰਾਂ ਵਿੱਚ ਵਾਪਸ ਮਿਲਦੀ ਹੈ; ਨਹੀਂ ਤਾਂ ਮੁੱਲ 999 ਜਾਂ -999 ਹੁੰਦਾ ਹੈ। 999 ਦਾ ਮਤਲਬ ਹੈ ਕਿ ਬਿੰਦੂ ਖੋਜ ਬਫ਼ਰ ਤੋਂ ਵੱਧ ਦੂਰੀ 'ਤੇ ਜੀਓਫੈਂਸ ਤੋਂ ਬਾਹਰ ਹੈ, ਅਤੇ -999 ਦਾ ਮਤਲਬ ਹੈ ਕਿ ਇਹ ਖੋਜ ਬਫ਼ਰ ਤੋਂ ਵੱਧ ਦੂਰੀ 'ਤੇ ਜੀਓਫੈਂਸ ਦੇ ਅੰਦਰ ਹੈ।

![ਅੰਦਰਲੇ ਹਿੱਸੇ ਦੇ ਆਲੇ-ਦੁਆਲੇ 50m ਖੋਜ ਬਫ਼ਰ ਵਾਲਾ ਜੀਓਫੈਂਸ](../../../../../translated_images/pa/search-buffer-and-distance.e6a79af3898183c7.webp)

ਉੱਪਰ ਦਿੱਤੀ ਤਸਵੀਰ ਵਿੱਚ, ਜੀਓਫੈਂਸ ਦਾ ਖੋਜ ਬਫ਼ਰ 50m ਹੈ।

* ਜੀਓਫੈਂਸ ਦੇ ਕੇਂਦਰ ਵਿੱਚ, ਖੋਜ ਬਫ਼ਰ ਤੋਂ ਕਾਫ਼ੀ ਅੰਦਰਲੇ ਬਿੰਦੂ ਦੀ ਦੂਰੀ **-999**
* ਖੋਜ ਬਫ਼ਰ ਤੋਂ ਕਾਫ਼ੀ ਬਾਹਰਲੇ ਬਿੰਦੂ ਦੀ ਦੂਰੀ **999**
* ਜੀਓਫੈਂਸ ਦੇ ਅੰਦਰ ਅਤੇ ਖੋਜ ਬਫ਼ਰ ਵਿੱਚ, ਜੀਓਫੈਂਸ ਤੋਂ 6m ਦੂਰ ਬਿੰਦੂ ਦੀ ਦੂਰੀ **6m**
* ਜੀਓਫੈਂਸ ਤੋਂ ਬਾਹਰ ਪਰ ਖੋਜ ਬਫ਼ਰ ਦੇ ਅੰਦਰ, ਜੀਓਫੈਂਸ ਤੋਂ 39m ਦੂਰ ਬਿੰਦੂ ਦੀ ਦੂਰੀ **39m**

ਜੀਓਫੈਂਸ ਦੇ ਕਿਨਾਰੇ ਤੱਕ ਦੀ ਦੂਰੀ ਜਾਣਨੀ ਅਤੇ ਵਾਹਨ ਦੇ ਟਿਕਾਣੇ ਦੇ ਆਧਾਰ 'ਤੇ ਫ਼ੈਸਲੇ ਕਰਦੇ ਸਮੇਂ ਇਸਨੂੰ ਹੋਰ ਜਾਣਕਾਰੀ, ਜਿਵੇਂ ਕਿ GPS ਦੀਆਂ ਹੋਰ ਰੀਡਿੰਗਾਂ, ਗਤੀ ਅਤੇ ਸੜਕਾਂ ਦੇ ਡਾਟਾ ਨਾਲ ਮਿਲਾ ਕੇ ਵਰਤਣਾ ਮਹੱਤਵਪੂਰਨ ਹੈ।

ਉਦਾਹਰਨ ਲਈ, ਕਲਪਨਾ ਕਰੋ ਕਿ GPS ਰੀਡਿੰਗਾਂ ਦਿਖਾਉਂਦੀਆਂ ਹਨ ਕਿ ਵਾਹਨ ਉਸ ਸੜਕ 'ਤੇ ਚੱਲ ਰਿਹਾ ਸੀ ਜੋ ਜੀਓਫੈਂਸ ਦੇ ਨਾਲ-ਨਾਲ ਲੰਘਦੀ ਹੈ। ਜੇ GPS ਦਾ ਇੱਕ ਮੁੱਲ ਗ਼ਲਤ ਹੋਵੇ ਅਤੇ ਵਾਹਨ ਨੂੰ ਜੀਓਫੈਂਸ ਦੇ ਅੰਦਰ ਦਿਖਾਏ, ਭਾਵੇਂ ਉੱਥੇ ਵਾਹਨ ਲਈ ਕੋਈ ਰਸਤਾ ਨਾ ਹੋਵੇ, ਤਾਂ ਉਸਨੂੰ ਨਜ਼ਰਅੰਦਾਜ਼ ਕੀਤਾ ਜਾ ਸਕਦਾ ਹੈ।

![GPS ਟ੍ਰੇਲ, ਜਿਸ ਵਿੱਚ ਵਾਹਨ 520 ਉੱਤੇ Microsoft ਕੈਂਪਸ ਤੋਂ ਲੰਘਦਾ ਦਿਖਾਇਆ ਗਿਆ ਹੈ। ਸੜਕ ਦੇ ਨਾਲ GPS ਰੀਡਿੰਗਾਂ ਹਨ, ਸਿਵਾਏ ਇੱਕ ਰੀਡਿੰਗ ਦੇ ਜੋ ਕੈਂਪਸ ਦੇ ਅੰਦਰ ਇੱਕ geofence ਵਿੱਚ ਹੈ](../../../../../translated_images/pa/geofence-crossing-inaccurate-gps.6a3ed911202ad9ca.webp)

ਉੱਪਰ ਦਿੱਤੀ ਤਸਵੀਰ ਵਿੱਚ Microsoft ਕੈਂਪਸ ਦੇ ਇੱਕ ਹਿੱਸੇ ਉੱਤੇ geofence ਹੈ। ਲਾਲ ਲਾਈਨ 520 ਉੱਤੇ ਚੱਲ ਰਹੇ ਟਰੱਕ ਨੂੰ ਦਿਖਾਉਂਦੀ ਹੈ, ਅਤੇ ਚੱਕਰ GPS ਰੀਡਿੰਗਾਂ ਦਿਖਾਉਂਦੇ ਹਨ। ਇਨ੍ਹਾਂ ਵਿੱਚੋਂ ਜ਼ਿਆਦਾਤਰ ਸਹੀ ਹਨ ਅਤੇ 520 ਦੇ ਨਾਲ ਹਨ, ਪਰ ਇੱਕ ਗਲਤ ਰੀਡਿੰਗ geofence ਦੇ ਅੰਦਰ ਹੈ। ਇਹ ਰੀਡਿੰਗ ਸਹੀ ਹੋ ਹੀ ਨਹੀਂ ਸਕਦੀ—ਟਰੱਕ ਲਈ 520 ਤੋਂ ਅਚਾਨਕ ਕੈਂਪਸ ਵੱਲ ਮੁੜਨ ਅਤੇ ਫਿਰ ਵਾਪਸ 520 ਉੱਤੇ ਆਉਣ ਲਈ ਕੋਈ ਸੜਕ ਨਹੀਂ ਹੈ। ਇਸ geofence ਦੀ ਜਾਂਚ ਕਰਨ ਵਾਲੇ ਕੋਡ ਨੂੰ geofence ਟੈਸਟ ਦੇ ਨਤੀਜਿਆਂ ਉੱਤੇ ਕਾਰਵਾਈ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ ਪਿਛਲੀਆਂ ਰੀਡਿੰਗਾਂ ਨੂੰ ਧਿਆਨ ਵਿੱਚ ਰੱਖਣਾ ਪਵੇਗਾ।

✅ ਇਹ ਜਾਂਚਣ ਲਈ ਤੁਹਾਨੂੰ ਕਿਹੜੇ ਵਾਧੂ ਡੇਟਾ ਦੀ ਲੋੜ ਹੋਵੇਗੀ ਕਿ GPS ਰੀਡਿੰਗ ਨੂੰ ਸਹੀ ਮੰਨਿਆ ਜਾ ਸਕਦਾ ਹੈ ਜਾਂ ਨਹੀਂ?

### ਕੰਮ - geofence ਦੇ ਮੁਕਾਬਲੇ ਬਿੰਦੂਆਂ ਦੀ ਜਾਂਚ ਕਰੋ

1. ਵੈੱਬ API ਕਵੇਰੀ ਲਈ URL ਬਣਾਉਣ ਨਾਲ ਸ਼ੁਰੂ ਕਰੋ। ਇਸਦਾ ਫਾਰਮੈਟ ਇਹ ਹੈ:

    ```output
    https://atlas.microsoft.com/spatial/geofence/json?api-version=1.0&deviceId=gps-sensor&subscription-key=<subscription-key>&udid=<UDID>&lat=<lat>&lon=<lon>
    ```

    ਇਸ ਦੀ ਥਾਂ `<subscription_key>` ਆਪਣੇ Azure Maps ਖਾਤੇ ਦੀ API ਕੁੰਜੀ ਪਾਓ।

    Replace `<UDID>` with the UDID of the geofence from the previous task.

    Replace `<lat>` and `<lon>` with the latitude and longitude that you want to test.

    This URL uses the `https://atlas.microsoft.com/spatial/geofence/json` API to query a geofence defined using GeoJSON. It targets the `1.0` api version. The `deviceId` parameter is required and should be the name of the device the latitude and longitude comes from.

    The default search buffer is 50m, and you can change this by passing an additional parameter of `searchBuffer=<distance>`, setting `<distance>` to the search buffer distance in meters, form 0 to 500.

1. ਇਸ URL ਲਈ GET ਬੇਨਤੀ ਭੇਜਣ ਵਾਸਤੇ curl ਵਰਤੋ:

    ```sh
    curl --request GET '<URL>'
    ```

    > 💁 ਜੇ ਤੁਹਾਨੂੰ ਜਵਾਬ ਕੋਡ `BadRequest`ਮਿਲਦਾ ਹੈ, ਅਤੇ ਗਲਤੀ ਇਹ ਹੈ:
    >
    > ```output
    > Invalid GeoJSON: All feature properties should contain a geometryId, which is used for identifying the geofence.
    > ```
    >
    > ਤਾਂ ਤੁਹਾਡੇ GeoJSON ਵਿੱਚ `properties` ਸੈਕਸ਼ਨ ਨਹੀਂ ਹੈ, ਜਿਸ ਵਿੱਚ `geometryId`ਹੈ। ਤੁਹਾਨੂੰ ਆਪਣਾ GeoJSON ਠੀਕ ਕਰਨਾ ਪਵੇਗਾ, ਫਿਰ ਉੱਪਰ ਦਿੱਤੇ ਕਦਮ ਦੁਹਰਾ ਕੇ ਇਸਨੂੰ ਮੁੜ ਅੱਪਲੋਡ ਕਰੋ ਅਤੇ ਨਵਾਂ UDID ਪ੍ਰਾਪਤ ਕਰੋ।

1. ਜਵਾਬ ਵਿੱਚ `geometries`ਦੀ ਇੱਕ ਸੂਚੀ ਹੋਵੇਗੀ—GeoJSON ਵਿੱਚ ਪਰਿਭਾਸ਼ਿਤ ਹਰ ਪੋਲੀਗਨ ਲਈ ਇੱਕ। ਹਰ geometry ਵਿੱਚ ਦਿਲਚਸਪੀ ਵਾਲੇ 3 ਖੇਤਰ ਹਨ, `distance`, `nearestLat` ਅਤੇ `nearestLon`.

    ```output
    {
        "geometries": [
            {
                "deviceId": "gps-sensor",
                "udId": "7c3776eb-da87-4c52-ae83-caadf980323a",
                "geometryId": "1",
                "distance": 999.0,
                "nearestLat": 47.645875,
                "nearestLon": -122.142713
            }
        ],
        "expiredGeofenceGeometryId": [],
        "invalidPeriodGeofenceGeometryId": []
    }
    ```

    * `nearestLat` ਅਤੇ `nearestLon` ਉਸ ਬਿੰਦੂ ਦੇ ਅਕਸ਼ਾਂਸ਼ ਅਤੇ ਦੇਸ਼ਾਂਤਰ ਹਨ ਜੋ ਜਾਂਚੀ ਜਾ ਰਹੀ ਥਾਂ ਦੇ ਸਭ ਤੋਂ ਨੇੜੇ, geofence ਦੇ ਕਿਨਾਰੇ ਉੱਤੇ ਹੈ।

    * `distance` is the distance from the location being tested to the closest point on the edge of the geofence. Negative numbers mean inside the geofence, positive outside. This value will be less than 50 (the default search buffer), or 999.

1. ਇਸਨੂੰ geofence ਦੇ ਅੰਦਰ ਅਤੇ ਬਾਹਰ ਵਾਲੀਆਂ ਥਾਵਾਂ ਨਾਲ ਕਈ ਵਾਰ ਦੁਹਰਾਓ।

## serverless ਕੋਡ ਤੋਂ geofence ਵਰਤੋ

ਹੁਣ ਤੁਸੀਂ ਆਪਣੀ Functions ਐਪ ਵਿੱਚ ਨਵਾਂ trigger ਜੋੜ ਸਕਦੇ ਹੋ, ਜੋ IoT Hub ਦੇ GPS ਇਵੈਂਟ ਡੇਟਾ ਦੀ geofence ਨਾਲ ਜਾਂਚ ਕਰੇਗਾ।

### Consumer groups

ਜਿਵੇਂ ਤੁਹਾਨੂੰ ਪਿਛਲੇ ਪਾਠਾਂ ਤੋਂ ਯਾਦ ਹੋਵੇਗਾ, IoT Hub ਤੁਹਾਨੂੰ ਉਹ ਇਵੈਂਟ ਮੁੜ ਚਲਾਉਣ ਦਿੰਦਾ ਹੈ ਜੋ ਹੱਬ ਨੇ ਪ੍ਰਾਪਤ ਤਾਂ ਕੀਤੇ ਹੋਣ ਪਰ ਪ੍ਰੋਸੈਸ ਨਾ ਕੀਤੇ ਹੋਣ। ਪਰ ਜੇ ਕਈ triggers ਜੁੜ ਜਾਣ ਤਾਂ ਕੀ ਹੋਵੇਗਾ? ਇਸਨੂੰ ਕਿਵੇਂ ਪਤਾ ਲੱਗੇਗਾ ਕਿ ਕਿਹੜੇ trigger ਨੇ ਕਿਹੜੇ ਇਵੈਂਟ ਪ੍ਰੋਸੈਸ ਕੀਤੇ ਹਨ?

ਜਵਾਬ ਹੈ ਕਿ ਇਹ ਨਹੀਂ ਕਰ ਸਕਦਾ! ਇਸ ਦੀ ਬਜਾਏ, ਤੁਸੀਂ ਇਵੈਂਟ ਪੜ੍ਹਨ ਲਈ ਕਈ ਵੱਖਰੇ ਕਨੈਕਸ਼ਨ ਪਰਿਭਾਸ਼ਿਤ ਕਰ ਸਕਦੇ ਹੋ, ਅਤੇ ਹਰ ਇੱਕ ਨਾ ਪੜ੍ਹੇ ਸੁਨੇਹਿਆਂ ਨੂੰ ਮੁੜ ਚਲਾਉਣ ਦਾ ਪ੍ਰਬੰਧ ਕਰ ਸਕਦਾ ਹੈ। ਇਨ੍ਹਾਂ ਨੂੰ ਕਿਹਾ ਜਾਂਦਾ ਹੈ *consumer groups*. ਜਦੋਂ ਤੁਸੀਂ endpoint ਨਾਲ ਕਨੈਕਟ ਕਰਦੇ ਹੋ, ਤਾਂ ਤੁਸੀਂ ਦੱਸ ਸਕਦੇ ਹੋ ਕਿ ਕਿਸ consumer group ਨਾਲ ਕਨੈਕਟ ਕਰਨਾ ਹੈ। ਤੁਹਾਡੀ ਐਪਲੀਕੇਸ਼ਨ ਦਾ ਹਰ ਹਿੱਸਾ ਵੱਖਰੇ consumer group ਨਾਲ ਕਨੈਕਟ ਕਰੇਗਾ

![ਇੱਕ IoT Hub, ਜਿਸ ਵਿੱਚ 3 consumer groups ਉਹੀ ਸੁਨੇਹੇ 3 ਵੱਖ-ਵੱਖ Functions ਐਪਾਂ ਨੂੰ ਭੇਜ ਰਹੇ ਹਨ](../../../../../translated_images/pa/consumer-groups.a3262e26fc27ba20.webp)

ਸਿਧਾਂਤਕ ਤੌਰ ਉੱਤੇ, ਹਰ consumer group ਨਾਲ ਵੱਧ ਤੋਂ ਵੱਧ 5 ਐਪਲੀਕੇਸ਼ਨਾਂ ਕਨੈਕਟ ਹੋ ਸਕਦੀਆਂ ਹਨ, ਅਤੇ ਸੁਨੇਹੇ ਆਉਣ ਉੱਤੇ ਉਹ ਸਾਰੀਆਂ ਉਨ੍ਹਾਂ ਨੂੰ ਪ੍ਰਾਪਤ ਕਰਨਗੀਆਂ। ਦੁਹਰਾਈ ਸੁਨੇਹਾ-ਪ੍ਰੋਸੈਸਿੰਗ ਤੋਂ ਬਚਣ ਅਤੇ ਇਹ ਯਕੀਨੀ ਬਣਾਉਣ ਲਈ ਕਿ ਮੁੜ ਚਾਲੂ ਕਰਨ ਵੇਲੇ ਕਤਾਰ ਵਿੱਚ ਪਏ ਸਾਰੇ ਸੁਨੇਹੇ ਸਹੀ ਤਰ੍ਹਾਂ ਪ੍ਰੋਸੈਸ ਹੋਣ, ਹਰ consumer group ਤੱਕ ਸਿਰਫ਼ ਇੱਕ ਐਪਲੀਕੇਸ਼ਨ ਦੀ ਪਹੁੰਚ ਹੋਣਾ ਸਭ ਤੋਂ ਵਧੀਆ ਤਰੀਕਾ ਹੈ। ਉਦਾਹਰਨ ਲਈ, ਜੇ ਤੁਸੀਂ ਆਪਣੀ Functions ਐਪ ਨੂੰ ਸਥਾਨਕ ਤੌਰ ਉੱਤੇ ਚਲਾਉਣ ਦੇ ਨਾਲ-ਨਾਲ ਕਲਾਉਡ ਵਿੱਚ ਵੀ ਚਲਾਉਂਦੇ ਹੋ, ਤਾਂ ਦੋਵੇਂ ਸੁਨੇਹੇ ਪ੍ਰੋਸੈਸ ਕਰਨਗੀਆਂ ਅਤੇ ਇਸ ਨਾਲ ਸਟੋਰੇਜ ਖਾਤੇ ਵਿੱਚ ਡੁਪਲੀਕੇਟ blobs ਸਟੋਰ ਹੋਣਗੇ।

ਜੇ ਤੁਸੀਂ `function.json` ਫ਼ਾਈਲ ਵੇਖੋ ਜੋ ਤੁਸੀਂ ਪਿਛਲੇ ਪਾਠ ਵਿੱਚ IoT Hub trigger ਲਈ ਬਣਾਈ ਸੀ, ਤਾਂ event hub trigger binding ਸੈਕਸ਼ਨ ਵਿੱਚ consumer group ਦਿਖਾਈ ਦੇਵੇਗਾ:

```json
"consumerGroup": "$Default"
```

ਜਦੋਂ ਤੁਸੀਂ IoT Hub ਬਣਾਉਂਦੇ ਹੋ, ਤਾਂ ਤੁਹਾਨੂੰ ਮੂਲ ਰੂਪ ਵਿੱਚ ਬਣਿਆ `$Default` consumer group ਮਿਲਦਾ ਹੈ। ਜੇ ਤੁਸੀਂ ਇੱਕ ਹੋਰ trigger ਜੋੜਨਾ ਚਾਹੁੰਦੇ ਹੋ, ਤਾਂ ਨਵਾਂ consumer group ਬਣਾ ਕੇ ਇਹ ਕਰ ਸਕਦੇ ਹੋ।

> 💁 ਇਸ ਪਾਠ ਵਿੱਚ, ਤੁਸੀਂ GPS ਡੇਟਾ ਸਟੋਰ ਕਰਨ ਲਈ ਵਰਤੇ ਗਏ function ਤੋਂ ਵੱਖਰਾ function ਵਰਤ ਕੇ geofence ਦੀ ਜਾਂਚ ਕਰੋਗੇ। ਇਸ ਨਾਲ consumer groups ਦੀ ਵਰਤੋਂ ਅਤੇ ਕੋਡ ਨੂੰ ਵੱਖਰਾ ਰੱਖਣ ਦਾ ਤਰੀਕਾ ਦਿਖਾਇਆ ਜਾਵੇਗਾ, ਤਾਂ ਜੋ ਇਸਨੂੰ ਪੜ੍ਹਨਾ ਅਤੇ ਸਮਝਣਾ ਆਸਾਨ ਹੋਵੇ। ਉਤਪਾਦਨ ਐਪਲੀਕੇਸ਼ਨ ਵਿੱਚ ਇਸਦੀ ਬਣਤਰ ਤੈਅ ਕਰਨ ਦੇ ਕਈ ਤਰੀਕੇ ਹਨ—ਦੋਵੇਂ ਨੂੰ ਇੱਕ function ਵਿੱਚ ਰੱਖਣਾ, geofence ਦੀ ਜਾਂਚ ਕਰਨ ਵਾਲਾ function ਚਲਾਉਣ ਲਈ storage account ਉੱਤੇ trigger ਵਰਤਣਾ, ਜਾਂ ਕਈ functions ਵਰਤਣਾ। ਕੋਈ ਇੱਕ 'ਸਹੀ ਤਰੀਕਾ' ਨਹੀਂ ਹੈ; ਇਹ ਤੁਹਾਡੀ ਬਾਕੀ ਐਪਲੀਕੇਸ਼ਨ ਅਤੇ ਲੋੜਾਂ ਉੱਤੇ ਨਿਰਭਰ ਕਰਦਾ ਹੈ।

### ਕੰਮ - ਨਵਾਂ consumer group ਬਣਾਓ

1. ਆਪਣੇ IoT Hub ਲਈ `geofence` ਨਾਂ ਦਾ ਨਵਾਂ consumer group ਬਣਾਉਣ ਲਈ ਇਹ ਕਮਾਂਡ ਚਲਾਓ:

    ```sh
    az iot hub consumer-group create --name geofence \
                                     --hub-name <hub_name>
    ```

    ਇਸ ਦੀ ਥਾਂ `<hub_name>` ਉਹ ਨਾਂ ਪਾਓ ਜੋ ਤੁਸੀਂ ਆਪਣੇ IoT Hub ਲਈ ਵਰਤਿਆ ਸੀ।

1. ਜੇ ਤੁਸੀਂ IoT Hub ਦੇ ਸਾਰੇ consumer groups ਵੇਖਣਾ ਚਾਹੁੰਦੇ ਹੋ, ਤਾਂ ਇਹ ਕਮਾਂਡ ਚਲਾਓ:

    ```sh
    az iot hub consumer-group list --output table \
                                   --hub-name <hub_name>
    ```

    ਇਸ ਦੀ ਥਾਂ `<hub_name>` ਉਹ ਨਾਂ ਪਾਓ ਜੋ ਤੁਸੀਂ ਆਪਣੇ IoT Hub ਲਈ ਵਰਤਿਆ ਸੀ। ਇਸ ਨਾਲ ਸਾਰੇ consumer groups ਦੀ ਸੂਚੀ ਮਿਲੇਗੀ।

    ```output
    Name      ResourceGroup
    --------  ---------------
    $Default  gps-sensor
    geofence  gps-sensor
    ```

> 💁 ਜਦੋਂ ਤੁਸੀਂ ਪਿਛਲੇ ਪਾਠ ਵਿੱਚ IoT Hub event monitor ਚਲਾਇਆ ਸੀ, ਤਾਂ ਇਹ `$Default` consumer group ਨਾਲ ਕਨੈਕਟ ਹੋਇਆ ਸੀ। ਇਸੇ ਕਰਕੇ ਤੁਸੀਂ event monitor ਅਤੇ event trigger ਇਕੱਠੇ ਨਹੀਂ ਚਲਾ ਸਕਦੇ। ਜੇ ਤੁਸੀਂ ਦੋਵੇਂ ਚਲਾਉਣਾ ਚਾਹੁੰਦੇ ਹੋ, ਤਾਂ ਆਪਣੀਆਂ ਸਾਰੀਆਂ function ਐਪਾਂ ਲਈ ਹੋਰ consumer groups ਵਰਤ ਸਕਦੇ ਹੋ ਅਤੇ `$Default` ਨੂੰ event monitor ਲਈ ਰੱਖ ਸਕਦੇ ਹੋ।

### ਕੰਮ - ਨਵਾਂ IoT Hub trigger ਬਣਾਓ

1. ਆਪਣੀ `gps-trigger` function ਐਪ ਵਿੱਚ ਨਵਾਂ IoT Hub event trigger ਜੋੜੋ, ਜੋ ਤੁਸੀਂ ਪਿਛਲੇ ਪਾਠ ਵਿੱਚ ਬਣਾਈ ਸੀ। ਇਸ function ਦਾ ਨਾਂ ਰੱਖੋ `geofence-trigger`.

    > ⚠️ ਜੇ ਲੋੜ ਹੋਵੇ ਤਾਂ ਤੁਸੀਂ [ਪ੍ਰੋਜੈਕਟ 2, ਪਾਠ 5 ਵਿੱਚ IoT Hub event trigger ਬਣਾਉਣ ਦੀਆਂ ਹਦਾਇਤਾਂ ਵੇਖ ਸਕਦੇ ਹੋ](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#create-an-iot-hub-event-trigger).

1. IoT Hub ਕਨੈਕਸ਼ਨ ਸਤਰ ਨੂੰ `function.json` ਫ਼ਾਈਲ ਵਿੱਚ ਕੌਂਫਿਗਰ ਕਰੋ। `local.settings.json` Function ਐਪ ਦੇ ਸਾਰੇ triggers ਵਿੱਚ ਸਾਂਝਾ ਹੁੰਦਾ ਹੈ।

1. ਦੀ ਕੀਮਤ ਨੂੰ ਅੱਪਡੇਟ ਕਰਕੇ `consumerGroup` ਫ਼ਾਈਲ ਵਿੱਚ ਇਸਨੂੰ ਨਵੇਂ `function.json` ਦਾ ਹਵਾਲਾ ਦੇਣ ਲਈ ਸੈੱਟ ਕਰੋ `geofence` consumer group:

    ```json
    "consumerGroup": "geofence"
    ```

1. ਇਸ trigger ਵਿੱਚ ਤੁਹਾਨੂੰ ਆਪਣੇ Azure Maps ਖਾਤੇ ਦੀ subscription key ਵਰਤਣੀ ਪਵੇਗੀ, ਇਸ ਲਈ `local.settings.json` ਫ਼ਾਈਲ ਵਿੱਚ `MAPS_KEY`.

1. ਨਾਂ ਦੀ ਨਵੀਂ ਐਂਟਰੀ ਜੋੜੋ। `iot-hub-trigger` ਇਹ ਪੱਕਾ ਕਰਨ ਲਈ ਕਿ ਇਹ ਕਨੈਕਟ ਹੋ ਰਹੀ ਹੈ ਅਤੇ ਸੁਨੇਹੇ ਪ੍ਰੋਸੈਸ ਕਰ ਰਹੀ ਹੈ, Functions ਐਪ ਚਲਾਓ। ਪਿਛਲੇ ਪਾਠ ਵਾਲਾ

    > ਵੀ ਚੱਲੇਗਾ ਅਤੇ storage ਵਿੱਚ blobs ਅੱਪਲੋਡ ਕਰੇਗਾ।
    >
    > ```sh
    > az functionapp stop --resource-group gps-sensor \
    >                     --name <functions_app_name>
    > ```
    >
    > Blob storage ਵਿੱਚ ਦੁਹਰਾਈਆਂ GPS ਰੀਡਿੰਗਾਂ ਤੋਂ ਬਚਣ ਲਈ, ਤੁਸੀਂ ਕਲਾਉਡ ਵਿੱਚ ਚੱਲ ਰਹੀ Functions ਐਪ ਨੂੰ ਰੋਕ ਸਕਦੇ ਹੋ। ਇਸ ਲਈ ਇਹ ਕਮਾਂਡ ਵਰਤੋ: `<functions_app_name>` ਇਸ ਦੀ ਥਾਂ
    >
    > ਉਹ ਨਾਂ ਪਾਓ ਜੋ ਤੁਸੀਂ ਆਪਣੀ Functions ਐਪ ਲਈ ਵਰਤਿਆ ਸੀ।
    >
    > ```sh
    > az functionapp start --resource-group gps-sensor \
    >                     --name <functions_app_name>
    > ```
    >
    > ਤੁਸੀਂ ਬਾਅਦ ਵਿੱਚ ਇਸਨੂੰ ਇਹ ਕਮਾਂਡ ਵਰਤ ਕੇ ਮੁੜ ਚਾਲੂ ਕਰ ਸਕਦੇ ਹੋ: `<functions_app_name>` ਇਸ ਦੀ ਥਾਂ

### ਉਹ ਨਾਂ ਪਾਓ ਜੋ ਤੁਸੀਂ ਆਪਣੀ Functions ਐਪ ਲਈ ਵਰਤਿਆ ਸੀ।

ਕੰਮ - trigger ਤੋਂ geofence ਦੀ ਜਾਂਚ ਕਰੋ

1. ਇਸ ਪਾਠ ਦੇ ਸ਼ੁਰੂ ਵਿੱਚ ਤੁਸੀਂ ਇਹ ਦੇਖਣ ਲਈ curl ਵਰਤ ਕੇ geofence ਦੀ ਕਵੇਰੀ ਕੀਤੀ ਸੀ ਕਿ ਕੋਈ ਬਿੰਦੂ ਅੰਦਰ ਹੈ ਜਾਂ ਬਾਹਰ। ਤੁਸੀਂ ਆਪਣੇ trigger ਦੇ ਅੰਦਰੋਂ ਵੀ ਇਸੇ ਤਰ੍ਹਾਂ ਦੀ ਵੈੱਬ ਬੇਨਤੀ ਕਰ ਸਕਦੇ ਹੋ। `local.settings.json` geofence ਦੀ ਕਵੇਰੀ ਕਰਨ ਲਈ ਤੁਹਾਨੂੰ ਇਸਦਾ UDID ਚਾਹੀਦਾ ਹੈ। `GEOFENCE_UDID` ਫ਼ਾਈਲ ਵਿੱਚ

1. ਨਾਂ ਦੀ ਨਵੀਂ ਐਂਟਰੀ ਜੋੜੋ ਅਤੇ ਇਸਨੂੰ ਇਹ ਮੁੱਲ ਦਿਓ। `__init__.py` ਨਵੇਂ `geofence-trigger` trigger ਦੀ

1. ਫ਼ਾਈਲ ਖੋਲ੍ਹੋ।

    ```python
    import json
    import os
    import requests
    ```

    ਫ਼ਾਈਲ ਦੇ ਸਿਖਰ ਉੱਤੇ ਹੇਠਾਂ ਦਿੱਤਾ import ਜੋੜੋ: `requests` ਇਹ

1. ਪੈਕੇਜ ਤੁਹਾਨੂੰ ਵੈੱਬ API ਕਾਲ ਕਰਨ ਦਿੰਦਾ ਹੈ। Azure Maps ਲਈ Python SDK ਨਹੀਂ ਹੈ, ਇਸ ਲਈ Python ਕੋਡ ਤੋਂ ਇਸਦੀ ਵਰਤੋਂ ਕਰਨ ਵਾਸਤੇ ਤੁਹਾਨੂੰ ਵੈੱਬ API ਕਾਲ ਕਰਨੀਆਂ ਪੈਣਗੀਆਂ। `main` Maps subscription key ਪ੍ਰਾਪਤ ਕਰਨ ਲਈ

    ```python
    maps_key = os.environ['MAPS_KEY']
    geofence_udid = os.environ['GEOFENCE_UDID']    
    ```

1. ਵਿਧੀ ਦੇ ਸ਼ੁਰੂ ਵਿੱਚ ਹੇਠਾਂ ਦਿੱਤੀਆਂ 2 ਲਾਈਨਾਂ ਜੋੜੋ: `for event in events` ਲੂਪ ਦੇ ਅੰਦਰ, ਹਰ ਇਵੈਂਟ ਤੋਂ ਅਕਸ਼ਾਂਸ਼ ਅਤੇ ਦੇਸ਼ਾਂਤਰ ਪ੍ਰਾਪਤ ਕਰਨ ਲਈ ਹੇਠਾਂ ਦਿੱਤਾ ਕੋਡ ਜੋੜੋ:

    ```python
    event_body = json.loads(event.get_body().decode('utf-8'))
    lat = event_body['gps']['lat']
    lon = event_body['gps']['lon']
    ```

    ਇਹ ਕੋਡ ਇਵੈਂਟ ਦੇ body ਤੋਂ JSON ਨੂੰ dictionary ਵਿੱਚ ਬਦਲਦਾ ਹੈ, ਫਿਰ `lat` ਅਤੇ `lon` ਨੂੰ `gps` ਖੇਤਰ ਵਿੱਚੋਂ ਕੱਢਦਾ ਹੈ।

1. ਜਦੋਂ ਤੁਸੀਂ `requests`ਵਰਤਦੇ ਹੋ, ਤਾਂ curl ਵਾਂਗ ਲੰਮਾ URL ਬਣਾਉਣ ਦੀ ਬਜਾਏ, ਸਿਰਫ਼ URL ਵਾਲਾ ਹਿੱਸਾ ਵਰਤ ਸਕਦੇ ਹੋ ਅਤੇ ਪੈਰਾਮੀਟਰਾਂ ਨੂੰ dictionary ਵਜੋਂ ਦੇ ਸਕਦੇ ਹੋ। ਕਾਲ ਕਰਨ ਲਈ URL ਪਰਿਭਾਸ਼ਿਤ ਕਰਨ ਅਤੇ ਪੈਰਾਮੀਟਰ ਕੌਂਫਿਗਰ ਕਰਨ ਵਾਸਤੇ ਹੇਠਾਂ ਦਿੱਤਾ ਕੋਡ ਜੋੜੋ:

    ```python
    url = 'https://atlas.microsoft.com/spatial/geofence/json'

    params = {
        'api-version': 1.0,
        'deviceId': 'gps-sensor',
        'subscription-key': maps_key,
        'udid' : geofence_udid,
        'lat' : lat,
        'lon' : lon
    }
    ```

    ਵਿੱਚ ਮੌਜੂਦ ਚੀਜ਼ਾਂ `params` dictionary ਦੇ ਜੋੜੇ ਉਹਨਾਂ key-value ਜੋੜਿਆਂ ਨਾਲ ਮੇਲ ਖਾਣਗੇ ਜੋ ਤੁਸੀਂ curl ਰਾਹੀਂ ਵੈੱਬ API ਕਾਲ ਕਰਦੇ ਸਮੇਂ ਵਰਤੇ ਸਨ।

1. ਵੈੱਬ API ਕਾਲ ਕਰਨ ਲਈ ਹੇਠਾਂ ਦਿੱਤੀਆਂ ਕੋਡ ਲਾਈਨਾਂ ਜੋੜੋ:

    ```python
    response = requests.get(url, params=params)
    response_body = json.loads(response.text)
    ```

    ਇਹ ਪੈਰਾਮੀਟਰਾਂ ਸਮੇਤ URL ਕਾਲ ਕਰਦਾ ਹੈ ਅਤੇ ਜਵਾਬ ਵਾਲਾ object ਪ੍ਰਾਪਤ ਕਰਦਾ ਹੈ।

1. ਇਸ ਤੋਂ ਹੇਠਾਂ ਹੇਠਾਂ ਦਿੱਤਾ ਕੋਡ ਜੋੜੋ:

    ```python
    distance = response_body['geometries'][0]['distance']

    if distance == 999:
        logging.info('Point is outside geofence')
    elif distance > 0:
        logging.info(f'Point is just outside geofence by a distance of {distance}m')
    elif distance == -999:
        logging.info(f'Point is inside geofence')
    else:
        logging.info(f'Point is just inside geofence by a distance of {distance}m')
    ```

    ਇਹ ਕੋਡ ਇੱਕ geometry ਮੰਨਦਾ ਹੈ ਅਤੇ ਉਸੇ geometry ਤੋਂ ਦੂਰੀ ਕੱਢਦਾ ਹੈ। ਫਿਰ ਇਹ ਦੂਰੀ ਦੇ ਆਧਾਰ ਉੱਤੇ ਵੱਖ-ਵੱਖ ਸੁਨੇਹੇ ਲੌਗ ਕਰਦਾ ਹੈ।

1. ਇਹ ਕੋਡ ਚਲਾਓ। ਲੌਗ ਆਉਟਪੁੱਟ ਵਿੱਚ ਤੁਹਾਨੂੰ ਦਿਖੇਗਾ ਕਿ GPS ਕੋਆਰਡੀਨੇਟ geofence ਦੇ ਅੰਦਰ ਹਨ ਜਾਂ ਬਾਹਰ, ਅਤੇ ਜੇ ਬਿੰਦੂ 50m ਦੇ ਅੰਦਰ ਹੋਵੇ ਤਾਂ ਦੂਰੀ ਵੀ ਦਿਖੇਗੀ। ਆਪਣੇ GPS ਸੈਂਸਰ ਦੀ ਥਾਂ ਦੇ ਆਧਾਰ ਉੱਤੇ ਵੱਖ-ਵੱਖ geofences ਨਾਲ ਇਹ ਕੋਡ ਅਜ਼ਮਾਓ; ਸੈਂਸਰ ਨੂੰ ਹਿਲਾਉਣ ਦੀ ਕੋਸ਼ਿਸ਼ ਕਰੋ (ਉਦਾਹਰਨ ਵਜੋਂ, ਮੋਬਾਈਲ ਫ਼ੋਨ ਤੋਂ WiFi ਨਾਲ ਟੈਥਰ ਕਰਕੇ, ਜਾਂ ਵਰਚੁਅਲ IoT ਡਿਵਾਈਸ ਉੱਤੇ ਵੱਖਰੇ ਕੋਆਰਡੀਨੇਟ ਵਰਤ ਕੇ) ਤਾਂ ਜੋ ਇਹ ਬਦਲਾਅ ਵੇਖ ਸਕੋ।

1. ਜਦੋਂ ਤੁਸੀਂ ਤਿਆਰ ਹੋਵੋ, ਤਾਂ ਇਹ ਕੋਡ ਕਲਾਉਡ ਵਿੱਚ ਆਪਣੀ Functions ਐਪ ਉੱਤੇ deploy ਕਰੋ। ਨਵੀਆਂ Application Settings deploy ਕਰਨਾ ਨਾ ਭੁੱਲੋ।

    > ⚠️ ਜੇ ਲੋੜ ਹੋਵੇ ਤਾਂ ਤੁਸੀਂ [ਪ੍ਰੋਜੈਕਟ 2, ਪਾਠ 5 ਵਿੱਚ Application Settings ਅੱਪਲੋਡ ਕਰਨ ਦੀਆਂ ਹਦਾਇਤਾਂ ਵੇਖ ਸਕਦੇ ਹੋ](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---upload-your-application-settings).

    > ⚠️ ਜੇ ਲੋੜ ਹੋਵੇ ਤਾਂ ਤੁਸੀਂ [ਪ੍ਰੋਜੈਕਟ 2, ਪਾਠ 5 ਵਿੱਚ ਆਪਣੀ Functions ਐਪ deploy ਕਰਨ ਦੀਆਂ ਹਦਾਇਤਾਂ ਵੇਖ ਸਕਦੇ ਹੋ](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---deploy-your-functions-app-to-the-cloud).

> 💁 ਇਹ ਕੋਡ ਤੁਹਾਨੂੰ [ਕੋਡ ਵਾਲੇ/ਫੰਕਸ਼ਨਜ਼](../../../../../3-transport/lessons/4-geofences/code/functions) ਫੋਲਡਰ ਵਿੱਚ ਮਿਲ ਸਕਦਾ ਹੈ।

---

## 🚀 ਚੁਣੌਤੀ

ਇਸ ਪਾਠ ਵਿੱਚ ਤੁਸੀਂ ਇੱਕ GeoJSON ਫ਼ਾਈਲ ਰਾਹੀਂ ਇੱਕ ਪੋਲੀਗਨ ਵਾਲਾ geofence ਜੋੜਿਆ। ਤੁਸੀਂ ਇੱਕੋ ਸਮੇਂ ਕਈ ਪੋਲੀਗਨ ਅੱਪਲੋਡ ਕਰ ਸਕਦੇ ਹੋ, ਜੇ ਉਨ੍ਹਾਂ ਦੇ `geometryId` ਮੁੱਲ `properties` ਸੈਕਸ਼ਨ ਵਿੱਚ ਵੱਖਰੇ ਹੋਣ।

ਕਈ ਪੋਲੀਗਨ ਵਾਲੀ GeoJSON ਫ਼ਾਈਲ ਅੱਪਲੋਡ ਕਰਨ ਦੀ ਕੋਸ਼ਿਸ਼ ਕਰੋ ਅਤੇ ਇਹ ਪਤਾ ਲਗਾਉਣ ਲਈ ਆਪਣਾ ਕੋਡ ਬਦਲੋ ਕਿ GPS ਕੋਆਰਡੀਨੇਟ ਕਿਸ ਪੋਲੀਗਨ ਦੇ ਸਭ ਤੋਂ ਨੇੜੇ ਹਨ ਜਾਂ ਕਿਸ ਦੇ ਅੰਦਰ ਹਨ।

## ਪਾਠ-ਉਪਰੰਤ ਕਵਿਜ਼

[ਪਾਠ-ਉਪਰੰਤ ਕਵਿਜ਼](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/28)

## ਦੁਹਰਾਈ ਅਤੇ ਸਵੈ-ਅਧਿਐਨ

* geofence ਅਤੇ ਇਸਦੇ ਕੁਝ ਵਰਤੋਂ ਦੇ ਮਾਮਲਿਆਂ ਬਾਰੇ ਹੋਰ ਪੜ੍ਹੋ: [Wikipedia ਦਾ Geofencing ਪੰਨਾ](https://en.wikipedia.org/wiki/Geo-fence).
* Azure Maps geofencing API ਬਾਰੇ ਹੋਰ ਪੜ੍ਹੋ: [Microsoft Azure Maps Spatial - Get Geofence ਦਸਤਾਵੇਜ਼](https://docs.microsoft.com/rest/api/maps/spatial/getgeofence?WT.mc_id=academic-17441-jabenn).
* consumer groups ਬਾਰੇ ਹੋਰ ਪੜ੍ਹੋ: [Microsoft docs ਉੱਤੇ Azure Event Hubs ਵਿੱਚ ਵਿਸ਼ੇਸ਼ਤਾਵਾਂ ਅਤੇ ਸ਼ਬਦਾਵਲੀ - Event consumers ਦਸਤਾਵੇਜ਼](https://docs.microsoft.com/azure/event-hubs/event-hubs-features?WT.mc_id=academic-17441-jabenn#event-consumers)

## ਅਸਾਈਨਮੈਂਟ

[Twilio ਵਰਤ ਕੇ ਸੂਚਨਾਵਾਂ ਭੇਜੋ](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ਅਸਵੀਕਾਰੋਪਣ**:
ਇਸ ਦਸਤਾਵੇਜ਼ ਦਾ ਅਨੁਵਾਦ ਏਆਈ ਅਨੁਵਾਦ ਸੇਵਾ [Co-op Translator](https://github.com/Azure/co-op-translator) ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਕੀਤਾ ਗਿਆ ਹੈ। ਜਦੋਂ ਕਿ ਅਸੀਂ ਸਹੀਤਾਵਾਂ ਲਈ ਯਤਨਸ਼ੀਲ ਹਾਂ, ਕਿਰਪਾ ਕਰਕੇ ਧਿਆਨ ਰੱਖੋ ਕਿ ਸਵੈਚਾਲਿਤ ਅਨੁਵਾਦਾਂ ਵਿੱਚ ਗਲਤੀਆਂ ਜਾਂ ਅਸਮੱਤਿਆਵਾਂ ਹੋ ਸਕਦੀਆਂ ਹਨ। ਮੂਲ ਦਸਤਾਵੇਜ਼ ਆਪਣੀ ਮੂਲ ਭਾਸ਼ਾ ਵਿੱਚ ਅਧਿਕਾਰਕ ਸਰੋਤ ਮੰਨਿਆ ਜਾਣਾ ਚਾਹੀਦਾ ਹੈ। ਜਰੂਰੀ ਜਾਣਕਾਰੀ ਲਈ, ਪੇਸ਼ੇਵਰ ਮਨੁੱਖੀ ਅਨੁਵਾਦ ਦੀ ਸਿਫ਼ਾਰਸ਼ ਕੀਤੀ ਜਾਂਦੀ ਹੈ। ਅਸੀਂ ਇਸ ਅਨੁਵਾਦ ਦੇ ਉਪਯੋਗ ਤੋਂ ਪੈਦਾ ਹੋਣ ਵਾਲੀਆਂ ਕਿਸੇ ਵੀ ਗਲਤਫਹਿਮੀਆਂ ਜਾਂ ਗਲਤ ਵਿਆਖਿਆਵਾਂ ਲਈ ਜਵਾਬਦੇਹ ਨਹੀਂ ਹਾਂ।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->