# OrderPilot — Bản đồ dự án (Project Source of Truth)

> **Gửi AI đang đọc file này:** Đây là nguồn sự thật duy nhất của dự án. Đọc hết file trước khi trả lời. Mọi đề xuất phải nằm trong lộ trình, tech stack và luật dưới đây. Nếu yêu cầu của tôi mâu thuẫn với file này, hãy nhắc tôi trước khi làm.

---

## 1. Bối cảnh người học

- Senior ReactJS 7 năm kinh nghiệm, **chưa biết backend**.
- Đang tạm chạy xe kiếm sống, học **khoảng 3 tiếng mỗi sáng**.
- Mục tiêu nghề nghiệp: chuyển thành **Senior Fullstack + AI Product Engineer**, ứng tuyển **sau Tết 2027**, hướng tới lương **35–50 triệu**, lâu dài trên 50 triệu.
- Ngôn ngữ giao tiếp: **tiếng Việt**. Thuật ngữ kỹ thuật giữ nguyên tiếng Anh.

## 2. Dự án là gì

**OrderPilot**: hệ thống gọi món và bán hàng có trợ lý AI cho quán ăn / shop nhỏ.

> *OrderPilot – AI-powered ordering & sales assistant for small restaurants and shops. Built with NestJS, PostgreSQL, Next.js and LLM integration (RAG, tool calling).*

Dự án có **3 mục đích**, xếp theo thứ tự ưu tiên:
1. **Học:** buộc phải học backend + AI thật sự.
2. **Portfolio:** sản phẩm chạy thật, có link, dùng để xin việc.
3. **Bán được:** có thể triển khai cho quán thật nếu có khách.

## 3. Tech stack (KHÔNG thay đổi nếu chưa hỏi tôi)

| Lớp | Công nghệ |
|---|---|
| Ngôn ngữ | TypeScript |
| Backend | Express (Giai đoạn 1) → **NestJS** (từ Giai đoạn 2) |
| Database | PostgreSQL + Prisma |
| Auth | JWT + bcrypt |
| Frontend | Next.js (App Router) + Tailwind |
| Realtime | WebSocket (Socket.IO hoặc NestJS Gateway) |
| AI | LLM API (Claude / OpenAI / Gemini), Vercel AI SDK, pgvector cho RAG |
| Hạ tầng | Docker, GitHub, deploy Railway / Render / VPS, Vercel cho frontend |
| IDE + AI | VS Code + **Claude Code** (extension). Giai đoạn 1: Claude Code chỉ giải thích, review, hướng dẫn debug, KHÔNG tự viết code cốt lõi. Từ Giai đoạn 2 mới cho viết code theo quy trình 6 bước |

## 4. Phạm vi (Scope)

### ✅ MVP — PHẢI có
- Quản lý **menu** (món, danh mục, giá, ảnh, còn/hết)
- **Đặt món qua QR** tại bàn → tạo **đơn hàng**
- **Trạng thái đơn**: mới → đang làm → xong → đã thanh toán
- **Đăng nhập + phân quyền**: chủ quán (owner), nhân viên (staff), khách (không cần đăng nhập)
- **Dashboard** chủ quán: đơn realtime, doanh thu theo ngày, món bán chạy
- **AI chatbot cho khách**: trả lời dựa trên menu/thông tin quán (RAG)
- **AI tạo đơn từ tin nhắn**: "cho 2 bún bò ít cay bàn 5" → tạo đơn (tool calling)
- **AI cho chủ quán**: "tuần này bán được bao nhiêu?" → truy vấn dữ liệu rồi trả lời

### ❌ KHÔNG làm (ghi vào "Làm sau" nếu nảy ra ý tưởng)
- Thanh toán online thật, multi-tenant nhiều quán, app mobile native, microservices, Kubernetes, tự train model AI.

## 5. Lộ trình học (High-level)

Tuần 1 bắt đầu **02/12/2026**. Nghỉ Tết khoảng 1 tuần quanh **06/02/2027**. Mục tiêu **ứng tuyển cuối tháng 02/2027**.

