# Gọi bộ phát hiện đối tượng từ thiết bị IoT của bạn - Wio Terminal

Sau khi bộ phát hiện đối tượng được xuất bản, bạn có thể sử dụng nó từ thiết bị IoT của mình.

## Sao chép dự án bộ phân loại hình ảnh

Phần lớn bộ phát hiện hàng tồn kho của bạn giống với bộ phân loại hình ảnh mà bạn đã tạo trong bài học trước.

### Nhiệm vụ - sao chép dự án bộ phân loại hình ảnh

1. Kết nối ArduCam với Wio Terminal theo các bước trong [bài 2 của dự án sản xuất](../../../4-manufacturing/lessons/2-check-fruit-from-device/wio-terminal-camera.md#task---connect-the-camera).

    Bạn cũng có thể cố định camera ở một vị trí, chẳng hạn như treo dây cáp lên hộp hoặc lon, hoặc dùng băng keo hai mặt để gắn camera vào hộp.

1. Tạo một dự án Wio Terminal hoàn toàn mới bằng PlatformIO. Đặt tên cho dự án này là `stock-counter`.

1. Lặp lại các bước trong [bài 2 của dự án sản xuất](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---capture-an-image-using-an-iot-device) để chụp ảnh từ camera.

1. Lặp lại các bước trong [bài 2 của dự án sản xuất](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---classify-images-from-your-iot-device) để gọi bộ phân loại hình ảnh. Phần lớn mã này sẽ được tái sử dụng để phát hiện đối tượng.

## Chuyển đổi mã từ bộ phân loại thành bộ phát hiện hình ảnh

Mã bạn dùng để phân loại hình ảnh rất giống với mã dùng để phát hiện đối tượng. Khác biệt chính là URL được gọi mà bạn lấy từ Custom Vision, cũng như kết quả của lệnh gọi đó.

### Nhiệm vụ - chuyển đổi mã từ bộ phân loại thành bộ phát hiện hình ảnh

1. Thêm chỉ thị include sau vào đầu `main.cpp` tệp:

    ```cpp
    #include <vector>
    ```

1. Đổi tên `classifyImage` hàm thành `detectStock`, cả tên hàm lẫn lệnh gọi hàm trong `buttonPressed` hàm.

1. Phía trên `detectStock` hàm, khai báo một ngưỡng để lọc mọi phát hiện có xác suất thấp:

    ```cpp
    const float threshold = 0.3f;
    ```

    Không giống bộ phân loại hình ảnh chỉ trả về một kết quả cho mỗi thẻ, bộ phát hiện đối tượng sẽ trả về nhiều kết quả, vì vậy cần lọc bỏ những kết quả có xác suất thấp.

1. Phía trên `detectStock` hàm, khai báo một hàm để xử lý các dự đoán:

    ```cpp
    void processPredictions(std::vector<JsonVariant> &predictions)
    {
        for(JsonVariant prediction : predictions)
        {
            String tag = prediction["tagName"].as<String>();
            float probability = prediction["probability"].as<float>();
    
            char buff[32];
            sprintf(buff, "%s:\t%.2f%%", tag.c_str(), probability * 100.0);
            Serial.println(buff);
        }
    }
    ```

    Hàm này nhận danh sách các dự đoán và in chúng ra màn hình nối tiếp.

1. Trong `detectStock` hàm, thay nội dung của `for` vòng lặp duyệt qua các dự đoán bằng đoạn mã sau:

    ```cpp
    std::vector<JsonVariant> passed_predictions;

    for(JsonVariant prediction : predictions) 
    {
        float probability = prediction["probability"].as<float>();
        if (probability > threshold)
        {
            passed_predictions.push_back(prediction);
        }
    }

    processPredictions(passed_predictions);
    ```

    Đoạn mã này duyệt qua các dự đoán, so sánh xác suất với ngưỡng. Tất cả dự đoán có xác suất cao hơn ngưỡng sẽ được thêm vào một `list` và được chuyển đến `processPredictions` hàm.

1. Tải mã lên và chạy chương trình. Hướng camera vào các vật thể trên kệ rồi nhấn nút C. Bạn sẽ thấy kết quả trong màn hình nối tiếp:

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 17416
    tomato paste:   35.84%
    tomato paste:   35.87%
    tomato paste:   34.11%
    tomato paste:   35.16%
    ```

    > 💁 Có thể bạn cần điều chỉnh `threshold` thành một giá trị phù hợp với hình ảnh của mình.

    You will be able to see the image that was taken, and these values in the **Predictions** tab in Custom Vision.

    ![4 cans of tomato paste on a shelf with predictions for the 4 detections of 35.8%, 33.5%, 25.7% and 16.6%](../../../../../translated_images/vi/custom-vision-stock-prediction.942266ab1bcca341.webp)

> 💁 Bạn có thể tìm thấy mã này trong thư mục [code-detect/wio-terminal](../../../../../5-retail/lessons/2-check-stock-device/code-detect/wio-terminal) .

😀 Chương trình đếm hàng tồn kho của bạn đã hoạt động thành công!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Tuyên bố miễn trừ trách nhiệm**:
Tài liệu này đã được dịch bằng dịch vụ dịch thuật AI [Co-op Translator](https://github.com/Azure/co-op-translator). Mặc dù chúng tôi cố gắng đảm bảo độ chính xác, xin lưu ý rằng bản dịch tự động có thể chứa lỗi hoặc sai sót. Tài liệu gốc bằng ngôn ngữ gốc nên được coi là nguồn tin chính thức. Đối với thông tin quan trọng, nên sử dụng dịch vụ dịch thuật chuyên nghiệp bởi con người. Chúng tôi không chịu trách nhiệm về bất kỳ hiểu lầm hoặc giải thích sai nào phát sinh từ việc sử dụng bản dịch này.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->