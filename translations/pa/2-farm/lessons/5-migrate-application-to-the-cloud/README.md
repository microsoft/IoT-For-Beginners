# ਆਪਣੀ ਐਪਲੀਕੇਸ਼ਨ ਦੀ ਲਾਜਿਕ ਨੂੰ ਕਲਾਉਡ ਵਿੱਚ ਮਾਈਗ੍ਰੇਟ ਕਰੋ

![ਇਸ ਪਾਠ ਦਾ ਸਕੈਚਨੋਟ ਝਲਕ](../../../../../translated_images/pa/lesson-9.dfe99c8e891f48e1.webp)

> ਸਕੈਚਨੋਟ ਬਣਾਇਆ [Nitya Narasimhan](https://github.com/nitya)। ਵੱਡਾ ਰੂਪ ਦੇਖਣ ਲਈ ਚਿੱਤਰ ’ਤੇ ਕਲਿੱਕ ਕਰੋ।


ਇਹ ਪਾਠ ਇਸ ਲੜੀ ਦੇ ਹਿੱਸੇ ਵਜੋਂ ਪੜ੍ਹਾਇਆ ਗਿਆ ਸੀ: [IoT for Beginners ਪ੍ਰੋਜੈਕਟ 2 - ਡਿਜ਼ੀਟਲ ਖੇਤੀਬਾੜੀ ਲੜੀ](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) ਵੱਲੋਂ [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![ਸਰਵਰਲੈੱਸ ਕੋਡ ਨਾਲ ਆਪਣੇ IoT ਡਿਵਾਈਸ ਨੂੰ ਕੰਟਰੋਲ ਕਰੋ](https://img.youtube.com/vi/VVZDcs5u1_I/0.jpg)](https://youtu.be/VVZDcs5u1_I)

## ਪਾਠ-ਪੂਰਵ ਕਵਿਜ਼

[ਪਾਠ-ਪੂਰਵ ਕਵਿਜ਼](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/17)

## ਜਾਣ-ਪਛਾਣ

ਪਿਛਲੇ ਪਾਠ ਵਿੱਚ, ਤੁਸੀਂ ਸਿੱਖਿਆ ਸੀ ਕਿ ਆਪਣੇ ਪੌਦਿਆਂ ਦੀ ਮਿੱਟੀ ਦੀ ਨਮੀ ਦੀ ਨਿਗਰਾਨੀ ਅਤੇ ਰਿਲੇਅ ਕੰਟਰੋਲ ਨੂੰ ਕਲਾਉਡ-ਅਧਾਰਿਤ IoT ਸੇਵਾ ਨਾਲ ਕਿਵੇਂ ਜੋੜਨਾ ਹੈ। ਅਗਲਾ ਕਦਮ ਰਿਲੇਅ ਦੇ ਸਮੇਂ ਨੂੰ ਕੰਟਰੋਲ ਕਰਨ ਵਾਲੇ ਸਰਵਰ ਕੋਡ ਨੂੰ ਕਲਾਉਡ ਵਿੱਚ ਲਿਜਾਣਾ ਹੈ। ਇਸ ਪਾਠ ਵਿੱਚ ਤੁਸੀਂ ਸਿੱਖੋਗੇ ਕਿ ਸਰਵਰਲੈੱਸ ਫੰਕਸ਼ਨਾਂ ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਇਹ ਕਿਵੇਂ ਕਰਨਾ ਹੈ।

ਇਸ ਪਾਠ ਵਿੱਚ ਅਸੀਂ ਇਹ ਵਿਸ਼ੇ ਕਵਰ ਕਰਾਂਗੇ:

* [ਸਰਵਰਲੈੱਸ ਕੀ ਹੁੰਦਾ ਹੈ?](#what-is-serverless)
* [ਇੱਕ ਸਰਵਰਲੈੱਸ ਐਪਲੀਕੇਸ਼ਨ ਬਣਾਓ](#create-a-serverless-application)
* [IoT Hub ਇਵੈਂਟ ਟ੍ਰਿਗਰ ਬਣਾਓ](#create-an-iot-hub-event-trigger)
* [ਸਰਵਰਲੈੱਸ ਕੋਡ ਤੋਂ ਸਿੱਧੀਆਂ ਮੈਥਡ ਬੇਨਤੀਆਂ ਭੇਜੋ](#send-direct-method-requests-from-serverless-code)
* [ਆਪਣਾ ਸਰਵਰਲੈੱਸ ਕੋਡ ਕਲਾਉਡ ਵਿੱਚ ਡਿਪਲੌਇ ਕਰੋ](#deploy-your-serverless-code-to-the-cloud)

## ਸਰਵਰਲੈੱਸ ਕੀ ਹੁੰਦਾ ਹੈ?

ਸਰਵਰਲੈੱਸ, ਜਾਂ ਸਰਵਰਲੈੱਸ ਕੰਪਿਊਟਿੰਗ, ਵਿੱਚ ਕੋਡ ਦੇ ਛੋਟੇ ਹਿੱਸੇ ਬਣਾਉਣੇ ਸ਼ਾਮਲ ਹਨ ਜੋ ਵੱਖ-ਵੱਖ ਕਿਸਮਾਂ ਦੇ ਇਵੈਂਟਾਂ ਦੇ ਜਵਾਬ ਵਿੱਚ ਕਲਾਉਡ ਵਿੱਚ ਚਲਾਏ ਜਾਂਦੇ ਹਨ। ਇਵੈਂਟ ਵਾਪਰਨ ’ਤੇ ਤੁਹਾਡਾ ਕੋਡ ਚੱਲਦਾ ਹੈ ਅਤੇ ਉਸਨੂੰ ਇਵੈਂਟ ਬਾਰੇ ਡਾਟਾ ਦਿੱਤਾ ਜਾਂਦਾ ਹੈ। ਇਹ ਇਵੈਂਟ ਕਈ ਸਰੋਤਾਂ ਤੋਂ ਹੋ ਸਕਦੇ ਹਨ, ਜਿਨ੍ਹਾਂ ਵਿੱਚ ਵੈੱਬ ਬੇਨਤੀਆਂ, ਕਤਾਰ ਵਿੱਚ ਪਾਏ ਗਏ ਸੁਨੇਹੇ, ਡਾਟਾਬੇਸ ਵਿੱਚ ਡਾਟਾ ਬਦਲਾਅ, ਜਾਂ IoT ਡਿਵਾਈਸਾਂ ਵੱਲੋਂ IoT ਸੇਵਾ ਨੂੰ ਭੇਜੇ ਗਏ ਸੁਨੇਹੇ ਸ਼ਾਮਲ ਹਨ।

![ਇੱਕ IoT ਸੇਵਾ ਤੋਂ ਸਰਵਰਲੈੱਸ ਸੇਵਾ ਨੂੰ ਭੇਜੇ ਜਾ ਰਹੇ ਇਵੈਂਟ, ਜਿਨ੍ਹਾਂ ਨੂੰ ਇੱਕੋ ਸਮੇਂ ਕਈ ਫੰਕਸ਼ਨ ਚਲਾ ਕੇ ਪ੍ਰੋਸੈਸ ਕੀਤਾ ਜਾ ਰਿਹਾ ਹੈ](../../../../../translated_images/pa/iot-messages-to-serverless.0194da1cc0732bb7.webp)

> 💁 ਜੇ ਤੁਸੀਂ ਪਹਿਲਾਂ ਡਾਟਾਬੇਸ ਟ੍ਰਿਗਰ ਵਰਤੇ ਹਨ, ਤਾਂ ਤੁਸੀਂ ਇਸਨੂੰ ਉਸੇ ਤਰ੍ਹਾਂ ਸਮਝ ਸਕਦੇ ਹੋ—ਕੋਡ ਕਿਸੇ ਇਵੈਂਟ, ਜਿਵੇਂ ਕਿ ਕਤਾਰ ਪਾਉਣ, ਨਾਲ ਟ੍ਰਿਗਰ ਹੁੰਦਾ ਹੈ।

![ਜਦੋਂ ਇੱਕੋ ਸਮੇਂ ਕਈ ਇਵੈਂਟ ਭੇਜੇ ਜਾਂਦੇ ਹਨ, ਤਾਂ ਸਰਵਰਲੈੱਸ ਸੇਵਾ ਉਹਨਾਂ ਸਾਰਿਆਂ ਨੂੰ ਇੱਕੋ ਵੇਲੇ ਚਲਾਉਣ ਲਈ ਆਪਣੀ ਸਮਰੱਥਾ ਵਧਾ ਲੈਂਦੀ ਹੈ](../../../../../translated_images/pa/serverless-scaling.f8c769adf0413fd1.webp)

ਤੁਹਾਡਾ ਕੋਡ ਸਿਰਫ਼ ਇਵੈਂਟ ਵਾਪਰਨ ’ਤੇ ਹੀ ਚਲਦਾ ਹੈ; ਹੋਰ ਸਮਿਆਂ ’ਤੇ ਤੁਹਾਡੇ ਕੋਡ ਨੂੰ ਚੱਲਦਾ ਰੱਖਣ ਵਾਲੀ ਕੋਈ ਚੀਜ਼ ਨਹੀਂ ਹੁੰਦੀ। ਇਵੈਂਟ ਵਾਪਰਦਾ ਹੈ, ਤੁਹਾਡਾ ਕੋਡ ਲੋਡ ਹੁੰਦਾ ਹੈ ਅਤੇ ਚੱਲਦਾ ਹੈ। ਇਸ ਨਾਲ ਸਰਵਰਲੈੱਸ ਬਹੁਤ ਆਸਾਨੀ ਨਾਲ ਵਧਣਯੋਗ ਬਣ ਜਾਂਦਾ ਹੈ—ਜੇ ਇੱਕੋ ਸਮੇਂ ਕਈ ਇਵੈਂਟ ਵਾਪਰਨ, ਤਾਂ ਕਲਾਉਡ ਪ੍ਰਦਾਤਾ ਤੁਹਾਡੇ ਫੰਕਸ਼ਨ ਨੂੰ ਉਪਲਬਧ ਸਰਵਰਾਂ ’ਤੇ ਤੁਹਾਡੀ ਲੋੜ ਅਨੁਸਾਰ ਇੱਕੋ ਵੇਲੇ ਕਈ ਵਾਰ ਚਲਾ ਸਕਦਾ ਹੈ। ਇਸ ਦਾ ਨੁਕਸਾਨ ਇਹ ਹੈ ਕਿ ਜੇ ਤੁਹਾਨੂੰ ਇਵੈਂਟਾਂ ਵਿਚਕਾਰ ਜਾਣਕਾਰੀ ਸਾਂਝੀ ਕਰਨੀ ਹੋਵੇ, ਤਾਂ ਇਸਨੂੰ ਮੈਮੋਰੀ ਵਿੱਚ ਰੱਖਣ ਦੀ ਬਜਾਏ ਕਿਸੇ ਥਾਂ, ਜਿਵੇਂ ਡਾਟਾਬੇਸ ਵਿੱਚ, ਸੰਭਾਲਣਾ ਪਵੇਗਾ।

ਤੁਹਾਡਾ ਕੋਡ ਇੱਕ ਫੰਕਸ਼ਨ ਵਜੋਂ ਲਿਖਿਆ ਜਾਂਦਾ ਹੈ ਜੋ ਇਵੈਂਟ ਦੇ ਵੇਰਵਿਆਂ ਨੂੰ ਪੈਰਾਮੀਟਰ ਵਜੋਂ ਲੈਂਦਾ ਹੈ। ਇਹ ਸਰਵਰਲੈੱਸ ਫੰਕਸ਼ਨ ਲਿਖਣ ਲਈ ਤੁਸੀਂ ਕਈ ਤਰ੍ਹਾਂ ਦੀਆਂ ਪ੍ਰੋਗਰਾਮਿੰਗ ਭਾਸ਼ਾਵਾਂ ਵਰਤ ਸਕਦੇ ਹੋ।

> 🎓 ਸਰਵਰਲੈੱਸ ਨੂੰ Functions as a service ਵੀ ਕਿਹਾ ਜਾਂਦਾ ਹੈ (FaaS) ਕਿਉਂਕਿ ਹਰ ਇਵੈਂਟ ਟ੍ਰਿਗਰ ਨੂੰ ਕੋਡ ਵਿੱਚ ਇੱਕ ਫੰਕਸ਼ਨ ਵਜੋਂ ਲਾਗੂ ਕੀਤਾ ਜਾਂਦਾ ਹੈ।

ਨਾਮ ਦੇ ਬਾਵਜੂਦ, ਸਰਵਰਲੈੱਸ ਅਸਲ ਵਿੱਚ ਸਰਵਰਾਂ ਦੀ ਵਰਤੋਂ ਕਰਦਾ ਹੈ। ਇਹ ਨਾਮ ਇਸ ਲਈ ਹੈ ਕਿਉਂਕਿ ਇੱਕ ਡਿਵੈਲਪਰ ਵਜੋਂ ਤੁਹਾਨੂੰ ਆਪਣੇ ਕੋਡ ਨੂੰ ਚਲਾਉਣ ਲਈ ਲੋੜੀਂਦੇ ਸਰਵਰਾਂ ਦੀ ਚਿੰਤਾ ਨਹੀਂ ਹੁੰਦੀ; ਤੁਹਾਡੀ ਚਿੰਤਾ ਸਿਰਫ਼ ਇਹ ਹੁੰਦੀ ਹੈ ਕਿ ਇਵੈਂਟ ਦੇ ਜਵਾਬ ਵਿੱਚ ਤੁਹਾਡਾ ਕੋਡ ਚੱਲੇ। ਕਲਾਉਡ ਪ੍ਰਦਾਤਾ ਕੋਲ ਸਰਵਰਲੈੱਸ *ਰਨਟਾਈਮ* ਹੁੰਦਾ ਹੈ ਜੋ ਤੁਹਾਡੇ ਕੋਡ ਨੂੰ ਚਲਾਉਣ ਲਈ ਲੋੜੀਂਦੇ ਸਰਵਰ, ਨੈੱਟਵਰਕਿੰਗ, ਸਟੋਰੇਜ, CPU, ਮੈਮੋਰੀ ਅਤੇ ਹੋਰ ਸਭ ਕੁਝ ਮੁਹੱਈਆ ਕਰਦਾ ਹੈ। ਇਸ ਮਾਡਲ ਵਿੱਚ ਤੁਸੀਂ ਸੇਵਾ ਲਈ ਪ੍ਰਤੀ ਸਰਵਰ ਭੁਗਤਾਨ ਨਹੀਂ ਕਰ ਸਕਦੇ, ਕਿਉਂਕਿ ਕੋਈ ਇੱਕ ਸਰਵਰ ਨਹੀਂ ਹੁੰਦਾ। ਇਸ ਦੀ ਬਜਾਏ ਤੁਸੀਂ ਆਪਣੇ ਕੋਡ ਦੇ ਚੱਲਣ ਦੇ ਸਮੇਂ ਅਤੇ ਵਰਤੀ ਗਈ ਮੈਮੋਰੀ ਦੀ ਮਾਤਰਾ ਲਈ ਭੁਗਤਾਨ ਕਰਦੇ ਹੋ।

> 💰 ਸਰਵਰਲੈੱਸ ਕਲਾਉਡ ਵਿੱਚ ਕੋਡ ਚਲਾਉਣ ਦੇ ਸਭ ਤੋਂ ਸਸਤੇ ਤਰੀਕਿਆਂ ਵਿੱਚੋਂ ਇੱਕ ਹੈ। ਉਦਾਹਰਨ ਲਈ, ਲਿਖੇ ਜਾਣ ਦੇ ਸਮੇਂ, ਇੱਕ ਕਲਾਉਡ ਪ੍ਰਦਾਤਾ ਤੁਹਾਡੇ ਸਾਰੇ ਸਰਵਰਲੈੱਸ ਫੰਕਸ਼ਨਾਂ ਨੂੰ ਮਿਲਾ ਕੇ ਮਹੀਨੇ ਵਿੱਚ 1,000,000 ਵਾਰ ਚਲਾਉਣ ਦੀ ਇਜਾਜ਼ਤ ਦਿੰਦਾ ਹੈ, ਇਸ ਤੋਂ ਬਾਅਦ ਹੀ ਉਹ ਤੁਹਾਡੇ ਤੋਂ ਖਰਚਾ ਲੈਣਾ ਸ਼ੁਰੂ ਕਰਦਾ ਹੈ। ਫਿਰ ਉਹ US$ਹਰ 1,000,000 ਐਗਜ਼ਿਕਿਊਸ਼ਨਾਂ ਲਈ 0.20 ਲੈਂਦੇ ਹਨ। ਜਦੋਂ ਤੁਹਾਡਾ ਕੋਡ ਨਹੀਂ ਚੱਲ ਰਿਹਾ ਹੁੰਦਾ, ਤਾਂ ਤੁਹਾਨੂੰ ਭੁਗਤਾਨ ਨਹੀਂ ਕਰਨਾ ਪੈਂਦਾ।

ਇੱਕ IoT ਡਿਵੈਲਪਰ ਵਜੋਂ, ਸਰਵਰਲੈੱਸ ਮਾਡਲ ਆਦਰਸ਼ ਹੈ। ਤੁਸੀਂ ਅਜਿਹਾ ਫੰਕਸ਼ਨ ਲਿਖ ਸਕਦੇ ਹੋ ਜੋ ਤੁਹਾਡੀ ਕਲਾਉਡ-ਹੋਸਟ ਕੀਤੀ IoT ਸੇਵਾ ਨਾਲ ਜੁੜੇ ਕਿਸੇ ਵੀ IoT ਡਿਵਾਈਸ ਤੋਂ ਭੇਜੇ ਸੁਨੇਹਿਆਂ ਦੇ ਜਵਾਬ ਵਿੱਚ ਬੁਲਾਇਆ ਜਾਂਦਾ ਹੈ। ਤੁਹਾਡਾ ਕੋਡ ਭੇਜੇ ਗਏ ਸਾਰੇ ਸੁਨੇਹਿਆਂ ਨੂੰ ਸੰਭਾਲੇਗਾ, ਪਰ ਸਿਰਫ਼ ਲੋੜ ਪੈਣ ’ਤੇ ਹੀ ਚੱਲੇਗਾ।

✅ ਉਸ ਕੋਡ ’ਤੇ ਮੁੜ ਨਜ਼ਰ ਮਾਰੋ ਜੋ ਤੁਸੀਂ MQTT ਰਾਹੀਂ ਸੁਨੇਹੇ ਸੁਣਨ ਵਾਲੇ ਸਰਵਰ ਕੋਡ ਵਜੋਂ ਲਿਖਿਆ ਸੀ। ਸਰਵਰਲੈੱਸ ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਇਹ ਕਲਾਉਡ ਵਿੱਚ ਕਿਵੇਂ ਚੱਲ ਸਕਦਾ ਹੈ? ਤੁਹਾਡੇ ਖ਼ਿਆਲ ਵਿੱਚ ਸਰਵਰਲੈੱਸ ਕੰਪਿਊਟਿੰਗ ਨੂੰ ਸਮਰਥਨ ਦੇਣ ਲਈ ਕੋਡ ਵਿੱਚ ਕੀ ਬਦਲਾਅ ਕਰਨੇ ਪੈ ਸਕਦੇ ਹਨ?

> 💁 ਕੋਡ ਚਲਾਉਣ ਤੋਂ ਇਲਾਵਾ, ਸਰਵਰਲੈੱਸ ਮਾਡਲ ਹੋਰ ਕਲਾਉਡ ਸੇਵਾਵਾਂ ਤੱਕ ਵੀ ਫੈਲ ਰਿਹਾ ਹੈ। ਉਦਾਹਰਨ ਲਈ, ਕਲਾਉਡ ਵਿੱਚ ਸਰਵਰਲੈੱਸ ਕੀਮਤ ਮਾਡਲ ਵਾਲੇ ਸਰਵਰਲੈੱਸ ਡਾਟਾਬੇਸ ਵੀ ਉਪਲਬਧ ਹਨ। ਇਨ੍ਹਾਂ ਵਿੱਚ ਤੁਸੀਂ ਡਾਟਾਬੇਸ ’ਤੇ ਕੀਤੀ ਹਰ ਬੇਨਤੀ, ਜਿਵੇਂ ਕਿ ਕਵੇਰੀ ਜਾਂ ਇਨਸਰਟ, ਲਈ ਭੁਗਤਾਨ ਕਰਦੇ ਹੋ। ਆਮ ਤੌਰ ’ਤੇ ਕੀਮਤ ਇਸ ਗੱਲ ’ਤੇ ਨਿਰਭਰ ਕਰਦੀ ਹੈ ਕਿ ਬੇਨਤੀ ਪੂਰੀ ਕਰਨ ਲਈ ਕਿੰਨਾ ਕੰਮ ਕੀਤਾ ਗਿਆ। ਮਿਸਾਲ ਵਜੋਂ, ਪ੍ਰਾਇਮਰੀ ਕੀ ’ਤੇ ਇੱਕ ਕਤਾਰ ਚੁਣਨ ਦਾ ਖਰਚਾ ਕਈ ਟੇਬਲਾਂ ਨੂੰ ਜੋੜਨ ਅਤੇ ਹਜ਼ਾਰਾਂ ਕਤਾਰਾਂ ਵਾਪਸ ਕਰਨ ਵਾਲੀ ਗੁੰਝਲਦਾਰ ਕਾਰਵਾਈ ਨਾਲੋਂ ਘੱਟ ਹੋਵੇਗਾ।

## ਇੱਕ ਸਰਵਰਲੈੱਸ ਐਪਲੀਕੇਸ਼ਨ ਬਣਾਓ

Microsoft ਦੀ ਸਰਵਰਲੈੱਸ ਕੰਪਿਊਟਿੰਗ ਸੇਵਾ ਨੂੰ Azure Functions ਕਿਹਾ ਜਾਂਦਾ ਹੈ।

![Azure Functions ਦਾ ਲੋਗੋ](../../../../../translated_images/pa/azure-functions-logo.1cfc8e3204c9c44a.webp)

ਹੇਠਾਂ ਦਿੱਤਾ ਛੋਟਾ ਵੀਡੀਓ Azure Functions ਦੀ ਝਲਕ ਦਿੰਦਾ ਹੈ

[![Azure Functions ਦੀ ਝਲਕ ਵਾਲਾ ਵੀਡੀਓ](https://img.youtube.com/vi/8-jz5f_JyEQ/0.jpg)](https://www.youtube.com/watch?v=8-jz5f_JyEQ)

> 🎥 ਵੀਡੀਓ ਦੇਖਣ ਲਈ ਉੱਪਰ ਦਿੱਤੇ ਚਿੱਤਰ ’ਤੇ ਕਲਿੱਕ ਕਰੋ

✅ ਥੋੜ੍ਹਾ ਸਮਾਂ ਕੱਢ ਕੇ ਖੋਜ ਕਰੋ ਅਤੇ Azure Functions ਦੀ ਝਲਕ ਪੜ੍ਹੋ: [Microsoft Azure Functions ਦਸਤਾਵੇਜ਼](https://docs.microsoft.com/azure/azure-functions/functions-overview?WT.mc_id=academic-17441-jabenn).

Azure Functions ਲਿਖਣ ਲਈ, ਤੁਸੀਂ ਆਪਣੀ ਪਸੰਦ ਦੀ ਭਾਸ਼ਾ ਵਿੱਚ Azure Functions ਐਪ ਨਾਲ ਸ਼ੁਰੂਆਤ ਕਰਦੇ ਹੋ। ਸ਼ੁਰੂ ਤੋਂ ਹੀ Azure Functions Python, JavaScript, TypeScript, C#, F#, Java ਅਤੇ Powershell ਦਾ ਸਮਰਥਨ ਕਰਦਾ ਹੈ। ਇਸ ਪਾਠ ਵਿੱਚ ਤੁਸੀਂ Python ਵਿੱਚ Azure Functions ਐਪ ਲਿਖਣਾ ਸਿੱਖੋਗੇ।

> 💁 Azure Functions ਕਸਟਮ ਹੈਂਡਲਰਾਂ ਦਾ ਵੀ ਸਮਰਥਨ ਕਰਦਾ ਹੈ, ਇਸ ਲਈ ਤੁਸੀਂ HTTP ਬੇਨਤੀਆਂ ਦਾ ਸਮਰਥਨ ਕਰਨ ਵਾਲੀ ਕਿਸੇ ਵੀ ਭਾਸ਼ਾ ਵਿੱਚ ਆਪਣੇ ਫੰਕਸ਼ਨ ਲਿਖ ਸਕਦੇ ਹੋ, ਜਿਸ ਵਿੱਚ COBOL ਵਰਗੀਆਂ ਪੁਰਾਣੀਆਂ ਭਾਸ਼ਾਵਾਂ ਵੀ ਸ਼ਾਮਲ ਹਨ।

Functions ਐਪਾਂ ਵਿੱਚ ਇੱਕ ਜਾਂ ਵੱਧ *ਟ੍ਰਿਗਰ* ਹੁੰਦੇ ਹਨ—ਇਹ ਉਹ ਫੰਕਸ਼ਨ ਹਨ ਜੋ ਇਵੈਂਟਾਂ ਦਾ ਜਵਾਬ ਦਿੰਦੇ ਹਨ। ਇੱਕ Functions ਐਪ ਵਿੱਚ ਕਈ ਟ੍ਰਿਗਰ ਹੋ ਸਕਦੇ ਹਨ ਅਤੇ ਉਹ ਸਾਰੇ ਸਾਂਝੀ ਸੰਰਚਨਾ ਵਰਤ ਸਕਦੇ ਹਨ। ਉਦਾਹਰਨ ਲਈ, ਆਪਣੀ Functions ਐਪ ਦੀ ਸੰਰਚਨਾ ਫ਼ਾਈਲ ਵਿੱਚ ਤੁਸੀਂ ਆਪਣੇ IoT Hub ਦੇ ਕਨੈਕਸ਼ਨ ਵੇਰਵੇ ਰੱਖ ਸਕਦੇ ਹੋ, ਅਤੇ ਐਪ ਦੇ ਸਾਰੇ ਫੰਕਸ਼ਨ ਇਵੈਂਟਾਂ ਨਾਲ ਜੁੜਨ ਅਤੇ ਉਹਨਾਂ ਨੂੰ ਸੁਣਨ ਲਈ ਇਨ੍ਹਾਂ ਦੀ ਵਰਤੋਂ ਕਰ ਸਕਦੇ ਹਨ।

### ਕੰਮ - Azure Functions ਟੂਲਿੰਗ ਸਥਾਪਤ ਕਰੋ

> ਲਿਖੇ ਜਾਣ ਦੇ ਸਮੇਂ, Azure Functions ਦੇ ਕੋਡ ਟੂਲ Python ਪ੍ਰੋਜੈਕਟਾਂ ਨਾਲ Apple Silicon ’ਤੇ ਪੂਰੀ ਤਰ੍ਹਾਂ ਕੰਮ ਨਹੀਂ ਕਰਦੇ। ਇਸ ਦੀ ਬਜਾਏ ਤੁਹਾਨੂੰ Intel-ਅਧਾਰਿਤ Mac, Windows PC ਜਾਂ Linux PC ਵਰਤਣਾ ਪਵੇਗਾ।

Azure Functions ਦੀ ਇੱਕ ਵਧੀਆ ਖ਼ਾਸੀਅਤ ਇਹ ਹੈ ਕਿ ਤੁਸੀਂ ਇਨ੍ਹਾਂ ਨੂੰ ਸਥਾਨਕ ਤੌਰ ’ਤੇ ਚਲਾ ਸਕਦੇ ਹੋ। ਕਲਾਉਡ ਵਿੱਚ ਵਰਤਿਆ ਜਾਣ ਵਾਲਾ ਉਹੀ ਰਨਟਾਈਮ ਤੁਹਾਡੇ ਕੰਪਿਊਟਰ ’ਤੇ ਚਲਾਇਆ ਜਾ ਸਕਦਾ ਹੈ, ਜਿਸ ਨਾਲ ਤੁਸੀਂ IoT ਸੁਨੇਹਿਆਂ ਦਾ ਜਵਾਬ ਦੇਣ ਵਾਲਾ ਕੋਡ ਲਿਖ ਕੇ ਸਥਾਨਕ ਤੌਰ ’ਤੇ ਚਲਾ ਸਕਦੇ ਹੋ। ਇਵੈਂਟਾਂ ਸੰਭਾਲੇ ਜਾਣ ਦੌਰਾਨ ਤੁਸੀਂ ਆਪਣੇ ਕੋਡ ਨੂੰ ਡੀਬੱਗ ਵੀ ਕਰ ਸਕਦੇ ਹੋ। ਜਦੋਂ ਤੁਸੀਂ ਆਪਣੇ ਕੋਡ ਤੋਂ ਸੰਤੁਸ਼ਟ ਹੋਵੋ, ਤਾਂ ਇਸਨੂੰ ਕਲਾਉਡ ਵਿੱਚ ਡਿਪਲੌਇ ਕੀਤਾ ਜਾ ਸਕਦਾ ਹੈ।

Azure Functions ਟੂਲਿੰਗ CLI ਵਜੋਂ ਉਪਲਬਧ ਹੈ, ਜਿਸਨੂੰ Azure Functions Core Tools ਕਿਹਾ ਜਾਂਦਾ ਹੈ।

1. Azure Functions Core Tools ਦਸਤਾਵੇਜ਼ ਵਿੱਚ ਦਿੱਤੀਆਂ ਹਦਾਇਤਾਂ ਦੀ ਪਾਲਣਾ ਕਰਕੇ Azure Functions ਦੇ ਕੋਰ ਟੂਲ ਸਥਾਪਤ ਕਰੋ: [Azure Functions Core Tools ਦਸਤਾਵੇਜ਼](https://docs.microsoft.com/azure/azure-functions/functions-run-local?WT.mc_id=academic-17441-jabenn)

1. VS Code ਲਈ Azure Functions ਐਕਸਟੈਂਸ਼ਨ ਸਥਾਪਤ ਕਰੋ। ਇਹ ਐਕਸਟੈਂਸ਼ਨ Azure Functions ਬਣਾਉਣ, ਡੀਬੱਗ ਕਰਨ ਅਤੇ ਡਿਪਲੌਇ ਕਰਨ ਲਈ ਸਹਾਇਤਾ ਦਿੰਦੀ ਹੈ। VS Code ਵਿੱਚ ਇਸ ਐਕਸਟੈਂਸ਼ਨ ਨੂੰ ਸਥਾਪਤ ਕਰਨ ਦੀਆਂ ਹਦਾਇਤਾਂ ਲਈ ਵੇਖੋ: [Azure Functions ਐਕਸਟੈਂਸ਼ਨ ਦਸਤਾਵੇਜ਼](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-azuretools.vscode-azurefunctions) ਇਸ ਐਕਸਟੈਂਸ਼ਨ ਨੂੰ VS Code ਵਿੱਚ ਸਥਾਪਤ ਕਰਨ ਦੀਆਂ ਹਦਾਇਤਾਂ ਲਈ।

ਜਦੋਂ ਤੁਸੀਂ ਆਪਣੀ Azure Functions ਐਪ ਨੂੰ ਕਲਾਉਡ ਵਿੱਚ ਡਿਪਲੌਇ ਕਰਦੇ ਹੋ, ਤਾਂ ਐਪਲੀਕੇਸ਼ਨ ਫ਼ਾਈਲਾਂ ਅਤੇ ਲੌਗ ਫ਼ਾਈਲਾਂ ਵਰਗੀਆਂ ਚੀਜ਼ਾਂ ਸੰਭਾਲਣ ਲਈ ਇਸਨੂੰ ਥੋੜ੍ਹੀ ਕਲਾਉਡ ਸਟੋਰੇਜ ਦੀ ਲੋੜ ਹੁੰਦੀ ਹੈ। ਜਦੋਂ ਤੁਸੀਂ ਆਪਣੀ Functions ਐਪ ਸਥਾਨਕ ਤੌਰ ’ਤੇ ਚਲਾਉਂਦੇ ਹੋ, ਤਾਂ ਤੁਹਾਨੂੰ ਫਿਰ ਵੀ ਕਲਾਉਡ ਸਟੋਰੇਜ ਨਾਲ ਜੁੜਨ ਦੀ ਲੋੜ ਹੁੰਦੀ ਹੈ। ਪਰ ਅਸਲ ਕਲਾਉਡ ਸਟੋਰੇਜ ਵਰਤਣ ਦੀ ਬਜਾਏ ਤੁਸੀਂ ਇੱਕ ਸਟੋਰੇਜ ਇਮੂਲੇਟਰ ਵਰਤ ਸਕਦੇ ਹੋ, ਜਿਸਨੂੰ [Azurite](https://github.com/Azure/Azurite)ਕਿਹਾ ਜਾਂਦਾ ਹੈ। ਇਹ ਸਥਾਨਕ ਤੌਰ ’ਤੇ ਚੱਲਦਾ ਹੈ, ਪਰ ਕਲਾਉਡ ਸਟੋਰੇਜ ਵਾਂਗ ਕੰਮ ਕਰਦਾ ਹੈ।

> 🎓 Azure ਵਿੱਚ, Azure Functions ਵੱਲੋਂ ਵਰਤੀ ਜਾਂਦੀ ਸਟੋਰੇਜ Azure Storage Account ਹੁੰਦੀ ਹੈ। ਇਹ ਖਾਤੇ ਫ਼ਾਈਲਾਂ, ਬਲੌਬ, ਟੇਬਲਾਂ ਵਿੱਚ ਡਾਟਾ ਜਾਂ ਕਤਾਰਾਂ ਵਿੱਚ ਡਾਟਾ ਸੰਭਾਲ ਸਕਦੇ ਹਨ। ਤੁਸੀਂ ਇੱਕੋ ਸਟੋਰੇਜ ਖਾਤਾ ਕਈ ਐਪਾਂ ਵਿੱਚ ਸਾਂਝਾ ਕਰ ਸਕਦੇ ਹੋ, ਜਿਵੇਂ ਕਿ Functions ਐਪ ਅਤੇ ਵੈੱਬ ਐਪ।

1. Azurite ਇੱਕ Node.js ਐਪ ਹੈ, ਇਸ ਲਈ ਤੁਹਾਨੂੰ Node.js ਸਥਾਪਤ ਕਰਨਾ ਪਵੇਗਾ। ਡਾਊਨਲੋਡ ਅਤੇ ਇੰਸਟਾਲੇਸ਼ਨ ਦੀਆਂ ਹਦਾਇਤਾਂ ਇੱਥੇ ਮਿਲਣਗੀਆਂ: [Node.js ਵੈੱਬਸਾਈਟ](https://nodejs.org/)। ਜੇ ਤੁਸੀਂ Mac ਵਰਤ ਰਹੇ ਹੋ, ਤਾਂ ਤੁਸੀਂ ਇਸਨੂੰ ਇੱਥੋਂ ਵੀ ਸਥਾਪਤ ਕਰ ਸਕਦੇ ਹੋ: [Homebrew](https://formulae.brew.sh/formula/node).

1. ਹੇਠਾਂ ਦਿੱਤੀ ਕਮਾਂਡ ਦੀ ਵਰਤੋਂ ਕਰਕੇ Azurite ਸਥਾਪਤ ਕਰੋ (`npm` ਇੱਕ ਟੂਲ ਹੈ ਜੋ Node.js ਸਥਾਪਤ ਕਰਨ ਵੇਲੇ ਸਥਾਪਤ ਹੁੰਦਾ ਹੈ):

    ```sh
    npm install -g azurite
    ```

1. ਇੱਕ ਫੋਲਡਰ ਬਣਾਓ ਜਿਸਦਾ ਨਾਮ ਹੋਵੇ `azurite` ਤਾਂ ਜੋ Azurite ਇਸ ਵਿੱਚ ਡਾਟਾ ਸੰਭਾਲ ਸਕੇ:

    ```sh
    mkdir azurite
    ```

1. ਇਸ ਨਵੇਂ ਫੋਲਡਰ ਨੂੰ ਦੇ ਕੇ Azurite ਚਲਾਓ:

    ```sh
    azurite --location azurite
    ```

    Azurite ਸਟੋਰੇਜ ਇਮੂਲੇਟਰ ਸ਼ੁਰੂ ਹੋ ਜਾਵੇਗਾ ਅਤੇ ਸਥਾਨਕ Functions ਰਨਟਾਈਮ ਨਾਲ ਜੁੜਨ ਲਈ ਤਿਆਰ ਹੋਵੇਗਾ।

    ```output
    ➜  ~ azurite --location azurite  
    Azurite Blob service is starting at http://127.0.0.1:10000
    Azurite Blob service is successfully listening at http://127.0.0.1:10000
    Azurite Queue service is starting at http://127.0.0.1:10001
    Azurite Queue service is successfully listening at http://127.0.0.1:10001
    Azurite Table service is starting at http://127.0.0.1:10002
    Azurite Table service is successfully listening at http://127.0.0.1:10002
    ```

### ਕੰਮ - Azure Functions ਪ੍ਰੋਜੈਕਟ ਬਣਾਓ

Azure Functions CLI ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਨਵੀਂ Functions ਐਪ ਬਣਾਈ ਜਾ ਸਕਦੀ ਹੈ।

1. ਆਪਣੀ Functions ਐਪ ਲਈ ਇੱਕ ਫੋਲਡਰ ਬਣਾਓ ਅਤੇ ਉਸ ਵਿੱਚ ਜਾਓ। ਇਸਦਾ ਨਾਮ ਰੱਖੋ `soil-moisture-trigger`

    ```sh
    mkdir soil-moisture-trigger
    cd soil-moisture-trigger
    ```

1. ਇਸ ਫੋਲਡਰ ਵਿੱਚ Python ਵਰਚੁਅਲ ਇਨਵਾਇਰਨਮੈਂਟ ਬਣਾਓ:

    ```sh
    python3 -m venv .venv
    ```

1. ਵਰਚੁਅਲ ਇਨਵਾਇਰਨਮੈਂਟ ਸਰਗਰਮ ਕਰੋ:

    * Windows ’ਤੇ:
        * ਜੇ ਤੁਸੀਂ Command Prompt ਜਾਂ Windows Terminal ਰਾਹੀਂ Command Prompt ਵਰਤ ਰਹੇ ਹੋ, ਤਾਂ ਚਲਾਓ:

            ```cmd
            .venv\Scripts\activate.bat
            ```

        * ਜੇ ਤੁਸੀਂ PowerShell ਵਰਤ ਰਹੇ ਹੋ, ਤਾਂ ਚਲਾਓ:

            ```powershell
            .\.venv\Scripts\Activate.ps1
            ```

    * macOS ਜਾਂ Linux ’ਤੇ ਚਲਾਓ:

        ```cmd
        source ./.venv/bin/activate
        ```

    > 💁 ਇਹ ਕਮਾਂਡਾਂ ਉਸੇ ਥਾਂ ਤੋਂ ਚਲਾਉਣੀਆਂ ਚਾਹੀਦੀਆਂ ਹਨ ਜਿੱਥੋਂ ਤੁਸੀਂ ਵਰਚੁਅਲ ਇਨਵਾਇਰਨਮੈਂਟ ਬਣਾਉਣ ਵਾਲੀ ਕਮਾਂਡ ਚਲਾਈ ਸੀ। ਤੁਹਾਨੂੰ ਕਦੇ ਵੀ `.venv` ਫੋਲਡਰ ਦੇ ਅੰਦਰ ਜਾਣ ਦੀ ਲੋੜ ਨਹੀਂ ਪਵੇਗੀ। ਤੁਹਾਨੂੰ ਐਕਟੀਵੇਟ ਕਮਾਂਡ ਅਤੇ ਪੈਕੇਜ ਸਥਾਪਤ ਕਰਨ ਜਾਂ ਕੋਡ ਚਲਾਉਣ ਵਾਲੀਆਂ ਕਮਾਂਡਾਂ ਹਮੇਸ਼ਾ ਉਸੇ ਫੋਲਡਰ ਤੋਂ ਚਲਾਉਣੀਆਂ ਚਾਹੀਦੀਆਂ ਹਨ ਜਿੱਥੋਂ ਤੁਸੀਂ ਵਰਚੁਅਲ ਇਨਵਾਇਰਨਮੈਂਟ ਬਣਾਈ ਸੀ।

1. ਇਸ ਫੋਲਡਰ ਵਿੱਚ Functions ਐਪ ਬਣਾਉਣ ਲਈ ਹੇਠਾਂ ਦਿੱਤੀ ਕਮਾਂਡ ਚਲਾਓ:

    ```sh
    func init --worker-runtime python soil-moisture-trigger
    ```

    ਇਸ ਨਾਲ ਮੌਜੂਦਾ ਫੋਲਡਰ ਵਿੱਚ ਤਿੰਨ ਫ਼ਾਈਲਾਂ ਬਣਨਗੀਆਂ:

    * `host.json` - this JSON document contains settings for your Functions app. You won't need to modify these settings.
    * `local.settings.json` - this JSON document contains settings your app would use when running locally, such as connection strings for your IoT Hub. These settings are local only, and should not be added to source code control. When you deploy the app to the cloud, these settings are not deployed, instead your settings are loaded from application settings. This will be covered later in this lesson.
    * `requirements.txt` - this is a [Pip requirements file](https://pip.pypa.io/en/stable/user_guide/#requirements-files) that contains the Pip packages needed to run your Functions app.

1. ਇਸ `local.settings.json` ਫ਼ਾਈਲ ਵਿੱਚ ਉਸ ਸਟੋਰੇਜ ਖਾਤੇ ਦੀ ਸੈਟਿੰਗ ਹੈ ਜੋ Functions ਐਪ ਵਰਤੇਗੀ। ਇਹ ਮੂਲ ਰੂਪ ਵਿੱਚ ਖਾਲੀ ਹੁੰਦੀ ਹੈ, ਇਸ ਲਈ ਇਸਨੂੰ ਸੈੱਟ ਕਰਨਾ ਲਾਜ਼ਮੀ ਹੈ। Azurite ਸਥਾਨਕ ਸਟੋਰੇਜ ਇਮੂਲੇਟਰ ਨਾਲ ਜੁੜਨ ਲਈ, ਇਹ ਮੁੱਲ ਹੇਠਾਂ ਦਿੱਤੇ ਅਨੁਸਾਰ ਸੈੱਟ ਕਰੋ:

    ```json
    "AzureWebJobsStorage": "UseDevelopmentStorage=true",
    ```

1. requirements ਫ਼ਾਈਲ ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਲੋੜੀਂਦੇ Pip ਪੈਕੇਜ ਸਥਾਪਤ ਕਰੋ:

    ```sh
    pip install -r requirements.txt
    ```

    > 💁 ਲੋੜੀਂਦੇ Pip ਪੈਕੇਜ ਇਸ ਫ਼ਾਈਲ ਵਿੱਚ ਹੋਣੇ ਚਾਹੀਦੇ ਹਨ, ਤਾਂ ਜੋ Functions ਐਪ ਨੂੰ ਕਲਾਉਡ ਵਿੱਚ ਡਿਪਲੌਇ ਕਰਨ ਵੇਲੇ ਰਨਟਾਈਮ ਇਹ ਯਕੀਨੀ ਬਣਾ ਸਕੇ ਕਿ ਸਹੀ ਪੈਕੇਜ ਸਥਾਪਤ ਹੋਣ।

1. ਸਭ ਕੁਝ ਠੀਕ ਤਰ੍ਹਾਂ ਕੰਮ ਕਰ ਰਿਹਾ ਹੈ, ਇਹ ਜਾਂਚਣ ਲਈ ਤੁਸੀਂ Functions ਰਨਟਾਈਮ ਸ਼ੁਰੂ ਕਰ ਸਕਦੇ ਹੋ। ਇਸਨੂੰ ਸ਼ੁਰੂ ਕਰਨ ਲਈ ਹੇਠਾਂ ਦਿੱਤੀ ਕਮਾਂਡ ਚਲਾਓ:

    ```sh
    func start
    ```

    ਤੁਸੀਂ ਰਨਟਾਈਮ ਨੂੰ ਸ਼ੁਰੂ ਹੁੰਦਾ ਦੇਖੋਗੇ ਅਤੇ ਇਹ ਦੱਸੇਗਾ ਕਿ ਉਸਨੂੰ ਕੋਈ ਜੌਬ ਫੰਕਸ਼ਨ ਨਹੀਂ ਮਿਲਿਆ (ਟ੍ਰਿਗਰ).

    ```output
    (.venv) ➜  soil-moisture-trigger func start
    Found Python version 3.9.1 (python3).
    
    Azure Functions Core Tools
    Core Tools Version:       3.0.3442 Commit hash: 6bfab24b2743f8421475d996402c398d2fe4a9e0  (64-bit)
    Function Runtime Version: 3.0.15417.0
    
    [2021-05-05T01:24:46.795Z] No job functions found.
    ```

    > ⚠️ ਜੇ ਤੁਹਾਨੂੰ ਫਾਇਰਵਾਲ ਬਾਰੇ ਸੂਚਨਾ ਮਿਲੇ, ਤਾਂ ਇਸਨੂੰ ਪਹੁੰਚ ਦੀ ਇਜਾਜ਼ਤ ਦਿਓ, ਕਿਉਂਕਿ `func` ਐਪਲੀਕੇਸ਼ਨ ਨੂੰ ਤੁਹਾਡੇ ਨੈੱਟਵਰਕ ਤੋਂ ਪੜ੍ਹਨ ਅਤੇ ਉਸ ’ਤੇ ਲਿਖਣ ਦੇ ਯੋਗ ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ।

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
    > ਤੁਸੀਂ ਇਨ੍ਹਾਂ ਨੂੰ ਅਣਡਿੱਠਾ ਕਰ ਸਕਦੇ ਹੋ, ਬਸ਼ਰਤੇ Functions ਐਪ ਠੀਕ ਤਰ੍ਹਾਂ ਸ਼ੁਰੂ ਹੋਵੇ ਅਤੇ ਚੱਲ ਰਹੇ ਫੰਕਸ਼ਨਾਂ ਦੀ ਸੂਚੀ ਦਿਖਾਏ। ਜਿਵੇਂ ਕਿ ਇਸ ਵਿੱਚ ਦੱਸਿਆ ਗਿਆ ਹੈ: [Microsoft Docs Q&A ’ਤੇ ਇਹ ਸਵਾਲ](https://docs.microsoft.com/answers/questions/396617/azure-functions-core-tools-error-osx-devshmazurefu.html?WT.mc_id=academic-17441-jabenn) ਇਸਨੂੰ ਅਣਡਿੱਠਾ ਕੀਤਾ ਜਾ ਸਕਦਾ ਹੈ।

1. ਦਬਾ ਕੇ Functions ਐਪ ਨੂੰ ਰੋਕੋ `ctrl+c`.

1. ਮੌਜੂਦਾ ਫੋਲਡਰ ਨੂੰ VS Code ਵਿੱਚ ਖੋਲ੍ਹੋ—ਜਾਂ ਤਾਂ VS Code ਖੋਲ੍ਹ ਕੇ ਫਿਰ ਇਹ ਫੋਲਡਰ ਖੋਲ੍ਹੋ, ਜਾਂ ਹੇਠਾਂ ਦਿੱਤੀ ਕਮਾਂਡ ਚਲਾਓ:

    ```sh
    code .
    ```

    VS Code ਤੁਹਾਡੇ Functions ਪ੍ਰੋਜੈਕਟ ਨੂੰ ਪਛਾਣ ਲਵੇਗਾ ਅਤੇ ਇਹ ਸੂਚਨਾ ਦਿਖਾਏਗਾ:

    ```output
    Detected an Azure Functions Project in folder "soil-moisture-trigger" that may have been created outside of
    VS Code. Initialize for optimal use with VS Code?
    ```

    ![ਸੂਚਨਾ](../../../../../translated_images/pa/vscode-azure-functions-init-notification.bd19b49229963edb.webp)

    Select **Yes** from this notification.

1. ਯਕੀਨੀ ਬਣਾਓ ਕਿ VS Code ਟਰਮੀਨਲ ਵਿੱਚ Python ਵਰਚੁਅਲ ਵਾਤਾਵਰਣ ਚੱਲ ਰਿਹਾ ਹੈ। ਲੋੜ ਪਏ ਤਾਂ ਇਸਨੂੰ ਬੰਦ ਕਰਕੇ ਮੁੜ ਚਾਲੂ ਕਰੋ।

## IoT Hub ਇਵੈਂਟ ਟ੍ਰਿਗਰ ਬਣਾਓ

Functions ਐਪ ਤੁਹਾਡੇ ਸਰਵਰਲੈੱਸ ਕੋਡ ਦਾ ਖੋਲ ਹੈ। IoT Hub ਇਵੈਂਟਾਂ ਦਾ ਜਵਾਬ ਦੇਣ ਲਈ, ਤੁਸੀਂ ਇਸ ਐਪ ਵਿੱਚ IoT Hub ਟ੍ਰਿਗਰ ਜੋੜ ਸਕਦੇ ਹੋ। ਇਸ ਟ੍ਰਿਗਰ ਨੂੰ IoT Hub ਨੂੰ ਭੇਜੇ ਜਾਂਦੇ ਸੁਨੇਹਿਆਂ ਦੀ ਸਟ੍ਰੀਮ ਨਾਲ ਜੁੜ ਕੇ ਉਨ੍ਹਾਂ ਦਾ ਜਵਾਬ ਦੇਣਾ ਪਵੇਗਾ। ਸੁਨੇਹਿਆਂ ਦੀ ਇਹ ਸਟ੍ਰੀਮ ਪ੍ਰਾਪਤ ਕਰਨ ਲਈ, ਤੁਹਾਡੇ ਟ੍ਰਿਗਰ ਨੂੰ IoT Hub ਦੇ *ਇਵੈਂਟ ਹੱਬ-ਅਨੁਕੂਲ ਐਂਡਪੌਇੰਟ*.

IoT Hub, Azure Event Hubs ਨਾਮ ਦੀ ਇੱਕ ਹੋਰ Azure ਸੇਵਾ ’ਤੇ ਆਧਾਰਿਤ ਹੈ। Event Hubs ਇੱਕ ਅਜਿਹੀ ਸੇਵਾ ਹੈ ਜੋ ਤੁਹਾਨੂੰ ਸੁਨੇਹੇ ਭੇਜਣ ਅਤੇ ਪ੍ਰਾਪਤ ਕਰਨ ਦਿੰਦੀ ਹੈ। IoT Hub, IoT ਡਿਵਾਈਸਾਂ ਲਈ ਵਿਸ਼ੇਸ਼ਤਾਵਾਂ ਜੋੜ ਕੇ ਇਸ ਸੇਵਾ ਦਾ ਵਿਸਤਾਰ ਕਰਦਾ ਹੈ। IoT Hub ਤੋਂ ਸੁਨੇਹੇ ਪੜ੍ਹਨ ਲਈ ਜੁੜਨ ਦਾ ਤਰੀਕਾ ਉਹੀ ਹੈ ਜੋ Event Hubs ਵਰਤਣ ਵੇਲੇ ਹੁੰਦਾ ਹੈ।

✅ ਖੋਜ ਕਰੋ: Event Hubs ਦੀ ਜਾਣ-ਪਛਾਣ ਪੜ੍ਹੋ [Azure Event Hubs ਦਸਤਾਵੇਜ਼](https://docs.microsoft.com/azure/event-hubs/event-hubs-about?WT.mc_id=academic-17441-jabenn)ਮੂਲ ਵਿਸ਼ੇਸ਼ਤਾਵਾਂ IoT Hub ਨਾਲ ਕਿਵੇਂ ਮਿਲਦੀਆਂ ਹਨ?

ਕਿਸੇ IoT ਡਿਵਾਈਸ ਨੂੰ IoT Hub ਨਾਲ ਜੁੜਨ ਲਈ ਇੱਕ ਗੁਪਤ ਕੁੰਜੀ ਵਰਤਣੀ ਪੈਂਦੀ ਹੈ, ਜੋ ਯਕੀਨੀ ਬਣਾਉਂਦੀ ਹੈ ਕਿ ਸਿਰਫ਼ ਮਨਜ਼ੂਰਸ਼ੁਦਾ ਡਿਵਾਈਸਾਂ ਹੀ ਜੁੜ ਸਕਣ। ਸੁਨੇਹੇ ਪੜ੍ਹਨ ਲਈ ਜੁੜਨ ਵੇਲੇ ਵੀ ਇਹੀ ਗੱਲ ਲਾਗੂ ਹੁੰਦੀ ਹੈ। ਤੁਹਾਡੇ ਕੋਡ ਨੂੰ ਇੱਕ ਕਨੈਕਸ਼ਨ ਸਟ੍ਰਿੰਗ ਦੀ ਲੋੜ ਹੋਵੇਗੀ, ਜਿਸ ਵਿੱਚ ਗੁਪਤ ਕੁੰਜੀ ਦੇ ਨਾਲ IoT Hub ਦੇ ਵੇਰਵੇ ਵੀ ਹੋਣਗੇ।

> 💁 ਤੁਹਾਨੂੰ ਮਿਲਣ ਵਾਲੀ ਡਿਫ਼ਾਲਟ ਕਨੈਕਸ਼ਨ ਸਟ੍ਰਿੰਗ ਵਿੱਚ **iothubowner** ਅਨੁਮਤੀਆਂ ਹੁੰਦੀਆਂ ਹਨ, ਜੋ ਇਸਨੂੰ ਵਰਤਣ ਵਾਲੇ ਕਿਸੇ ਵੀ ਕੋਡ ਨੂੰ IoT Hub ’ਤੇ ਪੂਰੀਆਂ ਅਨੁਮਤੀਆਂ ਦਿੰਦੀਆਂ ਹਨ। ਆਦਰਸ਼ ਤੌਰ ’ਤੇ, ਤੁਹਾਨੂੰ ਲੋੜੀਂਦੀਆਂ ਸਭ ਤੋਂ ਘੱਟ ਅਨੁਮਤੀਆਂ ਨਾਲ ਜੁੜਨਾ ਚਾਹੀਦਾ ਹੈ। ਇਸ ਬਾਰੇ ਅਗਲੇ ਪਾਠ ਵਿੱਚ ਦੱਸਿਆ ਜਾਵੇਗਾ।

ਤੁਹਾਡਾ ਟ੍ਰਿਗਰ ਜੁੜ ਜਾਣ ਤੋਂ ਬਾਅਦ, IoT Hub ਨੂੰ ਭੇਜੇ ਹਰ ਸੁਨੇਹੇ ਲਈ ਫੰਕਸ਼ਨ ਦੇ ਅੰਦਰਲਾ ਕੋਡ ਚਲਾਇਆ ਜਾਵੇਗਾ, ਭਾਵੇਂ ਸੁਨੇਹਾ ਕਿਸੇ ਵੀ ਡਿਵਾਈਸ ਨੇ ਭੇਜਿਆ ਹੋਵੇ। ਸੁਨੇਹਾ ਟ੍ਰਿਗਰ ਨੂੰ ਪੈਰਾਮੀਟਰ ਵਜੋਂ ਦਿੱਤਾ ਜਾਵੇਗਾ।

### ਕੰਮ - ਇਵੈਂਟ ਹੱਬ-ਅਨੁਕੂਲ ਐਂਡਪੌਇੰਟ ਦੀ ਕਨੈਕਸ਼ਨ ਸਟ੍ਰਿੰਗ ਪ੍ਰਾਪਤ ਕਰੋ

1. IoT Hub ਦੇ ਇਵੈਂਟ ਹੱਬ-ਅਨੁਕੂਲ ਐਂਡਪੌਇੰਟ ਲਈ ਕਨੈਕਸ਼ਨ ਸਟ੍ਰਿੰਗ ਪ੍ਰਾਪਤ ਕਰਨ ਵਾਸਤੇ VS Code ਟਰਮੀਨਲ ਵਿੱਚ ਹੇਠਾਂ ਦਿੱਤੀ ਕਮਾਂਡ ਚਲਾਓ:

    ```sh
    az iot hub connection-string show --default-eventhub \
                                      --output table \
                                      --hub-name <hub_name>
    ```

    ਇਸ ਦੀ ਥਾਂ ਬਦਲੋ `<hub_name>` ਉਸ ਨਾਮ ਨਾਲ ਜੋ ਤੁਸੀਂ ਆਪਣੇ IoT Hub ਲਈ ਵਰਤਿਆ ਸੀ।

1. VS Code ਵਿੱਚ, ਖੋਲ੍ਹੋ `local.settings.json` ਫ਼ਾਈਲ। ਇਸ ਦੇ ਅੰਦਰ ਹੇਠਾਂ ਦਿੱਤੀ ਵਾਧੂ ਵੈਲਿਊ ਸ਼ਾਮਲ ਕਰੋ `Values` ਸੈਕਸ਼ਨ:

    ```json
    "IOT_HUB_CONNECTION_STRING": "<connection string>"
    ```

    ਇਸ ਦੀ ਥਾਂ ਬਦਲੋ `<connection string>` ਪਿਛਲੇ ਪੜਾਅ ਦੀ ਵੈਲਿਊ ਨਾਲ। ਇਸਨੂੰ ਵੈਧ JSON ਬਣਾਉਣ ਲਈ ਤੁਹਾਨੂੰ ਉੱਪਰਲੀ ਲਾਈਨ ਤੋਂ ਬਾਅਦ ਕੌਮਾ ਲਗਾਉਣਾ ਪਵੇਗਾ।

### ਕੰਮ - ਇਵੈਂਟ ਟ੍ਰਿਗਰ ਬਣਾਓ

ਹੁਣ ਤੁਸੀਂ ਇਵੈਂਟ ਟ੍ਰਿਗਰ ਬਣਾਉਣ ਲਈ ਤਿਆਰ ਹੋ।

1. VS Code ਟਰਮੀਨਲ ਵਿੱਚੋਂ, `soil-moisture-trigger` ਫੋਲਡਰ ਦੇ ਅੰਦਰ ਹੇਠਾਂ ਦਿੱਤੀ ਕਮਾਂਡ ਚਲਾਓ:

    ```sh
    func new --name iot-hub-trigger --template "Azure Event Hub trigger"
    ```

    ਇਸ ਨਾਲ ਇੱਕ ਨਵਾਂ ਫੰਕਸ਼ਨ ਬਣਦਾ ਹੈ, ਜਿਸਦਾ ਨਾਮ ਹੈ `iot-hub-trigger`। ਟ੍ਰਿਗਰ IoT Hub ਦੇ ਇਵੈਂਟ ਹੱਬ-ਅਨੁਕੂਲ ਐਂਡਪੌਇੰਟ ਨਾਲ ਜੁੜੇਗਾ, ਇਸ ਲਈ ਤੁਸੀਂ ਇਵੈਂਟ ਹੱਬ ਟ੍ਰਿਗਰ ਵਰਤ ਸਕਦੇ ਹੋ। IoT Hub ਲਈ ਕੋਈ ਖ਼ਾਸ ਟ੍ਰਿਗਰ ਨਹੀਂ ਹੈ।

ਇਸ ਨਾਲ `soil-moisture-trigger` ਫੋਲਡਰ ਦੇ ਅੰਦਰ ਇੱਕ ਫੋਲਡਰ ਬਣੇਗਾ, ਜਿਸਦਾ ਨਾਮ `iot-hub-trigger` ਹੈ ਅਤੇ ਇਸ ਵਿੱਚ ਇਹ ਫੰਕਸ਼ਨ ਸ਼ਾਮਲ ਹੈ। ਇਸ ਫੋਲਡਰ ਵਿੱਚ ਹੇਠਾਂ ਦਿੱਤੀਆਂ ਫ਼ਾਈਲਾਂ ਹੋਣਗੀਆਂ:

* `__init__.py` - ਇਹ Python ਕੋਡ ਫ਼ਾਈਲ ਹੈ, ਜਿਸ ਵਿੱਚ ਟ੍ਰਿਗਰ ਮੌਜੂਦ ਹੈ। ਇਹ ਇਸ ਫੋਲਡਰ ਨੂੰ Python ਮੋਡੀਊਲ ਬਣਾਉਣ ਲਈ Python ਦੀ ਮਿਆਰੀ ਫ਼ਾਈਲ-ਨਾਮ ਪਰੰਪਰਾ ਵਰਤਦੀ ਹੈ।

    ਇਸ ਫ਼ਾਈਲ ਵਿੱਚ ਹੇਠਾਂ ਦਿੱਤਾ ਕੋਡ ਹੋਵੇਗਾ:

    ```python
    import logging

    import azure.functions as func


    def main(event: func.EventHubEvent):
        logging.info('Python EventHub trigger processed an event: %s',
                    event.get_body().decode('utf-8'))
    ```

    ਟ੍ਰਿਗਰ ਦਾ ਮੁੱਖ ਹਿੱਸਾ `main` ਫੰਕਸ਼ਨ ਹੈ। ਇਹੀ ਉਹ ਫੰਕਸ਼ਨ ਹੈ ਜਿਸਨੂੰ IoT Hub ਦੇ ਇਵੈਂਟਾਂ ਨਾਲ ਬੁਲਾਇਆ ਜਾਂਦਾ ਹੈ। ਇਸ ਫੰਕਸ਼ਨ ਵਿੱਚ ਇੱਕ ਪੈਰਾਮੀਟਰ ਹੈ, ਜਿਸਦਾ ਨਾਮ `event` ਹੈ ਅਤੇ ਜਿਸ ਵਿੱਚ ਇੱਕ `EventHubEvent`ਹੁੰਦਾ ਹੈ। ਹਰ ਵਾਰ IoT Hub ਨੂੰ ਸੁਨੇਹਾ ਭੇਜੇ ਜਾਣ ’ਤੇ, ਇਸ ਫੰਕਸ਼ਨ ਨੂੰ ਉਹ ਸੁਨੇਹਾ `event`ਵਜੋਂ ਪਾਸ ਕਰਕੇ ਬੁਲਾਇਆ ਜਾਂਦਾ ਹੈ, ਨਾਲ ਹੀ ਉਹ ਵਿਸ਼ੇਸ਼ਤਾਵਾਂ ਵੀ ਦਿੱਤੀਆਂ ਜਾਂਦੀਆਂ ਹਨ ਜੋ ਪਿਛਲੇ ਪਾਠ ਵਿੱਚ ਵੇਖੀਆਂ ਐਨੋਟੇਸ਼ਨਾਂ ਵਰਗੀਆਂ ਹੁੰਦੀਆਂ ਹਨ।

    The core of this function logs the event.

* `function.json` - ਇਸ ਵਿੱਚ ਟ੍ਰਿਗਰ ਦੀ ਸੰਰਚਨਾ ਹੁੰਦੀ ਹੈ। ਮੁੱਖ ਸੰਰਚਨਾ `bindings`ਨਾਮ ਦੇ ਸੈਕਸ਼ਨ ਵਿੱਚ ਹੁੰਦੀ ਹੈ। ਬਾਈਂਡਿੰਗ, Azure Functions ਅਤੇ ਹੋਰ Azure ਸੇਵਾਵਾਂ ਵਿਚਕਾਰ ਕਨੈਕਸ਼ਨ ਨੂੰ ਕਹਿੰਦੇ ਹਨ। ਇਸ ਫੰਕਸ਼ਨ ਵਿੱਚ ਇਵੈਂਟ ਹੱਬ ਲਈ ਇੱਕ ਇਨਪੁੱਟ ਬਾਈਂਡਿੰਗ ਹੈ - ਇਹ ਇਵੈਂਟ ਹੱਬ ਨਾਲ ਜੁੜਦੀ ਹੈ ਅਤੇ ਡਾਟਾ ਪ੍ਰਾਪਤ ਕਰਦੀ ਹੈ।

    > 💁 ਤੁਸੀਂ ਆਉਟਪੁੱਟ ਬਾਈਂਡਿੰਗ ਵੀ ਬਣਾ ਸਕਦੇ ਹੋ, ਤਾਂ ਜੋ ਫੰਕਸ਼ਨ ਦਾ ਆਉਟਪੁੱਟ ਕਿਸੇ ਹੋਰ ਸੇਵਾ ਨੂੰ ਭੇਜਿਆ ਜਾਵੇ। ਉਦਾਹਰਨ ਲਈ, ਤੁਸੀਂ ਡਾਟਾਬੇਸ ਲਈ ਆਉਟਪੁੱਟ ਬਾਈਂਡਿੰਗ ਜੋੜ ਕੇ ਫੰਕਸ਼ਨ ਤੋਂ IoT Hub ਇਵੈਂਟ ਵਾਪਸ ਕਰ ਸਕਦੇ ਹੋ, ਅਤੇ ਇਹ ਆਪਣੇ ਆਪ ਡਾਟਾਬੇਸ ਵਿੱਚ ਸ਼ਾਮਲ ਹੋ ਜਾਵੇਗਾ।

    ✅ ਖੋਜ ਕਰੋ: ਬਾਈਂਡਿੰਗਾਂ ਬਾਰੇ ਪੜ੍ਹੋ [Azure Functions ਟ੍ਰਿਗਰਾਂ ਅਤੇ ਬਾਈਂਡਿੰਗਾਂ ਦੇ ਸੰਕਲਪਾਂ ਦਾ ਦਸਤਾਵੇਜ਼](https://docs.microsoft.com/azure/azure-functions/functions-triggers-bindings?WT.mc_id=academic-17441-jabenn&tabs=python).

    ਇਹ `bindings` ਸੈਕਸ਼ਨ ਬਾਈਂਡਿੰਗ ਦੀ ਸੰਰਚਨਾ ਸ਼ਾਮਲ ਕਰਦਾ ਹੈ। ਦਿਲਚਸਪੀ ਵਾਲੀਆਂ ਵੈਲਿਊਆਂ ਇਹ ਹਨ:

  * `"type": "eventHubTrigger"` - ਇਹ ਫੰਕਸ਼ਨ ਨੂੰ ਦੱਸਦਾ ਹੈ ਕਿ ਇਸਨੂੰ ਇਵੈਂਟ ਹੱਬ ਤੋਂ ਇਵੈਂਟ ਸੁਣਨ ਦੀ ਲੋੜ ਹੈ
  * `"name": "events"` - ਇਹ ਇਵੈਂਟ ਹੱਬ ਇਵੈਂਟਾਂ ਲਈ ਵਰਤਿਆ ਜਾਣ ਵਾਲਾ ਪੈਰਾਮੀਟਰ ਨਾਮ ਹੈ। ਇਹ Python ਕੋਡ ਵਿੱਚ `main` ਫੰਕਸ਼ਨ ਦੇ ਪੈਰਾਮੀਟਰ ਨਾਮ ਨਾਲ ਮੇਲ ਖਾਂਦਾ ਹੈ।
  * `"direction": "in"` - ਇਹ ਇੱਕ ਇਨਪੁੱਟ ਬਾਈਂਡਿੰਗ ਹੈ; ਇਵੈਂਟ ਹੱਬ ਤੋਂ ਡਾਟਾ ਫੰਕਸ਼ਨ ਵਿੱਚ ਆਉਂਦਾ ਹੈ
  * `"connection": ""` - ਇਹ ਉਸ ਸੈਟਿੰਗ ਦਾ ਨਾਮ ਨਿਰਧਾਰਤ ਕਰਦਾ ਹੈ ਜਿਸ ਤੋਂ ਕਨੈਕਸ਼ਨ ਸਟ੍ਰਿੰਗ ਪੜ੍ਹਨੀ ਹੈ। ਸਥਾਨਕ ਤੌਰ ’ਤੇ ਚਲਾਉਣ ਵੇਲੇ, ਇਹ ਸੈਟਿੰਗ `local.settings.json` ਫ਼ਾਈਲ ਤੋਂ ਪੜ੍ਹੀ ਜਾਵੇਗੀ।

    > 💁 ਕਨੈਕਸ਼ਨ ਸਟ੍ਰਿੰਗ ਨੂੰ `function.json` ਫ਼ਾਈਲ ਵਿੱਚ ਸਟੋਰ ਨਹੀਂ ਕੀਤਾ ਜਾ ਸਕਦਾ; ਇਸਨੂੰ ਸੈਟਿੰਗਾਂ ਤੋਂ ਪੜ੍ਹਨਾ ਪਵੇਗਾ। ਇਸ ਨਾਲ ਤੁਸੀਂ ਗਲਤੀ ਨਾਲ ਆਪਣੀ ਕਨੈਕਸ਼ਨ ਸਟ੍ਰਿੰਗ ਨੂੰ ਸਾਹਮਣੇ ਆਉਣ ਤੋਂ ਰੋਕ ਸਕਦੇ ਹੋ।

1. ਦੇ ਕਾਰਨ [Azure Functions ਟੈਂਪਲੇਟ ਵਿੱਚ ਇੱਕ ਬੱਗ](https://github.com/Azure/azure-functions-templates/issues/1250)ਹੈ, ਇਸ ਲਈ `function.json` ਵਿੱਚ `cardinality` ਫੀਲਡ ਦੀ ਵੈਲਿਊ ਗ਼ਲਤ ਹੈ। ਇਸ ਫੀਲਡ ਨੂੰ `many` ਤੋਂ ਬਦਲ ਕੇ `one`:

    ```json
    "cardinality": "one",
    ```

1. ਦੀ ਵੈਲਿਊ ਅੱਪਡੇਟ ਕਰੋ `"connection"` ਵਿੱਚ `function.json` ਫ਼ਾਈਲ ਨੂੰ ਉਸ ਨਵੀਂ ਵੈਲਿਊ ਵੱਲ ਸੰਕੇਤ ਕਰਨ ਲਈ ਜੋ ਤੁਸੀਂ `local.settings.json` ਫ਼ਾਈਲ ਵਿੱਚ ਸ਼ਾਮਲ ਕੀਤੀ ਸੀ:

    ```json
    "connection": "IOT_HUB_CONNECTION_STRING",
    ```

    > 💁 ਯਾਦ ਰੱਖੋ - ਇਸਨੂੰ ਸੈਟਿੰਗ ਵੱਲ ਸੰਕੇਤ ਕਰਨਾ ਚਾਹੀਦਾ ਹੈ, ਅਸਲ ਕਨੈਕਸ਼ਨ ਸਟ੍ਰਿੰਗ ਇਸ ਵਿੱਚ ਨਹੀਂ ਹੋਣੀ ਚਾਹੀਦੀ।

1. ਕਨੈਕਸ਼ਨ ਸਟ੍ਰਿੰਗ ਵਿੱਚ `eventHubName` ਵੈਲਿਊ ਹੁੰਦੀ ਹੈ, ਇਸ ਲਈ `function.json` ਫ਼ਾਈਲ ਵਿੱਚ ਇਸ ਦੀ ਵੈਲਿਊ ਖ਼ਾਲੀ ਕਰਨੀ ਪਵੇਗੀ। ਇਸ ਵੈਲਿਊ ਨੂੰ ਖ਼ਾਲੀ ਸਟ੍ਰਿੰਗ ਨਾਲ ਬਦਲੋ:

    ```json
    "eventHubName": "",
    ```

### ਕੰਮ - ਇਵੈਂਟ ਟ੍ਰਿਗਰ ਚਲਾਓ

1. ਯਕੀਨੀ ਬਣਾਓ ਕਿ ਤੁਸੀਂ IoT Hub ਇਵੈਂਟ ਮਾਨੀਟਰ ਨਹੀਂ ਚਲਾ ਰਹੇ। ਜੇ ਇਹ Functions ਐਪ ਦੇ ਨਾਲ ਹੀ ਚੱਲ ਰਿਹਾ ਹੋਵੇ, ਤਾਂ Functions ਐਪ ਜੁੜ ਕੇ ਇਵੈਂਟਾਂ ਦੀ ਖਪਤ ਨਹੀਂ ਕਰ ਸਕੇਗੀ।

    > 💁 ਕਈ ਐਪਾਂ ਵੱਖ-ਵੱਖ *ਕਨਜ਼ਿਊਮਰ ਗਰੁੱਪਾਂ*. ਦੀ ਵਰਤੋਂ ਕਰਕੇ IoT Hub ਐਂਡਪੌਇੰਟਾਂ ਨਾਲ ਜੁੜ ਸਕਦੀਆਂ ਹਨ। ਇਸ ਬਾਰੇ ਅਗਲੇ ਪਾਠ ਵਿੱਚ ਦੱਸਿਆ ਜਾਵੇਗਾ।

1. Functions ਐਪ ਚਲਾਉਣ ਲਈ VS Code ਟਰਮੀਨਲ ਵਿੱਚ ਹੇਠਾਂ ਦਿੱਤੀ ਕਮਾਂਡ ਚਲਾਓ

    ```sh
    func start
    ```

    Functions ਐਪ ਸ਼ੁਰੂ ਹੋਵੇਗੀ ਅਤੇ `iot-hub-trigger` ਫੰਕਸ਼ਨ ਲੱਭੇਗੀ। ਫਿਰ ਇਹ ਪਿਛਲੇ ਦਿਨ ਦੌਰਾਨ IoT Hub ਨੂੰ ਭੇਜੇ ਗਏ ਸਾਰੇ ਇਵੈਂਟਾਂ ਦੀ ਪ੍ਰਕਿਰਿਆ ਕਰੇਗੀ।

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

    ਫੰਕਸ਼ਨ ਨੂੰ ਹਰ ਵਾਰ ਬੁਲਾਏ ਜਾਣ ’ਤੇ ਆਉਟਪੁੱਟ ਵਿੱਚ ਇਸ ਦੇ ਆਲੇ-ਦੁਆਲੇ ਇੱਕ `Executing 'Functions.iot-hub-trigger'`/`Executed 'Functions.iot-hub-trigger'` ਬਲਾਕ ਹੋਵੇਗਾ, ਜਿਸ ਨਾਲ ਤੁਸੀਂ ਵੇਖ ਸਕੋਗੇ ਕਿ ਫੰਕਸ਼ਨ ਦੀ ਹਰ ਵਾਰ ਚੱਲਣ ਦੌਰਾਨ ਕਿੰਨੇ ਸੁਨੇਹਿਆਂ ਦੀ ਪ੍ਰਕਿਰਿਆ ਹੋਈ।

1. ਯਕੀਨੀ ਬਣਾਓ ਕਿ ਤੁਹਾਡੀ IoT ਡਿਵਾਈਸ ਚੱਲ ਰਹੀ ਹੈ। ਤੁਹਾਨੂੰ Functions ਐਪ ਵਿੱਚ ਮਿੱਟੀ ਦੀ ਨਮੀ ਦੇ ਨਵੇਂ ਸੁਨੇਹੇ ਦਿਖਾਈ ਦੇਣਗੇ।

1. Functions ਐਪ ਨੂੰ ਰੋਕੋ ਅਤੇ ਮੁੜ ਚਾਲੂ ਕਰੋ। ਤੁਸੀਂ ਵੇਖੋਗੇ ਕਿ ਇਹ ਪਹਿਲਾਂ ਵਾਲੇ ਸੁਨੇਹਿਆਂ ਦੀ ਮੁੜ ਪ੍ਰਕਿਰਿਆ ਨਹੀਂ ਕਰੇਗੀ, ਸਿਰਫ਼ ਨਵੇਂ ਸੁਨੇਹਿਆਂ ਦੀ ਪ੍ਰਕਿਰਿਆ ਕਰੇਗੀ।

> 💁 VS Code ਤੁਹਾਡੇ Functions ਦੀ ਡੀਬੱਗਿੰਗ ਵੀ ਕਰ ਸਕਦਾ ਹੈ। ਤੁਸੀਂ ਕੋਡ ਦੀ ਹਰ ਲਾਈਨ ਦੇ ਸ਼ੁਰੂ ਵਿੱਚ ਬਾਰਡਰ ’ਤੇ ਕਲਿੱਕ ਕਰਕੇ, ਜਾਂ ਕੋਡ ਦੀ ਲਾਈਨ ’ਤੇ ਕਰਸਰ ਰੱਖ ਕੇ ਅਤੇ *Run -> Toggle breakpoint*, ਚੁਣ ਕੇ ਜਾਂ `F9`ਦਬਾ ਕੇ ਬ੍ਰੇਕਪੁਆਇੰਟ ਲਗਾ ਸਕਦੇ ਹੋ। ਤੁਸੀਂ *Run -> Start debugging*, ਚੁਣ ਕੇ, `F5`ਦਬਾ ਕੇ, ਜਾਂ *Run and debug* ਪੈਨ ਚੁਣ ਕੇ ਅਤੇ **Start debugging** ਬਟਨ ਚੁਣ ਕੇ ਡੀਬੱਗਰ ਸ਼ੁਰੂ ਕਰ ਸਕਦੇ ਹੋ। ਇਸ ਤਰ੍ਹਾਂ ਤੁਸੀਂ ਪ੍ਰਕਿਰਿਆ ਅਧੀਨ ਇਵੈਂਟਾਂ ਦੇ ਵੇਰਵੇ ਵੇਖ ਸਕਦੇ ਹੋ।

#### ਸਮੱਸਿਆ-ਨਿਵਾਰਣ

* ਜੇ ਤੁਹਾਨੂੰ ਹੇਠਾਂ ਦਿੱਤੀ ਗ਼ਲਤੀ ਮਿਲੇ:

    ```output
    The listener for function 'Functions.iot-hub-trigger' was unable to start. Microsoft.WindowsAzure.Storage: Connection refused. System.Net.Http: Connection refused. System.Private.CoreLib: Connection refused.
    ```

    ਜਾਂਚੋ ਕਿ Azurite ਚੱਲ ਰਿਹਾ ਹੈ ਅਤੇ ਤੁਸੀਂ `AzureWebJobsStorage` ਨੂੰ `local.settings.json` ਫ਼ਾਈਲ ਵਿੱਚ `UseDevelopmentStorage=true`.

* ’ਤੇ ਸੈੱਟ ਕੀਤਾ ਹੈ।

    ```output
    System.Private.CoreLib: Exception while executing function: Functions.iot-hub-trigger. System.Private.CoreLib: Result: Failure Exception: AttributeError: 'list' object has no attribute 'get_body'
    ```

    ਜੇ ਤੁਹਾਨੂੰ ਹੇਠਾਂ ਦਿੱਤੀ ਗ਼ਲਤੀ ਮਿਲੇ: `cardinality` ਜਾਂਚੋ ਕਿ ਤੁਸੀਂ `function.json` ਨੂੰ `one`.

* ਫ਼ਾਈਲ ਵਿੱਚ

    ```output
    Azure.Messaging.EventHubs: The path to an Event Hub may be specified as part of the connection string or as a separate value, but not both.  Please verify that your connection string does not have the `EntityPath` token if you are passing an explicit Event Hub name. (Parameter 'connectionString').
    ```

    ’ਤੇ ਸੈੱਟ ਕੀਤਾ ਹੈ। `eventHubName` ਜੇ ਤੁਹਾਨੂੰ ਹੇਠਾਂ ਦਿੱਤੀ ਗ਼ਲਤੀ ਮਿਲੇ: `function.json` ਜਾਂਚੋ ਕਿ ਤੁਸੀਂ

## ਫ਼ਾਈਲ ਵਿੱਚ

ਨੂੰ ਖ਼ਾਲੀ ਸਟ੍ਰਿੰਗ ’ਤੇ ਸੈੱਟ ਕੀਤਾ ਹੈ। *ਸਰਵਰਲੈੱਸ ਕੋਡ ਤੋਂ ਡਾਇਰੈਕਟ ਮੈਥਡ ਬੇਨਤੀਆਂ ਭੇਜੋ*. ਹੁਣ ਤੱਕ ਤੁਹਾਡੀ Functions ਐਪ ਇਵੈਂਟ ਹੱਬ-ਅਨੁਕੂਲ ਐਂਡਪੌਇੰਟ ਰਾਹੀਂ IoT Hub ਦੇ ਸੁਨੇਹੇ ਸੁਣ ਰਹੀ ਹੈ। ਹੁਣ ਤੁਹਾਨੂੰ IoT ਡਿਵਾਈਸ ਨੂੰ ਕਮਾਂਡਾਂ ਭੇਜਣ ਦੀ ਲੋੜ ਹੈ। ਇਹ IoT Hub ਨਾਲ ਇੱਕ ਵੱਖਰੇ ਕਨੈਕਸ਼ਨ ਰਾਹੀਂ ਕੀਤਾ ਜਾਂਦਾ ਹੈ, ਜਿਸ ਵਿੱਚ

ਰਜਿਸਟਰੀ ਮੈਨੇਜਰ

### ਵਰਤਿਆ ਜਾਂਦਾ ਹੈ। ਰਜਿਸਟਰੀ ਮੈਨੇਜਰ ਇੱਕ ਸਾਧਨ ਹੈ ਜੋ ਤੁਹਾਨੂੰ IoT Hub ਨਾਲ ਰਜਿਸਟਰ ਕੀਤੀਆਂ ਡਿਵਾਈਸਾਂ ਵੇਖਣ ਅਤੇ ਉਨ੍ਹਾਂ ਨੂੰ ਕਲਾਊਡ-ਤੋਂ-ਡਿਵਾਈਸ ਸੁਨੇਹੇ ਭੇਜ ਕੇ, ਡਾਇਰੈਕਟ ਮੈਥਡ ਬੇਨਤੀਆਂ ਭੇਜ ਕੇ ਜਾਂ ਡਿਵਾਈਸ ਟਵਿਨ ਅੱਪਡੇਟ ਕਰਕੇ ਸੰਚਾਰ ਕਰਨ ਦਿੰਦਾ ਹੈ। ਤੁਸੀਂ ਇਸਦੀ ਵਰਤੋਂ IoT Hub ਤੋਂ IoT ਡਿਵਾਈਸਾਂ ਰਜਿਸਟਰ ਕਰਨ, ਅੱਪਡੇਟ ਕਰਨ ਜਾਂ ਮਿਟਾਉਣ ਲਈ ਵੀ ਕਰ ਸਕਦੇ ਹੋ।

1. ਰਜਿਸਟਰੀ ਮੈਨੇਜਰ ਨਾਲ ਜੁੜਨ ਲਈ, ਤੁਹਾਨੂੰ ਇੱਕ ਕਨੈਕਸ਼ਨ ਸਟ੍ਰਿੰਗ ਦੀ ਲੋੜ ਹੈ।

    ```sh
    az iot hub connection-string show --policy-name service \
                                      --output table \
                                      --hub-name <hub_name>
    ```

    ਕੰਮ - ਰਜਿਸਟਰੀ ਮੈਨੇਜਰ ਦੀ ਕਨੈਕਸ਼ਨ ਸਟ੍ਰਿੰਗ ਪ੍ਰਾਪਤ ਕਰੋ `<hub_name>` ਕਨੈਕਸ਼ਨ ਸਟ੍ਰਿੰਗ ਪ੍ਰਾਪਤ ਕਰਨ ਲਈ, ਹੇਠਾਂ ਦਿੱਤੀ ਕਮਾਂਡ ਚਲਾਓ:

    The connection string is requested for the *ServiceConnect* policy using the `--policy-name service` parameter. When you request a connection string, you can specify what permissions that connection string will allow. The ServiceConnect policy allows your code to connect and send messages to IoT devices.

    ✅ Do some research: Read up on the different policies in the [IoT Hub permissions documentation](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-security#iot-hub-permissions?WT.mc_id=academic-17441-jabenn)

1. ਇਸ ਦੀ ਥਾਂ ਬਦਲੋ `local.settings.json` ਉਸ ਨਾਮ ਨਾਲ ਜੋ ਤੁਸੀਂ ਆਪਣੇ IoT Hub ਲਈ ਵਰਤਿਆ ਸੀ। `Values` VS Code ਵਿੱਚ, ਖੋਲ੍ਹੋ

    ```json
    "REGISTRY_MANAGER_CONNECTION_STRING": "<connection string>"
    ```

    ਫ਼ਾਈਲ। ਇਸ ਦੇ ਅੰਦਰ ਹੇਠਾਂ ਦਿੱਤੀ ਵਾਧੂ ਵੈਲਿਊ ਸ਼ਾਮਲ ਕਰੋ `<connection string>` ਸੈਕਸ਼ਨ:

### ਇਸ ਦੀ ਥਾਂ ਪਿਛਲੇ ਪੜਾਅ ਦੀ ਵੈਲਿਊ ਲਗਾਓ। ਇਸਨੂੰ ਵੈਧ JSON ਬਣਾਉਣ ਲਈ ਤੁਹਾਨੂੰ ਉੱਪਰਲੀ ਲਾਈਨ ਤੋਂ ਬਾਅਦ ਕੌਮਾ ਲਗਾਉਣਾ ਪਵੇਗਾ।

1. ਕੰਮ - ਕਿਸੇ ਡਿਵਾਈਸ ਨੂੰ ਡਾਇਰੈਕਟ ਮੈਥਡ ਬੇਨਤੀ ਭੇਜੋ `requirements.txt` ਰਜਿਸਟਰੀ ਮੈਨੇਜਰ ਲਈ SDK ਇੱਕ Pip ਪੈਕੇਜ ਰਾਹੀਂ ਉਪਲਬਧ ਹੈ। ਇਸ ਪੈਕੇਜ ਦੀ ਨਿਰਭਰਤਾ ਜੋੜਨ ਲਈ

    ```sh
    azure-iot-hub
    ```

1. ਫ਼ਾਈਲ ਵਿੱਚ ਹੇਠਾਂ ਦਿੱਤੀ ਲਾਈਨ ਸ਼ਾਮਲ ਕਰੋ:

    ```sh
    pip install -r requirements.txt
    ```

1. ਯਕੀਨੀ ਬਣਾਓ ਕਿ VS Code ਟਰਮੀਨਲ ਵਿੱਚ ਵਰਚੁਅਲ ਵਾਤਾਵਰਣ ਸਰਗਰਮ ਹੈ ਅਤੇ Pip ਪੈਕੇਜ ਇੰਸਟਾਲ ਕਰਨ ਲਈ ਹੇਠਾਂ ਦਿੱਤੀ ਕਮਾਂਡ ਚਲਾਓ: `__init__.py` ਵਿੱਚ ਹੇਠਾਂ ਦਿੱਤੇ ਇੰਪੋਰਟ ਸ਼ਾਮਲ ਕਰੋ

    ```python
    import json
    import os
    from azure.iot.hub import IoTHubRegistryManager
    from azure.iot.hub.models import CloudToDeviceMethod
    ```

    ਫ਼ਾਈਲ:

1. ਇਸ ਨਾਲ ਕੁਝ ਸਿਸਟਮ ਲਾਇਬ੍ਰੇਰੀਆਂ ਦੇ ਨਾਲ-ਨਾਲ ਰਜਿਸਟਰੀ ਮੈਨੇਜਰ ਨਾਲ ਸੰਚਾਰ ਕਰਨ ਅਤੇ ਡਾਇਰੈਕਟ ਮੈਥਡ ਬੇਨਤੀਆਂ ਭੇਜਣ ਵਾਲੀਆਂ ਲਾਇਬ੍ਰੇਰੀਆਂ ਵੀ ਇੰਪੋਰਟ ਹੁੰਦੀਆਂ ਹਨ। `main` ਦੇ ਅੰਦਰੋਂ ਕੋਡ ਹਟਾਓ

1. ਮੈਥਡ, ਪਰ ਮੈਥਡ ਨੂੰ ਜਿਉਂ ਦਾ ਤਿਉਂ ਰੱਖੋ। `main` ਵਿੱਚ

    ```python
    body = json.loads(event.get_body().decode('utf-8'))
    device_id = event.iothub_metadata['connection-device-id']

    logging.info(f'Received message: {body} from {device_id}')
    ```

    ਮੈਥਡ, ਹੇਠਾਂ ਦਿੱਤਾ ਕੋਡ ਸ਼ਾਮਲ ਕਰੋ:

    It then gets the device ID from the annotations passed with the message. The body of the event contains the message sent as telemetry, the `iothub_metadata` dictionary contains properties set by the IoT Hub such as the device ID of the sender, and the time that the message was sent.

    This information is then logged. You will see this logging in the terminal when you run the Function app locally.

1. ਇਹ ਕੋਡ ਇਵੈਂਟ ਦੇ ਬਾਡੀ ਵਿੱਚੋਂ JSON ਸੁਨੇਹਾ ਕੱਢਦਾ ਹੈ, ਜੋ IoT ਡਿਵਾਈਸ ਨੇ ਭੇਜਿਆ ਸੀ।

    ```python
    soil_moisture = body['soil_moisture']

    if soil_moisture > 450:
        direct_method = CloudToDeviceMethod(method_name='relay_on', payload='{}')
    else:
        direct_method = CloudToDeviceMethod(method_name='relay_off', payload='{}')
    ```

    ਇਸ ਦੇ ਹੇਠਾਂ, ਹੇਠਾਂ ਦਿੱਤਾ ਕੋਡ ਸ਼ਾਮਲ ਕਰੋ: `relay_on` ਇਹ ਕੋਡ ਸੁਨੇਹੇ ਵਿੱਚੋਂ ਮਿੱਟੀ ਦੀ ਨਮੀ ਪ੍ਰਾਪਤ ਕਰਦਾ ਹੈ। ਫਿਰ ਇਹ ਮਿੱਟੀ ਦੀ ਨਮੀ ਦੀ ਜਾਂਚ ਕਰਦਾ ਹੈ ਅਤੇ ਵੈਲਿਊ ਦੇ ਆਧਾਰ ’ਤੇ ਡਾਇਰੈਕਟ ਮੈਥਡ ਬੇਨਤੀ ਲਈ ਇੱਕ ਸਹਾਇਕ ਕਲਾਸ ਬਣਾਉਂਦਾ ਹੈ, ਜੋ `relay_off` ਜਾਂ

1. ਡਾਇਰੈਕਟ ਮੈਥਡ ਲਈ ਹੁੰਦੀ ਹੈ। ਮੈਥਡ ਬੇਨਤੀ ਲਈ ਪੇਲੋਡ ਦੀ ਲੋੜ ਨਹੀਂ ਹੁੰਦੀ, ਇਸ ਲਈ ਇੱਕ ਖ਼ਾਲੀ JSON ਦਸਤਾਵੇਜ਼ ਭੇਜਿਆ ਜਾਂਦਾ ਹੈ।

    ```python
    logging.info(f'Sending direct method request for {direct_method.method_name} for device {device_id}')

    registry_manager_connection_string = os.environ['REGISTRY_MANAGER_CONNECTION_STRING']
    registry_manager = IoTHubRegistryManager(registry_manager_connection_string)
    ```

    ਇਸ ਦੇ ਹੇਠਾਂ ਹੇਠਾਂ ਦਿੱਤਾ ਕੋਡ ਸ਼ਾਮਲ ਕਰੋ: `REGISTRY_MANAGER_CONNECTION_STRING` ਇਹ ਕੋਡ `local.settings.json` ਨੂੰ `os.environ` ਫ਼ਾਈਲ ਵਿੱਚੋਂ ਲੋਡ ਕਰਦਾ ਹੈ। ਇਸ ਫ਼ਾਈਲ ਦੀਆਂ ਵੈਲਿਊਆਂ ਵਾਤਾਵਰਣ ਵੇਰੀਏਬਲਾਂ ਵਜੋਂ ਉਪਲਬਧ ਹੁੰਦੀਆਂ ਹਨ ਅਤੇ ਇਨ੍ਹਾਂ ਨੂੰ ਪੜ੍ਹਨ ਲਈ ਤੁਸੀਂ ਵਰਤ ਸਕਦੇ ਹੋ

    > 💁 When this code is deployed to the cloud, the values in the `local.settings.json` file will be set as *Application Settings*, and these can be read from environment variables.

    The code then creates an instance of the Registry Manager helper class using the connection string.

1. ਇਸਦੇ ਹੇਠਾਂ ਇਹ ਕੋਡ ਸ਼ਾਮਲ ਕਰੋ:

    ```python
    registry_manager.invoke_device_method(device_id, direct_method)

    logging.info('Direct method request sent!')
    ```

    ਇਹ ਕੋਡ ਰਜਿਸਟਰੀ ਮੈਨੇਜਰ ਨੂੰ ਸਿੱਧੀ ਵਿਧੀ ਦੀ ਬੇਨਤੀ ਉਸ ਡਿਵਾਈਸ ਨੂੰ ਭੇਜਣ ਲਈ ਕਹਿੰਦਾ ਹੈ ਜਿਸਨੇ ਟੈਲੀਮੈਟਰੀ ਭੇਜੀ ਸੀ।

    > 💁 In the versions of the app you created in earlier lessons using MQTT, the relay control commands were sent to all devices. The code assumed you would only have one device. This version of the code sends the method request to a single device, so would work if you had multiple setups of moisture sensors and relays, sending the right direct method request to the right device.

1. Functions ਐਪ ਚਲਾਓ, ਅਤੇ ਯਕੀਨੀ ਬਣਾਓ ਕਿ ਤੁਹਾਡਾ IoT ਡਿਵਾਈਸ ਡਾਟਾ ਭੇਜ ਰਿਹਾ ਹੈ। ਤੁਸੀਂ ਸੁਨੇਹਿਆਂ ਦੀ ਪ੍ਰਕਿਰਿਆ ਹੁੰਦੀ ਅਤੇ ਸਿੱਧੀ ਵਿਧੀ ਦੀਆਂ ਬੇਨਤੀਆਂ ਭੇਜੀਆਂ ਜਾਂਦੀਆਂ ਦੇਖੋਗੇ। ਮਿੱਟੀ ਦੀ ਨਮੀ ਵਾਲੇ ਸੈਂਸਰ ਨੂੰ ਮਿੱਟੀ ਵਿੱਚੋਂ ਅੰਦਰ-ਬਾਹਰ ਹਿਲਾਓ, ਤਾਂ ਜੋ ਮੁੱਲ ਬਦਲਦੇ ਅਤੇ ਰਿਲੇ ਚਾਲੂ-ਬੰਦ ਹੁੰਦਾ ਦੇਖ ਸਕੋ।

> 💁 ਤੁਸੀਂ ਇਹ ਕੋਡ [code/functions](../../../../../2-farm/lessons/5-migrate-application-to-the-cloud/code/functions) ਫੋਲਡਰ ਵਿੱਚ ਲੱਭ ਸਕਦੇ ਹੋ।

## ਆਪਣਾ ਸਰਵਰਲੈੱਸ ਕੋਡ ਕਲਾਉਡ ਵਿੱਚ ਡਿਪਲੌਇ ਕਰੋ

ਹੁਣ ਤੁਹਾਡਾ ਕੋਡ ਸਥਾਨਕ ਤੌਰ 'ਤੇ ਕੰਮ ਕਰ ਰਿਹਾ ਹੈ, ਇਸ ਲਈ ਅਗਲਾ ਕਦਮ Functions App ਨੂੰ ਕਲਾਉਡ ਵਿੱਚ ਡਿਪਲੌਇ ਕਰਨਾ ਹੈ।

### ਕੰਮ - ਕਲਾਉਡ ਸਰੋਤ ਬਣਾਓ

ਤੁਹਾਡੀ Functions ਐਪ ਨੂੰ Azure ਵਿੱਚ ਇੱਕ Functions App ਸਰੋਤ ਉੱਤੇ ਡਿਪਲੌਇ ਕਰਨਾ ਲੋੜੀਂਦਾ ਹੈ, ਜੋ ਤੁਹਾਡੇ IoT Hub ਲਈ ਬਣਾਏ Resource Group ਦੇ ਅੰਦਰ ਹੋਵੇਗਾ। ਤੁਹਾਨੂੰ Azure ਵਿੱਚ ਇੱਕ Storage Account ਵੀ ਬਣਾਉਣਾ ਪਵੇਗਾ, ਤਾਂ ਜੋ ਸਥਾਨਕ ਤੌਰ 'ਤੇ ਚੱਲ ਰਹੇ ਐਮੂਲੇਟ ਕੀਤੇ ਖਾਤੇ ਦੀ ਥਾਂ ਇਸਦੀ ਵਰਤੋਂ ਕੀਤੀ ਜਾ ਸਕੇ।

1. Storage Account ਬਣਾਉਣ ਲਈ ਇਹ ਕਮਾਂਡ ਚਲਾਓ:

    ```sh
    az storage account create --resource-group soil-moisture-sensor \
                              --sku Standard_LRS \
                              --name <storage_name> 
    ```

    ਬਦਲੋ `<storage_name>` ਨੂੰ ਆਪਣੇ Storage Account ਦੇ ਨਾਮ ਨਾਲ। ਇਹ ਨਾਮ ਵਿਸ਼ਵ ਪੱਧਰ 'ਤੇ ਵਿਲੱਖਣ ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ, ਕਿਉਂਕਿ ਇਹ Storage Account ਤੱਕ ਪਹੁੰਚਣ ਲਈ ਵਰਤੇ ਜਾਣ ਵਾਲੇ URL ਦਾ ਹਿੱਸਾ ਬਣਦਾ ਹੈ। ਇਸ ਨਾਮ ਵਿੱਚ ਸਿਰਫ਼ ਛੋਟੇ ਅੰਗਰੇਜ਼ੀ ਅੱਖਰ ਅਤੇ ਅੰਕ ਵਰਤੇ ਜਾ ਸਕਦੇ ਹਨ, ਹੋਰ ਕੋਈ ਅੱਖਰ ਨਹੀਂ, ਅਤੇ ਨਾਮ ਦੀ ਲੰਬਾਈ ਵੱਧ ਤੋਂ ਵੱਧ 24 ਅੱਖਰ ਹੋ ਸਕਦੀ ਹੈ। ਉਦਾਹਰਨ ਵਜੋਂ `sms` ਵਰਤੋ ਅਤੇ ਅੰਤ ਵਿੱਚ ਕੋਈ ਵਿਲੱਖਣ ਪਛਾਣਕਰਤਾ ਜੋੜੋ, ਜਿਵੇਂ ਕੁਝ ਬੇਤਰਤੀਬ ਸ਼ਬਦ ਜਾਂ ਤੁਹਾਡਾ ਨਾਮ।

    The `--sku Standard_LRS` selects the pricing tier, selecting the lowest cost general-purpose account. There isn't a free tier of storage, and you pay for what you use. The costs are relatively low, with the most expensive storage at less than US$0.05 per month per gigabyte stored.

    ✅ Read up on pricing on the [Azure Storage Account pricing page](https://azure.microsoft.com/pricing/details/storage/?WT.mc_id=academic-17441-jabenn)

1. Function App ਬਣਾਉਣ ਲਈ ਇਹ ਕਮਾਂਡ ਚਲਾਓ:

    ```sh
    az functionapp create --resource-group soil-moisture-sensor \
                          --runtime python \
                          --functions-version 3 \
                          --os-type Linux \
                          --consumption-plan-location <location> \
                          --storage-account <storage_name> \
                          --name <functions_app_name>
    ```

    ਬਦਲੋ `<location>` ਉਸ ਟਿਕਾਣੇ ਨਾਲ ਜੋ ਤੁਸੀਂ ਪਿਛਲੇ ਪਾਠ ਵਿੱਚ Resource Group ਬਣਾਉਂਦੇ ਸਮੇਂ ਵਰਤਿਆ ਸੀ।

    Replace `<storage_name>` with the name of the storage account you created in the previous step.

    Replace `<functions_app_name>` with a unique name for your Functions App. This will need to be globally unique as it forms part of a URL that can be used to access the Functions App. Use something like `soil-moisture-sensor-` and add a unique identifier on the end, like some random words or your name.

    The `--functions-version 3` option sets the version of Azure Functions to use. Version 3 is the latest version.

    The `--os-type Linux` tells the Functions runtime to use Linux as the OS to host these functions. Functions can be hosted on Linux or Windows, depending on the programming language used. Python apps are only supported on Linux.

### ਕੰਮ - ਆਪਣੀਆਂ ਐਪਲੀਕੇਸ਼ਨ ਸੈਟਿੰਗਾਂ ਅੱਪਲੋਡ ਕਰੋ

ਜਦੋਂ ਤੁਸੀਂ ਆਪਣੀ Functions App ਵਿਕਸਿਤ ਕੀਤੀ ਸੀ, ਤਾਂ ਤੁਸੀਂ ਆਪਣੇ IoT Hub ਦੀਆਂ ਕਨੈਕਸ਼ਨ ਸਟ੍ਰਿੰਗਾਂ ਲਈ ਕੁਝ ਸੈਟਿੰਗਾਂ `local.settings.json` ਫਾਈਲ ਵਿੱਚ ਰੱਖੀਆਂ ਸਨ। ਇਹਨਾਂ ਨੂੰ Azure ਵਿੱਚ ਤੁਹਾਡੀ Function App ਦੀਆਂ Application Settings ਵਿੱਚ ਲਿਖਣਾ ਲੋੜੀਂਦਾ ਹੈ, ਤਾਂ ਜੋ ਤੁਹਾਡਾ ਕੋਡ ਇਹਨਾਂ ਦੀ ਵਰਤੋਂ ਕਰ ਸਕੇ।

> 🎓 `local.settings.json` ਫਾਈਲ ਸਿਰਫ਼ ਸਥਾਨਕ ਵਿਕਾਸ ਸੈਟਿੰਗਾਂ ਲਈ ਹੈ, ਅਤੇ ਇਸਨੂੰ GitHub ਵਰਗੇ ਸਰੋਤ ਕੋਡ ਕੰਟਰੋਲ ਵਿੱਚ ਚੈੱਕ-ਇਨ ਨਹੀਂ ਕਰਨਾ ਚਾਹੀਦਾ। ਕਲਾਉਡ ਵਿੱਚ ਡਿਪਲੌਇ ਕਰਨ ਤੋਂ ਬਾਅਦ Application Settings ਵਰਤੀਆਂ ਜਾਂਦੀਆਂ ਹਨ। Application Settings ਕੁੰਜੀ/-ਮੁੱਲ ਦੇ ਜੋੜੇ ਹੁੰਦੇ ਹਨ, ਜੋ ਕਲਾਉਡ ਵਿੱਚ ਹੋਸਟ ਕੀਤੇ ਜਾਂਦੇ ਹਨ ਅਤੇ ਤੁਹਾਡੇ ਕੋਡ ਵਿੱਚ ਜਾਂ ਰਨਟਾਈਮ ਵੱਲੋਂ ਤੁਹਾਡੇ ਕੋਡ ਨੂੰ IoT Hub ਨਾਲ ਜੋੜਦੇ ਸਮੇਂ ਵਾਤਾਵਰਣ ਵੇਰੀਏਬਲਾਂ ਤੋਂ ਪੜ੍ਹੇ ਜਾਂਦੇ ਹਨ।

1. ਇਹ ਸੈੱਟ ਕਰਨ ਲਈ ਹੇਠਾਂ ਦਿੱਤੀ ਕਮਾਂਡ ਚਲਾਓ `IOT_HUB_CONNECTION_STRING` Functions App ਦੀਆਂ Application Settings ਵਿੱਚ ਸੈਟਿੰਗ:

    ```sh
    az functionapp config appsettings set --resource-group soil-moisture-sensor \
                                          --name <functions_app_name> \
                                          --settings "IOT_HUB_CONNECTION_STRING=<connection string>"
    ```

    ਬਦਲੋ `<functions_app_name>` ਉਸ ਨਾਮ ਨਾਲ ਜੋ ਤੁਸੀਂ ਆਪਣੀ Functions App ਲਈ ਵਰਤਿਆ ਸੀ।

    Replace `<connection string>` with the value of `IOT_HUB_CONNECTION_STRING` from your `local.settings.json` file.

1. ਉੱਪਰਲਾ ਕਦਮ ਦੁਹਰਾਓ, ਪਰ ਦਾ ਮੁੱਲ ਸੈੱਟ ਕਰੋ `REGISTRY_MANAGER_CONNECTION_STRING` ਤੋਂ ਆਪਣੇ `local.settings.json` ਫਾਈਲ ਦੇ ਸੰਬੰਧਿਤ ਮੁੱਲ ਨਾਲ।

ਜਦੋਂ ਤੁਸੀਂ ਇਹ ਕਮਾਂਡਾਂ ਚਲਾਉਂਦੇ ਹੋ, ਤਾਂ ਇਹ Function App ਦੀਆਂ ਸਾਰੀਆਂ Application Settings ਦੀ ਸੂਚੀ ਵੀ ਦਿਖਾਉਣਗੀਆਂ। ਤੁਸੀਂ ਇਸਦੀ ਵਰਤੋਂ ਜਾਂਚਣ ਲਈ ਕਰ ਸਕਦੇ ਹੋ ਕਿ ਤੁਹਾਡੇ ਮੁੱਲ ਠੀਕ ਤਰ੍ਹਾਂ ਸੈੱਟ ਹਨ।

> 💁 ਤੁਸੀਂ ਦੇਖੋਗੇ ਕਿ ਲਈ ਇੱਕ ਮੁੱਲ ਪਹਿਲਾਂ ਹੀ ਸੈੱਟ ਹੈ `AzureWebJobsStorage`। ਤੁਹਾਡੀ `local.settings.json` ਫਾਈਲ ਵਿੱਚ, ਇਸਨੂੰ ਸਥਾਨਕ ਸਟੋਰੇਜ ਐਮੂਲੇਟਰ ਵਰਤਣ ਲਈ ਇੱਕ ਮੁੱਲ ਦਿੱਤਾ ਗਿਆ ਸੀ। ਜਦੋਂ ਤੁਸੀਂ Functions App ਬਣਾਈ, ਤਾਂ ਤੁਸੀਂ ਇੱਕ ਪੈਰਾਮੀਟਰ ਵਜੋਂ Storage Account ਦਿੱਤਾ ਸੀ, ਅਤੇ ਇਹ ਸੈਟਿੰਗ ਆਪਣੇ ਆਪ ਸੈੱਟ ਹੋ ਜਾਂਦੀ ਹੈ।

### ਕੰਮ - ਆਪਣੀ Functions App ਨੂੰ ਕਲਾਉਡ ਵਿੱਚ ਡਿਪਲੌਇ ਕਰੋ

ਹੁਣ ਜਦੋਂ Functions App ਤਿਆਰ ਹੈ, ਤੁਹਾਡਾ ਕੋਡ ਡਿਪਲੌਇ ਕੀਤਾ ਜਾ ਸਕਦਾ ਹੈ।

1. ਆਪਣੀ Functions App ਨੂੰ ਪ੍ਰਕਾਸ਼ਿਤ ਕਰਨ ਲਈ VS Code ਟਰਮੀਨਲ ਤੋਂ ਇਹ ਕਮਾਂਡ ਚਲਾਓ:

    ```sh
    func azure functionapp publish <functions_app_name>
    ```

    ਬਦਲੋ `<functions_app_name>` ਉਸ ਨਾਮ ਨਾਲ ਜੋ ਤੁਸੀਂ ਆਪਣੀ Functions App ਲਈ ਵਰਤਿਆ ਸੀ।

ਕੋਡ ਨੂੰ ਪੈਕੇਜ ਕਰਕੇ Functions App ਨੂੰ ਭੇਜਿਆ ਜਾਵੇਗਾ, ਜਿੱਥੇ ਇਸਨੂੰ ਡਿਪਲੌਇ ਕਰਕੇ ਸ਼ੁਰੂ ਕੀਤਾ ਜਾਵੇਗਾ। ਕੰਸੋਲ ਵਿੱਚ ਕਾਫ਼ੀ ਸਾਰਾ ਆਉਟਪੁੱਟ ਆਵੇਗਾ, ਜਿਸਦਾ ਅੰਤ ਡਿਪਲੌਇਮੈਂਟ ਦੀ ਪੁਸ਼ਟੀ ਅਤੇ ਡਿਪਲੌਇ ਕੀਤੇ ਫੰਕਸ਼ਨਾਂ ਦੀ ਸੂਚੀ ਨਾਲ ਹੋਵੇਗਾ। ਇਸ ਮਾਮਲੇ ਵਿੱਚ ਸੂਚੀ ਵਿੱਚ ਸਿਰਫ਼ ਟ੍ਰਿਗਰ ਹੋਵੇਗਾ।

```output
Deployment successful.
Remote build succeeded!
Syncing triggers...
Functions in soil-moisture-sensor:
    iot-hub-trigger - [eventHubTrigger]
```

ਯਕੀਨੀ ਬਣਾਓ ਕਿ ਤੁਹਾਡਾ IoT ਡਿਵਾਈਸ ਚੱਲ ਰਿਹਾ ਹੈ। ਮਿੱਟੀ ਦੀ ਨਮੀ ਬਦਲ ਕੇ, ਜਾਂ ਸੈਂਸਰ ਨੂੰ ਮਿੱਟੀ ਵਿੱਚੋਂ ਅੰਦਰ-ਬਾਹਰ ਹਿਲਾ ਕੇ ਨਮੀ ਦਾ ਪੱਧਰ ਬਦਲੋ। ਮਿੱਟੀ ਦੀ ਨਮੀ ਬਦਲਣ ਨਾਲ ਤੁਸੀਂ ਰਿਲੇ ਨੂੰ ਚਾਲੂ ਅਤੇ ਬੰਦ ਹੁੰਦਾ ਦੇਖੋਗੇ।

---

## 🚀 ਚੁਣੌਤੀ

ਪਿਛਲੇ ਪਾਠ ਵਿੱਚ, ਤੁਸੀਂ ਰਿਲੇ ਚਾਲੂ ਹੋਣ ਵੇਲੇ ਅਤੇ ਬੰਦ ਹੋਣ ਤੋਂ ਥੋੜ੍ਹੀ ਦੇਰ ਬਾਅਦ MQTT ਸੁਨੇਹਿਆਂ ਤੋਂ ਅਨਸਬਸਕ੍ਰਾਈਬ ਕਰਕੇ ਰਿਲੇ ਦਾ ਸਮਾਂ ਸੰਭਾਲਿਆ ਸੀ। ਇੱਥੇ ਤੁਸੀਂ ਇਹ ਤਰੀਕਾ ਨਹੀਂ ਵਰਤ ਸਕਦੇ - ਤੁਸੀਂ ਆਪਣੇ IoT Hub ਟ੍ਰਿਗਰ ਤੋਂ ਅਨਸਬਸਕ੍ਰਾਈਬ ਨਹੀਂ ਕਰ ਸਕਦੇ।

ਸੋਚੋ ਕਿ ਤੁਸੀਂ ਆਪਣੀ Functions App ਵਿੱਚ ਇਸਨੂੰ ਸੰਭਾਲਣ ਦੇ ਹੋਰ ਕਿਹੜੇ ਤਰੀਕੇ ਵਰਤ ਸਕਦੇ ਹੋ।

## ਪਾਠ-ਉਪਰੰਤ ਕਵਿਜ਼

[ਪਾਠ-ਉਪਰੰਤ ਕਵਿਜ਼](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/18)

## ਸਮੀਖਿਆ ਅਤੇ ਸਵੈ-ਅਧਿਐਨ

* ਇਸ ਉੱਤੇ ਸਰਵਰਲੈੱਸ ਕੰਪਿਊਟਿੰਗ ਬਾਰੇ ਪੜ੍ਹੋ: [ਵਿਕੀਪੀਡੀਆ ਦਾ ਸਰਵਰਲੈੱਸ ਕੰਪਿਊਟਿੰਗ ਪੰਨਾ](https://wikipedia.org/wiki/Serverless_computing)
* Azure ਵਿੱਚ ਸਰਵਰਲੈੱਸ ਦੀ ਵਰਤੋਂ ਬਾਰੇ, ਹੋਰ ਉਦਾਹਰਨਾਂ ਸਮੇਤ, ਇੱਥੇ ਪੜ੍ਹੋ: [Azure ਬਲੌਗ ਪੋਸਟ: ਆਪਣੀਆਂ IoT ਲੋੜਾਂ ਲਈ ਸਰਵਰਲੈੱਸ ਬਣੋ](https://azure.microsoft.com/blog/go-serverless-for-your-iot-needs/?WT.mc_id=academic-17441-jabenn)
* Azure Functions ਬਾਰੇ ਹੋਰ ਜਾਣੋ: [Azure Functions YouTube ਚੈਨਲ](https://www.youtube.com/c/AzureFunctions)

## ਅਸਾਈਨਮੈਂਟ

[ਰਿਲੇ ਨੂੰ ਹੱਥੀਂ ਕੰਟਰੋਲ ਕਰਨ ਦੀ ਸਹੂਲਤ ਸ਼ਾਮਲ ਕਰੋ](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ਅਸਵੀਕਾਰੋਪਣ**:
ਇਸ ਦਸਤਾਵੇਜ਼ ਦਾ ਅਨੁਵਾਦ ਏਆਈ ਅਨੁਵਾਦ ਸੇਵਾ [Co-op Translator](https://github.com/Azure/co-op-translator) ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਕੀਤਾ ਗਿਆ ਹੈ। ਜਦੋਂ ਕਿ ਅਸੀਂ ਸਹੀਤਾਵਾਂ ਲਈ ਯਤਨਸ਼ੀਲ ਹਾਂ, ਕਿਰਪਾ ਕਰਕੇ ਧਿਆਨ ਰੱਖੋ ਕਿ ਸਵੈਚਾਲਿਤ ਅਨੁਵਾਦਾਂ ਵਿੱਚ ਗਲਤੀਆਂ ਜਾਂ ਅਸਮੱਤਿਆਵਾਂ ਹੋ ਸਕਦੀਆਂ ਹਨ। ਮੂਲ ਦਸਤਾਵੇਜ਼ ਆਪਣੀ ਮੂਲ ਭਾਸ਼ਾ ਵਿੱਚ ਅਧਿਕਾਰਕ ਸਰੋਤ ਮੰਨਿਆ ਜਾਣਾ ਚਾਹੀਦਾ ਹੈ। ਜਰੂਰੀ ਜਾਣਕਾਰੀ ਲਈ, ਪੇਸ਼ੇਵਰ ਮਨੁੱਖੀ ਅਨੁਵਾਦ ਦੀ ਸਿਫ਼ਾਰਸ਼ ਕੀਤੀ ਜਾਂਦੀ ਹੈ। ਅਸੀਂ ਇਸ ਅਨੁਵਾਦ ਦੇ ਉਪਯੋਗ ਤੋਂ ਪੈਦਾ ਹੋਣ ਵਾਲੀਆਂ ਕਿਸੇ ਵੀ ਗਲਤਫਹਿਮੀਆਂ ਜਾਂ ਗਲਤ ਵਿਆਖਿਆਵਾਂ ਲਈ ਜਵਾਬਦੇਹ ਨਹੀਂ ਹਾਂ।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->