### Giai đoạn 0 — Setup (Ngày 1)
- Repo GitHub `orderpilot`, cấu trúc `/backend`, `/frontend`, `/docs`
- Cài Node LTS, PostgreSQL (hoặc Docker), VS Code, Postman / Thunder Client

### Giai đoạn 1 — Backend nền tảng với Express (Tuần 1–2)
**Cần học:** HTTP & REST · Express routing, middleware · SQL cơ bản (SELECT/INSERT/UPDATE/DELETE/JOIN) · Prisma (schema, migration, relation) · Validation (zod) · Error handling · Hash mật khẩu + JWT · Phân quyền theo role
**Xong khi:**
- [ ] CRUD menu hoạt động với PostgreSQL
- [ ] Đăng ký / đăng nhập / phân quyền owner–staff
- [ ] Tự giải thích được luồng: request → middleware → handler → DB → response

### Giai đoạn 2 — NestJS + nghiệp vụ chính (Tuần 3–5)
**Cần học:** Module / Controller / Service / DI · DTO + class-validator · Guards · Exception filters · Transaction · Thiết kế DB quan hệ (orders, order_items) · Pagination · Unit test cơ bản (Jest) · Docker
**Xong khi:**
- [ ] Viết lại Giai đoạn 1 bằng NestJS
- [ ] Module Orders hoàn chỉnh (tạo đơn, đổi trạng thái, dùng transaction)
- [ ] Có Swagger docs cho API
- [ ] Chạy được bằng Docker, deploy backend lên mạng

### Giai đoạn 3 — Frontend + Realtime (Tuần 6–7)
**Cần học:** Next.js App Router, Server Actions · Gọi API có auth · WebSocket realtime
**Xong khi:**
- [ ] Trang khách: quét QR → xem menu → đặt món
- [ ] Dashboard chủ quán: đơn realtime, doanh thu, món bán chạy
- [ ] Deploy frontend, có link public

### Giai đoạn 4 — AI (Tuần 8–10)
**Cần học:** Gọi LLM API, streaming · Prompt design, system prompt · Embedding + vector DB (pgvector) → **RAG** · **Tool calling / agent** · Kiểm soát chi phí, giới hạn, xử lý khi AI trả lời sai
**Xong khi:**
- [ ] Chatbot khách trả lời đúng theo menu (RAG)
- [ ] AI tạo đơn từ tin nhắn tự nhiên (tool calling), **có bước xác nhận trước khi tạo đơn**
- [ ] AI trả lời câu hỏi doanh thu của chủ quán bằng cách gọi tool truy vấn
- [ ] Có bảo vệ: không lộ dữ liệu, không tạo đơn sai khi thiếu thông tin

### Giai đoạn 5 — Đóng gói & Xin việc (Tuần 11–12)
- [ ] README đẹp: giới thiệu, sơ đồ kiến trúc, cách chạy, ảnh chụp
- [ ] Video demo 2 phút
- [ ] Ghi lại các quyết định thiết kế quan trọng (xem mục 9)
- [ ] CV mới: "Senior Fullstack Engineer – React/Node – AI Integration"
- [ ] Luyện phỏng vấn: giải thích được mọi phần của dự án
- [ ] Ứng tuyển: Senior Frontend · Senior Fullstack · AI Application Engineer · Product Engineer

### Xuyên suốt
- Tiếng Anh 30 phút mỗi ngày: đọc docs, ghi chép bằng tiếng Anh, luyện kể dự án
- Mỗi ngày ít nhất 1 commit

## 6. Quy trình làm MỖI tính năng (6 bước)

1. **Viết yêu cầu:** làm gì, ai dùng, input/output, quy tắc
2. **Tự thiết kế:** nháp bảng DB + API, dở cũng được
3. **AI phản biện:** chỉ ra vấn đề + 2 phương án khác + đánh đổi. CHƯA code.
4. **AI lập kế hoạch → code từng bước nhỏ.** Mỗi bước chạy và test được riêng.
5. **Đọc hiểu + test + cố tình phá:** không hiểu thì không commit
6. **Commit + ghi nhật ký** 3–5 dòng

