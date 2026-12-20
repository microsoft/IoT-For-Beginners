# Gọi bộ phát hiện đối tượng từ thiết bị IoT của bạn - Phần cứng IoT ảo và Raspberry Pi

Sau khi bộ phát hiện đối tượng được phát hành, bạn có thể sử dụng nó từ thiết bị IoT của mình.

## Sao chép dự án bộ phân loại hình ảnh

Phần lớn bộ phát hiện hàng tồn kho của bạn giống với bộ phân loại hình ảnh mà bạn đã tạo trong bài học trước.

### Nhiệm vụ - sao chép dự án bộ phân loại hình ảnh

1. Tạo một thư mục có tên `stock-counter` trên máy tính nếu bạn đang sử dụng thiết bị IoT ảo, hoặc trên Raspberry Pi. Nếu đang sử dụng thiết bị IoT ảo, hãy đảm bảo bạn thiết lập môi trường ảo.

1. Thiết lập phần cứng camera.

    * Nếu đang sử dụng Raspberry Pi, bạn cần lắp PiCamera. Bạn cũng có thể cố định camera ở một vị trí, chẳng hạn như treo dây cáp qua một chiếc hộp hoặc lon, hoặc dùng băng dính hai mặt để gắn camera vào hộp.
    * Nếu đang sử dụng thiết bị IoT ảo, bạn cần cài đặt CounterFit và CounterFit PyCamera shim. Nếu định sử dụng ảnh tĩnh, hãy chụp một số ảnh mà bộ phát hiện đối tượng của bạn chưa từng thấy. Nếu định sử dụng webcam, hãy đảm bảo camera được đặt ở vị trí có thể nhìn thấy hàng tồn kho mà bạn muốn phát hiện.

1. Thực hiện lại các bước trong [bài học 2 của dự án sản xuất](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---capture-an-image-using-an-iot-device) để chụp ảnh bằng camera.

1. Thực hiện lại các bước trong [bài học 2 của dự án sản xuất](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---classify-images-from-your-iot-device) để gọi bộ phân loại hình ảnh. Phần lớn đoạn mã này sẽ được sử dụng lại để phát hiện đối tượng.

## Chuyển mã từ bộ phân loại sang bộ phát hiện hình ảnh

Mã bạn đã dùng để phân loại hình ảnh rất giống với mã dùng để phát hiện đối tượng. Điểm khác biệt chính là phương thức được gọi trong Custom Vision SDK và kết quả của lệnh gọi đó.

### Nhiệm vụ - chuyển mã từ bộ phân loại sang bộ phát hiện hình ảnh

1. Xóa ba dòng mã phân loại hình ảnh và xử lý các dự đoán:

    ```python
    results = predictor.classify_image(project_id, iteration_name, image)
    
    for prediction in results.predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    Xóa ba dòng này.

1. Thêm đoạn mã sau để phát hiện đối tượng trong hình ảnh:

    ```python
    results = predictor.detect_image(project_id, iteration_name, image)

    threshold = 0.3
    
    predictions = list(prediction for prediction in results.predictions if prediction.probability > threshold)
    
    for prediction in predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    Đoạn mã này gọi `detect_image` phương thức trên bộ dự đoán để chạy bộ phát hiện đối tượng. Sau đó, mã thu thập tất cả dự đoán có xác suất cao hơn ngưỡng và in chúng ra bảng điều khiển.

    Unlike an image classifier that only returns one result per tag, the object detector will return multiple results, so any with a low probability need to be filtered out.

1. Chạy đoạn mã này để chụp ảnh, gửi ảnh đến bộ phát hiện đối tượng và in ra các đối tượng được phát hiện. Nếu đang sử dụng thiết bị IoT ảo, hãy đảm bảo bạn đã đặt một hình ảnh phù hợp trong CounterFit hoặc đã chọn webcam. Nếu đang sử dụng Raspberry Pi, hãy đảm bảo camera hướng về phía các vật thể trên kệ.

    ```output
    pi@raspberrypi:~/stock-counter $ python3 app.py 
    tomato paste:   34.13%
    tomato paste:   33.95%
    tomato paste:   35.05%
    tomato paste:   32.80%
    ```

    > 💁 Bạn có thể cần điều chỉnh `threshold` thành một giá trị phù hợp với hình ảnh của mình.

    You will be able to see the image that was taken, and these values in the **Predictions** tab in Custom Vision.

    ![4 cans of tomato paste on a shelf with predictions for the 4 detections of 35.8%, 33.5%, 25.7% and 16.6%](../../../../../translated_images/vi/custom-vision-stock-prediction.942266ab1bcca341.webp)

> 💁 Bạn có thể tìm thấy đoạn mã này trong thư mục [code-detect/pi](../../../../../5-retail/lessons/2-check-stock-device/code-detect/pi) hoặc [code-detect/virtual-iot-device](../../../../../5-retail/lessons/2-check-stock-device/code-detect/virtual-iot-device) .

😀 Chương trình đếm hàng tồn kho của bạn đã hoạt động thành công!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Tuyên bố miễn trừ trách nhiệm**:
Tài liệu này đã được dịch bằng dịch vụ dịch thuật AI [Co-op Translator](https://github.com/Azure/co-op-translator). Mặc dù chúng tôi cố gắng đảm bảo độ chính xác, xin lưu ý rằng bản dịch tự động có thể chứa lỗi hoặc sai sót. Tài liệu gốc bằng ngôn ngữ gốc nên được coi là nguồn tin chính thức. Đối với thông tin quan trọng, nên sử dụng dịch vụ dịch thuật chuyên nghiệp bởi con người. Chúng tôi không chịu trách nhiệm về bất kỳ hiểu lầm hoặc giải thích sai nào phát sinh từ việc sử dụng bản dịch này.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->