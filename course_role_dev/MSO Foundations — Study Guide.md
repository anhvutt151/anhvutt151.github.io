# MSO Foundations — Study Guide (EN ⇄ VI)

> **Source / Nguồn:** [MSO Foundations · Anthropic Partner Academy](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/mso-foundations) · Claude Certified Developer – Foundations Prep Course · Module 1 · 57 min
> **Accessed / Ngày truy cập:** 31/12/2026. Model names and API parameters change over time.
> 🇻🇳 Tên model và tham số API thay đổi theo thời gian, hãy đối chiếu với platform.claude.com/docs.
> **Reviewed / Đã rà soát:** 31/12/2026, against the course screens and official docs. See [§12](#12-cross-check-with-official-docs--đối-chiếu-tài-liệu-chính-thức) for where they differ.
> 🇻🇳 Đã đối chiếu với các màn hình khóa học và tài liệu chính thức. Chỗ hai bên khác nhau nằm ở §12.
> **Course screens re-checked / Đọc lại màn hình khóa học:** 01/01/2027, all 9 screens. The official-docs comparison in §12 was not re-run.
> 🇻🇳 Đã đọc lại đủ 9 màn. Phần đối chiếu tài liệu chính thức ở §12 chưa kiểm tra lại.

**How to read this file:** English comes first and keeps the course's key terms and sentences (condensed). The 🇻🇳 line right after it is the Vietnamese translation and explanation.

🇻🇳 **Cách đọc:** Tiếng Anh đứng trước, giữ thuật ngữ và các câu then chốt của khóa học (đã cô đọng). Dòng 🇻🇳 ngay sau là bản dịch kèm giải thích.

**Legend / Chú thích**

- 📘 Course content / Nội dung của khóa học
- ➕ Added by the guide author, not part of the course / Phần tự soạn thêm, không thuộc khóa học

---

## 📑 Mục lục

1. [Overview — Tổng quan](#1-overview--tổng-quan)
2. [How LLMs behave — LLM hoạt động thế nào](#2-how-llms-behave--llm-hoạt-động-thế-nào)
3. [Models and reasoning modes — Model và chế độ suy luận](#3-models-and-reasoning-modes--model-và-chế-độ-suy-luận)
4. [Prompting modes — Các chế độ prompting](#4-prompting-modes--các-chế-độ-prompting)
5. [Technical substrate — Nền tảng kỹ thuật](#5-technical-substrate--nền-tảng-kỹ-thuật)
6. [Module quiz — Trắc nghiệm](#6-module-quiz--trắc-nghiệm)
7. [Exercise: predict the behavior — Bài tập dự đoán hành vi](#7-exercise-predict-the-behavior--bài-tập-dự-đoán-hành-vi)
8. [Recap and what comes next — Tóm tắt và bước tiếp theo](#8-recap-and-what-comes-next--tóm-tắt-và-bước-tiếp-theo)
9. [Cheat sheet — Ôn nhanh 1 trang](#9-cheat-sheet--ôn-nhanh-1-trang)
10. [Glossary and flashcards — Thuật ngữ và flashcard](#10-glossary-and-flashcards--thuật-ngữ-và-flashcard)
11. [Extra practice questions — Câu hỏi luyện thêm](#11-extra-practice-questions--câu-hỏi-luyện-thêm)
12. [Cross-check with official docs — Đối chiếu tài liệu chính thức](#12-cross-check-with-official-docs--đối-chiếu-tài-liệu-chính-thức)

---

## 1. Overview — Tổng quan

📘 *Before you write a line of code against Claude, it helps to know what the words mean.*

🇻🇳 Trước khi viết dòng code đầu tiên với Claude, bạn cần hiểu đúng các thuật ngữ.

- 📘 This module introduces the **model fundamentals** and **technical foundations** that the rest of the Developer course assumes you already have.
  - 🇻🇳 Module này giới thiệu **kiến thức cơ bản về model** và **nền tảng kỹ thuật**. Các module sau mặc định là bạn đã nắm chúng.

📘 **By the end of this module, you will be able to / Học xong bạn sẽ làm được**

| # | English | 🇻🇳 Tiếng Việt | Section |
|---|---|---|---|
| 1 | Explain what a token is, how the context window works as a fixed budget, why sampling makes outputs vary, and what non-determinism means for testing and evals | Giải thích token, context window như một ngân sách cố định, vì sao sampling làm output khác nhau, và tính không tất định ảnh hưởng thế nào đến test và eval | [§2](#2-how-llms-behave--llm-hoạt-động-thế-nào) |
| 2 | Describe the Claude model family and capability tiers, and distinguish choosing a model from enabling a reasoning mode such as extended thinking | Mô tả họ model Claude và các bậc năng lực, phân biệt việc chọn model với việc bật chế độ suy luận (ví dụ extended thinking) | [§3](#3-models-and-reasoning-modes--model-và-chế-độ-suy-luận) |
| 3 | Choose between zero-shot, one-shot and multi-shot, and weigh cost against quality when adding examples | Chọn zero-shot, one-shot hay multi-shot, cân giữa chi phí và chất lượng khi thêm ví dụ | [§4](#4-prompting-modes--các-chế-độ-prompting) |
| 4 | Describe how a developer accesses Claude: SDK vs. raw REST, synchronous vs. streaming, async patterns for high volume | Mô tả cách lập trình viên gọi Claude: SDK hay REST thuần, đồng bộ hay streaming, các mẫu bất đồng bộ cho khối lượng lớn | [§5](#5-technical-substrate--nền-tảng-kỹ-thuật) |

📘 **Screens and time / Số màn và thời lượng** (9 screens / màn)

| Screen / Màn | Content / Nội dung | Minutes / Phút |
|---|---|---|
| 1 | Orientation / Định hướng | 2 |
| 2 | How LLMs behave / Hành vi của LLM | 12 |
| 3 | Models and reasoning / Model và suy luận | 10 |
| 4 | Prompting modes / Chế độ prompting | 8 |
| 5 | Technical substrate / Nền tảng kỹ thuật | 12 |
| 6 | Module quiz / Trắc nghiệm | 5 |
| 7 | Exercise / Bài tập | 6 |
| 8 | Recap / Tóm tắt | 2 |
| 9 | Module complete / Hoàn thành | 2 |

➕ Screens 1–8 add up to the 57 minutes shown on the course page. / 🇻🇳 Tổng màn 1–8 đúng bằng 57 phút ghi trên trang.

➕ **Course map / Bản đồ khóa học**

```mermaid
flowchart LR
    A["1. How LLMs behave<br/>Hành vi của LLM"] --> B["2. Models and reasoning<br/>Model và suy luận"]
    B --> C["3. Prompting modes<br/>Chế độ prompting"]
    C --> D["4. Technical substrate<br/>Nền tảng kỹ thuật"]
    D --> E["Quiz + Exercise + Recap<br/>Kiểm tra và tóm tắt"]
```

---

## 2. How LLMs behave — LLM hoạt động thế nào

📘 Four ideas: **tokens, context window, sampling, non-determinism**.

🇻🇳 Bốn ý chính: token, cửa sổ ngữ cảnh, lấy mẫu và tính không tất định.

### 2.1. Tokens: the unit of input, output, and cost — Đơn vị của đầu vào, đầu ra và chi phí

- 📘 Claude does not read characters or words directly. **It reads tokens.**
  - 🇻🇳 Claude không đọc trực tiếp ký tự hay từ mà đọc **token** (mảnh văn bản do tokenizer cắt ra).
- 📘 The characters-per-token average depends on the model's **tokenizer** and differs between model generations. Treat any chars-per-token rule of thumb as model-dependent and confirm at build time.
  - 🇻🇳 Số ký tự trung bình trên một token tùy vào tokenizer của từng model và khác nhau giữa các thế hệ. Đừng dùng một công thức ước lượng cố định, hãy kiểm tra khi xây dựng.
- 📘 Everything the model processes is counted in tokens: **prompt, conversation history, tool definitions, tool results, and the generated response**.
  - 🇻🇳 Mọi thứ model xử lý đều tính bằng token: prompt, lịch sử hội thoại, định nghĩa tool, kết quả tool và cả câu trả lời.
- 📘 Tokens are the unit of both **pricing and budget**. When you estimate cost or whether an input fits, you count tokens, not words.
  - 🇻🇳 Token là đơn vị **tính tiền** và **tính ngân sách**. Muốn ước lượng chi phí hay xem input có vừa không thì đếm token, không đếm từ. Hãy tập thói quen "nghĩ bằng token".

### 2.2. The context window: a fixed budget — Cửa sổ ngữ cảnh: ngân sách cố định

- 📘 The context window is the total number of tokens the model can take in for **a single request**.
  - 🇻🇳 Context window là tổng số token model tiếp nhận được trong **một request**.
- 📘 It holds everything at once: system prompt, full conversation, injected documents, every tool result, **and the model output**.
  - 🇻🇳 Nó chứa đồng thời system prompt, toàn bộ hội thoại, tài liệu chèn vào, mọi kết quả tool **và cả output của model**.
- 📘 It is a fixed budget with **two distinct edge behaviors**:
  - 🇻🇳 Khi chạm giới hạn có **hai hành vi khác nhau**, cần phân biệt rõ:

| Case / Trường hợp | What happens (EN) | 🇻🇳 Chuyện gì xảy ra |
|---|---|---|
| Input already larger than the window / Input vốn đã vượt cửa sổ | Rejected with a **validation error before generation begins** | Bị từ chối với **lỗi validation trước khi sinh** bất kỳ nội dung nào |
| Input fits, ceiling reached during generation / Input vừa, nhưng chạm trần khi đang sinh | Current models **stop and return the output so far** with stop reason `model_context_window_exceeded`, no error | Model hiện tại **dừng và trả về phần đã sinh** với stop reason `model_context_window_exceeded`, không báo lỗi |

- 📘 Either way, keeping a long session running requires **your application to trim or summarize history** before each call.
  - 🇻🇳 Cả hai trường hợp, muốn phiên dài chạy được thì **ứng dụng phải tự cắt bớt hoặc tóm tắt lịch sử** trước mỗi lần gọi.
- 📘 In development the window rarely fills because test inputs are short. In production, longer inputs and more turns fill it faster. Module 2 covers this failure in detail.
  - 🇻🇳 Lúc dev input ngắn nên hiếm khi đầy. Lên production input dài và nhiều lượt nên đầy nhanh hơn. Module 2 sẽ đào sâu lỗi này.

➕ **Bổ sung từ tài liệu chính thức (không có trong bài giảng):**

- Input quá cỡ trả về HTTP **400 `invalid_request_error`** ("prompt is too long").
- Hành vi `model_context_window_exceeded` áp dụng cho model **Claude 4.5 trở lên**. Model cũ hơn trả validation error khi `input + max_tokens` vượt cửa sổ.
- Đừng nhầm với stop reason `max_tokens`: đó là chạm giới hạn output bạn đặt, không phải đầy context window.
- Ngoài việc ứng dụng tự cắt hoặc tóm tắt, API còn có **server-side compaction** (beta) tự tóm tắt phần hội thoại cũ.

```mermaid
flowchart TD
    R["Request"] --> Q1{"Input larger than window?<br/>Input lớn hơn cửa sổ?"}
    Q1 -- "Yes / Có" --> E["Validation error<br/>Lỗi trước khi sinh"]
    Q1 -- "No / Không" --> G["Generate<br/>Sinh output"]
    G --> Q2{"Ceiling reached?<br/>Chạm trần?"}
    Q2 -- "Yes / Có" --> T["Partial output<br/>model_context_window_exceeded"]
    Q2 -- "No / Không" --> OK["Response<br/>Câu trả lời"]
```

### 2.3. Sampling: why the same prompt can give different answers — Vì sao cùng prompt lại ra câu trả lời khác

- 📘 A language model does not pick one fixed next token. At each step it produces a **probability distribution** over possible next tokens and **samples** from it.
  - 🇻🇳 Model không chọn cứng một token kế tiếp. Ở mỗi bước nó tạo ra **phân phối xác suất** rồi **lấy mẫu** từ đó.
- 📘 **Temperature** shapes that distribution. Lower temperature concentrates probability on the most likely tokens, so output is **more repeatable**. Higher temperature spreads it out, so output is **more varied**.
  - 🇻🇳 `temperature` định hình phân phối. Thấp thì dồn xác suất vào token khả dĩ nhất, output **ổn định hơn**. Cao thì trải đều ra, output **đa dạng hơn**.
- 📘 Because the choice is sampled, the same prompt run twice can return different wording even when **both answers are correct**.
  - 🇻🇳 Vì là lấy mẫu nên chạy cùng prompt hai lần có thể ra câu chữ khác nhau dù **cả hai đều đúng**. Đây là đặc tính, không phải lỗi.
- ⚠️ 📘 **Sampling controls are model-dependent.** The newest Claude models do not accept non-default sampling parameters: setting `temperature`, `top_p` or `top_k` returns a **400 error**. Steer them through prompting instead.
  - 🇻🇳 **Tham số sampling tùy model.** Các model Claude mới nhất không nhận giá trị khác mặc định: đặt `temperature`, `top_p`, `top_k` sẽ bị **lỗi 400**. Với các model này, hãy điều khiển hành vi bằng prompt.
- 📘 Where temperature is accepted, **temperature 0 does not guarantee identical outputs**. Confirm parameter support in the API reference.
  - 🇻🇳 Ngay cả khi model nhận temperature, **đặt 0 cũng không đảm bảo output giống hệt nhau**. Hãy kiểm tra API reference.

### 2.4. Non-determinism: what it means for testing and evals — Tính không tất định và việc kiểm thử

- 📘 Primary consequence of sampling: **identical inputs do not guarantee identical outputs.**
  - 🇻🇳 Hệ quả chính của sampling: **input giống nhau không đảm bảo output giống nhau**.
- 📘 A test asserting the **exact text** of a response will be inconsistent, because the same correct answer can be phrased many ways.
  - 🇻🇳 Test so khớp **nguyên văn** câu trả lời sẽ lúc đạt lúc trượt, vì một đáp án đúng có nhiều cách diễn đạt.
- 📘 Instead, **assert on the property that must hold**: a required field is present, a value is in range, the structure parses.
  - 🇻🇳 Thay vào đó, **kiểm tra thuộc tính bắt buộc phải đúng**: có đủ trường, giá trị nằm trong khoảng, cấu trúc parse được.
- 📘 To judge **meaning** rather than structure, use an **eval with a model-graded judge** (a model judges the response against a rubric).
  - 🇻🇳 Muốn đánh giá **ý nghĩa** thay vì cấu trúc thì dùng **eval có model chấm điểm**: một model chấm câu trả lời theo tiêu chí (rubric).
- 📘 This is why the course treats **evals as the standard** for knowing a feature is correct. Module 3 builds that capability.
  - 🇻🇳 Vì vậy khóa học coi **eval là chuẩn** để biết tính năng có đúng hay không. Khóa nói Module 3 sẽ xây dựng kỹ năng này.
  - ➕ Màn hình lộ trình cuối module lại liệt kê "Evals" ở Module 4. Có thể Module 3 giới thiệu và Module 4 đào sâu, nhưng khóa không nói rõ.

---

## 3. Models and reasoning modes — Model và chế độ suy luận

### 3.1. The model family — Họ model

📘 Claude currently spans four tiers: **Fable, Opus, Sonnet, Haiku**. Each is a different trade-off across **cost, latency, and capability**.

🇻🇳 Claude hiện có bốn bậc: Fable, Opus, Sonnet, Haiku. Mỗi bậc đánh đổi khác nhau giữa **chi phí, độ trễ và năng lực**.

| Model | English | 🇻🇳 Khi nào dùng |
|---|---|---|
| **Fable** | Most capable tier, for the most demanding reasoning, coding and agentic work where maximum intelligence is the priority | Mạnh nhất: suy luận, code, tác vụ agent khó nhất, khi ưu tiên tối đa là trí tuệ |
| **Opus** | Demanding work above the Sonnet envelope | Việc nặng, vượt quá khả năng của Sonnet |
| **Sonnet** | Balanced **default** for most production workloads | Lựa chọn **mặc định** cân bằng cho đa số hệ thống production |
| **Haiku** | Built for speed and cost efficiency on tasks within its capability | Nhanh và rẻ, cho việc nằm trong khả năng của nó |

📘 **The practical default / Quy tắc thực hành**

- 📘 **Start with Sonnet.**
  - 🇻🇳 Bắt đầu với Sonnet.
- 📘 Move **up** a tier only when an eval shows the current tier missing your quality bar.
  - 🇻🇳 Chỉ **lên** bậc khi eval cho thấy bậc hiện tại không đạt ngưỡng chất lượng.
- 📘 Move **down** to Haiku only when an eval shows the quality drop is acceptable.
  - 🇻🇳 Chỉ **xuống** Haiku khi eval cho thấy mức giảm chất lượng chấp nhận được.
- 📘 Confirm the current lineup and model identifiers at platform.claude.com/docs.
  - 🇻🇳 Kiểm tra danh sách và mã model hiện hành trên tài liệu chính thức.

➕ ⚠️ **Tài liệu hiện hành khuyến nghị khác:** docs (31/12/2026) nói đa số workload nên bắt đầu với **Claude Opus 5.6**, không phải Sonnet. Câu hỏi theo khóa học thì trả lời **Sonnet**. Khi làm dự án thật thì theo docs và eval của bạn. Xem [§12](#12-cross-check-with-official-docs--đối-chiếu-tài-liệu-chính-thức).

### 3.2. Reasoning modes — Chế độ suy luận

- 📘 **Which model to run** is one decision. **Whether the model reasons before answering** is a separate decision you make **per call**.
  - 🇻🇳 **Chạy model nào** là một quyết định. **Model có suy luận trước khi trả lời không** là quyết định riêng, đặt theo **từng lần gọi**.
- 📘 On current models the mode is **adaptive thinking**: the model decides when and how much to think, and you tune depth with an **effort** setting rather than a fixed token budget.
  - 🇻🇳 Ở model hiện tại, chế độ này là **adaptive thinking**: model tự quyết định khi nào và nghĩ bao nhiêu, bạn chỉnh độ sâu bằng tham số **effort**.
- 📘 The older `budget_tokens` control is **deprecated** and returns a **400 error** on the newest model generations.
  - 🇻🇳 Tham số cũ `budget_tokens` đã **lỗi thời** và bị **lỗi 400** trên các thế hệ mới nhất.
- 📘 On the newest models, **thinking content is omitted** from responses by default. Request **summarized display** when you need to show it.
  - 🇻🇳 Trên model mới nhất, mặc định **không trả về nội dung suy nghĩ**. Cần hiển thị thì yêu cầu chế độ **tóm tắt (summarized)**.
- 📘 Reasoning **earns its cost on hard, multi-step problems** and is **wasted on lookups and classification**.
  - 🇻🇳 Suy luận **đáng tiền với bài khó, nhiều bước**, còn **lãng phí với tra cứu và phân loại**.
- 📘 Per-model defaults differ: some of the newest models think adaptively by default or always. Confirm for your model.
  - 🇻🇳 Mặc định khác nhau theo model: một số model mới nhất bật sẵn hoặc luôn luôn suy nghĩ. Hãy kiểm tra cho model bạn dùng.

➕ **Extended và adaptive thinking không phải là một:**

| | Extended thinking | Adaptive thinking |
|---|---|---|
| Cách đặt trong API | `thinking.type: "enabled"` + `budget_tokens` | `thinking.type: "adaptive"` + effort |
| Ai quyết định nghĩ bao nhiêu | Bạn đặt ngân sách token cố định | Model tự quyết, effort điều chỉnh độ sâu |
| Trạng thái | Cũ, đã deprecated hoặc bị từ chối trên model mới | Cách hiện hành |

Phần mục tiêu, lộ trình và quiz của khóa vẫn dùng cụm *extended thinking* theo nghĩa rộng là "chế độ suy luận". Gặp Q2 thì hiểu theo nghĩa đó.

### 3.3. How the two work together — Hai lựa chọn kết hợp thế nào

- 📘 Model choice and reasoning mode are **independent** and **composable**.
  - 🇻🇳 Chọn model và chế độ suy luận **độc lập** và **kết hợp được** với nhau.

| Combination / Kết hợp | English | 🇻🇳 Kết quả |
|---|---|---|
| Capable model, reasoning off | Fast and direct | Nhanh và trực tiếp |
| Smaller model, reasoning on | Spends more tokens to think | Tốn thêm token để suy nghĩ |
| Capable model, higher effort | For the most demanding tasks | Cho việc khó nhất |

➕ ⚠️ Theo docs hiện hành, **không tắt được thinking** trên Fable 5.2, Opus 5.6 và Sonnet 5.6 (gửi `disabled` sẽ lỗi 400). Haiku 5.5 tắt được ở effort `high` trở xuống. Vì vậy dòng "Capable model, reasoning off" chỉ còn đúng với một số model cũ hơn. Trên model mới, giảm **effort** để nhanh và rẻ hơn.

- 📘 Module 2 teaches enabling reasoning and handling **thinking blocks**. Module 4 covers choosing a model against cost, latency and quality.
  - 🇻🇳 Module 2 dạy cách bật suy luận và xử lý **thinking block**. Module 4 bàn việc chọn model theo chi phí, độ trễ, chất lượng.

```mermaid
flowchart TD
    T["Task / Tác vụ"] --> M["Lever 1: Which model?<br/>Chọn model"]
    T --> R["Lever 2: Reason first? Effort?<br/>Suy luận và mức effort, theo từng lần gọi"]
    M --> C["Combine and verify with evals<br/>Kết hợp và kiểm chứng bằng eval"]
    R --> C
```

---

## 4. Prompting modes — Các chế độ prompting

### 4.1. The three modes — Ba chế độ

📘 Separate from how you **word** a prompt is **how many worked examples** you put inside it.

🇻🇳 Ngoài cách **diễn đạt** prompt, còn một lựa chọn riêng: đưa vào **bao nhiêu ví dụ mẫu**.

| Mode | English | 🇻🇳 Tiếng Việt |
|---|---|---|
| **Zero-shot** | Instruction only, no examples: describe the task and ask for the result | Chỉ có chỉ dẫn, không ví dụ: mô tả việc cần làm rồi yêu cầu kết quả |
| **One-shot** | One example of input paired with desired output | Một ví dụ gồm input và output mong muốn |
| **Multi-shot** (few-shot) | Several such examples | Nhiều ví dụ như vậy |

- ⚠️ 📘 Examples are **not training data**. They sit in the prompt and show the **exact shape** of the answer you want, which a description alone often fails to pin down.
  - 🇻🇳 Ví dụ **không phải dữ liệu huấn luyện**, model không "học" vĩnh viễn từ chúng. Chúng nằm trong prompt và cho thấy **chính xác hình dạng** câu trả lời, điều mà mô tả bằng lời thường không làm được.

### 4.2. Cost and quality trade-off — Đánh đổi chi phí và chất lượng

- 📘 Each example **costs tokens on every call** and consumes context budget.
  - 🇻🇳 Mỗi ví dụ **tốn token ở mọi lần gọi** và chiếm chỗ trong context window.
- 📘 Use **zero-shot** when the task is simple and the output shape is obvious.
  - 🇻🇳 Dùng zero-shot khi việc đơn giản và dạng output hiển nhiên.
- 📘 Move to **one-shot or multi-shot** when the output has a specific **structure, casing, or edge case** that a description keeps missing.
  - 🇻🇳 Chuyển sang one-shot hoặc multi-shot khi output có **cấu trúc, kiểu viết hoa hay trường hợp biên** cụ thể mà mô tả mãi vẫn sai.
- 📘 One or two correct examples usually fix the issue faster than another paragraph of instructions.
  - 🇻🇳 Một hai ví dụ đúng thường sửa lỗi nhanh hơn thêm cả đoạn chỉ dẫn.
- 📘 Discipline: **add the smallest amount of prompt that produces a reliable result.**
  - 🇻🇳 Nguyên tắc: **chỉ thêm vào prompt lượng ít nhất đủ cho kết quả đáng tin cậy**.

### 4.3. Mode choice interacts with model choice — Chế độ prompting liên quan đến việc chọn model

- 📘 A more capable model often succeeds zero-shot where a smaller model needs a few examples, so **adding examples can let a cheaper model do the job**.
  - 🇻🇳 Model mạnh thường làm được zero-shot, model nhỏ cần vài ví dụ. Vì thế **thêm ví dụ có thể giúp model rẻ hơn làm được việc**.
- 📘 The two decisions are worth making **together**: try the **simplest model and fewest examples** that meet your eval. Add capability or examples only where the eval says you need them.
  - 🇻🇳 Nên quyết định hai việc này **cùng lúc**: thử **model đơn giản nhất và ít ví dụ nhất** mà vẫn đạt eval. Chỉ tăng khi eval chỉ ra là cần.

```mermaid
flowchart TD
    S["Try zero-shot<br/>Thử zero-shot"] --> Q{"Passes eval?<br/>Đạt eval?"}
    Q -- "Yes / Có" --> K["Keep it<br/>Giữ nguyên"]
    Q -- "No, wrong shape / Sai cấu trúc" --> O["Add 1 example<br/>Thêm 1 ví dụ"]
    O --> Q2{"Passes?<br/>Đạt?"}
    Q2 -- "Yes / Có" --> K
    Q2 -- "No / Không" --> F["Add a few more<br/>Thêm vài ví dụ"]
```

---

## 5. Technical substrate — Nền tảng kỹ thuật

### 5.1. SDK vs. raw REST — Dùng SDK hay gọi REST trực tiếp

- 📘 At its core, Claude is reached over an **HTTP REST API**: send a request to an endpoint with your **API key** and a **JSON body**, read a JSON response back.
  - 🇻🇳 Bản chất là gọi **HTTP REST API**: gửi request kèm **API key** và **JSON body** tới endpoint, nhận lại JSON.
- 📘 You can use any HTTP client. More commonly you use an **official SDK** (Python, TypeScript, and others), a **thin convenience layer over the same REST API**.
  - 🇻🇳 Có thể dùng bất kỳ HTTP client nào. Phổ biến hơn là **SDK chính thức** (Python, TypeScript...), một **lớp tiện ích mỏng trên chính REST API đó**.
- 📘 The SDK handles **authentication, request construction, retries, and response parsing**.
  - 🇻🇳 SDK lo **xác thực, dựng request, thử lại (retry) và phân tích response**, giúp bớt code lặp.
- 📘 SDK and raw REST reach **the same API and the same model**. Module 2 builds against the SDK and the **Messages API**.
  - 🇻🇳 SDK và REST thuần gọi **cùng API, cùng model**. Module 2 làm việc với SDK và **Messages API**.

### 5.2. Synchronous, streaming, real-time — Đồng bộ, streaming, thời gian thực

| Pattern | English | 🇻🇳 Tiếng Việt |
|---|---|---|
| **Synchronous** | Send, wait for the complete response in one piece, then act. Fine for short responses and backend jobs with no one waiting | Gửi rồi chờ trọn câu trả lời mới xử lý. Hợp với câu trả lời ngắn, job backend không ai chờ |
| **Streaming** | Response arrives in pieces as generated; output appears immediately; your code reassembles the final message. Use when responses are long or a user is watching | Nhận từng phần ngay khi model sinh ra, không phải chờ màn hình trống; code tự ghép lại. Dùng khi trả lời dài hoặc người dùng đang xem |

- 📘 Claude streams over the same HTTP connection using **server-sent events (SSE)**. Module 2 covers consuming a stream safely and recovering from interruption.
  - 🇻🇳 Streaming đi trên cùng kết nối HTTP bằng **server-sent events (SSE)**. Module 2 dạy cách đọc stream an toàn và phục hồi khi bị ngắt.

### 5.3. Async patterns for high-volume work — Mẫu bất đồng bộ cho khối lượng lớn

📘 Two patterns that **solve different problems**.

🇻🇳 Hai mẫu **giải quyết hai bài toán khác nhau**, đừng nhầm.

| | **Async client (async/await)** | **Message Batches API** |
|---|---|---|
| Purpose | Concurrency without blocking | Bulk offline workloads |
| 🇻🇳 Mục đích | Chạy đồng thời, không chặn luồng | Xử lý hàng loạt ngoại tuyến |
| How | Python: `AsyncAnthropic`. TypeScript: the standard `Anthropic` client is Promise-based, just `await`; no separate async class | Submit many requests in one call, get an identifier, **poll** for completion |
| 🇻🇳 Cách làm | Python dùng `AsyncAnthropic`. TypeScript dùng client thường, chỉ cần `await`, không có lớp async riêng | Gửi nhiều request trong một lần gọi, nhận ID, **hỏi định kỳ** đến khi xong |
| Timing | Still returns in **real time** | Up to **24 hours** |
| 🇻🇳 Thời gian | Vẫn trả kết quả theo **thời gian thực** | Có thể mất tới **24 giờ** |
| Cost | The course mentions no discount | **Lower per-token cost** |
| 🇻🇳 Chi phí | Khóa không đề cập việc giảm giá | **Giá mỗi token rẻ hơn** |
| Fits | App must handle other work while waiting | Offline pipelines, eval runs, bulk jobs with no user waiting |
| 🇻🇳 Phù hợp | App cần làm việc khác trong lúc chờ | Pipeline offline, chạy eval, job lớn không ai chờ |

➕ **Số liệu từ tài liệu chính thức (31/12/2026):**

- Batch được tính **50% giá chuẩn**.
- Đa số batch xong **trong vòng 1 giờ**. Batch chưa xử lý xong sau 24 giờ sẽ hết hạn, nên 24 giờ là mức trần, không phải thời gian điển hình.
- Giới hạn mỗi batch: **100.000 request hoặc 256 MB**. Kết quả tải được trong **29 ngày**.

```mermaid
flowchart TD
    A{"Is a user waiting?<br/>Có người đang chờ?"}
    A -- "Yes / Có" --> B{"Long response or user watching?<br/>Trả lời dài hoặc đang xem?"}
    B -- "Yes / Có" --> S["Streaming"]
    B -- "No / Không" --> Y["Synchronous / Đồng bộ"]
    A -- "No / Không" --> C{"Bulk, offline, can wait up to 24h?<br/>Hàng loạt, chờ được tới 24 giờ?"}
    C -- "Yes / Có" --> D["Message Batches API"]
    C -- "No / Không" --> Y
    N["Need concurrency? Add async/await<br/>Cần chạy đồng thời? Dùng async/await"]
```

---

## 6. Module quiz — Trắc nghiệm

📘 Passing requires **4/4**. / 🇻🇳 Cần đúng cả **4/4** mới đạt. Hãy tự trả lời trước khi mở đáp án.

➕ The 01/01/2027 re-check did not submit the quiz, and the 4/4 rule was not visible before submitting. / 🇻🇳 Lần đọc lại không nộp quiz, và trước khi nộp thì không thấy quy định 4/4 trên màn hình.

📘 The quiz and the exercise (§7) can be skipped for now, but the course asks you to come back to them before the cumulative task. The completion screen counts them as **2 checkpoints**.

🇻🇳 Quiz và bài tập (§7) có thể tạm bỏ qua, nhưng khóa học yêu cầu quay lại làm trước bài tổng hợp (cumulative task). Màn hoàn thành tính hai bài này là **2 checkpoint**.

### Q1

📘 A teammate says two identical prompts must return identical text. What is the most accurate response?

🇻🇳 Đồng nghiệp nói hai prompt giống hệt phải trả về văn bản giống hệt. Phản hồi nào chính xác nhất?

- A. That is true, the model is deterministic. — Đúng, model là tất định.
- B. Not necessarily: the model samples each next token from a probability distribution, so wording can vary even when both answers are correct. — Chưa chắc: model lấy mẫu từng token từ phân phối xác suất nên câu chữ có thể khác dù đều đúng.
- C. Only true if streaming is off. — Chỉ đúng khi tắt streaming.
- D. Only true on the largest model. — Chỉ đúng với model lớn nhất.

<details><summary>Answer / Đáp án</summary>

**B.** Sampling makes generation non-deterministic, so tests assert on properties and meaning rather than exact text.

🇻🇳 Sampling khiến việc sinh văn bản không tất định, nên test phải kiểm tra thuộc tính và ý nghĩa, không so nguyên văn.

</details>

### Q2

📘 Which statement best separates model choice from reasoning mode?

🇻🇳 Câu nào phân biệt đúng nhất việc chọn model và chế độ suy luận?

- A. They are the same setting. — Cùng một cài đặt.
- B. Extended thinking is a different model. — Extended thinking là một model khác.
- C. Model choice picks which family member runs; extended thinking is a per-call setting that any supporting model can run with on or off. — Chọn model là chọn thành viên trong họ; extended thinking là cài đặt theo từng lần gọi, model hỗ trợ có thể bật hoặc tắt.
- D. Reasoning mode is fixed per account. — Chế độ suy luận cố định theo tài khoản.

<details><summary>Answer / Đáp án</summary>

**C.** The two levers are independent but can work together.

🇻🇳 Hai "cần gạt" độc lập nhưng phối hợp được.

➕ Đoạn "bật hoặc tắt được" trong C không còn đúng với mọi model: Fable 5.2, Opus 5.6, Sonnet 5.6 luôn bật thinking. C vẫn là đáp án của khóa và là lựa chọn đúng nhất trong bốn câu.

</details>

### Q3

📘 A short, well-specified classification task returns the right answer zero-shot. What does adding three examples most likely do?

🇻🇳 Một tác vụ phân loại ngắn, mô tả rõ, đã đúng với zero-shot. Thêm ba ví dụ nhiều khả năng sẽ gây ra gì?

- A. Improves accuracy substantially. — Tăng độ chính xác đáng kể.
- B. Adds token cost on every call for little or no gain. — Tốn thêm token mỗi lần gọi mà lợi ích rất ít hoặc không có.
- C. Changes the model being used. — Đổi model đang dùng.
- D. Disables sampling. — Tắt sampling.

<details><summary>Answer / Đáp án</summary>

**B.** Add examples when the output shape is wrong, not when zero-shot already works.

🇻🇳 Chỉ thêm ví dụ khi output sai dạng, không thêm khi zero-shot đã ổn.

</details>

### Q4

📘 You must process thousands of inputs offline at the lowest cost. Which shape fits?

🇻🇳 Cần xử lý hàng nghìn input ngoại tuyến với chi phí thấp nhất. Dạng request nào phù hợp?

- A. Synchronous calls in a loop. — Gọi đồng bộ trong vòng lặp.
- B. Streaming.
- C. Batch submission with polling. — Gửi batch rồi hỏi định kỳ.
- D. A larger context window. — Context window lớn hơn.

<details><summary>Answer / Đáp án</summary>

**C.** Batch trades latency for a lower per-token cost and avoids the rate limits a synchronous loop hits.

🇻🇳 Batch đánh đổi độ trễ lấy giá token rẻ hơn, và tránh rate limit mà vòng lặp đồng bộ sẽ đụng.

</details>

---

## 7. Exercise: predict the behavior — Bài tập dự đoán hành vi

📘 Four scenarios, one per foundation. Pick the answer that predicts the behavior **and** gives the reason. **3/4** earns partial credit.

🇻🇳 Bốn tình huống, mỗi cái ứng với một nền tảng. Chọn đáp án đoán đúng hành vi **và** nêu đúng lý do. Đúng **3/4** được tính đạt một phần.

### Scenario 1 — Sampling

📘 A classification task run at temperature 0 versus a high temperature. How do outputs differ across repeated runs?

🇻🇳 Phân loại chạy ở temperature 0 so với temperature cao. Qua nhiều lần chạy, output khác nhau thế nào?

- A. Low temperature repeats the same label far more consistently, but determinism is never guaranteed, even at 0. High temperature lets wording and even the label vary. A classifier wants low. — Thấp thì nhãn ổn định hơn nhiều nhưng không bao giờ đảm bảo tuyệt đối, kể cả ở 0. Cao thì câu chữ và cả nhãn có thể đổi. Phân loại nên dùng thấp.
- B. Both are identical every run; temperature only affects length. — Giống hệt nhau; temperature chỉ ảnh hưởng độ dài.
- C. High temperature is more accurate because it considers more correct answers. — Cao thì chính xác hơn vì xét nhiều đáp án đúng hơn.
- D. Temperature has no effect on classification. — Temperature không ảnh hưởng đến phân loại.

<details><summary>Answer / Đáp án</summary>

**A.** Temperature shapes the distribution; it does not fix or disable output. On the newest models, omit sampling parameters (non-default values error) and manage repeatability through **prompt design**.

🇻🇳 Temperature chỉ định hình phân phối, không "khóa" output. Với model mới nhất thì bỏ hẳn tham số sampling (đặt giá trị khác mặc định sẽ lỗi) và quản lý tính ổn định bằng **thiết kế prompt**.

</details>

### Scenario 2 — Prompting mode

📘 A zero-shot prompt keeps returning the wrong structure. What changes if you switch to multi-shot?

🇻🇳 Prompt zero-shot cứ trả sai cấu trúc. Chuyển sang multi-shot thì sao?

- A. It retrains the model, so the change is permanent. — Huấn luyện lại model, thay đổi vĩnh viễn.
- B. Two or three correct input–output examples show the exact structure, usually fixing what more instructions did not; costs extra tokens per call, so use the fewest needed. — Hai ba ví dụ đúng cho thấy cấu trúc chính xác, thường sửa được điều mà thêm chỉ dẫn không sửa được; tốn thêm token mỗi lần gọi nên dùng ít nhất có thể.
- C. It won't help; only raising temperature changes shape. — Không giúp được; chỉ tăng temperature mới đổi dạng.
- D. It lowers token cost because responses get shorter. — Giảm chi phí vì câu trả lời ngắn hơn.

<details><summary>Answer / Đáp án</summary>

**B.** Examples are not training and do not lower cost. They demonstrate the shape and add tokens on every call.

🇻🇳 Ví dụ không phải huấn luyện và không làm giảm chi phí. Chúng minh họa dạng output và cộng thêm token mỗi lần gọi.

</details>

### Scenario 3 — Request shape

📘 A pipeline must process 50,000 documents overnight with no user waiting. Which request shape fits, and why?

🇻🇳 Pipeline cần xử lý 50.000 tài liệu qua đêm, không ai chờ. Dạng request nào và vì sao?

- A. A synchronous loop: simplest, no batch overhead. — Vòng lặp đồng bộ: đơn giản nhất, không mất công tạo batch.
- B. Streaming: the pipeline starts processing each document sooner. — Streaming: bắt đầu xử lý từng tài liệu sớm hơn.
- C. Batch: submit and poll, accept longer latency for a lower per-token cost. A sync loop hits rate limits and ties up the app; streaming buys nothing. — Batch: gửi rồi hỏi định kỳ, chấp nhận trễ để được rẻ hơn. Vòng lặp đồng bộ đụng rate limit và giữ chân ứng dụng; streaming không có ích.
- D. A larger context window: put all 50,000 in one request. — Cửa sổ lớn hơn: nhét cả 50.000 vào một request.

<details><summary>Answer / Đáp án</summary>

**C.** Match the request shape to **whether a user is waiting**. With no one watching and tens of thousands of inputs, the **Message Batches API** fits. Streaming only helps when someone watches the output arrive.

🇻🇳 Chọn dạng request theo câu hỏi **"có người đang chờ không?"**. Không ai xem và có hàng chục nghìn input thì dùng **Message Batches API**. Streaming chỉ có ích khi có người xem output hiện dần.

</details>

### Scenario 4 — Context budget

📘 A long multi-turn agent session keeps filling its context window. Predict the symptoms and name the budget at fault.

🇻🇳 Phiên agent nhiều lượt làm context window ngày càng đầy. Triệu chứng là gì, ngân sách nào gây ra?

- A. The model silently drops the oldest turns, no error. — Model âm thầm bỏ lượt cũ nhất, không báo lỗi.
- B. The context window is a fixed token budget. Oversized input errors before generation; hitting the ceiling mid-generation returns truncated output with `model_context_window_exceeded`. It passed testing but fails once inputs grow, so the app must trim or summarize. — Context window là ngân sách token cố định. Input quá cỡ bị lỗi trước khi sinh; chạm trần giữa chừng thì output bị cắt kèm `model_context_window_exceeded`. Test thì ổn nhưng hỏng khi input lớn dần, nên app phải cắt hoặc tóm tắt.
- C. Slower sampling; lower the temperature as the session grows. — Sampling chậm đi; cần giảm temperature.
- D. No fixed budget; the window expands automatically. — Không có ngân sách cố định; cửa sổ tự giãn.

<details><summary>Answer / Đáp án</summary>

**B.** ⚠️ The oldest content is **never silently dropped**. Managing history is the application's job.

🇻🇳 Nội dung cũ **không bao giờ bị âm thầm xóa**. Quản lý lịch sử là việc của ứng dụng.

</details>

---

## 8. Recap and what comes next — Tóm tắt và bước tiếp theo

### 8.1. Five takeaways — Năm điều cần nhớ

1. 📘 **Tokens are the unit of input, output, and cost.** Think and budget in tokens, not words.
   - 🇻🇳 Token là đơn vị của đầu vào, đầu ra và chi phí. Tính toán theo token, không theo từ.
2. 📘 **The context window is a fixed token budget holding the whole request.** Oversized input errors before generation; hitting the ceiling mid-generation returns truncated output with `model_context_window_exceeded`. Managing history is the application's job.
   - 🇻🇳 Context window là ngân sách cố định chứa toàn bộ request. Input quá cỡ thì lỗi trước khi sinh; chạm trần giữa chừng thì output bị cắt kèm `model_context_window_exceeded`. Ứng dụng phải quản lý lịch sử.
3. 📘 **Sampling makes generation non-deterministic.** Testing on exact text is unreliable; evals are built for this.
   - 🇻🇳 Sampling làm output không tất định. So khớp nguyên văn không đáng tin; eval sinh ra cho việc này.
4. 📘 **Model choice and reasoning mode are separate, composable levers.** Pick the smallest model and the simplest reasoning and prompting that meet your eval, and add capability only where the eval says you need it.
   - 🇻🇳 Chọn model và chế độ suy luận là hai cần gạt riêng, kết hợp được. Chọn model nhỏ nhất, suy luận và prompt đơn giản nhất mà vẫn đạt eval, chỉ thêm năng lực khi eval cho thấy cần.
   - ➕ Câu này không mâu thuẫn với "start with Sonnet" ở §3.1: khóa học bắt đầu từ Sonnet, rồi dùng eval để quyết định xuống Haiku hay lên bậc cao hơn, và đích đến là model nhỏ nhất vẫn đạt.
5. 📘 **A developer reaches Claude over a REST API, usually through an SDK.** Choose synchronous, streaming, async/await, or batch based on whether a user is waiting and whether work is real-time or bulk offline.
   - 🇻🇳 Gọi Claude qua REST API, thường thông qua SDK. Chọn đồng bộ, streaming, async/await hay batch tùy việc có ai đang chờ, và là thời gian thực hay hàng loạt ngoại tuyến.

### 8.2. Developer path — Lộ trình học

| Module | English | 🇻🇳 Nội dung |
|---|---|---|
| **M1** (you are here) | MSO Foundations: tokens, context, sampling, model tiers, prompting modes, technical substrate | Các nền tảng trong file này |
| **M2** | Production-Grade Prompting, Agents & Tool-use: prompting craft, extended thinking, tool schemas, streaming, context engineering, agent construction | Kỹ thuật prompt, suy luận mở rộng, schema tool, streaming, quản lý ngữ cảnh, xây agent |
| **M3** | Claude Code, MCP & Integration: permission modes, durable project context, plugin packaging, MCP without leaking credentials | Chế độ quyền, ngữ cảnh dự án lâu dài, đóng gói plugin, tích hợp MCP không lộ thông tin xác thực |
| **M4** | Production Engineering, Evals, and Security: evals, tracing, failure handling, cost and orchestration budgets, security boundaries | Eval, tracing, xử lý lỗi, ngân sách chi phí và điều phối, ranh giới bảo mật |
| **M5** | Accelerators and IP Contribution: package accelerators, verifiable contributions, deployment platforms, trust boundaries | Đóng gói accelerator, đóng góp kiểm chứng được, chọn nền tảng triển khai, đánh dấu ranh giới tin cậy |

📘 **Sources listed by the course / Nguồn khóa học dẫn:** Claude 101, Building with the Claude API, AI Fluency: Framework & Foundations (Skilljar), platform.claude.com/docs.

📘 **Disclaimer / Lưu ý:** Educational content, not professional advice. It may contain errors or be outdated; verify on Anthropic's website or docs. Examples and scenarios are illustrative and often fictitious. If the course conflicts with Anthropic's terms, policies or documentation, those control.

🇻🇳 Đây là nội dung giáo dục, không phải tư vấn chuyên môn. Có thể có sai sót hoặc lỗi thời; hãy xác minh trên trang và tài liệu của Anthropic. Ví dụ và tình huống chỉ mang tính minh họa, thường là hư cấu. Nếu mâu thuẫn thì điều khoản, chính sách và tài liệu chính thức được ưu tiên.

📘 A company or product named in the course implies no endorsement or affiliation in either direction. Your use of Anthropic products is governed by Anthropic's terms, policies and documentation.

🇻🇳 Việc khóa học nhắc tên công ty hay sản phẩm không có nghĩa là hai bên bảo chứng hay liên kết với nhau. Việc bạn dùng sản phẩm Anthropic tuân theo điều khoản, chính sách và tài liệu của Anthropic.

---

## 9. Cheat sheet — Ôn nhanh 1 trang

➕ Phần tổng hợp từ nội dung khóa học.

| If you see / Nếu gặp | Think / Nghĩ ngay |
|---|---|
| Cost, size, "does it fit?" / Chi phí, kích thước | Count **tokens** / Đếm token |
| Input > window | **Validation error** before generation / Lỗi trước khi sinh |
| Ceiling hit mid-generation / Chạm trần giữa chừng | Truncated, `model_context_window_exceeded` |
| Long session fails only in production / Phiên dài chỉ lỗi ở production | **Trim or summarize** history / Cắt hoặc tóm tắt |
| Same prompt, different text / Cùng prompt, khác chữ | **Sampling**, normal / Bình thường |
| `temperature = 0` | More repeatable, **not guaranteed** / Ổn định hơn, không đảm bảo |
| `temperature`, `top_p`, `top_k` on newest models | **400 error**, steer by prompt / Lỗi 400, dùng prompt |
| `budget_tokens` | **Deprecated**, use effort / Lỗi thời, dùng effort |
| Testing LLM output / Kiểm thử output | Assert **properties**; model-graded **eval** for meaning / Kiểm thuộc tính, eval cho ý nghĩa |
| Default model / Model mặc định | **Sonnet**, change tier only on eval evidence / Đổi bậc khi eval chứng minh |
| Lookup, classification / Tra cứu, phân loại | No need for heavy reasoning / Không cần suy luận sâu |
| Hard multi-step problem / Bài khó nhiều bước | Reasoning, higher effort / Bật suy luận, tăng effort |
| Simple task, obvious shape / Việc đơn giản | **Zero-shot** |
| Wrong structure or casing / Sai cấu trúc, viết hoa | **One-shot / multi-shot**, fewest examples / Ít ví dụ nhất |
| Short reply, nobody waiting / Trả lời ngắn, không ai chờ | **Synchronous** |
| User watching, long reply / Người dùng đang xem | **Streaming** (SSE) |
| Concurrency without blocking / Đồng thời không chặn | **async/await** (Python: `AsyncAnthropic`; TypeScript: `Anthropic`) |
| Thousands of items offline, cheapest / Hàng nghìn mục, rẻ nhất | **Message Batches API** (≤ 24h) |

---

## 10. Glossary and flashcards — Thuật ngữ và flashcard

➕ Che cột phải, tự giải thích thuật ngữ ở cột trái.

| Term | Meaning (EN) | 🇻🇳 Nghĩa tiếng Việt |
|---|---|---|
| LLM | Large language model | Mô hình ngôn ngữ lớn |
| Token | Unit the model reads, writes and bills | Đơn vị model đọc, viết và tính phí |
| Tokenizer | Splits text into tokens | Bộ tách văn bản thành token |
| Context window | Max tokens in one request, including output | Số token tối đa của một request, gồm cả output |
| Stop reason | Why generation stopped | Lý do model dừng sinh |
| Sampling | Picking the next token from a probability distribution | Lấy mẫu token kế tiếp theo xác suất |
| Temperature | Shapes how focused or varied sampling is | Chỉnh độ tập trung hay đa dạng khi lấy mẫu |
| `top_p`, `top_k` | Other sampling parameters | Các tham số sampling khác |
| Non-determinism | Same input may give different output | Cùng input có thể ra output khác |
| Eval | Systematic evaluation of model behavior | Đánh giá có hệ thống hành vi của model |
| Model-graded judge | A model scores meaning against a rubric | Model chấm ý nghĩa theo tiêu chí |
| Rubric | Grading criteria | Bộ tiêu chí chấm |
| Latency | Time to get a response | Độ trễ phản hồi |
| Adaptive thinking | Model decides when and how much to reason | Model tự quyết khi nào và suy luận bao nhiêu |
| Effort | Setting that tunes reasoning depth | Tham số chỉnh độ sâu suy luận |
| Thinking block | Response block holding reasoning content | Khối chứa nội dung suy luận |
| Zero / one / multi-shot | 0 / 1 / several examples in the prompt | 0 / 1 / nhiều ví dụ trong prompt |
| REST API | HTTP interface; here it exchanges JSON | Giao diện qua HTTP, ở đây trao đổi JSON |
| SDK | Official library wrapping the API | Thư viện chính thức bọc API |
| Messages API | The API for sending messages to Claude | API gửi tin nhắn tới Claude |
| Message Batches API | Bulk asynchronous processing of Messages requests | Xử lý bất đồng bộ hàng loạt request |
| System prompt | Instructions set apart from the conversation turns | Chỉ dẫn tách riêng khỏi các lượt hội thoại |
| Synchronous | Wait for the whole response | Chờ trọn câu trả lời |
| Streaming | Receive the response piece by piece | Nhận câu trả lời từng phần |
| Server-sent events (SSE) | Server pushes events over HTTP | Server đẩy sự kiện qua HTTP |
| Async/await | Non-blocking calls | Gọi không chặn luồng |
| Polling | Repeatedly check for completion | Hỏi định kỳ xem xong chưa |
| Rate limit | Cap on request volume | Giới hạn lưu lượng gọi |

---

## 11. Extra practice questions — Câu hỏi luyện thêm

➕ Câu hỏi tự soạn để ôn tập, **không phải đề thi thật**. Đáp án bám theo nội dung khóa học.

**P1.** Which items count toward the context window? — Những gì được tính vào context window?
A. Only the user's message / Chỉ tin nhắn người dùng · B. Prompt and history but not output / Prompt và lịch sử, không tính output · C. System prompt, history, documents, tool results and output / Tất cả, gồm cả output · D. Only the output / Chỉ output

**P2.** A response arrives cut off with `model_context_window_exceeded`. What happened? — Response bị cắt với stop reason này, chuyện gì đã xảy ra?
A. Input was too large, request rejected / Input quá lớn, bị từ chối · B. Input fit, but the ceiling was reached during generation / Input vừa nhưng chạm trần khi đang sinh · C. Rate limit / Chạm rate limit · D. Temperature too high / Temperature quá cao

**P3.** Best way to test a feature that returns JSON? — Cách tốt nhất để test tính năng trả JSON?
A. Compare the exact string / So nguyên văn · B. Set temperature 0 and compare exact string / Đặt 0 rồi so nguyên văn · C. Check it parses, has required fields, values in range / Kiểm tra parse được, đủ trường, giá trị hợp lệ · D. Run once manually / Chạy tay một lần

**P4.** On one of the newest models you set `top_p = 0.5`. Result? — Trên model mới nhất, đặt `top_p = 0.5` thì sao?
A. 400 error / Lỗi 400 · B. Silently ignored / Âm thầm bỏ qua · C. Deterministic output / Output tất định · D. Cheaper call / Rẻ hơn

**P5.** When should you move from Sonnet to Opus? — Khi nào chuyển từ Sonnet lên Opus?
A. When an eval shows Sonnet misses the quality bar / Khi eval cho thấy Sonnet không đạt · B. When the prompt is long / Khi prompt dài · C. Always for production / Luôn luôn ở production · D. When you want streaming / Khi muốn streaming

**P6.** Which task benefits most from reasoning? — Việc nào hưởng lợi nhất từ suy luận?
A. Looking up a value / Tra một giá trị · B. Labeling sentiment / Gắn nhãn cảm xúc · C. A hard multi-step debugging problem / Gỡ lỗi khó nhiều bước · D. Changing text to uppercase / Đổi chữ hoa

**P7.** A small model gets the format wrong zero-shot. Cheapest thing to try first? — Model nhỏ sai định dạng khi zero-shot, nên thử gì trước cho tiết kiệm?
A. Jump to Fable / Nhảy lên Fable · B. Add one or two correct examples / Thêm một hai ví dụ đúng · C. Fine-tune / Huấn luyện tinh chỉnh · D. Raise temperature / Tăng temperature

**P8.** Which is true about the SDK and raw REST? — Câu nào đúng về SDK và REST thuần?
A. SDK uses a better model / SDK dùng model tốt hơn · B. REST cannot stream / REST không stream được · C. SDK needs no API key / SDK không cần API key · D. Both reach the same API; the SDK reduces boilerplate / Cùng API, SDK giảm code lặp

**P9.** In TypeScript, how do you make non-blocking calls? — Trong TypeScript gọi không chặn thế nào?
A. Use `AsyncAnthropic` · B. `await` on the standard `Anthropic` client · C. Only via Batches / Chỉ qua Batches · D. Not possible / Không thể

**P10.** A chatbot writes long answers while the user watches. Best pattern? — Chatbot trả lời dài, người dùng đang xem, chọn mẫu nào?
A. Synchronous · B. Message Batches · C. Larger context window / Cửa sổ lớn hơn · D. Streaming

<details><summary>Answer key / Đáp án</summary>

| Q | Answer | 🇻🇳 Vì sao | Xem |
|---|---|---|---|
| P1 | C | Cửa sổ chứa cả input lẫn output | §2.2 |
| P2 | B | Input quá lớn thì đã bị lỗi trước khi sinh | §2.2 |
| P3 | C | Kiểm thuộc tính, không kiểm nguyên văn | §2.4 |
| P4 | A | Model mới nhất từ chối tham số sampling khác mặc định | §2.3 |
| P5 | A | Đổi bậc dựa trên eval | §3.1 |
| P6 | C | Suy luận đáng tiền với bài khó nhiều bước | §3.2 |
| P7 | B | Vài ví dụ có thể giúp model rẻ làm được việc | §4.3 |
| P8 | D | SDK chỉ là lớp tiện ích mỏng | §5.1 |
| P9 | B | Client TypeScript đã dựa trên Promise | §5.3 |
| P10 | D | Người dùng đang xem và trả lời dài | §5.2 |

</details>

---

## 12. Cross-check with official docs — Đối chiếu tài liệu chính thức

➕ Checked on 31/12/2026 at platform.claude.com/docs. The course disclaimer says official documentation controls when they conflict.

🇻🇳 Kiểm tra ngày 31/12/2026. Theo disclaimer của khóa, khi mâu thuẫn thì tài liệu chính thức được ưu tiên. Với quiz và bài tập của module, hãy trả lời theo cột "Course".

### 12.1. Where they differ — Chỗ khác nhau

| Topic / Chủ đề | Course / Khóa học | Official docs now / Tài liệu hiện hành |
|---|---|---|
| Starting model / Model khởi đầu | Start with **Sonnet**<br/>🇻🇳 Bắt đầu với Sonnet | Most workloads start with **Opus 5.6**; efficiency-first projects may start with Haiku 5.5<br/>🇻🇳 Đa số bắt đầu với Opus 5.6; dự án ưu tiên tốc độ, chi phí có thể bắt đầu với Haiku 5.5 |
| Turning reasoning off / Tắt suy luận | Any supporting model can run with it on or off (quiz Q2)<br/>🇻🇳 Model hỗ trợ đều bật, tắt được | **Always on** for Fable 5.2, Opus 5.6, Sonnet 5.6; Haiku 5.5 can disable it<br/>🇻🇳 Ba model đầu luôn bật; Haiku 5.5 tắt được |
| Term / Thuật ngữ | *Extended thinking* in objective, quiz, roadmap<br/>🇻🇳 Dùng theo nghĩa rộng | Extended thinking is the older `budget_tokens` mode; current mode is **adaptive thinking**<br/>🇻🇳 Extended là chế độ cũ; hiện hành là adaptive |

### 12.2. Confirmed — Đã xác nhận khớp

| Course claim / Khóa học nói | 🇻🇳 Kết quả |
|---|---|
| Current lineup has four tiers: Fable, Opus, Sonnet, Haiku | Đúng: Fable 5.2, Opus 5.6, Sonnet 5.6, Haiku 5.5 |
| Oversized input is rejected; ceiling mid-generation gives `model_context_window_exceeded` | Đúng, hành vi sau áp dụng cho Claude 4.5 trở lên |
| Newest models reject `temperature`, `top_p`, `top_k` | Đúng với các model mới nhất |
| `budget_tokens` deprecated, 400 on newest models | Đúng |
| Thinking text omitted by default; summarized display available | Đúng |
| Python SDK has `AsyncAnthropic`; TypeScript awaits the standard client | Đúng |
| Batch: lower per-token cost, up to 24 hours | Đúng: rẻ hơn 50%, đa số xong dưới 1 giờ |

### 12.3. Sources — Nguồn đối chiếu

- [Models overview](https://platform.claude.com/docs/en/models/overview)
- [Choosing the right model](https://platform.claude.com/docs/en/about-claude/models/choosing-a-model)
- [Context windows](https://platform.claude.com/docs/en/build-with-claude/context-windows)
- [Thinking configuration](https://platform.claude.com/docs/en/build-with-claude/thinking/reference/configuration)
- [Sonnet 5.6 migration guide](https://platform.claude.com/docs/en/models/sonnet-5-6/migration-guide) and [Haiku 5.5 migration guide](https://platform.claude.com/docs/en/models/haiku-5-5/migration-guide)
- [Batch processing](https://platform.claude.com/docs/en/build-with-claude/batch-processing)
- [Python SDK](https://platform.claude.com/docs/en/cli-sdks-libraries/sdks/python)