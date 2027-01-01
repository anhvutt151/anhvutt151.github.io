# Production-Grade Prompting, Agents & Tool Use — Study Guide (EN ⇄ VI)

> **Source / Nguồn:** [Production-Grade Prompting, Agents & Tool Use · Anthropic Partner Academy](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/production-grade-prompting-agents-tool-use) · Claude Certified Developer – Foundations Prep Course · Module 2 · 209 min
> **Accessed / Ngày truy cập:** 31/12/2026.
> **Cross-checked / Đã đối chiếu:** 31/12/2026 with platform.claude.com. See [§15](#15-cross-check-with-official-docs--đối-chiếu-tài-liệu-chính-thức) for where the course and the docs differ.
> **Second review / Rà soát lần 2:** 31/12/2026, screen by screen against all 29 screens.
> **Third review / Rà soát lần 3:** 01/01/2027, all 29 screens read again, plus related lessons on Claude Academy (marked 🎓).
> 🇻🇳 Một số chi tiết trong khóa học đã cũ. Hãy đọc §15 trước khi đi thi hoặc viết code thật.

**How to read this file:** The English line is a condensed restatement of the course that keeps its key terms. It is not the course's verbatim text. The 🇻🇳 line after it translates and explains. Code samples are short illustrations of each concept.

🇻🇳 **Cách đọc:** Dòng tiếng Anh tóm lược ý của khóa học và giữ nguyên thuật ngữ, không phải bản chép nguyên văn. Dòng 🇻🇳 ngay sau là bản dịch kèm giải thích. Code là ví dụ ngắn minh họa từng khái niệm.

**Legend / Chú thích**

- 📘 Course content / Nội dung của khóa học
- ➕ Added by the guide author / Phần tự soạn thêm, không thuộc khóa học
- 🎓 From Claude Academy lessons, not in this course / Từ bài học trên Claude Academy, không có trong khóa này

---

## 📑 Mục lục

1. [Overview — Tổng quan](#1-overview--tổng-quan)
2. [Prompting craft — Kỹ thuật viết prompt](#2-prompting-craft--kỹ-thuật-viết-prompt)
3. [Extended thinking — Suy luận mở rộng](#3-extended-thinking--suy-luận-mở-rộng)
4. [Tool use and schema design — Dùng tool và thiết kế schema](#4-tool-use-and-schema-design--dùng-tool-và-thiết-kế-schema)
5. [Streaming responses — Phản hồi dạng luồng](#5-streaming-responses--phản-hồi-dạng-luồng)
6. [Context engineering — Kỹ thuật quản lý ngữ cảnh](#6-context-engineering--kỹ-thuật-quản-lý-ngữ-cảnh)
7. [Agent construction — Xây dựng agent](#7-agent-construction--xây-dựng-agent)
8. [Agent memory — Bộ nhớ của agent](#8-agent-memory--bộ-nhớ-của-agent)
9. [Cumulative debug task — Bài debug tổng hợp](#9-cumulative-debug-task--bài-debug-tổng-hợp)
10. [Multimodal and batch — Ảnh, PDF và xử lý theo lô](#10-multimodal-and-batch--ảnh-pdf-và-xử-lý-theo-lô)
11. [Recap — Tóm tắt 8 điểm](#11-recap--tóm-tắt-8-điểm)
12. [Cheat sheet — Ôn nhanh](#12-cheat-sheet--ôn-nhanh)
13. [Glossary and flashcards — Thuật ngữ và flashcard](#13-glossary-and-flashcards--thuật-ngữ-và-flashcard)
14. [Extra practice — Câu hỏi luyện thêm](#14-extra-practice--câu-hỏi-luyện-thêm)
15. [Cross-check with official docs — Đối chiếu tài liệu chính thức](#15-cross-check-with-official-docs--đối-chiếu-tài-liệu-chính-thức)

---

## 1. Overview — Tổng quan

📘 *Writing code that uses Claude is different from using Claude to write code.*

🇻🇳 Viết code **tích hợp** Claude khác với việc **nhờ** Claude viết code.

- 📘 The recurring problem: an integration that worked in development must hold up in production, with longer sessions, bigger tool outputs, interrupted streams, tighter cost and latency, cross-turn memory, and irreversible actions.
  - 🇻🇳 Bài toán xuyên suốt: tích hợp chạy tốt lúc dev nhưng phải trụ được trên production, nơi phiên dài hơn, output của tool lớn hơn, stream bị đứt, chi phí và độ trễ bị siết, cần nhớ qua nhiều lượt và có hành động không hoàn tác được.
- 📘 Audience: developers who already code and want to turn a prototype into a production system.
  - 🇻🇳 Đối tượng: lập trình viên đã biết code, muốn biến prototype thành hệ thống production. Module không dạy lập trình cơ bản.

📘 **Learning objectives / Mục tiêu**

| # | English | 🇻🇳 Tiếng Việt | § |
|---|---|---|---|
| 1 | Write production prompts (system prompt, XML, few-shot, output constraints) and diagnose failures | Viết prompt chuẩn production và chẩn đoán vì sao prompt kém | 2 |
| 2 | Decide when to use extended thinking, set effort, handle thinking blocks | Biết khi nào bật suy luận, chỉnh effort, xử lý thinking block | 3 |
| 3 | Define tool schemas, build the tool loop, choose single or parallel calls | Định nghĩa schema, dựng vòng lặp tool, chọn gọi tuần tự hay song song | 4 |
| 4 | Assemble streamed events and recover from interruption | Ráp sự kiện stream và phục hồi khi đứt | 5 |
| 5 | Manage context: compaction, clearing, subagent handoffs | Quản lý context: nén, xóa, giao việc cho subagent | 6 |
| 6 | Build agents: workflow vs agent, wiring paths, HITL | Xây agent: chọn pattern, cách nối dây, điểm người duyệt | 7 |
| 7 | Manage memory across sessions | Quản lý bộ nhớ qua nhiều phiên | 8 |
| 8 | Send images and PDFs, use Files API and Message Batches API | Gửi ảnh, PDF, dùng Files API và Batch API | 10 |

➕ **Course map / Bản đồ khóa học**

```mermaid
flowchart LR
    A["Prompting"] --> B["Thinking"] --> C["Tool use"] --> D["Streaming"]
    D --> E["Context"] --> F["Agent"] --> G["Memory"]
    G --> H["Debug task"] --> I["Multimodal and Batch"]
```

---

## 2. Prompting craft — Kỹ thuật viết prompt

📘 A prompt that works once interactively often breaks on untested inputs. The fix is not more words. Find the missing structural piece and add that one.

🇻🇳 Prompt chạy đúng một lần khi thử tay thường vỡ khi gặp input chưa test. Cách sửa không phải viết dài hơn mà là **tìm ra mảnh cấu trúc còn thiếu** rồi thêm đúng mảnh đó.

### 2.1. Four techniques — Bốn kỹ thuật

| Technique | What it does (EN) | 🇻🇳 Tác dụng |
|---|---|---|
| **System prompt** | Persistent behavioral contract: role, format, rules that never change | "Hợp đồng hành vi" cho cả phiên: vai trò, định dạng, quy tắc cố định |
| **XML tags** | Separate instructions from input data. Descriptive names such as `<my_code>`, `<docs>` work best | Tách chỉ dẫn khỏi dữ liệu. Không có tag "chính thức", cứ đặt tên mô tả đúng nội dung |
| **Few-shot examples** | Show the pattern instead of describing it. Good eval outputs make good examples | Cho xem mẫu thay vì mô tả. Lấy output điểm cao từ eval làm ví dụ |
| **Output constraints** | Field names, types, length, preamble or not, what to do when data is missing | Tuyến phòng thủ cuối trước parser |

### 2.2. Failure type → missing piece — Triệu chứng và thứ còn thiếu

| You observe (EN) | 🇻🇳 Bạn thấy | Missing / Còn thiếu |
|---|---|---|
| Wrong shape (sentence instead of label, prose instead of JSON) | Sai hình dạng | **Output constraint** |
| Scope or tone drifts, worse in later turns | Lạc phạm vi, lạc giọng, càng về sau càng lệch | **More specific system prompt** |
| Task is right, structure is invented | Đúng việc nhưng tự bịa cấu trúc | **Few-shot examples** |
| Fine on tested inputs, breaks on a variant | Đúng với input đã test, vỡ ở ca biên | **Constraint or example covering that variant** |

📘 Name the failure, add the one matching technique, re-run. If the prompt keeps growing, you are skipping diagnosis. After about three failed re-prompts, stop adding text.

🇻🇳 Gọi tên lỗi → thêm đúng kỹ thuật → chạy lại. Prompt cứ dài ra nghĩa là bạn đang bỏ qua bước chẩn đoán. Sửa khoảng **3 lần** không được thì dừng viết thêm.

➕ **Ví dụ minh họa: bộ định tuyến ticket**

```text
# Trước: đúng ý nhưng định dạng thất thường
System: Classify the support message.

# Sau: hợp đồng output + ví dụ được bọc XML
System: Label the message as exactly one of BILLING, TECHNICAL, ESCALATION.
        Reply with the label only.
<example><input>I was billed twice.</input><output>BILLING</output></example>
<example><input>Requests time out since this morning.</input><output>TECHNICAL</output></example>
```

🇻🇳 System prompt chốt tập nhãn, XML tách ví dụ khỏi chỉ dẫn, few-shot cho thấy đúng kiểu chữ HOA.

| When (EN) | 🇻🇳 Khi nào |
|---|---|
| **Stack all four:** clear output contract with edge cases that examples can cover | Dùng cả bốn khi output có đặc tả rõ và ca biên minh họa được |
| **Simplify:** a simple summary does not need examples plus a schema | Việc đơn giản thì đừng nhồi đủ bốn |
| **Diagnose first:** the prompt grows longer, not more precise | Prompt dài hơn mà không chính xác hơn thì chẩn đoán trước |

### 2.3. Structured outputs — Output có cấu trúc

📘 A prompt instruction is only a request. **Structured outputs** enforce a JSON schema during generation (constrained decoding), so only schema-valid tokens can be produced.

🇻🇳 Chỉ dẫn trong prompt chỉ là "lời đề nghị". **Structured outputs** ép schema ngay lúc sinh token (constrained decoding), nên không thể tạo ra output sai schema.

| Feature | Constrains (EN) | 🇻🇳 Ràng buộc cái gì |
|---|---|---|
| **JSON outputs** (`output_config.format`, type `json_schema`) | The final response text | Câu trả lời cuối |
| **Strict tool use** (`strict: true`) | Arguments passed to your tools | Tham số Claude truyền vào tool |

📘 **Costs / Cái giá phải trả**

| English | 🇻🇳 Tiếng Việt |
|---|---|
| First request on a new schema is slower (grammar compilation; cached 24 h from last use) | Lần đầu với schema mới chậm hơn do biên dịch grammar, cache 24 giờ tính từ lần dùng cuối |
| Extra input tokens from an injected format prompt | Tốn thêm input token |
| Still check `stop_reason`: `refusal` and `max_tokens` can return non-matching output | Vẫn phải kiểm `stop_reason`: bị từ chối hoặc bị cắt thì output không khớp schema |
| JSON outputs cannot be combined with message prefilling | Không dùng chung với prefill |

🎓 **Newer models behave differently / Model mới hoạt động khác** ([Strict tool use](https://academy.claude.com/courses/tool-use-with-the-messages-api/strict-tool-use))

| Topic | English | 🇻🇳 Tiếng Việt |
|---|---|---|
| Claude 5.5 and earlier | Grammar-constrained sampling, as the course describes. An `enum` or `const` string can still change capitalization | Ép theo grammar như khóa học mô tả. Chuỗi `enum`, `const` vẫn có thể sai chữ hoa/thường |
| Later models (e.g. Opus 5.6) | A call can fail the schema: `stop_reason: schema_enforcement_failed`. Run no tools, discard the response, send it again | Có thể không khớp schema. **Không chạy tool nào**, bỏ response, gửi lại |
| Missing calls | On later models a call that cannot match may be left out with no error | Ở model mới, tool call không khớp có thể **biến mất không báo lỗi** |
| Required setting | `additionalProperties: false` on every object | Bắt buộc ở mọi object |
| Bounds | `minimum` / `maximum` return 400; `minLength` / `maxLength` are accepted but not enforced | Cận số gây lỗi 400, độ dài chuỗi không được ép. Tự kiểm trong validator |
| Shape, not truth | Let a field be null when the fact may be missing, so Claude does not invent it | Strict chỉ đúng **hình dạng**, không bảo đảm **sự thật**. Cho phép null khi dữ liệu có thể thiếu |
| One source of truth | Generate the schema from your validator (Pydantic, Zod) | Sinh schema từ validator để hai bên không lệch nhau |

> 🔑 Run a tool only when `stop_reason` is `tool_use`. — Chỉ chạy tool khi `stop_reason` là `tool_use`.

📘 Use JSON outputs when the model produces the payload your code consumes (this removes parse-and-retry code). Use strict tool use in agent loops where a bad argument would crash a function or trigger a wrong action. Both can be combined in one request.

🇻🇳 JSON outputs dùng khi chính model tạo ra dữ liệu cho code (bỏ được vòng parse rồi gọi lại). Strict tool use dùng trong agent loop, nơi tham số sai sẽ làm sập hàm hoặc kích hoạt hành động sai. Hai tính năng dùng chung được.

### ⚠️ Watch out: the prompt that grew instead of improving — Prompt chỉ dài ra

📘 A developer made six passes on the classifier. Passes 1–5 only added wording. Pass 6 replaced it with a schema and two examples.

🇻🇳 Một dev sửa bộ phân loại 6 lần. Lần 1–5 chỉ thêm chữ, lần 6 thay bằng schema và 2 ví dụ.

| Pass | Change (EN) | Result (EN) | 🇻🇳 |
|---|---|---|---|
| 1 | One-line instruction | Full sentences | Trả cả câu, parser vỡ |
| 2 | "Be concise", name only | Mixed casing | Lúc hoa lúc thường |
| 3 | Long category descriptions | Two labels on ambiguous tickets | Trả `billing/technical` |
| 4 | "Never two, pick the likeliest" | Works on about 80% | Ca mơ hồ lại trả lời giải thích |
| 5 | More edge-case paragraphs | Over 2,000 characters per call | Chậm hẳn, không chính xác hơn |
| 6 | JSON schema and two examples | Parser works, latency drops | Độ chính xác ca mơ hồ **vẫn như lần 4** |

📘 The model matches response length and style to the input, so a long unfocused prompt tends to give long unfocused output. Pass 6 fixed the **format**, not the ambiguity.

🇻🇳 Model có xu hướng trả lời dài theo độ dài prompt. Lần 6 sửa được **định dạng**, còn ca mơ hồ cần ví dụ hoặc quy tắc riêng.

- 📘 Two separate failures: a **diagnostic** one (description added instead of a constraint) and an **engineering** one (a verbose prompt produced verbose output and a latency regression).
  - 🇻🇳 Hai lỗi khác nhau: **lỗi chẩn đoán** (thêm mô tả thay vì ràng buộc) và **lỗi kỹ thuật** (prompt dài kéo output dài, tăng độ trễ).

### ✅ Checkpoint 1 — Sửa prompt hỏng

📘 A ticket processor is told only to "extract the key information", but downstream code needs JSON with `category`, `urgency` and a one-sentence `summary`. Write a fixed system prompt.

🇻🇳 Prompt chỉ bảo "trích thông tin chính", trong khi code cần JSON gồm `category`, `urgency`, `summary`. Hãy viết lại system prompt.

<details>
<summary>Suggested answer / Đáp án gợi ý</summary>

**Defect / Lỗi:** missing output constraint (thiếu ràng buộc output).

```text
Return only a JSON object with these keys and nothing else:
  category: "billing" | "technical" | "escalation"
  urgency:  "low" | "medium" | "high" | "critical"
  summary:  one sentence describing the problem
```

For a ticket about an API key that broke after rotation and took production down, expect `category = technical`, `urgency = critical`.

🇻🇳 Với ticket "API key hỏng sau khi xoay vòng, production đang lỗi" thì mong đợi `category = technical`, `urgency = critical`.

</details>

---

## 3. Extended thinking — Suy luận mở rộng

📘 Prompting shapes what Claude produces. Extended thinking shapes how much work it does before answering. Reasoning comes back as a `thinking` block placed before the answer.

🇻🇳 Prompt quyết định **Claude làm ra cái gì**, extended thinking quyết định **nghĩ nhiều đến đâu trước khi trả lời**. Phần suy luận trả về trong block `thinking`, đứng trước block trả lời.

- 📘 On current models thinking is **adaptive**: the model decides how much each request needs, and you tune depth with **effort**. `budget_tokens` is deprecated and newest models return HTTP 400 for it.
  - 🇻🇳 Model hiện tại dùng **adaptive thinking**: tự quyết độ sâu, bạn chỉnh bằng **effort**. `budget_tokens` đã lỗi thời, model mới nhất trả lỗi 400.
- 📘 On the newest models the thinking text is omitted by default. Ask for a summary with the `display` setting.
  - 🇻🇳 Model mới nhất mặc định ẩn nội dung thinking, muốn xem bản tóm tắt phải bật qua `display`.
- 📘 Thinking tokens are billed as output tokens.
  - 🇻🇳 Token suy luận tính tiền như **output token**.

| Task (EN) | 🇻🇳 Loại việc | Decision / Quyết định |
|---|---|---|
| Multi-step reasoning with several constraints | Suy luận nhiều bước, nhiều ràng buộc | **Enable**, effort theo độ khó |
| Classification, conversion, extraction, short facts | Phân loại, chuyển định dạng, trích xuất | **Off**: prompt có ràng buộc là đủ |
| Agent loop planning across tool calls | Agent lập kế hoạch qua nhiều tool | **Enable**, tính ngân sách cho bước lập kế hoạch, không tính theo từng lần gọi |

📘 Reasoning before a plan reduces wrong-tool selection later. Where thinking is not on by default, you enable it with the `thinking` parameter.

🇻🇳 Suy luận trước khi lập kế hoạch giúp bớt chọn sai tool về sau. Model nào chưa bật sẵn thì bật bằng tham số `thinking`.

### Carry-back rule — Quy tắc trả lại thinking block

📘 With tools, every thinking block must be sent back **unchanged** on the next turn. Each has a signature. Editing, summarizing or dropping it gets the request rejected. **Redacted** blocks follow the same rule.

🇻🇳 Khi dùng tool, mọi thinking block phải được gửi lại **y nguyên**. Block có chữ ký, nên sửa, tóm tắt hay bỏ đi đều làm API từ chối. Block bị **redacted** (mã hóa) cũng vậy.

- 📘 If reasoning is filling your context, solve it with context engineering, not by stripping blocks.
  - 🇻🇳 Thinking chiếm nhiều context thì xử lý bằng context engineering, đừng tự cắt block.

➕ **What current docs add / Sắc thái theo tài liệu hiện hành** (for the exam, answer with the course rule above / khi đi thi, trả lời theo quy tắc của khóa học ở trên)

| Action on the current tool loop | Result (EN) | 🇻🇳 Hậu quả |
|---|---|---|
| Send the assistant message unchanged | Correct | Đúng cách |
| Edit, reorder or drop **some** blocks | 400 error | Lỗi 400 |
| Drop **all** thinking blocks | Claude loses its reasoning, possibly with no error | Claude mất phần suy luận, **có thể không báo lỗi** |
| Keep `thinking` but drop `redacted_thinking` | Incomplete turn, may return 400 | Lượt không đầy đủ, có thể lỗi 400 |

Newer models with **preserved thinking** also tie each thinking block to everything before it. In practice, keep history **append-only**.

🇻🇳 Trên các model mới có **preserved thinking** (Fable 5.2, Opus 5.6, Sonnet 5.6…), thinking block còn gắn với mọi thứ đứng trước nó: `system`, `tools` và các tin nhắn cũ. Sửa một trong số đó có thể gây lỗi 400. Quy tắc thực tế: **chỉ nối thêm (append-only)** vào lịch sử. Xem [§6.7](#67-trimming-safely--cắt-ngữ-cảnh-an-toàn).

### ✅ Checkpoint 2 — Có nên bật thinking?

1. Label 50,000 tickets with three labels overnight. — *Phân loại 50.000 ticket qua đêm.*
2. Plan a refactor where each step depends on the previous one. — *Lập kế hoạch refactor phụ thuộc từng bước.*
3. Remove thinking blocks from history to save context before the next tool call. — *Cắt thinking block để tiết kiệm context.*

<details>
<summary>Answers / Đáp án</summary>

1. **Leave it off / Tắt.** A one-word label needs no reasoning; it only multiplies cost. — *Nhãn một từ không cần suy luận, bật lên chỉ nhân chi phí.*
2. **Enable and budget for planning / Bật.** Otherwise the model commits to a plan before checking dependencies. — *Nếu không, model chốt kế hoạch trước khi xét phụ thuộc.*
3. **Never / Không bao giờ.** The signature no longer matches and the next request is rejected. — *Chữ ký không khớp, request sau bị từ chối.*

</details>

---

## 4. Tool use and schema design — Dùng tool và thiết kế schema

📘 With tools you hand Claude a set of actions. Its choice is driven almost entirely by what you wrote in the schema.

🇻🇳 Với tool, bạn trao cho Claude một bộ hành động. Việc chọn tool gần như hoàn toàn dựa vào **những gì bạn viết trong schema**.

### 4.1. The tool-use loop — Vòng lặp tool

📘 Claude does **not** run tools. It asks, your application executes.

🇻🇳 Claude **không tự chạy tool**. Claude yêu cầu, ứng dụng của bạn thực thi.

```mermaid
sequenceDiagram
    participant App as Your app
    participant C as Claude API
    Note over App: 1. Define schema
    App->>C: 2. Message + tool definitions
    C-->>App: 3. tool_use block (stop_reason: tool_use)
    Note over App: 4. Execute tool
    App->>C: 5. History + tool_result (same ID)
    C-->>App: 6. Next tool_use, or end_turn
```

- 📘 The model is stateless between calls. After the `tool_use` turn ends, nothing is waiting on your server. You send a **new request** with the full history plus the result.
  - 🇻🇳 Model không giữ trạng thái giữa các lần gọi. Bạn phải gửi **request mới** gồm toàn bộ lịch sử và kết quả tool.

### 4.2. Message blocks — Các loại block

| Block | Sent by / Vai | Contains (EN) | 🇻🇳 Quy tắc |
|---|---|---|---|
| `text` | assistant | Prose | Có thể đi cùng `tool_use`; phải lưu **cả mảng content** vào lịch sử |
| `tool_use` | assistant | Name, unique `id`, `input` | Phải được trả lời bằng `tool_result` ở **lượt user ngay sau** |
| `tool_result` | **user** | `tool_use_id`, content, optional `is_error` | ID phải khớp chính xác |
| `thinking` | assistant | Reasoning + signature | Trả lại y nguyên |

📘 Missing, mismatched or late `tool_result` blocks fail API validation. Prompting cannot fix this.

🇻🇳 Thiếu, sai ID hoặc đến muộn đều bị API từ chối. Đây là lỗi cấu trúc trong code, chỉnh prompt không giải quyết được.

➕ Theo [tài liệu](https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-tool-calls), trong user message chứa kết quả:

- `tool_result` blocks come **first** in `content`; any text goes after them.
  - 🇻🇳 Các `tool_result` phải đứng **đầu** mảng `content`, chữ (nếu có) đặt **sau**.
- Put no message between the `tool_use` turn and the `tool_result` turn.
  - 🇻🇳 Không chèn message nào giữa lượt `tool_use` và lượt `tool_result`.
- A failed tool still gets a `tool_result`, with `is_error: true`. Cap the retries.
  - 🇻🇳 Tool chạy lỗi thì vẫn trả `tool_result` kèm `is_error: true`, và giới hạn số lần thử lại.

🎓 **Parallel calls / Gọi song song** ([lesson](https://academy.claude.com/courses/tool-use-with-the-messages-api/parallel-tool-calling))

- Return all results of one turn in **one** user message. Splitting them makes the history look like one-at-a-time calling, so Claude makes fewer parallel calls.
  - 🇻🇳 Trả mọi kết quả của một lượt trong **một** user message. Tách ra thì lịch sử trông như gọi từng cái một, Claude sẽ ít gọi song song hơn.
- Run read-only, independent calls together. Run calls that change data, or depend on order, one by one.
  - 🇻🇳 Tool chỉ đọc và độc lập thì chạy cùng lúc. Tool thay đổi dữ liệu hoặc cần đúng thứ tự thì chạy lần lượt.
- If you skip a call because an earlier one failed, still return a `tool_result` for it with `is_error: true`.
  - 🇻🇳 Bỏ qua một call vì call trước lỗi thì vẫn phải trả `tool_result` kèm `is_error: true`.

### 4.3. Schema anatomy — Cấu tạo schema

| Part | Guidance (EN) | 🇻🇳 Hướng dẫn |
|---|---|---|
| `name` | Specific: `get_account_balance` beats `get_data` | Đặt tên cụ thể |
| `description` | Decides selection. Say **when to use and when not to** | Quyết định việc chọn tool: khi nào dùng **và khi nào không** |
| `input_schema` | JSON Schema; `required` only for truly necessary inputs | Chỉ đánh `required` cho tham số thật sự bắt buộc |

```json
{
  "name": "get_account_balance",
  "description": "Return the current balance for one account ID. Use it for balance questions. Do not use it for transaction history.",
  "input_schema": {
    "type": "object",
    "properties": { "account_id": { "type": "string", "description": "e.g. A-4471" } },
    "required": ["account_id"]
  }
}
```

### 4.4. Five design decisions — Năm quyết định thiết kế

| Decision | How (EN) | 🇻🇳 Cách làm và lý do |
|---|---|---|
| **Subtask dependency** | Dependent calls run sequentially; independent ones can be parallel | Tool sau cần output tool trước thì tuần tự; độc lập thì song song. Model hiện tại mặc định gọi song song; tắt bằng `disable_parallel_tool_use` |
| **Required fields** | Only what the call cannot work without | Bắt buộc quá nhiều khiến Claude bịa giá trị |
| **Optional fields** | Sensible defaults, or absence is meaningful | Cho phép bỏ trống thay vì đoán |
| **Description length** | About 3–4 sentences: what, when, returns | Quá ngắn thì đoán mò, quá dài thì điều kiện kích hoạt bị chìm |
| **Overlapping parameters** | Add domain or trigger wording to each description | Chữ ký giống nhau thì chỉ còn mô tả để phân biệt |

📘 Claude routes on name plus description, with parameter types only a secondary signal. The course calls overlapping parameter types the most common source of wrong-tool calls. Include examples of valid inputs where format matters.

🇻🇳 Claude chọn tool theo **tên và mô tả**, kiểu tham số chỉ là tín hiệu phụ. Khóa học coi **kiểu tham số chồng lấn** là nguồn gây chọn sai phổ biến nhất. Định dạng quan trọng thì đưa ví dụ input hợp lệ.

➕ **Tránh chồng lấn:**

```text
search_knowledge_base: Look up information that is not yet in this conversation.
                       Do not use it if an earlier search already answers the question.
get_cached_result:     Return a result fetched earlier in this session.
                       Do not use it to look up anything new.
```

- 📘 Exclusion conditions only work if full history is sent. Truncated history makes them fail silently.
  - 🇻🇳 Điều kiện loại trừ chỉ có tác dụng khi gửi đủ lịch sử. Cắt lịch sử thì logic này hỏng âm thầm.
- 📘 If two tools need ever longer descriptions to stay apart, **merge them** with a `type` parameter.
  - 🇻🇳 Mô tả cứ phải dài thêm mới phân biệt được thì **gộp** thành một tool có tham số `type`.

🎓 **Measure and fix / Đo rồi sửa** ([lesson](https://academy.claude.com/courses/tool-use-with-the-messages-api/creating-tools-that-claude-picks))

📊 In Academy's example, rewriting definitions and merging six thin tools into three raised tool selection from 14/30 to 26/30 on the same model.

🇻🇳 Trong ví dụ của Academy, viết lại định nghĩa và gộp 6 tool mỏng còn 3 giúp điểm chọn tool tăng từ 14/30 lên 26/30, vẫn cùng một model.

| Claude does this (EN) | 🇻🇳 Claude làm sai | Fix / Sửa chỗ nào |
|---|---|---|
| Calls the wrong tool, or too many | Gọi sai hoặc gọi thừa | `description`: what, when, when not. Merge overlapping tools / Gộp tool chồng lấn |
| Passes a wrong type or format | Sai kiểu, sai định dạng | Parameter description, plus `input_examples` / Mô tả tham số, thêm `input_examples` |
| Repeats a failing call | Lặp lại call đang lỗi | Error text that says how to fix it / Thông báo lỗi chỉ rõ cách sửa |

- Error messages are prompts too: "Job number not found, use MEG-YYYY-NNNN" teaches more than "404".
  - 🇻🇳 Thông báo lỗi cũng là prompt: nói rõ định dạng đúng thì Claude tự sửa được, còn "404" thì không.
- Change one part, then rerun the same eval.
  - 🇻🇳 Mỗi lần chỉ sửa một phần, rồi chạy lại đúng bộ eval đó.

### 4.5. MCP: tools someone else wrote — Dùng tool viết sẵn qua MCP

📘 **Model Context Protocol (MCP)** moves tool definitions and execution into dedicated servers. The loop and block rules stay the same. Only the setup differs: the client lists the server's tools and passes them to Claude.

🇻🇳 **MCP** đưa định nghĩa và thực thi tool sang server riêng. Vòng lặp và quy tắc block **không đổi**, chỉ khác khâu khởi tạo: client xin danh sách tool từ server rồi chuyển cho Claude.

| Topic | English | 🇻🇳 Tiếng Việt |
|---|---|---|
| Context cost | Tool definitions use context even when unused | Định nghĩa tool chiếm context dù không dùng, chỉ nối server đang cần |
| Transport: local | **stdio**, server runs as a subprocess | Server cục bộ chạy như tiến trình con |
| Transport: remote | **Streamable HTTP**: POST to the server, optional GET SSE stream back. Old SSE-only transport is deprecated | Client gửi bằng POST, server đẩy về qua luồng SSE tùy chọn (GET). Không dùng SSE-only cho tích hợp mới |
| Tool discovery | The client sends `ListToolsRequest` and gets the full tool list | Client hỏi danh sách tool bằng `ListToolsRequest` |
| API MCP Connector | Remote HTTP servers only | Chỉ server HTTP; stdio phải tự quản lý client bằng SDK, hoặc dùng Claude Desktop / Claude Code làm client |
| Allow / deny list | The connector can allowlist or denylist tools per server | Kiểm soát phạm vi tool không nhất thiết phải tự viết schema |
| `mcp_toolset` | `default_config` and per-tool `configs`: `defer_loading`, `enabled` | Trì hoãn nạp định nghĩa, hoặc bật/tắt từng tool |
| Beta header | Course: `mcp-client-2025-11-20` | Đã có header mới hơn, xem §15 |

| Choose / Chọn | When (EN) | 🇻🇳 Khi nào |
|---|---|---|
| **MCP** | A maintained server covers the operations you need | Có server được bảo trì, đủ chức năng |
| **Manual schema** | No server, or you need better descriptions. For scope alone, try the allowlist first | Không có server, hoặc cần mô tả chất lượng hơn. Chỉ để giới hạn phạm vi thì thử allowlist trước |
| **Both** | MCP for breadth, allowlist tools, then tune descriptions | MCP lấy độ phủ, lọc tool, rồi tinh chỉnh mô tả |

### ⚠️ Watch out: overlapping descriptions — Mô tả trùng ý

📘 `search_docs` ("find product information") and `get_context_summary` ("retrieve relevant information from the session") mean the same thing to Claude, so it kept picking the wrong one. The fix is one "when to use" and one "when not to use" sentence on **both** tools.

🇻🇳 Hai mô tả đều có nghĩa "tìm thông tin" nên Claude chọn sai. Cách sửa: thêm ranh giới "khi nào dùng / khi nào không" cho **cả hai** tool.

📘 Valid types and passing happy-path tests do not show that Claude can choose correctly on inputs near the boundary of two descriptions. Test those.

🇻🇳 Schema đúng kiểu và test ca thuận đạt chưa chứng minh Claude chọn đúng. Phải test các input **nằm ở ranh giới** giữa hai tool.

### ✅ Checkpoint 3 — Tìm lỗi trong trace

```text
assistant: tool_use     id="toolu_01"  get_account_balance
user:      tool_result  tool_use_id="toolu_02"
API:       invalid_request_error
```

- **A.** Add an exclusion to the description — *Thêm điều kiện loại trừ*
- **B.** Make `tool_use_id` match the issued `id` — *Sửa ID cho khớp*
- **C.** Add a `required` array — *Thêm mảng required*

<details>
<summary>Answer / Đáp án</summary>

**B.** The API pairs blocks by **ID**, not position. Claude already picked the right tool with valid input, so the description and `required` are not the problem. Use `tool_use_id="toolu_01"`.

🇻🇳 API ghép cặp theo **ID**, không theo vị trí. Claude đã chọn đúng tool nên mô tả và `required` không liên quan. Đổi thành `tool_use_id="toolu_01"`.

</details>

---

## 5. Streaming responses — Phản hồi dạng luồng

📘 Streaming sends the response as events while it is generated. It feels faster, but **your code** must assemble the content and handle early stops.

🇻🇳 Streaming gửi câu trả lời thành từng sự kiện ngay khi model sinh ra. Cảm giác nhanh hơn, nhưng **code của bạn** phải tự ráp và xử lý khi đứt giữa chừng.

### 5.1. Events — Trình tự sự kiện

| Event | Meaning (EN) | 🇻🇳 Handler làm gì |
|---|---|---|
| `message_start` | Message shell and initial usage | Tạo mảng content rỗng |
| `content_block_start` | A block opens (`text`, `tool_use`, `thinking`) with index | Tạo chỗ chứa; `tool_use` có tên và id, chưa có input |
| `content_block_delta` | A fragment of text, JSON input or thinking | Nối vào block theo index; **chưa parse JSON** |
| `content_block_stop` | The block is complete | Lúc này mới parse input của tool |
| `message_delta` | `stop_reason` and final usage | Ghi lại `stop_reason` |
| `message_stop` | The message is complete | Từ đây coi như response thường |

### 5.2. Rules — Ba quy tắc

- 📘 Act on a block only after `content_block_stop`.
  - 🇻🇳 Chỉ xử lý block sau `content_block_stop`.
- 📘 Append the assistant turn to history only after `message_stop`. On interruption, **discard** the partial turn and retry.
  - 🇻🇳 Chỉ ghi vào lịch sử sau `message_stop`. Stream đứt thì **bỏ** lượt dở dang và gọi lại.
- 📘 Run tools only when `stop_reason` is `tool_use`.
  - 🇻🇳 Chỉ chạy tool khi `stop_reason == "tool_use"`.

📘 A partial text block is only a cosmetic glitch. A partial `tool_use` block in history breaks the next request. A completed stream yields the same message as a non-streamed call.

🇻🇳 Đoạn text dở dang chỉ xấu giao diện, còn `tool_use` dở dang trong lịch sử làm hỏng request sau. Stream hoàn tất cho ra message giống hệt khi gọi thường.

➕ Theo [tài liệu streaming](https://platform.claude.com/docs/en/build-with-claude/streaming), handler còn phải xử lý:

| Event | English | 🇻🇳 Cách xử lý |
|---|---|---|
| `ping` | Ignore | Bỏ qua |
| `error` (e.g. `overloaded_error`) | Treat the stream as failed, discard the partial turn | Coi như stream thất bại, bỏ lượt dở dang |
| Unknown type | Ignore safely | Bỏ qua an toàn, đừng để code sập |

🎓 **Practical tips / Mẹo thực hành** ([lesson](https://academy.claude.com/courses/tool-use-with-the-messages-api/streaming-tool-calls))

- Keep one buffer **per block index**. JSON fragments (`input_json_delta`) can split anywhere, and some are empty.
  - 🇻🇳 Mỗi **index** một bộ đệm riêng. Mảnh JSON có thể bị cắt ở bất kỳ đâu, có mảnh rỗng.
- The tool name arrives in `content_block_start`, so the UI can show "Looking up project…" before the input is complete.
  - 🇻🇳 Tên tool có ngay ở `content_block_start`, nên giao diện báo được "Đang tra dự án…" trước khi có đủ tham số.
- The SDK's `stream.get_final_message()` assembles the message for you.
  - 🇻🇳 SDK có `stream.get_final_message()` ráp sẵn message cho bạn.

| English | 🇻🇳 Tiếng Việt |
|---|---|
| **Good for:** long responses, user-facing UI | Câu trả lời dài, giao diện người dùng |
| **Cost:** you assemble blocks and handle interruptions | Phải tự ráp block và xử lý đứt luồng |
| **Skip:** short replies or background jobs | Câu ngắn, job nền thì gọi thường cho đơn giản |

### ⚠️ Watch out: half-written tool call in history — Tool call dở dang lọt vào lịch sử

📘 A network blip ended a stream mid-JSON. The handler appended the turn because its read loop had ended. The **next** request then failed validation, so the team debugged the schema and retry logic for an afternoon.

🇻🇳 Mạng chập chờn làm stream đứt giữa JSON. Handler vẫn ghi lượt đó vì vòng đọc đã kết thúc. Lỗi nổ ở **request kế tiếp**, khiến cả nhóm mò schema cả buổi chiều.

> 🔑 **A stream ending ≠ a message completing.** — Stream kết thúc không có nghĩa là message hoàn chỉnh.

### ✅ Checkpoint 4 — Sửa stream handler

📘 A handler sets `stop_seen = True` on `message_stop` but appends the assistant turn regardless. Fix it.

🇻🇳 Handler có gán `stop_seen` nhưng vẫn ghi lịch sử dù có hay không. Hãy sửa.

<details>
<summary>Answer / Đáp án</summary>

```python
# after the read loop / sau vòng đọc stream
if not stop_seen:
    raise RuntimeError("stream interrupted: drop partial turn, retry")
messages.append({"role": "assistant", "content": assemble(blocks)})
```

The flag was set but never checked. Gate the append on it, and raise so the caller retries from the last complete turn.

🇻🇳 Cờ có gán nhưng không ai kiểm. Chặn việc ghi bằng `stop_seen`, ném lỗi để gọi lại từ lượt hoàn chỉnh cuối cùng.

</details>

---

## 6. Context engineering — Kỹ thuật quản lý ngữ cảnh

📘 Every tool result is appended to the context window and stays there. Context engineering means deciding what goes in, what comes back as a summary, and what never enters.

🇻🇳 Mỗi kết quả tool được nối vào context window và nằm đó suốt phiên. **Context engineering** là quyết định trước: cái gì được vào, cái gì chỉ trả về bản tóm tắt, cái gì không bao giờ vào.

### 6.1. Model selection — Chọn model

| Tier | Course guidance (EN) | 🇻🇳 Khi nào |
|---|---|---|
| **Fable** | Most capable, most demanding work | Mạnh nhất, việc khó nhất |
| **Opus** | Demanding work above Sonnet | Việc khó hơn tầm Sonnet |
| **Sonnet** | Balanced default, start here | Mặc định cân bằng, bắt đầu từ đây |
| **Haiku** | Speed and cost | Nhanh và rẻ cho việc vừa sức |

📘 Move up or down only when an **eval set** justifies it.

🇻🇳 Chỉ đổi model khi **bộ eval** cho thấy cần, không đổi theo cảm tính hay chỉ để tiết kiệm.

> ⚠️ Tài liệu hiện hành khuyên khác về model mặc định, xem §15.

### 6.2. The window is not free — Cửa sổ ngữ cảnh không miễn phí

| Case (EN) | 🇻🇳 Trường hợp | Result / Kết quả |
|---|---|---|
| Request already exceeds the window | Input đã vượt cửa sổ | Validation error before generation |
| Limit reached during generation | Chạm trần khi đang sinh | Partial output, `stop_reason: model_context_window_exceeded` |

📘 Nothing is silently truncated. To keep going, your application must trim or summarize.

🇻🇳 API **không** âm thầm cắt nội dung cũ. Muốn chạy tiếp, ứng dụng phải tự cắt hoặc tóm tắt. Trên production, output tool thường dài gấp **3–5 lần** dữ liệu test nên cửa sổ đầy sớm hơn nhiều.

### 6.3. Four strategies — Bốn chiến lược

| Strategy | What it does (EN) | 🇻🇳 Dùng khi | You lose / Mất gì |
|---|---|---|---|
| **Pruning** (rewind) | Jump back to an earlier message | Đi vào ngõ cụt, debug lan man | Phần việc sau điểm quay lại |
| **Compaction** (`/compact`; API: server-side, beta) | Summarize history | Sắp chạm trần nhưng còn làm tiếp việc đó | Chi tiết không được tóm tắt giữ lại |
| **Clearing** (`/clear`; API: new session) | Start empty | Chuyển sang việc hoàn toàn khác | Toàn bộ ngữ cảnh, trừ thứ đã lưu (vd. `CLAUDE.md`) |
| **Subagent handoff** | Isolated context, returns a summary | Việc con khép kín, nhất là khám phá | Các bước trung gian |

📘 The later case study also uses *pruning* to mean removing old tool outputs after use.

🇻🇳 Lưu ý: ở bài tình huống, khóa học dùng *pruning* theo nghĩa **cắt bỏ output tool cũ**, khác nghĩa "quay lại" trong bảng.

### 6.4. Caching and token counting — Cache và đếm token

| Lever | English | 🇻🇳 Tiếng Việt |
|---|---|---|
| **Prompt caching** | Reuse a stable prefix; mark with `cache_control: {"type": "ephemeral"}`, up to 4 breakpoints | Tái dùng phần đầu ổn định (system prompt, định nghĩa tool, tài liệu), tối đa 4 điểm ngắt |
| **Token counting** | `count_tokens` measures a request without inference | Đo trước khi gửi, dùng cả lúc dev lẫn để chặn request quá cỡ trên production |

### 6.5. RAG and agentic search — Hai cách lấy tài liệu

| Failure point | English | 🇻🇳 Tiếng Việt |
|---|---|---|
| **Chunking** | Too small loses context, too large dilutes. Split by sentence or section with overlap | Cắt nhỏ quá mất ngữ cảnh, to quá bị loãng; nên chồng lấn một ít |
| **Embedding match** | Semantic similarity can miss an exact identifier; add lexical search | Tìm theo nghĩa có thể lỡ mã định danh, nên kết hợp tìm từ khóa |
| **Assembly** | Chunks must arrive in the structure the prompt expects | Ghép sai cấu trúc thì model trả lời theo trí nhớ |

| Approach | English | 🇻🇳 Tiếng Việt |
|---|---|---|
| **Retrieval index** | Inspectable and testable; you maintain and secure it. Good for stable corpora | Kiểm tra được, nhưng phải xây và đồng bộ. Hợp kho tài liệu ổn định |
| **Search across rounds** | No index or staleness; more tokens and time. Good for changing corpora | Không cần index, tốn token hơn. Hợp kho hay đổi, câu hỏi nhiều bước |

### 6.6. Summarizer prompts — Viết prompt tóm tắt

📘 In manual compaction you write the summarizer prompt, and it decides what the agent knows afterwards. Name what must survive.

🇻🇳 Khi tự nén, prompt tóm tắt quyết định agent còn nhớ gì. Hãy **nêu rõ thứ bắt buộc giữ**.

```text
# Yếu
Summarize the conversation so far.
# Tốt
Summarize the conversation. Keep every modified file path, every decision made,
and each error with how it was resolved.
```

📘 For subagents, pass a scoped task, only the relevant context, the needed tools and clear exit conditions.

🇻🇳 Giao cho subagent: nhiệm vụ rõ phạm vi, ngữ cảnh tối thiểu, đúng tool cần, điều kiện dừng rõ ràng. Tăng cửa sổ không phải lời giải cho task quá lớn, **chia nhỏ** mới là.

### 6.7. Trimming safely — Cắt ngữ cảnh an toàn

➕ From current docs, not the course. On models with preserved thinking, **editing old messages yourself** while still sending later thinking blocks can return a 400 error.

🇻🇳 Phần tự soạn thêm từ tài liệu hiện hành. Khóa học khuyên cắt output tool cũ. Trên các model có [preserved thinking](https://platform.claude.com/docs/en/build-with-claude/preserved-thinking), nếu **code của bạn tự sửa tin nhắn cũ** trong khi vẫn gửi lại thinking block phía sau, request có thể lỗi 400.

| Way to trim | English | 🇻🇳 Đánh giá |
|---|---|---|
| [Context editing](https://platform.claude.com/docs/en/build-with-claude/context-editing) (`clear_tool_uses_20250919`, beta `context-management-2025-06-27`) | **Safe**: only what Claude reads changes; your history stays intact | **An toàn**: server chỉ đổi phần Claude đọc, lịch sử bạn gửi giữ nguyên |
| API-written compaction / API tự tóm tắt | Keeps thinking valid if `system` and `tools` do not change | Giữ được thinking nếu `system`, `tools` không đổi |
| Client-side edit or summary / Tự sửa, tự tóm tắt ở client | Drop thinking blocks from the turns you keep, or set `prefix_mismatch_behavior: "drop_block"` | Bỏ `thinking` và `redacted_thinking` ở các lượt giữ lại, hoặc đặt `prefix_mismatch_behavior: "drop_block"` |
| Rewind (cắt bỏ phần đuôi) | Fine: nothing before the remaining blocks changes | Phần đứng trước các block còn lại không đổi |

➕ Lệnh tương ứng trong Claude Code: `/rewind` (pruning), `/compact [chỉ dẫn]` (có thể nêu trọng tâm cần giữ), `/clear`, `/context` (xem mức dùng context).

➕ `count_tokens` is free, has its own rate limit, and returns an **estimate**.

🇻🇳 `count_tokens` miễn phí nhưng có giới hạn tần suất riêng, và kết quả chỉ là **ước lượng**.

🎓 It cannot count files sent by URL or `file_id`; give it the base64 version. Count again when you change models, because tokenizers differ ([lesson](https://academy.claude.com/courses/give-claude-the-right-context/count-tokens-before-you-send)).

🇻🇳 Không đếm được file gửi bằng URL hay `file_id`, hãy đưa bản base64 để đếm. Đổi model thì đếm lại vì cách tách token khác nhau.

### 6.8. Which lever first? — Dùng đòn bẩy nào trước?

🎓 Find where the tokens go, then pick the feature that cuts that part ([tokens](https://academy.claude.com/courses/give-claude-the-right-context/find-where-an-agents-tokens-go), [cost](https://academy.claude.com/courses/tool-use-with-the-messages-api/cut-the-cost-of-tool-heavy-workflows)).

🇻🇳 Xem token đang nằm ở đâu, rồi chọn tính năng cắt đúng phần đó.

| Where tokens go (EN) | 🇻🇳 Token nằm ở đâu | Use / Dùng |
|---|---|---|
| Many tool definitions, few used per request | Nhiều định nghĩa tool, mỗi lần chỉ dùng vài cái | **Tool search** + `defer_loading: true`; keep the 3–5 most used loaded / giữ sẵn 3–5 tool hay dùng |
| Old results no longer needed | Kết quả cũ không cần nữa | **Context editing** (beta) |
| Many independent results a simple rule can filter | Nhiều kết quả độc lập, lọc được bằng quy tắc viết trước | **Programmatic tool calling** |
| The same prefix on every request | Phần đầu lặp lại mọi request | **Prompt caching** |
| A long conversation close to the limit | Hội thoại dài sắp chạm trần | **Compaction** |

**Programmatic tool calling:** Claude writes a script that calls your tools in the code execution container; only the script's output reaches the context. Ask: could I write the filter rule *before* seeing the results? It does not work with `strict: true` tools.

🇻🇳 Claude viết script gọi tool trong container, chỉ kết quả cuối đi vào context. Câu hỏi để chọn: mình có viết được quy tắc lọc **trước khi** thấy kết quả không? Không dùng được với tool `strict: true`.

**Caching checks / Kiểm tra cache**

| English | 🇻🇳 Tiếng Việt |
|---|---|
| Cache order is `tools` → `system` → `messages`; changing a tool definition loses the whole cache | Cache theo thứ tự `tools` → `system` → `messages`; sửa một định nghĩa tool là mất toàn bộ cache |
| `cache_read_input_tokens` should grow every turn | `cache_read_input_tokens` phải tăng theo từng lượt |
| True input = `input_tokens` + cache read + cache creation | Tổng input thật là ba số cộng lại |
| A prefix below the model's minimum is not cached, with no error | Phần đầu quá ngắn thì không được cache và **không báo lỗi** |

**Compaction checks / Kiểm tra compaction** ([lesson](https://academy.claude.com/courses/give-claude-the-right-context/add-compaction-to-a-long-running-agent))

- Trigger it well **below** the window, because Claude must read the whole conversation to summarize it.
  - 🇻🇳 Kích hoạt khi còn **cách xa** trần, vì Claude phải đọc toàn bộ hội thoại mới tóm tắt được.
- Images and documents do not survive the summary. Send them again if needed.
  - 🇻🇳 Ảnh và tài liệu không đi theo bản tóm tắt, cần thì gửi lại.

### ⚠️ Watch out: fine in dev, ceiling in production — Dev ổn, production chạm trần

| | Development | Production |
|---|---|---|
| Team budget | 40k | 40k |
| Tool output per call | ~800 tokens | ~3,200 tokens |
| Result / Kết quả | 20 turns, ~18k tokens | Cap hit at turn 8 |
| Found by / Phát hiện nhờ | — | Token usage audit, 2 days after deployment |

📘 Eight turns × 3,200 ≈ 25,600 tokens of tool output alone, before the system prompt and messages. Current models have far larger windows (the course says at least 200k, 1M on current flagships).

🇻🇳 Riêng output tool sau 8 lượt đã khoảng 25.600 token, chưa kể system prompt và hội thoại. Cửa sổ model lớn hơn nhiều, 40k là mức nhóm tự đặt.

📘 The symptom looked like bad tool selection. The cause was accumulated tool output crowding out the instructions. Fix: prune after use and compact **before** the cap.

🇻🇳 Triệu chứng giống chọn sai tool, nhưng gốc là output tool tích tụ lấn át chỉ dẫn. 40k là ngân sách nhóm tự đặt để kiểm soát chi phí, không phải giới hạn của model. Cách sửa: cắt output sau khi dùng, nén **trước** khi chạm trần, và đo token bằng input lớn nhất có thể gặp.

### ✅ Checkpoint 5 — Chẩn đoán trace

📘 Turns 1–4 call `fetch_policy_document` correctly, each returning 2,400 tokens. Turns 5 and 6 call `search_knowledge_base` instead of `apply_coverage_rule`. Turn 7 ends with no result. What is the fix?

🇻🇳 Lượt 1–4 gọi đúng `fetch_policy_document` (mỗi lượt 2.400 token). Lượt 5–6 gọi `search_knowledge_base` thay vì `apply_coverage_rule`, lượt 7 kết thúc trắng tay. Sửa thế nào?

- **A.** Clearer tool description — *Sửa mô tả tool*
- **B.** Prune old results and compact before turn 5 — *Cắt output cũ, nén trước lượt 5*
- **C.** Raise `max_tokens` — *Tăng max_tokens*

<details>
<summary>Answer / Đáp án</summary>

**B.** Correct calls in turns 1–4 show the schema works. By turn 5, 9,600 tokens of results crowd the instructions. `max_tokens` only limits **output** length.

🇻🇳 Lượt 1–4 đúng chứng tỏ schema ổn. 9.600 token tích tụ đã lấn át chỉ dẫn. `max_tokens` chỉ giới hạn độ dài **output**.

</details>

---

## 7. Agent construction — Xây dựng agent

📘 An agent is a multi-step tool loop with managed context and a defined goal. Ask first: **does this problem need an agent?**

🇻🇳 Agent là vòng lặp tool nhiều bước, có quản lý context và mục tiêu rõ. Câu hỏi đầu tiên: **bài toán này có thật sự cần agent không?**

### 7.1. Workflow or agent

| Workflow when… | 🇻🇳 | Agent when… | 🇻🇳 |
|---|---|---|---|
| Steps can be written in code | Liệt kê được các bước | Goal and tools are known, path is not | Biết đích và công cụ, không biết đường |
| Errors are costly, guardrails matter | Sai là đắt | The path cannot be enumerated | Không liệt kê trước được |
| Standard observability is required | Cần giám sát bằng công cụ chuẩn | Non-determinism is acceptable | Chấp nhận không tất định |
| Inputs are well constrained | Input trong tập đã biết | Inputs vary widely | Input biến thiên mạnh |
| Every run follows the same sequence | Lần nào cũng cùng trình tự | Tools must be sequenced creatively | Phải linh hoạt sắp thứ tự tool |

📘 Agent behavior emerges from the model's reasoning, so observability needs transcript-level tooling, not only standard logs. Multi-agent setups (planner, executor, evaluator handing off structured artifacts) add design decisions covered later in the track.

🇻🇳 Đường đi của agent sinh ra từ suy luận của model, nên giám sát phải xem được **transcript**, log vận hành thường không đủ. Kiến trúc multi-agent (lập kế hoạch, thực thi, đánh giá, bàn giao qua tài liệu có cấu trúc) học ở phần sau của lộ trình.

📘 Progression: single call → workflow → agent. Move up only when the simpler one cannot cope.

🇻🇳 Đi từ đơn giản: một lần gọi → workflow → agent.

### 7.2. Three wiring paths — Ba cách dựng

| | Raw Messages API | Agent SDK | Claude Managed Agents (beta) |
|---|---|---|---|
| **Who runs the loop / Ai chạy vòng lặp** | Your code | SDK, inside your process | Anthropic |
| **You own / Bạn lo** | Everything | Tool execution and the app | Agent definition and app layer |
| **Choose when / Chọn khi** | Full control, unusual constraints, learning | Want the Claude Code loop in your Python or TypeScript environment | Runs of minutes to hours, managed sandbox |
| **Check / Lưu ý** | You write context management and parallel tool handling | Set `settingSources` explicitly | Stateful server-side; not eligible for ZDR or a HIPAA BAA; header `managed-agents-2026-04-01` |

- 📘 `settingSources`: `["user","project","local"]` mimics Claude Code CLI; `[]` runs isolated.
  - 🇻🇳 Đặt tường minh, đừng dựa vào mặc định.
- 📘 PHI or ZDR workloads rule out Managed Agents. The governing constraint picks the path before convenience does.
  - 🇻🇳 Dữ liệu y tế (PHI) hoặc yêu cầu không lưu dữ liệu (ZDR) thì loại Managed Agents, dùng SDK hoặc vòng lặp thô trên cấu hình được phép.
- 📘 A common route is prototyping on the SDK and moving to Managed Agents. You re-express the definition, not export it.
  - 🇻🇳 Chuyển từ SDK sang Managed Agents phải viết lại định nghĩa, không xuất thẳng được.
- 📘 Choose a path by deployment and compliance constraints, not by which prototypes fastest.
  - 🇻🇳 Chọn theo ràng buộc triển khai và tuân thủ, không theo đường làm prototype nhanh nhất.

📘 **Managed Agents: what moves / Cái gì được chuyển giao**

| Area | You stop owning | You take on | 🇻🇳 |
|---|---|---|---|
| Execution | Loop, sandbox, retries, tool runtime | Versioned agent definition, event sender and stream consumer | Anthropic chạy, bạn quản lý định nghĩa agent và nhận sự kiện qua SSE |
| Sessions | Holding long runs open | Server-side state under Anthropic's data handling | Phiên chạy hàng giờ, trạng thái lưu phía Anthropic |
| Sandbox | Provisioning and teardown | Dependence on its tools and execution model | Phụ thuộc môi trường có sẵn |

📘 The agent definition (model, instructions, tools, MCP servers, Skills) is created a single time and reused across sessions through its ID. Claude Platform on AWS offers it too, with some differences.

🇻🇳 Định nghĩa agent một lần rồi gọi bằng ID. Có trên Claude Platform on AWS nhưng khác một số tính năng.

### 7.3. Wiring steps and checklist — Bốn bước và checklist

📘 Register tools → scope the system prompt → handle the tool loop → define exit conditions.

🇻🇳 Đăng ký tool → system prompt đúng phạm vi → xử lý vòng lặp → định nghĩa điều kiện dừng.

| # | Verify (EN) | 🇻🇳 Kiểm tra |
|---|---|---|
| 1 | All needed tools registered, none phantom | Đủ tool; prompt không nhắc tool không tồn tại |
| 2 | System prompt names task and tools | Prompt nêu nhiệm vụ và tool |
| 3 | Every `tool_use` gets a `tool_result`, all from one turn resolved together | Trả đủ kết quả của một lượt cùng lúc |
| 4 | At least one human-in-the-loop point | Có ít nhất một điểm người duyệt |
| 5 | Exit criterion not dependent on Claude volunteering | Điều kiện dừng không trông vào việc Claude tự dừng |

### 7.4. Human-in-the-loop (HITL)

📘 Ask: what is the worst outcome if this step runs unchecked?

🇻🇳 Câu hỏi quyết định: **tệ nhất là gì nếu bước này chạy không ai kiểm?**

| Where (EN) | 🇻🇳 Chèn ở đâu | Risk / Rủi ro |
|---|---|---|
| Before write, delete or send | Trước ghi, xóa, gửi | Cao: không hoàn tác được |
| After planning | Sau bước lập kế hoạch | Vừa: kế hoạch sai |
| On unexpected output | Khi tool lỗi, rỗng, giá trị bất thường | Tùy trường hợp |

📘 **Over-tooling** is the more common problem. Start with the minimum set and add a tool only for a confirmed gap.

🇻🇳 Đăng ký quá nhiều tool làm chất lượng chọn giảm. Bắt đầu tối thiểu, thêm khi chứng minh được là thiếu.

📘 **Under-tooling** has its own symptom: the agent invents a path or returns an incomplete result.

🇻🇳 Thiếu tool thì agent bịa ra cách làm hoặc trả kết quả dở dang.

### 7.5. Regulated data — Dữ liệu bị quản chế

📘 The constraint decides endpoint, credentials, region and logging before any design choice.

🇻🇳 Ràng buộc pháp lý quyết định endpoint, thông tin xác thực, vùng và nơi ghi log **trước** khi bàn đến prompt hay tool.

| Constraint | Rules out (EN) | 🇻🇳 Đường thường được chấp nhận |
|---|---|---|
| Attorney-client privilege | Unaudited consumer surfaces | API/SDK trong app của hãng, SSO, gateway được duyệt, **tự ghi log hội thoại** |
| HIPAA (PHI) | Routes without a BAA | Cấu hình API có BAA, hoặc Bedrock/Vertex trên tài khoản đủ điều kiện. BAA không gồm Console, Workbench, tính năng beta, gói cá nhân |
| GDPR / residency | Unpinned or out-of-region execution | Bedrock hoặc Vertex ghim vùng; API trực tiếp không có lưu trú dữ liệu EU |
| FedRAMP | Unauthorized endpoints, including dev and test | Claude for Government, Bedrock GovCloud, Vertex Assured Workloads. Claude Enterprise trên AWS Marketplace thì không |
| Internal policy | Vendors outside the approved list | Cloud đã được CIO phê duyệt |

🇻🇳 SOC 2 nói về cách vận hành hệ thống, không quyết định endpoint; sẽ học ở Module 4.

### ⚠️ Watch out: the agent that changed a live config — Agent sửa thẳng cấu hình production

📘 A config agent passed all tests in a scratch directory. In a customer environment it corrected a rate limit, validation passed, and it exited cleanly. Downstream systems depended on the old value and the application began failing.

🇻🇳 Agent sửa rate limit, `validate_config` báo đạt, vòng lặp kết thúc "đúng thiết kế". Nhưng hệ thống phía sau phụ thuộc giá trị cũ nên ứng dụng khách lỗi. Thiếu sót là không có bước người duyệt giữa **đề xuất** và **ghi thật**.

📘 The loop even had a cap of 10 iterations. The exit condition only checked the edited file, not the systems depending on it.

🇻🇳 Vòng lặp đã có giới hạn 10 lần. Vấn đề là điều kiện thoát chỉ kiểm file vừa sửa, không kiểm các hệ thống phụ thuộc vào nó.

> 🔑 If a tool can take an irreversible action, add the checkpoint before it runs, at design time. — Hành động không hoàn tác được thì phải có điểm duyệt trước, ngay từ khâu thiết kế.

### ✅ Checkpoint 6 — Hoàn thiện agent

📘 An agent has `read_record` and `update_record`. Write (1) the description of `update_record` and (2) the HITL gate inside the loop.

🇻🇳 Viết mô tả cho `update_record` và đoạn code chặn chờ người duyệt.

<details>
<summary>Suggested answer / Đáp án gợi ý</summary>

**1. Description:**

```text
Update one field on one customer record. Call it only after read_record has shown
the current value and the change has been approved. Do not use it for bulk or schema changes.
```

**2. HITL gate:**

```python
results = []
for block in response.content:
    if block.type != "tool_use":
        continue
    if block.name == "update_record" and not ask_operator(block.input):
        content = "Rejected by operator."   # still return a tool_result / vẫn phải trả
    else:
        content = execute_tool(block.name, block.input)
    results.append({"type": "tool_result", "tool_use_id": block.id, "content": content})
messages.append({"role": "user", "content": results})
```

The gate sits **inside the loop** and filters by tool name, so reads pass through. One approval up front cannot cover a change not yet proposed; approval after execution is too late.

🇻🇳 Cổng nằm **trong vòng lặp** và lọc theo tên tool. Duyệt một lần từ đầu không chặn được thay đổi chưa đề xuất, duyệt sau khi chạy thì đã muộn.

➕ **Hidden flaw in the exercise code:** `while True` handles only `end_turn` and `tool_use` and has no step cap, so `max_tokens` or `refusal` makes it loop again.

🇻🇳 **Lỗi ẩn trong code đề bài:** vòng `while True` chỉ xử lý `end_turn` và `tool_use`, không có trần số vòng. Gặp `max_tokens` hay `refusal` nó sẽ lặp tiếp, trái với mục 5 của checklist. Nên thêm giới hạn và nhánh cho các `stop_reason` còn lại:

```python
for _ in range(MAX_STEPS):                      # step cap / trần số bước
    reply = ask_claude(messages)                # wraps client.messages.create
    if reply.stop_reason == "end_turn":
        return reply
    if reply.stop_reason != "tool_use":         # max_tokens, refusal, ...
        raise RuntimeError(f"unhandled stop_reason: {reply.stop_reason}")
    messages += run_tools_with_approval(reply)  # assistant turn + tool_result
raise RuntimeError("step limit reached")
```

</details>

---

## 8. Agent memory — Bộ nhớ của agent

📘 Memory scope decides what the agent knows when a new session starts, and what that costs.

🇻🇳 **Phạm vi bộ nhớ** quyết định phiên mới agent biết gì và tốn bao nhiêu. Giữ quá nhiều trong context thì đắt, lưu quá ít thì mất trí nhớ.

| Scope | Cost (EN) | 🇻🇳 Dùng khi | Lose / Mất |
|---|---|---|---|
| **In-context** | No retrieval; tokens grow | Phiên ngắn, không cần sống qua lần khởi động lại | Tất cả khi phiên kết thúc |
| **External storage** | Read/write latency and code | Cần giữ qua phiên, người dùng hoặc nhiều agent | Không mất dữ liệu |
| **Summarized** | Cheaper than full replay | Hội thoại dài vượt ngân sách | Chi tiết bị bỏ khi tóm tắt |
| **Stateless** | None | Mỗi job độc lập | Mọi ngữ cảnh trước |

📘 Decide at design time. Refactoring from in-context to external storage later happens under production pressure.

🇻🇳 Chọn ngay lúc thiết kế (khoảng 20 phút). Refactor sau khi đã lên production mất khoảng một giờ trở lên và làm dưới áp lực.

📘 Related patterns: the tool loop, task decomposition, and plan-then-execute.

🇻🇳 Các pattern liên quan: vòng lặp tool, chia nhỏ nhiệm vụ, tách lập kế hoạch khỏi thực thi.

### 8.1. Skills — Chỉ dẫn nạp khi cần

📘 A **Skill** is a `SKILL.md` with name and description frontmatter plus instructions. Only name and description are read up front; the body loads when a request matches.

🇻🇳 **Skill** là file `SKILL.md` gồm frontmatter (tên, mô tả) và hướng dẫn. Claude chỉ đọc tên và mô tả trước, nội dung chỉ nạp khi yêu cầu khớp.

| Pattern | Loads (EN) | 🇻🇳 Chi phí context | Best for / Hợp với |
|---|---|---|---|
| **Skill** | On demand | Thấp | Chuyên môn cho một loại task |
| **CLAUDE.md** | Every session (in the CLI) | Cố định mỗi phiên | Chuẩn chung của dự án |
| **In-context instructions** | Every turn of one session | Tăng theo độ dài | Việc một lần |

- 📘 On the Messages API the course says Skills are beta, needing `code-execution-2025-08-25` and `skills-2025-10-02`, and run in the code execution container.
  - 🇻🇳 Skill trên Messages API chạy trong container code execution. Phần header đã đổi, xem §15.
- 📘 Subagents do **not** inherit the parent's Skills or history, but they do inherit its permission context.
  - 🇻🇳 Subagent **không** thừa kế Skill và lịch sử, phải khai báo riêng. Quyền hạn thì **có** thừa kế.

➕ Theo [tài liệu Agent SDK](https://code.claude.com/docs/en/agent-sdk/subagents): subagent thường vẫn nhận **CLAUDE.md** của dự án (qua `settingSources`), định nghĩa tool và cấu hình thinking. Skill khai trong `skills` được **nạp sẵn**, Skill không khai vẫn có thể gọi qua Skill tool. Riêng **fork** thì thừa kế cả hội thoại.

### 8.2. Memory tool — Công cụ bộ nhớ

🎓 The **memory tool** is a ready-made form of external storage ([lesson](https://academy.claude.com/courses/give-claude-the-right-context/add-the-memory-tool-to-a-long-running-agent)). Add `{"type": "memory_20250818", "name": "memory"}` to `tools`. Claude asks to read or write notes under `/memories`, and **your code** does the storage.

🇻🇳 **Memory tool** là dạng lưu trữ ngoài có sẵn. Claude yêu cầu đọc, ghi ghi chú trong `/memories`, còn **code của bạn** thực hiện việc lưu.

| Rule (EN) | 🇻🇳 Quy tắc |
|---|---|
| Notes survive compaction; a detail missing from the summary can be read back | Ghi chú không mất khi nén, chi tiết bản tóm tắt bỏ sót vẫn đọc lại được |
| Only saved details come back, so tell Claude what to save | Chỉ thứ đã lưu mới lấy lại được, hãy dặn Claude cần lưu gì |
| Check every path: inside `/memories`, no `..`, no symlink escape | Kiểm mọi đường dẫn để chặn path traversal |
| Separate notes per user | Tách ghi chú theo từng người dùng |

### ⚠️ Watch out: window full on session four — Đầy cửa sổ ở phiên thứ tư

📘 Development used one long session. Production used many short ones with accumulating history. By session four, history passed 40,000 tokens before any tool call (over 45,000 with system prompt and schemas).

📘 It returned incomplete results, which first looked like a tool selection failure. The fix was external storage, loading only the relevant subset at session start.

🇻🇳 Dev test một phiên dài, production là nhiều phiên ngắn cộng dồn lịch sử. Phiên 4 đã tốn hơn 45.000 token trước lượt làm việc đầu tiên. Sửa: lưu ngoài, chỉ nạp phần liên quan. Đo `lịch sử + system prompt + schema` cho mỗi phiên trước khi chọn in-context.

### ✅ Checkpoint 7 — Chọn phạm vi bộ nhớ

1. Support agent follows one user in daily check-ins for two weeks. — *Hỗ trợ một người dùng hằng ngày trong hai tuần.*
2. Formatter: one file in, one out, done. — *Định dạng một file rồi kết thúc.*
3. Coding assistant in one multi-hour session that will not resume. — *Trợ lý code một phiên nhiều giờ, không tiếp tục.*

<details>
<summary>Answers / Đáp án</summary>

1. **External storage.** In-context state is gone when the session ends. — *In-context mất khi hết phiên.*
2. **Stateless.** Storage would only add latency and code. — *Lưu ngoài chỉ thêm độ trễ và code.*
3. **In-context.** A summary could drop code detail still needed. — *Tóm tắt có thể làm mất chi tiết code còn cần.*

</details>

---

## 9. Cumulative debug task — Bài debug tổng hợp

📘 One agent has four planted bugs, one per layer: schema, streaming, context, memory. Find them, then fix them.

🇻🇳 Một agent bị cài bốn lỗi ở bốn tầng. Hãy tìm rồi sửa.

```text
tool:      get_customer_data, description "Gets data."
stream:    assemble blocks -> remove thinking blocks -> append turn (stop_seen never checked)
tool loop: for each tool_use: append a separate user message with one tool_result
memory:    concatenate every prior session transcript into messages
```

<details>
<summary>Answer: four bugs and fixes / Đáp án: bốn lỗi và cách sửa</summary>

| Layer / Tầng | Runtime effect (EN) | 🇻🇳 Hậu quả | Fix / Sửa |
|---|---|---|---|
| Schema | Vague description, selection by surface match | Mô tả mơ hồ, chọn tool theo bề mặt | State intent and an exclusion / Nêu ý định và điều kiện loại trừ |
| Streaming | Partial turns are saved; stripped thinking breaks the carry-back rule | Ghi lượt dở dang; cắt thinking làm hỏng quy tắc trả lại | Keep every block, append only if `stop_seen` / Giữ mọi block, chỉ ghi khi `stop_seen` |
| Context | `tool_use` / `tool_result` pairing is broken | Cặp block sai cấu trúc | Course answer: solved by fix 2. See note / Đáp án khóa học: xong lỗi 2 là xong, xem ghi chú |
| Memory | Context grows with every session, full by session 4–5 | Context phình theo từng phiên, đầy ở phiên 4–5 | Store outside, load a summary / Lưu ngoài, chỉ nạp bản tóm tắt |

```python
description = ("Return account and contact details for one customer ID. "
               "Do not use it for orders or transactions.")

if not stop_seen:
    raise RuntimeError("interrupted stream, retry")
messages.append({"role": "assistant", "content": assemble(blocks)})   # keep thinking / giữ cả thinking

results = [{"type": "tool_result", "tool_use_id": b.id,
            "content": execute_tool(b.name, b.input)}
           for b in response.content if b.type == "tool_use"]
messages.append({"role": "user", "content": results})                 # ONE message

def build_session_history(prior):
    if not prior:
        return []
    summary = load_session_summary(prior[-1]["id"])
    return [{"role": "user", "content": f"Session context: {summary}"}]
```

➕ **Note on bug 3:** the model answer says the assistant turn is missing, but the exercise code does append it (without thinking). The visible structural bug is one user message per `tool_result`; send **all results in one user message**, as above.

🇻🇳 **Ghi chú về lỗi 3:** đáp án mẫu nói thiếu lượt assistant đứng trước `tool_result`, nhưng code đề bài **có** ghi lượt đó (đã bị cắt thinking). Lỗi cấu trúc còn thấy được là mỗi `tool_result` nằm trong một user message riêng. Tài liệu chính thức yêu cầu gửi **tất cả kết quả trong một user message**, như code trên.

</details>

---

## 10. Multimodal and batch — Ảnh, PDF và xử lý theo lô

### 10.1. Image token cost — Chi phí token của ảnh

📘 Each 28×28-pixel patch is one visual token:

$$\text{tokens} = \left\lceil \frac{width}{28} \right\rceil \times \left\lceil \frac{height}{28} \right\rceil$$

🇻🇳 Ảnh 1000×1000 px: 36 × 36 = **1.296 token**. Ảnh vượt giới hạn cạnh dài hoặc số token của bậc model sẽ bị thu nhỏ trước, công thức áp dụng trên kích thước sau khi thu nhỏ. Hãy đo bằng ảnh production điển hình **trước** khi viết pipeline; resize ảnh thường là cách sửa nhanh nhất.

### 10.2. Ways to send an image — Ba cách gửi

| Method | Overhead (EN) | 🇻🇳 Hợp khi | Tránh khi |
|---|---|---|---|
| **Inline base64** | Full payload every request | Ảnh dùng một lần | Gửi lặp lại |
| **URL** | No payload, depends on the URL | Ảnh đã host ổn định, công khai | Cần đăng nhập, URL sắp hết hạn |
| **Files API** (`file_id`) | Upload once | Dùng lại nhiều request hoặc nhiều lượt, file lớn | Nền tảng không hỗ trợ |

🇻🇳 Khóa học ghi Files API còn beta; hiện đã hết beta, xem §15.

🎓 **Practical order / Thứ tự chọn** ([lesson](https://academy.claude.com/courses/give-claude-the-right-context/send-an-image-or-a-pdf)): public URL available → **URL**; large or reused → **Files API**; otherwise → **base64**. Put the image or PDF **before** the text.

🇻🇳 Có URL công khai thì dùng **URL**; file lớn hoặc dùng lại thì **Files API**; còn lại dùng **base64**. Đặt ảnh hoặc PDF **trước** phần chữ.

- 🎓 Keep each `file_id` on your server with its owner. Never accept a `file_id` sent by a user: it could be someone else's file.
  - 🇻🇳 Lưu `file_id` kèm chủ sở hữu ở server. Đừng nhận `file_id` do người dùng gửi lên vì có thể là file của người khác.
- 🎓 To replace a file: upload the new one, switch the ID, then delete the old one.
  - 🇻🇳 Thay file theo thứ tự: tải bản mới → đổi ID → xóa bản cũ.

📘 Every image and PDF spends context before your prompt is read. A `file_id` shrinks the **payload**, not the token cost of what Claude reads.

🇻🇳 Ảnh và PDF chiếm context trước cả khi Claude đọc prompt. `file_id` chỉ giảm **dung lượng request**, không giảm số token Claude phải đọc.

### 10.3. PDF — Block `document`

📘 PDFs use a `document` block with the same source types. `title` and `context` are optional.

🇻🇳 PDF dùng block `document`, nguồn là base64, URL hoặc `file_id`. `title`, `context` không bắt buộc.

```json
{ "type": "document",
  "source": { "type": "file", "file_id": "file_..." },
  "title": "contract.pdf" }
```

🎓 Claude gets an image **and** the text of each PDF page, so it can read charts. The PDF cannot be encrypted or password-protected.

🇻🇳 Mỗi trang PDF được đưa vào dưới dạng **ảnh và chữ**, nên Claude đọc được biểu đồ. PDF không được đặt mật khẩu hay mã hóa.

📘 Visual prompts need explicit rules for ambiguity: overlap, depth, occlusion.

🇻🇳 Prompt phân tích ảnh nên nói rõ cách xử lý vật thể chồng nhau, chiều sâu, che khuất.

### 10.4. Message Batches API

📘 Up to 100,000 requests or 256 MB per batch. Submit, get a `batch_id`, poll, download. Cheaper per token, but can take up to 24 hours.

🇻🇳 Tối đa **100.000 request hoặc 256 MB**. Gửi → nhận `batch_id` → hỏi trạng thái → tải kết quả. Rẻ hơn, nhưng có thể mất đến **24 giờ**.

| Use case (EN) | 🇻🇳 Tình huống | API |
|---|---|---|
| User uploads a photo and waits | Người dùng đang chờ | Synchronous |
| Nightly classification of 5,000 records | Job hằng đêm | Batch |
| Eval run on 2,000 examples | Chạy eval | Batch |
| Chatbot reply | Chatbot | Synchronous |

📘 Two ways the combination fails: batch in a user-facing flow, and underestimating image or PDF context cost.

🇻🇳 Hai lỗi hay gặp: dùng batch cho luồng người dùng đang chờ, và đánh giá thấp token của ảnh, PDF.

📘 The textbook fit is a nightly job classifying images against a fixed taxonomy: **Files API** avoids re-uploads, **Batches API** absorbs latency, **structured outputs** keep results machine-readable.

🇻🇳 Ca kết hợp điển hình: job đêm phân loại ảnh theo danh mục cố định, dùng Files API để khỏi upload lại, Batch API để chịu độ trễ, structured outputs để code đọc được kết quả.

🎓 **Check each result / Kiểm từng kết quả** ([lesson](https://academy.claude.com/courses/give-claude-the-right-context/send-many-requests-in-one-batch))

| `type` | English | 🇻🇳 Cách xử lý |
|---|---|---|
| `succeeded` | Claude replied. A refusal also lands here, so check `stop_reason` | Có trả lời. **Bị từ chối cũng nằm ở đây**, phải kiểm `stop_reason` |
| `errored` | `invalid_request_error`: fix first. `api_error`, `overloaded_error`: resend unchanged | Lỗi request thì sửa rồi gửi; lỗi phía Anthropic thì gửi lại nguyên trạng |
| `expired` | 24 hours ran out; resend in a new batch | Hết 24 giờ, gửi lại trong batch mới |
| `canceled` | You canceled it | Bạn đã hủy |

➕ Batches have their own rate limits and do not consume the Messages API limits.

🇻🇳 Batch API có giới hạn tần suất riêng (số request HTTP và số request đang chờ xử lý), và không tiêu vào rate limit của Messages API.

### ⚠️ Watch out: chunking is not batching — Chia nhỏ không phải batch

📘 A nightly job hit rate limits although the list was split into chunks. It still sent one synchronous request per item.

🇻🇳 Chia danh sách rồi vẫn gọi đồng bộ từng phần tử thì số request y nguyên. Phải dùng Batch API.

> 🔑 Results return in any order. Match them by `custom_id`. — Kết quả trả về không theo thứ tự, ghép bằng `custom_id`.

### ✅ Checkpoint 8 — Chọn cách nạp input

1. A reference diagram used in every request. — *Sơ đồ dùng trong mọi request.*
2. A one-off screenshot of a UI bug. — *Ảnh chụp lỗi dùng một lần.*
3. Classify 5,000 feedback responses. — *Phân loại 5.000 phản hồi.*

<details>
<summary>Answers / Đáp án</summary>

1. **Files API.** Upload once; base64 would resend the payload every time. — *Upload một lần, base64 thì gửi lại cả file mỗi lần.*
2. **Inline base64.** A separate upload only adds a round trip. — *Upload riêng chỉ thêm một bước.*
3. **Message Batches API.** High volume and nobody is waiting. — *Khối lượng lớn, không ai chờ.*

</details>

---

## 11. Recap — Tóm tắt 8 điểm

| # | Takeaway (EN) | 🇻🇳 Điều cần nhớ |
|---|---|---|
| 1 | The failure type tells you which prompting technique is missing | Loại lỗi chỉ ra kỹ thuật còn thiếu; prompt không đủ thì dùng structured outputs |
| 2 | Match reasoning depth to the task; return thinking blocks unchanged | Chỉnh độ sâu suy luận theo việc; trả thinking block y nguyên |
| 3 | A stream ending is not a message completing | Chỉ `message_stop` mới là hoàn chỉnh |
| 4 | Wrong-tool selection usually traces to the description | Chọn sai tool thường do mô tả; thêm điều kiện "khi nào không dùng" |
| 5 | Context is a fixed budget; tool outputs spend it fastest | Chọn sai sau N lượt thì kiểm tra context trước |
| 6 | Workflow vs agent sets the cost; put HITL in the design | Quyết định từ đầu; hành động không hoàn tác cần người duyệt |
| 7 | Memory scope follows session shape, not ease of coding | Chọn bộ nhớ theo hình dạng phiên, không theo cái dễ viết |
| 8 | Price multimodal input first; match the API to the workload | Tính token ảnh trước; chọn API theo khối lượng và độ trễ |

📘 **Developer path / Lộ trình**

| Module | Topic (EN) | 🇻🇳 |
|---|---|---|
| M1 | MSO Foundations | Token, context, sampling, model, API |
| **M2** | **This module** | **Bạn đang ở đây** |
| M3 | Claude Code, MCP and Integration | Quyền, ngữ cảnh dự án, plugin, MCP |
| M4 | Production Engineering, Evals, Security | Eval, tracing, xử lý lỗi, bảo mật |
| M5 | Accelerators and IP Contribution | Đóng gói, đóng góp, chọn nền tảng |

---

## 12. Cheat sheet — Ôn nhanh

➕ **Symptom → first suspect / Triệu chứng → nghi ngờ đầu tiên**

| Symptom | First suspect | Fix / 🇻🇳 Cách xử lý |
|---|---|---|
| Wrong output format | No output constraint | Ràng buộc output hoặc structured outputs |
| Wrong tool from the start | Overlapping descriptions | Thêm điều kiện loại trừ |
| Wrong tool **after N turns** | Context filling | Cắt output cũ, compaction |
| `unknown tool_use_id` | Broken pairing | Khớp ID, trả ở lượt user ngay sau |
| Error on **retry** after streaming | Partial turn saved | Chặn bằng `message_stop` |
| Error after trimming thinking or old messages | Thinking block no longer valid | Trả block y nguyên, giữ lịch sử append-only |
| Full at session 4 | In-context history | Lưu ngoài hoặc tóm tắt |
| Rate limit on a nightly job | Serial synchronous calls | Message Batches API |
| Unwanted write in production | No HITL | Cổng duyệt trước khi ghi |

➕ **Numbers to remember / Con số cần nhớ**

| Item | 🇻🇳 Mục | Value / Giá trị |
|---|---|---|
| Cache breakpoints | Điểm ngắt cache | 4 |
| Schema grammar cache | Cache grammar của schema | 24 h from last use / từ lần dùng cuối |
| Tool description | Mô tả tool | 3–4 sentences / câu |
| Image patch | Mảnh ảnh | 28×28 px = 1 visual token |
| Batch limit | Giới hạn batch | 100,000 requests or 256 MB, up to 24 h |
| Tool output, production vs development | Output tool, prod so với dev | 3–5× |
| Course context example | Ví dụ context của khóa học | 40k budget, 800 → 3,200 tokens per call, cap at turn 8 |

➕ **Five gates in every agent loop / Năm cổng kiểm trong agent loop**

```text
message_stop seen?      -> append to history          | mới ghi lịch sử
stop_reason == tool_use -> run tools                  | mới chạy tool
irreversible tool?      -> ask a human first          | hỏi người duyệt trước khi chạy
all tool_results        -> ONE user message, first    | gộp một user message, đặt trước mọi text
loop                    -> step cap, every stop_reason| có trần số bước, xử lý mọi stop_reason
```

➕ **`stop_reason` values / Các `stop_reason` nên biết**

| `stop_reason` | English | 🇻🇳 Ý nghĩa và cách xử lý |
|---|---|---|
| `end_turn` | Finished | Xong |
| `tool_use` | Run tools, return `tool_result` | Chạy tool, trả `tool_result` |
| `max_tokens` | Cut off by your output limit | Bị cắt vì trần output bạn đặt |
| `model_context_window_exceeded` | Context window is full | Đầy context window |
| `refusal` | The model declined | Model từ chối |
| `stop_sequence` | Hit your stop string | Gặp chuỗi dừng bạn khai báo |
| `pause_turn` | Server-tool turn paused, send it back to continue | Lượt server tool tạm dừng, gửi lại để chạy tiếp |
| `schema_enforcement_failed` | Newer models: schema not met; discard and retry | Model mới: không khớp schema, bỏ và gửi lại |

➕ **Review plan / Kế hoạch ôn** (say the answer aloud before opening it / tự trả lời trước khi mở đáp án)

| When | English | 🇻🇳 Làm gì |
|---|---|---|
| Day 1 / Ngày 1 | Read §2–5, do checkpoints 1–4 | Đọc §2–5, làm checkpoint 1–4 |
| Day 2 / Ngày 2 | Read §6–10, do checkpoints 5–8 | Đọc §6–10, làm checkpoint 5–8 |
| Day 3 / Ngày 3 | Do §9 on paper, then the flashcards | Làm §9 trên giấy, rồi flashcard |
| Day 7 / Ngày 7 | Do §14, reread only what you missed | Làm §14, chỉ đọc lại phần sai |
| Before the exam / Trước khi thi | This section and §15 | Mục này và §15 |

---

## 13. Glossary and flashcards — Thuật ngữ và flashcard

| Term | Meaning (EN) | 🇻🇳 Nghĩa |
|---|---|---|
| **Claude Agent SDK** | Library exposing the agent loop behind Claude Code (`@anthropic-ai/claude-agent-sdk`, `claude-agent-sdk`) | Thư viện có sẵn vòng lặp agent, khác Anthropic SDK (chỉ bọc API) |
| **Context window** | All tokens in one request, output included | Tổng token một request, gồm cả output |
| **Token** | Unit of text for pricing and budget | Đơn vị tính tiền và ngân sách |
| **State** | What an agent carries between turns | Thông tin agent mang qua các lượt |
| **stop_reason** | Why generation stopped, e.g. `end_turn`, `tool_use` | Lý do model dừng |
| **tool_use block** | Request to call a tool, with `id` and `input` | Yêu cầu gọi tool |
| **Subagent** | Separate agent for one subtask, starts clean | Agent phụ, bắt đầu với context sạch |
| **HITL** | Human approval before a consequential action | Người duyệt trước hành động quan trọng |
| **Function signature** | Function name, parameters, types, defaults | Tên hàm và tham số |
| **Refactor** | Change structure, keep behavior | Đổi cấu trúc, giữ hành vi |
| **SOC 2** | AICPA audit framework for handling customer data | Chuẩn kiểm toán về xử lý dữ liệu khách hàng |
| **MCP** | Standard for tools served by separate servers | Chuẩn cung cấp tool qua server riêng |

➕ **Flashcards** (click to see the answer / bấm để xem đáp án)

<details><summary>Does Claude run tools itself? — <i>Claude có tự chạy tool không?</i></summary>

No. Claude returns `tool_use`; your application runs the tool and sends `tool_result`.

🇻🇳 Không. Claude trả `tool_use`, ứng dụng thực thi và gửi `tool_result`.

</details>

<details><summary>Which role sends tool_result? — <i>tool_result gửi với role nào?</i></summary>

`user`, in the turn right after `tool_use`.

🇻🇳 `user`, ở lượt ngay sau `tool_use`.

</details>

<details><summary>When can you parse a streamed tool input? — <i>Khi nào được parse input của tool trong stream?</i></summary>

After `content_block_stop` for that block.

🇻🇳 Sau `content_block_stop` của block đó.

</details>

<details><summary>When can you save a streamed turn? — <i>Khi nào được lưu lượt stream vào lịch sử?</i></summary>

After `message_stop`. The read loop ending is not enough.

🇻🇳 Sau `message_stop`. Vòng đọc kết thúc thôi là chưa đủ.

</details>

<details><summary>Strict tool use vs JSON outputs? — <i>Strict tool use khác JSON outputs thế nào?</i></summary>

Strict constrains tool arguments; JSON outputs constrain the final answer.

🇻🇳 Strict ràng buộc tham số vào tool; JSON outputs ràng buộc câu trả lời cuối.

</details>

<details><summary>Which stop_reason values can break a structured output? — <i>stop_reason nào khiến structured output không khớp schema?</i></summary>

Course: `refusal` and `max_tokens`. Newer models add `schema_enforcement_failed`.

🇻🇳 Khóa học: `refusal` và `max_tokens`. Model mới có thêm `schema_enforcement_failed`.

</details>

<details><summary>Wrong tool from turn 1 or only after turn N? — <i>Sai tool ngay từ đầu hay chỉ sau lượt N?</i></summary>

From the start: fix the description. After N turns: check context use.

🇻🇳 Ngay từ đầu: sửa mô tả. Sau N lượt: kiểm tra mức dùng context.

</details>

<details><summary>What does a subagent inherit? — <i>Subagent thừa kế gì?</i></summary>

Course: permissions, but not history or Skills. Agent SDK docs: also CLAUDE.md, tool definitions and thinking settings.

🇻🇳 Khóa học: quyền hạn, không có lịch sử hay Skill. Tài liệu Agent SDK: còn nhận CLAUDE.md, định nghĩa tool và cấu hình thinking.

</details>

<details><summary>When does a Skill load? — <i>Skill nạp khi nào?</i></summary>

When the request matches its `description`. Until then only name and description are read.

🇻🇳 Khi yêu cầu khớp `description`. Trước đó chỉ đọc tên và mô tả.

</details>

<details><summary>Why not Managed Agents for PHI? — <i>Vì sao không dùng Managed Agents cho PHI?</i></summary>

Sessions are stored server-side and are not covered by a HIPAA BAA or ZDR.

🇻🇳 Phiên lưu phía server, không được BAA hay ZDR bao phủ.

</details>

<details><summary>Three places RAG can break? — <i>RAG có thể hỏng ở ba chỗ nào?</i></summary>

Chunking, embedding match, prompt assembly.

🇻🇳 Chia đoạn, khớp embedding, ghép vào prompt.

</details>

<details><summary>Does file_id reduce token cost? — <i>file_id có giảm chi phí token không?</i></summary>

No. It shrinks the request payload, not the tokens Claude reads.

🇻🇳 Không. Nó chỉ giảm dung lượng request, số token Claude đọc vẫn vậy.

</details>

---

## 14. Extra practice — Câu hỏi luyện thêm

➕ Written by the guide author, not exam questions. — Phần tự soạn thêm, không phải đề thi.

**Q1.** An extraction prompt works on short emails but breaks when the order number is missing. — *Trích xuất chạy tốt nhưng vỡ khi email thiếu mã đơn.*

<details><summary>Answer / Đáp án</summary>

No rule covers the variant. Say to return `null` when it is absent, or allow null in the schema.

🇻🇳 Thiếu ràng buộc cho ca biên: quy định trả `null` khi không có, hoặc dùng schema cho phép null.

</details>

**Q2.** A response has `stop_reason: tool_use` with three `tool_use` blocks. How do you reply? — *Trả lời thế nào?*

<details><summary>Answer / Đáp án</summary>

Run all three (in parallel if independent) and return three `tool_result` blocks in **one** user message, each with its matching ID.

🇻🇳 Chạy cả ba (song song nếu độc lập), trả ba `tool_result` trong **một** user message, khớp từng ID.

</details>

**Q3.** Your agent must delete records after investigating logs that are very large. What two safeguards do you add? — *Agent đọc log rất lớn rồi xóa bản ghi, cần hai biện pháp gì?*

<details><summary>Answer / Đáp án</summary>

(1) Give the log reading to a subagent or prune its output. (2) Put a human approval before the delete.

🇻🇳 (1) Giao việc đọc log cho subagent hoặc cắt output. (2) Người duyệt trước lệnh xóa.

</details>

**Q4.** 800 nightly PDFs, same 40-page policy attached to each request. — *800 PDF mỗi đêm, kèm cùng một chính sách 40 trang.*

<details><summary>Answer / Đáp án</summary>

Message Batches API, plus the Files API for the policy; consider prompt caching. A `file_id` cuts payload, not input tokens.

🇻🇳 Message Batches API; Files API cho tài liệu chính sách; cân nhắc prompt caching. `file_id` chỉ giảm payload, vẫn tốn token input.

</details>

**Q5.** Tool selection is correct for 5 turns, then drifts. What do you check first? — *Kiểm tra gì trước?*

<details><summary>Answer / Đáp án</summary>

Token use (`count_tokens`, `usage`), not the schema.

🇻🇳 Mức dùng token (`count_tokens`, `usage`), không phải schema.

</details>

**Q6.** A nightly extraction must always return valid JSON, and some documents trigger refusals. What does the code check? — *Kết quả phải là JSON hợp lệ nhưng có tài liệu bị từ chối.*

<details><summary>Answer / Đáp án</summary>

Use JSON outputs and check `stop_reason` before parsing. In a batch, a refusal still has type `succeeded`. Log the failing `custom_id`.

🇻🇳 Dùng JSON outputs và kiểm `stop_reason` trước khi parse. Trong batch, bị từ chối vẫn mang type `succeeded`. Ghi lại `custom_id` bị lỗi.

</details>

**Q7.** To save tokens your code blanks old `tool_result` content, then requests start failing with a thinking-block error. What happened? — *Xóa nội dung `tool_result` cũ thì request lỗi.*

<details><summary>Answer / Đáp án</summary>

Editing old messages invalidated later thinking blocks (preserved thinking). Use server-side context editing.

🇻🇳 Sửa tin nhắn cũ làm thinking block phía sau không còn hợp lệ (preserved thinking). Dùng context editing phía server.

</details>

**Q8.** A subagent ignores the team's review checklist stored as a Skill. Why? — *Subagent không theo checklist trong Skill.*

<details><summary>Answer / Đáp án</summary>

Per the course, Skills do not carry over. List the Skill in the subagent's configuration.

🇻🇳 Theo khóa học: Skill không tự chuyển sang subagent, phải khai báo trong cấu hình của nó.

</details>

**Q9.** Every invoice goes through the same five steps, and a wrong payment is costly. Workflow or agent? — *Mọi hóa đơn qua đúng năm bước, trả sai tiền rất đắt. Workflow hay agent?*

<details><summary>Answer / Đáp án</summary>

**Workflow.** The steps can be written in code and errors are costly.

🇻🇳 **Workflow.** Liệt kê được các bước và sai là đắt.

</details>

**Q10.** A hospital wants an hour-long agent over patient records. A teammate suggests Managed Agents. Your answer? — *Bệnh viện cần agent chạy cả giờ trên hồ sơ bệnh nhân. Đồng nghiệp đề xuất Managed Agents.*

<details><summary>Answer / Đáp án</summary>

No: not covered by a BAA. Use the Agent SDK or a raw loop on a covered configuration. The constraint decides before convenience.

🇻🇳 Không được vì BAA không bao phủ. Dùng Agent SDK hoặc vòng lặp thô trên cấu hình được BAA bao phủ. Ràng buộc quyết định trước sự tiện lợi.

</details>

**Q11.** You connect four MCP servers and the first request is already large. What do you change? — *Nối bốn MCP server, request đầu đã rất lớn.*

<details><summary>Answer / Đáp án</summary>

Tool definitions cost context even when unused. Connect only needed servers, disable extra tools, set `defer_loading`.

🇻🇳 Định nghĩa tool tốn context dù không dùng. Chỉ nối server cần, tắt tool thừa, bật `defer_loading`.

</details>

**Q12.** RAG answers questions well but misses an exact part number. Why? — *RAG trả lời tốt nhưng lỡ đúng một mã linh kiện.*

<details><summary>Answer / Đáp án</summary>

Semantic search finds similar meaning, not exact strings. Add lexical search.

🇻🇳 Tìm theo nghĩa không bảo đảm khớp chuỗi chính xác. Thêm tìm theo từ khóa.

</details>

**Q13.** A validator passes the agent's config edit, yet customers see errors. What was missing? — *Validator báo đạt nhưng khách vẫn gặp lỗi. Thiếu gì?*

<details><summary>Answer / Đáp án</summary>

The exit check covered only the file, not systems depending on it. Add human approval before the write.

🇻🇳 Điều kiện thoát chỉ kiểm file, không kiểm hệ thống phụ thuộc. Cần người duyệt trước khi ghi.

</details>

---

## 15. Cross-check with official docs — Đối chiếu tài liệu chính thức

Docs checked 31/12/2026; Academy lessons (🎓) read 01/01/2027. For the exam, follow the course. For real code, follow the current docs.

🇻🇳 Tài liệu kiểm tra ngày 31/12/2026, bài Academy (🎓) đọc ngày 01/01/2027. Khi đi thi, câu hỏi có thể bám theo khóa học; khi viết code, hãy theo tài liệu hiện hành.

### 15.1. Differences — Chỗ khác nhau

| Topic | Course says | Current docs (EN) | 🇻🇳 Tài liệu hiện hành |
|---|---|---|---|
| [Files API](https://platform.claude.com/docs/en/build-with-claude/files) | Beta; not on Bedrock or Vertex AI | Out of beta, no header. Not on Bedrock. 🎓 On Google Cloud, only the Anthropic-managed version. Not ZDR or HIPAA eligible | **Đã hết beta**, không cần header. Chưa có trên Bedrock; Google Cloud chỉ có ở bản do Anthropic quản lý. Không đủ điều kiện ZDR và HIPAA |
| [Skills API](https://platform.claude.com/docs/en/build-with-claude/skills-guide) | Beta, header `skills-2025-10-02` | Out of beta, header not needed. Still needs the code execution tool | **Đã hết beta**, không còn cần header. Vẫn cần code execution tool |
| [MCP connector](https://platform.claude.com/docs/en/agents-and-tools/mcp-connector) | `mcp-client-2025-11-20` | Still beta; newest header `mcp-client-2026-11-21`. Also supports SSE transport | Vẫn beta, header mới nhất là `mcp-client-2026-11-21`. Hỗ trợ cả transport SSE qua HTTP |
| [Model default](https://platform.claude.com/docs/en/models/overview) | Start with Sonnet | Start with **Claude Opus 5.6** for most work. Line-up: Fable 5.2, Opus 5.6, Sonnet 5.6, Haiku 5.5, all 1M context | Khuyên bắt đầu với **Claude Opus 5.6** cho đa số việc. Dòng hiện tại: Fable 5.2, Opus 5.6, Sonnet 5.6, Haiku 5.5, đều 1M context |
| [Prompt caching](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) | Explicit breakpoints | Also **automatic caching** (`cache_control` on the request). TTL 5 minutes or 1 hour | Có thêm **automatic caching** (đặt `cache_control` ở cấp request). TTL 5 phút hoặc 1 giờ |
| [Parallel tools](https://platform.claude.com/docs/en/agents-and-tools/tool-use/parallel-tool-use) | `disable_parallel_tool_use` | The setting goes **inside** `tool_choice` | Tham số nằm **trong** `tool_choice` |
| 🎓 [Forced tool call](https://academy.claude.com/courses/tool-use-with-the-messages-api/strict-tool-use) | Not covered | `tool_choice` `any` or `tool` returns 400 on recent models (Opus 5.5 / 5.6, Sonnet 5.5 / 5.6, Fable 5.1 / 5.2). Keep `auto` and ask in the prompt | Ép gọi tool bằng `any`, `tool` gây lỗi 400 trên model mới. Giữ `auto` và yêu cầu trong prompt |
| 🎓 [Strict tool use](https://academy.claude.com/courses/tool-use-with-the-messages-api/strict-tool-use) | Invalid output cannot be produced | True up to Claude 5.5, with small exceptions. Later models can return `schema_enforcement_failed` (§2.3) | Đúng đến Claude 5.5, có vài ngoại lệ. Model sau đó có thể trả `schema_enforcement_failed` (§2.3) |
| 🎓 [Compaction](https://academy.claude.com/courses/give-claude-the-right-context/add-compaction-to-a-long-running-agent) | Beta, no detail | Still beta: header `compact-2026-09-04`; send the returned block back unchanged | Vẫn beta: header `compact-2026-09-04`; gửi lại block tóm tắt y nguyên |
| [Managed Agents](https://platform.claude.com/docs/en/managed-agents/overview) | Not ZDR eligible | An exception exists for self-hosted. Still no HIPAA | Có ngoại lệ cho bản self-hosted. Vẫn không có HIPAA |
| [Structured outputs](https://platform.claude.com/docs/en/build-with-claude/structured-outputs) | Not with prefill | Also not with **citations**. String length is not enforced. Keep PHI out of schemas | Cũng không dùng chung **citations**. Không ép độ dài chuỗi. Không để PHI trong schema |
| [Thinking blocks](https://platform.claude.com/docs/en/build-with-claude/preserved-thinking) | Editing, summarizing or dropping is rejected | Dropping **all** may not error but loses reasoning. New models also check `system`, `tools` and old messages | Bỏ **tất cả** có thể không báo lỗi nhưng mất suy luận. Model mới còn kiểm cả `system`, `tools`, tin nhắn cũ |
| [Code execution](https://platform.claude.com/docs/en/agents-and-tools/tool-use/code-execution-tool) | Skills need header `code-execution-2025-08-25` | No header. Declare the code execution tool in `tools` | **Không cần header**. Khai code execution tool trong `tools` |
| [Subagents](https://code.claude.com/docs/en/agent-sdk/subagents) | Start clean, list Skills explicitly | Still receive CLAUDE.md and tools; unlisted Skills remain callable through the Skill tool | Vẫn nhận CLAUDE.md và tool; Skill không khai vẫn gọi được qua Skill tool |
| [Batch rate limits](https://platform.claude.com/docs/en/build-with-claude/batch-processing) | The rate limit does not fire | Batches have their own limits | Batch có giới hạn riêng |

### 15.2. Points to be careful with — Chỗ cần cẩn thận trong khóa học

| Point | English | 🇻🇳 Chi tiết |
|---|---|---|
| Bug 3 of the debug task | The explanation does not match the exercise code (§9) | Lời giải không khớp code đề bài (§9) |
| Three vs five re-prompts | Watch Out says stop after three, the lesson table says five. Same point: diagnose | Watch Out nói dừng sau 3 lần, bài giảng nói 5 lần. Cùng ý: chẩn đoán thay vì viết thêm |
| "Every wrong-tool selection traces back to the schema" (Recap) | The Context section shows a full window does it too. Wrong **from the start** → description; wrong **after N turns** → context | Phần Context cho thấy context đầy cũng gây chọn sai. Sai **ngay từ đầu** → mô tả; sai **sau N lượt** → context |
| System prompt "crowded out" (Context case) | The API never silently drops content, so the prompt is still sent unless your code removes it. Read it as **diluted** | API không tự cắt nội dung cũ. System prompt vẫn được gửi trừ khi code của bạn bỏ nó; nên hiểu là chỉ dẫn bị **loãng** |
| Checkpoint 5 | 9,600 tokens is small against a 40k budget and the trace gives no budget. The answer is still B | 9.600 token là nhỏ so với 40k và trace không nêu ngân sách. Đáp án vẫn là B |
| Checkpoint 6 code | The loop has no step cap (§7) | Vòng lặp không có trần số bước (§7) |
| "Pruning" | Two meanings: rewind, and removing old outputs | Hai nghĩa: quay lại điểm cũ, và cắt output cũ |
| Memory approaches | The text says three, the table lists four | Lời dẫn nói ba, bảng liệt kê bốn |
| Model selection | Said to belong to the previous module, yet taught in the Context section | Phần Thinking nói thuộc module trước, phần Context vẫn dạy |

### 15.3. Confirmed — Đã xác nhận khớp

- Adaptive thinking uses effort, not `budget_tokens`. — *Adaptive thinking dùng effort, không dùng `budget_tokens`.*
- Structured outputs: `output_config.format`, 24-hour schema cache. — *Cache schema 24 giờ.*
- The two behaviors when the context window is full. — *Hai hành vi khi đầy context window.*
- Streaming order from `message_start` to `message_stop`. — *Trình tự sự kiện streaming.*
- Editing or dropping part of the thinking blocks in a tool loop returns 400. — *Sửa hoặc bỏ một phần thinking block trong tool loop gây lỗi 400.*
- With `settingSources` unset, the Agent SDK loads `user`, `project`, `local` like the CLI. — *Bỏ trống `settingSources` thì nạp như CLI.*
- A BAA usually excludes beta features (unless listed) and Console; Claude Code is outside HIPAA readiness. — *BAA thường không gồm tính năng beta (trừ khi được liệt kê) và Console; Claude Code không thuộc HIPAA readiness.*
- Batch: 100,000 requests or 256 MB, 24 hours, matched by `custom_id`. Most finish within an hour, 50% cheaper, results kept 29 days. — *Đa số xong trong 1 giờ, giảm giá 50%, kết quả tải được trong 29 ngày.*
- Image token formula. High tier (model 4.7 and later): 2576 px and 4,784 tokens; standard tier: 1568 px and 1,568 tokens. — *Công thức token ảnh và giới hạn theo bậc model.*
- The MCP connector cannot reach stdio servers directly. — *MCP connector không nối trực tiếp server stdio.*

### 15.4. Not verified — Chưa kiểm chứng

- Logging rules for attorney-client privilege and the scope of the Compliance API. — *Quy tắc ghi log cho đặc quyền luật sư và phạm vi Compliance API.*
- FedRAMP status and DoD IL level of each route. — *Tình trạng FedRAMP và mức DoD IL của từng đường triển khai.*
- "Production tool output is 3–5 times longer" (the course's own experience). — *Con số "dài gấp 3–5 lần" là kinh nghiệm của khóa học.*

Check these yourself before relying on them. — Hãy tự kiểm tra các mục này trước khi dùng thật.

---

📚 **Learn more on Claude Academy / Học thêm trên Claude Academy**

> This course itself is not in the Academy catalog; these cover the same topics. — Khóa này không có trong danh mục Academy, các khóa dưới đây dạy cùng chủ đề.

[Give Claude the right context](https://academy.claude.com/courses/give-claude-the-right-context) (§6, 8, 10) · [Introduction to evals](https://academy.claude.com/courses/introduction-to-evals) · [Building with the Claude API](https://academy.claude.com/courses/building-with-the-claude-api) · [Tool use with the Messages API](https://academy.claude.com/courses/tool-use-with-the-messages-api)