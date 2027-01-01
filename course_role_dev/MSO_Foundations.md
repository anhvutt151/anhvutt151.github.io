# MSO Foundations: Study & Review Notes / Ghi chú học và ôn tập

> **EN:** Personal study notes on *MSO Foundations* (Developer · Module 1), part of Anthropic's "Claude Certified Developer – Foundations" prep path. The English here is a rewrite in my own words, not the course text. The review questions were written for these notes.
>
> *VI:* Ghi chú tự học về *MSO Foundations* (Developer · Module 1), thuộc lộ trình luyện thi "Claude Certified Developer – Foundations" của Anthropic. Phần tiếng Anh được viết lại bằng lời khác, không phải nguyên văn khóa học. Câu hỏi ôn tập được soạn riêng cho bản ghi chú này.

**Source / Nguồn:** Anthropic, [MSO Foundations](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/mso-foundations/486742/scorm/1zuxexjatih0p) (partner learning site / trang học dành cho đối tác). Accessed / Truy cập: 2027-01-01. © Anthropic.

## Contents / Mục lục

1. [Orientation / Định hướng](#1-orientation--định-hướng)
2. [How LLMs Behave / LLM hoạt động thế nào](#2-how-llms-behave--llm-hoạt-động-thế-nào)
3. [Models & Reasoning / Mô hình và suy luận](#3-models--reasoning--mô-hình-và-suy-luận)
4. [Prompting Modes / Các chế độ prompt](#4-prompting-modes--các-chế-độ-prompt)
5. [Technical Substrate / Nền tảng kỹ thuật](#5-technical-substrate--nền-tảng-kỹ-thuật)
6. [Module Wrap-up / Tổng kết](#6-module-wrap-up--tổng-kết)
7. [Cheat sheet / Bảng tra nhanh](#7-cheat-sheet--bảng-tra-nhanh)
8. [Review questions / Câu hỏi ôn tập](#8-review-questions--câu-hỏi-ôn-tập)

---

## 1. Orientation / Định hướng

This module sets up the shared vocabulary that the rest of the Developer course relies on.

*VI:* Module này xây dựng vốn từ chung mà phần còn lại của khóa Developer dựa vào.

**Learning goals / Mục tiêu học**

- Explain tokens, the context window as a fixed budget, why sampling makes output vary, and what non-determinism means for tests and evals.
  *VI:* Giải thích token, cửa sổ ngữ cảnh như một ngân sách cố định, vì sao lấy mẫu làm kết quả thay đổi, và tính không tất định ảnh hưởng gì đến kiểm thử và eval.
- Describe the Claude family and its tiers, and keep "which model" separate from "whether it reasons".
  *VI:* Mô tả họ mô hình Claude và các bậc năng lực, đồng thời tách "chọn mô hình nào" khỏi "có bật suy luận hay không".
- Choose between zero-shot, one-shot and multi-shot, weighing cost against quality.
  *VI:* Chọn giữa zero-shot, one-shot và multi-shot, cân nhắc chi phí và chất lượng.
- Describe how code reaches Claude: SDK or raw REST, synchronous or streaming, and async patterns for high volume.
  *VI:* Mô tả cách mã của bạn gọi Claude: qua SDK hay REST thuần, đồng bộ hay streaming, và các mẫu bất đồng bộ cho khối lượng lớn.

**Note / Lưu ý:** The course is educational material; product details change quickly, so check Anthropic's docs. If the course and Anthropic's terms or documentation disagree, the terms and documentation win.

*VI:* Khóa học chỉ mang tính giáo dục; chi tiết sản phẩm thay đổi nhanh nên hãy kiểm tra tài liệu của Anthropic. Nếu khóa học mâu thuẫn với điều khoản hoặc tài liệu chính thức thì lấy điều khoản và tài liệu làm chuẩn.

---

## 2. How LLMs Behave / LLM hoạt động thế nào

### 2.1 Tokens

Claude processes tokens, not characters or words. How many characters make up a token depends on the tokenizer and differs between model generations, so any rule of thumb needs checking for the model you use.

*VI:* Claude xử lý token, không phải ký tự hay từ. Số ký tự trong một token phụ thuộc bộ tách token và khác nhau giữa các đời mô hình, nên mọi quy tắc ước lượng đều phải kiểm tra lại với mô hình đang dùng.

Everything counts as tokens: your prompt, the conversation history, tool definitions, tool results and the model's reply. Pricing and the context budget are both measured in tokens.

*VI:* Mọi thứ đều tính bằng token: prompt, lịch sử hội thoại, định nghĩa công cụ, kết quả công cụ và câu trả lời của mô hình. Cả giá tiền lẫn ngân sách ngữ cảnh đều đo bằng token.

> **Giải thích:** Khi ước tính chi phí một tính năng, hãy đếm cả phần "ẩn" như định nghĩa công cụ và lịch sử, không chỉ câu người dùng gõ.

### 2.2 Context window / Cửa sổ ngữ cảnh

The context window is the token limit for one request. The system prompt, history, injected documents, tool results and output all share it.

*VI:* Cửa sổ ngữ cảnh là giới hạn token cho một request. System prompt, lịch sử, tài liệu chèn vào, kết quả công cụ và đầu ra cùng chia sẻ giới hạn này.

| Situation / Tình huống | What happens / Điều xảy ra |
|---|---|
| Input alone is already too big / Riêng đầu vào đã quá lớn | Rejected with a validation error before generation / Bị từ chối bằng lỗi xác thực trước khi sinh |
| Input fits, limit reached while generating / Đầu vào vừa, chạm trần khi đang sinh | Current models stop and return partial output with stop reason `model_context_window_exceeded`, no error / Mô hình hiện tại dừng, trả phần đã sinh kèm stop reason đó, không báo lỗi |

Long sessions need the application to trim or summarize history before each call. Short test inputs rarely fill the window, but real users with longer inputs and more turns do. Module 2 covers this.

*VI:* Với phiên dài, ứng dụng phải tự cắt bớt hoặc tóm tắt lịch sử trước mỗi lần gọi. Đầu vào thử nghiệm ngắn hiếm khi làm đầy cửa sổ, còn người dùng thật với đầu vào dài và nhiều lượt thì có. Module 2 sẽ nói kỹ.

> **Giải thích:** Đừng chỉ bắt lỗi HTTP. Trường hợp thứ hai trả về "thành công" nhưng câu trả lời bị cụt, nên phải kiểm tra `stop_reason`.

### 2.3 Sampling / Lấy mẫu

At each step the model builds a probability distribution over possible next tokens and samples one. Temperature shapes it: low concentrates on likely tokens (more repeatable), high spreads it out (more varied).

*VI:* Ở mỗi bước, mô hình tạo một phân phối xác suất cho token kế tiếp rồi lấy mẫu một token. Temperature định hình phân phối này: thấp thì dồn vào các token dễ xảy ra (lặp lại ổn định hơn), cao thì trải rộng (đa dạng hơn).

Sampling controls depend on the model. The newest Claude models reject non-default `temperature`, `top_p` or `top_k` with a 400 error, and you steer them through the prompt. Where temperature is accepted, `0` still does not guarantee identical output.

*VI:* Các tham số lấy mẫu tùy thuộc mô hình. Các mô hình Claude mới nhất từ chối `temperature`, `top_p`, `top_k` khác mặc định bằng lỗi 400, và bạn điều khiển hành vi qua prompt. Với mô hình còn nhận temperature, đặt `0` vẫn không bảo đảm đầu ra giống hệt.

### 2.4 Non-determinism / Tính không tất định

Identical inputs can give different outputs, so a test that compares exact text is flaky.

*VI:* Cùng một đầu vào có thể cho đầu ra khác nhau, nên bài test so khớp nguyên văn sẽ lúc đạt lúc trượt.

- Assert on properties that must hold: a required field exists, a value is in range, the structure parses.
  *VI:* Kiểm tra các thuộc tính bắt buộc: có đủ trường yêu cầu, giá trị nằm trong khoảng, cấu trúc phân tích được.
- To judge meaning, use an eval with a model as grader. Module 3 builds this skill.
  *VI:* Khi cần đánh giá ý nghĩa, dùng eval có mô hình chấm điểm. Module 3 sẽ xây dựng kỹ năng này.

---

## 3. Models & Reasoning / Mô hình và suy luận

### 3.1 The model family / Họ mô hình

| Tier / Bậc | Best for (EN) | Phù hợp cho (VI) |
|---|---|---|
| **Haiku** | Speed and low cost on tasks within its ability | Nhanh, rẻ cho việc vừa sức |
| **Sonnet** | Balanced default for most production work | Lựa chọn cân bằng mặc định cho đa số việc chạy thật |
| **Opus** | Demanding work beyond Sonnet | Việc khó vượt quá sức Sonnet |
| **Fable** | Most capable: hardest reasoning, coding, agentic work | Mạnh nhất: suy luận, lập trình, tác vụ agent khó nhất |

Start with Sonnet. Move up only when an eval shows it misses your quality bar. Move down to Haiku only when an eval shows the quality drop is acceptable. Check current model names and IDs at platform.claude.com/docs.

*VI:* Bắt đầu với Sonnet. Chỉ lên bậc khi eval cho thấy chưa đạt chất lượng yêu cầu. Chỉ xuống Haiku khi eval cho thấy mức giảm chất lượng chấp nhận được. Tên và ID mô hình hiện hành cần kiểm tra tại platform.claude.com/docs.

### 3.2 Reasoning modes / Chế độ suy luận

Whether the model thinks before answering is a per-request setting, separate from which model you pick.

*VI:* Mô hình có suy nghĩ trước khi trả lời hay không là thiết lập theo từng request, tách biệt với việc chọn mô hình.

- Current models use **adaptive thinking**: the model decides when and how much to think; you set depth with **effort**.
  *VI:* Mô hình hiện tại dùng **adaptive thinking**: mô hình tự quyết khi nào và nghĩ bao nhiêu; bạn chỉnh độ sâu bằng **effort**.
- The older `budget_tokens` is deprecated and returns a 400 error on the newest generations.
  *VI:* Tham số cũ `budget_tokens` đã lỗi thời và trả lỗi 400 trên các đời mới nhất.
- Newest models omit thinking content by default; request summarized display if you need to show it.
  *VI:* Mô hình mới nhất mặc định không trả nội dung suy nghĩ; muốn hiển thị thì yêu cầu dạng tóm tắt.
- Reasoning pays off on hard multi-step problems and is wasted on lookups and classification.
  *VI:* Suy luận đáng tiền với bài toán khó nhiều bước, lãng phí với tra cứu và phân loại.
- Defaults differ by model; some think by default or always. Check for yours.
  *VI:* Mặc định khác nhau theo mô hình; một số bật sẵn hoặc luôn bật. Hãy kiểm tra mô hình bạn dùng.

### 3.3 Combining them / Kết hợp hai đòn bẩy

A strong model without reasoning is fast and direct. A smaller model with reasoning spends extra tokens to think. The hardest tasks pair a strong model with high effort. Module 2 covers the mechanics; Module 4 covers the cost, latency and quality decision.

*VI:* Mô hình mạnh không bật suy luận thì nhanh và trả lời thẳng. Mô hình nhỏ bật suy luận thì tốn thêm token để nghĩ. Việc khó nhất dùng mô hình mạnh với effort cao. Module 2 dạy cách làm; Module 4 bàn về đánh đổi chi phí, độ trễ, chất lượng.

---

## 4. Prompting Modes / Các chế độ prompt

### 4.1 Three modes / Ba chế độ

| Mode | EN | VI |
|---|---|---|
| **Zero-shot** | Instruction only | Chỉ có chỉ dẫn |
| **One-shot** | One input–output example | Một cặp ví dụ đầu vào – đầu ra |
| **Multi-shot** (few-shot) | Several examples | Nhiều ví dụ |

The examples are not training data. They live in the prompt and show the exact shape of the answer, which a description often fails to convey.

*VI:* Ví dụ không phải dữ liệu huấn luyện. Chúng nằm trong prompt và cho mô hình thấy đúng hình dạng câu trả lời, điều mà mô tả bằng lời thường không truyền đạt được.

### 4.2 Cost vs. quality / Chi phí và chất lượng

Every example costs tokens on every call. Use zero-shot when the task is simple and the format obvious. Add examples when structure, casing or an edge case keeps going wrong; one or two correct examples often beat another paragraph of instructions. Add the least prompt that works reliably.

*VI:* Mỗi ví dụ tốn token ở mọi lần gọi. Dùng zero-shot khi việc đơn giản và định dạng hiển nhiên. Thêm ví dụ khi cấu trúc, chữ hoa/thường hay trường hợp biên cứ sai; một hai ví dụ đúng thường hiệu quả hơn thêm một đoạn chỉ dẫn. Chỉ thêm lượng prompt tối thiểu đủ cho kết quả ổn định.

### 4.3 Mode and model together / Chọn chế độ cùng mô hình

A stronger model may succeed zero-shot where a smaller one needs examples, so examples can let the cheaper model do the job. Try the simplest model with the fewest examples that passes your eval.

*VI:* Mô hình mạnh có thể làm được với zero-shot trong khi mô hình nhỏ cần ví dụ, nên ví dụ có thể giúp mô hình rẻ hơn đảm đương việc đó. Hãy thử mô hình đơn giản nhất với ít ví dụ nhất mà vẫn qua eval.

---

## 5. Technical Substrate / Nền tảng kỹ thuật

### 5.1 SDK vs. REST

Underneath, Claude is an HTTP REST API: you send an API key and a JSON body and get JSON back. Official SDKs (Python, TypeScript and others) are a thin layer over it that handles authentication, request building, retries and parsing. Both reach the same API and model.

*VI:* Bên dưới, Claude là một HTTP REST API: bạn gửi API key và JSON, nhận lại JSON. SDK chính thức (Python, TypeScript và ngôn ngữ khác) là lớp mỏng bọc ngoài, lo xác thực, dựng request, thử lại và phân tích phản hồi. Cả hai đều tới cùng một API và mô hình.

### 5.2 Synchronous vs. streaming / Đồng bộ và streaming

- **Synchronous:** wait for the whole response. Good for short replies and background jobs.
  *VI:* **Đồng bộ:** chờ nhận trọn phản hồi. Hợp với câu trả lời ngắn và tác vụ nền.
- **Streaming:** receive pieces as they are generated, via server-sent events (SSE); your code reassembles them. Good for long replies or a waiting user. Module 2 covers safe consumption and recovery.
  *VI:* **Streaming:** nhận từng phần khi đang sinh, qua server-sent events (SSE); mã của bạn ghép lại. Hợp khi phản hồi dài hoặc người dùng đang chờ. Module 2 dạy cách đọc an toàn và khôi phục khi đứt.

### 5.3 High volume: async vs. batch / Khối lượng lớn

| | Async client / `await` | Message Batches API |
|---|---|---|
| Purpose / Mục đích | Concurrency without blocking / Chạy đồng thời, không chặn | Bulk offline jobs / Xử lý hàng loạt ngoài giờ chờ |
| Timing / Thời gian | Each request still answers in real time / Mỗi request vẫn trả lời ngay | Up to 24 hours, poll by ID / Tối đa 24 giờ, hỏi trạng thái theo ID |
| Cost / Chi phí | Standard / Chuẩn | Lower per token / Rẻ hơn mỗi token |

In Python the async client is `AsyncAnthropic`. In TypeScript the normal client already returns Promises, so there is no separate async class.

*VI:* Trong Python, client bất đồng bộ là `AsyncAnthropic`. Trong TypeScript, client thường đã trả về Promise nên không có lớp async riêng.

> **Giải thích:** "Async" và "batch" dễ bị nhầm. Async là cách ứng dụng của bạn *chờ*; batch là cách bạn *gửi việc* và chấp nhận lấy kết quả sau để được giá rẻ hơn.

---

## 6. Module Wrap-up / Tổng kết

The wrap-up has a quiz (multiple choice), a "predict the behavior" exercise, a recap and a completion screen. The quiz and exercise were **skipped** while collecting these notes, so do them yourself; the course asks you to return to them before the cumulative task.

*VI:* Phần tổng kết gồm quiz trắc nghiệm, bài "dự đoán hành vi", tóm tắt và màn hoàn thành. Quiz và bài tập đã được **bỏ qua** khi thu thập ghi chú, bạn hãy tự làm; khóa học yêu cầu quay lại trước bài tổng hợp.

**Five takeaways / Năm điều cần nhớ**

1. Budget in tokens, not words.
   *VI:* Tính ngân sách theo token, không theo từ.
2. The context window is fixed; managing history is the application's job.
   *VI:* Cửa sổ ngữ cảnh cố định; quản lý lịch sử là việc của ứng dụng.
3. Sampling makes output non-deterministic; test with evals, not exact text.
   *VI:* Lấy mẫu làm đầu ra không tất định; kiểm thử bằng eval, đừng so nguyên văn.
4. Model choice and reasoning mode are separate levers; use the least that passes your eval.
   *VI:* Chọn mô hình và chế độ suy luận là hai đòn bẩy riêng; dùng mức tối thiểu mà vẫn qua eval.
5. Claude is reached over REST, usually via an SDK; pick sync, streaming, async or batch by who is waiting.
   *VI:* Claude được gọi qua REST, thường bằng SDK; chọn đồng bộ, streaming, async hay batch tùy việc có ai đang chờ.

**Next in the path / Tiếp theo:** M2 Production-Grade Prompting, Agents & Tool-use · M3 Claude Code, MCP & Integration · M4 Production Engineering, Evals, and Security · M5 Accelerators and IP Contribution.

---

## 7. Cheat sheet / Bảng tra nhanh

| Need / Nhu cầu | Choose / Chọn |
|---|---|
| Default model / Mô hình mặc định | Sonnet |
| Fast, cheap, simple / Nhanh, rẻ, đơn giản | Haiku |
| Hard reasoning / Suy luận khó | Opus or Fable + higher effort |
| Output format keeps failing / Định dạng cứ sai | Add 1–3 examples / Thêm 1–3 ví dụ |
| User is watching / Người dùng đang chờ xem | Streaming |
| Many calls, app must stay responsive / Nhiều lời gọi, app không được đứng | Async |
| Huge offline job, cost matters / Việc offline lớn, cần rẻ | Message Batches |
| Long chat overflowing / Hội thoại dài bị đầy | Trim or summarize history / Cắt hoặc tóm tắt lịch sử |
| Testing output / Kiểm thử đầu ra | Check properties or model-graded eval / Kiểm thuộc tính hoặc eval có mô hình chấm |

**Glossary / Thuật ngữ**

| Term | Nghĩa |
|---|---|
| Token | Đơn vị đầu vào, đầu ra và tính tiền |
| Context window | Giới hạn token của một request |
| Sampling | Lấy mẫu token kế tiếp từ phân phối xác suất |
| Temperature | Tham số làm phân phối tập trung hoặc trải rộng |
| Non-determinism | Cùng đầu vào, đầu ra có thể khác |
| Eval | Phép đánh giá chất lượng có hệ thống |
| Adaptive thinking | Mô hình tự quyết mức suy nghĩ |
| Effort | Thiết lập độ sâu suy nghĩ |
| SSE | Server-sent events, cơ chế streaming |
| Polling | Hỏi lại định kỳ xem việc đã xong chưa |

---

## 8. Review questions / Câu hỏi ôn tập

1. A reply stops mid-sentence but the API returned no error. What do you check?
   *VI:* Câu trả lời cụt giữa chừng nhưng API không báo lỗi. Bạn kiểm tra gì?
2. Your unit test compares the reply to a fixed string and fails now and then. How do you fix it?
   *VI:* Unit test so câu trả lời với chuỗi cố định và thỉnh thoảng trượt. Sửa thế nào?
3. You send `temperature: 0.2` to one of the newest models and get a 400. Why, and what instead?
   *VI:* Bạn gửi `temperature: 0.2` cho một mô hình mới nhất và nhận lỗi 400. Vì sao, thay bằng gì?
4. Does turning on thinking change which model runs?
   *VI:* Bật suy luận có đổi mô hình đang chạy không?
5. Haiku gets a JSON format wrong under zero-shot. What do you try before moving up a tier?
   *VI:* Haiku làm sai định dạng JSON với zero-shot. Thử gì trước khi lên bậc?
6. 20,000 reports must be summarized by tomorrow. Which pattern, and why?
   *VI:* Cần tóm tắt 20.000 báo cáo trước ngày mai. Dùng mẫu nào, vì sao?
7. What is the difference between streaming and an async client?
   *VI:* Streaming khác client async ở điểm nào?
8. Name five things that take up the context window.
   *VI:* Kể năm thứ chiếm chỗ trong cửa sổ ngữ cảnh.

<details>
<summary><b>Answers / Đáp án</b></summary>

1. `stop_reason`, such as `model_context_window_exceeded`; then trim or summarize history.
   *VI:* Kiểm tra `stop_reason`; sau đó cắt hoặc tóm tắt lịch sử.
2. Assert on fields, ranges and structure, or use a model-graded eval.
   *VI:* Kiểm tra trường, khoảng giá trị, cấu trúc, hoặc dùng eval có mô hình chấm.
3. Those models do not accept non-default sampling parameters; remove it and steer through the prompt.
   *VI:* Các mô hình đó không nhận tham số lấy mẫu khác mặc định; bỏ tham số và điều khiển bằng prompt.
4. No. It is a separate per-request setting.
   *VI:* Không. Đó là thiết lập riêng theo từng request.
5. Add one or two correct examples and run the eval again.
   *VI:* Thêm một hai ví dụ đúng rồi chạy lại eval.
6. Message Batches API: nobody is waiting, it is cheaper, and it finishes within 24 hours.
   *VI:* Message Batches API: không ai chờ từng kết quả, rẻ hơn, xong trong 24 giờ.
7. Streaming delivers one reply in pieces; async lets your app do other work while waiting.
   *VI:* Streaming trả một phản hồi theo từng phần; async cho app làm việc khác trong lúc chờ.
8. System prompt, history, documents, tool definitions and results, model output.
   *VI:* System prompt, lịch sử, tài liệu, định nghĩa và kết quả công cụ, đầu ra của mô hình.

</details>
