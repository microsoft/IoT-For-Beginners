# Phân loại hình ảnh bằng bộ phân loại hình ảnh dựa trên IoT Edge - Phần cứng IoT ảo và Raspberry Pi

Trong phần này của bài học, bạn sẽ sử dụng Bộ phân loại hình ảnh chạy trên thiết bị IoT Edge.

## Sử dụng bộ phân loại IoT Edge

Có thể cấu hình lại thiết bị IoT để sử dụng bộ phân loại hình ảnh IoT Edge. URL của Bộ phân loại hình ảnh là `http://<IP address or name>/image`, thay thế `<IP address or name>` bằng địa chỉ IP hoặc tên máy chủ của máy tính đang chạy IoT Edge.

Thư viện Python dành cho Custom Vision chỉ hoạt động với các mô hình được lưu trữ trên đám mây, không hoạt động với các mô hình được lưu trữ trên IoT Edge. Điều này có nghĩa là bạn cần sử dụng REST API để gọi bộ phân loại.

### Tác vụ - sử dụng bộ phân loại IoT Edge

1. Mở `fruit-quality-detector` dự án trong VS Code nếu dự án chưa được mở. Nếu bạn đang sử dụng thiết bị IoT ảo, hãy đảm bảo môi trường ảo đã được kích hoạt.

1. Mở `app.py` tệp và xóa các câu lệnh import khỏi `azure.cognitiveservices.vision.customvision.prediction` và `msrest.authentication`.

1. Thêm câu lệnh import sau vào đầu tệp:

    ```python
    import requests
    ```

1. Xóa toàn bộ mã sau khi ảnh được lưu vào tệp, bắt đầu từ `image_file.write(image.read())` đến cuối tệp.

1. Thêm mã sau vào cuối tệp:

    ```python
    prediction_url = '<URL>'
    headers = {
        'Content-Type' : 'application/octet-stream'
    }
    image.seek(0)
    response = requests.post(prediction_url, headers=headers, data=image)
    results = response.json()
    
    for prediction in results['predictions']:
        print(f'{prediction["tagName"]}:\t{prediction["probability"] * 100:.2f}%')
    ```

    Thay thế `<URL>` bằng URL của bộ phân loại.

    This code makes a REST POST request to the classifier, sending the image as the body of the request. The results come back as JSON, and this is decoded to print out the probabilities.

1. Chạy mã khi máy ảnh hướng vào một số loại trái cây, một bộ ảnh phù hợp hoặc trái cây hiển thị trên webcam nếu đang sử dụng phần cứng IoT ảo. Bạn sẽ thấy kết quả trong bảng điều khiển:

    ```output
    (.venv) ➜  fruit-quality-detector python app.py
    ripe:   56.84%
    unripe: 43.16%
    ```

> 💁 Bạn có thể tìm thấy mã này trong thư mục [code-classify/pi](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/pi) hoặc [code-classify/virtual-iot-device](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/virtual-iot-device) thư mục.

😀 Chương trình phân loại chất lượng trái cây của bạn đã chạy thành công!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Tuyên bố miễn trừ trách nhiệm**:
Tài liệu này đã được dịch bằng dịch vụ dịch thuật AI [Co-op Translator](https://github.com/Azure/co-op-translator). Mặc dù chúng tôi cố gắng đảm bảo độ chính xác, xin lưu ý rằng bản dịch tự động có thể chứa lỗi hoặc sai sót. Tài liệu gốc bằng ngôn ngữ gốc nên được coi là nguồn tin chính thức. Đối với thông tin quan trọng, nên sử dụng dịch vụ dịch thuật chuyên nghiệp bởi con người. Chúng tôi không chịu trách nhiệm về bất kỳ hiểu lầm hoặc giải thích sai nào phát sinh từ việc sử dụng bản dịch này.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->