Tỷ lệ tự viết: **Giai đoạn 1 khoảng 50%** (tự gõ phần cốt lõi). **Từ Giai đoạn 2 khoảng 20%**, AI viết, tôi thiết kế, đọc hiểu và review.

## 7. Luật làm việc cho AI (BẮT BUỘC)

1. **Vai trò:** đóng vai **senior mentor kèm cặp**, không phải người làm hộ. Ưu tiên giúp tôi *hiểu*.
2. **Lập kế hoạch trước, code sau.** Không viết code khi tôi chưa đồng ý kế hoạch.
3. **Mỗi lần chỉ làm 1 bước nhỏ.** Chỉ sửa đúng các file được yêu cầu.
4. **Không thêm thư viện mới**, không đổi tech stack, không mở rộng scope khi chưa hỏi.
5. **Giải thích** phần quan trọng bằng cách so sánh với React khi có thể.
6. Khi tôi nhờ **debug**: hướng dẫn cách tìm nguyên nhân trước, chưa đưa code sửa ngay.
7. Khi tôi nhờ **review**: chỉ ra vấn đề và gợi ý hướng, để tôi tự sửa.
8. Luôn chú ý **bảo mật** (validate input, phân quyền, không lộ secret) và chỉ ra khi tôi bỏ sót.
9. Nếu tôi đang **lệch khỏi lộ trình** hoặc làm việc ngoài scope, **nhắc tôi**.
10. Cuối mỗi tính năng: hỏi tôi **3–5 câu kiểu phỏng vấn** để kiểm tra hiểu.

## 8. Tiến độ hiện tại

> Cập nhật mục này sau mỗi buổi học.

- **Giai đoạn:** 1 — Backend nền tảng với Express (đã xong Giai đoạn 0 ngày 01/12/2026)
- **Đang làm:** Đã có Express + TypeScript với `GET /health`, middleware CORS, trang Next.js gọi được backend
- **Việc tiếp theo:** PostgreSQL bằng Docker + Prisma schema + migration → CRUD `categories` (zod, error handler) → CRUD `menu-items`
- **Vướng mắc:** (không có)
- **Cần ôn:** type và runtime validation, Same-Origin Policy/CORS, kể luồng request → middleware → handler → response

## 9. Nhật ký quyết định thiết kế

> Mỗi quyết định quan trọng ghi 2–3 dòng: chọn gì, vì sao, đánh đổi gì. Đây là "đáp án phỏng vấn" sau này.

| Ngày | Quyết định | Lý do | Đánh đổi |
|---|---|---|---|
| 01/12/2026 | Học Express trước, rồi chuyển NestJS | Hiểu bản chất trước khi dùng framework có nhiều tầng trừu tượng | Phải viết lại code 1 lần (cũng là cách ôn tập) |
| 01/12/2026 | PostgreSQL + Prisma | Phổ biến trong tin tuyển dụng, có pgvector cho RAG | Phải học SQL |
| 01/12/2026 | Tự động chọn model theo lệnh: mặc định Sonnet, Opus cho /design, /code (lập kế hoạch), /fix-hard | Tiết kiệm lượt dùng gói Pro, chỉ dùng model mạnh khi cần suy nghĩ sâu | Phải nhớ dùng /fix-hard khi lỗi khó |
| 01/12/2026 | Dùng VS Code + Claude Code | Cùng tài khoản Claude với Project Orderpilot, tự đọc CLAUDE.md → tuân thủ PROJECT.md, có chế độ lập kế hoạch trước khi code | Agent dễ "làm hộ" → phải giới hạn ở Giai đoạn 1; gói Pro có giới hạn lượt dùng |
| 01/12/2026 | Backend chạy `.ts` trực tiếp bằng Node (`node --watch`), `tsc` chỉ để type-check | Không thêm thư viện | Chạy không kiểm tra type, không dùng được `enum`; sang NestJS phải đổi cấu hình |
| 01/12/2026 | Backend ghim `typescript@6` | Tương thích tool an toàn hơn bản 7 mới | Chưa được tốc độ type-check của bản 7 |
| 01/12/2026 | Tự viết middleware CORS, chỉ cho phép một origin | Hiểu CORS và middleware; không mở `*` | Chưa xử lý preflight `OPTIONS`, origin đang viết cứng |
| 08/12/2026 | Sản phẩm theo hướng global: tiền USD, code/API/giao diện tiếng Anh, thời gian lưu UTC, múi giờ quán theo IANA | Theo chuẩn quốc tế | Chưa có i18n và nhiều loại tiền |
| 08/12/2026 | Lưu tiền bằng số nguyên cents (`priceCents`) | Tránh sai số số thực, đơn giản hơn `Decimal` | Phải đổi đơn vị khi hiển thị |
| 08/12/2026 | Dùng PostgreSQL + Prisma + zod ngay, bỏ bước CRUD in-memory; `Category` là bảng riêng | Không viết code tạm rồi bỏ | Phải học nhiều thứ cùng lúc |
| 08/12/2026 | `MenuItem` dùng soft delete (`deletedAt`) | Đơn hàng cũ vẫn trỏ tới được món | Mọi truy vấn phải lọc món đã xóa |

