# Claude Platform 101 — Study Notes / Tài liệu ôn tập

> Nguồn / Source: khóa học **Claude Platform 101** (Anthropic Academy).
> **EN** là câu chính trích hoặc rút gọn từ khóa học. **VI** là bản dịch và giải thích.
> Code mẫu đã được rút gọn để làm nổi bật ý cần nhớ. Câu hỏi tự kiểm tra là câu tự soạn, **không phải** quiz của khóa học.

**Cách ôn tập gợi ý:** đọc ý chính của từng bài → che phần VI và tự dịch → xem Recap → trả lời câu hỏi trước khi mở đáp án.

## Mục lục

| Phần / Section | Bài / Lesson |
|---|---|
| **1. Getting started** — Bắt đầu | [1. What is the Claude Platform?](#b01) · [2. Your first API call](#b02) · [3. Choosing the right model](#b03) |
| **2. Teaching your Agent** — Dạy Agent | [4. The agent loop explained](#b04) · [5. What is tool use?](#b05) · [6. What is thinking?](#b06) |
| **3. Extending your Agent** — Mở rộng Agent | [7. Built-in tools](#b07) · [8. Skills](#b08) · [9. MCP](#b09) · [10. Context management](#b10) |
| **4. Managed Agents** — Agent được quản lý | [11. What are managed agents?](#b11) · [12. Building your first managed agent](#b12) |
| **5. Building with Claude Code** | [13. Building with Claude Code](#b13) |
| Phụ lục / Appendix | [Ôn nhanh trước quiz](#review) · [Glossary — Bảng thuật ngữ](#glossary) · [Ghi chú](#notes) |

**Mạch của khóa học / The course storyline:**
`API call` → `chọn model` → `agent loop` → `tools` → `thinking` → `built-in tools / skills / MCP` → `quản lý context` → `managed agents` → `để Claude Code viết code`

---

<a id="b01"></a>

## 1. What is the Claude Platform? — Claude Platform là gì?

- **EN:** The Claude Platform is Anthropic's infrastructure for building with Claude programmatically.
  - **VI:** Claude Platform là hạ tầng của Anthropic để bạn xây dựng sản phẩm với Claude **bằng code**. Thay vì chat trên trình duyệt, code của bạn gửi request có cấu trúc và nhận response có cấu trúc.
- **EN:** You control every detail: which model to use, how many tokens to spend, what tools Claude can use, and what system instructions it follows.
  - **VI:** Bạn kiểm soát mọi chi tiết: model nào, tốn bao nhiêu token, Claude được dùng công cụ gì, và tuân theo chỉ dẫn hệ thống nào.
- **EN:** The platform includes a REST API, SDKs, command line interfaces, and a console.
  - **VI:** Gồm: **REST API** (gọi từ mọi ngôn ngữ), **SDK** (thư viện cho từng ngôn ngữ), **CLI** (dòng lệnh) và **Console** (quản lý API key, theo dõi usage, triển khai managed agent, thử prompt).

### Three layers — Ba lớp của nền tảng

| Layer | EN | VI — giải thích |
|---|---|---|
| **Primitives** | API building blocks: Messages API, tool use, files, web search, code execution, MCP servers, skills | Các "viên gạch" bạn gọi trực tiếp từ code |
| **Infrastructure** | What you need to scale past a prototype: managed agents, retries, queues, observability | "Đường ống" giữ hệ thống chạy ổn khi 1 lời gọi thành 1.000 lời gọi (retry, hàng đợi, giám sát) |
| **Controls** | Tools for running in production: dashboards, spend limits | Các "núm vặn" khi vận hành thật: bảng điều khiển, giới hạn chi tiêu |

- **EN:** Build with primitives, scale on infrastructure, run with control.
  - **VI:** **Xây bằng primitives, mở rộng trên infrastructure, vận hành bằng controls.** Đây là câu tóm tắt nên thuộc lòng.

> Khóa học lưu ý: sơ đồ có ghi "evaluations", nhưng đó thuộc Workbench cũ, đã đóng ngày 17/08/2026.

### Ví dụ: soạn nháp trả lời ticket help desk

- **EN:** Define a client → retrieve the ticket → call `messages.create` → return the response to the UI.
  - **VI:** Tạo client → lấy nội dung ticket → gọi `messages.create` → trả kết quả về nút bấm trên giao diện.

```python
import anthropic
client = anthropic.Anthropic()

response = client.messages.create(
    model="claude-haiku-4-5",        # task đơn giản -> Haiku
    max_tokens=1024,
    system=TONE_AND_GUIDELINES,      # vai trò, giọng văn, quy tắc
    messages=[{"role": "user", "content": ticket_content}],
)
draft = "".join(b.text for b in response.content if b.type == "text")
```

| Parameter | EN | VI |
|---|---|---|
| `model` | Which model handles the request | Model nào xử lý |
| `max_tokens` | Caps how long the response can be | Giới hạn độ dài câu trả lời |
| `system` | The system prompt, where you define Claude's role | Định nghĩa vai trò, giọng điệu, hướng dẫn |
| `messages` | Array of objects; `user` role marks user input | Mảng tin nhắn; `role: "user"` là đầu vào của người dùng |

- **EN:** The platform takes you from "ask Claude a question" to "Claude is part of my product".
  - **VI:** Nền tảng đưa bạn từ "hỏi Claude một câu" đến "Claude là một phần sản phẩm của tôi". Khi cần agent, **managed agents** còn chạy agent giúp bạn.

### Tự kiểm tra
1. What are the three layers of the Claude Platform? *(Ba lớp của nền tảng là gì?)*
2. Which layer do spend limits belong to? *(Spend limits thuộc lớp nào?)*
3. Which parameter defines Claude's role? *(Tham số nào định nghĩa vai trò của Claude?)*

<details><summary>Đáp án</summary>

1. Primitives, Infrastructure, Controls.
2. Controls.
3. `system`.

</details>

---

<a id="b02"></a>

## 2. Your first API call — Lời gọi API đầu tiên

### Chuẩn bị / Get set up
- **EN:** Get an API key from platform.claude.com and make sure you have credit on the Billing page.
  - **VI:** Lấy API key tại platform.claude.com và kiểm tra còn credit ở trang Billing.
- **EN:** Store the key in `.env.local` as `ANTHROPIC_API_KEY=...`, and add that file to `.gitignore`.
  - **VI:** Lưu key trong file môi trường, không hardcode, không commit lên git.
- **EN:** Your API key works like a password. Keep it in your app's backend and call Claude only from there.
  - **VI:** API key như mật khẩu: ai có key là gửi request **tính tiền cho bạn**. Đừng bao giờ đưa key xuống trình duyệt, vì người dùng đọc được code trang web.
- Cài SDK: `npm install @anthropic-ai/sdk` (TypeScript) hoặc `pip install anthropic` (Python).

### Anatomy of a request — Cấu tạo một request
- **EN:** Every call goes through `messages.create` with three things: a model, a max tokens limit, and a list of messages.
  - **VI:** Mọi lời gọi đều qua `messages.create` với 3 thành phần bắt buộc: **model**, **max_tokens**, **messages** (vai `user` hoặc `assistant`).

```typescript
import Anthropic from "@anthropic-ai/sdk";
const client = new Anthropic();   // tự đọc ANTHROPIC_API_KEY

// Code lỗi có chủ ý: hàm add lại làm phép trừ
const buggyCode = `
function add(a, b) {
  return a - b;
}
`;

const response = await client.messages.create({
  model: "claude-sonnet-5",
  max_tokens: 2048,
  system: "You are a terse senior code reviewer. Give feedback in one paragraph.",
  messages: [{ role: "user", content: `Review this code:\n${buggyCode}` }],
});

for (const block of response.content) {
  if (block.type === "text") console.log(block.text);
}
```

Chạy (Node.js 24+): `node --env-file=.env.local review.mts`

### Hai điều cần nhớ
- **EN:** The system prompt is where you shape the persona.
  - **VI:** System prompt là nơi định hình "tính cách". Muốn reviewer ngắn gọn thì cứ nói thẳng như vậy.
- **EN:** `response.content` is an array of blocks, not a string — always loop and check the type.
  - **VI:** Kết quả là **mảng các block** (text, tool call, thinking…), không phải chuỗi. Luôn lặp và kiểm tra `block.type`.

### From script to product — Từ script đến sản phẩm
- **EN:** The same call is the engine behind something like a summarize endpoint, wrapped in a route handler.
  - **VI:** Ví dụ tính năng tóm tắt họp: lấy transcript từ DB → đưa cho Claude kèm system prompt "rút ra insight và rủi ro" → lưu kết quả → trả về UI. Vẫn là lời gọi đó, chỉ bọc trong route.

### Tự kiểm tra
1. What three things does every request need? *(3 thành phần của mọi request?)*
2. Why check `block.type`? *(Vì sao phải kiểm tra loại block?)*
3. Where should the API key live? *(API key nên đặt ở đâu?)*

<details><summary>Đáp án</summary>

1. `model`, `max_tokens`, `messages`.
2. Vì `content` là mảng nhiều loại block (text, tool_use, thinking).
3. Ở backend, trong biến môi trường / `.env.local` (đã đưa vào `.gitignore`).

</details>

---

<a id="b03"></a>

## 3. Choosing the right model — Chọn đúng model

- **EN:** Default to the smartest model and the bill will surprise you; pick the cheapest and the output might not hold up.
  - **VI:** Luôn chọn model mạnh nhất thì hóa đơn rất lớn; luôn chọn rẻ nhất thì chất lượng có thể không đạt. Phải cân bằng chất lượng và chi phí.

### Four model tiers — Bốn cấp model

| Tier | EN | VI | Dùng cho |
|---|---|---|---|
| **Fable** | Tier above Opus, for the toughest challenges; higher cost | Cao hơn Opus, đắt hơn | Chỉ khi năng lực vượt trội đáng tiền |
| **Opus** | Most capable of the three core families; slowest and highest cost | Mạnh nhất trong 3 dòng chính; chậm và đắt nhất | Suy luận sâu, phân tích phức tạp, code nhiều bước, viết tinh tế |
| **Sonnet** | The sweet spot: intelligence, speed, cost | Điểm cân bằng | Phần lớn công việc production |
| **Haiku** | Fastest and lowest cost | Nhanh và rẻ nhất | Số lượng lớn, độ phức tạp thấp: phân loại, trích xuất, định tuyến |

### Start with a simple evaluation — Bắt đầu bằng đánh giá đơn giản
- **EN:** Run 20–30 representative examples from your real workload through each model and score them, before writing production code.
  - **VI:** Trước khi viết code production, lấy 20–30 ví dụ thật từ công việc của bạn, chạy qua các model và chấm điểm theo tiêu chí "thế nào là tốt".
- **EN:** Start with Haiku; step up to Sonnet if quality doesn't hold; reach for Opus only when needed.
  - **VI:** **Đi từ rẻ lên đắt:** Haiku → Sonnet → Opus. Đạt là dừng.
- **EN:** The right model is the cheapest one whose output you'd actually ship.
  - **VI:** **Model đúng = model rẻ nhất mà bạn vẫn dám đưa kết quả cho người dùng.** (Câu quan trọng nhất bài.)

### So sánh các model bằng code

```typescript
const models = ["claude-opus-5-5", "claude-sonnet-5-5", "claude-haiku-5-5"];
for (const model of models) {
  const start = Date.now();
  const response = await client.messages.create({
    model, max_tokens: 1024,
    messages: [{ role: "user", content: "Define prompt caching in two sentences." }],
  });
  const { input_tokens, output_tokens } = response.usage;
  console.log(model, Date.now() - start, "ms", input_tokens, output_tokens);
}
```

- **EN:** `response.usage` reports input and output tokens, which is what your bill is based on.
  - **VI:** `response.usage` cho biết số token vào/ra, là cơ sở tính tiền.
- **EN:** Recent models think by default, and thinking tokens count toward `max_tokens`.
  - **VI:** Model mới mặc định có "suy nghĩ", và token suy nghĩ **tính vào** `max_tokens`. Đặt đủ lớn cho cả suy nghĩ lẫn câu trả lời.

### Routing — Định tuyến nhiều model
- **EN:** Route different tasks to different models inside the same endpoint.
  - **VI:** Trong cùng một endpoint: phân loại file bằng **Haiku**, soạn cập nhật cho khách bằng **Sonnet**, chỉ hồ sơ thầu (RFP) mới dùng **Opus**.

### Tự kiểm tra
1. Which tier fits high-volume classification? *(Phân loại số lượng lớn dùng tier nào?)*
2. In what order should you run your evaluation? *(Thứ tự thử model?)*
3. What determines your bill? *(Hóa đơn tính dựa trên gì?)*

<details><summary>Đáp án</summary>

1. Haiku.
2. Haiku → Sonnet → Opus, dừng ở model rẻ nhất đạt chất lượng.
3. Số input và output token (xem `response.usage`).

</details>

---

<a id="b04"></a>

## 4. The agent loop explained — Vòng lặp Agent

- **EN:** A single call returns only one response. To automate a workflow, Claude needs to act, look at the result, decide what's next, and keep going.
  - **VI:** Một lời gọi chỉ cho một câu trả lời. Muốn tự động hóa quy trình, Claude phải **hành động → xem kết quả → quyết định bước tiếp → lặp lại**. Đó là "agentic workflow".
- **EN:** An agent is Claude running both sides of the messaging loop without a human in the middle.
  - **VI:** Agent là Claude tự chạy cả hai phía của vòng hội thoại, không cần người đứng giữa: nhận việc, chọn tool, chạy đến khi Claude thấy đã xong.

### Vòng lặp / The loop

```text
1. Gửi messages + tools cho Claude
2. Claude trả lời cuối cùng HOẶC yêu cầu dùng tool
3. Code của BẠN chạy tool
4. Gửi kết quả (tool_result) lại cho Claude
5. Lặp khi stop_reason == "tool_use"; mọi giá trị khác đều dừng
```

| `stop_reason` | Ý nghĩa | Code nên làm |
|---|---|---|
| `tool_use` | Claude muốn dùng tool | Chạy tool, gửi kết quả, lặp tiếp |
| `end_turn` | Claude đã xong | In kết quả, `break` |
| Khác (`max_tokens`, `refusal`…) | Dừng sớm | In lý do, `break` |

```python
while True:
    response = client.messages.create(
        model="claude-sonnet-5", max_tokens=1024,
        tools=tools, messages=messages,
    )
    if response.stop_reason == "tool_use":
        results = [
            {"type": "tool_result", "tool_use_id": b.id,
             "content": run_tool(b.name, b.input)}
            for b in response.content if b.type == "tool_use"
        ]
        messages.append({"role": "assistant", "content": response.content})
        messages.append({"role": "user", "content": results})
    else:  # end_turn hoặc lý do khác
        print(response.stop_reason,
              "".join(b.text for b in response.content if b.type == "text"))
        break
```

- **EN:** Don't leave out the last branch, or a reply cut off at `max_tokens` makes the loop resend the same request.
  - **VI:** **Bẫy quan trọng:** nếu không xử lý nhánh "lý do khác", câu trả lời bị cắt do `max_tokens` không thêm gì vào `messages`, vòng lặp gửi lại y nguyên request và **bạn trả tiền mỗi lần**.
- **EN:** An agent is Claude in a loop: observe, decide, act, repeat.
  - **VI:** Agent là Claude chạy trong vòng lặp: **quan sát → quyết định → hành động → lặp lại**.
- **EN:** You own the loop and the tools. Claude owns the reasoning.
  - **VI:** **Bạn sở hữu vòng lặp và tool; Claude sở hữu phần suy luận.**
- **EN:** The same loop shape scales from a mock weather demo to a production compliance agent.
  - **VI:** Demo thời tiết giả và agent kiểm tra tuân thủ thật có cùng hình dạng vòng lặp; khác ở tool thật, stream kết quả về UI (server-sent events) và lưu phát hiện vào DB.
- Không muốn tự quản vòng lặp → dùng **managed agents** (bài 11, 12).

**Ví dụ:** hỏi "Hôm nay ở Austin mặc gì?" → lượt 1: `tool_use` gọi `get_weather` → lượt 2: `end_turn`, Claude khuyên mặc đồ mỏng, thoáng.

### Tự kiểm tra
1. When should the loop continue? *(Khi nào lặp tiếp?)*
2. Which role carries `tool_result`? *(`tool_result` nằm trong message vai nào?)*
3. Who executes the tool? *(Ai chạy tool?)*

<details><summary>Đáp án</summary>

1. Khi `stop_reason == "tool_use"`.
2. Vai `user`.
3. Code của bạn (với client tool). Claude chỉ yêu cầu.

</details>

---

<a id="b05"></a>

## 5. What is tool use? — Sử dụng công cụ

- **EN:** A tool is a function you define and expose to Claude. Claude decides when to call it; your code executes it.
  - **VI:** Tool là hàm bạn định nghĩa và "mở" cho Claude. **Claude quyết định khi nào gọi, code của bạn thực thi.** Nhờ đó Claude truy cập được DB, file, API bên ngoài.

### Định nghĩa tool: JSON schema gồm 3 phần

```json
{
  "name": "lookup_building_code",
  "description": "Look up a specific building code section by its identifier. Returns the full text of that code section.",
  "input_schema": {
    "type": "object",
    "properties": {
      "section": { "type": "string", "description": "The building code section to look up" }
    },
    "required": ["section"]
  }
}
```

- **EN:** The description is what Claude reads to decide whether to call the tool. Vague descriptions are the number one reason agents misfire.
  - **VI:** Claude đọc `description` để quyết định có gọi hay không. **Mô tả mơ hồ là nguyên nhân số 1 khiến agent dùng sai hoặc bỏ qua tool.** Hãy viết cụ thể.
- **EN:** For multiple tools, Claude picks which to use and in what order; your code dispatches on the tool name.
  - **VI:** Nhiều tool (ví dụ `get_weather` và `get_forecast`) thì Claude tự chọn theo mô tả; code của bạn dùng `switch` theo tên để gọi đúng hàm. Thêm tool = thêm vào mảng + thêm một `case`.

### Trả kết quả tool về cho Claude

- **EN:** Feed the result back as a user message containing a `tool_result` block tied to the tool call's id.
  - **VI:** Kết quả được gửi lại trong một message vai `user`, chứa block `tool_result` có `tool_use_id` trùng với `id` của lời gọi tool.
- **EN:** Claude may call several tools in the same turn, or one after the other.
  - **VI:** Claude có thể gọi nhiều tool trong cùng một lượt hoặc lần lượt từng cái, nên code phải duyệt **mọi** block `tool_use`.

### Tool runner — Bỏ code lặp đi lặp lại
- **EN:** The tool runner (beta in the TypeScript, Python, Ruby, C#, Go, Java and PHP SDKs) handles the entire tool use / tool result loop.
  - **VI:** Tool runner (bản beta) tự chạy toàn bộ vòng lặp: không cần `while`, không cần kiểm tra `stop_reason`, không tự đẩy `tool_result`.
- **EN:** In TypeScript, `betaZodTool()` describes each tool with a short Zod schema (Zod 3.25.0+), which also validates Claude's input.
  - **VI:** Không phải viết tay JSON schema; Zod còn kiểm tra dữ liệu đầu vào Claude gửi.

```typescript
import { betaZodTool } from "@anthropic-ai/sdk/helpers/beta/zod";
import { z } from "zod";

const weatherTool = betaZodTool({
  name: "get_weather",
  description: "Get today's current weather for a city.",
  inputSchema: z.object({ city: z.string().describe("The city to check") }),
  run: async ({ city }) => getWeather(city),
});

const finalMessage = await client.beta.messages.toolRunner({
  model: "claude-sonnet-5", max_tokens: 1024,
  messages: [{ role: "user", content: "What's the weather in Denver?" }],
  tools: [weatherTool],
});
```

- **EN:** Real tools wrap functions you already have.
  - **VI:** Trong thực tế, tool chỉ là lớp bọc mỏng quanh hàm sẵn có (ví dụ `search_building_code`).
- **EN:** You execute, or you delegate the loop; managed agents delegate the whole agent.
  - **VI:** Ba mức ủy quyền: **tự viết vòng lặp** → **tool runner** → **managed agents** (giao cả agent cho Anthropic).

### Tự kiểm tra
1. What three parts make a tool definition? *(3 phần của định nghĩa tool?)*
2. What most often causes agents to misfire? *(Nguyên nhân hay gặp nhất khiến agent sai?)*
3. What does the tool runner save you from? *(Tool runner giúp bỏ việc gì?)*

<details><summary>Đáp án</summary>

1. `name`, `description`, `input_schema`.
2. Mô tả tool mơ hồ.
3. Vòng lặp `while`, kiểm tra `stop_reason`, tự gửi `tool_result`, viết tay JSON schema (khi dùng Zod).

</details>

---

<a id="b06"></a>

## 6. What is thinking? — Suy nghĩ mở rộng

- **EN:** Ask a multi-step question and have the model answer immediately, and it can confidently get it wrong.
  - **VI:** Câu hỏi nhiều bước mà trả lời ngay thì model có thể **sai một cách tự tin**.
- **EN:** Extended thinking lets Claude reason step by step before producing a final response.
  - **VI:** Extended thinking cho Claude suy luận từng bước (chuỗi suy nghĩ – chain of thought) rồi mới đưa câu trả lời.
- **EN:** On Claude Opus 5, thinking is adaptive and on by default; there's no token budget to pick.
  - **VI:** Trên Opus 5, thinking **tự thích ứng và bật sẵn**: Claude tự quyết khi nào nghĩ và nghĩ bao nhiêu.
- **EN:** The thinking text stays hidden unless the request includes `"display": "summarized"`.
  - **VI:** Mặc định **không thấy** nội dung suy nghĩ; muốn xem bản tóm tắt phải thêm `"display": "summarized"`.

### Effort — Độ sâu suy nghĩ

`low` · `medium` · **`high` (mặc định)** · `xhigh` · `max`

```python
response = client.messages.create(
    model="claude-opus-5",
    max_tokens=16000,
    thinking={"type": "adaptive", "display": "summarized"},
    output_config={"effort": "high"},   # effort nằm trong output_config!
    tools=[weather_tool],
    messages=messages,
)
```

- **EN:** One gotcha: `effort` goes inside `output_config`, not next to the thinking block.
  - **VI:** **Bẫy hay gặp:** `effort` đặt trong `output_config`, không đặt trong/cạnh `thinking`.
- **EN:** In the loop, send Claude's response back unchanged, thinking blocks included.
  - **VI:** Khi lặp agent, gửi lại nguyên `response.content`, **kể cả thinking block**.

- **EN:** Claude decides on each turn whether to think, so thinking can come before the tool calls, after them, or both.
  - **VI:** Mỗi lượt Claude tự quyết có nghĩ hay không, nên thinking có thể xuất hiện trước lời gọi tool, sau đó, hoặc cả hai.

### When to use it — Khi nào dùng

| Nên dùng / Use | Bỏ qua / Skip |
|---|---|
| Toán, logic nhiều bước | Phân loại đơn giản |
| Debug code | Trích xuất dữ liệu |
| Phân tích quy định pháp lý | Code/văn bản mẫu lặp lại (boilerplate) |
| Bài toán đánh đổi, so sánh phương án | → chỉ thêm độ trễ và chi phí |

- **EN:** In production, it's the difference between finding problems one at a time and connecting them.
  - **VI:** Ví dụ agent rà soát hồ sơ phát hiện được thông số tải gió ở mục 3 **mâu thuẫn** với thông số vật liệu ở chỗ khác, thay vì chỉ xét từng mục riêng lẻ.

### Tự kiểm tra
1. Where does `effort` go? *(`effort` đặt ở đâu?)*
2. What is the default effort level? *(Mức mặc định?)*
3. How do you see the reasoning on Opus 5? *(Làm sao xem phần suy luận?)*

<details><summary>Đáp án</summary>

1. Trong `output_config`.
2. `high`.
3. `thinking={"type": "adaptive", "display": "summarized"}` (nhận bản tóm tắt).

</details>

---

<a id="b07"></a>

## 7. Built-in tools — Công cụ dựng sẵn

- **EN:** Some capabilities are common enough that Anthropic ships them pre-built.
  - **VI:** Những năng lực phổ biến đã được Anthropic làm sẵn; bạn chỉ cần **khai báo**.

### Server tools vs Client tools

| | **Server tools** | **Client tools** |
|---|---|---|
| Chạy ở đâu / Runs | Hạ tầng Anthropic | Nơi code của bạn chạy |
| Ví dụ | Web search, code execution, web fetch | Memory, bash |
| Schema | Anthropic cung cấp | Có sẵn trong Claude (Claude được huấn luyện trên đó) |
| Cần agent loop? | **Không** (kết quả về trong cùng response) | **Có**, code của bạn thực thi |

- **EN:** **Web search** searches the internet; **code execution** writes and runs Python in a sandbox; **web fetch** retrieves content from URLs.
  - **VI:** Tìm kiếm web; viết và chạy Python trong sandbox; lấy toàn bộ nội dung từ URL.

```python
tools=[{"type": "web_search_20260209", "name": "web_search"}]
tools=[{"type": "code_execution_20260120", "name": "code_execution"}]
```

- **EN:** Look for `server_tool_use` and tool result blocks alongside the regular text blocks.
  - **VI:** Response có loại block mới: `server_tool_use` (lời gọi tool), block kết quả (vd. `bash_code_execution_tool_result`) và `text`.
- **EN:** For memory, four SDKs ship a helper that works with storage you provide; for bash, your application runs the shell.
  - **VI:** Memory: 4 SDK có helper, bạn cung cấp nơi lưu. Bash: ứng dụng của bạn tự chạy shell.
- **EN:** Just because something is on the internet doesn't mean it's true — double-check Claude's work.
  - **VI:** Thấy trên internet không có nghĩa là đúng. Luôn kiểm tra lại, kể cả khi dùng web search để fact-check.

### Tự kiểm tra
1. Name three server tools. *(Kể 3 server tool.)*
2. Do server tools need an agent loop? *(Server tool có cần agent loop không?)*
3. Who runs the bash tool? *(Ai chạy bash tool?)*

<details><summary>Đáp án</summary>

1. Web search, code execution, web fetch.
2. Không.
3. Ứng dụng của bạn (bash là client tool).

</details>

---

<a id="b08"></a>

## 8. Skills — Kỹ năng

- **EN:** Skills are folders of instructions, scripts, and resources that Claude loads dynamically for specialized tasks.
  - **VI:** Skill là **thư mục** gồm hướng dẫn, script, tài nguyên mà Claude tự nạp khi cần cho công việc chuyên biệt.
- **EN:** At the core of every Skill is a `SKILL.md` file. You upload once and attach to any `messages.create` call.
  - **VI:** Lõi là file `SKILL.md`. Tải lên một lần, gắn vào bất kỳ request nào. Dùng để dạy Claude làm việc **theo cách của bạn**: mẫu báo cáo, checklist review, release notes.

### Tools vs Skills

- **EN:** Tools are about what Claude can do; Skills are about how you want it done.
  - **VI:** **Tool = Claude làm được GÌ** (kết nối dữ liệu, hành động). **Skill = bạn muốn làm NHƯ THẾ NÀO** (quy trình, playbook).

### Progressive loading — Nạp dần
- **EN:** Only the name and description load at first; the full Skill loads when the agent decides it's relevant.
  - **VI:** Ban đầu chỉ nạp tên và mô tả; khi cần mới nạp toàn bộ. Nhờ vậy có nhiều skill mà context vẫn gọn.

### Ba bước dùng Skill

`SKILL.md`:

```markdown
---
name: status-report-skill
description: Turns an activity log into a daily status report. Use it when asked for a status report.
---

Reply with three sections: Done, Blockers, and a two-sentence Summary. ...
```

```python
# 1. Upload một lần
from anthropic.lib import files_from_dir
skill = client.skills.create(
    display_name="Status Report Generator",
    files=files_from_dir("status-report-skill"),
)

# 2. Gắn vào request qua container.skills
# 3. BẮT BUỘC bật code execution
response = client.messages.create(
    model="claude-opus-5", max_tokens=4096,
    container={"skills": [
        {"type": "custom", "skill_id": skill.id, "version": "latest"}
    ]},
    tools=[{"type": "code_execution_20250825", "name": "code_execution"}],
    messages=[{"role": "user", "content": f"Generate the daily status report:\n{activity_log}"}],
)
```

- **EN:** Code execution is required, because Skills run inside that tool's container.
  - **VI:** **Phải bật code execution** vì Skill chạy trong container của tool đó.
- **EN:** `container.skills` is a list, so you can layer multiple Skills.
  - **VI:** Là danh sách nên ghép được nhiều skill.
- **EN:** Skills are generally available; the `skills-2025-10-02` beta header is no longer required.
  - **VI:** Skills đã chính thức (GA), không cần beta header.
- **EN:** Reach for a Skill when the *how* matters as much as the *what*.
  - **VI:** Dùng Skill khi **cách làm** quan trọng không kém **việc cần làm**.
- Sau lần chạy đầu, **bỏ đoạn upload** và dùng thẳng `skill_id` đã in ra.

### Tự kiểm tra
1. Tools vs Skills in one sentence? *(Phân biệt trong một câu.)*
2. What loads at startup? *(Lúc khởi động nạp gì?)*
3. What tool must be enabled with Skills? *(Phải bật tool nào?)*

<details><summary>Đáp án</summary>

1. Tool là Claude làm được gì; Skill là làm như thế nào.
2. Chỉ `name` và `description`.
3. Code execution.

</details>

---

<a id="b09"></a>

## 9. MCP (Model Context Protocol)

- **EN:** The question MCP answers is: who maintains the integration code?
  - **VI:** MCP trả lời câu hỏi: **ai bảo trì code tích hợp?**
- **EN:** With custom tools you must maintain each integration whenever a service changes its API.
  - **VI:** Tự viết tool cho Asana, Google Calendar, Slack thì phải sửa mỗi khi họ đổi API.
- **EN:** MCP shifts maintenance to the service provider: they publish an MCP server with tools, schemas and authentication through a standard protocol.
  - **VI:** Với MCP, **nhà cung cấp dịch vụ** công bố MCP server và tự cập nhật; bạn không phải sửa gì.

### Tools vs Skills vs MCP (rất hay hỏi)

| | Kết nối / Dạy gì | Ai bảo trì | Nhớ nhanh |
|---|---|---|---|
| **Tools** | Hệ thống nội bộ (DB, API riêng) | Bạn | *your stuff* — đồ của bạn |
| **Skills** | Quy trình (mẫu báo cáo, checklist) | Bạn | *your processes* — quy trình của bạn |
| **MCP** | Dịch vụ bên thứ ba | Nhà cung cấp | *everyone else's stuff* — đồ của người khác |

### Kết nối MCP server (ví dụ Linear)

```python
response = client.beta.messages.create(
    model="claude-opus-5", max_tokens=4096,
    messages=[{"role": "user", "content": "What tools do you have available?"}],
    mcp_servers=[{                              # 1. khai báo kết nối
        "type": "url",
        "url": "https://mcp.linear.app/mcp",
        "name": "linear",
        "authorization_token": os.environ["LINEAR_MCP_TOKEN"],
    }],
    tools=[{"type": "mcp_toolset",              # 2. chọn tool được dùng
            "mcp_server_name": "linear"}],
    betas=["mcp-client-2025-11-20"],            # đang beta
)
```

- **EN:** Claude introspects the server and discovers its tools — no schemas to write.
  - **VI:** Claude tự hỏi server để biết có tool gì; bạn không viết schema.
- **EN:** The connector works with public HTTPS servers; it can't directly reach a local server.
  - **VI:** Chỉ kết nối được server có URL HTTPS công khai, không tới được server local trên máy bạn.

### Giới hạn quyền / Filtering

```python
tools=[{
    "type": "mcp_toolset",
    "mcp_server_name": "linear",
    "default_config": {"enabled": False},       # tắt hết
    "configs": {                                # bật từng cái
        "list_issues": {"enabled": True},
        "get_issue": {"enabled": True},
    },
}]
```

- **EN:** Disable everything by default, then enable only what you want.
  - **VI:** Tắt mặc định rồi bật chọn lọc: giữ server ở chế độ chỉ đọc và đỡ tốn context.
- **EN:** Leave the server-name prefix out of `configs`; unknown names are ignored without an error.
  - **VI:** **Bẫy:** viết `list_issues`, không viết `linear_list_issues`. Tên sai bị bỏ qua **im lặng**, tool vẫn tắt.
- Với Linear API key, khóa học khuyên chỉ cấp quyền **Read**. Xem thêm tại modelcontextprotocol.io.

### Tự kiểm tra
1. Who maintains an MCP integration? *(Ai bảo trì?)*
2. Which two request parts connect MCP? *(2 thành phần trong request?)*
3. How do you make a server read-only? *(Làm sao chỉ cho đọc?)*

<details><summary>Đáp án</summary>

1. Nhà cung cấp dịch vụ.
2. `mcp_servers` và `tools` kiểu `mcp_toolset`.
3. `default_config: {"enabled": False}`, chỉ bật các tool đọc trong `configs`.

</details>

---

<a id="b10"></a>

## 10. Context management — Quản lý ngữ cảnh

- **EN:** Context is everything Claude sees on a turn: system prompt, message history, tool definitions and results, attached files and skills, thinking blocks.
  - **VI:** Context là **tất cả** những gì Claude thấy ở một lượt: system prompt, lịch sử chat, định nghĩa và kết quả tool, file/skill đính kèm, thinking block.
- **EN:** Context isn't free or infinite; once the window is full, the request fails.
  - **VI:** Context tốn tiền và có giới hạn (một triệu token nghe nhiều nhưng agent thật dùng hết nhanh). Đầy cửa sổ là request **lỗi**.
- **EN:** The goal isn't to fit everything in; it's to fit the right things in.
  - **VI:** Mục tiêu không phải nhét mọi thứ, mà nhét **đúng** thứ.

### Four patterns — Bốn mẫu

| Pattern | EN | VI | Giải quyết | Loại |
|---|---|---|---|---|
| 1. **Just-in-time context** | Load what's needed now; let tools pull in more | Chỉ nạp cái cần ngay, cần thêm thì gọi tool | Cửa sổ đầy | Mẫu thiết kế |
| 2. **Server-side compaction** | The API summarizes old turns into one block | API tự tóm tắt các lượt cũ | Hội thoại dài | Tính năng API |
| 3. **Prompt caching** | Mark stable parts and reuse them at a fraction of the cost | Đánh dấu phần ổn định để dùng lại, rẻ hơn nhiều | Chi phí | Tính năng API |
| 4. **Memory tool** | Read/write a memory directory; you own the storage | Đọc/ghi thư mục nhớ; bạn quản lý nơi lưu | Mất trí nhớ giữa các phiên | Tính năng API |

**Compaction:**

```python
response = client.beta.messages.create(
    betas=["compact-2026-01-12"],
    model="claude-opus-5",
    max_tokens=16000,
    context_management={"edits": [{"type": "compact_20260112"}]},
    messages=messages,
)
```

- **EN:** The API summarizes automatically when the input crosses the trigger threshold.
  - **VI:** API tự tóm tắt khi input vượt **ngưỡng kích hoạt**; bạn không phải tự theo dõi độ dài hội thoại.
- **EN:** `max_tokens` limits the summary too; if too low, a partial summary replaces the old turns with no error.
  - **VI:** **Bẫy:** `max_tokens` giới hạn cả bản tóm tắt. Đặt quá thấp thì bản tóm tắt bị cắt, **không báo lỗi**, và thông tin bị mất.
- **EN:** A 4,000-token system prompt called 100 times an hour is where caching pays off.
  - **VI:** Ví dụ prompt 4.000 token gọi 100 lần/giờ: caching quyết định hóa đơn có chấp nhận được hay không.
- **EN:** With the memory tool, Anthropic auto-injects an instruction to check the memory directory before starting.
  - **VI:** Claude được nhắc tự động kiểm tra thư mục nhớ trước khi làm việc. Backend lưu trữ (file, DB, kho mã hóa) do bạn cài đặt.
- **EN:** Each pattern handles a different failure mode: cost, window size, statelessness.
  - **VI:** Mỗi mẫu xử lý một kiểu hỏng khác nhau: **chi phí**, **kích thước cửa sổ**, **không nhớ giữa các phiên**.
- **EN:** In production you usually layer all four; managed agents ship with caching and compaction on by default.
  - **VI:** Thực tế thường dùng kết hợp cả bốn. Managed agents bật sẵn caching và compaction.

### Tự kiểm tra
1. Which pattern is a design pattern, not an API feature? *(Pattern nào không phải tính năng API?)*
2. Which pattern lowers cost for repeated prompts? *(Pattern nào giảm chi phí?)*
3. Which keeps information across sessions? *(Pattern nào giữ thông tin qua các phiên?)*

<details><summary>Đáp án</summary>

1. Just-in-time context.
2. Prompt caching.
3. Memory tool.

</details>

---

<a id="b11"></a>

## 11. What are managed agents? — Managed Agents là gì?

- **EN:** Claude Managed Agents is a suite of APIs for building and deploying agents at scale.
  - **VI:** Bộ API để xây và triển khai agent quy mô lớn.
- **EN:** Claude works inside an isolated container with file system access, bash execution, and web search.
  - **VI:** Claude làm việc trong **container cô lập** có hệ thống file, chạy bash và tìm web.
- **EN:** It's the same agent loop, hosted on Anthropic's infrastructure.
  - **VI:** Vẫn là vòng lặp suy luận → gọi tool → đọc kết quả, nhưng **Anthropic chạy hộ**.

### Building blocks — Các khối cấu thành

| Khối | EN | VI |
|---|---|---|
| Agents | Tools, personas, capabilities | Định nghĩa agent |
| Sessions | Individual runs | Mỗi lần chạy |
| Environments | Sandboxes with packages and network controls | Sandbox, gói cài sẵn, kiểm soát mạng |
| Tools | Including custom tools on your back end | Gồm cả tool riêng chạy ở backend của bạn |
| MCP | Connections to Slack, Asana… | Kết nối dịch vụ ngoài |
| Memory | Read before starting, write when done | Đọc trước khi làm, ghi khi xong |
| Outcomes | Rubrics and graders define "done" | Tiêu chí và bộ chấm xác định "đã xong" |
| Multi-agent coordination | Coordinators delegate to specialists | Agent điều phối giao việc cho agent chuyên môn |

### Ba ví dụ

**1. Kanban board tự làm việc**
- **EN:** Moving a ticket to "in progress" fires a session; a separate grader evaluates against a rubric and Claude iterates.
  - **VI:** Kéo ticket "tối ưu hiệu năng web" → tạo session với môi trường có Lighthouse, Puppeteer, gắn repo GitHub. **Grader riêng** (context riêng) chấm theo rubric (Lighthouse > 90, không tài nguyên chặn render, ảnh lazy load); Claude sửa đến khi đạt (demo đạt 96). Nhiều ticket chạy song song.

**2. Agent nghiên cứu định kỳ có trí nhớ**
- **EN:** It checks what it found last week and stores what changed.
  - **VI:** Theo dõi giá SaaS: tìm web, phân tích chi phí bằng Python, dùng skill Excel, gửi Slack và tạo task Asana qua MCP. Nhờ memory, báo cáo nói được "chi phí giảm 15% so với tuần trước".

**3. Xử lý sự cố bằng nhiều agent**
- **EN:** A coordinator delegates to three specialists, each with its own context window on a shared file system.
  - **VI:** Cảnh báo → session → coordinator giao 3 chuyên gia (context riêng, chung hệ thống file) → tổng hợp báo cáo. **Permission policy** yêu cầu người duyệt trước khi gửi Slack. Memory nhận ra sự cố giống lỗi DNS 2 tuần trước.

- **EN:** When the agent needs data from your system, it calls a custom tool: your back end runs it and returns the result to the same session.
  - **VI:** Khi agent cần dữ liệu từ hệ thống của bạn, nó gọi **custom tool**: backend của **bạn** thực thi và trả kết quả về đúng session đó.
- **EN:** You define what done looks like. Claude works until it gets there.
  - **VI:** **Bạn định nghĩa thế nào là xong, Claude làm đến khi đạt.**

### Tự kiểm tra
1. What evaluates output against a rubric? *(Ai chấm kết quả?)*
2. How do sensitive actions stay safe? *(Hành động nhạy cảm được kiểm soát thế nào?)*
3. What lets an agent remember last week? *(Nhờ đâu agent nhớ tuần trước?)*

<details><summary>Đáp án</summary>

1. Grader riêng, chạy trong context window riêng.
2. Permission policy: chờ con người phê duyệt.
3. Memory store.

</details>

---

<a id="b12"></a>

## 12. Building your first managed agent — Xây managed agent đầu tiên

- **EN:** When a loop runs for minutes or hours, keeps state, writes files and must survive network hiccups, delegate it.
  - **VI:** Khi vòng lặp chạy rất lâu, nhiều tool, cần giữ trạng thái, ghi file và phục hồi sau đứt mạng, hãy **giao cho managed agent**.
- **EN:** Managed agents are enabled by default for every API account.
  - **VI:** Mọi tài khoản API đều dùng được, không cần xin quyền.

### Four primitives — Bốn thành phần (theo thứ tự)

| # | Primitive | EN | VI |
|---|---|---|---|
| 1 | **Agent** | Model, system prompt, toolset; reusable | "Nhân vật", tái sử dụng nhiều lần |
| 2 | **Environment** | Where it runs: cloud or self-hosted, networking | Nơi chạy và cấu hình mạng |
| 3 | **Session** | A single run; the unit of work | Một lần chạy, đơn vị công việc |
| 4 | **Events** | Messages flowing in and out | Dữ liệu vào/ra: hành động, tool call, kết quả, trả lời |

- **EN:** You're not running a while loop. You're sending events and reading events.
  - **VI:** Không còn `while`; chỉ **gửi event và đọc event**.

### 5 bước

```python
# 1. Agent (tạo một lần)
agent = client.beta.agents.create(
    name="Line Counter", model="claude-opus-5",
    system="You are a helpful agent that completes small file tasks.",
    tools=[{"type": "agent_toolset_20260401", "default_config": {"enabled": True}}],
)
# 2. Environment
environment = client.beta.environments.create(
    name="line-counter-env",
    config={"type": "cloud", "networking": {"type": "limited"}},
)
# 3. Session
session = client.beta.sessions.create(
    agent=agent.id, environment_id=environment.id, title="Count lines demo",
)
# 4. Mở stream TRƯỚC, rồi mới gửi yêu cầu
with client.beta.sessions.events.stream(session_id=session.id) as stream:
    client.beta.sessions.events.send(
        session_id=session.id,
        events=[{"type": "user.message", "content": [
            {"type": "text", "text": "Create a file in the temp directory, count its lines, and report back."}
        ]}],
    )
    # 5. Đọc stream
    for event in stream:
        if event.type == "agent.message":
            for block in event.content:
                if block.type == "text":
                    print(block.text, end="")
        elif event.type == "agent.tool_use":
            print(f"\n[tool] {event.name}")
        elif event.type == "session.status_idle":
            break
```

### Ba loại event cần theo dõi

| Event | EN | VI |
|---|---|---|
| `agent.message` | Claude's text | Văn bản Claude trả lời |
| `agent.tool_use` | What tool Claude picked | Claude chọn tool nào |
| `session.status_idle` | Stopped and waiting for input | Agent dừng và đang chờ đầu vào |

### Điểm cần nhớ
- **EN:** The agent toolset is Anthropic's bundled file, bash, and web tools.
  - **VI:** `agent_toolset` là bộ tool đóng gói sẵn (file, bash, web), không cần tự định nghĩa.
- **EN:** Always open the stream before sending the kickoff; it only delivers events that occur after it opens.
  - **VI:** **Luôn mở stream trước khi gửi**, nếu không sẽ mất event.
- **EN:** With `limited` networking, the sandbox and the web tools reach only hosts in `allowed_hosts`.
  - **VI:** Với `limited`, cả sandbox lẫn web tool chỉ truy cập host được liệt kê (`allowed_hosts`). Chỉ dùng `unrestricted` khi không thể liệt kê trước.
- **EN:** On idle, check `event.stop_reason.type`: `end_turn` (finished or interrupted) vs `requires_action` (a tool call needs your answer).
  - **VI:** `session.status_idle` chưa chắc là xong: `end_turn` = xong lượt hoặc bị ngắt; `requires_action` = đang chờ bạn trả lời một tool call. (Code demo dừng ở lần idle đầu tiên.)
- **EN:** Event history is stored server-side; after a disconnect, open a new stream, list past events, and skip duplicates.
  - **VI:** Mất kết nối không sao: mở stream mới, lấy danh sách event cũ, bỏ qua event trùng.

### Manual loop vs Managed agent

| Tự viết vòng lặp / Manual | Managed agent |
|---|---|
| Muốn **toàn quyền kiểm soát** | Vòng lặp chạy quá lâu, làm quá nhiều, cần sống sót qua sự cố |
| Server của bạn chạy | Hạ tầng Anthropic chạy |
| Bạn lo sandbox, resume | Được lo sẵn |

Ví dụ thực tế: dọn file share — sắp xếp hàng nghìn file, lưu trữ file trùng và file rỗng, gắn cờ file không chắc chắn.

### Tự kiểm tra
1. Name the four primitives in order. *(4 thành phần theo thứ tự?)*
2. Why open the stream first? *(Vì sao mở stream trước?)*
3. What does `requires_action` mean? *(`requires_action` nghĩa là gì?)*

<details><summary>Đáp án</summary>

1. Agent → Environment → Session → Events.
2. Stream chỉ nhận event xảy ra sau khi mở.
3. Có tool call đang chờ bạn trả lời.

</details>

---

<a id="b13"></a>

## 13. Building with Claude Code — Xây dựng với Claude Code

- **EN:** There's an even faster path than writing API code by hand: have Claude write it for you.
  - **VI:** Nhanh hơn tự viết: để Claude viết hộ.
- **EN:** Claude Code is an agent that edits files and runs commands inside your terminal.
  - **VI:** Claude Code là agent sửa file và chạy lệnh ngay trong terminal.
- **EN:** The built-in Claude API skill loads automatically when it detects the TypeScript SDK, or invoke it with `/claude-api`.
  - **VI:** Skill **Claude API** có sẵn: tự nạp khi phát hiện TypeScript SDK, hoặc gọi bằng `/claude-api`.

**Bài thực hành:** file TypeScript có 2 hàm khung (stub): `getWeather` (trả nhiệt độ, thời tiết) và `run` (dùng tool runner).

### A good prompt does three things — Prompt tốt làm 3 việc

| # | EN | VI |
|---|---|---|
| 1 | Names the file you want changed | Nêu **file** cần sửa |
| 2 | Names the pattern you want used | Nêu **mẫu/cách làm** muốn dùng |
| 3 | Names the end state you expect | Nêu **kết quả cuối** mong đợi |

Ví dụ minh họa (tự soạn): *"In `weather.ts`, implement `getWeather` and `run` using the SDK's tool runner, then execute the script and show the output."*

- **EN:** Claude Code fills in the stubs, appends a call, runs the script, reports the output, and patches errors in place.
  - **VI:** Nó điền code vào stub, thêm lời gọi ở cuối file, chạy thử, báo kết quả; gặp lỗi thì đọc thông báo và sửa tại chỗ.
- **EN:** The familiar shape: define a tool, hand it to a runner, return the result. Stub it, delegate it, review the diff.
  - **VI:** Công thức quen thuộc: **định nghĩa tool → đưa cho runner → trả kết quả**. Viết khung, giao việc, **review diff**.

### Tự kiểm tra
1. What command invokes the Claude API skill? *(Lệnh gọi skill?)*
2. What should a good prompt name? *(Prompt tốt cần nêu gì?)*
3. What is your job after delegating? *(Sau khi giao việc, bạn làm gì?)*

<details><summary>Đáp án</summary>

1. `/claude-api`.
2. File, pattern, end state.
3. Review diff (và kết quả chạy).

</details>

---

<a id="review"></a>

## Ôn nhanh trước quiz / Quick review

### Câu chốt / Key lines

| EN | VI | Bài |
|---|---|---|
| Build with primitives, scale on infrastructure, run with control. | Xây bằng primitives, mở rộng trên infrastructure, vận hành bằng controls. | 1 |
| The right model is the cheapest one whose output you'd actually ship. | Model đúng là model rẻ nhất mà kết quả vẫn đủ tốt để đưa cho người dùng. | 3 |
| You own the loop and the tools. Claude owns the reasoning. | Bạn giữ vòng lặp và tool, Claude giữ phần suy luận. | 4 |
| Claude decides when to call a tool; your code executes it. | Claude quyết định khi nào gọi tool, code của bạn thực thi. | 5 |
| Tools are about what Claude can do; Skills are about how you want it done. | Tool là làm được gì, Skill là làm thế nào. | 8 |
| Tools are for your stuff, Skills for your processes, MCP for everyone else's stuff. | Tool cho hệ thống của bạn, Skill cho quy trình của bạn, MCP cho dịch vụ của người khác. | 9 |
| Fit the right things in, not everything. | Nhét đúng thứ, không phải mọi thứ. | 10 |
| You send events and read events. | Bạn gửi event và đọc event. | 12 |

### Bẫy hay gặp / Common traps

| Bẫy / Trap | Cách đúng / Fix | Bài |
|---|---|---|
| Đưa API key xuống trình duyệt / Exposing the key in the browser | Chỉ gọi Claude từ backend / Call from the backend | 2 |
| Coi `response.content` là chuỗi / Treating it as a string | Lặp và kiểm tra `block.type` / Loop and check the type | 2 |
| Quên thinking tính vào `max_tokens` / Forgetting thinking tokens | Đặt `max_tokens` đủ rộng / Leave room | 3 |
| Vòng lặp không dừng ở `max_tokens`, `refusal` / No exit branch | Chỉ lặp tiếp khi `tool_use` / Continue only on `tool_use` | 4 |
| Mô tả tool mơ hồ / Vague tool description | Viết mô tả cụ thể / Be specific | 5 |
| Đặt `effort` sai chỗ / Misplaced `effort` | Đặt trong `output_config` / Inside `output_config` | 6 |
| Dùng Skill mà không bật code execution / Skill without code execution | Luôn khai báo tool này / Always enable it | 8 |
| Ghi `linear_list_issues` trong `configs` / Prefixed tool name | Ghi `list_issues` / Drop the prefix | 9 |
| `max_tokens` thấp khi compaction / Low limit with compaction | Đặt đủ lớn, nếu không bản tóm tắt bị cắt im lặng / Set it high | 10 |
| Gửi kickoff trước khi mở stream / Sending before streaming | Mở stream trước / Open the stream first | 12 |
| Thấy `idle` là coi như xong / Treating idle as done | Kiểm tra `stop_reason.type` / Check it | 12 |

---

<a id="glossary"></a>

## Glossary — Bảng thuật ngữ Anh - Việt

| English | Tiếng Việt / Giải thích |
|---|---|
| Agent | Tác tử: Claude tự lặp hành động đến khi xong việc |
| Agent loop | Vòng lặp: suy luận → gọi tool → đọc kết quả → lặp |
| API key | Khóa bí mật để xác thực và tính tiền |
| Backend | Phần code chạy trên server |
| Beta header / `betas` | Cờ bật tính năng thử nghiệm |
| Block | Một khối nội dung trong response (text, tool_use, thinking…) |
| Chain of thought | Chuỗi suy luận nội bộ |
| Client tool | Tool chạy phía bạn (memory, bash) |
| Compaction | Nén ngữ cảnh bằng cách tóm tắt lượt cũ |
| Container | Môi trường cô lập để chạy code |
| Context window | Cửa sổ ngữ cảnh: lượng token tối đa model xử lý trong một lượt |
| Effort | Mức độ đầu tư suy nghĩ |
| Endpoint / Route handler | Đường dẫn API / hàm xử lý request |
| Environment | Môi trường chạy của managed agent |
| Evaluation (eval) | Đánh giá model trên bộ ví dụ mẫu |
| Event / Event stream | Sự kiện / luồng sự kiện trả về theo thời gian thực |
| Grader | Bộ chấm điểm kết quả |
| Input / Output tokens | Token đầu vào / đầu ra |
| MCP (Model Context Protocol) | Giao thức chuẩn kết nối Claude với dịch vụ ngoài |
| Messages API | API cốt lõi để trò chuyện với Claude |
| Observability | Khả năng quan sát, giám sát hệ thống |
| Primitive | Thành phần cơ bản để xây dựng |
| Prompt caching | Lưu đệm phần prompt ổn định để giảm chi phí |
| Rubric | Bộ tiêu chí đánh giá |
| Sandbox | Môi trường thử nghiệm an toàn, cách ly |
| SDK | Bộ thư viện phát triển cho một ngôn ngữ |
| Server tool | Tool chạy trên hạ tầng Anthropic |
| Session | Một phiên chạy của managed agent |
| Stop reason | Lý do Claude dừng (`end_turn`, `tool_use`, `max_tokens`…) |
| Stub | Hàm khung chưa cài đặt |
| System prompt | Chỉ dẫn hệ thống định hình vai trò |
| Tool runner | Tiện ích SDK tự chạy vòng lặp tool |
| Tool use | Claude yêu cầu dùng công cụ |

---

<a id="notes"></a>

## Ghi chú / Notes

- **Tên model** khác nhau giữa các bài (`claude-haiku-4-5`, `claude-sonnet-5`, `claude-opus-5`, `claude-*-5-5`) vì giữ nguyên theo từng bài. Bài 3 ghi các ID `claude-*-5-5` là mới nhất vào tháng 11/2026. Trước khi chạy code, hãy lấy ID hiện hành ở trang models overview.
- **Phiên bản tool và beta header** (vd. `web_search_20260209`, `mcp-client-2025-11-20`) có thể thay đổi; kiểm tra tài liệu chính thức khi dùng thật.
- **Video:** tài liệu dựa trên phần chữ, code và mô tả hình của bài học; nội dung video không được xem.
- **Chạy script Python:** dùng virtual environment và `pip install anthropic python-dotenv`; thêm `load_dotenv(".env.local")` vì Python không tự đọc file này. Trên Windows PowerShell: `py -m venv .venv` rồi `.venv\Scripts\Activate.ps1`.
- Còn lại **Claude Platform 101 Quiz (8 câu)** trên trang khóa học để bạn tự làm sau khi ôn.