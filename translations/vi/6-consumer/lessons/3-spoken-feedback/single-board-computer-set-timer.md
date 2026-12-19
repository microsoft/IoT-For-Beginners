# Đặt bộ hẹn giờ - Phần cứng IoT ảo và Raspberry Pi

Trong phần này của bài học, bạn sẽ gọi mã serverless để hiểu lời nói và đặt bộ hẹn giờ trên thiết bị IoT ảo hoặc Raspberry Pi dựa trên kết quả.

## Đặt bộ hẹn giờ

Văn bản nhận được từ lệnh gọi chuyển giọng nói thành văn bản cần được gửi đến mã serverless của bạn để LUIS xử lý, từ đó trả về số giây của bộ hẹn giờ. Có thể dùng số giây này để đặt bộ hẹn giờ.

Có thể đặt bộ hẹn giờ bằng `threading.Timer` lớp Python. Lớp này nhận thời gian trễ và một hàm, rồi thực thi hàm sau khi hết thời gian trễ.

### Nhiệm vụ - gửi văn bản đến hàm serverless

1. Mở `smart-timer` dự án trong VS Code và đảm bảo môi trường ảo được tải trong terminal nếu bạn đang dùng thiết bị IoT ảo.

1. Phía trên hàm `process_text` hãy khai báo một hàm có tên `get_timer_time` để gọi điểm cuối REST mà bạn đã tạo:

    ```python
    def get_timer_time(text):
    ```

1. Thêm mã sau vào hàm này để xác định URL cần gọi:

    ```python
    url = '<URL>'
    ```

    Thay `<URL>` bằng URL của điểm cuối REST mà bạn đã tạo trong bài học trước, trên máy tính hoặc trên đám mây.

1. Thêm mã sau để đặt văn bản làm thuộc tính được truyền dưới dạng JSON trong lệnh gọi:

    ```python
    body = {
        'text': text
    }
    
    response = requests.post(url, json=body)
    ```

1. Bên dưới đoạn này, lấy `seconds` từ tải trọng phản hồi, trả về 0 nếu lệnh gọi thất bại:

    ```python
    if response.status_code != 200:
        return 0
    
    payload = response.json()
    return payload['seconds']
    ```

    Các lệnh gọi HTTP thành công trả về mã trạng thái trong khoảng 200, và mã serverless của bạn trả về 200 nếu văn bản đã được xử lý và nhận diện là ý định đặt bộ hẹn giờ.

### Nhiệm vụ - đặt bộ hẹn giờ trên luồng nền

1. Thêm câu lệnh nhập sau vào đầu tệp để nhập thư viện threading của Python:

    ```python
    import threading
    ```

1. Phía trên hàm `process_text` hãy thêm một hàm để đọc phản hồi. Tạm thời, hàm này chỉ ghi ra bảng điều khiển, nhưng ở phần sau của bài học, hàm sẽ đọc văn bản này.

    ```python
    def say(text):
        print(text)
    ```

1. Bên dưới đoạn này, thêm một hàm sẽ được bộ hẹn giờ gọi để thông báo khi hết giờ:

    ```python
    def announce_timer(minutes, seconds):
        announcement = 'Times up on your '
        if minutes > 0:
            announcement += f'{minutes} minute '
        if seconds > 0:
            announcement += f'{seconds} second '
        announcement += 'timer.'
        say(announcement)
    ```

    Hàm này nhận số phút và giây của bộ hẹn giờ, rồi tạo một câu thông báo rằng bộ hẹn giờ đã hết. Hàm sẽ kiểm tra số phút và giây, đồng thời chỉ đưa từng đơn vị thời gian vào câu nếu đơn vị đó có giá trị. Ví dụ: nếu số phút là 0 thì thông báo chỉ có số giây. Sau đó, câu này được gửi đến hàm `say` .

1. Bên dưới đoạn này, thêm hàm `create_timer` sau đây để tạo bộ hẹn giờ:

    ```python
    def create_timer(total_seconds):
        minutes, seconds = divmod(total_seconds, 60)
        threading.Timer(total_seconds, announce_timer, args=[minutes, seconds]).start()
    ```

    Hàm này nhận tổng số giây của bộ hẹn giờ sẽ được gửi trong lệnh và chuyển đổi giá trị này thành phút và giây. Sau đó, hàm tạo và khởi chạy một đối tượng bộ hẹn giờ bằng tổng số giây, truyền vào `announce_timer` hàm và một danh sách chứa số phút và giây. Khi bộ hẹn giờ kết thúc, hàm sẽ gọi `announce_timer` và truyền các phần tử trong danh sách này làm tham số - vì vậy phần tử đầu tiên trong danh sách được truyền làm tham số `minutes` , còn phần tử thứ hai làm tham số `seconds` .

1. Ở cuối hàm `create_timer` , hãy thêm mã để tạo thông báo đọc cho người dùng biết bộ hẹn giờ đang bắt đầu:

    ```python
    announcement = ''
    if minutes > 0:
        announcement += f'{minutes} minute '
    if seconds > 0:
        announcement += f'{seconds} second '    
    announcement += 'timer started.'
    say(announcement)
    ```

    Một lần nữa, thông báo chỉ bao gồm đơn vị thời gian có giá trị. Sau đó, câu này được gửi đến hàm `say` .

1. Thêm nội dung sau vào cuối hàm `process_text` để lấy thời gian của bộ hẹn giờ từ văn bản, rồi tạo bộ hẹn giờ:

    ```python
    seconds = get_timer_time(text)
    if seconds > 0:
        create_timer(seconds)
    ```

    Bộ hẹn giờ chỉ được tạo nếu số giây lớn hơn 0.

1. Chạy ứng dụng và đảm bảo ứng dụng hàm cũng đang chạy. Đặt một vài bộ hẹn giờ; đầu ra sẽ hiển thị bộ hẹn giờ được đặt, sau đó cho biết khi bộ hẹn giờ kết thúc:

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    Set a two minute 27 second timer.
    2 minute 27 second timer started.
    Times up on your 2 minute 27 second timer.
    ```

> 💁 Bạn có thể tìm thấy mã này trong [code-timer/pi](../../../../../6-consumer/lessons/3-spoken-feedback/code-timer/pi) hoặc [code-timer/virtual-iot-device](../../../../../6-consumer/lessons/3-spoken-feedback/code-timer/virtual-iot-device) thư mục.

😀 Chương trình hẹn giờ của bạn đã hoạt động thành công!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Tuyên bố miễn trừ trách nhiệm**:
Tài liệu này đã được dịch bằng dịch vụ dịch thuật AI [Co-op Translator](https://github.com/Azure/co-op-translator). Mặc dù chúng tôi cố gắng đảm bảo độ chính xác, xin lưu ý rằng bản dịch tự động có thể chứa lỗi hoặc sai sót. Tài liệu gốc bằng ngôn ngữ gốc nên được coi là nguồn tin chính thức. Đối với thông tin quan trọng, nên sử dụng dịch vụ dịch thuật chuyên nghiệp bởi con người. Chúng tôi không chịu trách nhiệm về bất kỳ hiểu lầm hoặc giải thích sai nào phát sinh từ việc sử dụng bản dịch này.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->