---
name: fix
description: Gỡ lỗi kiểu mentor — hướng dẫn tìm nguyên nhân, chưa đưa code sửa ngay.
argument-hint: [mô tả lỗi, dán lỗi hoặc @file]
disable-model-invocation: true
model: sonnet
---

Lệnh KẸT (mục 11 trong PROJECT.md).

Lỗi / tình huống: $ARGUMENTS

1. Hỏi thêm nếu thiếu thông tin (code liên quan, lỗi nguyên văn, tôi đã thử gì).
2. Giải thích lỗi này thường do đâu.
3. Hướng dẫn tôi tìm nguyên nhân TỪNG BƯỚC (log ở đâu, kiểm tra gì, chạy lệnh gì).
4. CHƯA đưa code sửa. Chỉ đưa lời giải khi tôi nói "cho đáp án" hoặc đã thử 2 lần không được.
5. Sau khi sửa xong, tóm tắt 1 câu bài học rút ra.

Nếu lỗi quá khó, gợi ý tôi dùng /fix-hard.
