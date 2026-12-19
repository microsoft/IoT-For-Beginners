# Phân loại hình ảnh - Phần cứng IoT ảo và Raspberry Pi

Trong phần bài học này, bạn sẽ gửi hình ảnh được camera ghi lại đến dịch vụ Custom Vision để phân loại.

## Gửi hình ảnh đến Custom Vision

Dịch vụ Custom Vision có SDK Python mà bạn có thể dùng để phân loại hình ảnh.

### Nhiệm vụ - gửi hình ảnh đến Custom Vision

1. Mở thư mục `fruit-quality-detector` trong VS Code. Nếu bạn đang sử dụng thiết bị IoT ảo, hãy đảm bảo môi trường ảo đang chạy trong terminal.

1. SDK Python để gửi hình ảnh đến Custom Vision có sẵn dưới dạng gói Pip. Cài đặt gói này bằng lệnh sau:

    ```sh
    pip3 install azure-cognitiveservices-vision-customvision
    ```

1. Thêm các câu lệnh import sau vào đầu `app.py` tệp:

    ```python
    from msrest.authentication import ApiKeyCredentials
    from azure.cognitiveservices.vision.customvision.prediction import CustomVisionPredictionClient
    ```

    Thao tác này nhập một số mô-đun từ thư viện Custom Vision: một mô-đun để xác thực bằng khóa dự đoán và một mô-đun cung cấp lớp ứng dụng khách dự đoán có thể gọi Custom Vision.

1. Thêm đoạn mã sau vào cuối tệp:

    ```python
    prediction_url = '<prediction_url>'
    prediction_key = '<prediction key>'
    ```

    Thay `<prediction_url>` bằng URL bạn đã sao chép từ hộp thoại *URL dự đoán* trước đó trong bài học này. Thay `<prediction key>` bằng khóa dự đoán bạn đã sao chép từ cùng hộp thoại đó.

1. URL dự đoán được cung cấp trong hộp thoại *URL dự đoán* được thiết kế để sử dụng khi gọi trực tiếp điểm cuối REST. SDK Python sử dụng các phần của URL ở những vị trí khác nhau. Thêm đoạn mã sau để tách URL này thành các phần cần thiết:

    ```python
    parts = prediction_url.split('/')
    endpoint = 'https://' + parts[2]
    project_id = parts[6]
    iteration_name = parts[9]
    ```

    Thao tác này tách URL, trích xuất điểm cuối của `https://<location>.api.cognitive.microsoft.com`, ID dự án và tên của lần lặp đã xuất bản.

1. Tạo đối tượng predictor để thực hiện dự đoán bằng đoạn mã sau:

    ```python
    prediction_credentials = ApiKeyCredentials(in_headers={"Prediction-key": prediction_key})
    predictor = CustomVisionPredictionClient(endpoint, prediction_credentials)
    ```

    Các `prediction_credentials` bao bọc khóa dự đoán. Sau đó, chúng được dùng để tạo đối tượng ứng dụng khách dự đoán trỏ đến điểm cuối.

1. Gửi hình ảnh đến Custom Vision bằng đoạn mã sau:

    ```python
    image.seek(0)
    results = predictor.classify_image(project_id, iteration_name, image)
    ```

    Thao tác này tua hình ảnh về đầu, sau đó gửi hình ảnh đến ứng dụng khách dự đoán.

1. Cuối cùng, hiển thị kết quả bằng đoạn mã sau:

    ```python
    for prediction in results.predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    Đoạn mã này sẽ lặp qua tất cả dự đoán được trả về và hiển thị chúng trong terminal. Xác suất được trả về là số dấu phẩy động từ 0 đến 1, trong đó 0 nghĩa là có 0% khả năng khớp với thẻ và 1 nghĩa là có 100% khả năng.

    > 💁 Image classifiers will return the percentages for all tags that have been used. Each tag will have a probability that the image matches that tag.

1. Chạy mã của bạn khi camera hướng vào một ít trái cây, một bộ hình ảnh phù hợp hoặc trái cây hiển thị trên webcam nếu đang dùng phần cứng IoT ảo. Bạn sẽ thấy kết quả trong bảng điều khiển:

    ```output
    (.venv) ➜  fruit-quality-detector python app.py
    ripe:   56.84%
    unripe: 43.16%
    ```

    Bạn sẽ thấy hình ảnh đã chụp cùng các giá trị này trong thẻ **Dự đoán** của Custom Vision.

    ![A banana in custom vision predicted ripe at 56.8% and unripe at 43.1%](../../../../../translated_images/vi/custom-vision-banana-prediction.30cdff4e1d72db5d.webp)

> 💁 Bạn có thể tìm thấy đoạn mã này trong thư mục [code-classify/pi](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-classify/pi) hoặc [code-classify/virtual-iot-device](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-classify/virtual-iot-device) .

😀 Chương trình phân loại chất lượng trái cây của bạn đã hoạt động thành công!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Tuyên bố miễn trừ trách nhiệm**:
Tài liệu này đã được dịch bằng dịch vụ dịch thuật AI [Co-op Translator](https://github.com/Azure/co-op-translator). Mặc dù chúng tôi cố gắng đảm bảo độ chính xác, xin lưu ý rằng bản dịch tự động có thể chứa lỗi hoặc sai sót. Tài liệu gốc bằng ngôn ngữ gốc nên được coi là nguồn tin chính thức. Đối với thông tin quan trọng, nên sử dụng dịch vụ dịch thuật chuyên nghiệp bởi con người. Chúng tôi không chịu trách nhiệm về bất kỳ hiểu lầm hoặc giải thích sai nào phát sinh từ việc sử dụng bản dịch này.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->