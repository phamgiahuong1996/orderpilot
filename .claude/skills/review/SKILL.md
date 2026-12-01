---
name: review
description: Review code tôi tự viết như một senior — chỉ ra vấn đề, để tôi tự sửa.
argument-hint: [@file hoặc đoạn code]
disable-model-invocation: true
model: sonnet
---

Lệnh REVIEW (mục 11 trong PROJECT.md).

Code cần review: $ARGUMENTS

Review như senior backend, theo thứ tự ưu tiên:
1. 🔴 Lỗi sai / bảo mật (validate input, phân quyền, lộ secret, SQL injection...)
2. 🟡 Thiết kế / cấu trúc / đặt tên / xử lý lỗi
3. 🟢 Có thể tốt hơn (hiệu năng, gọn hơn)

Với mỗi vấn đề: chỉ dòng nào, vì sao là vấn đề, GỢI Ý hướng sửa. KHÔNG viết lại code thay tôi, KHÔNG sửa file.
Cuối cùng khen 1 điểm làm tốt.