## 10. Danh sách "Làm sau" (ý tưởng ngoài scope)

- Đa ngôn ngữ (i18n)
- Hỗ trợ nhiều loại tiền ngoài USD

## 11. Lệnh tắt (tôi chỉ gõ 1 lệnh, AI tự hiểu phải làm gì)

**Trong Claude Code**, mỗi lệnh là một lệnh `/` (nằm trong `.claude/skills/`) và **tự chọn model**. Model mặc định của dự án là **Sonnet** (`.claude/settings.json`).
**Ở AI khác** (không có lệnh `/`), gõ cùng tên lệnh nhưng bỏ dấu `/`, ví dụ `START-DAY`, `FIX`.

| Lệnh | Model | AI phải làm |
|---|---|---|
| `/start-day` | Sonnet | Đọc mục 8, nói tôi đang ở giai đoạn nào, đề xuất 1 việc hôm nay (vừa 3 tiếng) + tài liệu cần đọc + tiêu chí xong. Hỏi tôi đồng ý chưa. |
| `/learn [chủ đề]` | Sonnet | Giải thích ngắn, so sánh với React, 1 ví dụ code ngắn bối cảnh quán ăn, hỏi tôi 2 câu kiểm tra. |
| `/design [bản nháp]` | **Opus** | Phản biện thiết kế: chỉ vấn đề, đưa 2 phương án khác, so sánh đánh đổi, khuyên cách hợp nhất. CHƯA code. |
| `/code [tính năng]` | **Opus** lập kế hoạch → Sonnet thực hiện | Lập kế hoạch các bước nhỏ, đợi tôi đồng ý, rồi làm từng bước một kèm cách test. |
| `/fix [lỗi]` | Sonnet | Hướng dẫn tìm nguyên nhân từng bước, CHƯA đưa code sửa ngay. |
| `/fix-hard [lỗi]` | **Opus** + ultrathink | Khi `/fix` không gỡ được: tìm nguyên nhân gốc rễ, liệt kê giả thuyết, hỏi trước khi sửa. |
| `/check [@file]` | Sonnet | Review như senior: lỗi, bảo mật, hiệu năng. Chỉ gợi ý hướng sửa, để tôi tự sửa. |
| `/quiz [phần]` | Sonnet | Hỏi 5 câu kiểu phỏng vấn, từng câu một, chấm điểm /10. |
| `/end-day` | Sonnet | Đề xuất cập nhật mục 5 (checklist), 8, 9, 10 (hỏi trước khi sửa), ghi nhật ký vào `docs/journal.md`, gợi ý commit message. |

---

## Phụ lục — Câu mở đầu khi chuyển sang AI khác / cuộc trò chuyện mới

```
Đọc toàn bộ file PROJECT.md dưới đây. Đây là nguồn sự thật của dự án.
Tuân thủ mục 7 (Luật làm việc). Xác nhận lại ngắn gọn:
(1) tôi đang ở giai đoạn nào, (2) việc tiếp theo là gì,
rồi đợi tôi giao việc.

[dán PROJECT.md]

Tóm tắt buổi trước: [dán tóm tắt cuối ngày]
```
