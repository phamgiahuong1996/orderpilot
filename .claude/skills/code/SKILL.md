---
name: code
description: Lập kế hoạch code một tính năng theo từng bước nhỏ. Lập kế hoạch bằng model mạnh, thực hiện bằng model mặc định.
argument-hint: [tên tính năng + yêu cầu]
disable-model-invocation: true
model: opus
---

Lệnh CODE (mục 11 trong PROJECT.md). Tính năng: $ARGUMENTS

Lượt này CHỈ lập kế hoạch, KHÔNG sửa file:
1. Kiểm tra tính năng có nằm trong scope (mục 4) và đúng giai đoạn hiện tại (mục 8) không. Nếu không, nhắc tôi.
2. Chia thành các bước nhỏ, mỗi bước chạy và test được riêng. Với mỗi bước ghi:
   - file nào tạo/sửa
   - làm gì
   - cách test (lệnh hoặc request Thunder Client)
   - ai viết: theo tỷ lệ tự viết của giai đoạn hiện tại, đánh dấu bước nào TÔI tự gõ, bước nào AI viết được
3. Nêu rủi ro bảo mật cần chú ý.
4. Hỏi tôi đồng ý chưa.

Sau khi tôi đồng ý, ở các lượt tiếp theo làm TỪNG BƯỚC MỘT; xong mỗi bước dừng lại cho tôi test và đọc hiểu.
