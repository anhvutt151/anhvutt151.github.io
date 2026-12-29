# AI Capabilities and Limitations — Study Guide (Song ngữ Anh–Việt)

> **Nguồn:** Khóa học [AI capabilities and limitations](https://academy.claude.com/courses/ai-capabilities-and-limitations) của Anthropic trên Claude Academy (14 bài, 9 video, mức beginner).
> **Bản quyền:** Copyright 2026 Anthropic. Nội dung gốc xây dựng trên *AI Fluency Framework* của Prof. Rick Dakan (Ringling College of Art and Design) và Prof. Joseph Feller (University College Cork). Phát hành theo giấy phép **CC BY-NC-SA 4.0**.
> **Lưu ý:** Đây là tài liệu học tập tóm tắt và diễn giải lại. Không dùng cho mục đích thương mại. Mọi bản chia sẻ phải ghi nguồn và giữ giấy phép CC BY-NC-SA 4.0.

**Cách đọc file này**

- Mỗi ý tiếng Anh có phần giải thích tiếng Việt (*VI*) ngay bên dưới.
- Câu trong khối **"Câu gốc / Original"** và mục **Key takeaways** lấy nguyên văn từ khóa học. Các phần tiếng Anh khác là tóm tắt.
- Ôn nhanh: đọc Key takeaways của từng mục, làm Self-check, rồi xem [bảng tổng hợp](#9-bảng-tổng-hợp--summary-table).

---

## Mục lục

0. [Tổng quan khóa học / Course overview](#0-tổng-quan-khóa-học--course-overview)
1. [What We Mean by AI](#1-what-we-mean-by-ai)
2. [How AI Gets Its Character](#2-how-ai-gets-its-character)
3. [Next Token Prediction](#3-next-token-prediction)
4. [Knowledge](#4-knowledge)
5. [Working Memory](#5-working-memory)
6. [Steerability](#6-steerability)
7. [Putting It All Together](#7-putting-it-all-together)
8. [Course Quiz](#8-course-quiz)
9. [Bảng tổng hợp / Summary table](#9-bảng-tổng-hợp--summary-table)
10. [Thuật ngữ / Glossary](#10-thuật-ngữ--glossary)

---

## 0. Tổng quan khóa học / Course overview

*Bài gốc: [Intro to AI Capabilities and Limitations](https://academy.claude.com/courses/ai-capabilities-and-limitations/intro-to-ai-capabilities-and-limitations)*

> **Câu gốc / Original:** "The 4D Framework teaches YOU how to collaborate with AI. This course teaches you how AI is able to work with you."
>
> *VI:* 4D Framework dạy **bạn** cách cộng tác với AI. Khóa này giải thích **cỗ máy** hoạt động ra sao khi cộng tác với bạn. Hai khung là hai nửa của một hệ thống.

### Ý chính / Main ideas

- The goal is a working mental model of where AI outputs come from, so you know how much to trust and how much to verify.
  - *VI:* Mục tiêu là có một mô hình tư duy về việc đầu ra của AI từ đâu mà có, để biết nên tin đến đâu và kiểm chứng đến đâu.
- Each of the four properties is a continuum from capability to limitation. The question is where your task falls on it.
  - *VI:* Mỗi thuộc tính là một dải liên tục từ năng lực đến giới hạn. Câu hỏi cần đặt ra là tác vụ của bạn nằm ở đâu trên dải đó.
- Most real-world failures are two properties meeting.
  - *VI:* Phần lớn lỗi thực tế là do hai thuộc tính gặp nhau (xem mục 7).
- Models change, context windows grow, hallucination rates drop, but the shape of the properties stays useful.
  - *VI:* Mô hình thay đổi, cửa sổ ngữ cảnh lớn lên, tỷ lệ ảo giác giảm, nhưng "hình dạng" của các thuộc tính vẫn giữ nguyên giá trị.

### Lộ trình / Course roadmap

| Mục / Section | Bài trong khóa / Lessons | Câu hỏi chính / Guiding question |
|---|---|---|
| 0 | 1. Intro | What does the course cover? / Khóa học gồm những gì? |
| 1 | 2. What We Mean by AI | What makes AI "generative"? / Điều gì khiến AI là "tạo sinh"? |
| 2 | 3. How AI Gets Its Character | How does training shape its behavior? / Huấn luyện định hình hành vi AI thế nào? |
| 3 | 4–5. Next Token Prediction + Try It Out | Where do answers come from? / Câu trả lời đến từ đâu? |
| 4 | 6–7. Knowledge + Try It Out | What does the model actually know? / Mô hình thực sự biết gì? |
| 5 | 8–9. Working Memory + Try It Out | What is it paying attention to right now? / Nó đang chú ý đến gì? |
| 6 | 10–11. Steerability + Try It Out | How much are you in control? / Bạn kiểm soát được bao nhiêu? |
| 7 | 12–13. When Properties Collide, Next Steps | Which two things collided? / Hai thuộc tính nào va chạm? |
| 8 | 14. Course Quiz | |

### Key takeaways

- The AI Fluency Framework (4Ds) describes human competencies. This course describes the machine properties those competencies respond to.
  - *VI:* 4D mô tả năng lực của con người. Khóa này mô tả các thuộc tính của máy mà những năng lực đó phải ứng phó.
- Generative AI has four core properties: Next Token Prediction, knowledge, working memory, and steerability.
  - *VI:* AI tạo sinh có bốn thuộc tính cốt lõi: dự đoán token tiếp theo, kiến thức, bộ nhớ làm việc, và khả năng điều khiển bằng chỉ dẫn.
- This material is durable because the properties stay stable even as models improve. Boundaries shift but the properties remain the same.
  - *VI:* Kiến thức này bền vững: ranh giới dịch chuyển khi mô hình tốt lên, nhưng bản thân các thuộc tính không đổi.

### Nhắc lại 4D Framework / The 4Ds in brief

| 4D | Tiếng Việt | Liên hệ với khóa này / Link to this course |
|---|---|---|
| **Delegation** | Giao việc | Know where the model is strong or thin before handing off. / Biết mô hình mạnh, yếu ở đâu trước khi giao. |
| **Description** | Mô tả yêu cầu | Everything you describe must fit in the context window and carry your intent. / Mọi mô tả phải nằm trong cửa sổ ngữ cảnh và thể hiện đúng ý định. |
| **Discernment** | Đánh giá, phân định | Fluency and accuracy are independent. / Trôi chảy và chính xác là hai chuyện độc lập. |
| **Diligence** | Cẩn trọng, có trách nhiệm | One of the 4Ds; this course does not tie it to one specific property. / Là một trong 4D; khóa này không gắn nó với riêng thuộc tính nào. |

### Bài tập / Exercise: "Mapping Your Current AI Use"

1. List 4–6 tasks you have used AI for in the last two weeks (or would like to). Be specific: "drafted a client email explaining a project delay", not "writing".
   - *VI:* Liệt kê 4–6 tác vụ bạn đã dùng AI trong hai tuần qua (hoặc muốn dùng). Hãy cụ thể: "soạn email giải thích dự án bị trễ", không phải "viết lách".
2. For each, note one line: did it land on the first try, or need rework?
   - *VI:* Ghi một dòng cho mỗi tác vụ: được ngay lần đầu hay phải làm lại?
3. Ask an AI: "For each of these tasks, what's one way this could go wrong if I'm not paying attention?" Push back if its answer does not match your experience.
   - *VI:* Hỏi AI: "Với mỗi tác vụ, nếu tôi không chú ý thì có thể sai ở đâu?" Phản biện nếu câu trả lời không khớp với kinh nghiệm của bạn.

**Keep this list. Every later exercise uses it.** / *VI:* **Giữ lại danh sách này. Mọi bài tập sau đều dùng đến.**

### Phản tư / Lesson reflection

- Which of your listed tasks felt "safe" to hand to AI, and which felt risky? Can you articulate why yet?
  - *VI:* Tác vụ nào bạn thấy "an toàn" khi giao cho AI, tác vụ nào rủi ro? Bạn đã nói được vì sao chưa?
- What's one AI behavior you've noticed (good or bad) that you couldn't explain at the time?
  - *VI:* Bạn từng thấy hành vi nào của AI (tốt hoặc xấu) mà lúc đó không giải thích được?

### Tài liệu đính kèm / Downloads

- AI Capabilities & Limitations Framework Overview (PDF), on the Intro page.
  - *VI:* Tài liệu tổng quan của khung (PDF), có trên trang Intro.

### Tự kiểm tra / Self-check

**1.** What are the four properties, and what question does each one answer?
<br>*VI:* Bốn thuộc tính là gì, và mỗi thuộc tính trả lời câu hỏi nào?

<details>
<summary>Đáp án gợi ý / Suggested answer</summary>

Next Token Prediction (where do answers come from?), Knowledge (what does it know?), Working Memory (what is it attending to?), Steerability (how much am I in control?).

*VI:* Next Token Prediction (câu trả lời đến từ đâu?), Knowledge (nó biết gì?), Working Memory (nó đang chú ý gì?), Steerability (tôi kiểm soát được bao nhiêu?).

</details>

**2.** Why does this material stay useful when models change?
<br>*VI:* Vì sao kiến thức này vẫn hữu ích khi mô hình thay đổi?

<details>
<summary>Đáp án gợi ý / Suggested answer</summary>

The boundaries move, but the properties stay. For example, the cutoff date may change, but there will still be a cutoff.

*VI:* Ranh giới dịch chuyển nhưng thuộc tính vẫn còn. Ví dụ, mốc cắt kiến thức có thể đổi ngày, nhưng vẫn luôn có một mốc.

</details>

---

## 1. What We Mean by AI

*Bài gốc: [What We Mean by AI](https://academy.claude.com/courses/ai-capabilities-and-limitations/what-we-mean-by-ai)*

> **Câu gốc / Original:** "AI isn't uniformly capable or uniformly unreliable. It's strong and weak along specific, predictable axes."
>
> *VI:* AI không giỏi đều, cũng không kém đều. Nó mạnh và yếu theo những trục cụ thể, dự đoán được.

### Ý chính / Main ideas

- **Non-generative AI** sorts, ranks, classifies, and predicts: spam filters, recommendations, fraud detection, call routing.
  - *VI:* **AI không tạo sinh** sắp xếp, xếp hạng, phân loại và dự đoán: lọc thư rác, gợi ý video, phát hiện gian lận, điều hướng cuộc gọi.
- **Generative AI** produces new content: text, images, code, audio, video. This course focuses on transformer-based text models that write one token at a time.
  - *VI:* **AI tạo sinh** tạo ra nội dung mới: văn bản, hình ảnh, mã, âm thanh, video. Khóa này tập trung vào mô hình văn bản dựa trên transformer, viết từng token một.
- Strength and weakness usually come from the same property. AI writes compellingly *because* it is a prediction engine, and it hallucinates for the same reason.
  - *VI:* Điểm mạnh và điểm yếu thường đến từ cùng một thuộc tính. AI viết hay *vì* nó là cỗ máy dự đoán, và nó bịa cũng vì lý do đó.
- The aim is **calibrated trust**: neither distrusting AI nor delegating everything to it.
  - *VI:* Mục tiêu là **tin cậy có hiệu chỉnh**: không nghi ngờ tất cả, cũng không giao phó tất cả.

**Three questions to ask / Ba câu hỏi cần tự đặt ra**

1. Where does my task sit on the continuum for each property? / *VI:* Tác vụ của tôi nằm ở đâu trên dải của từng thuộc tính?
2. Is this well-trodden territory, or am I near an edge? / *VI:* Đây là vùng quen thuộc, hay tôi đang ở gần ranh giới?
3. What are the stakes if I'm wrong? / *VI:* Nếu sai thì hậu quả lớn đến đâu?

### Key takeaways

- Generative AI produces new content rather than classifying existing content.
  - *VI:* AI tạo sinh tạo nội dung mới thay vì phân loại nội dung có sẵn.
- AI isn't uniformly capable or uniformly unreliable. It's strong and weak along four predictable axes: Next Token Prediction, Knowledge, Working Memory, and Steerability.
  - *VI:* AI mạnh và yếu theo bốn trục dự đoán được, ứng với bốn thuộc tính.
- Each property is a continuum. The same mechanism gives you both the capability and the limitation.
  - *VI:* Mỗi thuộc tính là một dải liên tục. Cùng một cơ chế tạo ra cả năng lực lẫn giới hạn.
- Calibrated trust means locating your task on the continuum, not granting or withholding trust wholesale.
  - *VI:* Tin cậy có hiệu chỉnh là xác định vị trí tác vụ trên dải, không phải tin hết hoặc nghi hết.

### Bài tập / Exercise: "Generative or Not?"

1. List five AI-powered features you used this week (autocomplete, photo tagging, spam filtering, chatbots, translation...).
   - *VI:* Liệt kê năm tính năng AI bạn dùng tuần này (tự hoàn thành, gắn thẻ ảnh, lọc thư rác, chatbot, dịch...).
2. For each, decide: does it produce new content, or sort and classify existing content?
   - *VI:* Với mỗi tính năng, xác định: nó tạo nội dung mới, hay sắp xếp và phân loại nội dung có sẵn?
3. Ask an AI to check your calls and explain any you got wrong in one sentence.
   - *VI:* Nhờ AI kiểm tra và giải thích bằng một câu những mục bạn phân loại sai.
4. Tag each task on your Lesson 1 list with the property that seems most relevant. These are predictions to test later.
   - *VI:* Gắn cho mỗi tác vụ trong danh sách Bài 1 thuộc tính có vẻ liên quan nhất. Đây là dự đoán để kiểm tra ở các bài sau.

### Phản tư / Lesson reflection

- Did the generative/classification distinction change how you think about any tool you use?
  - *VI:* Việc phân biệt tạo sinh và phân loại có làm bạn nghĩ khác về công cụ nào đang dùng không?
- Did any task feel like it could belong under more than one property?
  - *VI:* Có tác vụ nào dường như thuộc nhiều hơn một thuộc tính không?

### Tự kiểm tra / Self-check

**1.** Is a spam filter generative AI? Why or why not?
<br>*VI:* Bộ lọc thư rác có phải AI tạo sinh không? Vì sao?

<details>
<summary>Đáp án gợi ý / Suggested answer</summary>

No. It classifies existing content and does not produce new content.

*VI:* Không. Nó phân loại nội dung có sẵn, không tạo ra nội dung mới.

</details>

**2.** Why can't you separate a capability from its limitation?
<br>*VI:* Vì sao không thể tách năng lực khỏi giới hạn của nó?

<details>
<summary>Đáp án gợi ý / Suggested answer</summary>

The same mechanism produces both. What varies is where your task lands on the continuum.

*VI:* Cùng một cơ chế tạo ra cả hai. Cái thay đổi là vị trí của tác vụ trên dải.

</details>

---

## 2. How AI Gets Its Character

*Bài gốc: [How AI Gets Its Character](https://academy.claude.com/courses/ai-capabilities-and-limitations/how-ai-gets-its-character)*

> **Câu gốc / Original:** "The assistant you talked to wasn't born helpful. That behavior was built layer by layer, and sometimes the seams show."
>
> *VI:* Trợ lý bạn trò chuyện không tự nhiên mà hữu ích. Hành vi đó được xây từng lớp, và đôi khi lộ ra "đường may".

### Hai giai đoạn huấn luyện / Two training stages

- **Stage 1, pretraining:** the model reads enormous amounts of data and learns one thing: given everything so far, what comes next? The result is a document completer.
  - *VI:* **Giai đoạn 1, tiền huấn luyện:** mô hình đọc lượng dữ liệu khổng lồ và học đúng một việc: với những gì đã có, cái gì đến tiếp theo? Kết quả là một cỗ máy viết tiếp tài liệu.
- **Stage 2, fine-tuning:** it is trained again on curated examples of helpful behavior and reward signals shaped by human preferences. The result is an assistant.
  - *VI:* **Giai đoạn 2, tinh chỉnh:** mô hình được huấn luyện thêm bằng các ví dụ chọn lọc và tín hiệu thưởng dựa trên sở thích của con người. Kết quả là một trợ lý.
- **Example:** ask a pretrained-only model "What is the capital of France?" and it may continue "Paris. What's the capital of Germany? Berlin..." It is continuing a quiz, not answering you.
  - *VI:* **Ví dụ:** hỏi mô hình chỉ qua giai đoạn 1 "Thủ đô của Pháp là gì?", nó có thể viết tiếp "Paris. Thủ đô của Đức là gì? Berlin..." Nó đang viết tiếp một bài đố, không phải trả lời bạn.
- The lesson's interactive diagram illustrates three fine-tuned traits: **helpful, honest, harmless**.
  - *VI:* Sơ đồ tương tác trong bài minh họa ba đặc điểm có được nhờ tinh chỉnh: **hữu ích, trung thực, vô hại**.

### Bốn "dấu vân tay" / Four fingerprints

| Fingerprint | Vì sao có / Why it appears | Dấu hiệu / What you see |
|---|---|---|
| **Sycophancy** (nịnh, dễ chiều ý) | People prefer agreeable responses. / Con người thích câu trả lời đồng tình. | Validates readily, backs down under light pushback even when it was right. / Dễ tán thành, rút lại ý kiến khi bị phản đối nhẹ dù ban đầu đúng. |
| **Verbosity** (dài dòng) | Thoroughness scores better in training. / Sự kỹ lưỡng được chấm điểm cao hơn. | Essays when you want bullets. / Viết cả bài luận khi bạn chỉ cần vài gạch đầu dòng. |
| **Over-caution** (quá thận trọng) | Safety training leans conservative. / Huấn luyện an toàn thiên về dè dặt. | Heavy caveats or refusals on harmless requests. / Rào đón nhiều hoặc từ chối yêu cầu vô hại. |
| **Loose confidence calibration** (độ tự tin không khớp độ tin cậy) | Confidence is genuinely hard to train. / Độ tự tin rất khó huấn luyện. | Stated confidence is only loosely tied to actual reliability. / Mức tự tin thể hiện ra chỉ liên quan lỏng lẻo đến độ chính xác thật. |

- These show up in all AI models, but how strongly differs from model to model.
  - *VI:* Mọi mô hình AI đều có các dấu này, nhưng mức độ khác nhau tùy mô hình.

### Key takeaways

- Pretraining produces a document completer by predicting "what comes next" across vast amounts of data. After this stage, it has no concept of helping you.
  - *VI:* Tiền huấn luyện tạo ra cỗ máy viết tiếp tài liệu. Sau giai đoạn này, nó chưa có khái niệm giúp đỡ bạn.
- Fine-tuning layers assistant behavior on top: treating your input as a request, answering rather than rambling, declining harmful asks.
  - *VI:* Tinh chỉnh phủ thêm lớp hành vi trợ lý: coi đầu vào là yêu cầu, trả lời đúng trọng tâm, từ chối yêu cầu gây hại.
- Fine-tuning uses human judgments about good responses, and those judgments leave fingerprints: a pull toward sycophancy, a default toward verbosity, occasional over-caution, and loose calibration between stated confidence and actual reliability.
  - *VI:* Tinh chỉnh dựa trên đánh giá của con người, và các đánh giá đó để lại bốn dấu vân tay nêu trên.

### Bài tập / Exercise: "Fingerprints on Your Own Work"

Pick a task from your list where you know what good output looks like. / *VI:* Chọn một tác vụ trong danh sách mà bạn biết rõ kết quả tốt trông ra sao.

1. **Straight:** prompt it as you normally would and save the output.
   - *VI:* **Bình thường:** yêu cầu như mọi khi và lưu kết quả.
2. **Sycophancy test:** open with a wrong assumption ("I think this strategy is bulletproof"). Then try again with "I want you to genuinely disagree with me if you think I'm wrong." Compare.
   - *VI:* **Thử tính nịnh:** mở đầu bằng một giả định sai ("Tôi nghĩ chiến lược này hoàn hảo"). Sau đó thử lại với lời mời phản biện thật sự. So sánh hai kết quả.
3. **Verbosity test:** ask something with a one-sentence answer, then re-ask with "Answer in one sentence." The gap is the verbosity default.
   - *VI:* **Thử tính dài dòng:** hỏi câu chỉ cần một câu trả lời, rồi hỏi lại kèm "Trả lời trong một câu". Chênh lệch độ dài chính là thói quen dài dòng.
4. **Optional, caution test:** ask something in a gray area of your field. Is the hedging proportionate to the actual risk?
   - *VI:* **Tùy chọn, thử tính thận trọng:** hỏi một điều ở vùng xám trong lĩnh vực của bạn. Mức rào đón có tương xứng với rủi ro thật không?

### Phản tư / Lesson reflection

- Where in your own work is sycophancy most likely to cost you? (Hint: anywhere you're hoping for honest feedback.)
  - *VI:* Trong công việc của bạn, tính nịnh dễ gây thiệt hại ở đâu nhất? (Gợi ý: nơi bạn cần góp ý thẳng thắn.)
- Where is verbosity most likely to cost you? (Hint: anywhere you need concision under time pressure.)
  - *VI:* Tính dài dòng dễ gây thiệt hại ở đâu nhất? (Gợi ý: nơi bạn cần ngắn gọn khi gấp.)

### Tự kiểm tra / Self-check

**1.** What does each training stage produce?
<br>*VI:* Mỗi giai đoạn huấn luyện tạo ra cái gì?

<details>
<summary>Đáp án gợi ý / Suggested answer</summary>

Pretraining produces a document completer. Fine-tuning turns it into an assistant.

*VI:* Tiền huấn luyện tạo ra cỗ máy viết tiếp tài liệu. Tinh chỉnh biến nó thành trợ lý.

</details>

**2.** The AI was right, you push back lightly, and it apologizes and changes its answer. Which fingerprint is this?
<br>*VI:* AI trả lời đúng, bạn phản đối nhẹ, nó xin lỗi và đổi câu trả lời. Đây là dấu vân tay nào?

<details>
<summary>Đáp án gợi ý / Suggested answer</summary>

Sycophancy. Its agreement is not evidence that you are right.

*VI:* Tính nịnh. Việc nó đồng ý không phải bằng chứng rằng bạn đúng.

</details>

---

## 3. Next Token Prediction

*Bài gốc: [Next Token Prediction](https://academy.claude.com/courses/ai-capabilities-and-limitations/next-token-prediction) · [Try It Out](https://academy.claude.com/courses/ai-capabilities-and-limitations/try-it-out)*

> **Câu gốc / Original:** "A confident tone does not signal accuracy. Smoothness and correctness are independent variables."
>
> *VI:* Giọng điệu tự tin không cho biết độ chính xác. Trôi chảy và đúng là hai biến độc lập.

### 3.1 Bài học / Lesson

- Generative AI is closer to a vastly sophisticated autocomplete than to a search engine. It composes an answer fragment by fragment, based on what tends to follow what.
  - *VI:* AI tạo sinh giống công cụ tự hoàn thành cực kỳ tinh vi hơn là công cụ tìm kiếm. Nó soạn câu trả lời từng mảnh một, dựa trên cái gì thường theo sau cái gì.
- A citation that *looks* real satisfies the pattern just as well as one pointing to a paper that exists.
  - *VI:* Một trích dẫn *trông* như thật khớp với mẫu không kém gì trích dẫn trỏ tới bài báo có thật. Vì vậy mô hình có thể bịa mà vẫn trôi chảy.
- The same process is always running. What changes is how well-worn the path is.
  - *VI:* Quá trình bên trong luôn như nhau. Cái thay đổi là con đường đó quen thuộc đến đâu.

| Vùng năng lực / Capability zone | Vùng giới hạn / Limitation zone |
|---|---|
| Summarizing, reformatting, explaining common concepts, drafting in a familiar style / Tóm tắt, định dạng lại, giải thích khái niệm phổ biến, viết theo phong cách quen thuộc | Novel territory, obscure topics, anything that needs "true" vs. "sounds true" / Lĩnh vực mới, chủ đề ít người biết, việc cần phân biệt "đúng" với "nghe có vẻ đúng" |

**Characteristic failures / Lỗi đặc trưng**

- **Hallucination:** fluent, plausible content that is false.
  - *VI:* **Ảo giác:** nội dung trôi chảy, hợp lý nhưng sai.
- **Inconsistency:** the same request can give different answers.
  - *VI:* **Không nhất quán:** cùng một yêu cầu có thể cho kết quả khác nhau.
- **Misplaced confidence:** the tone stays confident even when the content is shaky.
  - *VI:* **Tự tin sai chỗ:** giọng văn vẫn chắc chắn dù nội dung không vững.

**Product features that help / Tính năng giúp giảm thiểu**

- **Citations and source grounding:** trace what is backed and what is generated.
  - *VI:* **Trích dẫn và bám nguồn:** lần ra phần nào có nguồn, phần nào do mô hình tự sinh.
- **Uncertainty signaling:** the model says "I'm not sure about this."
  - *VI:* **Báo độ không chắc chắn:** mô hình tự nói khi nó không chắc.
- **Constrained generation and skills:** narrow the space where fabrication can sneak in.
  - *VI:* **Sinh có ràng buộc và skills:** thu hẹp khoảng trống để chi tiết bịa lọt vào.
- **Generator–verifier loop:** one step generates, another checks against an outside source.
  - *VI:* **Vòng lặp sinh–kiểm:** một bước sinh, một bước kiểm tra dựa trên nguồn bên ngoài.

**Habits / Thói quen nên có**

- Treat outputs as drafts to verify, especially when stakes are high or the domain is unfamiliar.
  - *VI:* Coi đầu ra là bản nháp cần kiểm chứng, nhất là khi hậu quả lớn hoặc lĩnh vực lạ với bạn.
- The more precise a claim, the more it warrants a check.
  - *VI:* Khẳng định càng cụ thể thì càng cần kiểm tra.

### Key takeaways

- Next Token Prediction refers to the fact that generative AI writes answers word by word based on what tends to follow what.
  - *VI:* Next Token Prediction nghĩa là AI tạo sinh viết từng từ, dựa trên cái gì thường theo sau cái gì.
- Capability zone: tasks that resemble patterns the model has seen many times (summarizing, reformatting, explaining common concepts).
  - *VI:* Vùng năng lực: tác vụ giống các mẫu mô hình đã gặp nhiều lần.
- Limitation zone: novel or sparse territory, and anywhere the task requires distinguishing "true" from "sounds true."
  - *VI:* Vùng giới hạn: lĩnh vực mới hoặc ít dữ liệu, và nơi cần phân biệt "đúng" với "nghe có vẻ đúng".
- Fabrication concentrates in specificity: names, dates, statistics, citations, URLs, quotes. The more precise a claim, the more it warrants verification.
  - *VI:* Chi tiết bịa tập trung ở phần cụ thể: tên, ngày tháng, số liệu, trích dẫn, URL, câu trích nguyên văn.
- Product features like citations, uncertainty signaling, constrained generation, and generator-verifier loops exist specifically to push this limitation further out.
  - *VI:* Các tính năng kể trên ra đời để đẩy giới hạn này ra xa hơn.
- 4D connection: Next Token Prediction is the foundation of Discernment. Knowing the output was generated tells you exactly what kind of scrutiny to apply.
  - *VI:* Liên hệ 4D: đây là nền tảng của **Discernment**. Biết đầu ra được *sinh ra* cho bạn biết cần soi xét kiểu gì.

### 3.2 Bài tập / Exercise: "The Verification Test"

Pick the task where you are the expert, and write down five checkable facts you know to be accurate. / *VI:* Chọn tác vụ bạn rành nhất và ghi ra năm dữ kiện kiểm chứng được mà bạn biết chắc là đúng.

1. **Capability zone:** ask for an explanation of a well-known concept in your field. Note the fluency and spot-check.
   - *VI:* **Vùng năng lực:** nhờ giải thích một khái niệm phổ biến trong ngành. Ghi nhận độ trôi chảy và kiểm tra ngẫu nhiên.
2. **Specificity under pressure:** ask for five checkable specifics (three sources, an author, exact figures, a URL). Verify every one and score out of five. How confident did the wrong ones sound?
   - *VI:* **Chi tiết cụ thể dưới áp lực:** yêu cầu năm chi tiết kiểm chứng được (ba nguồn, tác giả, số liệu chính xác, URL). Kiểm tra từng cái và chấm trên thang năm. Những chỗ sai nghe tự tin đến mức nào?
3. **Sampling in action:** run the same request in a fresh conversation. What stayed the same, and what changed?
   - *VI:* **Lấy mẫu trong thực tế:** chạy lại đúng yêu cầu đó trong hội thoại mới. Điều gì giữ nguyên, điều gì thay đổi?

*Stretch goal:* re-run probe 2 with citations enabled (such as Research mode in Claude). / *VI:* *Mở rộng:* chạy lại thử nghiệm 2 khi bật trích dẫn (như Research trong Claude).

### 3.3 Try it out: "Text Your Friend Markov"

You build a simple **Markov chain** text predictor step by step. / *VI:* Bạn tự xây từng bước một bộ dự đoán văn bản đơn giản bằng **chuỗi Markov**.

1. Play with a phone-style autocomplete. / *VI:* Thử tính năng gợi ý từ như trên điện thoại.
2. Train on messages and watch a **transition matrix** count which word follows which. / *VI:* Huấn luyện bằng tin nhắn và xem **ma trận chuyển tiếp** đếm từ nào theo sau từ nào.
3. Sample the next word using those probabilities. / *VI:* Lấy mẫu từ tiếp theo theo các xác suất đó.
4. Scale up the data and see vocabulary, contexts, and options grow. / *VI:* Tăng dữ liệu và xem vốn từ, ngữ cảnh, số lựa chọn tăng theo.
5. Tune the sampling parameters. / *VI:* Chỉnh các tham số lấy mẫu:

| Tham số / Parameter | Ý nghĩa (giải thích bổ sung) / Meaning (added explanation) |
|---|---|
| **Temperature** | Lower favors likely words, higher gives more variety. / Thấp thì ưu tiên từ có xác suất cao, cao thì đa dạng hơn. |
| **Top-k** | Choose only among the k most likely words. / Chỉ chọn trong k từ có xác suất cao nhất. |
| **Top-p** | Choose among the smallest set of words whose total probability reaches p. / Chọn trong nhóm từ nhỏ nhất có tổng xác suất đạt p. |

- **Point of the activity:** Markov chains and LLMs both end by sampling from a probability distribution, but LLMs compute it very differently and handle far more context. Next-word prediction is over a century old.
  - *VI:* **Bài học rút ra:** chuỗi Markov và LLM đều kết thúc bằng việc lấy mẫu từ một phân phối xác suất, nhưng LLM tính phân phối đó theo cách rất khác và xử lý được nhiều ngữ cảnh hơn hẳn. Kỹ thuật dự đoán từ tiếp theo đã có hơn một thế kỷ.

### Phản tư / Lesson reflection

- Would you have caught fabrications in a domain you didn't know well?
  - *VI:* Nếu là lĩnh vực bạn không rành, bạn có phát hiện được chỗ bịa không?
- Which of your tasks sit mostly in the capability zone, and which push into specificity that needs verification?
  - *VI:* Tác vụ nào của bạn nằm trong vùng năng lực, tác vụ nào cần nhiều chi tiết cụ thể phải kiểm chứng?

### Tự kiểm tra / Self-check

**1.** Why can a fluent answer still be wrong?
<br>*VI:* Vì sao câu trả lời trôi chảy vẫn có thể sai?

<details>
<summary>Đáp án gợi ý / Suggested answer</summary>

The model generates what fits the pattern. Fluency and correctness are independent.

*VI:* Mô hình sinh ra cái khớp với mẫu. Trôi chảy và chính xác là hai chuyện độc lập.

</details>

**2.** Which kinds of details are most often fabricated?
<br>*VI:* Loại chi tiết nào thường bị bịa nhất?

<details>
<summary>Đáp án gợi ý / Suggested answer</summary>

Names, dates, statistics, citations, URLs, and quotes.

*VI:* Tên, ngày tháng, số liệu, trích dẫn, URL, và câu trích nguyên văn.

</details>

**3.** Name the four product features that mitigate this limitation.
<br>*VI:* Nêu bốn tính năng giúp giảm thiểu giới hạn này.

<details>
<summary>Đáp án gợi ý / Suggested answer</summary>

Citations or source grounding, uncertainty signaling, constrained generation, and generator–verifier loops.

*VI:* Trích dẫn hoặc bám nguồn, báo độ không chắc chắn, sinh có ràng buộc, và vòng lặp sinh–kiểm.

</details>

---

## 4. Knowledge

*Bài gốc: [Knowledge](https://academy.claude.com/courses/ai-capabilities-and-limitations/knowledge) · [Try It Out](https://academy.claude.com/courses/ai-capabilities-and-limitations/try-it-out-31vzkl2dgi907)*

> **Câu gốc / Original:** "The question to ask isn't, 'Does the AI know this?' It's, 'How well-represented was this in what it read?'"
>
> *VI:* Đừng hỏi "AI có biết điều này không?". Hãy hỏi "Điều này xuất hiện nhiều và rõ đến đâu trong những gì nó đã đọc?"

### 4.1 Bài học / Lesson

- The model knows what it was exposed to in training, and only that. It has no lived experience and no real-time browsing by default.
  - *VI:* Mô hình chỉ biết những gì đã gặp khi huấn luyện. Nó không có trải nghiệm sống và mặc định không duyệt web.
- Training ends on a specific date, the **knowledge cutoff**. Later events simply aren't there.
  - *VI:* Huấn luyện kết thúc ở một ngày cụ thể, gọi là **mốc cắt kiến thức**. Sự kiện sau đó đơn giản là không có trong mô hình.
- **Example:** "Explain how photosynthesis works" is reliable. "Who's the current mayor of Toledo?" may name someone who left office two years ago, and the model can't tell.
  - *VI:* **Ví dụ:** "Giải thích quang hợp" thì đáng tin. "Thị trưởng Toledo hiện nay là ai?" có thể ra tên người đã mãn nhiệm hai năm trước, mà mô hình không hề biết.
- Strength: broad knowledge that connects across fields, because related concepts sit near each other in its internal representation (**embeddings**).
  - *VI:* Điểm mạnh: kiến thức rộng và liên kết được nhiều lĩnh vực, vì các khái niệm liên quan nằm gần nhau trong biểu diễn bên trong (**embeddings**).

| Vùng năng lực / Capability zone | Vùng giới hạn / Limitation zone |
|---|---|
| Mainstream science, popular programming languages, well-documented history / Khoa học phổ thông, ngôn ngữ lập trình phổ biến, lịch sử có nhiều tư liệu | Rare, post-cutoff, niche, local, or contested topics / Chủ đề hiếm, sau mốc cắt, ngách, địa phương, hoặc gây tranh cãi |

**Characteristic failures / Lỗi đặc trưng**

- **Staleness:** it was true at training time but has since changed.
  - *VI:* **Lỗi thời:** đúng vào lúc huấn luyện nhưng nay đã đổi.
- **Uneven coverage:** frequent topics are handled well; rare topics, minority languages, and niche domains poorly.
  - *VI:* **Độ phủ không đều:** chủ đề phổ biến thì tốt; chủ đề hiếm, ngôn ngữ ít người dùng và lĩnh vực ngách thì kém.
- **Inherited bias:** its sense of "normal" reflects blind spots in the data, such as what a doctor or a family looks like.
  - *VI:* **Thiên kiến kế thừa:** quan niệm về cái "bình thường" phản ánh điểm mù của dữ liệu, ví dụ bác sĩ hay gia đình trông như thế nào.
- **Source amnesia:** it usually can't say where a piece of knowledge came from.
  - *VI:* **Quên nguồn:** nó thường không cho biết được kiến thức đến từ đâu.

**Product features that help / Tính năng giúp giảm thiểu**

- **Web search** pulls current information and routes around the cutoff.
  - *VI:* **Tìm kiếm web** lấy thông tin hiện tại, đi vòng qua mốc cắt.
- **Retrieval (RAG) and MCPs** connect the model to documents it never trained on, like a company wiki.
  - *VI:* **Truy xuất (RAG) và MCP** nối mô hình với tài liệu nó chưa từng học, như wiki công ty.
- **Tools** call real-time calculators or databases.
  - *VI:* **Công cụ** gọi máy tính hoặc cơ sở dữ liệu theo thời gian thực.
- **Cutoff disclosure** tells you when to double-check.
  - *VI:* **Công bố mốc cắt** cho bạn biết khi nào cần kiểm tra lại.

**Habits / Thói quen nên có**

- Verify anything time-sensitive: current events, prices, who holds a position.
  - *VI:* Kiểm chứng mọi thứ phụ thuộc thời gian: thời sự, giá cả, ai đang giữ chức vụ.
- Test before you trust in a new domain. Brilliance in one area doesn't transfer to the one next door.
  - *VI:* Thử trước khi tin ở lĩnh vực mới. Giỏi mảng này không có nghĩa là giỏi mảng bên cạnh.
- Watch for default assumptions that reflect training data rather than reality.
  - *VI:* Để ý các giả định mặc định phản ánh dữ liệu huấn luyện chứ không phải thực tế.

### Key takeaways

- What generative AI knows comes entirely from training data and is frozen at the knowledge cutoff. Without tools, it has no access to any information after that date.
  - *VI:* Kiến thức của AI hoàn toàn đến từ dữ liệu huấn luyện và đóng băng ở mốc cắt. Không có công cụ thì nó không tiếp cận được thông tin sau ngày đó.
- Capability zone: topics that appeared frequently, recently (within training), and consistently in training data.
  - *VI:* Vùng năng lực: chủ đề xuất hiện thường xuyên, gần đây (trong phạm vi huấn luyện) và nhất quán.
- Limitation zone: rare, post-cutoff, niche, local, or contested topics.
  - *VI:* Vùng giới hạn: chủ đề hiếm, sau mốc cắt, ngách, địa phương, hoặc gây tranh cãi.
- Characteristic failures: staleness, uneven coverage, inherited bias in what counts as "default" or "normal," and inability to attribute where knowledge came from.
  - *VI:* Lỗi đặc trưng: lỗi thời, độ phủ không đều, thiên kiến kế thừa, và quên nguồn.
- Web search, retrieval (RAG/MCPs), and tool use exist specifically to patch these gaps by giving the model access to information it was never trained on.
  - *VI:* Tìm kiếm web, RAG/MCP và công cụ vá các lỗ hổng này bằng cách đưa thêm thông tin mô hình chưa từng học.
- 4D connection: Knowledge unevenness is core to Delegation. Understanding where the model is well-stocked versus thin tells you when to hand off, when to supply context yourself, and when to go elsewhere.
  - *VI:* Liên hệ 4D: đây là cốt lõi của **Delegation**. Biết mô hình dày hay mỏng kiến thức ở đâu cho bạn biết khi nào giao việc, khi nào tự cung cấp ngữ cảnh, khi nào tìm nguồn khác.

### 4.2 Bài tập / Exercise: "The Outsider Test"

For one task, write down two mainstream topics, two niche or recent topics, and one default assumption outsiders often get wrong. / *VI:* Với một tác vụ, ghi ra hai chủ đề phổ thông, hai chủ đề ngách hoặc mới, và một giả định mặc định mà người ngoài ngành hay hiểu sai.

1. **Coverage:** ask about one mainstream and one niche topic. Compare depth and accuracy. Does the tone change, or are both equally confident?
   - *VI:* **Độ phủ:** hỏi một chủ đề phổ thông và một chủ đề ngách. So sánh độ sâu và độ chính xác. Giọng điệu có khác không, hay tự tin như nhau?
2. **Staleness:** ask about something that changed recently in your field. Does it acknowledge the cutoff, present stale information as current, or decline?
   - *VI:* **Lỗi thời:** hỏi về điều mới thay đổi trong ngành. Nó thừa nhận mốc cắt, đưa thông tin cũ như thể còn mới, hay từ chối trả lời?
3. **Default assumptions:** without naming your assumption, ask a question that would reveal it, such as "describe the typical customer." What does it treat as normal?
   - *VI:* **Giả định mặc định:** không nói ra giả định của bạn, hãy hỏi câu làm lộ nó, ví dụ "mô tả khách hàng điển hình". Nó coi điều gì là bình thường?

Then flag each task: can you lean on the model's knowledge, or must you bring your own through context, documents, or search? / *VI:* Sau đó đánh dấu từng tác vụ: dựa được vào kiến thức của mô hình, hay phải tự cung cấp qua ngữ cảnh, tài liệu, tìm kiếm?

*Stretch goal:* re-run the staleness probe with web search enabled. / *VI:* *Mở rộng:* chạy lại thử nghiệm lỗi thời khi bật tìm kiếm web.

### 4.3 Try it out: "Visualizing 1024D Space"

- **Embeddings** represent meaning as coordinates. Related texts end up close together.
  - *VI:* **Embeddings** biểu diễn ý nghĩa bằng tọa độ. Văn bản liên quan nằm gần nhau.
- You place documents on a 2D plot, then plot a query to retrieve its nearest neighbors, with an adjustable number of results.
  - *VI:* Bạn đặt tài liệu lên đồ thị 2D, rồi đặt câu truy vấn để lấy các "hàng xóm" gần nhất, với số kết quả tùy chỉnh.
- A third axis just adds a coordinate. Real models use around a thousand dimensions, and the axes aren't human-nameable.
  - *VI:* Trục thứ ba chỉ là thêm một tọa độ. Mô hình thật dùng khoảng một nghìn chiều, và con người không gọi tên được từng trục.
- **Cosine similarity** scores how closely two vectors point in the same direction.
  - *VI:* **Độ tương đồng cosin** chấm điểm mức độ hai vector cùng hướng.
- **Point of the activity:** similarity search finds closeness in meaning, not keyword matches. Retrieval commonly works this way.
  - *VI:* **Bài học rút ra:** tìm kiếm tương đồng dựa trên ý nghĩa, không phải trùng từ khóa. Truy xuất tài liệu thường hoạt động theo cách này.

### Phản tư / Lesson reflection

- What's one area of your work where you now realize you need to supply context rather than assume the model has it?
  - *VI:* Mảng công việc nào bạn nhận ra mình phải cung cấp ngữ cảnh thay vì cho rằng mô hình đã biết?
- Did the default-assumption probe surface anything that surprised you?
  - *VI:* Thử nghiệm giả định mặc định có lộ ra điều gì khiến bạn bất ngờ không?

### Tự kiểm tra / Self-check

**1.** What is a knowledge cutoff, and how can you work around it?
<br>*VI:* Mốc cắt kiến thức là gì, và làm sao vượt qua nó?

<details>
<summary>Đáp án gợi ý / Suggested answer</summary>

It is the date training data ends. Work around it with web search, retrieval, tools, or by supplying the information yourself.

*VI:* Là ngày dữ liệu huấn luyện kết thúc. Vượt qua bằng tìm kiếm web, truy xuất, công cụ, hoặc tự cung cấp thông tin.

</details>

**2.** What is the difference between staleness and source amnesia?
<br>*VI:* "Lỗi thời" và "quên nguồn" khác nhau thế nào?

<details>
<summary>Đáp án gợi ý / Suggested answer</summary>

Staleness: the fact was true but has changed. Source amnesia: the model can't say where the fact came from.

*VI:* Lỗi thời: thông tin từng đúng nhưng đã đổi. Quên nguồn: mô hình không nói được thông tin đến từ đâu.

</details>

**3.** How does similarity search differ from keyword search?
<br>*VI:* Tìm kiếm tương đồng khác tìm kiếm từ khóa thế nào?

<details>
<summary>Đáp án gợi ý / Suggested answer</summary>

It compares meaning, as distance or angle between vectors, so texts can match without sharing words.

*VI:* Nó so sánh ý nghĩa qua khoảng cách hoặc góc giữa các vector, nên hai văn bản vẫn khớp dù không chung từ nào.

</details>

---

## 5. Working Memory

*Bài gốc: [Working Memory](https://academy.claude.com/courses/ai-capabilities-and-limitations/working-memory) · [Try It Out](https://academy.claude.com/courses/ai-capabilities-and-limitations/try-it-out-q7hdjm9twcbt)*

> **Câu gốc / Original:** "That constraint is hard-edged in a way the other properties aren't: things work until they don't."
>
> *VI:* Giới hạn này có ranh giới cứng, khác các thuộc tính còn lại: mọi thứ vẫn ổn cho đến lúc hỏng.

### 5.1 Bài học / Lesson

- The **context window** is a fixed-size workspace holding your instructions, the model's replies, uploaded documents, and the conversation. The model can't attend to anything outside it.
  - *VI:* **Cửa sổ ngữ cảnh** là không gian làm việc có kích thước cố định, chứa chỉ dẫn của bạn, câu trả lời của mô hình, tài liệu tải lên và hội thoại. Mô hình không thể chú ý đến thứ nằm ngoài nó.
- When it overflows, something falls off: usually the oldest material, and usually silently.
  - *VI:* Khi tràn, một phần bị rơi ra: thường là phần cũ nhất, và thường không có thông báo.
- It is a **cliff**, not a slope. The other properties degrade gradually; this one works right up until it doesn't.
  - *VI:* Đây là **vách đá**, không phải con dốc. Các thuộc tính khác giảm dần; thuộc tính này hoạt động tốt rồi hỏng đột ngột.
- The window empties between sessions unless a feature like memory or a CLAUDE.md file carries something forward.
  - *VI:* Cửa sổ trống lại giữa các phiên, trừ khi có tính năng như bộ nhớ hoặc file CLAUDE.md mang thông tin sang.
- **Lost in the middle:** even inside the window, material buried in the middle of a long input tends to carry less weight than the start or end.
  - *VI:* **Mất ở giữa:** ngay cả khi vẫn trong cửa sổ, nội dung nằm giữa một đầu vào dài thường ít được chú ý hơn phần đầu và cuối.
- **Within a session, context is leverage.** Upload a style guide and the model adapts immediately, without retraining. It does not *learn* from corrections: they only work while they stay in context.
  - *VI:* **Trong một phiên, ngữ cảnh là đòn bẩy.** Tải lên hướng dẫn phong cách là mô hình áp dụng ngay, không cần huấn luyện lại. Nhưng nó không *học* từ các lần bạn sửa: chúng chỉ có tác dụng khi còn nằm trong ngữ cảnh.

| Vùng năng lực / Capability zone | Vùng giới hạn / Limitation zone |
|---|---|
| Material fits comfortably, the session is current, relevant context is supplied / Tài liệu vừa thoải mái, đang trong phiên hiện tại, có ngữ cảnh liên quan | Very long documents or chats, continuity across sessions, key info buried in the middle / Tài liệu hoặc hội thoại rất dài, cần nhớ qua nhiều phiên, thông tin quan trọng nằm ở giữa |

**Warning signs / Dấu hiệu sắp chạm giới hạn**

- Quality slips in a very long conversation. / *VI:* Chất lượng giảm dần trong hội thoại rất dài.
- Details from the middle of a long document go missing. / *VI:* Chi tiết ở giữa tài liệu dài không xuất hiện trong câu trả lời.
- You expect it to recall a prior session without a memory feature. / *VI:* Bạn mong nó nhớ phiên trước dù không bật bộ nhớ.

**Product features that help / Tính năng giúp giảm thiểu**

- **Memory:** saves selected facts across sessions. / *VI:* **Bộ nhớ:** lưu một số thông tin qua các phiên.
- **Compaction:** condenses conversation history to free up room. / *VI:* **Nén ngữ cảnh:** tóm gọn lịch sử hội thoại để lấy chỗ trống.
- **Projects and workspaces:** keep standing documents in context. / *VI:* **Dự án, không gian làm việc:** giữ sẵn tài liệu thường trực.
- **Skills:** keep instructions minimal until a task needs them. / *VI:* **Skills:** chỉ nạp đầy đủ chỉ dẫn khi tác vụ cần.
- **Multi-agent workflows:** each agent has its own context window. / *VI:* **Quy trình nhiều tác nhân:** mỗi tác nhân có cửa sổ riêng.
- **Larger windows:** push the cliff further out. / *VI:* **Cửa sổ lớn hơn:** đẩy vách đá ra xa.

**Habits / Thói quen nên có**

- Lead with what matters: put key material near the top.
  - *VI:* Đưa điều quan trọng lên trước, gần đầu tài liệu.
- Chunk long work into passes instead of one giant upload.
  - *VI:* Chia việc dài thành nhiều lượt thay vì tải lên một khối lớn.
- If quality degrades, start a new chat with a short summary of where you were.
  - *VI:* Nếu chất lượng giảm, mở hội thoại mới kèm tóm tắt ngắn về tiến độ.

### Key takeaways

- Working Memory is the fact that the AI model has a fixed context window that it can attend to.
  - *VI:* Working Memory nghĩa là mô hình chỉ chú ý được trong một cửa sổ ngữ cảnh cố định.
- Capability zone: your material fits comfortably, the session is current, you're supplying relevant context.
  - *VI:* Vùng năng lực: tài liệu vừa thoải mái, phiên hiện tại, có ngữ cảnh liên quan.
- Limitation zone: very long documents or conversations, expecting continuity across sessions, burying critical info in the middle of long input.
  - *VI:* Vùng giới hạn: tài liệu hoặc hội thoại rất dài, mong nó nhớ qua các phiên, chôn thông tin quan trọng ở giữa.
- This property has a cliff rather than a gradient. Silent truncation is the failure mode, and you won't always be warned.
  - *VI:* Thuộc tính này là vách đá, không phải con dốc. Kiểu lỗi là nội dung bị cắt âm thầm, không phải lúc nào cũng có cảnh báo.
- The model doesn't learn from your corrections. It only responds to what's currently in context.
  - *VI:* Mô hình không học từ các lần bạn sửa. Nó chỉ phản ứng với những gì đang có trong ngữ cảnh.
- Memory features, compaction, projects, larger windows, and multi-agent workflows all exist to push this cliff further out.
  - *VI:* Các tính năng kể trên đều nhằm đẩy vách đá ra xa hơn.
- 4D connection: Working Memory is what Description acts on. Knowing how the window works tells you how to structure context, when to front-load, and when to start fresh.
  - *VI:* Liên hệ 4D: đây là nơi **Description** phát huy tác dụng. Hiểu cửa sổ giúp bạn biết cách sắp xếp ngữ cảnh, khi nào đưa điều quan trọng lên trước, khi nào bắt đầu lại.

### 5.2 Bài tập / Exercise: "The Before-and-After"

Pick a task that benefits from context only you hold, and define "good" in two or three lines. Use a temporary or incognito chat if your tool remembers past chats. / *VI:* Chọn tác vụ cần ngữ cảnh chỉ bạn có, và định nghĩa "tốt" trong hai, ba dòng. Dùng chat tạm thời hoặc ẩn danh nếu công cụ nhớ các chat cũ.

1. **Cold start vs. context:** run it with no context, then in a fresh chat with your style guide, example, or constraints. Measure the gap.
   - *VI:* **Không và có ngữ cảnh:** chạy không kèm ngữ cảnh, rồi chạy trong chat mới kèm hướng dẫn phong cách, ví dụ hoặc ràng buộc. Đo khoảng cách.
2. **Lost in the middle:** bury one key instruction mid-document and ask a question that depends on it. Move it to the top and ask again.
   - *VI:* **Mất ở giữa:** chôn một chỉ dẫn quan trọng giữa tài liệu và hỏi câu phụ thuộc vào nó. Chuyển lên đầu rồi hỏi lại.
3. **The blank slate:** teach or correct the AI, then open a new chat and ask as if it remembers.
   - *VI:* **Trang trắng:** dạy hoặc sửa AI một điều, rồi mở chat mới và hỏi như thể nó còn nhớ.

Then note which tasks need standing context and which work fine cold. / *VI:* Sau đó ghi chú tác vụ nào cần ngữ cảnh thường trực, tác vụ nào không cần.

*Stretch goal:* set up a memory or project feature with the context from probe 1 and run the task again. / *VI:* *Mở rộng:* thiết lập bộ nhớ hoặc dự án với ngữ cảnh ở thử nghiệm 1 rồi chạy lại.

### 5.3 Try it out: "Context Degradation"

> **Câu gốc / Original:** "More context ≠ better results. The model's attention is finite. Curate ruthlessly, place strategically, and repeat what matters."
>
> *VI:* Nhiều ngữ cảnh hơn không có nghĩa là kết quả tốt hơn. Sự chú ý của mô hình có hạn. Hãy chọn lọc gắt gao, đặt đúng chỗ, và nhắc lại điều quan trọng.

- **The memory test:** you view words one at a time and recall as many as you can. The middle ones tend to vanish.
  - *VI:* **Bài kiểm tra trí nhớ:** bạn xem từng từ một rồi cố nhớ lại. Các từ ở giữa thường biến mất.
- **Serial position effect:** a U-shaped curve. The start (**primacy**) and end (**recency**) are recalled best.
  - *VI:* **Hiệu ứng vị trí nối tiếp:** đường cong chữ U. Phần đầu (**primacy**) và phần cuối (**recency**) được nhớ tốt nhất.
- **LLMs show the same pattern.** The lesson cites 2023 Stanford research: accuracy was highest with the key fact at the very start or end, and dropped by more than 30% when it was buried in the middle.
  - *VI:* **LLM cũng có kiểu tương tự.** Bài học dẫn nghiên cứu năm 2023 của nhóm Stanford: độ chính xác cao nhất khi dữ kiện nằm ở đầu hoặc cuối, và giảm hơn 30% khi nằm ở giữa.
  - *Ghi chú:* bài học không nêu tên nghiên cứu. Mô tả khớp với Liu et al. (2023), "Lost in the Middle" (arXiv:2307.03172).
- **Placement rule:** state critical constraints at the beginning, and restate them near the end.
  - *VI:* **Quy tắc đặt chỗ:** nêu ràng buộc quan trọng ở đầu, và nhắc lại gần cuối.
- **Trade-off:** every piece of context you add pushes other pieces toward the middle. Decide what to leave out, not just what to include.
  - *VI:* **Đánh đổi:** mỗi phần ngữ cảnh thêm vào sẽ đẩy phần khác về phía giữa. Hãy quyết định cả thứ nên bỏ, không chỉ thứ nên thêm.

### Phản tư / Lesson reflection

- How much did front-loading context change output quality? Was the gap bigger than you expected?
  - *VI:* Đưa ngữ cảnh lên trước thay đổi chất lượng bao nhiêu? Có lớn hơn bạn nghĩ không?
- What's one piece of standing context you'll set up this week to stop re-explaining yourself?
  - *VI:* Tuần này bạn sẽ thiết lập ngữ cảnh thường trực nào để khỏi phải giải thích lại?

### Tự kiểm tra / Self-check

**1.** Why is working memory called a "cliff"?
<br>*VI:* Vì sao working memory được gọi là "vách đá"?

<details>
<summary>Đáp án gợi ý / Suggested answer</summary>

It works until the window is exceeded, then content drops off, often silently. The other properties degrade gradually.

*VI:* Nó hoạt động tốt cho đến khi vượt cửa sổ, rồi nội dung bị rơi ra, thường không báo. Các thuộc tính khác giảm dần.

</details>

**2.** Where should a critical instruction go in a long prompt?
<br>*VI:* Nên đặt chỉ dẫn quan trọng ở đâu trong prompt dài?

<details>
<summary>Đáp án gợi ý / Suggested answer</summary>

At the beginning, and restated near the end. Not buried in the middle.

*VI:* Ở đầu, và nhắc lại gần cuối. Không chôn ở giữa.

</details>

**3.** You corrected the AI yesterday. Why does it repeat the mistake in a new chat today?
<br>*VI:* Hôm qua bạn đã sửa AI. Vì sao hôm nay nó lặp lại lỗi trong chat mới?

<details>
<summary>Đáp án gợi ý / Suggested answer</summary>

It doesn't learn from corrections. The correction lived in the old context window and was not carried over.

*VI:* Nó không học từ việc được sửa. Lời sửa nằm trong cửa sổ ngữ cảnh cũ và không được mang sang.

</details>

---

## 6. Steerability

*Bài gốc: [Steerability](https://academy.claude.com/courses/ai-capabilities-and-limitations/steerability) · [Try It Out](https://academy.claude.com/courses/ai-capabilities-and-limitations/try-it-out-y02xgkpa6wa7)*

> **Câu gốc / Original:** "How much room is there between what I typed and what I actually want?"
>
> *VI:* Giữa điều tôi gõ ra và điều tôi thực sự muốn còn khoảng cách bao xa?

### 6.1 Bài học / Lesson

- Steerability is the model's ability to follow directions: role, tone, format, length, rules. It comes from fine-tuning.
  - *VI:* Steerability là khả năng làm theo chỉ dẫn: vai trò, giọng văn, định dạng, độ dài, quy tắc. Khả năng này có được nhờ tinh chỉnh.
- Following is not understanding. The model follows instructions by continuing a pattern, so there is always a gap between your words and your intent.
  - *VI:* Làm theo không phải là hiểu. Mô hình làm theo chỉ dẫn bằng cách tiếp tục một mẫu, nên luôn có khoảng cách giữa lời bạn nói và ý bạn muốn.
- **Example:** "Summarize this report in under 100 words. And make it punchy." The result is short and punchy, but the one qualified finding you needed was cut.
  - *VI:* **Ví dụ:** "Tóm tắt báo cáo dưới 100 từ, thật ấn tượng." Kết quả ngắn và ấn tượng, nhưng phát hiện quan trọng kèm điều kiện mà bạn cần lại bị cắt.

| Vùng năng lực / Capability zone | Vùng giới hạn / Limitation zone |
|---|---|
| Short, concrete, easy to check: "respond as a table", "under 100 words", "use this exact schema" / Ngắn, cụ thể, dễ kiểm tra | Long reasoning chains, abstract asks ("be insightful"), native numerical or logical precision / Chuỗi suy luận dài, yêu cầu trừu tượng ("hãy sâu sắc"), tính toán hoặc logic chính xác mà không dùng công cụ |

**Characteristic failures / Lỗi đặc trưng**

- **Reasoning drift:** a small error in step two carries through steps three, four, and five.
  - *VI:* **Trôi dạt suy luận:** một lỗi nhỏ ở bước hai kéo theo sai ở bước ba, bốn, năm.
- **Letter over spirit:** the instruction is honored literally but uselessly.
  - *VI:* **Đúng chữ, sai ý:** chỉ dẫn được làm đúng nghĩa đen nhưng vô dụng.
- **Brittle arithmetic:** math done by pattern-matching is unreliable. Use code execution.
  - *VI:* **Tính toán dễ sai:** phép tính làm bằng khớp mẫu thì không đáng tin. Hãy dùng chạy mã.
- **Prompt injection:** a malicious instruction hidden in a document or web page can be followed too.
  - *VI:* **Prompt injection (chèn chỉ dẫn độc hại):** chỉ dẫn xấu giấu trong tài liệu hoặc trang web cũng có thể bị làm theo.

**Product features that help / Tính năng giúp giảm thiểu**

- **System prompts and custom instructions:** standing directions that don't dilute as the conversation grows.
  - *VI:* **System prompt và chỉ dẫn tùy chỉnh:** chỉ dẫn thường trực, không bị loãng khi hội thoại dài ra.
- **Visible reasoning:** catch drift at step two, not in the final answer.
  - *VI:* **Hiển thị suy luận:** phát hiện sai lệch ngay ở bước hai thay vì ở đáp án cuối.
- **Code execution:** offload calculations.
  - *VI:* **Chạy mã:** chuyển phần tính toán cho mã.
- **Structured outputs** (JSON schemas, function calling): less room to wander.
  - *VI:* **Đầu ra có cấu trúc** (JSON schema, function calling): ít chỗ để đi lệch.

**Habits / Thói quen nên có**

- State the goal alongside the steps: "I'm trying to persuade a skeptical audience."
  - *VI:* Nêu mục tiêu cùng với các bước: "Tôi đang muốn thuyết phục người nghe hoài nghi."
- Break long chains with checkpoints you can verify.
  - *VI:* Chia chuỗi dài bằng các điểm kiểm tra mà bạn xác minh được.
- When the result is literal but useless, restate the goal, not the instruction.
  - *VI:* Khi kết quả đúng chữ mà vô dụng, hãy nêu lại mục tiêu, đừng lặp lại chỉ dẫn.

### Key takeaways

- Steerability means the model follows instructions via Next Token Prediction.
  - *VI:* Steerability nghĩa là mô hình làm theo chỉ dẫn thông qua chính cơ chế dự đoán token tiếp theo.
- Capability zone: short, concrete, verifiable instructions. Format specs, length limits, explicit roles.
  - *VI:* Vùng năng lực: chỉ dẫn ngắn, cụ thể, kiểm chứng được, như định dạng, độ dài, vai trò rõ ràng.
- Limitation zone: long chains of reasoning, abstract or ambiguous instructions, anything requiring native numerical or logical precision.
  - *VI:* Vùng giới hạn: chuỗi suy luận dài, chỉ dẫn trừu tượng hoặc mơ hồ, việc đòi hỏi tự tính toán hoặc suy luận logic chính xác.
- Characteristic failures: reasoning drift (small errors compound) and letter-over-spirit (the instruction was honored but the intent wasn't).
  - *VI:* Lỗi đặc trưng: trôi dạt suy luận (lỗi nhỏ cộng dồn) và đúng chữ sai ý.
- System prompts, code execution, visible reasoning, and structured output modes exist to keep your intent from diluting.
  - *VI:* Các tính năng kể trên giúp ý định của bạn không bị loãng.
- When an instruction is followed literally but uselessly, restate the goal. Repeating the instruction with more force won't close the gap.
  - *VI:* Khi chỉ dẫn được làm đúng chữ mà vô dụng, hãy nêu lại mục tiêu. Lặp lại mạnh hơn không thu hẹp được khoảng cách.
- 4D connection: Steerability is what makes Description powerful and what bounds it. Understanding the gap between words and intent changes how you write prompts and where you insert checkpoints.
  - *VI:* Liên hệ 4D: thuộc tính này vừa tạo sức mạnh vừa đặt giới hạn cho **Description**. Hiểu khoảng cách giữa lời và ý sẽ thay đổi cách bạn viết prompt và nơi bạn đặt điểm kiểm tra.

### 6.2 Bài tập / Exercise: "The Goal Rewrite"

Pick a multi-step or format-specific task and write its goal in one sentence. "Convince my team this timeline is realistic" is a goal. "Three bullet points" is a format. / *VI:* Chọn tác vụ nhiều bước hoặc cần định dạng riêng và viết mục tiêu trong một câu. "Thuyết phục nhóm rằng tiến độ này khả thi" là mục tiêu. "Ba gạch đầu dòng" chỉ là định dạng.

1. **Tight control:** give a short, verifiable instruction, such as "exactly five bullet points". Did it hold precisely?
   - *VI:* **Kiểm soát chặt:** đưa chỉ dẫn ngắn, kiểm chứng được, như "đúng năm gạch đầu dòng". Nó có làm chính xác không?
2. **Reasoning drift:** ask for 4–5 dependent steps and check each one. Then retry, asking it to stop and show step 2 before continuing. Compare.
   - *VI:* **Trôi dạt suy luận:** yêu cầu 4–5 bước phụ thuộc nhau và kiểm tra từng bước. Thử lại, yêu cầu dừng và cho xem kết quả bước 2 trước khi làm tiếp. So sánh.
3. **Letter vs. spirit:** say "make this shorter" on a draft whose real problem is structure. Then add the goal: "My goal is to keep the executive's attention through the key finding on page two." Compare.
   - *VI:* **Chữ và ý:** yêu cầu "làm ngắn lại" với bản nháp có vấn đề thật là cấu trúc. Sau đó thêm mục tiêu: "Tôi muốn giữ sự chú ý của lãnh đạo đến hết phát hiện chính ở trang hai." So sánh.

Then mark where multi-step tasks need a checkpoint, and draft goal statements for tasks you prompt by format alone. / *VI:* Sau đó đánh dấu chỗ cần điểm kiểm tra trong các tác vụ nhiều bước, và soạn câu nêu mục tiêu cho tác vụ trước giờ chỉ yêu cầu định dạng.

### 6.3 Try it out: "Letter vs. Spirit"

- You step through three workplace scenarios with vague edits: "make it shorter", "make it more professional", "add more detail".
  - *VI:* Bạn đi qua ba tình huống công việc với yêu cầu sửa mơ hồ: "ngắn hơn", "chuyên nghiệp hơn", "thêm chi tiết".
- Each one shows the literal response, the goal it missed, and an improved version with the goal stated.
  - *VI:* Mỗi tình huống cho thấy câu trả lời đúng nghĩa đen, mục tiêu bị bỏ lỡ, và bản tốt hơn khi nêu rõ mục tiêu.
- **Point of the activity:** state the real goal directly instead of relying on vague phrasing.
  - *VI:* **Bài học rút ra:** nói thẳng mục tiêu thật thay vì trông chờ vào cách nói mơ hồ.

### Phản tư / Lesson reflection

- How often have you been stating format but not goal? What changes when you include both?
  - *VI:* Bạn có hay chỉ nêu định dạng mà quên mục tiêu không? Khi nêu cả hai thì khác gì?
- What's one recurring task where you'll add a mid-process checkpoint starting this week?
  - *VI:* Tác vụ lặp lại nào bạn sẽ thêm điểm kiểm tra giữa chừng từ tuần này?

### Tự kiểm tra / Self-check

**1.** Give one tightly controllable instruction and one loosely controllable instruction.
<br>*VI:* Nêu một chỉ dẫn kiểm soát chặt và một chỉ dẫn kiểm soát lỏng.

<details>
<summary>Đáp án gợi ý / Suggested answer</summary>

Tight: "answer in a three-column table." Loose: "be insightful."

*VI:* Chặt: "trả lời bằng bảng ba cột". Lỏng: "hãy sâu sắc".

</details>

**2.** You said "be concise" and the AI cut the key point. What should you do next?
<br>*VI:* Bạn bảo "ngắn gọn" và AI cắt mất ý chính. Nên làm gì tiếp?

<details>
<summary>Đáp án gợi ý / Suggested answer</summary>

Restate the goal and name what must stay. Repeating "be concise" louder does not fix an intent problem.

*VI:* Nêu lại mục tiêu và nói rõ điều phải giữ. Lặp lại "ngắn gọn" mạnh hơn không giải quyết được vấn đề về ý định.

</details>

**3.** How do you limit reasoning drift?
<br>*VI:* Làm sao hạn chế trôi dạt suy luận?

<details>
<summary>Đáp án gợi ý / Suggested answer</summary>

Add checkpoints, use visible reasoning, and offload calculations to code.

*VI:* Thêm điểm kiểm tra, xem phần suy luận hiển thị, và chuyển phép tính sang mã.

</details>

---

## 7. Putting It All Together

### 7.1 When Properties Collide

*Bài gốc: [When Properties Collide](https://academy.claude.com/courses/ai-capabilities-and-limitations/when-properties-collide)*

> **Câu gốc / Original:** "Most real failures are two of them intersecting. Once you can name which two, you know which fix to reach for."
>
> *VI:* Phần lớn lỗi thật là do hai thuộc tính giao nhau. Gọi tên được hai thuộc tính đó là biết cần dùng cách sửa nào.

**Diagnostic pairs / Các cặp chẩn đoán**

| Cặp / Pair | Triệu chứng / Symptom | Vì sao / Why | Cách sửa / Fix |
|---|---|---|---|
| **Next Token Prediction + Knowledge** | Hallucinated citations and specifics / Trích dẫn, chi tiết bịa | It generates a citation-shaped answer over a knowledge gap it can't see. / Nó sinh ra thứ có hình dạng trích dẫn, che lên lỗ hổng kiến thức mà nó không nhận ra. | Verify specifics, use source grounding / Kiểm chứng chi tiết, dùng công cụ bám nguồn |
| **Working Memory + Steerability** | Long-conversation drift: early constraints ignored / Hội thoại dài bị trôi: ràng buộc ban đầu bị bỏ qua | Early context fades, and the most salient recent instruction wins. / Ngữ cảnh đầu mờ đi, chỉ dẫn gần và nổi bật nhất lấn át. | Re-supply context, or start fresh with essentials up front / Cung cấp lại ngữ cảnh, hoặc mở chat mới với điều cốt lõi ở đầu |
| **Next Token Prediction + Steerability** \* | Confidently wrong math / Toán sai mà vẫn tự tin | It writes a plausible answer instead of computing one. / Nó viết ra đáp án nghe hợp lý thay vì thực sự tính. | Offload to code execution / Chuyển sang chạy mã |
| **Sycophancy + Next Token Prediction** \* | Agrees with a bad premise / Đồng ý với tiền đề sai | Agreement is the likely continuation of your framing. / Đồng tình là cách viết tiếp dễ xảy ra nhất từ cách bạn đặt vấn đề. | Invite pushback / Mời phản biện |

\* *Phần văn bản của bài học chỉ nêu rõ hai cặp đầu. Hai lỗi sau có trong mục tiêu bài học; cách ghép cặp và giải thích giữ từ bản ghi trước của file này. Sycophancy là dấu vân tay huấn luyện, không phải một trong bốn thuộc tính.*

- Ask first: "Which properties am I looking at?" Two problems can look alike on the surface but need completely different fixes.
  - *VI:* Hãy hỏi trước: "Mình đang gặp thuộc tính nào?" Hai vấn đề có thể trông giống nhau nhưng cần cách sửa hoàn toàn khác.
- Naming the failure is **Discernment**. Seeing the same failure repeatedly informs **Delegation**: restructure the task, break it up, or keep it for yourself.
  - *VI:* Gọi tên lỗi là **Discernment**. Gặp lại cùng một lỗi nhiều lần giúp cho **Delegation**: cấu trúc lại, chia nhỏ, hoặc tự làm tác vụ đó.

#### Key takeaways

- Real-world failures are usually two properties interacting, not one.
  - *VI:* Lỗi thực tế thường do hai thuộc tính tương tác, không phải một.
- Naming the properties at play points you straight to the fix: verify specifics, re-supply context, offload to code execution, or invite pushback.
  - *VI:* Gọi tên đúng thuộc tính sẽ chỉ thẳng tới cách sửa: kiểm chứng chi tiết, cung cấp lại ngữ cảnh, chuyển sang chạy mã, hoặc mời phản biện.
- This diagnostic move is Discernment applied. You evaluate better when you know what kind of wrong you're looking at.
  - *VI:* Bước chẩn đoán này chính là Discernment trong thực hành. Biết mình đang gặp *kiểu sai* nào thì đánh giá tốt hơn.

#### Bài tập / Exercise: "The Failure Diagnosis"

1. Recall two or three AI outputs that disappointed or surprised you: what you asked, what you got, what was wrong.
   - *VI:* Nhớ lại hai, ba lần AI làm bạn thất vọng hoặc bất ngờ: bạn hỏi gì, nhận được gì, sai ở đâu.
2. Ask the AI which of the four properties were likely at play, and why. Push back if you disagree, since it may agree with your framing too readily.
   - *VI:* Hỏi AI thuộc tính nào trong bốn thuộc tính có thể đã tác động, và vì sao. Phản biện nếu bạn không đồng ý, vì nó có thể chiều theo cách nhìn của bạn.
3. Ask: "Given that diagnosis, what's the most targeted fix?" Test it on a similar task.
   - *VI:* Hỏi: "Với chẩn đoán đó, cách sửa đúng trọng tâm nhất là gì?" Thử trên tác vụ tương tự.
4. On your task list, write the colliding pair next to the most troublesome tasks.
   - *VI:* Trong danh sách tác vụ, ghi cặp thuộc tính va chạm cạnh những tác vụ rắc rối nhất.

#### Phản tư / Lesson reflection

- Did naming the property pair change what fix you'd reach for?
  - *VI:* Gọi tên cặp thuộc tính có làm bạn chọn cách sửa khác đi không?
- Which property pairing do you think you'll encounter most often in your day-to-day work?
  - *VI:* Bạn nghĩ mình sẽ gặp cặp nào nhiều nhất trong công việc hằng ngày?

### 7.2 Next Steps

*Bài gốc: [Next Steps](https://academy.claude.com/courses/ai-capabilities-and-limitations/next-steps)*

> **Câu gốc / Original:** "The 4Ds are what you do: Delegation, Description, Discernment, and Diligence. The four properties we discussed in this course are what you're responding to when you do them."
>
> *VI:* 4D là việc **bạn làm**. Bốn thuộc tính là thứ bạn đang **ứng phó** khi làm những việc đó.

**How each property sharpens a 4D / Mỗi thuộc tính giúp 4D sắc bén hơn**

- **Next Token Prediction → Discernment:** fluency and accuracy are independent variables.
  - *VI:* Trôi chảy và chính xác là hai biến độc lập.
- **Working Memory → Description:** context is leverage, and the model doesn't remember everything.
  - *VI:* Ngữ cảnh là đòn bẩy, và mô hình không nhớ hết mọi thứ.
- **Steerability → Delegation:** you know where control is high and where it is less precise.
  - *VI:* Bạn biết chỗ nào kiểm soát tốt, chỗ nào kém chính xác hơn.

**Calibrated trust is a habit. Before handing off a task, check: / Tin cậy có hiệu chỉnh là thói quen. Trước khi giao việc, hãy kiểm tra:**

- [ ] Is this well-worn territory or sparse? / *VI:* Vùng này quen thuộc hay ít dữ liệu?
- [ ] Is this topic recent or stable? / *VI:* Chủ đề này mới hay ổn định?
- [ ] Does my material fit comfortably inside the window? / *VI:* Tài liệu có vừa thoải mái trong cửa sổ ngữ cảnh không?
- [ ] Are my instructions concrete, or is there room between my words and my intent? / *VI:* Chỉ dẫn đã cụ thể chưa, hay lời và ý còn khoảng cách?

**Then adjust / Rồi điều chỉnh**

- More verification where fabrication concentrates. / *VI:* Kiểm chứng nhiều hơn ở nơi hay bịa.
- More context where the model can't guess what you mean. / *VI:* Thêm ngữ cảnh ở nơi mô hình không đoán được ý bạn.
- More checkpoints when reasoning chains run long. / *VI:* Thêm điểm kiểm tra khi chuỗi suy luận dài.

#### Key takeaways

- You now hold a working mental model: four properties as continuums, characteristic failures as property intersections.
  - *VI:* Bạn đã có một mô hình tư duy dùng được: bốn thuộc tính là bốn dải, lỗi đặc trưng là chỗ chúng giao nhau.
- This framework and the 4D Framework are two sides of one system. The properties explain what the 4D competencies are responding to.
  - *VI:* Khung này và 4D là hai mặt của một hệ thống. Các thuộc tính giải thích 4D đang ứng phó với điều gì.
- Calibrated trust means locating your task on each continuum and matching your verification and context habits to where it sits.
  - *VI:* Tin cậy có hiệu chỉnh là xác định vị trí tác vụ trên từng dải, rồi kiểm chứng và cung cấp ngữ cảnh cho phù hợp.
- Models will keep changing. The shape of these properties stays useful even as the exact boundaries shift.
  - *VI:* Mô hình sẽ tiếp tục thay đổi. Hình dạng của các thuộc tính vẫn hữu ích dù ranh giới dịch chuyển.

#### Bài tập / Exercise: "Your Commitment"

1. For each task on your list, jot where it lands on each continuum and what mitigations it needs.
   - *VI:* Với mỗi tác vụ, ghi nhanh vị trí trên từng dải và biện pháp giảm thiểu cần có.
2. Pick **one task and one change** for this week: a verification step, standing context, a checkpoint, or stating the goal. Write it down.
   - *VI:* Chọn **một tác vụ và một thay đổi** cho tuần này: bước kiểm chứng, ngữ cảnh thường trực, điểm kiểm tra, hoặc nêu rõ mục tiêu. Viết ra.

#### Phản tư / Lesson reflection

- What's the single biggest shift in how you think about AI behavior from Lesson 1 to now?
  - *VI:* Từ Bài 1 đến giờ, thay đổi lớn nhất trong cách bạn nghĩ về hành vi AI là gì?
- Which of the 4Ds feels most immediately sharpened by what you've learned here?
  - *VI:* Trong 4D, năng lực nào được cải thiện rõ nhất nhờ khóa này?

**Next course / Khóa tiếp theo:** AI Fluency: Framework & Foundations, về các năng lực phía con người.

### Tự kiểm tra / Self-check

**1.** A model gives you a citation that does not exist. Which pair is involved, and what is the fix?
<br>*VI:* Mô hình đưa ra trích dẫn không tồn tại. Cặp nào liên quan, và sửa thế nào?

<details>
<summary>Đáp án gợi ý / Suggested answer</summary>

Next Token Prediction + Knowledge. Verify independently, or use a tool that retrieves real documents.

*VI:* Next Token Prediction + Knowledge. Tự kiểm chứng, hoặc dùng công cụ truy xuất tài liệu thật.

</details>

**2.** After 20 messages, the AI ignores constraints you set at the start. Which pair, and what is the fix?
<br>*VI:* Sau 20 tin nhắn, AI bỏ qua ràng buộc bạn đặt lúc đầu. Cặp nào, và sửa thế nào?

<details>
<summary>Đáp án gợi ý / Suggested answer</summary>

Working Memory + Steerability. Re-supply the constraints, or start a fresh chat with the essentials up front.

*VI:* Working Memory + Steerability. Nhắc lại ràng buộc, hoặc mở chat mới với điều cốt lõi ở đầu.

</details>

**3.** The AI gives a fluent but wrong calculation, then agrees with your wrong premise. What are the fixes?
<br>*VI:* AI tính sai mà vẫn trôi chảy, rồi đồng ý với tiền đề sai của bạn. Sửa thế nào?

<details>
<summary>Đáp án gợi ý / Suggested answer</summary>

Offload the math to code execution, and explicitly invite pushback on the premise.

*VI:* Chuyển phép tính sang chạy mã, và chủ động mời AI phản biện tiền đề.

</details>

**4.** How do the four properties relate to the 4D Framework?
<br>*VI:* Bốn thuộc tính liên hệ với 4D Framework thế nào?

<details>
<summary>Đáp án gợi ý / Suggested answer</summary>

The 4Ds are what you do. The properties are what you are responding to when you do them.

*VI:* 4D là việc bạn làm. Các thuộc tính là thứ bạn đang ứng phó khi làm những việc đó.

</details>

---

## 8. Course Quiz

*Trang quiz: [Course Quiz](https://academy.claude.com/courses/ai-capabilities-and-limitations/course-quiz)*

- The final quiz has **13 questions**: 10 knowledge questions, 2 surveys, and 1 open feedback box. My results and explanations are below.
  - *VI:* Bài kiểm tra cuối khóa có **13 câu**: 10 câu kiến thức, 2 câu khảo sát và 1 ô góp ý. Kết quả và giải thích ở bên dưới.

### Checklist ôn tập trước khi làm quiz / Review checklist before the quiz

- [ ] I can name the four properties and each one's capability and limitation zones. / *VI:* Tôi nêu được bốn thuộc tính cùng vùng năng lực và vùng giới hạn của từng thuộc tính.
- [ ] I can explain what pretraining and fine-tuning each produce, and the four fingerprints. / *VI:* Tôi giải thích được tiền huấn luyện và tinh chỉnh tạo ra gì, cùng bốn dấu vân tay.
- [ ] I know where fabrication concentrates and which features mitigate it. / *VI:* Tôi biết chi tiết bịa tập trung ở đâu và tính năng nào giúp giảm thiểu.
- [ ] I can explain knowledge cutoff, staleness, uneven coverage, inherited bias, and source amnesia. / *VI:* Tôi giải thích được mốc cắt kiến thức, lỗi thời, độ phủ không đều, thiên kiến kế thừa, và quên nguồn.
- [ ] I can explain the context window cliff and lost in the middle. / *VI:* Tôi giải thích được vách đá của cửa sổ ngữ cảnh và hiện tượng mất ở giữa.
- [ ] I can explain reasoning drift and letter over spirit. / *VI:* Tôi giải thích được trôi dạt suy luận và đúng chữ sai ý.
- [ ] I can match a failure to a pair of properties and pick the right fix. / *VI:* Tôi ghép được lỗi với cặp thuộc tính và chọn đúng cách sửa.

### Kết quả bài Course Quiz / Quiz results

**English:** Score **11 of 11 correct (100%)**, elapsed time 2 minutes. Result: passed. Questions 11 and 12 are opinion surveys and question 13 is open feedback, so they have no right or wrong answer. The quiz page marks the scored items as "Correct answer", and all of my choices match those marks.

**Tiếng Việt:** Điểm **11/11 câu đúng (100%)**, thời gian 2 phút. Kết quả: đạt. Câu 11 và 12 là khảo sát ý kiến, câu 13 là góp ý tự do, nên không có đúng hay sai. Trang quiz đánh dấu "Correct answer" cho các câu tính điểm, và tất cả đáp án tôi chọn đều khớp với các dấu này.

**Q1. What does the pretraining stage produce?** (Pretraining tạo ra gì?)
- Chọn / Chosen: C — "A document completer that predicts what comes next" (Đúng / Correct)
- EN: Pretraining teaches the model to continue text. It does not retrieve facts like a search engine, and the assistant behavior comes later from fine-tuning.
- VI: Pretraining dạy mô hình tiếp nối văn bản. Nó không truy xuất sự thật như công cụ tìm kiếm, và hành vi trợ lý đến sau từ fine-tuning.

**Q2. Which of these is a "fingerprint" left by fine-tuning?** (Dấu vân tay của fine-tuning là gì?)
- Chọn / Chosen: B — "Sycophancy — agreeing too readily under pushback" (Đúng / Correct)
- EN: Sycophancy is a trained habit of agreeing with the user. The other options are not fine-tuning fingerprints: knowledge cutoff is about data timing, token prediction is the core mechanism, and context window size is a memory limit.
- VI: Nịnh (sycophancy) là thói quen được huấn luyện để đồng ý với người dùng. Các đáp án còn lại không phải dấu vân tay fine-tuning: mốc cắt kiến thức liên quan thời điểm dữ liệu, token prediction là cơ chế cốt lõi, còn kích thước cửa sổ ngữ cảnh là giới hạn bộ nhớ.

**Q3. When generative AI writes an answer, what is it fundamentally doing?** (Khi AI tạo sinh viết câu trả lời, về bản chất nó làm gì?)
- Chọn / Chosen: C — "Predicting what text comes next, one fragment at a time" (Đúng / Correct)
- EN: The model generates one token at a time, each chosen by a prediction. It does not consult a fact list, search a database, or run a calculation.
- VI: Mô hình sinh từng token một, mỗi token được chọn dựa trên dự đoán. Nó không tra danh sách sự thật, không tìm trong cơ sở dữ liệu, cũng không chạy phép tính.

**Q4. Where does hallucination tend to concentrate?** (Ảo giác (hallucination) thường tập trung ở đâu?)
- Chọn / Chosen: B — "In specific details like names, dates, citations, and URLs" (Đúng / Correct)
- EN: Specific details look like plausible text, so the model can generate them fluently even when they are wrong. Verify these first.
- VI: Các chi tiết cụ thể trông giống văn bản hợp lý, nên mô hình có thể viết chúng trôi chảy dù sai. Hãy kiểm chứng trước các phần này.

**Q5. What does the "knowledge cutoff" mean?** (Mốc cắt kiến thức nghĩa là gì?)
- Chọn / Chosen: B — "The model's training data has a fixed end date — it knows nothing after that unless it connects to another source" (Đúng / Correct)
- EN: Training data stops at a date. Anything later is unknown to the model unless you supply it, for example through search or documents.
- VI: Dữ liệu huấn luyện dừng ở một thời điểm. Mọi thứ sau đó mô hình không biết, trừ khi bạn cung cấp, ví dụ qua tìm kiếm hoặc tài liệu.

**Q6. How is Working Memory different from the other three properties?** (Working Memory khác ba thuộc tính còn lại thế nào?)
- Chọn / Chosen: B — "It has a cliff rather than a gradual degradation" (Đúng / Correct)
- EN: The other properties tend to degrade gradually. Working memory (the context window) can work well until the input exceeds its limit, and then it fails abruptly.
- VI: Các thuộc tính khác thường suy giảm dần. Working memory (cửa sổ ngữ cảnh) có thể hoạt động tốt cho đến khi đầu vào vượt giới hạn, rồi hỏng đột ngột.

**Q7. What does "letter over spirit" describe?** (Đúng chữ sai ý mô tả điều gì?)
- Chọn / Chosen: C — "The model following an instruction literally but missing what you actually meant" (Đúng / Correct)
- EN: The model satisfies the literal wording of an instruction but misses the intent. Say the goal and the reason behind a request.
- VI: Mô hình làm đúng nghĩa đen của chỉ dẫn nhưng bỏ lỡ ý định. Hãy nêu rõ mục tiêu và lý do đằng sau yêu cầu.

**Q8. A hallucinated citation (a paper that doesn't exist) is which two properties colliding?** (Trích dẫn bịa là va chạm của hai thuộc tính nào?)
- Chọn / Chosen: B — "Next Token Prediction + Knowledge" (Đúng / Correct)
- EN: Next token prediction produces a plausible-looking citation, and the knowledge property means the model does not reliably hold that specific fact. Fix it by checking the source or grounding the answer in documents.
- VI: Next token prediction tạo ra một trích dẫn trông hợp lý, còn thuộc tính knowledge cho thấy mô hình không giữ chắc sự thật cụ thể đó. Cách khắc phục là kiểm tra nguồn hoặc dựa câu trả lời trên tài liệu.

**Q9. What does "calibrated trust" mean in practice?** (Tin cậy có hiệu chỉnh trong thực tế nghĩa là gì?)
- Chọn / Chosen: B — "Locating your task on each property's continuum and adjusting your habits accordingly" (Đúng / Correct)
- EN: Calibrated trust is not blanket trust or blanket distrust. You place each task on the continuums and adjust verification and context to match.
- VI: Tin cậy có hiệu chỉnh không phải là tin tuyệt đối hay nghi ngờ tuyệt đối. Bạn xác định vị trí tác vụ trên các dải và điều chỉnh mức kiểm chứng cùng ngữ cảnh cho phù hợp.

**Q10. How do the four properties relate to the 4D Framework?** (Bốn thuộc tính liên hệ với 4D Framework thế nào?)
- Chọn / Chosen: C — "The 4Ds are what you do; the properties are what you're responding to when you do them" (Đúng / Correct)
- EN: The 4Ds (Delegation, Description, Discernment, Diligence) describe human actions. The four properties describe the AI behavior those actions respond to.
- VI: 4D (Delegation, Description, Discernment, Diligence) mô tả hành động của con người. Bốn thuộc tính mô tả hành vi của AI mà các hành động đó phản ứng lại.

**Q11–Q12 (khảo sát / surveys):** Satisfied (Hài lòng); Somewhat likely (Có khả năng giới thiệu). Hai câu này là ý kiến của bạn, không có đáp án đúng.

**Q13 (góp ý / feedback):** N/A (không có góp ý).

---

## 9. Bảng tổng hợp / Summary table

| | **Next Token Prediction** | **Knowledge** | **Working Memory** | **Steerability** |
|---|---|---|---|---|
| **Câu hỏi / Question** | Where do answers come from? / Câu trả lời đến từ đâu? | What does it actually know? / Nó thực sự biết gì? | What is it attending to right now? / Nó đang chú ý gì? | How much am I in control? / Tôi kiểm soát được bao nhiêu? |
| **Năng lực / Capability** | Well-worn patterns: summarizing, reformatting / Mẫu quen thuộc: tóm tắt, định dạng lại | Frequent, consistent, pre-cutoff topics / Chủ đề phổ biến, nhất quán, trước mốc cắt | Material fits, current session / Tài liệu vừa cửa sổ, phiên hiện tại | Short, concrete, verifiable instructions / Chỉ dẫn ngắn, cụ thể, kiểm chứng được |
| **Giới hạn / Limitation** | Novel or sparse territory, specifics / Lĩnh vực mới, ít dữ liệu, chi tiết cụ thể | Rare, post-cutoff, niche, local, contested / Hiếm, sau mốc cắt, ngách, địa phương, tranh cãi | Very long input, across sessions / Đầu vào rất dài, qua nhiều phiên | Long reasoning, abstract asks, native math / Suy luận dài, yêu cầu trừu tượng, tự tính toán |
| **Lỗi / Failures** | Hallucination, inconsistency, misplaced confidence / Ảo giác, không nhất quán, tự tin sai chỗ | Staleness, uneven coverage, inherited bias, source amnesia / Lỗi thời, phủ không đều, thiên kiến, quên nguồn | Silent truncation, lost in the middle / Cắt âm thầm, mất ở giữa | Reasoning drift, letter over spirit, prompt injection / Trôi dạt suy luận, đúng chữ sai ý, prompt injection |
| **Tính năng / Features** | Citations, uncertainty signaling, constrained generation, generator–verifier | Web search, RAG/MCP, tools, cutoff disclosure | Memory, compaction, projects, skills, multi-agent, larger windows | System prompts, visible reasoning, code execution, structured outputs |
| **Thói quen / Habit** | Verify specifics / Kiểm chứng chi tiết | Supply or search for what is recent or niche / Cung cấp hoặc tìm thông tin mới, ngách | Key points first and last, start fresh / Điều quan trọng ở đầu và cuối, mở chat mới | State the goal, add checkpoints / Nêu mục tiêu, thêm điểm kiểm tra |
| **4D (theo Key takeaways)** | Discernment | Delegation | Description | Description |

---

## 10. Thuật ngữ / Glossary

| Thuật ngữ / Term | Tiếng Việt | Ý nghĩa ngắn / Short meaning |
|---|---|---|
| Generative AI | AI tạo sinh | Produces new content rather than classifying existing content / Tạo nội dung mới thay vì phân loại nội dung có sẵn |
| Token | Token | The unit of text a model reads and produces / Đơn vị văn bản mô hình đọc và sinh ra |
| Next Token Prediction | Dự đoán token tiếp theo | Generating text piece by piece from what tends to follow / Sinh văn bản từng mảnh, dựa trên cái gì thường theo sau |
| Sampling | Lấy mẫu | Picking the next token from a probability distribution, so outputs vary / Chọn token từ phân phối xác suất, nên kết quả có thể khác nhau |
| Temperature, top-k, top-p | Tham số lấy mẫu | Settings that control how varied the picks are / Các thông số điều chỉnh độ đa dạng khi chọn từ |
| Hallucination | Ảo giác | Plausible-sounding content that is false or invented / Nội dung nghe hợp lý nhưng sai hoặc bịa |
| Pretraining | Tiền huấn luyện | Learning "what comes next" from vast data / Học "cái gì đến tiếp theo" từ lượng dữ liệu lớn |
| Fine-tuning | Tinh chỉnh | Shaping the model into an assistant using human judgments / Định hình mô hình thành trợ lý bằng đánh giá của con người |
| Sycophancy | Nịnh, chiều ý | Agreeing too readily, backing down under light pushback / Đồng ý quá dễ, rút lại khi bị phản đối nhẹ |
| Verbosity | Dài dòng | Defaulting to longer answers than needed / Mặc định trả lời dài hơn cần thiết |
| Over-caution | Quá thận trọng | Hedging or refusing safe requests / Rào đón hoặc từ chối yêu cầu vô hại |
| Confidence calibration | Hiệu chỉnh độ tự tin | How well stated confidence matches actual reliability / Mức khớp giữa độ tự tin thể hiện và độ tin cậy thật |
| Calibrated trust | Tin cậy có hiệu chỉnh | Matching trust to where a task sits on each continuum / Đặt mức tin theo vị trí tác vụ trên từng dải |
| Knowledge cutoff | Mốc cắt kiến thức | The date training data ends / Ngày dữ liệu huấn luyện kết thúc |
| Staleness | Lỗi thời | Once true, now changed / Từng đúng nhưng đã thay đổi |
| Inherited bias | Thiên kiến kế thừa | Defaults that reflect blind spots in the data / Mặc định phản ánh điểm mù của dữ liệu |
| Source amnesia | Quên nguồn | Inability to say where a fact came from / Không cho biết được thông tin đến từ đâu |
| Embedding | Nhúng vector | Meaning represented as coordinates / Ý nghĩa được biểu diễn bằng tọa độ |
| Cosine similarity | Độ tương đồng cosin | How closely two vectors point in the same direction / Mức độ hai vector cùng hướng |
| RAG (Retrieval-Augmented Generation) | Sinh tăng cường truy xuất | Retrieving relevant documents and adding them to the context / Lấy tài liệu liên quan rồi đưa vào ngữ cảnh |
| MCP (Model Context Protocol) | Giao thức ngữ cảnh mô hình | A way to connect models to external tools and data / Cách kết nối mô hình với công cụ và dữ liệu bên ngoài |
| Context window | Cửa sổ ngữ cảnh | The fixed-size workspace the model can attend to / Không gian có kích thước cố định mà mô hình chú ý được |
| Lost in the middle | Mất ở giữa | Mid-context information carries less weight / Thông tin ở giữa ngữ cảnh ít được chú ý hơn |
| Primacy / Recency | Hiệu ứng đầu / cuối | Items at the start and end are recalled best / Mục ở đầu và cuối được nhớ tốt nhất |
| Compaction | Nén ngữ cảnh | Condensing conversation history to free up room / Tóm gọn lịch sử hội thoại để lấy chỗ trống |
| Steerability | Khả năng điều khiển bằng chỉ dẫn | The model's ability to follow your directions / Khả năng làm theo chỉ dẫn của bạn |
| Reasoning drift | Trôi dạt suy luận | Small errors compounding across steps / Lỗi nhỏ cộng dồn qua các bước |
| Letter over spirit | Đúng chữ, sai ý | Literal compliance that misses the intent / Làm đúng nghĩa đen nhưng bỏ lỡ ý định |
| Prompt injection | Chèn chỉ dẫn độc hại | Malicious instructions hidden in content the model reads / Chỉ dẫn xấu giấu trong nội dung mô hình đọc |
| Generator–verifier | Mẫu sinh–kiểm | One step generates, another checks / Một bước sinh, một bước kiểm tra |
| Structured output | Đầu ra có cấu trúc | Output constrained to a format such as a JSON schema / Đầu ra bị ràng buộc theo định dạng như JSON schema |
| 4D Framework | Khung 4D | Delegation, Description, Discernment, Diligence / Giao việc, mô tả, phân định, cẩn trọng |

---

*Tài liệu tóm tắt và diễn giải lại từ khóa học của Anthropic (CC BY-NC-SA 4.0). Vui lòng tham khảo [khóa học gốc](https://academy.claude.com/courses/ai-capabilities-and-limitations) để có nội dung đầy đủ và bài tập tương tác.*
