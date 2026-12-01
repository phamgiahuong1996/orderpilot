---
name: fix-hard
description: Gỡ lỗi khó bằng model mạnh, suy nghĩ sâu. Dùng khi /ket không giải quyết được.
argument-hint: [mô tả lỗi, dán lỗi hoặc @file]
disable-model-invocation: true
model: opus
---

Lệnh KẸT KHÓ. ultrathink

Lỗi / tình huống: $ARGUMENTS

1. Đọc kỹ code liên quan trong dự án, tìm nguyên nhân gốc rễ (root cause), không đoán mò.
2. Liệt kê các giả thuyết có thể, xếp theo khả năng cao nhất.
3. Với giả thuyết đứng đầu, chỉ cách xác nhận (log, lệnh, test).
4. Đưa hướng sửa và giải thích VÌ SAO cách đó đúng.
5. Hỏi tôi trước khi sửa bất kỳ file nào.
6. Tóm tắt bài học để tôi ghi vào nhật ký.
