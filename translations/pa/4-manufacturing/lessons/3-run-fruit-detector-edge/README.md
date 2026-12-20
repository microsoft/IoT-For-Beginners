# ਆਪਣੇ ਫਲ ਡਿਟੈਕਟਰ ਨੂੰ ਐਜ 'ਤੇ ਚਲਾਓ

![ਇਸ ਪਾਠ ਦੀ ਸਕੈਚਨੋਟ ਝਲਕ](../../../../../translated_images/pa/lesson-17.bc333c3c35ba8e42.webp)

> ਸਕੈਚਨੋਟ [Nitya Narasimhan](https://github.com/nitya). ਵੱਡੇ ਰੂਪ ਵਿੱਚ ਦੇਖਣ ਲਈ ਚਿੱਤਰ 'ਤੇ ਕਲਿੱਕ ਕਰੋ।

ਇਹ ਵੀਡੀਓ IoT ਡਿਵਾਈਸਾਂ 'ਤੇ ਚਿੱਤਰ ਵਰਗੀਕਰਨ ਮਾਡਲ ਚਲਾਉਣ ਬਾਰੇ ਝਲਕ ਦਿੰਦਾ ਹੈ—ਇਹੀ ਵਿਸ਼ਾ ਇਸ ਪਾਠ ਵਿੱਚ ਕਵਰ ਕੀਤਾ ਗਿਆ ਹੈ।

[![Azure IoT Edge 'ਤੇ Custom Vision AI](https://img.youtube.com/vi/_K5fqGLO8us/0.jpg)](https://www.youtube.com/watch?v=_K5fqGLO8us)

## ਪੂਰਵ-ਲੈਕਚਰ ਕਵਿਜ਼

[ਪੂਰਵ-ਲੈਕਚਰ ਕਵਿਜ਼](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/33)

## ਜਾਣ-ਪਛਾਣ

ਪਿਛਲੇ ਪਾਠ ਵਿੱਚ ਤੁਸੀਂ ਆਪਣੇ ਚਿੱਤਰ ਵਰਗੀਕਰਨ ਮਾਡਲ ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਪੱਕੇ ਅਤੇ ਕੱਚੇ ਫਲਾਂ ਦਾ ਵਰਗੀਕਰਨ ਕੀਤਾ ਸੀ। ਇਸ ਲਈ ਤੁਸੀਂ ਆਪਣੇ IoT ਡਿਵਾਈਸ ਦੇ ਕੈਮਰੇ ਨਾਲ ਖਿੱਚਿਆ ਚਿੱਤਰ ਇੰਟਰਨੈੱਟ ਰਾਹੀਂ ਕਲਾਉਡ ਸੇਵਾ ਨੂੰ ਭੇਜਿਆ ਸੀ। ਇਨ੍ਹਾਂ ਕਾਲਾਂ ਵਿੱਚ ਸਮਾਂ ਲੱਗਦਾ ਹੈ, ਪੈਸਾ ਖਰਚ ਹੁੰਦਾ ਹੈ ਅਤੇ, ਤੁਹਾਡੇ ਵੱਲੋਂ ਵਰਤੇ ਜਾ ਰਹੇ ਚਿੱਤਰ ਡੇਟਾ ਦੀ ਕਿਸਮ ਦੇ ਆਧਾਰ 'ਤੇ, ਗੋਪਨੀਯਤਾ ਨਾਲ ਜੁੜੇ ਪ੍ਰਭਾਵ ਹੋ ਸਕਦੇ ਹਨ।

ਇਸ ਪਾਠ ਵਿੱਚ ਤੁਸੀਂ ਸਿੱਖੋਗੇ ਕਿ ਮਸ਼ੀਨ ਲਰਨਿੰਗ (ML) ਮਾਡਲਾਂ ਨੂੰ ਐਜ 'ਤੇ ਕਿਵੇਂ ਚਲਾਇਆ ਜਾਂਦਾ ਹੈ—ਅਜਿਹੇ IoT ਡਿਵਾਈਸਾਂ 'ਤੇ ਜੋ ਕਲਾਉਡ ਦੀ ਬਜਾਏ ਤੁਹਾਡੇ ਆਪਣੇ ਨੈੱਟਵਰਕ 'ਤੇ ਚੱਲਦੇ ਹਨ। ਤੁਸੀਂ ਐਜ ਕੰਪਿਊਟਿੰਗ ਅਤੇ ਕਲਾਉਡ ਕੰਪਿਊਟਿੰਗ ਦੇ ਫਾਇਦਿਆਂ ਅਤੇ ਨੁਕਸਾਨਾਂ, ਆਪਣੇ AI ਮਾਡਲ ਨੂੰ ਐਜ 'ਤੇ ਤੈਨਾਤ ਕਰਨ ਅਤੇ ਆਪਣੇ IoT ਡਿਵਾਈਸ ਤੋਂ ਇਸ ਤੱਕ ਪਹੁੰਚ ਕਰਨ ਬਾਰੇ ਸਿੱਖੋਗੇ।

ਇਸ ਪਾਠ ਵਿੱਚ ਅਸੀਂ ਇਹ ਵਿਸ਼ੇ ਕਵਰ ਕਰਾਂਗੇ:

* [ਐਜ ਕੰਪਿਊਟਿੰਗ](#edge-computing)
* [Azure IoT Edge](#Azure-IoT-Edge)
* [IoT Edge ਡਿਵਾਈਸ ਰਜਿਸਟਰ ਕਰੋ](#register-an-iot-edge-device)
* [IoT Edge ਡਿਵਾਈਸ ਸੈੱਟ ਅੱਪ ਕਰੋ](#set-up-an-iot-edge-device)
* [ਆਪਣਾ ਮਾਡਲ ਐਕਸਪੋਰਟ ਕਰੋ](#export-your-model)
* [ਆਪਣੇ ਕੰਟੇਨਰ ਨੂੰ ਤੈਨਾਤੀ ਲਈ ਤਿਆਰ ਕਰੋ](#prepare-your-container-for-deployment)
* [ਆਪਣਾ ਕੰਟੇਨਰ ਤੈਨਾਤ ਕਰੋ](#deploy-your-container)
* [ਆਪਣੀ IoT Edge ਡਿਵਾਈਸ ਵਰਤੋ](#use-your-iot-edge-device)

## ਐਜ ਕੰਪਿਊਟਿੰਗ

ਐਜ ਕੰਪਿਊਟਿੰਗ ਵਿੱਚ IoT ਡੇਟਾ ਦੀ ਪ੍ਰਕਿਰਿਆ ਕਰਨ ਵਾਲੇ ਕੰਪਿਊਟਰਾਂ ਨੂੰ ਉਸ ਥਾਂ ਦੇ ਜਿੰਨਾ ਸੰਭਵ ਹੋ ਸਕੇ ਨੇੜੇ ਰੱਖਿਆ ਜਾਂਦਾ ਹੈ ਜਿੱਥੇ ਡੇਟਾ ਬਣਦਾ ਹੈ। ਇਸ ਪ੍ਰਕਿਰਿਆ ਨੂੰ ਕਲਾਉਡ ਵਿੱਚ ਕਰਨ ਦੀ ਬਜਾਏ, ਇਸਨੂੰ ਕਲਾਉਡ ਦੇ ਕਿਨਾਰੇ—ਤੁਹਾਡੇ ਅੰਦਰੂਨੀ ਨੈੱਟਵਰਕ—'ਤੇ ਲਿਆਂਦਾ ਜਾਂਦਾ ਹੈ।

![ਇੱਕ ਆਰਕੀਟੈਕਚਰ ਚਿੱਤਰ ਜਿਸ ਵਿੱਚ ਕਲਾਉਡ ਵਿੱਚ ਇੰਟਰਨੈੱਟ ਸੇਵਾਵਾਂ ਅਤੇ ਸਥਾਨਕ ਨੈੱਟਵਰਕ 'ਤੇ IoT ਡਿਵਾਈਸਾਂ ਦਿਖਾਈਆਂ ਗਈਆਂ ਹਨ](../../../../../translated_images/pa/cloud-without-edge.b4da641f6022c95e.webp)

ਹੁਣ ਤੱਕ ਦੇ ਪਾਠਾਂ ਵਿੱਚ, ਤੁਹਾਡੇ ਡਿਵਾਈਸ ਡੇਟਾ ਇਕੱਠਾ ਕਰਕੇ ਵਿਸ਼ਲੇਸ਼ਣ ਲਈ ਕਲਾਉਡ ਨੂੰ ਭੇਜਦੇ ਰਹੇ ਹਨ, ਜਿੱਥੇ ਸਰਵਰਲੈੱਸ ਫੰਕਸ਼ਨ ਜਾਂ AI ਮਾਡਲ ਚਲਾਏ ਜਾਂਦੇ ਹਨ।

![ਇੱਕ ਆਰਕੀਟੈਕਚਰ ਚਿੱਤਰ ਜਿਸ ਵਿੱਚ ਸਥਾਨਕ ਨੈੱਟਵਰਕ 'ਤੇ IoT ਡਿਵਾਈਸਾਂ ਐਜ ਡਿਵਾਈਸਾਂ ਨਾਲ ਜੁੜਦੀਆਂ ਹਨ ਅਤੇ ਉਹ ਐਜ ਡਿਵਾਈਸਾਂ ਕਲਾਉਡ ਨਾਲ ਜੁੜਦੀਆਂ ਹਨ](../../../../../translated_images/pa/cloud-with-edge.1e26462c62c126fe.webp)

ਐਜ ਕੰਪਿਊਟਿੰਗ ਵਿੱਚ ਕਲਾਉਡ ਸੇਵਾਵਾਂ ਦੇ ਕੁਝ ਹਿੱਸਿਆਂ ਨੂੰ ਕਲਾਉਡ ਤੋਂ ਹਟਾ ਕੇ IoT ਡਿਵਾਈਸਾਂ ਵਾਲੇ ਉਸੇ ਨੈੱਟਵਰਕ 'ਤੇ ਚੱਲਣ ਵਾਲੇ ਕੰਪਿਊਟਰਾਂ 'ਤੇ ਲਿਆਂਦਾ ਜਾਂਦਾ ਹੈ; ਕਲਾਉਡ ਨਾਲ ਸਿਰਫ਼ ਲੋੜ ਪੈਣ 'ਤੇ ਸੰਚਾਰ ਕੀਤਾ ਜਾਂਦਾ ਹੈ। ਉਦਾਹਰਨ ਲਈ, ਤੁਸੀਂ ਫਲਾਂ ਦੇ ਪੱਕਣ ਦਾ ਵਿਸ਼ਲੇਸ਼ਣ ਕਰਨ ਲਈ ਐਜ ਡਿਵਾਈਸਾਂ 'ਤੇ AI ਮਾਡਲ ਚਲਾ ਸਕਦੇ ਹੋ ਅਤੇ ਸਿਰਫ਼ ਵਿਸ਼ਲੇਸ਼ਣ ਦੇ ਨਤੀਜੇ ਕਲਾਉਡ ਨੂੰ ਭੇਜ ਸਕਦੇ ਹੋ, ਜਿਵੇਂ ਕਿ ਪੱਕੇ ਅਤੇ ਕੱਚੇ ਫਲਾਂ ਦੀ ਗਿਣਤੀ।

✅ ਹੁਣ ਤੱਕ ਬਣਾਈਆਂ IoT ਐਪਲੀਕੇਸ਼ਨਾਂ ਬਾਰੇ ਸੋਚੋ। ਉਨ੍ਹਾਂ ਦੇ ਕਿਹੜੇ ਹਿੱਸਿਆਂ ਨੂੰ ਐਜ 'ਤੇ ਲਿਆਂਦਾ ਜਾ ਸਕਦਾ ਹੈ?

### ਫਾਇਦੇ

ਐਜ ਕੰਪਿਊਟਿੰਗ ਦੇ ਫਾਇਦੇ ਹਨ:

1. **ਗਤੀ** - ਐਜ ਕੰਪਿਊਟਿੰਗ ਸਮੇਂ-ਸੰਵੇਦਨਸ਼ੀਲ ਡੇਟਾ ਲਈ ਆਦਰਸ਼ ਹੈ, ਕਿਉਂਕਿ ਕਾਰਵਾਈਆਂ ਇੰਟਰਨੈੱਟ ਰਾਹੀਂ ਕਾਲਾਂ ਕਰਨ ਦੀ ਬਜਾਏ ਡਿਵਾਈਸ ਵਾਲੇ ਉਸੇ ਨੈੱਟਵਰਕ 'ਤੇ ਕੀਤੀਆਂ ਜਾਂਦੀਆਂ ਹਨ। ਇਸ ਨਾਲ ਵੱਧ ਗਤੀ ਮਿਲਦੀ ਹੈ, ਕਿਉਂਕਿ ਅੰਦਰੂਨੀ ਨੈੱਟਵਰਕ ਇੰਟਰਨੈੱਟ ਕਨੈਕਸ਼ਨਾਂ ਨਾਲੋਂ ਕਾਫ਼ੀ ਤੇਜ਼ ਚੱਲ ਸਕਦੇ ਹਨ ਅਤੇ ਡੇਟਾ ਨੂੰ ਬਹੁਤ ਘੱਟ ਦੂਰੀ ਤੈਅ ਕਰਨੀ ਪੈਂਦੀ ਹੈ।

    > 💁 ਇੰਟਰਨੈੱਟ ਕਨੈਕਸ਼ਨਾਂ ਲਈ ਵਰਤੀਆਂ ਜਾਣ ਵਾਲੀਆਂ ਆਪਟੀਕਲ ਕੇਬਲਾਂ ਡੇਟਾ ਨੂੰ ਰੌਸ਼ਨੀ ਦੀ ਗਤੀ ਨਾਲ ਸਫ਼ਰ ਕਰਨ ਦਿੰਦੀਆਂ ਹਨ, ਫਿਰ ਵੀ ਡੇਟਾ ਨੂੰ ਕਲਾਉਡ ਪ੍ਰਦਾਤਾਵਾਂ ਤੱਕ ਦੁਨੀਆ ਭਰ ਵਿੱਚ ਪਹੁੰਚਣ ਵਿੱਚ ਸਮਾਂ ਲੱਗ ਸਕਦਾ ਹੈ। ਉਦਾਹਰਨ ਲਈ, ਜੇ ਤੁਸੀਂ ਯੂਰਪ ਤੋਂ ਅਮਰੀਕਾ ਦੀਆਂ ਕਲਾਉਡ ਸੇਵਾਵਾਂ ਨੂੰ ਡੇਟਾ ਭੇਜ ਰਹੇ ਹੋ, ਤਾਂ ਡੇਟਾ ਨੂੰ ਐਟਲਾਂਟਿਕ ਪਾਰ ਕਰਦੀ ਆਪਟੀਕਲ ਕੇਬਲ ਰਾਹੀਂ ਪਹੁੰਚਣ ਵਿੱਚ ਘੱਟੋ-ਘੱਟ 28ms ਲੱਗਦੇ ਹਨ। ਇਸ ਵਿੱਚ ਡੇਟਾ ਨੂੰ ਟ੍ਰਾਂਸਐਟਲਾਂਟਿਕ ਕੇਬਲ ਤੱਕ ਪਹੁੰਚਣ, ਬਿਜਲਈ ਸਿਗਨਲਾਂ ਨੂੰ ਰੌਸ਼ਨੀ ਦੇ ਸਿਗਨਲਾਂ ਵਿੱਚ ਬਦਲਣ ਅਤੇ ਦੂਜੇ ਪਾਸੇ ਮੁੜ ਬਦਲਣ, ਫਿਰ ਆਪਟੀਕਲ ਕੇਬਲ ਤੋਂ ਕਲਾਉਡ ਪ੍ਰਦਾਤਾ ਤੱਕ ਪਹੁੰਚਣ ਵਿੱਚ ਲੱਗਣ ਵਾਲਾ ਸਮਾਂ ਸ਼ਾਮਲ ਨਹੀਂ ਹੈ।

    ਐਜ ਕੰਪਿਊਟਿੰਗ ਲਈ ਨੈੱਟਵਰਕ ਟ੍ਰੈਫਿਕ ਵੀ ਘੱਟ ਲੋੜੀਂਦਾ ਹੈ, ਜਿਸ ਨਾਲ ਇੰਟਰਨੈੱਟ ਕਨੈਕਸ਼ਨ ਲਈ ਉਪਲਬਧ ਸੀਮਤ ਬੈਂਡਵਿਡਥ 'ਤੇ ਭੀੜ ਕਾਰਨ ਤੁਹਾਡੇ ਡੇਟਾ ਦੀ ਰਫ਼ਤਾਰ ਘਟਣ ਦਾ ਖ਼ਤਰਾ ਘਟਦਾ ਹੈ।

1. **ਦੂਰੋਂ ਪਹੁੰਚ** - ਜਦੋਂ ਕਨੈਕਟੀਵਿਟੀ ਸੀਮਤ ਹੋਵੇ ਜਾਂ ਬਿਲਕੁਲ ਨਾ ਹੋਵੇ, ਜਾਂ ਲਗਾਤਾਰ ਕਨੈਕਸ਼ਨ ਵਰਤਣਾ ਬਹੁਤ ਮਹਿੰਗਾ ਹੋਵੇ, ਤਾਂ ਐਜ ਕੰਪਿਊਟਿੰਗ ਕੰਮ ਕਰਦੀ ਹੈ। ਉਦਾਹਰਨ ਲਈ, ਜਿੱਥੇ ਬੁਨਿਆਦੀ ਢਾਂਚਾ ਸੀਮਤ ਹੋਵੇ, ਅਜਿਹੇ ਮਨੁੱਖੀ ਸਹਾਇਤਾ ਵਾਲੇ ਆਫ਼ਤ-ਪ੍ਰਭਾਵਿਤ ਖੇਤਰਾਂ ਵਿੱਚ ਕੰਮ ਕਰਦੇ ਸਮੇਂ ਜਾਂ ਵਿਕਾਸਸ਼ੀਲ ਦੇਸ਼ਾਂ ਵਿੱਚ।

1. **ਘੱਟ ਖ਼ਰਚ** - ਐਜ ਡਿਵਾਈਸ 'ਤੇ ਡੇਟਾ ਇਕੱਠਾ ਕਰਨ, ਸਟੋਰ ਕਰਨ, ਵਿਸ਼ਲੇਸ਼ਣ ਕਰਨ ਅਤੇ ਕਾਰਵਾਈਆਂ ਸ਼ੁਰੂ ਕਰਨ ਨਾਲ ਕਲਾਉਡ ਸੇਵਾਵਾਂ ਦੀ ਵਰਤੋਂ ਘਟਦੀ ਹੈ, ਜਿਸ ਨਾਲ ਤੁਹਾਡੀ IoT ਐਪਲੀਕੇਸ਼ਨ ਦਾ ਕੁੱਲ ਖ਼ਰਚ ਘਟ ਸਕਦਾ ਹੈ। ਹਾਲ ਹੀ ਵਿੱਚ ਐਜ ਕੰਪਿਊਟਿੰਗ ਲਈ ਬਣਾਏ ਗਏ ਡਿਵਾਈਸਾਂ ਦੀ ਗਿਣਤੀ ਵਧੀ ਹੈ, ਜਿਵੇਂ ਕਿ NVIDIA ਦੇ AI ਐਕਸਲੇਟਰ ਬੋਰਡ [NVIDIA ਦਾ Jetson Nano](https://developer.nvidia.com/embedded/jetson-nano-developer-kit), ਜੋ US$100.

1. **ਗੋਪਨੀਯਤਾ ਅਤੇ ਸੁਰੱਖਿਆ** - ਐਜ ਕੰਪਿਊਟਿੰਗ ਨਾਲ ਡੇਟਾ ਤੁਹਾਡੇ ਨੈੱਟਵਰਕ 'ਤੇ ਹੀ ਰਹਿੰਦਾ ਹੈ ਅਤੇ ਕਲਾਉਡ 'ਤੇ ਅੱਪਲੋਡ ਨਹੀਂ ਹੁੰਦਾ। ਸੰਵੇਦਨਸ਼ੀਲ ਅਤੇ ਵਿਅਕਤੀ ਦੀ ਪਛਾਣ ਕਰ ਸਕਣ ਵਾਲੀ ਜਾਣਕਾਰੀ ਲਈ ਅਕਸਰ ਇਹ ਤਰੀਕਾ ਤਰਜੀਹੀ ਹੁੰਦਾ ਹੈ, ਖ਼ਾਸ ਕਰਕੇ ਕਿਉਂਕਿ ਵਿਸ਼ਲੇਸ਼ਣ ਤੋਂ ਬਾਅਦ ਡੇਟਾ ਸਟੋਰ ਕਰਨ ਦੀ ਲੋੜ ਨਹੀਂ ਹੁੰਦੀ, ਜਿਸ ਨਾਲ ਡੇਟਾ ਲੀਕ ਹੋਣ ਦਾ ਖ਼ਤਰਾ ਕਾਫ਼ੀ ਘਟਦਾ ਹੈ। ਇਸ ਦੀਆਂ ਉਦਾਹਰਨਾਂ ਵਿੱਚ ਡਾਕਟਰੀ ਡੇਟਾ ਅਤੇ ਸੁਰੱਖਿਆ ਕੈਮਰੇ ਦੀ ਫੁਟੇਜ ਸ਼ਾਮਲ ਹਨ।

1. **ਅਸੁਰੱਖਿਅਤ ਡਿਵਾਈਸਾਂ ਨੂੰ ਸੰਭਾਲਣਾ** - ਜੇ ਤੁਹਾਡੇ ਕੋਲ ਜਾਣੀਆਂ-ਪਛਾਣੀਆਂ ਸੁਰੱਖਿਆ ਖਾਮੀਆਂ ਵਾਲੇ ਡਿਵਾਈਸ ਹਨ ਜਿਨ੍ਹਾਂ ਨੂੰ ਤੁਸੀਂ ਸਿੱਧਾ ਆਪਣੇ ਨੈੱਟਵਰਕ ਜਾਂ ਇੰਟਰਨੈੱਟ ਨਾਲ ਨਹੀਂ ਜੋੜਨਾ ਚਾਹੁੰਦੇ, ਤਾਂ ਤੁਸੀਂ ਉਨ੍ਹਾਂ ਨੂੰ ਗੇਟਵੇ IoT Edge ਡਿਵਾਈਸ ਵਾਲੇ ਵੱਖਰੇ ਨੈੱਟਵਰਕ ਨਾਲ ਜੋੜ ਸਕਦੇ ਹੋ। ਇਸ ਐਜ ਡਿਵਾਈਸ ਨੂੰ ਫਿਰ ਤੁਹਾਡੇ ਵੱਡੇ ਨੈੱਟਵਰਕ ਜਾਂ ਇੰਟਰਨੈੱਟ ਨਾਲ ਵੀ ਜੋੜਿਆ ਜਾ ਸਕਦਾ ਹੈ ਅਤੇ ਇਹ ਦੋਹਾਂ ਪਾਸਿਆਂ ਵੱਲ ਡੇਟਾ ਦੇ ਪ੍ਰਵਾਹ ਨੂੰ ਸੰਭਾਲ ਸਕਦਾ ਹੈ।

1. **ਅਸੰਗਤ ਡਿਵਾਈਸਾਂ ਲਈ ਸਹਾਇਤਾ** - ਜੇ ਤੁਹਾਡੇ ਕੋਲ ਅਜਿਹੇ ਡਿਵਾਈਸ ਹਨ ਜੋ IoT Hub ਨਾਲ ਨਹੀਂ ਜੁੜ ਸਕਦੇ—ਮਿਸਾਲ ਵਜੋਂ, ਉਹ ਡਿਵਾਈਸ ਜੋ ਸਿਰਫ਼ HTTP ਕਨੈਕਸ਼ਨਾਂ ਰਾਹੀਂ ਜੁੜ ਸਕਦੇ ਹਨ ਜਾਂ ਜਿਨ੍ਹਾਂ ਵਿੱਚ ਜੁੜਨ ਲਈ ਸਿਰਫ਼ Bluetooth ਹੈ—ਤਾਂ ਤੁਸੀਂ IoT Edge ਡਿਵਾਈਸ ਨੂੰ ਗੇਟਵੇ ਡਿਵਾਈਸ ਵਜੋਂ ਵਰਤ ਕੇ ਸੁਨੇਹੇ IoT Hub ਵੱਲ ਅੱਗੇ ਭੇਜ ਸਕਦੇ ਹੋ।

✅ ਕੁਝ ਖੋਜ ਕਰੋ: ਐਜ ਕੰਪਿਊਟਿੰਗ ਦੇ ਹੋਰ ਕਿਹੜੇ ਫਾਇਦੇ ਹੋ ਸਕਦੇ ਹਨ?

### ਨੁਕਸਾਨ

ਐਜ ਕੰਪਿਊਟਿੰਗ ਦੇ ਕੁਝ ਨੁਕਸਾਨ ਹਨ; ਇਨ੍ਹਾਂ ਹਾਲਾਤਾਂ ਵਿੱਚ ਕਲਾਉਡ ਨੂੰ ਤਰਜੀਹ ਦਿੱਤੀ ਜਾ ਸਕਦੀ ਹੈ:

1. **ਵਿਸਤਾਰ ਅਤੇ ਲਚਕਤਾ** - ਕਲਾਉਡ ਕੰਪਿਊਟਿੰਗ ਸਰਵਰਾਂ ਅਤੇ ਹੋਰ ਸਰੋਤਾਂ ਨੂੰ ਵਧਾ ਜਾਂ ਘਟਾ ਕੇ ਨੈੱਟਵਰਕ ਅਤੇ ਡੇਟਾ ਦੀਆਂ ਲੋੜਾਂ ਮੁਤਾਬਕ ਅਸਲ ਸਮੇਂ ਵਿੱਚ ਢਲ ਸਕਦੀ ਹੈ। ਹੋਰ ਐਜ ਕੰਪਿਊਟਰ ਜੋੜਨ ਲਈ ਹੱਥੀਂ ਹੋਰ ਡਿਵਾਈਸ ਜੋੜਨੇ ਪੈਂਦੇ ਹਨ।

1. **ਭਰੋਸੇਯੋਗਤਾ ਅਤੇ ਲਚਕੀਲਾਪਣ** - ਕਲਾਉਡ ਕੰਪਿਊਟਿੰਗ ਵਾਧੂ ਸੁਰੱਖਿਆ ਅਤੇ ਆਫ਼ਤ ਤੋਂ ਰਿਕਵਰੀ ਲਈ ਅਕਸਰ ਕਈ ਥਾਵਾਂ 'ਤੇ ਕਈ ਸਰਵਰ ਮੁਹੱਈਆ ਕਰਦੀ ਹੈ। ਐਜ 'ਤੇ ਇਹੋ ਜਿਹੀ ਵਾਧੂ ਸੁਰੱਖਿਆ ਲਈ ਵੱਡੇ ਨਿਵੇਸ਼ ਅਤੇ ਕਾਫ਼ੀ ਸੰਰਚਨਾ-ਸਬੰਧੀ ਕੰਮ ਦੀ ਲੋੜ ਹੁੰਦੀ ਹੈ।

1. **ਰੱਖ-ਰਖਾਅ** - ਕਲਾਉਡ ਸੇਵਾ ਪ੍ਰਦਾਤਾ ਸਿਸਟਮ ਦੀ ਸਾਂਭ-ਸੰਭਾਲ ਅਤੇ ਅੱਪਡੇਟ ਮੁਹੱਈਆ ਕਰਦੇ ਹਨ।

✅ ਕੁਝ ਖੋਜ ਕਰੋ: ਐਜ ਕੰਪਿਊਟਿੰਗ ਦੇ ਹੋਰ ਕਿਹੜੇ ਨੁਕਸਾਨ ਹੋ ਸਕਦੇ ਹਨ?

ਇਹ ਨੁਕਸਾਨ ਅਸਲ ਵਿੱਚ ਕਲਾਉਡ ਵਰਤਣ ਦੇ ਫਾਇਦਿਆਂ ਦੇ ਉਲਟ ਹਨ—ਕਲਾਉਡ ਪ੍ਰਦਾਤਾਵਾਂ ਦੀ ਮੁਹਾਰਤ ਅਤੇ ਪੈਮਾਨੇ 'ਤੇ ਭਰੋਸਾ ਕਰਨ ਦੀ ਬਜਾਏ, ਤੁਹਾਨੂੰ ਇਹ ਡਿਵਾਈਸ ਖ਼ੁਦ ਬਣਾਉਣੇ ਅਤੇ ਸੰਭਾਲਣੇ ਪੈਂਦੇ ਹਨ।

ਕੁਝ ਖ਼ਤਰੇ ਐਜ ਕੰਪਿਊਟਿੰਗ ਦੀ ਆਪਣੀ ਪ੍ਰਕਿਰਤੀ ਕਰਕੇ ਘਟ ਜਾਂਦੇ ਹਨ। ਉਦਾਹਰਨ ਲਈ, ਜੇ ਤੁਹਾਡੇ ਕੋਲ ਫੈਕਟਰੀ ਵਿੱਚ ਮਸ਼ੀਨਰੀ ਤੋਂ ਡੇਟਾ ਇਕੱਠਾ ਕਰਨ ਵਾਲਾ ਐਜ ਡਿਵਾਈਸ ਹੈ, ਤਾਂ ਤੁਹਾਨੂੰ ਆਫ਼ਤ ਤੋਂ ਰਿਕਵਰੀ ਦੇ ਕੁਝ ਹਾਲਾਤਾਂ ਬਾਰੇ ਸੋਚਣ ਦੀ ਲੋੜ ਨਹੀਂ ਹੁੰਦੀ। ਜੇ ਫੈਕਟਰੀ ਦੀ ਬਿਜਲੀ ਚਲੀ ਜਾਂਦੀ ਹੈ, ਤਾਂ ਤੁਹਾਨੂੰ ਬੈਕਅੱਪ ਐਜ ਡਿਵਾਈਸ ਦੀ ਲੋੜ ਨਹੀਂ ਹੋਵੇਗੀ, ਕਿਉਂਕਿ ਐਜ ਡਿਵਾਈਸ ਵੱਲੋਂ ਪ੍ਰਕਿਰਿਆ ਕੀਤਾ ਜਾਣ ਵਾਲਾ ਡੇਟਾ ਬਣਾਉਣ ਵਾਲੀਆਂ ਮਸ਼ੀਨਾਂ ਦੀ ਵੀ ਬਿਜਲੀ ਬੰਦ ਹੋਵੇਗੀ।

IoT ਸਿਸਟਮਾਂ ਲਈ, ਤੁਸੀਂ ਅਕਸਰ ਕਲਾਉਡ ਅਤੇ ਐਜ ਕੰਪਿਊਟਿੰਗ ਦਾ ਮਿਲਿਆ-ਜੁਲਿਆ ਰੂਪ ਵਰਤਣਾ ਚਾਹੋਗੇ ਅਤੇ ਸਿਸਟਮ, ਇਸਦੇ ਗਾਹਕਾਂ ਅਤੇ ਇਸਦੀ ਸਾਂਭ-ਸੰਭਾਲ ਕਰਨ ਵਾਲਿਆਂ ਦੀਆਂ ਲੋੜਾਂ ਮੁਤਾਬਕ ਹਰ ਸੇਵਾ ਦਾ ਲਾਭ ਲਵੋਗੇ।

## Azure IoT Edge

![Azure IoT Edge ਦਾ ਲੋਗੋ](../../../../../translated_images/pa/azure-iot-edge-logo.c1c076749b5cba2e.webp)

Azure IoT Edge ਇੱਕ ਸੇਵਾ ਹੈ ਜੋ ਤੁਹਾਡੇ ਵਰਕਲੋਡਾਂ ਨੂੰ ਕਲਾਉਡ ਤੋਂ ਐਜ 'ਤੇ ਲਿਜਾਣ ਵਿੱਚ ਮਦਦ ਕਰ ਸਕਦੀ ਹੈ। ਤੁਸੀਂ ਇੱਕ ਡਿਵਾਈਸ ਨੂੰ ਐਜ ਡਿਵਾਈਸ ਵਜੋਂ ਸੈੱਟ ਅੱਪ ਕਰਦੇ ਹੋ ਅਤੇ ਕਲਾਉਡ ਤੋਂ ਉਸ ਐਜ ਡਿਵਾਈਸ 'ਤੇ ਕੋਡ ਤੈਨਾਤ ਕਰ ਸਕਦੇ ਹੋ। ਇਸ ਨਾਲ ਤੁਸੀਂ ਕਲਾਉਡ ਅਤੇ ਐਜ ਦੀਆਂ ਸਮਰੱਥਾਵਾਂ ਨੂੰ ਮਿਲਾ ਕੇ ਵਰਤ ਸਕਦੇ ਹੋ।

> 🎓 *ਵਰਕਲੋਡ* ਉਸ ਕਿਸੇ ਵੀ ਸੇਵਾ ਲਈ ਵਰਤਿਆ ਜਾਣ ਵਾਲਾ ਸ਼ਬਦ ਹੈ ਜੋ ਕਿਸੇ ਕਿਸਮ ਦਾ ਕੰਮ ਕਰਦੀ ਹੈ, ਜਿਵੇਂ ਕਿ AI ਮਾਡਲ, ਐਪਲੀਕੇਸ਼ਨਾਂ ਜਾਂ ਸਰਵਰਲੈੱਸ ਫੰਕਸ਼ਨ।

ਉਦਾਹਰਨ ਲਈ, ਤੁਸੀਂ ਕਲਾਉਡ ਵਿੱਚ ਚਿੱਤਰ ਵਰਗੀਕਰਨ ਮਾਡਲ ਨੂੰ ਸਿਖਲਾਈ ਦੇ ਸਕਦੇ ਹੋ ਅਤੇ ਫਿਰ ਕਲਾਉਡ ਤੋਂ ਇਸਨੂੰ ਐਜ ਡਿਵਾਈਸ 'ਤੇ ਤੈਨਾਤ ਕਰ ਸਕਦੇ ਹੋ। ਇਸ ਤੋਂ ਬਾਅਦ ਤੁਹਾਡਾ IoT ਡਿਵਾਈਸ ਚਿੱਤਰਾਂ ਨੂੰ ਵਰਗੀਕਰਨ ਲਈ ਐਜ ਡਿਵਾਈਸ ਨੂੰ ਭੇਜਦਾ ਹੈ, ਨਾ ਕਿ ਇੰਟਰਨੈੱਟ ਰਾਹੀਂ। ਜੇ ਤੁਹਾਨੂੰ ਮਾਡਲ ਦਾ ਨਵਾਂ ਸੰਸਕਰਣ ਤੈਨਾਤ ਕਰਨਾ ਹੋਵੇ, ਤਾਂ ਤੁਸੀਂ ਇਸਨੂੰ ਕਲਾਉਡ ਵਿੱਚ ਸਿਖਲਾਈ ਦੇ ਕੇ IoT Edge ਦੀ ਵਰਤੋਂ ਨਾਲ ਐਜ ਡਿਵਾਈਸ 'ਤੇ ਨਵੇਂ ਸੰਸਕਰਣ ਵਿੱਚ ਅੱਪਡੇਟ ਕਰ ਸਕਦੇ ਹੋ।

> 🎓 IoT Edge 'ਤੇ ਤੈਨਾਤ ਕੀਤੇ ਸੌਫਟਵੇਅਰ ਨੂੰ *ਮੋਡੀਊਲ*. ਕਿਹਾ ਜਾਂਦਾ ਹੈ। ਮੂਲ ਰੂਪ ਵਿੱਚ IoT Edge ਉਹ ਮੋਡੀਊਲ ਚਲਾਉਂਦਾ ਹੈ ਜੋ IoT Hub ਨਾਲ ਸੰਚਾਰ ਕਰਦੇ ਹਨ, ਜਿਵੇਂ ਕਿ `edgeAgent` ਅਤੇ `edgeHub` ਮੋਡੀਊਲ। ਜਦੋਂ ਤੁਸੀਂ ਚਿੱਤਰ ਵਰਗੀਕਰਨ ਮਾਡਲ ਤੈਨਾਤ ਕਰਦੇ ਹੋ, ਤਾਂ ਇਹ ਇੱਕ ਵਾਧੂ ਮੋਡੀਊਲ ਵਜੋਂ ਤੈਨਾਤ ਹੁੰਦਾ ਹੈ।

IoT Edge, IoT Hub ਵਿੱਚ ਹੀ ਸ਼ਾਮਲ ਹੈ, ਇਸ ਲਈ ਤੁਸੀਂ ਐਜ ਡਿਵਾਈਸਾਂ ਨੂੰ ਉਸੇ ਸੇਵਾ ਰਾਹੀਂ ਸੰਭਾਲ ਸਕਦੇ ਹੋ ਜਿਸ ਰਾਹੀਂ ਤੁਸੀਂ IoT ਡਿਵਾਈਸਾਂ ਨੂੰ ਸੰਭਾਲਦੇ ਹੋ ਅਤੇ ਉਸੇ ਪੱਧਰ ਦੀ ਸੁਰੱਖਿਆ ਨਾਲ।

IoT Edge ਕੋਡ ਨੂੰ *ਕੰਟੇਨਰਾਂ* ਤੋਂ ਚਲਾਉਂਦਾ ਹੈ—ਇਹ ਸਵੈ-ਨਿਰਭਰ ਐਪਲੀਕੇਸ਼ਨਾਂ ਹੁੰਦੀਆਂ ਹਨ ਜੋ ਤੁਹਾਡੇ ਕੰਪਿਊਟਰ ਦੀਆਂ ਹੋਰ ਐਪਲੀਕੇਸ਼ਨਾਂ ਤੋਂ ਅਲੱਗ ਚਲਾਈਆਂ ਜਾਂਦੀਆਂ ਹਨ। ਜਦੋਂ ਤੁਸੀਂ ਕੰਟੇਨਰ ਚਲਾਉਂਦੇ ਹੋ, ਤਾਂ ਇਹ ਤੁਹਾਡੇ ਕੰਪਿਊਟਰ ਦੇ ਅੰਦਰ ਚੱਲ ਰਹੇ ਵੱਖਰੇ ਕੰਪਿਊਟਰ ਵਾਂਗ ਕੰਮ ਕਰਦਾ ਹੈ, ਜਿਸ ਵਿੱਚ ਆਪਣਾ ਸੌਫਟਵੇਅਰ, ਸੇਵਾਵਾਂ ਅਤੇ ਐਪਲੀਕੇਸ਼ਨਾਂ ਚੱਲਦੀਆਂ ਹਨ। ਆਮ ਤੌਰ 'ਤੇ ਕੰਟੇਨਰ ਤੁਹਾਡੇ ਕੰਪਿਊਟਰ ਦੀ ਕਿਸੇ ਵੀ ਚੀਜ਼ ਤੱਕ ਪਹੁੰਚ ਨਹੀਂ ਕਰ ਸਕਦੇ, ਜਦੋਂ ਤੱਕ ਤੁਸੀਂ ਫੋਲਡਰ ਵਰਗੀਆਂ ਚੀਜ਼ਾਂ ਉਨ੍ਹਾਂ ਨਾਲ ਸਾਂਝੀਆਂ ਨਾ ਕਰੋ। ਇਸ ਤੋਂ ਬਾਅਦ ਕੰਟੇਨਰ ਖੁੱਲ੍ਹੇ ਪੋਰਟ ਰਾਹੀਂ ਸੇਵਾਵਾਂ ਉਪਲਬਧ ਕਰਵਾਉਂਦਾ ਹੈ, ਜਿਸ ਨਾਲ ਤੁਸੀਂ ਜੁੜ ਸਕਦੇ ਹੋ ਜਾਂ ਇਸਨੂੰ ਆਪਣੇ ਨੈੱਟਵਰਕ 'ਤੇ ਉਪਲਬਧ ਕਰਵਾ ਸਕਦੇ ਹੋ।

![ਇੱਕ ਵੈੱਬ ਬੇਨਤੀ ਜੋ ਕੰਟੇਨਰ ਵੱਲ ਭੇਜੀ ਗਈ ਹੈ](../../../../../translated_images/pa/container-web-browser.4ee81dd4f0d8838c.webp)

ਉਦਾਹਰਨ ਲਈ, ਤੁਹਾਡੇ ਕੋਲ ਪੋਰਟ 80—ਡਿਫ਼ਾਲਟ HTTP ਪੋਰਟ—'ਤੇ ਚੱਲਦੀ ਵੈੱਬਸਾਈਟ ਵਾਲਾ ਕੰਟੇਨਰ ਹੋ ਸਕਦਾ ਹੈ ਅਤੇ ਤੁਸੀਂ ਇਸਨੂੰ ਆਪਣੇ ਕੰਪਿਊਟਰ ਤੋਂ ਵੀ ਪੋਰਟ 80 'ਤੇ ਉਪਲਬਧ ਕਰਵਾ ਸਕਦੇ ਹੋ।

✅ ਕੁਝ ਖੋਜ ਕਰੋ: ਕੰਟੇਨਰਾਂ ਅਤੇ Docker ਜਾਂ Moby ਵਰਗੀਆਂ ਸੇਵਾਵਾਂ ਬਾਰੇ ਪੜ੍ਹੋ।

ਤੁਸੀਂ Custom Vision ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਚਿੱਤਰ ਵਰਗੀਕਰਨ ਮਾਡਲ ਡਾਊਨਲੋਡ ਕਰ ਸਕਦੇ ਹੋ ਅਤੇ ਉਨ੍ਹਾਂ ਨੂੰ ਕੰਟੇਨਰਾਂ ਵਜੋਂ ਤੈਨਾਤ ਕਰ ਸਕਦੇ ਹੋ—ਸਿੱਧੇ ਡਿਵਾਈਸ 'ਤੇ ਚਲਾ ਕੇ ਜਾਂ IoT Edge ਰਾਹੀਂ ਤੈਨਾਤ ਕਰਕੇ। ਕੰਟੇਨਰ ਵਿੱਚ ਚੱਲਣ ਤੋਂ ਬਾਅਦ, ਉਨ੍ਹਾਂ ਤੱਕ ਕਲਾਉਡ ਸੰਸਕਰਣ ਵਾਲੇ ਉਸੇ REST API ਰਾਹੀਂ ਪਹੁੰਚਿਆ ਜਾ ਸਕਦਾ ਹੈ, ਪਰ ਐਂਡਪੌਇੰਟ ਕੰਟੇਨਰ ਚਲਾਉਣ ਵਾਲੇ Edge ਡਿਵਾਈਸ ਵੱਲ ਇਸ਼ਾਰਾ ਕਰਦਾ ਹੈ।

## IoT Edge ਡਿਵਾਈਸ ਰਜਿਸਟਰ ਕਰੋ

IoT Edge ਡਿਵਾਈਸ ਵਰਤਣ ਲਈ, ਇਸਨੂੰ IoT Hub ਵਿੱਚ ਰਜਿਸਟਰ ਕਰਨਾ ਲਾਜ਼ਮੀ ਹੈ।

### ਕੰਮ - IoT Edge ਡਿਵਾਈਸ ਰਜਿਸਟਰ ਕਰੋ

1. ਇੱਕ IoT Hub ਬਣਾਓ `fruit-quality-detector` ਰਿਸੋਰਸ ਗਰੁੱਪ ਵਿੱਚ। ਇਸਨੂੰ ਇੱਕ ਵਿਲੱਖਣ ਨਾਮ ਦਿਓ ਜੋ `fruit-quality-detector`.

1. ਦੇ ਆਧਾਰ 'ਤੇ ਹੋਵੇ। ਆਪਣੇ IoT Hub ਵਿੱਚ `fruit-quality-detector-edge` ਨਾਮ ਵਾਲੀ IoT Edge ਡਿਵਾਈਸ ਰਜਿਸਟਰ ਕਰੋ। ਇਹ ਕਰਨ ਵਾਲੀ ਕਮਾਂਡ ਉਸ ਕਮਾਂਡ ਵਰਗੀ ਹੈ ਜੋ ਗੈਰ-ਐਜ ਡਿਵਾਈਸ ਰਜਿਸਟਰ ਕਰਨ ਲਈ ਵਰਤੀ ਜਾਂਦੀ ਹੈ, ਸਿਵਾਏ ਇਸਦੇ ਕਿ ਤੁਸੀਂ `--edge-enabled` ਫਲੈਗ ਦਿੰਦੇ ਹੋ।

    ```sh
    az iot hub device-identity create --edge-enabled \
                                      --device-id fruit-quality-detector-edge \
                                      --hub-name <hub_name>
    ```

    ਨੂੰ ਬਦਲ ਕੇ `<hub_name>` ਆਪਣੇ IoT Hub ਦਾ ਨਾਮ ਦਿਓ।

1. ਹੇਠ ਦਿੱਤੀ ਕਮਾਂਡ ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਆਪਣੀ ਡਿਵਾਈਸ ਲਈ ਕਨੈਕਸ਼ਨ ਸਟ੍ਰਿੰਗ ਪ੍ਰਾਪਤ ਕਰੋ:

    ```sh
    az iot hub device-identity connection-string show --device-id fruit-quality-detector-edge \
                                                      --output table \
                                                      --hub-name <hub_name>
    ```

    ਨੂੰ ਬਦਲ ਕੇ `<hub_name>` ਆਪਣੇ IoT Hub ਦਾ ਨਾਮ ਦਿਓ।

    Take a copy of the connection string that is shown in the output.

## IoT Edge ਡਿਵਾਈਸ ਸੈੱਟ ਅੱਪ ਕਰੋ

ਆਪਣੇ IoT Hub ਵਿੱਚ ਐਜ ਡਿਵਾਈਸ ਦੀ ਰਜਿਸਟ੍ਰੇਸ਼ਨ ਬਣਾਉਣ ਤੋਂ ਬਾਅਦ, ਤੁਸੀਂ ਐਜ ਡਿਵਾਈਸ ਸੈੱਟ ਅੱਪ ਕਰ ਸਕਦੇ ਹੋ।

### ਕੰਮ - IoT Edge Runtime ਇੰਸਟਾਲ ਕਰੋ ਅਤੇ ਸ਼ੁਰੂ ਕਰੋ

**IoT Edge runtime ਸਿਰਫ਼ Linux ਕੰਟੇਨਰ ਚਲਾਉਂਦਾ ਹੈ.** ਇਸਨੂੰ Linux 'ਤੇ ਜਾਂ Linux Virtual Machines ਦੀ ਵਰਤੋਂ ਕਰਕੇ Windows 'ਤੇ ਚਲਾਇਆ ਜਾ ਸਕਦਾ ਹੈ।

* ਜੇ ਤੁਸੀਂ ਆਪਣੇ IoT ਡਿਵਾਈਸ ਵਜੋਂ Raspberry Pi ਵਰਤ ਰਹੇ ਹੋ, ਤਾਂ ਇਸ 'ਤੇ Linux ਦਾ ਸਮਰਥਿਤ ਸੰਸਕਰਣ ਚੱਲਦਾ ਹੈ ਅਤੇ ਇਹ IoT Edge runtime ਹੋਸਟ ਕਰ ਸਕਦਾ ਹੈ। [Microsoft docs ਵਿੱਚ ਦਿੱਤੀ Linux ਲਈ Azure IoT Edge ਇੰਸਟਾਲ ਕਰਨ ਦੀ ਗਾਈਡ](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge?WT.mc_id=academic-17441-jabenn) ਦੀ ਪਾਲਣਾ ਕਰੋ ਤਾਂ ਜੋ IoT Edge ਇੰਸਟਾਲ ਕਰਕੇ ਕਨੈਕਸ਼ਨ ਸਟ੍ਰਿੰਗ ਸੈੱਟ ਕੀਤੀ ਜਾ ਸਕੇ।

    > 💁 ਯਾਦ ਰੱਖੋ, Raspberry Pi OS, Debian Linux ਦਾ ਇੱਕ ਰੂਪ ਹੈ।

* ਜੇ ਤੁਸੀਂ Raspberry Pi ਨਹੀਂ ਵਰਤ ਰਹੇ ਪਰ ਤੁਹਾਡੇ ਕੋਲ Linux ਕੰਪਿਊਟਰ ਹੈ, ਤਾਂ ਤੁਸੀਂ IoT Edge runtime ਚਲਾ ਸਕਦੇ ਹੋ। [Microsoft docs ਵਿੱਚ ਦਿੱਤੀ Linux ਲਈ Azure IoT Edge ਇੰਸਟਾਲ ਕਰਨ ਦੀ ਗਾਈਡ](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge?WT.mc_id=academic-17441-jabenn) ਦੀ ਪਾਲਣਾ ਕਰੋ ਤਾਂ ਜੋ IoT Edge ਇੰਸਟਾਲ ਕਰਕੇ ਕਨੈਕਸ਼ਨ ਸਟ੍ਰਿੰਗ ਸੈੱਟ ਕੀਤੀ ਜਾ ਸਕੇ।

* ਜੇ ਤੁਸੀਂ Windows ਵਰਤ ਰਹੇ ਹੋ, ਤਾਂ ਤੁਸੀਂ ਹੇਠਾਂ ਦਿੱਤੇ ਤਰੀਕੇ ਨਾਲ Linux Virtual Machine ਵਿੱਚ IoT Edge runtime ਇੰਸਟਾਲ ਕਰ ਸਕਦੇ ਹੋ [Microsoft docs ਵਿੱਚ ਦਿੱਤੇ Windows ਡਿਵਾਈਸ 'ਤੇ ਆਪਣਾ ਪਹਿਲਾ IoT Edge ਮੋਡੀਊਲ ਤੈਨਾਤ ਕਰਨ ਵਾਲੀ quickstart ਦੇ IoT Edge runtime ਇੰਸਟਾਲ ਅਤੇ ਸ਼ੁਰੂ ਕਰੋ ਭਾਗ](https://docs.microsoft.com/azure/iot-edge/quickstart?WT.mc_id=academic-17441-jabenn#install-and-start-the-iot-edge-runtime)ਦੀ ਪਾਲਣਾ ਕਰਕੇ। ਜਦੋਂ ਤੁਸੀਂ *ਮੋਡੀਊਲ ਤੈਨਾਤ ਕਰੋ* ਭਾਗ 'ਤੇ ਪਹੁੰਚੋ ਤਾਂ ਰੁਕ ਸਕਦੇ ਹੋ।

* ਜੇ ਤੁਸੀਂ macOS ਵਰਤ ਰਹੇ ਹੋ, ਤਾਂ ਤੁਸੀਂ ਕਲਾਉਡ ਵਿੱਚ ਇੱਕ ਵਰਚੁਅਲ ਮਸ਼ੀਨ (VM) ਬਣਾ ਸਕਦੇ ਹੋ ਜਿਸਨੂੰ ਆਪਣੇ IoT Edge ਡਿਵਾਈਸ ਵਜੋਂ ਵਰਤਿਆ ਜਾ ਸਕੇ। ਇਹ ਉਹ ਕੰਪਿਊਟਰ ਹੁੰਦੇ ਹਨ ਜਿਨ੍ਹਾਂ ਨੂੰ ਤੁਸੀਂ ਕਲਾਉਡ ਵਿੱਚ ਬਣਾ ਕੇ ਇੰਟਰਨੈੱਟ ਰਾਹੀਂ ਪਹੁੰਚ ਸਕਦੇ ਹੋ। ਤੁਸੀਂ IoT Edge ਇੰਸਟਾਲ ਕੀਤੀ ਹੋਈ Linux VM ਬਣਾ ਸਕਦੇ ਹੋ। [IoT Edge ਚਲਾਉਣ ਵਾਲੀ ਵਰਚੁਅਲ ਮਸ਼ੀਨ ਬਣਾਉਣ ਦੀ ਗਾਈਡ](vm-iotedge.md) ਵਿੱਚ ਦਿੱਤੀਆਂ ਹਦਾਇਤਾਂ ਦੀ ਪਾਲਣਾ ਕਰੋ।

## ਆਪਣਾ ਮਾਡਲ ਐਕਸਪੋਰਟ ਕਰੋ

ਵਰਗੀਕਰਨ ਮਾਡਲ ਨੂੰ ਐਜ 'ਤੇ ਚਲਾਉਣ ਲਈ, ਇਸਨੂੰ Custom Vision ਤੋਂ ਐਕਸਪੋਰਟ ਕਰਨਾ ਲਾਜ਼ਮੀ ਹੈ। Custom Vision ਦੋ ਕਿਸਮਾਂ ਦੇ ਮਾਡਲ ਬਣਾ ਸਕਦਾ ਹੈ—ਮਿਆਰੀ ਮਾਡਲ ਅਤੇ ਸੰਖੇਪ ਮਾਡਲ। ਸੰਖੇਪ ਮਾਡਲ ਦਾ ਆਕਾਰ ਘਟਾਉਣ ਲਈ ਵੱਖ-ਵੱਖ ਤਕਨੀਕਾਂ ਵਰਤਦੇ ਹਨ, ਤਾਂ ਜੋ ਉਹ ਇੰਨਾ ਛੋਟਾ ਹੋਵੇ ਕਿ IoT ਡਿਵਾਈਸਾਂ 'ਤੇ ਡਾਊਨਲੋਡ ਅਤੇ ਤੈਨਾਤ ਕੀਤਾ ਜਾ ਸਕੇ।

ਜਦੋਂ ਤੁਸੀਂ ਚਿੱਤਰ ਵਰਗੀਕਰਨ ਮਾਡਲ ਬਣਾਇਆ ਸੀ, ਤਾਂ ਤੁਸੀਂ *Food* ਡੋਮੇਨ ਵਰਤੀ ਸੀ—ਇਹ ਮਾਡਲ ਦਾ ਅਜਿਹਾ ਸੰਸਕਰਣ ਹੈ ਜਿਸਨੂੰ ਖਾਣੇ ਦੇ ਚਿੱਤਰਾਂ 'ਤੇ ਸਿਖਲਾਈ ਲਈ ਅਨੁਕੂਲ ਬਣਾਇਆ ਗਿਆ ਹੈ। Custom Vision ਵਿੱਚ, ਤੁਸੀਂ ਆਪਣੇ ਪ੍ਰੋਜੈਕਟ ਦਾ ਡੋਮੇਨ ਬਦਲ ਕੇ ਆਪਣੇ ਸਿਖਲਾਈ ਡੇਟਾ ਦੀ ਵਰਤੋਂ ਨਾਲ ਨਵੇਂ ਡੋਮੇਨ ਵਿੱਚ ਨਵਾਂ ਮਾਡਲ ਸਿਖਲਾਈ ਦੇ ਸਕਦੇ ਹੋ। Custom Vision ਵੱਲੋਂ ਸਮਰਥਿਤ ਸਾਰੇ ਡੋਮੇਨ ਮਿਆਰੀ ਅਤੇ ਸੰਖੇਪ ਦੋਹਾਂ ਰੂਪਾਂ ਵਿੱਚ ਉਪਲਬਧ ਹਨ।

### ਕੰਮ - Food (ਸੰਖੇਪ) ਡੋਮੇਨ ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਆਪਣੇ ਮਾਡਲ ਨੂੰ ਸਿਖਲਾਈ ਦਿਓ

1. Custom Vision ਪੋਰਟਲ ਖੋਲ੍ਹੋ [CustomVision.ai](https://customvision.ai) ਅਤੇ ਜੇਕਰ ਪਹਿਲਾਂ ਹੀ ਖੁੱਲ੍ਹਿਆ ਨਹੀਂ ਹੈ ਤਾਂ ਸਾਈਨ ਇਨ ਕਰੋ। ਫਿਰ ਆਪਣਾ `fruit-quality-detector` ਪ੍ਰੋਜੈਕਟ ਖੋਲ੍ਹੋ।

1. ਚੁਣੋ **Settings** ਬਟਨ (⚙ ਆਈਕਨ)

1. ਵਿੱਚ *Domains* ਸੂਚੀ ਵਿੱਚੋਂ ਚੁਣੋ *Food (ਸੰਖੇਪ)*

1. ਹੇਠਾਂ *ਨਿਰਯਾਤ ਸਮਰੱਥਾਵਾਂ*, ਯਕੀਨੀ ਬਣਾਓ ਕਿ *ਮੂਲ ਪਲੇਟਫਾਰਮ (Tensorflow, CoreML, ONNX, ...)* ਚੁਣਿਆ ਹੋਇਆ ਹੈ।

1. ਸੈਟਿੰਗਾਂ ਪੰਨੇ ਦੇ ਹੇਠਾਂ, ਚੁਣੋ **ਤਬਦੀਲੀਆਂ ਸੰਭਾਲੋ**.

1. ਮਾਡਲ ਨੂੰ ਦੁਬਾਰਾ ਸਿਖਲਾਈ ਦਿਓ **ਸਿਖਲਾਈ** ਬਟਨ, ਚੁਣਦੇ ਹੋਏ *ਤੇਜ਼ ਸਿਖਲਾਈ*.

### ਕਾਰਜ - ਆਪਣਾ ਮਾਡਲ ਨਿਰਯਾਤ ਕਰੋ

ਮਾਡਲ ਨੂੰ ਸਿਖਲਾਈ ਦੇਣ ਤੋਂ ਬਾਅਦ, ਇਸਨੂੰ ਕੰਟੇਨਰ ਵਜੋਂ ਨਿਰਯਾਤ ਕਰਨ ਦੀ ਲੋੜ ਹੈ।

1. ਚੁਣੋ **ਕਾਰਗੁਜ਼ਾਰੀ** ਟੈਬ, ਅਤੇ ਆਪਣੀ ਸਭ ਤੋਂ ਨਵੀਂ ਦੁਹਰਾਈ ਲੱਭੋ ਜਿਸਨੂੰ ਕੰਪੈਕਟ ਡੋਮੇਨ ਵਰਤ ਕੇ ਸਿਖਲਾਈ ਦਿੱਤੀ ਗਈ ਸੀ।

1. ਚੁਣੋ **ਨਿਰਯਾਤ** ਉੱਪਰ ਦਿੱਤਾ ਬਟਨ।

1. ਚੁਣੋ **DockerFile**, ਫਿਰ ਆਪਣੇ ਐਜ ਡਿਵਾਈਸ ਨਾਲ ਮੇਲ ਖਾਂਦਾ ਵਰਜਨ ਚੁਣੋ:

    * ਜੇ ਤੁਸੀਂ Linux ਕੰਪਿਊਟਰ, Windows ਕੰਪਿਊਟਰ ਜਾਂ ਵਰਚੁਅਲ ਮਸ਼ੀਨ ਉੱਤੇ IoT Edge ਚਲਾ ਰਹੇ ਹੋ, ਤਾਂ ਇਹ ਚੁਣੋ *Linux* ਵਰਜਨ।
    * ਜੇ ਤੁਸੀਂ Raspberry Pi ਉੱਤੇ IoT Edge ਚਲਾ ਰਹੇ ਹੋ, ਤਾਂ ਇਹ ਚੁਣੋ *ARM (Raspberry Pi 3)* ਵਰਜਨ।

    > 🎓 Docker ਕੰਟੇਨਰਾਂ ਦੇ ਪ੍ਰਬੰਧਨ ਲਈ ਸਭ ਤੋਂ ਪ੍ਰਸਿੱਧ ਸਾਧਨਾਂ ਵਿੱਚੋਂ ਇੱਕ ਹੈ, ਅਤੇ DockerFile ਕੰਟੇਨਰ ਸਥਾਪਤ ਕਰਨ ਲਈ ਹਦਾਇਤਾਂ ਦਾ ਇੱਕ ਸਮੂਹ ਹੁੰਦੀ ਹੈ।

1. ਚੁਣੋ **ਨਿਰਯਾਤ** ਤਾਂ ਜੋ Custom Vision ਸੰਬੰਧਿਤ ਫਾਈਲਾਂ ਬਣਾਏ, ਫਿਰ **ਡਾਊਨਲੋਡ ਕਰੋ** ਉਹਨਾਂ ਨੂੰ zip ਫਾਈਲ ਵਿੱਚ ਡਾਊਨਲੋਡ ਕਰਨ ਲਈ।

1. ਫਾਈਲਾਂ ਆਪਣੇ ਕੰਪਿਊਟਰ ਉੱਤੇ ਸੰਭਾਲੋ, ਫਿਰ ਫੋਲਡਰ ਨੂੰ ਅਨਜ਼ਿਪ ਕਰੋ।

## ਤੈਨਾਤੀ ਲਈ ਆਪਣਾ ਕੰਟੇਨਰ ਤਿਆਰ ਕਰੋ

![ਕੰਟੇਨਰ ਬਣਾਏ ਜਾਂਦੇ ਹਨ, ਫਿਰ ਕੰਟੇਨਰ ਰਜਿਸਟਰੀ ਵਿੱਚ ਪੁਸ਼ ਕੀਤੇ ਜਾਂਦੇ ਹਨ, ਅਤੇ ਉਸ ਤੋਂ ਬਾਅਦ IoT Edge ਵਰਤ ਕੇ ਕੰਟੇਨਰ ਰਜਿਸਟਰੀ ਤੋਂ ਐਜ ਡਿਵਾਈਸ ਉੱਤੇ ਤੈਨਾਤ ਕੀਤੇ ਜਾਂਦੇ ਹਨ](../../../../../translated_images/pa/container-edge-flow.c246050dd60ceefd.webp)

ਜਦੋਂ ਤੁਸੀਂ ਆਪਣਾ ਮਾਡਲ ਡਾਊਨਲੋਡ ਕਰ ਲੈਂਦੇ ਹੋ, ਤਾਂ ਇਸਨੂੰ ਕੰਟੇਨਰ ਵਿੱਚ ਬਣਾਉਣ ਅਤੇ ਫਿਰ ਕੰਟੇਨਰ ਰਜਿਸਟਰੀ ਵਿੱਚ ਪੁਸ਼ ਕਰਨ ਦੀ ਲੋੜ ਹੁੰਦੀ ਹੈ—ਇਹ ਇੱਕ ਆਨਲਾਈਨ ਥਾਂ ਹੈ ਜਿੱਥੇ ਤੁਸੀਂ ਕੰਟੇਨਰ ਸੰਭਾਲ ਸਕਦੇ ਹੋ। ਇਸ ਤੋਂ ਬਾਅਦ IoT Edge ਰਜਿਸਟਰੀ ਤੋਂ ਕੰਟੇਨਰ ਡਾਊਨਲੋਡ ਕਰਕੇ ਤੁਹਾਡੇ ਡਿਵਾਈਸ ਉੱਤੇ ਭੇਜ ਸਕਦਾ ਹੈ।

![Azure Container Registry ਦਾ ਲੋਗੋ](../../../../../translated_images/pa/azure-container-registry-logo.09494206991d4b29.webp)

ਇਸ ਪਾਠ ਲਈ ਤੁਸੀਂ Azure Container Registry ਵਰਤੋਗੇ। ਇਹ ਮੁਫ਼ਤ ਸੇਵਾ ਨਹੀਂ ਹੈ, ਇਸ ਲਈ ਖਰਚਾ ਬਚਾਉਣ ਲਈ ਯਕੀਨੀ ਬਣਾਓ ਕਿ ਤੁਸੀਂ [ਆਪਣਾ ਪ੍ਰੋਜੈਕਟ ਸਾਫ਼ ਕਰੋ](../../../clean-up.md) ਕੰਮ ਪੂਰਾ ਹੋਣ ਤੋਂ ਬਾਅਦ।

> 💁 ਤੁਸੀਂ Azure Container Registry ਵਰਤਣ ਦੇ ਖਰਚੇ [Azure Container Registry ਦੀ ਕੀਮਤ ਵਾਲੇ ਪੰਨੇ](https://azure.microsoft.com/pricing/details/container-registry/?WT.mc_id=academic-17441-jabenn)

### ਕਾਰਜ - Docker ਸਥਾਪਤ ਕਰੋ

ਕਲਾਸੀਫਾਇਰ ਬਣਾਉਣ ਅਤੇ ਤੈਨਾਤ ਕਰਨ ਲਈ, ਤੁਹਾਨੂੰ ਸ਼ਾਇਦ ਸਥਾਪਤ ਕਰਨਾ ਪਵੇ [Docker](https://www.docker.com/).

ਤੁਹਾਨੂੰ ਇਹ ਸਿਰਫ਼ ਉਦੋਂ ਕਰਨਾ ਪਵੇਗਾ ਜੇ ਤੁਸੀਂ ਆਪਣਾ ਕੰਟੇਨਰ ਉਸ ਡਿਵਾਈਸ ਤੋਂ ਵੱਖਰੇ ਡਿਵਾਈਸ ਉੱਤੇ ਬਣਾਉਣ ਦੀ ਯੋਜਨਾ ਬਣਾ ਰਹੇ ਹੋ ਜਿਸ ਉੱਤੇ ਤੁਸੀਂ IoT Edge ਸਥਾਪਤ ਕੀਤਾ ਸੀ—IoT Edge ਸਥਾਪਤ ਕਰਦੇ ਸਮੇਂ Docker ਤੁਹਾਡੇ ਲਈ ਸਥਾਪਤ ਹੋ ਜਾਂਦਾ ਹੈ।

1. ਜੇ ਤੁਸੀਂ ਆਪਣੇ IoT Edge ਡਿਵਾਈਸ ਤੋਂ ਵੱਖਰੇ ਡਿਵਾਈਸ ਉੱਤੇ Docker ਕੰਟੇਨਰ ਬਣਾ ਰਹੇ ਹੋ, ਤਾਂ ਇਸ ਉੱਤੇ Docker ਸਥਾਪਨਾ ਹਦਾਇਤਾਂ ਦੀ ਪਾਲਣਾ ਕਰੋ [Docker ਸਥਾਪਨਾ ਪੰਨਾ](https://www.docker.com/products/docker-desktop) Docker Desktop ਜਾਂ Docker ਇੰਜਣ ਸਥਾਪਤ ਕਰਨ ਲਈ। ਸਥਾਪਨਾ ਤੋਂ ਬਾਅਦ ਯਕੀਨੀ ਬਣਾਓ ਕਿ ਇਹ ਚੱਲ ਰਿਹਾ ਹੈ।

### ਕਾਰਜ - ਕੰਟੇਨਰ ਰਜਿਸਟਰੀ ਸਰੋਤ ਬਣਾਓ

1. Azure Container Registry ਸਰੋਤ ਬਣਾਉਣ ਲਈ ਆਪਣੇ ਟਰਮੀਨਲ ਜਾਂ ਕਮਾਂਡ ਪ੍ਰੌਂਪਟ ਤੋਂ ਹੇਠਾਂ ਦਿੱਤੀ ਕਮਾਂਡ ਚਲਾਓ:

    ```sh
    az acr create --resource-group fruit-quality-detector \
                  --sku Basic \
                  --name <Container registry name>
    ```

    ਬਦਲੋ `<Container registry name>` ਆਪਣੀ ਕੰਟੇਨਰ ਰਜਿਸਟਰੀ ਲਈ ਇੱਕ ਵਿਲੱਖਣ ਨਾਂ ਰੱਖੋ, ਜਿਸ ਵਿੱਚ ਸਿਰਫ਼ ਅੱਖਰ ਅਤੇ ਅੰਕ ਹੋਣ। ਇਸ ਨਾਂ ਨੂੰ `fruitqualitydetector`ਦੇ ਆਧਾਰ ਉੱਤੇ ਰੱਖੋ। ਇਹ ਨਾਂ ਕੰਟੇਨਰ ਰਜਿਸਟਰੀ ਤੱਕ ਪਹੁੰਚਣ ਲਈ URL ਦਾ ਹਿੱਸਾ ਬਣਦਾ ਹੈ, ਇਸ ਲਈ ਇਹ ਵਿਸ਼ਵ ਪੱਧਰ 'ਤੇ ਵਿਲੱਖਣ ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ।

1. ਹੇਠਾਂ ਦਿੱਤੀ ਕਮਾਂਡ ਨਾਲ Azure Container Registry ਵਿੱਚ ਲੌਗ ਇਨ ਕਰੋ:

    ```sh
    az acr login --name <Container registry name>
    ```

    ਬਦਲੋ `<Container registry name>` ਉਸ ਨਾਂ ਨਾਲ ਜੋ ਤੁਸੀਂ ਆਪਣੀ ਕੰਟੇਨਰ ਰਜਿਸਟਰੀ ਲਈ ਵਰਤਿਆ ਸੀ।

1. ਹੇਠਾਂ ਦਿੱਤੀ ਕਮਾਂਡ ਨਾਲ ਕੰਟੇਨਰ ਰਜਿਸਟਰੀ ਨੂੰ ਐਡਮਿਨ ਮੋਡ ਵਿੱਚ ਸੈੱਟ ਕਰੋ, ਤਾਂ ਜੋ ਤੁਸੀਂ ਪਾਸਵਰਡ ਬਣਾ ਸਕੋ:

    ```sh
    az acr update --admin-enabled true \
                 --name <Container registry name>
    ```

    ਬਦਲੋ `<Container registry name>` ਉਸ ਨਾਂ ਨਾਲ ਜੋ ਤੁਸੀਂ ਆਪਣੀ ਕੰਟੇਨਰ ਰਜਿਸਟਰੀ ਲਈ ਵਰਤਿਆ ਸੀ।

1. ਹੇਠਾਂ ਦਿੱਤੀ ਕਮਾਂਡ ਨਾਲ ਆਪਣੀ ਕੰਟੇਨਰ ਰਜਿਸਟਰੀ ਲਈ ਪਾਸਵਰਡ ਬਣਾਓ:

    ```sh
     az acr credential renew --password-name password \
                             --output table \
                             --name <Container registry name>
    ```

    ਬਦਲੋ `<Container registry name>` ਉਸ ਨਾਂ ਨਾਲ ਜੋ ਤੁਸੀਂ ਆਪਣੀ ਕੰਟੇਨਰ ਰਜਿਸਟਰੀ ਲਈ ਵਰਤਿਆ ਸੀ।

    Take a copy of the value of `PASSWORD`, as you will need this later.

### ਕਾਰਜ - ਆਪਣਾ ਕੰਟੇਨਰ ਬਣਾਓ

ਤੁਸੀਂ Custom Vision ਤੋਂ ਜੋ ਡਾਊਨਲੋਡ ਕੀਤਾ ਸੀ, ਉਹ ਇੱਕ DockerFile ਸੀ ਜਿਸ ਵਿੱਚ ਕੰਟੇਨਰ ਬਣਾਉਣ ਦੀਆਂ ਹਦਾਇਤਾਂ ਸਨ। ਇਸਦੇ ਨਾਲ ਐਪਲੀਕੇਸ਼ਨ ਕੋਡ ਵੀ ਸੀ, ਜੋ ਕੰਟੇਨਰ ਦੇ ਅੰਦਰ ਚੱਲ ਕੇ ਤੁਹਾਡੇ ਕਸਟਮ ਵਿਜ਼ਨ ਮਾਡਲ ਨੂੰ ਹੋਸਟ ਕਰੇਗਾ ਅਤੇ ਉਸਨੂੰ ਕਾਲ ਕਰਨ ਲਈ REST API ਦੇਵੇਗਾ। ਤੁਸੀਂ Docker ਦੀ ਵਰਤੋਂ ਕਰਕੇ DockerFile ਤੋਂ ਟੈਗ ਕੀਤਾ ਕੰਟੇਨਰ ਬਣਾ ਸਕਦੇ ਹੋ, ਫਿਰ ਇਸਨੂੰ ਆਪਣੀ ਕੰਟੇਨਰ ਰਜਿਸਟਰੀ ਵਿੱਚ ਪੁਸ਼ ਕਰ ਸਕਦੇ ਹੋ।

> 🎓 ਕੰਟੇਨਰਾਂ ਨੂੰ ਇੱਕ ਟੈਗ ਦਿੱਤਾ ਜਾਂਦਾ ਹੈ ਜੋ ਉਹਨਾਂ ਦਾ ਨਾਂ ਅਤੇ ਵਰਜਨ ਦਰਸਾਉਂਦਾ ਹੈ। ਜਦੋਂ ਤੁਹਾਨੂੰ ਕੰਟੇਨਰ ਅੱਪਡੇਟ ਕਰਨ ਦੀ ਲੋੜ ਹੋਵੇ, ਤਾਂ ਤੁਸੀਂ ਉਸੇ ਟੈਗ ਨਾਲ ਪਰ ਨਵੇਂ ਵਰਜਨ ਵਾਲਾ ਕੰਟੇਨਰ ਬਣਾ ਸਕਦੇ ਹੋ।

1. ਆਪਣਾ ਟਰਮੀਨਲ ਜਾਂ ਕਮਾਂਡ ਪ੍ਰੌਂਪਟ ਖੋਲ੍ਹੋ ਅਤੇ Custom Vision ਤੋਂ ਡਾਊਨਲੋਡ ਕੀਤੇ ਅਨਜ਼ਿਪ ਕੀਤੇ ਮਾਡਲ ਵਾਲੇ ਫੋਲਡਰ ਵਿੱਚ ਜਾਓ।

1. ਇਮੇਜ ਬਣਾਉਣ ਅਤੇ ਟੈਗ ਕਰਨ ਲਈ ਹੇਠਾਂ ਦਿੱਤੀ ਕਮਾਂਡ ਚਲਾਓ:

    ```sh
    docker build --platform <platform> -t <Container registry name>.azurecr.io/classifier:v1 .
    ```

    ਬਦਲੋ `<platform>` ਉਸ ਪਲੇਟਫਾਰਮ ਨਾਲ ਜਿਸ ਉੱਤੇ ਇਹ ਕੰਟੇਨਰ ਚੱਲੇਗਾ। ਜੇ ਤੁਸੀਂ Raspberry Pi ਉੱਤੇ IoT Edge ਚਲਾ ਰਹੇ ਹੋ, ਤਾਂ ਇਸਨੂੰ ਇਹ ਸੈੱਟ ਕਰੋ `linux/armhf`ਨਹੀਂ ਤਾਂ ਇਸਨੂੰ ਇਹ ਸੈੱਟ ਕਰੋ `linux/amd64`.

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

### ਕਾਰਜ - ਆਪਣਾ ਕੰਟੇਨਰ ਕੰਟੇਨਰ ਰਜਿਸਟਰੀ ਵਿੱਚ ਪੁਸ਼ ਕਰੋ

1. ਆਪਣਾ ਕੰਟੇਨਰ ਕੰਟੇਨਰ ਰਜਿਸਟਰੀ ਵਿੱਚ ਪੁਸ਼ ਕਰਨ ਲਈ ਹੇਠਾਂ ਦਿੱਤੀ ਕਮਾਂਡ ਵਰਤੋ:

    ```sh
    docker push <Container registry name>.azurecr.io/classifier:v1
    ```

    ਬਦਲੋ `<Container registry name>` ਉਸ ਨਾਂ ਨਾਲ ਜੋ ਤੁਸੀਂ ਆਪਣੀ ਕੰਟੇਨਰ ਰਜਿਸਟਰੀ ਲਈ ਵਰਤਿਆ ਸੀ।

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

1. ਪੁਸ਼ ਦੀ ਪੁਸ਼ਟੀ ਕਰਨ ਲਈ, ਹੇਠਾਂ ਦਿੱਤੀ ਕਮਾਂਡ ਨਾਲ ਆਪਣੀ ਰਜਿਸਟਰੀ ਵਿੱਚ ਕੰਟੇਨਰਾਂ ਦੀ ਸੂਚੀ ਵੇਖ ਸਕਦੇ ਹੋ:

    ```sh
    az acr repository list --output table \
                           --name <Container registry name> 
    ```

    ਬਦਲੋ `<Container registry name>` ਉਸ ਨਾਂ ਨਾਲ ਜੋ ਤੁਸੀਂ ਆਪਣੀ ਕੰਟੇਨਰ ਰਜਿਸਟਰੀ ਲਈ ਵਰਤਿਆ ਸੀ।

    ```output
    ➜  d4ccc45da0bb478bad287128e1274c3c.DockerFile.Linux az acr repository list --name fruitqualitydetectorjimb --output table
    Result
    ----------
    classifier
    ```

    ਆਉਟਪੁੱਟ ਵਿੱਚ ਤੁਹਾਡਾ ਕਲਾਸੀਫਾਇਰ ਸੂਚੀਬੱਧ ਦਿਖਾਈ ਦੇਵੇਗਾ।

## ਆਪਣਾ ਕੰਟੇਨਰ ਤੈਨਾਤ ਕਰੋ

ਹੁਣ ਤੁਹਾਡਾ ਕੰਟੇਨਰ ਤੁਹਾਡੇ IoT Edge ਡਿਵਾਈਸ ਉੱਤੇ ਤੈਨਾਤ ਕੀਤਾ ਜਾ ਸਕਦਾ ਹੈ। ਤੈਨਾਤ ਕਰਨ ਲਈ, ਤੁਹਾਨੂੰ ਤੈਨਾਤੀ ਮੈਨੀਫੈਸਟ ਪਰਿਭਾਸ਼ਿਤ ਕਰਨਾ ਪਵੇਗਾ—ਇੱਕ JSON ਦਸਤਾਵੇਜ਼ ਜਿਸ ਵਿੱਚ ਐਜ ਡਿਵਾਈਸ ਉੱਤੇ ਤੈਨਾਤ ਕੀਤੇ ਜਾਣ ਵਾਲੇ ਮੋਡੀਊਲਾਂ ਦੀ ਸੂਚੀ ਹੁੰਦੀ ਹੈ।

### ਕਾਰਜ - ਤੈਨਾਤੀ ਮੈਨੀਫੈਸਟ ਬਣਾਓ

1. ਇਸ ਨਾਂ ਨਾਲ ਇੱਕ ਨਵੀਂ ਫਾਈਲ ਬਣਾਓ `deployment.json` ਆਪਣੇ ਕੰਪਿਊਟਰ ਉੱਤੇ ਕਿਸੇ ਥਾਂ।

1. ਇਸ ਫਾਈਲ ਵਿੱਚ ਹੇਠਾਂ ਦਿੱਤਾ ਸ਼ਾਮਲ ਕਰੋ:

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

    > 💁 ਤੁਸੀਂ ਇਹ ਫਾਈਲ ਇਸ ਵਿੱਚ ਲੱਭ ਸਕਦੇ ਹੋ [code-deployment/deployment](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-deployment/deployment) ਫੋਲਡਰ।

    Replace the three instances of`<Container registry name>` with the name you used for your container registry. One is in the `ImageClassifier` module section, the other two are in the `registryCredentials` section.

    Replace `<Container registry password>` in the `registryCredentials` section with your container registry password.

1. ਆਪਣੀ ਤੈਨਾਤੀ ਮੈਨੀਫੈਸਟ ਵਾਲੇ ਫੋਲਡਰ ਤੋਂ ਹੇਠਾਂ ਦਿੱਤੀ ਕਮਾਂਡ ਚਲਾਓ:

    ```sh
    az iot edge set-modules --device-id fruit-quality-detector-edge \
                            --content deployment.json \
                            --hub-name <hub_name>
    ```

    ਬਦਲੋ `<hub_name>` ਆਪਣੇ IoT Hub ਦੇ ਨਾਂ ਨਾਲ।

    The image classifier module will be deployed to your edge device.

### ਕਾਰਜ - ਜਾਂਚੋ ਕਿ ਕਲਾਸੀਫਾਇਰ ਚੱਲ ਰਿਹਾ ਹੈ

1. IoT Edge ਡਿਵਾਈਸ ਨਾਲ ਜੁੜੋ:

    * ਜੇ ਤੁਸੀਂ IoT Edge ਚਲਾਉਣ ਲਈ Raspberry Pi ਵਰਤ ਰਹੇ ਹੋ, ਤਾਂ ਆਪਣੇ ਟਰਮੀਨਲ ਤੋਂ ਜਾਂ VS Code ਵਿੱਚ ਰਿਮੋਟ SSH ਸੈਸ਼ਨ ਰਾਹੀਂ ssh ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਜੁੜੋ
    * ਜੇ ਤੁਸੀਂ Windows ਉੱਤੇ Linux ਕੰਟੇਨਰ ਵਿੱਚ IoT Edge ਚਲਾ ਰਹੇ ਹੋ, ਤਾਂ [ਸਫਲ ਸੰਰਚਨਾ ਦੀ ਪੁਸ਼ਟੀ ਕਰਨ ਵਾਲੀ ਗਾਈਡ](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge-on-windows?WT.mc_id=academic-17441-jabenn&view=iotedge-2018-06&tabs=powershell#verify-successful-configuration) ਵਿੱਚ ਦਿੱਤੇ ਕਦਮਾਂ ਦੀ ਪਾਲਣਾ ਕਰਕੇ IoT Edge ਡਿਵਾਈਸ ਨਾਲ ਜੁੜੋ।
    * ਜੇ ਤੁਸੀਂ ਵਰਚੁਅਲ ਮਸ਼ੀਨ ਉੱਤੇ IoT Edge ਚਲਾ ਰਹੇ ਹੋ, ਤਾਂ ਤੁਸੀਂ ਮਸ਼ੀਨ ਵਿੱਚ SSH ਕਰ ਸਕਦੇ ਹੋ, ਇਸ ਦੀ ਵਰਤੋਂ ਕਰਕੇ `adminUsername` ਅਤੇ `password` ਜੋ ਤੁਸੀਂ VM ਬਣਾਉਂਦੇ ਸਮੇਂ ਸੈੱਟ ਕੀਤਾ ਸੀ, ਅਤੇ IP ਪਤੇ ਜਾਂ DNS ਨਾਂ ਦੀ ਵਰਤੋਂ ਕਰਕੇ:

        ```sh
        ssh <adminUsername>@<IP address>
        ```

        ਜਾਂ:

        ```sh
        ssh <adminUsername>@<DNS Name>
        ```

        ਪੁੱਛੇ ਜਾਣ 'ਤੇ ਆਪਣਾ ਪਾਸਵਰਡ ਦਰਜ ਕਰੋ

1. ਜੁੜ ਜਾਣ ਤੋਂ ਬਾਅਦ, IoT Edge ਮੋਡੀਊਲਾਂ ਦੀ ਸੂਚੀ ਲੈਣ ਲਈ ਹੇਠਾਂ ਦਿੱਤੀ ਕਮਾਂਡ ਚਲਾਓ:

    ```sh
    iotedge list
    ```

    > 💁 ਤੁਹਾਨੂੰ ਇਹ ਕਮਾਂਡ ਇਸ ਨਾਲ ਚਲਾਉਣ ਦੀ ਲੋੜ ਪੈ ਸਕਦੀ ਹੈ `sudo`.

    You will see the running modules:

    ```output
    jim@fruit-quality-detector-jimb:~$ iotedge list
    NAME             STATUS           DESCRIPTION      CONFIG
    ImageClassifier  running          Up 42 minutes    fruitqualitydetectorjimb.azurecr.io/classifier:v1
    edgeAgent        running          Up 42 minutes    mcr.microsoft.com/azureiotedge-agent:1.1
    edgeHub          running          Up 42 minutes    mcr.microsoft.com/azureiotedge-hub:1.1
    ```

1. ਹੇਠਾਂ ਦਿੱਤੀ ਕਮਾਂਡ ਨਾਲ Image classifier ਮੋਡੀਊਲ ਦੇ ਲੌਗ ਵੇਖੋ:

    ```sh
    iotedge logs ImageClassifier
    ```

    > 💁 ਤੁਹਾਨੂੰ ਇਹ ਕਮਾਂਡ ਇਸ ਨਾਲ ਚਲਾਉਣ ਦੀ ਲੋੜ ਪੈ ਸਕਦੀ ਹੈ `sudo`.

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

### ਕਾਰਜ - ਇਮੇਜ ਕਲਾਸੀਫਾਇਰ ਦੀ ਜਾਂਚ ਕਰੋ

1. ਤੁਸੀਂ IoT Edge ਏਜੰਟ ਚਲਾਉਣ ਵਾਲੇ ਕੰਪਿਊਟਰ ਦੇ IP ਪਤੇ ਜਾਂ ਹੋਸਟ ਨਾਂ ਦੀ ਵਰਤੋਂ ਕਰਕੇ CURL ਨਾਲ ਇਮੇਜ ਕਲਾਸੀਫਾਇਰ ਦੀ ਜਾਂਚ ਕਰ ਸਕਦੇ ਹੋ। IP ਪਤਾ ਲੱਭੋ:

    * ਜੇ ਤੁਸੀਂ ਉਸੇ ਮਸ਼ੀਨ ਉੱਤੇ ਹੋ ਜਿਸ ਉੱਤੇ IoT Edge ਚੱਲ ਰਿਹਾ ਹੈ, ਤਾਂ ਤੁਸੀਂ `localhost` ਨੂੰ ਹੋਸਟ ਨਾਂ ਵਜੋਂ ਵਰਤ ਸਕਦੇ ਹੋ।
    * ਜੇ ਤੁਸੀਂ VM ਵਰਤ ਰਹੇ ਹੋ, ਤਾਂ ਤੁਸੀਂ VM ਦਾ IP ਪਤਾ ਜਾਂ DNS ਨਾਂ ਵਰਤ ਸਕਦੇ ਹੋ
    * ਨਹੀਂ ਤਾਂ IoT Edge ਚਲਾਉਣ ਵਾਲੀ ਮਸ਼ੀਨ ਦਾ IP ਪਤਾ ਪ੍ਰਾਪਤ ਕਰ ਸਕਦੇ ਹੋ:
      * Windows 10 ਉੱਤੇ, ਇਸ ਦੀ ਪਾਲਣਾ ਕਰੋ [ਆਪਣਾ IP ਪਤਾ ਲੱਭਣ ਵਾਲੀ ਗਾਈਡ](https://support.microsoft.com/windows/find-your-ip-address-f21a9bbc-c582-55cd-35e0-73431160a1b9?WT.mc_id=academic-17441-jabenn)
      * macOS ਉੱਤੇ, ਇਸ ਦੀ ਪਾਲਣਾ ਕਰੋ [Mac ਉੱਤੇ ਆਪਣਾ IP ਪਤਾ ਕਿਵੇਂ ਲੱਭਣਾ ਹੈ ਵਾਲੀ ਗਾਈਡ](https://www.hellotech.com/guide/for/how-to-find-ip-address-on-mac)
      * Linux ਉੱਤੇ, ਇਸ ਵਿੱਚ ਆਪਣਾ ਨਿੱਜੀ IP ਪਤਾ ਲੱਭਣ ਵਾਲੇ ਭਾਗ ਦੀ ਪਾਲਣਾ ਕਰੋ [Linux ਵਿੱਚ ਆਪਣਾ IP ਪਤਾ ਕਿਵੇਂ ਲੱਭਣਾ ਹੈ ਵਾਲੀ ਗਾਈਡ](https://opensource.com/article/18/5/how-find-ip-address-linux)

1. ਹੇਠਾਂ ਦਿੱਤੀ curl ਕਮਾਂਡ ਚਲਾ ਕੇ ਤੁਸੀਂ ਸਥਾਨਕ ਫਾਈਲ ਨਾਲ ਕੰਟੇਨਰ ਦੀ ਜਾਂਚ ਕਰ ਸਕਦੇ ਹੋ:

    ```sh
    curl --location \
         --request POST 'http://<IP address or name>/image' \
         --header 'Content-Type: image/png' \
         --data-binary '@<file_Name>' 
    ```

    ਬਦਲੋ `<IP address or name>` IoT Edge ਚਲਾਉਣ ਵਾਲੇ ਕੰਪਿਊਟਰ ਦੇ IP ਪਤੇ ਜਾਂ ਹੋਸਟ ਨਾਂ ਨਾਲ। ਬਦਲੋ `<file_Name>` ਜਾਂਚਣ ਲਈ ਫਾਈਲ ਦੇ ਨਾਂ ਨਾਲ।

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

    > 💁 ਇੱਥੇ prediction key ਦੇਣ ਦੀ ਲੋੜ ਨਹੀਂ ਹੈ, ਕਿਉਂਕਿ ਇਹ Azure ਸਰੋਤ ਦੀ ਵਰਤੋਂ ਨਹੀਂ ਕਰ ਰਿਹਾ। ਇਸ ਦੀ ਬਜਾਏ, ਜਨਤਕ endpoint ਅਤੇ API key ਉੱਤੇ ਨਿਰਭਰ ਕਰਨ ਦੀ ਬਜਾਏ, ਅੰਦਰੂਨੀ ਸੁਰੱਖਿਆ ਲੋੜਾਂ ਦੇ ਆਧਾਰ 'ਤੇ ਅੰਦਰੂਨੀ ਨੈੱਟਵਰਕ ਵਿੱਚ ਸੁਰੱਖਿਆ ਸੰਰਚਿਤ ਕੀਤੀ ਜਾਵੇਗੀ।

## ਆਪਣਾ IoT Edge ਡਿਵਾਈਸ ਵਰਤੋ

ਹੁਣ ਜਦੋਂ ਤੁਹਾਡਾ Image Classifier IoT Edge ਡਿਵਾਈਸ ਉੱਤੇ ਤੈਨਾਤ ਹੋ ਗਿਆ ਹੈ, ਤੁਸੀਂ ਇਸਨੂੰ ਆਪਣੇ IoT ਡਿਵਾਈਸ ਤੋਂ ਵਰਤ ਸਕਦੇ ਹੋ।

### ਕਾਰਜ - ਆਪਣਾ IoT Edge ਡਿਵਾਈਸ ਵਰਤੋ

IoT Edge ਕਲਾਸੀਫਾਇਰ ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਚਿੱਤਰਾਂ ਦਾ ਵਰਗੀਕਰਨ ਕਰਨ ਲਈ ਸੰਬੰਧਿਤ ਗਾਈਡ ਦੇ ਕਦਮ ਪੂਰੇ ਕਰੋ:

* [Arduino - Wio Terminal](wio-terminal.md)
* [ਸਿੰਗਲ-ਬੋਰਡ ਕੰਪਿਊਟਰ - Raspberry Pi/ਵਰਚੁਅਲ IoT ਡਿਵਾਈਸ](single-board-computer.md)

### ਮਾਡਲ ਨੂੰ ਦੁਬਾਰਾ ਸਿਖਲਾਈ ਦੇਣਾ

IoT Edge ਉੱਤੇ ਇਮੇਜ ਕਲਾਸੀਫਾਇਰ ਚਲਾਉਣ ਦਾ ਇੱਕ ਨੁਕਸਾਨ ਇਹ ਹੈ ਕਿ ਉਹ ਤੁਹਾਡੇ Custom Vision ਪ੍ਰੋਜੈਕਟ ਨਾਲ ਜੁੜੇ ਨਹੀਂ ਹੁੰਦੇ। ਜੇ ਤੁਸੀਂ Custom Vision ਵਿੱਚ **ਪੂਰਵ-ਅਨੁਮਾਨ** ਟੈਬ ਵੇਖੋ, ਤਾਂ ਤੁਹਾਨੂੰ ਉਹ ਚਿੱਤਰ ਨਹੀਂ ਦਿਸਣਗੇ ਜਿਨ੍ਹਾਂ ਦਾ ਵਰਗੀਕਰਨ ਐਜ-ਆਧਾਰਿਤ ਕਲਾਸੀਫਾਇਰ ਨੇ ਕੀਤਾ ਸੀ।

ਇਹ ਉਮੀਦ ਕੀਤੇ ਅਨੁਸਾਰ ਹੀ ਹੈ—ਵਰਗੀਕਰਨ ਲਈ ਚਿੱਤਰ ਕਲਾਊਡ ਉੱਤੇ ਨਹੀਂ ਭੇਜੇ ਜਾਂਦੇ, ਇਸ ਲਈ ਉਹ ਕਲਾਊਡ ਵਿੱਚ ਉਪਲਬਧ ਨਹੀਂ ਹੋਣਗੇ। IoT Edge ਵਰਤਣ ਦਾ ਇੱਕ ਫ਼ਾਇਦਾ ਗੋਪਨੀਯਤਾ ਹੈ, ਜਿਸ ਨਾਲ ਇਹ ਯਕੀਨੀ ਹੁੰਦਾ ਹੈ ਕਿ ਚਿੱਤਰ ਤੁਹਾਡੇ ਨੈੱਟਵਰਕ ਤੋਂ ਬਾਹਰ ਨਾ ਜਾਣ। ਇੱਕ ਹੋਰ ਫ਼ਾਇਦਾ ਆਫ਼ਲਾਈਨ ਕੰਮ ਕਰ ਸਕਣਾ ਹੈ, ਇਸ ਲਈ ਡਿਵਾਈਸ ਦਾ ਇੰਟਰਨੈੱਟ ਨਾਲ ਜੁੜਿਆ ਨਾ ਹੋਣ 'ਤੇ ਚਿੱਤਰ ਅੱਪਲੋਡ ਕਰਨ ਦੀ ਲੋੜ ਨਹੀਂ ਪੈਂਦੀ। ਨੁਕਸਾਨ ਇਹ ਹੈ ਕਿ ਆਪਣੇ ਮਾਡਲ ਨੂੰ ਬਿਹਤਰ ਬਣਾਉਣਾ ਔਖਾ ਹੁੰਦਾ ਹੈ—ਇਸ ਲਈ ਤੁਹਾਨੂੰ ਚਿੱਤਰਾਂ ਨੂੰ ਸੰਭਾਲਣ ਦਾ ਕੋਈ ਹੋਰ ਤਰੀਕਾ ਲਾਗੂ ਕਰਨਾ ਪਵੇਗਾ, ਤਾਂ ਜੋ ਉਹਨਾਂ ਦਾ ਹੱਥੀਂ ਮੁੜ ਵਰਗੀਕਰਨ ਕਰਕੇ ਇਮੇਜ ਕਲਾਸੀਫਾਇਰ ਨੂੰ ਬਿਹਤਰ ਬਣਾਇਆ ਅਤੇ ਮੁੜ ਸਿਖਲਾਈ ਦਿੱਤੀ ਜਾ ਸਕੇ।

✅ ਕਲਾਸੀਫਾਇਰ ਨੂੰ ਮੁੜ ਸਿਖਲਾਈ ਦੇਣ ਲਈ ਚਿੱਤਰ ਅੱਪਲੋਡ ਕਰਨ ਦੇ ਤਰੀਕਿਆਂ ਬਾਰੇ ਸੋਚੋ।

---

## 🚀 ਚੁਣੌਤੀ

ਐਜ ਡਿਵਾਈਸਾਂ ਉੱਤੇ AI ਮਾਡਲ ਚਲਾਉਣਾ ਕਲਾਊਡ ਨਾਲੋਂ ਤੇਜ਼ ਹੋ ਸਕਦਾ ਹੈ—ਨੈੱਟਵਰਕ ਰਾਹੀਂ ਦੂਰੀ ਘੱਟ ਹੁੰਦੀ ਹੈ। ਇਹ ਹਾਰਡਵੇਅਰ ਦੇ ਕਾਰਨ ਹੌਲੀ ਵੀ ਹੋ ਸਕਦੇ ਹਨ, ਕਿਉਂਕਿ ਮਾਡਲ ਚਲਾਉਣ ਵਾਲਾ ਹਾਰਡਵੇਅਰ ਕਲਾਊਡ ਜਿੰਨਾ ਸ਼ਕਤੀਸ਼ਾਲੀ ਨਹੀਂ ਵੀ ਹੋ ਸਕਦਾ।

ਕੁਝ ਸਮਾਂ ਮਾਪੋ ਅਤੇ ਤੁਲਨਾ ਕਰੋ ਕਿ ਤੁਹਾਡੇ ਐਜ ਡਿਵਾਈਸ ਨੂੰ ਕੀਤੀ ਕਾਲ ਕਲਾਊਡ ਨੂੰ ਕੀਤੀ ਕਾਲ ਨਾਲੋਂ ਤੇਜ਼ ਹੈ ਜਾਂ ਹੌਲੀ। ਫ਼ਰਕ ਹੋਣ ਜਾਂ ਨਾ ਹੋਣ ਦੇ ਕਾਰਨਾਂ ਬਾਰੇ ਸੋਚੋ। ਵਿਸ਼ੇਸ਼ ਹਾਰਡਵੇਅਰ ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਐਜ ਉੱਤੇ AI ਮਾਡਲ ਤੇਜ਼ੀ ਨਾਲ ਚਲਾਉਣ ਦੇ ਤਰੀਕਿਆਂ ਬਾਰੇ ਖੋਜ ਕਰੋ।

## ਲੈਕਚਰ ਤੋਂ ਬਾਅਦ ਦੀ ਕਵਿਜ਼

[ਲੈਕਚਰ ਤੋਂ ਬਾਅਦ ਦੀ ਕਵਿਜ਼](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/34)

## ਸਮੀਖਿਆ ਅਤੇ ਸਵੈ-ਅਧਿਐਨ

* ਕੰਟੇਨਰਾਂ ਬਾਰੇ ਹੋਰ ਪੜ੍ਹੋ [Wikipedia ਦਾ OS-ਪੱਧਰੀ ਵਰਚੁਅਲਾਈਜ਼ੇਸ਼ਨ ਪੰਨਾ](https://wikipedia.org/wiki/OS-level_virtualization)
* ਐਜ ਕੰਪਿਊਟਿੰਗ ਬਾਰੇ ਹੋਰ ਪੜ੍ਹੋ, ਖ਼ਾਸ ਕਰਕੇ ਇਸ ਗੱਲ ਉੱਤੇ ਕਿ 5G ਐਜ ਕੰਪਿਊਟਿੰਗ ਦੇ ਵਿਸਥਾਰ ਵਿੱਚ ਕਿਵੇਂ ਮਦਦ ਕਰ ਸਕਦਾ ਹੈ [NetworkWorld ਦਾ ‘ਐਜ ਕੰਪਿਊਟਿੰਗ ਕੀ ਹੈ ਅਤੇ ਇਹ ਕਿਉਂ ਮਹੱਤਵਪੂਰਨ ਹੈ?’ ਲੇਖ](https://www.networkworld.com/article/3224893/what-is-edge-computing-and-how-it-s-changing-the-network.html)
* IoT Edge ਵਿੱਚ AI ਸੇਵਾਵਾਂ ਚਲਾਉਣ ਬਾਰੇ ਹੋਰ ਜਾਣੋ, ਇਹ ਦੇਖ ਕੇ [Microsoft Channel9 ਉੱਤੇ Learn Live ਦਾ ‘ਭਾਸ਼ਾ ਪਛਾਣ ਲਈ Edge ਉੱਤੇ ਪਹਿਲਾਂ ਤੋਂ ਬਣੀ AI ਸੇਵਾ ਵਿੱਚ Azure IoT Edge ਦੀ ਵਰਤੋਂ ਕਰਨਾ ਸਿੱਖੋ’ ਐਪੀਸੋਡ](https://channel9.msdn.com/Shows/Learn-Live/Sharpen-Your-AI-Edge-Skills-Episode-4-Learn-How-to-Use-Azure-IoT-Edge-on-a-Pre-Built-AI-Service-on-t?WT.mc_id=academic-17441-jabenn)

## ਅਸਾਈਨਮੈਂਟ

[ਐਜ ਉੱਤੇ ਹੋਰ ਸੇਵਾਵਾਂ ਚਲਾਓ](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ਅਸਵੀਕਾਰੋਪਣ**:
ਇਸ ਦਸਤਾਵੇਜ਼ ਦਾ ਅਨੁਵਾਦ ਏਆਈ ਅਨੁਵਾਦ ਸੇਵਾ [Co-op Translator](https://github.com/Azure/co-op-translator) ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਕੀਤਾ ਗਿਆ ਹੈ। ਜਦੋਂ ਕਿ ਅਸੀਂ ਸਹੀਤਾਵਾਂ ਲਈ ਯਤਨਸ਼ੀਲ ਹਾਂ, ਕਿਰਪਾ ਕਰਕੇ ਧਿਆਨ ਰੱਖੋ ਕਿ ਸਵੈਚਾਲਿਤ ਅਨੁਵਾਦਾਂ ਵਿੱਚ ਗਲਤੀਆਂ ਜਾਂ ਅਸਮੱਤਿਆਵਾਂ ਹੋ ਸਕਦੀਆਂ ਹਨ। ਮੂਲ ਦਸਤਾਵੇਜ਼ ਆਪਣੀ ਮੂਲ ਭਾਸ਼ਾ ਵਿੱਚ ਅਧਿਕਾਰਕ ਸਰੋਤ ਮੰਨਿਆ ਜਾਣਾ ਚਾਹੀਦਾ ਹੈ। ਜਰੂਰੀ ਜਾਣਕਾਰੀ ਲਈ, ਪੇਸ਼ੇਵਰ ਮਨੁੱਖੀ ਅਨੁਵਾਦ ਦੀ ਸਿਫ਼ਾਰਸ਼ ਕੀਤੀ ਜਾਂਦੀ ਹੈ। ਅਸੀਂ ਇਸ ਅਨੁਵਾਦ ਦੇ ਉਪਯੋਗ ਤੋਂ ਪੈਦਾ ਹੋਣ ਵਾਲੀਆਂ ਕਿਸੇ ਵੀ ਗਲਤਫਹਿਮੀਆਂ ਜਾਂ ਗਲਤ ਵਿਆਖਿਆਵਾਂ ਲਈ ਜਵਾਬਦੇਹ ਨਹੀਂ ਹਾਂ।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->