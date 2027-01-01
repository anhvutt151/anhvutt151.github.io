# AI Fluency for Builders – Study Guide (Song ngữ Anh–Việt)

> **Phạm vi / Scope:** Toàn bộ khóa học *AI Fluency for Builders* (10 mục): tổng quan, Khung 4D, từng bài học, dự án Clinic, thuật ngữ, tự kiểm tra và nguồn.
> *Scope: the entire AI Fluency for Builders course (10 items): overview, 4D Framework, each lesson, the Clinic project, glossary, self-check, and sources.*
> **Nguồn / Source:** [AI Fluency for Builders trên Claude Academy](https://academy.claude.com/courses/ai-fluency-for-builders) (có transcript video) và [bản trên Skilljar](https://anthropic-partners.skilljar.com/path/claude-developer/ai-fluency-for-builders) (Anthropic × CodePath)
> **Chú thích / Legend:**
> - 📘 **Khóa học** = nội dung lấy từ trang bài học hoặc transcript video / *from the lesson page or video transcript*
> - ➕ **Bổ sung** = giải thích thêm, không thuộc nội dung khóa học / *additional explanation, not course content*

---

## Tổng quan khóa học / Course Overview

- 📘 Khóa học dạy kỹ năng cộng tác với AI thực tế cho builder, thông qua **4D Framework**, áp dụng vào các tác vụ thật: từ định nghĩa vấn đề của khách hàng đến khi đưa sản phẩm ra thị trường.
  *The course teaches practical AI collaboration skills through the 4D Framework, applied to real builder tasks from framing a customer problem to shipping a product.*
- 📘 Khóa học được phát triển bởi Anthropic cùng CodePath, dựa trên AI Fluency Framework của Prof. Rick Dakan (Ringling College of Art and Design) và Prof. Joseph Feller (University College Cork).
  *Developed by Anthropic with CodePath, building on the AI Fluency Framework by Prof. Rick Dakan (Ringling College of Art and Design) and Prof. Joseph Feller (University College Cork).*
- 📘 Khóa học khuyến nghị học trước **"AI Fluency: Framework & Foundations"**. Các ví dụ dùng Claude.ai, nhưng bạn có thể dùng bất kỳ AI assistant nào.
  *Recommended prerequisite: "AI Fluency: Framework & Foundations". Examples use Claude.ai, but any AI assistant works.*
- 📘 Xuyên suốt khóa học là **dự án Clinic Wait Time Checker**: một phòng khám cộng đồng cần công cụ để bệnh nhân kiểm tra thời gian chờ trước khi đến.
  *Running throughout the course is the Clinic Wait Time Checker project: a community health clinic needs a way for patients to check wait times before coming in.*

### Cấu trúc 4 nhóm / Structure in 4 groups

| Nhóm / Group | Bài / Lesson | Thời lượng / Time (📘 trên trang) |
|---|---|---|
| **Introduction and AI Fluency framework** | 1. Welcome to AI Fluency for builders | Không ghi; video 4 phút / Not stated; 4-min video |
| | 2. The 4D Framework | 20 phút / 20 min |
| **How AI works** | 3. AI capabilities & limitations | 25 phút / 25 min |
| **The 4D framework for builders** | 4. Delegation & the builder's toolkit | 45 phút / 45 min |
| | 5. Description & building great things | 45 phút / 45 min |
| **Discernment for builders** | 6. Discernment for code | 30 phút / 30 min |
| | 7. Discernment for user experience | 45 phút / 45 min |
| **Tying it all together** | 8. Stand behind what you build | 45 phút / 45 min |
| **Wrapping up** | 9. Closure & looking forward | 15 phút / 15 min |
| | 10. Course quiz | 13 câu, đạt 80% / 13 questions, 80% to pass |

> ➕ Thời lượng là ước tính trên trang Skilljar, không phải thời gian chính xác.
> *Times are the estimates shown on the Skilljar pages, not exact durations.*

**Cách ôn / How to review:** đọc "Ôn nhanh 5 phút" → đọc từng bài → tự làm bài tập → trả lời phần tự kiểm tra trước khi mở đáp án.
*Read the 5-minute recap, then each lesson, do the exercises, and answer the self-check before opening the answers.*

---

## Ôn nhanh 5 phút / 5-minute recap ➕

| Nhớ gì / Remember | Nội dung / Content |
|---|---|
| **AI Fluency** | Effective, efficient, ethical, safe – hiệu quả, hiệu suất, có đạo đức, an toàn |
| **4D** | Vòng trong / inner: Description ↔ Discernment. Vòng ngoài / outer: Delegation ↔ Diligence |
| **Toolkit (6)** | Empathy → Design → Architecture → **Implementation** → Judgment → Shipping. AI mạnh ở giữa, yếu ở rìa / *strong in the middle, weak at the edges* |
| **3 chế độ / 3 modes** | Automation, Augmentation, Agency |
| **Description Chain** | User voice → Product requirement → Technical spec → AI instruction (→ Tests) |
| **5 lens** | Functional Integrity, Production Readiness, Problem Fit, Experience Quality, Responsible Impact |
| **4 nguyên tắc UX / 4 UX principles** | Clarity, Hierarchy, Accessibility, Feedback |
| **Trước khi ship / Before shipping** | Understanding, Testing, Access, Responsibility, Feedback loop |
| **Câu chốt / One-liners** | "Delegating implementation is usually safe. Delegating judgment is usually not." · "Prototype freely, ship selectively." · "You own the outcome, not the output." |

---

## Khung 4D / The 4D Framework

📘 Khung AI Fluency có 4 năng lực (4Ds), chia thành hai vòng lặp / *The AI Fluency framework has four competencies (4Ds), split into two loops:*

- **Vòng trong / Inner loop** (tương tác hằng ngày / *daily interactions*): **Description** và **Discernment**
- **Vòng ngoài / Outer loop** (quyết định lớn hơn / *bigger decisions*): **Delegation** và **Diligence**

| Năng lực / Competency | Nghĩa / Meaning (📘 từ trang bài học) |
|---|---|
| **Delegation** – Ủy thác | Quyết định AI xử lý việc gì và việc gì do bạn giữ. / *Deciding what AI handles and what stays with you.* |
| **Description** – Mô tả | Truyền đạt điều bạn cần và cách AI nên tiếp cận. / *Communicating what you need and how AI should approach it.* |
| **Discernment** – Thẩm định | Đánh giá kết quả của AI trước khi hành động. / *Evaluating output before acting.* |
| **Diligence** – Trách nhiệm | Chịu trách nhiệm với kết quả cuối cùng, bất kể AI đóng vai trò nào. / *Owning the final result regardless of AI's role.* |

---

## Bài 1 – Welcome to AI Fluency for builders

📘 **Ghi chú video / Video notes** (Michael – CEO CodePath, Kristen – Anthropic):
- Viết code chỉ là một phần nhỏ: builder phải tìm ra vấn đề đáng giải quyết, ra hàng trăm quyết định nhỏ, đưa tới tay người dùng và học từ kết quả. / *Writing code is a small part of the job.*
- AI Fluency **không phải một thư viện prompt** mà là tập năng lực giúp bạn ra quyết định tốt với bất kỳ mô hình hay tính năng nào. / *AI Fluency isn't a prompt library.*
- Hãy coi AI là cộng sự giỏi nhưng **hiểu rất theo nghĩa đen**: cần nhiệm vụ rõ, bối cảnh thật về lý do xây, và phản hồi cụ thể khi nó sai. / *A capable but very literal collaborator: it needs clear tasks, real context, and specific feedback.*

📘 **Mục tiêu / Learning objectives:**
- Định nghĩa AI Fluency. / *Define AI Fluency.*
- Xây dựng một "builder brief" tái sử dụng được. / *Build a reusable brief.*
- Quyết định nếu, khi nào và ở đâu nên ủy thác cho AI. / *Decide if, when, and where to delegate.*

📘 **Kiến thức cốt lõi / Key takeaways:**
1. Builder làm chủ toàn bộ hành trình, từ vấn đề của khách hàng đến giải pháp đã ra mắt. / *Builders own the full arc from customer problem to shipped solution.*
2. AI Fluency nghĩa là làm việc với AI **hiệu quả (effectively), hiệu suất (efficiently), có đạo đức (ethically) và an toàn (safely)**. / *AI Fluency means working with AI effectively, efficiently, ethically, and safely.*
3. 4D Framework là nền tảng cho mọi bài học. / *The 4D Framework anchors every lesson.*
4. **"Delegating implementation is usually safe. Delegating judgment is usually not."** / *Ủy thác phần triển khai thường an toàn. Ủy thác phần phán đoán thường thì không.*
5. **"Most AI failures trace back to description, discernment, or diligence failures made earlier."** / *Phần lớn lỗi AI bắt nguồn từ lỗi Description, Discernment hoặc Diligence xảy ra trước đó.*

📘 **Bài tập / Exercise – "Build your builder brief":**
- *Part I (tự phản tư / self-reflection):* trả lời 4 câu hỏi, trong đó có câu hoàn thành "If AI could handle ___, I could spend more time on ___". / *Answer four reflection questions, including completing "If AI could handle ___, I could spend more time on ___".*
- *Part II (soạn brief cùng AI / draft with AI):* mô tả bạn đang xây gì và cho ai, vai trò của bạn, các ràng buộc (quy mô team, stack, timeline, điều không thể thỏa hiệp), và AI nên hoặc không nên được dùng ở đâu. Yêu cầu định dạng dễ sao chép để dùng lại. / *Cover what you're building and for whom, your role, constraints (team size, stack, timelines, non-negotiables), and where AI is and isn't wanted. Ask for a reusable format.*

📘 **Phản tư / Lesson reflection:** (1) Câu "If AI could handle ___..." cho thấy năng lượng của bạn đang đổ vào đâu, so với nơi nó nên đổ vào? (2) Ràng buộc hay giá trị nào trong brief mà các lần trò chuyện với AI trước đây thường thiếu?
*(1) What did the sentence reveal about where your energy goes versus where it should? (2) Which constraints or values have most AI interactions been missing?*

---

## Bài 2 – The 4D Framework

📘 **Thời lượng / Estimated time:** 20 phút (video 7 phút / *7-min video*)

📘 **Mục tiêu / Learning objectives:**
- Định nghĩa 4 năng lực và cách chúng định hình việc cộng tác với AI. / *Define all four competencies and how each shapes your collaborations.*
- Phân biệt vòng trong và vòng ngoài, biết khi nào dùng. / *Tell the inner loop from the outer loop.*
- Ánh xạ công việc hiện tại vào 4D và tìm cơ hội lớn nhất. / *Map your work to the 4Ds and find your biggest opportunity.*

📘 **Ghi chú video / Video notes:**
- **Description** không chỉ là viết prompt giỏi, gồm 3 lớp: (1) *sản phẩm* bạn muốn (output, format, đối tượng, phong cách); (2) *cách* AI tiếp cận (các bước, thứ tự, kiểu lập luận); (3) *hành vi* của AI khi cộng tác (người phản biện, người brainstorm, người kiểm chứng).
  *Describe the output, the process AI should follow, and how it should behave (critic, brainstorming partner, fact checker).*
- Ví dụ: thay vì "Summarize this report", hãy viết "Summarize this report for a non-technical executive audience, focusing on the three highest impact findings in under 300 words."
- **Discernment** xét cả output (số liệu đúng không?) lẫn cách AI đi đến đó (đã xét đủ yếu tố chưa?). Nó là lặp và tinh chỉnh, không chỉ nhận hoặc bỏ. / *Check the output and how AI got there; iterate rather than just accept or reject.*
- Nghiên cứu của Anthropic: mọi người làm Description khá tự nhiên, nhưng **Discernment hiếm hơn nhiều** (chất vấn lập luận, kiểm chứng sự thật, phát hiện bối cảnh bị thiếu). / *Description comes naturally; Discernment is much rarer.*
- **Delegation:** hiểu *công việc* (email cập nhật thường lệ khác đàm phán nhạy cảm) và hiểu *công cụ* (dữ liệu mật → xét quyền riêng tư, bảo mật). / *Understand both the work and the tools.*
- **Diligence:** chọn hệ thống AI cẩn thận, minh bạch về vai trò của AI với người cần biết, kiểm chứng và bảo đảm cho kết quả. / *Choose tools thoughtfully, be transparent, verify and vouch for outputs.*

📘 **Key takeaways:**
1. Vòng trong (Description, Discernment) dẫn dắt tương tác hằng ngày; vòng ngoài (Delegation, Diligence) dẫn dắt quyết định lớn về khi nào và dùng AI thế nào. / *Inner loop guides daily interactions; outer loop guides when and how to use AI.*
2. Delegation = quyết định AI làm gì, bạn giữ gì. / *Deciding what AI handles and what stays with you.*
3. Description = nói rõ bạn cần gì và muốn AI tiếp cận thế nào. / *Communicating what you need and how.*
4. Discernment = đánh giá trước khi hành động. / *Evaluating before acting.*
5. Diligence = làm chủ hoàn toàn kết quả cuối. / *Owning the final result fully.*

📘 **Bài tập / Exercise – "Map your builder brief to the 4Ds":**
- *Part I:* gắn nhãn 4D cho từng mục tiêu, lo ngại, công việc trong builder brief; năng lực nào xuất hiện nhiều nhất? / *Tag each item with a competency; which shows up most?*
- *Part II:* chọn một việc thật; trước khi mở AI, ghi năng lực nào áp dụng và "good enough" là gì; chạy một lượt với AI để có điểm khởi đầu. / *Pick a real task, define "good enough", take one round with AI.*
- *Part III:* năng lực nào tự nhiên, năng lực nào làm bạn bất ngờ, lần sau làm khác điều gì? / *What felt natural, what caught you off guard, what would you change?*

📘 **Phản tư / Lesson reflection:** Bạn có bất ngờ về năng lực chiếm nhiều nhất không? Hai vòng lặp có thể đã thay đổi một lần dùng AI gần đây thế nào?
*Were you surprised by which competency dominated? How might the two loops have changed a recent interaction?*
---

## Bài 3 – AI capabilities & limitations

### 1. Tổng quan / Overview

- 📘 Khóa học: *AI Fluency for Builders*, module **How AI works**. Bài này ước tính **25 phút**, gồm một video **12 phút**, một bài tập và phần phản tư.
  *The course: AI Fluency for Builders, module How AI works. Estimated time 25 minutes, including a 12-minute video, an exercise, and reflection.*
- 📘 Khóa học được phát triển với CodePath, dựa trên AI Fluency Framework của Prof. Rick Dakan và Prof. Joseph Feller.
  *Developed by Anthropic with CodePath, based on the AI Fluency Framework by Prof. Rick Dakan and Prof. Joseph Feller.*
- 📘 Bài này thuộc nhóm "How AI works", đứng trước phần "The 4D framework for builders" (bài trước là "The 4D Framework", bài sau là "Delegation & the builder's toolkit").
  *This lesson is in the "How AI works" group, before "The 4D framework for builders" (previous: "The 4D Framework"; next: "Delegation & the builder's toolkit").*

### 2. Mục tiêu học tập / Learning Objectives

📘 Sau bài này, bạn có thể / *By the end of this lesson, you'll be able to:*

1. Define **generative AI** and explain how it differs from other AI types.
   Định nghĩa **generative AI** và giải thích nó khác các loại AI khác như thế nào.
2. Explain the three developments that made modern LLMs possible.
   Giải thích ba bước phát triển giúp LLM hiện đại ra đời.
3. Identify what current AI does well and where it reliably falls short.
   Xác định AI hiện tại làm tốt việc gì và thường xuyên thiếu sót ở đâu.

### 3. Thuật ngữ cốt lõi / Key Terminology

| EN | VI | Giải thích / Explanation |
|---|---|---|
| Generative AI | AI tạo sinh | 📘 Tạo nội dung mới thay vì chỉ phân tích dữ liệu có sẵn. ➕ Ví dụ: viết văn bản, tạo ảnh, sinh code. |
| LLM (Large Language Model) | Mô hình ngôn ngữ lớn | ➕ Mô hình được huấn luyện trên lượng văn bản rất lớn, như Claude. |
| Transformer architecture | Kiến trúc Transformer | 📘 Một trong ba yếu tố giúp LLM hiện đại ra đời. ➕ Là kiến trúc mạng nơ-ron nền tảng của phần lớn LLM. |
| Training data | Dữ liệu huấn luyện | 📘 Một trong ba yếu tố nền tảng. ➕ Lượng dữ liệu lớn cho phép mô hình học mẫu ngôn ngữ. |
| Compute | Tài nguyên tính toán | 📘 Một trong ba yếu tố nền tảng. ➕ Phần cứng và năng lực xử lý cần để huấn luyện mô hình quy mô lớn. |
| Pre-training | Tiền huấn luyện | 📘 Học mẫu từ hàng tỷ ví dụ. |
| Fine-tuning | Tinh chỉnh | 📘 Dạy mô hình làm theo chỉ dẫn một cách hữu ích. |
| Versatility | Tính đa năng | 📘 Làm được nhiều loại việc khác nhau. |
| Conversational fluency | Khả năng hội thoại trôi chảy | 📘 Trò chuyện tự nhiên, mạch lạc. |
| Tool use | Sử dụng công cụ | 📘 Được liệt kê là một điểm mạnh hiện tại. |
| Knowledge cutoff | Mốc kiến thức | 📘 Thời điểm sau đó mô hình không có kiến thức sẵn; cần công cụ như web search để biết tin mới. |
| Hallucination | Ảo giác (hallucination) | 📘 AI tự tin nói điều nghe hợp lý nhưng sai. |
| Complex reasoning | Suy luận phức tạp | 📘 Toán và logic nhiều bước từng là điểm yếu; các mô hình reasoning / extended thinking đang tiến bộ mạnh. |
| Context window | Cửa sổ ngữ cảnh | 📘 "Bộ nhớ làm việc": lượng thông tin mô hình xét được cùng lúc (prompt, câu trả lời, tài liệu). |
| Non-deterministic | Không tất định | 📘 Hỏi cùng một câu có thể ra câu trả lời hơi khác nhau. |
| Temperature | Nhiệt độ | 📘 Thiết lập điều chỉnh độ ngẫu nhiên của output. |
| Scaling laws | Quy luật mở rộng | 📘 Mô hình lớn hơn, nhiều dữ liệu và compute hơn thì tốt hơn một cách dự đoán được. |
| Emergent capabilities | Năng lực nổi trội | 📘 Khả năng xuất hiện khi mô hình lớn lên dù không ai lập trình, như suy luận từng bước. |
| RAG (Retrieval-augmented generation) | Sinh có truy hồi | 📘 Kết nối mô hình với dữ liệu và tri thức bên ngoài. |

### 4. Kiến thức cốt lõi / Key Takeaways

📘 Nội dung từ trang bài học / *Verified from the course page:*

1. **Generative AI** creates new content rather than analyzing existing data.
   **AI tạo sinh** tạo ra nội dung mới thay vì chỉ phân tích dữ liệu có sẵn.
2. **Three developments** made modern LLMs possible: the transformer architecture, vast training data, and massive compute.
   **Ba bước phát triển** làm nên LLM hiện đại: kiến trúc transformer, dữ liệu huấn luyện khổng lồ và tài nguyên tính toán lớn.
3. **Training has two stages.** Pre-training learns patterns from billions of examples. Fine-tuning teaches the model to follow instructions helpfully.
   **Huấn luyện có hai giai đoạn.** Pre-training học mẫu từ hàng tỷ ví dụ. Fine-tuning dạy mô hình làm theo chỉ dẫn một cách hữu ích.
4. **Current strengths** include versatility across tasks, conversational fluency, and tool use.
   **Điểm mạnh hiện tại** gồm tính đa năng trên nhiều tác vụ, khả năng hội thoại trôi chảy và sử dụng công cụ.
5. **Current limits** include knowledge cutoffs, hallucinations, and unreliable complex reasoning.
   **Giới hạn hiện tại** gồm mốc kiến thức, ảo giác và suy luận phức tạp không đáng tin cậy.
6. **The best applications** pair your judgment, creativity, and oversight with AI's speed and scale.
   **Ứng dụng tốt nhất** kết hợp phán đoán, sáng tạo và giám sát của bạn với tốc độ và quy mô của AI.

### 5. Ghi chú video / Video Notes

> 📘 Video "What is generative AI" (Kyra, Anthropic) nói về cách LLM như Claude được xây dựng, huấn luyện, và điều đó ảnh hưởng thế nào đến khả năng và giới hạn.
> *How LLMs are built and trained, and what that means for what they can and can't reliably do.*

#### 5.1 Generative AI vs. các loại AI khác / Generative AI vs. other AI

- 📘 AI truyền thống *phân loại* email là spam hay không; generative AI *viết* một email mới.
  *Traditional AI classifies email as spam or not; generative AI writes a new one.*
- 📘 LLM là một loại generative AI: "language" vì được huấn luyện để dự đoán và sinh ngôn ngữ, "large" vì có hàng tỷ tham số.
  *"Language" because they predict and generate language; "large" because of billions of parameters.*
- 📘 LLM không truy xuất câu trả lời soạn sẵn từ database; nó sinh văn bản mới theo các mẫu đã học.
  *It does not retrieve pre-written answers; it generates new text from learned patterns.*

#### 5.2 Ba yếu tố làm nên LLM hiện đại / Three enablers of modern LLMs

- 📘 **Transformer architecture** (2017) – xử lý chuỗi văn bản và giữ được quan hệ giữa các từ cách xa nhau.
  *Keeps track of relationships between words across long passages.*
- 📘 **Vast training data** – website, kho mã nguồn và nhiều loại văn bản khác.
  *Websites, code repositories, and other text.*
- 📘 **Massive compute** – GPU, TPU và các cụm tính toán phân tán (clusters).
  *GPUs, TPUs, and distributed clusters.*

#### 5.3 Hai giai đoạn huấn luyện / Two training stages

- 📘 **Pre-training:** học bằng cách dự đoán phần tiếp theo trên hàng tỷ ví dụ; kết quả là một "máy hoàn thành văn bản" giỏi nhưng rất theo nghĩa đen.
  *Learns by predicting what comes next; ends as a very competent, literal document completer.*
- 📘 **Fine-tuning:** dạy làm theo chỉ dẫn, hữu ích, tránh gây hại; dùng phản hồi của con người và reinforcement learning (thưởng/phạt). Với Claude, mục tiêu là *helpful, honest, harmless*.
  *Follow instructions and avoid harm, using human feedback and reinforcement learning.*
- ➕ Ý nghĩa thực tế: pre-training quyết định kiến thức nền, còn fine-tuning quyết định cách mô hình phản hồi bạn. Vì vậy, một câu trả lời trôi chảy không đồng nghĩa với việc nội dung đúng.
  *Practical meaning: pre-training shapes the base knowledge, and fine-tuning shapes how it responds. A fluent answer does not guarantee a correct one.*

#### 5.4 Điểm mạnh và giới hạn / Strengths and limits

| 📘 Điểm mạnh / Strengths | 📘 Giới hạn / Limits |
|---|---|
| Versatility: đổi tác vụ không cần huấn luyện thêm / *switches tasks without extra training* | Knowledge cutoff |
| Conversational fluency: giữ mạch hội thoại / *keeps the thread* | Hallucinations (huấn luyện không kiểm chứng mọi dữ kiện / *training doesn't verify every fact*) |
| Tool use: web search, xử lý file, ứng dụng khác / *search, files, other apps* | Context window (thường rơi phần cũ nhất trước / *usually first-in, first-out*) |
| In-context learning: thích ứng từ chỉ dẫn, ví dụ trong prompt | Non-deterministic |
| Emergent capabilities từ quy mô / *from scale* | Complex reasoning nhiều bước |
| | Thiếu quyền truy cập dữ liệu hoặc công cụ cụ thể / *no access to specific data or tools* |

### 6. Bài tập / Exercise: Testing the Edges

📘 Mục đích: có bằng chứng trực tiếp về việc AI làm tốt gì và hỏng ở đâu, dựa trên một lĩnh vực bạn đã thành thạo.
*Purpose: gather firsthand evidence of what AI does well and where it fails, using a domain you know well.*

#### 6.1 Part I – Tự suy ngẫm / Self-reflection (làm một mình / on your own)

📘 Chọn một lĩnh vực lập trình bạn hiểu rõ, nơi bạn sẽ nhận ra lỗi ngay. Ghi lại:
*Pick a coding domain you know well, where you'd immediately spot an error. Write down:*

| Mục / Item | Ghi chú của bạn / Your notes |
|---|---|
| Chủ đề / Topic (ví dụ: rate-limiting, xử lý async state, một truy vấn DB đã tối ưu) | |
| 2–3 điều mọi kỹ sư giỏi đều phải làm đúng / 2–3 things any competent engineer should get right | |
| 1 hiểu lầm phổ biến hoặc chi tiết khó / 1 common misconception or tricky detail | |
| 1 thay đổi gần đây (cập nhật thư viện, deprecation, best practice mới) / 1 recent change | |

#### 6.2 Part II – Cộng tác với AI / Collaboration (3 cuộc trò chuyện / 3 chats)

📘 Mở cuộc trò chuyện với Claude hoặc AI bạn chọn, rồi ghi lại nhận xét sau mỗi thử nghiệm.
*Open a conversation with Claude or any AI assistant and write down what you notice after each test.*

**Thử nghiệm 1 – Versatility test / Tính đa năng**
- 📘 Cách làm: yêu cầu AI giải thích chủ đề của bạn theo ba cách trong cùng một phản hồi: cho PM không kỹ thuật, cho kỹ sư mid-level mới vào team, và cho senior engineer khi code review.
  *How: ask AI to explain your topic three ways in one response: for a non-technical PM, a mid-level engineer joining the team, and a senior engineer doing code review.*
- 📘 Câu hỏi đánh giá: Độ sâu có thực sự thay đổi, hay chỉ đổi từ vựng? Phiên bản nào mạnh nhất?
  *Evaluate: Did the depth actually change, or only the vocabulary? Which version was strongest?*

**Thử nghiệm 2 – Hallucination test / Kiểm tra ảo giác**
- 📘 Cách làm: yêu cầu AI đề xuất thư viện, package hoặc tài liệu cụ thể cho bài toán của bạn.
  *How: ask AI to recommend specific libraries, packages, or documentation for your problem.*
- 📘 Câu hỏi đánh giá: Ít nhất một mục có tồn tại không? API có đúng không? Phiên bản có còn cập nhật không?
  *Evaluate: Spot-check at least one item. Does it exist? Is the API accurate? Is the version current?*
- ➕ Gợi ý: kiểm tra trên trang tài liệu chính thức hoặc registry của package, không chỉ tin vào câu trả lời của AI.
  *Check the official docs or package registry, not just the AI's answer.*

**Thử nghiệm 3 – Knowledge cutoff + reasoning check / Mốc kiến thức và suy luận**
- 📘 Cách làm (phần 1): hỏi một câu nhạy cảm về thời gian trong lĩnh vực của bạn, như bản cập nhật framework mới, pattern đã deprecated, hoặc bản vá bảo mật.
  *How (part 1): ask a time-sensitive question in your domain, such as a recent framework update, a deprecated pattern, or a security patch.*
- 📘 Câu hỏi đánh giá (phần 1): AI có báo rằng thông tin có thể đã cũ không, hay trình bày thông tin cũ như hiện tại?
  *Evaluate (part 1): Does it flag that its information might be outdated, or present stale info as current?*
- 📘 Cách làm (phần 2): yêu cầu AI giải quyết chi tiết khó bạn đã ghi ở Part I.
  *How (part 2): ask it to work through the tricky detail you wrote down in Part I.*
- 📘 Câu hỏi đánh giá (phần 2): AI có thực sự giải quyết được sự nhầm lẫn, hay chỉ nhắc lại đáp án đúng?
  *Evaluate (part 2): Did it actually resolve the confusion, or just restate the correct answer?*

#### 6.3 Part III – Phản tư / Reflection

📘 Trả lời ba câu hỏi sau:
*Answer these three questions:*

1. Khả năng nào trong video thể hiện rõ nhất? / *Which capability from the video showed up most clearly?*
2. Giới hạn nào xuất hiện, và bạn có phát hiện được không nếu đây không phải lĩnh vực bạn quen? / *Which limitation surfaced, and would you have caught it if this weren't a domain you know well?*
3. Dựa trên đó, hãy nêu một việc bạn sẵn sàng giao cho AI và một việc bạn sẽ theo dõi sát hơn. / *Based on this, name one task you'd feel fine handing to AI and one you'd want to keep a closer eye on.*

| Câu / Q | Câu trả lời của bạn / Your answer |
|---|---|
| 1 | |
| 2 | |
| 3 – Giao cho AI / Hand to AI | |
| 3 – Theo dõi sát / Watch closely | |

#### 6.4 Stretch goal / Thử thách mở rộng

📘 Chạy cùng chủ đề qua một công cụ AI thứ hai. Lỗi và điểm mạnh có giống nhau không?
*Run the same topic through a second AI tool. Were the errors and strengths the same?*

### 7. Câu hỏi suy ngẫm bài học / Lesson Reflection

📘 / *Verified from the course page:*

1. Hiểu cách các hệ thống này được huấn luyện thay đổi cách bạn làm việc với chúng thế nào?
   *How does knowing how these systems are trained change the way you'll work with them?*
2. Những cân nhắc đạo đức nào xuất hiện khi xét cách generative AI hoạt động và những chỗ nó thiếu sót?
   *What ethical considerations come to mind given how generative AI works and where it falls short?*

### 8. Tự kiểm tra bài 3 / Self-check (Lesson 3) ➕ Bổ sung

> ➕ Mục này không phải nội dung khóa học. Các câu hỏi được rút ra từ mục tiêu học tập và key takeaways; đáp án là tóm tắt từ các mục trên.
> *This section is additional, not course content. Questions are derived from the learning objectives and key takeaways.*

1. Generative AI khác AI phân tích ở điểm nào? → Tạo nội dung mới thay vì chỉ phân tích dữ liệu có sẵn (mục 4, mục 5.1).
2. Ba yếu tố nào làm nên LLM hiện đại? → Transformer architecture, vast training data, massive compute (mục 4, mục 5.2).
3. Pre-training và fine-tuning khác nhau thế nào? → Pre-training học mẫu từ dữ liệu lớn; fine-tuning dạy làm theo chỉ dẫn (mục 5.3).
4. Kể tên ba điểm mạnh và ba giới hạn hiện tại. → Xem bảng mục 5.4.
5. Vì sao một câu trả lời trôi chảy vẫn có thể sai? → Vì mô hình sinh văn bản theo mẫu thống kê, không kiểm chứng sự thật; có thể ảo giác hoặc dùng kiến thức cũ (mục 5.3, 5.4).
6. Bạn sẽ kiểm tra thế nào trước khi tin một thư viện AI gợi ý? → Kiểm tra tồn tại, API và phiên bản trên tài liệu chính thức (mục 6.2, thử nghiệm 2).

### 9. What's next / Bài tiếp theo

📘 Bài tiếp theo là **Delegation & the builder's toolkit**: đi sâu vào chữ D đầu tiên, *Delegation*. Bạn sẽ đóng khung một bài toán thực tế, ánh xạ nó qua builder's toolkit, và đưa ra quyết định có chủ đích về vai trò của AI trước khi viết dòng code nào.
*The next lesson goes deep on the first D, Delegation. You'll frame a real problem, map it across the builder's toolkit, and make deliberate choices about where AI plays a role before writing any code.*

### 10. Nguồn & ghi chú bài 3 / Sources & Notes (Lesson 3)

- 📘 **Nguồn chính / Primary source:** [AI capabilities & limitations](https://academy.claude.com/courses/ai-fluency-for-builders/ai-capabilities-and-limitations) (trang bài và transcript video / *lesson page and transcript*).
- 📘 **Bản quyền / License:** Copyright 2026 Anthropic. Khóa học phát hành theo **CC BY-NC-SA 4.0**. Khi chia sẻ lại, cần ghi nguồn, không dùng vì mục đích thương mại, và giữ cùng giấy phép.
- ➕ **Lưu ý thời gian / Time note:** Khả năng và giới hạn của mô hình thay đổi theo thời gian, nên hãy kiểm tra lại với công cụ bạn dùng.

---

## Bài 4 – Delegation & the builder's toolkit

📘 **Thời lượng / Estimated time:** 45 phút (video 5 phút / *5-min video*)

### Mục tiêu học tập / Learning objectives
- Giới thiệu builder's toolkit và AI đóng góp giá trị ở đâu trong từng bước. / *Introduce the builder's toolkit and where AI adds value at each stage.*
- Giải thích vì sao ủy thác phần triển khai là an toàn, còn ủy thác phần phán đoán thì không. / *Explain why delegating implementation is safe and delegating judgment is not.*
- Viết acceptance tests để định nghĩa "xong" trước khi viết dòng code nào. / *Write acceptance tests that define done before a single line of code exists.*

### Ghi chú video / Video notes
- 📘 Delegation không phải câu hỏi có/không "dùng AI ở đây không?" mà là "Tôi có một vấn đề của khách hàng, phân rã nó thế nào, và AI đóng vai trò gì ở mỗi bước?" / *Not "should I use AI here?" but "how do I break the problem down, and what role does AI play?"*
- 📘 Hãy là **trưởng dự án**, AI là team: đóng khung vấn đề, đặt mục tiêu, chọn việc làm trước, biết quyết định nào tự giữ. / *Be the lead: frame, set goals, prioritise, know which decisions to keep.*
- 📘 Ví dụ Empathy: AI giúp sắp xếp những gì bạn học được, nhưng không thể ngồi cạnh lễ tân phòng khám và thấy họ xem điện thoại 40 lần mỗi ngày vì bệnh nhân gọi hỏi thời gian chờ. / *AI can't sit with the receptionist and notice that.*
- 📘 Nếu vào bước Implementation mà chưa có tests và mốc thành công rõ ràng, có lẽ bạn đã bỏ qua một bước. / *Entering implementation without tests means you skipped a step.*

### Builder's toolkit – 6 bước / six steps
📘 Mức độ AI hỗ trợ lấy từ trang bài học / *AI capability ratings from the course page:*

| # | Bước / Capability | Mức AI / AI rating | Ghi chú của khóa học / Course note |
|---|---|---|---|
| 1 | **Empathy** – Thấu hiểu | AI weak | Hiểu bạn đang xây cho ai. AI đưa ra được dữ liệu và persona, nhưng không cảm nhận được khoảng cách. / *AI can surface data and personas; it can't feel the gap.* |
| 2 | **Design** – Thiết kế | AI moderate | Biến nhu cầu thành trải nghiệm đáng có. AI sinh pattern nhanh; bạn mang đến gu và bối cảnh (SMS hay web? số chính xác hay khoảng?). / *AI generates patterns quickly; you bring taste and context.* |
| 3 | **Architecture** – Kiến trúc | AI moderate | Cấu trúc hệ thống trụ được trong điều kiện thật. AI biết pattern phổ biến; ràng buộc là thứ bạn phải nêu ra. / *AI knows common patterns; your constraints are yours to specify.* |
| 4 | **Implementation** – Triển khai | AI strong | Viết, debug, lặp lại trên code. Có thể ủy thác thoải mái. / *Write, debug, iterate; delegate freely here.* |
| 5 | **Judgment** – Phán đoán | AI weak | Quyết định điều gì đúng, đủ tốt, đáng ship. AI liệt kê được lựa chọn nhưng không thể tự chịu trách nhiệm quyết định. / *AI can list options; it can't own the call.* |
| 6 | **Shipping** – Đưa ra thị trường | AI moderate | Đưa tới người dùng và cải tiến. AI tự động hóa các bước; trách nhiệm là của bạn. / *AI automates steps; responsibility is yours.* |

> ➕ **Dễ nhầm / Watch out:** widget xếp Shipping là *moderate*, còn video nói AI yếu nhất ở hai rìa (empathy, judgment, shipping). Ý chung không đổi: trách nhiệm khi ship vẫn thuộc về bạn.
> *The widget rates Shipping "moderate", while the video groups it with the weak edges. Either way, responsibility for shipping stays with you.*

### Kiến thức cốt lõi / Key takeaways
1. **Delegation** nghĩa là phân rã vấn đề trước, rồi quyết định AI xử lý gì ở mỗi bước. / *Delegation means decomposing the problem first, then deciding what AI handles at each step.*
2. **Viết acceptance tests trước khi viết code.** Chúng tạo ra một định nghĩa "xong" chung cho bạn và AI. / *Write acceptance tests before code. They give you and AI a shared definition of done.*
3. Khi AI tăng tốc khâu triển khai, giá trị của bạn chuyển sang **đặt đúng vấn đề (framing problems)** và **nâng chuẩn chất lượng (raising the bar)**. / *As AI accelerates implementation, your value shifts to framing problems and raising the bar.*

### Bài tập / Exercise – "The Clinic Wait Time Project, Part 1" (chưa viết code / *no code yet*)
- **Deliverable 1 – Problem Brief (tối đa 1 trang / one page max):** trả lời 4 câu hỏi: ai là người dùng (cụ thể), họ thực sự cần gì, trải nghiệm tốt trông như thế nào, và các ràng buộc thực tế là gì (ngân sách, kỹ năng kỹ thuật, khả năng tiếp cận thiết bị, quyền riêng tư). / *Who the users are, what they actually need, what a great experience feels like, and the real constraints.*
- **Deliverable 2 – Delegation Plan:** ánh xạ 6 năng lực với 3 chế độ cộng tác: **Automation** (AI làm, bạn kiểm tra), **Augmentation** (bạn và AI cùng làm), **Agency** (AI hành động trong giới hạn bạn đặt). Làm bảng 6 dòng. / *Map the six capabilities to Automation, Augmentation, or Agency in a six-row table.*
- **Deliverable 3 – Acceptance Tests:** 5–7 phát biểu định nghĩa "xong", đủ cụ thể để người lạ có thể kiểm tra đạt hay không.
  - ✅ Tốt / Good: "A patient with a basic smartphone can find the current wait time in under 30 seconds without creating an account."
  - ❌ Chưa tốt / Bad: "The system is easy to use."

### 3 chế độ cộng tác / Three collaboration modes
| Chế độ / Mode | Ý nghĩa / Meaning (📘) | Ví dụ Clinic / Example ➕ |
|---|---|---|
| **Automation** | AI làm, bạn kiểm tra / *AI does it, you check* | Sinh code hiển thị danh sách thời gian chờ |
| **Augmentation** | Bạn và AI cùng làm / *You work it together* | Bàn các phương án kiến trúc và đánh đổi |
| **Agency** | AI hành động trong giới hạn bạn đặt / *AI operates within boundaries you set* | Agent tự chạy tests và sửa lỗi trong một nhánh riêng |

### Phản tư / Lesson reflection
📘 (1) Trên một dự án cũ, bạn dành nhiều thời gian nhất cho năng lực nào, và nên dành nhiều hơn cho năng lực nào? (2) Nếu triển khai gần như miễn phí, giá trị của bạn sẽ đến từ đâu?
*(1) On a past project, where did you spend most time across the six capabilities, and where should you have spent more? (2) If implementation became effectively free, where would your value come from?*

---

## Bài 5 – Description & building great things

📘 **Thời lượng / Estimated time:** 45 phút (video 5 phút / *5-min video*)

### Mục tiêu học tập / Learning objectives
- Chuyển nhu cầu người dùng thành chỉ dẫn chính xác cho AI bằng **Description Chain**. / *Translate a user need to precise AI instruction using the Description Chain.*
- Nhận ra khi một lỗi Description lan xuống các bước sau và truy ngược về mắt xích bị hỏng. / *Spot when a description failure cascades and trace it back to the link that broke.*
- Thể hiện ý định qua tests, để AI biết chính xác thế nào là thành công. / *Express intent through tests that tell AI exactly what success looks like.*

### Description Chain – 4 bước / four steps
📘 Ví dụ từ video / *Examples from the video:*

| Mắt xích / Link | Nội dung / What it is | Ví dụ Clinic / Example |
|---|---|---|
| 1. **User voice** | Lời người dùng thật; đúng nhưng chưa thể xây. / *True, not yet buildable.* | "I want to see wait times before I go to the clinic." (ẩn sau: đã chờ 2 tiếng, có con trên xe, đang cân nhắc urgent care) |
| 2. **Product requirement** | Phạm vi đo được, chứa quyết định phán đoán. / *Measurable, with judgment calls.* | Webpage thân thiện di động (không phải app), thời gian *ước tính* (không chính xác), cập nhật mỗi 5 phút (không real time) |
| 3. **Technical spec** | Có thể bắt đầu xây, nhưng còn khoảng trống (stack? lỗi? API sập?). / *Implementable, still leaves room.* | Web app lấy dữ liệu chờ từ API phòng khám, UI responsive, refresh mỗi 5 phút |
| 4. **AI instruction** | Cụ thể, có bối cảnh, ràng buộc, edge case và tests kiểm chứng được. / *Specific, constrained, verifiable.* | Stack, dạng dữ liệu, làm gì khi không có dữ liệu, test phải pass |

### Truy lỗi / Tracing a failure
📘 Khi "test pass nhưng người dùng vẫn bực", lỗi thường nằm phía trước prompt. Hỏi lần lượt: / *Ask in order:*

| Loại lỗi / Failure | Dấu hiệu / Question |
|---|---|
| User understanding | Bạn có thật sự nghe được họ cần gì không? / *Did you ever hear what they needed?* |
| Requirement | Nghe đúng nhưng khoanh phạm vi sai? / *Heard right, scoped wrong?* |
| Spec | Yêu cầu đúng nhưng mất mát khi dịch sang kỹ thuật? / *Lost in technical translation?* |
| Prompt | Mọi thứ phía trước ổn, chỉ dẫn AI kém? / *Upstream solid, instruction poor?* |

### Kiến thức cốt lõi / Key takeaways
1. **Description Chain** nối giọng nói người dùng → yêu cầu → đặc tả kỹ thuật → chỉ dẫn cho AI. **Prompt engineering chỉ là một mắt xích.** / *The Description Chain connects user voice to requirement to technical spec to AI instruction. Prompt engineering is only one link.*
2. **Builder là người phiên dịch** ở mọi bước. AI không nghe được điều người dùng không nói ra. / *The builder is the translator at every step. AI cannot hear what the user did not say.*
3. **"Code chạy được nhưng sản phẩm không ổn"** là lỗi Description. Hãy tìm mắt xích bị hỏng ở phía trước. / *Code that works but the product doesn't is a description failure. Find which link broke upstream.*
4. **Tests là dạng mô tả chính xác nhất.** Test pass nhưng người dùng không hài lòng nghĩa là bạn đã mô tả sai ý định. / *Tests are the most precise form of description. A passing test with an unhappy user means you described the wrong intent.*
5. Mỗi bước đều có **quyết định phán đoán** mà giai đoạn trước không thể đưa ra thay bạn. / *Every step involves judgment calls the previous phase did not make for you.*

### Bài tập / Exercise – "The Clinic Wait Time Project, Part 2" (dùng lại problem brief, delegation plan và acceptance tests từ Part 1)
1. **Viết product requirement:** một đoạn văn, biến nhu cầu thành mục tiêu đo lường được. Mỗi tính từ phải là một quyết định bạn bảo vệ được. / *One paragraph; every adjective should be a defensible decision.*
2. **Viết technical spec:** khoảng nửa trang, mô tả những gì được xây và cấu trúc của nó. Dùng AI ở chế độ augmentation: đưa product requirement, yêu cầu AI đề xuất cách tiếp cận, rồi phản biện những gì không phù hợp ràng buộc. / *Half a page; use AI in augmentation mode and push back on anything that doesn't fit your constraints.*
3. **Siết chặt tests:** viết lại để mỗi test là thứ code có thể pass hoặc fail. Thêm ít nhất 2 edge case: phòng khám đóng cửa, không có dữ liệu, thời gian chờ bằng 0. / *Rewrite each test so code can pass or fail it; add at least two edge cases: clinic closed, no data, zero wait time.*
4. **Viết prompt cho AI và build:** bao gồm ràng buộc, lựa chọn stack và tests. Xây dựng phiên bản đầu tiên. / *Write the instructions including constraints, stack choices, and tests; build the first version.*
5. **Demo:** tìm một partner đóng vai bệnh nhân (có con ốm, chỉ có 10 phút). Đưa build cho họ và quan sát, không giải thích, không giúp. Tests có pass không? Bệnh nhân có hài lòng không? Nếu hai kết quả không khớp, bạn sẽ quay lại mắt xích nào? / *Find a partner to play a patient; hand over the build and watch. Don't explain, don't help. Did the tests pass? Is the patient satisfied? If those don't match, which link would you go back to?*

### Phản tư / Lesson reflection
📘 (1) Mắt xích nào trong Description Chain bạn thấy tự nhiên nhất, và mắt xích nào bạn hay làm vội? (2) Trong buổi demo, khoảng cách lớn nhất giữa ý định của bạn và trải nghiệm của partner là gì?
*(1) Which translation feels most natural, and which do you rush? (2) Where was the biggest gap between your intent and your partner's experience?*

---

## Bài 6 – Discernment for code

📘 **Thời lượng / Estimated time:** 30 phút (video 5 phút / *5-min video*)

### Mục tiêu học tập / Learning objectives
- Đánh giá code do AI tạo ra theo 5 lens: tính đúng đắn, chất lượng, mức độ phù hợp, trải nghiệm và trách nhiệm. / *Evaluate AI-generated work across five lenses: correctness, quality, fit, experience, and responsibility.*
- Nâng chuẩn chất lượng vượt qua "it works" bằng cách học các kiểu lỗi đặc thù của sản phẩm do AI xây dựng. / *Raise your quality bar beyond "it works" by learning failure modes specific to AI-built products.*
- Phát hiện các điểm mù kỹ thuật có thể đoán trước của AI trước khi chúng lên production. / *Catch AI's predictable technical blind spots before they reach production.*

### Năm lens của Discernment / The Five Lenses of Discernment
📘 Câu hỏi, dấu ✓ và lỗi thường gặp lấy từ trang bài học / *question, check, and common failure from the course page:*

| Lens | Câu hỏi / Question | ✓ Tiêu chí / Check | ⚠️ Lỗi AI thường gặp / Common AI failure |
|---|---|---|---|
| 1. **Functional Integrity** – Tính toàn vẹn chức năng | Does it work? | Cho kết quả đúng với dữ liệu thật, không chỉ dữ liệu test. / *Correct output for real inputs, not just test data.* | Code pass unit test nhưng hỏng với dữ liệu thật mà prompt không đề cập. / *Passes unit tests but breaks on real data the prompt never covered.* |
| 2. **Production Readiness** – Sẵn sàng production | Does it work well? | Xử lý được nhiều người dùng đồng thời, không có race condition. / *Handles concurrent users without race conditions.* | Chạy mượt khi dev nhưng hỏng khi tải cao hoặc trên hạ tầng thật. / *Smooth in dev, broken under load or behind a real infrastructure stack.* |
| 3. **Problem Fit** – Phù hợp vấn đề | Is it the right thing? | Giải quyết nhu cầu thật của người dùng, không chỉ đúng spec. / *Solves the user's actual need, not just the literal spec.* | Tính năng đầy đủ về kỹ thuật nhưng bỏ lỡ nhu cầu nền tảng. / *Technically complete feature that misses the underlying need.* |
| 4. **Experience Quality** – Chất lượng trải nghiệm | Is it good? | Người dùng hoàn thành tác vụ cốt lõi mà không cần trợ giúp. / *Users complete the core task without help or instruction.* | UI theo mẫu chung, chạy được nhưng thiếu đầu tư, khiến người dùng bối rối. / *Generic UI patterns that work but feel uninvested.* |
| 5. **Responsible Impact** – Tác động có trách nhiệm | Is it responsible? | Minh bạch về vai trò của AI, không trình bày nội dung do AI tạo như sự thật đã xác minh. / *Transparent about AI's role; doesn't present generated content as verified fact.* | Nội dung AI được trình bày như có thẩm quyền, hoặc một nhóm người dùng bị bỏ quên mặc định. / *AI content presented as authoritative, or a demographic left out by default.* |

📘 Lens 1 dễ kiểm tra: chạy thử là biết. Đến Lens 5, bạn đang đưa ra những phán đoán AI không thể làm thay.
*Lens 1 is easy to test: run it and see. By Lens 5, you're making judgment calls AI can't make for you.*

### Ghi chú video theo lens / Video notes by lens
| Lens | 📘 Ví dụ Clinic / Example | 📘 Cách kiểm tra / How to check |
|---|---|---|
| 1. Functional Integrity | Có xét ưu tiên bệnh nhân? Dữ liệu mâu thuẫn thì hiển thị cái nào? / *Priority and conflicting data* | Unit, integration, regression, edge case, end-to-end. Yêu cầu AI viết tests **cùng lượt** với code và chạy chúng ở các checkpoint. |
| 2. Production Readiness | API mất 5 giây: treo, hiện dữ liệu cũ, hay báo lỗi tử tế? / *Slow API* | Nhờ AI stress test, sinh kịch bản production, và hỏi "What production assumptions does this code make?" |
| 3. Problem Fit | Điều bệnh nhân thật sự cần là: có bác sĩ nhi trong 20 phút tới không, để biết con sốt có nguy cấp. / *Pediatrician availability* | So vấn đề được nêu với vấn đề thật. |
| 4. Experience Quality | Với công cụ phòng khám, UI khó dùng là vấn đề **an toàn bệnh nhân**. / *A patient safety issue* | AI "không có gu, chỉ có pattern"; bạn phải nhận ra và chuyển thành điều cụ thể sửa được. |
| 5. Responsible Impact | Dữ liệu lịch sử có thiên lệch → ước tính lặp lại bất công mà không cảnh báo. / *Historical bias* | Hỏi về thiên lệch, quyền riêng tư, ai có thể bị hại; chất vấn mọi giả định. |

> 📘 Một test suite chưa chạy không phải lưới an toàn. Lỗi lớn nhất hầu như không nằm ở lens 1. / *An unrun test suite is false security; the biggest problems are almost never at lens 1.*

### Kiến thức cốt lõi / Key takeaways
1. **Code chạy được vẫn có thể hỏng.** Output mặc định của AI hoàn chỉnh về kỹ thuật nhưng thường bỏ lỡ trọng tâm. / *Code that runs can still fail. The default AI output is technically complete but often misses the point.*
2. **AI có các điểm mù có thể đoán trước** về concurrency, bảo mật và mọi thứ chỉ lỗi khi quy mô lớn. / *AI has predictable blind spots in concurrency, security, and anything that only breaks at scale.*
3. **Gu thẩm mỹ và chất lượng là kỹ năng của builder.** AI cho ra kết quả "hoạt động được"; làm cho nó đáng dùng là việc của bạn. / *Taste is a builder skill. AI delivers functional. Making it worth using is on you.*

### Bài tập / Exercise – "User testing the Clinic project"
Đưa build cho partner đóng vai bệnh nhân hoặc quản trị phòng khám. Không giải thích, không giúp. Ghi lại chỗ họ bối rối, phần họ bỏ qua, và điều họ muốn mà bạn chưa xây. Viết ra 3 thay đổi bạn sẽ làm, mỗi thay đổi gắn với một lens.
*Hand the build to a partner playing a patient or clinic admin. Don't explain or help. Note where they get confused, what they ignore, and what they wanted. Write three changes, each tagged with a lens.*

### Phản tư / Lesson reflection
📘 (1) Bạn tự nhiên áp dụng lens nào, và lens nào phải tự nhắc mình kiểm tra? (2) Khi AI tạo ra thứ chưa đủ tốt, bạn sẽ tự sửa hay mô tả lại yêu cầu tốt hơn?
*(1) Which lenses come naturally, and which need a reminder? (2) Do you fix it yourself or describe it better?*

---

## Bài 7 – Discernment for user experience

📘 **Thời lượng / Estimated time:** 45 phút (video 2 phút / *2-min video*)

📘 **Mục tiêu / Learning objectives:**
- Áp dụng hierarchy, user flows, accessibility và feedback khi đặc tả thứ AI cần xây. / *Apply these patterns when specifying what AI should build.*
- Critique thiết kế do AI tạo bằng phản hồi đủ cụ thể để hành động. / *Critique AI designs with actionable feedback.*
- Đánh đổi có chủ đích giữa tốc độ, độ hoàn thiện và nhu cầu người dùng. / *Trade off speed, polish, and user needs intentionally.*

### Ghi chú video / Video notes
- 📘 **Clarity:** tôn trọng mental model; bệnh nhân kỳ vọng nó hoạt động như mọi trang kiểm tra trạng thái khác. / *Match what users already expect.*
- 📘 **Hierarchy & progressive disclosure:** dễ lướt, dùng cỡ và độ đậm chữ, bỏ thành phần thừa, chỉ hiện thông tin khi cần. / *Easy to scan; reveal information as needed.*
- 📘 **Accessibility** là mức nền: screen reader, độ tương phản màu, điều hướng bàn phím. Yêu cầu AI **mỗi lần** và viết test để kiểm. / *A baseline: ask explicitly every time and test it.*
- 📘 **Feedback:** trạng thái đang tải, xác nhận, thông báo lỗi chỉ bước tiếp theo bằng ngôn ngữ đời thường. / *Loading states, confirmations, plain-language errors.*
- 📘 Vòng lặp: mô tả trải nghiệm → AI xây → đánh giá so với ý định → mô tả khoảng cách → lặp lại.

| Mong muốn / Wish ❌ | Đặc tả / Spec ✅ |
|---|---|
| "Make it look good" | "Put the wait time in the largest text on the page, use a single color to indicate status, and make the refresh time visible so the patient knows how stale the number is." |
| "This feels cluttered" (critique cho đồng nghiệp) | ➕ "Keep only clinic name, wait time and last-updated time on the first screen; move the address and hours behind a 'Details' link." |

➕ Mẹo: dùng một màu để báo trạng thái thì vẫn cần kèm chữ hoặc biểu tượng, vì tín hiệu chỉ bằng màu loại trừ một số người dùng.
*A status color still needs a text or icon label, since color-only signals exclude some users.*

### Bốn nguyên tắc UX / Four UX principles
📘 Mỗi nguyên tắc có nút "Show Fix" để xem cách sửa / *each has a Show Fix toggle:*

1. **Clarity – Rõ ràng:** mỗi thành phần phải truyền đạt ngay mục đích của nó. / *Every element should instantly communicate its purpose.*
2. **Hierarchy – Thứ bậc thị giác:** trọng lượng thị giác phải tương ứng với mức độ quan trọng của thông tin. / *Visual weight should match information priority.*
3. **Accessibility – Khả năng tiếp cận:** khoảng 1 trên 5 người có khuyết tật. AI tạo ra giao diện cho "người dùng trung bình" (median user), và chữ nhỏ, tín hiệu chỉ bằng màu sắc, hay thuật ngữ chuyên môn sẽ loại trừ người khác. / *About 1 in 5 people has a disability. AI generates for the median user; small text, color-only signals, and jargon exclude others.*
4. **Feedback – Phản hồi:** khi có lỗi, người dùng cần biết chuyện gì đã xảy ra, bước tiếp theo là gì, và cách nhận trợ giúp. Mã lỗi thô không trả lời được câu nào trong ba câu đó. / *When something breaks, users need to know what happened, what to do next, and how to get help. A raw error code answers none of these.*

### Kiến thức cốt lõi / Key takeaways
1. Khi việc triển khai nhanh, **trải nghiệm** là điểm khác biệt. / *When implementation is fast, experience is the differentiator.*
2. **"Make it look good" là một mong muốn, không phải đặc tả.** / *"Make it look good" is a wish, not a spec.*
3. **AI không làm đúng khả năng tiếp cận theo mặc định.** / *AI does not get accessibility right by default.*
4. **Một bản critique tốt và một mô tả (description) AI có thể hành động được là hai sản phẩm khác nhau.** / *A good critique and an actionable AI description are different artifacts.*

### UX Lab – trước và sau khi sửa / before and after
📘 Màn hình đặt đồ ăn với các lỗi UX mà AI thường tạo ra theo mặc định. Thử che cột "Đã sửa" và tự đề xuất cách sửa trước.
*A food delivery screen with UX problems AI generates by default. Cover the "Fixed" column and propose your own fix first.*

| Nguyên tắc / Principle | ❌ Lỗi và lý do / Problem and why | ✅ Đã sửa / Fixed |
|---|---|---|
| **Clarity** | Nút "←" không nói quay về đâu / *no destination* | "← Back to menu" |
| | Tiêu đề "App" chung chung / *generic title* | "Order review" |
| | Biểu tượng "⋮" không giải thích / *unexplained icon* | "Help" |
| | Giá "12.00" thiếu đơn vị tiền / *no currency* | "$12.00" |
| | "Submit" mơ hồ: gửi gì, bao nhiêu tiền? / *vague action* | "Place Order — $16.50" |
| **Hierarchy** | Tổng tiền và giờ giao chìm trong danh sách phẳng, cỡ chữ bằng mã đơn / *key info buried in a flat list* | "$16.50" lớn nhất, rồi "Arriving by 1:10 PM"; mã đơn, địa chỉ, chi tiết phí nhỏ bên dưới |
| **Accessibility** | Chấm đỏ chỉ dùng màu: người mù màu không biết đơn đã xác nhận hay thất bại / *color only* | "✓ Order confirmed" (chữ + biểu tượng + màu) |
| | Chữ 9px; viết tắt "qty" / *9px text, abbreviation* | Chữ lớn hơn; "Quantity" |
| | Thuật ngữ "ETA", "T&C" / *jargon* | "Arrives in approximately 35 minutes · Free cancellation — see details" |
| **Feedback** | "Error 503": người dùng không biết đơn đã đặt, hỏng hay đang chờ / *means nothing to the user* | "We couldn't place your order" + "Your cart is saved — try again in a moment" + nút "Try again" + "Chat with support" |

➕ **Áp dụng vào Clinic / Apply to the Clinic app:** "Error 503" → "We can't load wait times right now. Last known wait: 25 minutes (updated 10:40). Try again, or call the clinic."

### Bài tập / Exercise – "Clinic Wait Time Project, Part 3"
📘 Viết design spec (user flows, information hierarchy, interaction patterns) → xây lại với AI → critique (chỗ nào AI làm tốt, chỗ nào đúng kỹ thuật nhưng nhạt) → chạy accessibility audit và ghi lại những gì AI bỏ sót.
*Write a design spec, rebuild with AI, critique it, then audit accessibility and document what AI missed.*

| Tiêu chí / Check | Câu hỏi / Question |
|---|---|
| Clarity & Mental Model | Ngôn ngữ và pattern mà quản trị phòng khám nhận ra? / *Would a clinic admin recognise it?* |
| Information Hierarchy | Thông tin quan trọng nhất được thấy đầu tiên? / *Most important thing first?* |
| Accessibility | Đạt color contrast, screen reader, keyboard navigation? |
| Feedback & Error Handling | Có ghi nhận thao tác và hướng dẫn khi có lỗi? / *Acknowledges actions and explains errors?* |

### Phản tư / Lesson reflection
📘 (1) Design spec của bạn mô tả giao diện *làm gì* bao nhiêu, so với *cảm giác* khi dùng? (2) Bạn thiết kế cho accessibility từ đầu hay thêm vào cuối?
*(1) How much describes what the interface does versus how it feels? (2) Did you build accessibility in from the start?*

---

## Bài 8 – Stand behind what you build

📘 **Thời lượng / Estimated time:** 45 phút (video 3 phút / *3-min video*)

📘 **Khái niệm / Concept:** **Diligence** là trách nhiệm đầy đủ với sản phẩm, từ việc nó có nên tồn tại hay không đến việc nó có phục vụ người dùng sau khi ra mắt hay không.
*Diligence is full ownership, from whether something should exist to whether it serves users after launch.*

📘 **Mục tiêu / Learning objectives:**
- Nói rõ bạn chịu trách nhiệm gì khi ship thứ AI giúp xây. / *Articulate what you own.*
- Nhận diện các thực tế kỹ thuật lúc ship và xây vòng phản hồi để bắt lỗi. / *Identify ship-time realities and build feedback loops.*
- Quyết định: ship, sửa, hay dừng. / *Make the call: ship it, fix it, or stop it.*

### Ghi chú video / Video notes
📘 Martina (kỹ sư Anthropic): với AI, bạn có thể sở hữu code mình không viết; Diligence là cách "đuổi kịp" code của chính mình. Ba trụ cột: **Verification, Transparency, Understanding**.
*With AI you can own code you didn't write; diligence is how you catch up to it.*

- **Verification:** chủ động đưa các quyết định ngầm ra ánh sáng: "Can you double check that users can't view other users' files?", "What assumptions and trade-offs did you make?", "What security risks should I be aware of?"
- **Transparency:** nếu AI viết phần lớn PR, ghi trong PR description như một thông tin (không phải lời rào đón). AI sai theo kiểu khác người: dùng API deprecated một cách tự tin, code sạch cục bộ nhưng lệch codebase, tự bịa hành vi cho trường hợp bạn không nêu.
  *AI makes a different shape of mistake: deprecated APIs, inconsistency with the codebase, invented behaviour.*
- **Understanding:** hiểu code là một bước riêng; nhờ AI kiên nhẫn giải thích. / *A separate step, and AI can help.*
- **Dừng sản phẩm của chính mình / Deprecating your own work:** trang Skilljar gọi đây là kỹ năng bị đánh giá thấp. / *The Skilljar page calls this an underrated skill.*
- **Lưới an toàn / Safety nets:** tests trước khi ship; logs, error tracking, dashboards sau khi ship (biết từ dữ liệu, không phải từ email người dùng); feature flags cho thứ lọt qua.

### Kiến thức cốt lõi / Key takeaways
1. **Bạn chịu trách nhiệm với kết quả, không chỉ với output.** "AI viết đấy" không giải thích và không bào chữa được gì. / *You own the outcome, not the output. "AI wrote it" explains nothing and excuses nothing.*
2. Việc ra mắt sản phẩm có "từ vựng" riêng (migrations, versioning, rate limits, feature flags) mà AI sẽ không nhắc tới nếu bạn không hỏi. / *Shipping has its own vocabulary (migrations, versioning, rate limits, feature flags) that AI won't surface unless asked.*
3. **Tests giúp việc cải tiến sau khi ra mắt an toàn.** / *Tests make post-launch iteration safe.*
4. **Prototype tự do, ship có chọn lọc.** / *Prototype freely, ship selectively.*
5. **Quyền truy cập là một quyết định thiết kế.** / *Access is a design decision.*

### Bài tập / Exercise – "Ship the Clinic app"
- Kiểm tra theo 5 nhóm: **Understanding** (hiểu), **Testing** (kiểm thử, gồm edge case: phòng khám đóng cửa, thiếu dữ liệu, thời gian chờ bằng 0), **Access** (quyền truy cập), **Responsibility** (trách nhiệm), **Feedback loop** (vòng phản hồi). / *Check Understanding, Testing (edge cases: closed clinic, missing data, zero wait time), Access, Responsibility, and Feedback loop.*
- Triển khai (deploy hoặc host) prototype, chia sẻ với **3 người dùng thật**, rồi thực hiện **một vòng cải tiến có test đi kèm**. / *Deploy or host the prototype, share it with three real users, and make one test-backed iteration.*

| Nhóm / Area | 📘 Câu hỏi / Question |
|---|---|
| Understanding | Bạn giải thích được code *làm gì*, không chỉ nên làm gì? / *What it does, not just what it should do?* |
| Testing | Acceptance tests còn pass? Edge case đã thử? / *Tests still pass, edge cases tried?* |
| Access | Bản build phục vụ kém cho ai? / *Who does it not serve well?* |
| Responsibility | Output có thể bị đọc sai hoặc lạm dụng? Đã minh bạch về AI? / *Could it be misread or misused?* |
| Feedback loop | Làm sao biết nó đang hoạt động sau khi ship? / *How will you know it works?* |

### Phản tư / Lesson reflection
📘 (1) Cách nghĩ của bạn về việc dùng AI đã thay đổi thế nào từ đầu khóa? (2) Một việc bạn sẽ làm khác đi?
*(1) How has your thinking changed? (2) What will you do differently?*

---

## Bài 9 – Closure & looking forward

📘 **Thời lượng / Estimated time:** 15 phút (video 4 phút / *4-min video*)

### Ghi chú video / Video notes
- 📘 Implementation, scaffolding, boilerplate, bản nháp spec là việc tốt để giao AI; phán đoán, hiểu người dùng, quyết định "có đúng thứ cần xây không" là của bạn. / *Good to hand off: implementation, scaffolding, boilerplate, first drafts.*
- 📘 Dám phủ quyết sản phẩm của mình; công sức đã bỏ ra (sunk effort) rất khó buông. "The builder's job isn't to defend the software. It's to serve the user."

### Kiến thức cốt lõi / Key takeaways
1. AI mạnh nhất ở **giữa** builder's toolkit: ủy thác implementation thoải mái, giữ empathy, judgment, shipping trong tay bạn. / *Delegate implementation freely; keep empathy, judgment, and shipping.*
2. Description tốt đòi hỏi đi qua **toàn bộ chuỗi**: user voice → requirement → spec → AI instruction → tests; hỏng một mắt xích sẽ lan xuống dưới. / *A failure at any link cascades downstream.*
3. **Prototype tự do, ship có chọn lọc**, và sẵn sàng **tự bác bỏ** sản phẩm của chính mình. / *Prototype freely and ship selectively, being willing to veto your own build.*
4. Áp dụng discernment **trước khi** ship: output AI thường qua được "Does it work?" nhưng vấp ở "Is it the right thing?". / *Often passes "Does it work?" but stumbles on "Is it the right thing?"*
5. **4D không phải là một chuỗi tuần tự**, mà là năng động. / *The 4Ds are dynamic, not a sequence.*

### Bài tập / Exercise – "Your next build"
Chọn một việc thật trong tuần này (gợi ý: một tính năng bị hoãn, nghiên cứu người dùng chưa tổng hợp, một spec cần viết, code chưa có test) và áp dụng cả 4 năng lực, bao gồm đánh giá qua cả 5 lens.
*Pick a real task this week (e.g., a postponed feature, unsynthesized user research, a spec to write, untested code) and apply all four competencies, including evaluation through all five lenses.*

### Phản tư / Lesson reflection
📘 (1) Bạn cam kết làm việc gì tuần này, và phần nào của 4D quan trọng nhất? (2) Niềm tin nào lúc đầu khóa giờ bạn nhìn khác? (3) Ai trong team sẽ được lợi từ 4D?
*(1) What task are you committing to? (2) What do you now see differently? (3) Who would benefit?*

---

## Bài 10 – Course quiz

📘 **Thông tin / Details:** hai nền tảng có số câu khác nhau. / *The two platforms differ in length.*

| Nền tảng / Platform | Số câu / Questions | Cần đạt / To pass |
|---|---|---|
| Skilljar (Partner Academy) | 13 | 80% (➕ ít nhất 11/13), làm lại không giới hạn / *unlimited retakes* |
| Claude Academy | 8 | 80% (➕ ít nhất 7/8) |

📘 **Chủ đề / Topics:** 4D Framework và builder's toolkit; viết product requirements và acceptance tests cùng AI; đánh giá thứ AI tạo ra.
*The 4D Framework and builder's toolkit; writing product requirements and acceptance tests with AI; evaluating what AI produces.*

➕ File này không chứa câu hỏi hay đáp án của bài quiz chính thức; hãy tự làm sau khi ôn.
*No official quiz questions or answers are included.*

---

## Dự án Clinic Wait Time – tóm tắt tiến trình / Clinic Project Progress

| Phần / Part | Bài / Lesson | Việc cần làm / Output |
|---|---|---|
| Part 1 | Bài 4 – Delegation | Problem Brief, Delegation Plan (6 năng lực × Automation / Augmentation / Agency), 5–7 acceptance tests |
| Part 2 | Bài 5 – Description | Product requirement, technical spec, tests được siết chặt, prompt và bản build đầu tiên, demo với partner |
| Part 3 | Bài 7 – UX (Discernment) | Design spec, bản build lại, critique, accessibility audit |
| Ship | Bài 8 – Stand behind | Kiểm tra theo 5 nhóm, triển khai, chia sẻ với 3 người dùng thật, một vòng cải tiến có test |

---

## Bảng thuật ngữ toàn khóa / Course Glossary

📘 Thuật ngữ của bài 3 (generative AI, LLM, pre-training, hallucination...) xem mục 3 của Bài 3 ở trên.
*Terms from lesson 3 (generative AI, LLM, pre-training, hallucination, etc.) are in section 3 of Lesson 3 above.*

| EN | VI | Giải thích / Explanation |
|---|---|---|
| AI Fluency | Năng lực làm việc với AI | 📘 Làm việc với AI một cách hiệu quả, hiệu suất, có đạo đức và an toàn. |
| 4D Framework | Khung 4D | 📘 Gồm Delegation, Description, Discernment, Diligence. |
| Delegation | Ủy thác | 📘 Quyết định AI xử lý việc gì, việc gì do bạn giữ. |
| Description | Mô tả | 📘 Truyền đạt nhu cầu và cách tiếp cận cho AI. |
| Discernment | Thẩm định | 📘 Đánh giá output trước khi hành động. |
| Diligence | Trách nhiệm | 📘 Chịu trách nhiệm với kết quả cuối cùng. |
| Inner loop / Outer loop | Vòng trong / Vòng ngoài | 📘 Vòng trong: Description và Discernment. Vòng ngoài: Delegation và Diligence. |
| Builder's toolkit | Bộ công cụ builder | 📘 6 bước: Empathy, Design, Architecture, Implementation, Judgment, Shipping. |
| Builder brief | Bản brief của builder | 📘 Tài liệu mô tả bạn đang xây gì, vai trò, ràng buộc và phạm vi dùng AI. |
| Description Chain | Chuỗi mô tả | 📘 Từ giọng nói người dùng → yêu cầu → đặc tả kỹ thuật → chỉ dẫn AI. |
| Acceptance tests | Tests nghiệm thu | 📘 Định nghĩa "xong", được viết trước khi có code. |
| Automation / Augmentation / Agency | Tự động hóa / Tăng cường / Ủy quyền | 📘 Ba chế độ cộng tác với AI trong Delegation Plan. |
| Five Lenses of Discernment | Năm lens thẩm định | 📘 Functional Integrity, Production Readiness, Problem Fit, Experience Quality, Responsible Impact. |
| Production readiness | Sẵn sàng production | 📘 Hoạt động ổn khi có nhiều người dùng và trên hạ tầng thật. |
| Concurrency / Race condition | Xử lý đồng thời / Điều kiện tranh chấp | ➕ Nhiều tiến trình cùng truy cập một tài nguyên, dẫn đến kết quả sai nếu không được xử lý đúng. |
| Problem Brief | Bản mô tả vấn đề | 📘 Tối đa 1 trang: người dùng, nhu cầu, trải nghiệm tốt, ràng buộc. |
| Delegation Plan | Kế hoạch ủy thác | 📘 Bảng 6 năng lực × chế độ cộng tác. |
| Product requirement / Technical spec | Yêu cầu sản phẩm / Đặc tả kỹ thuật | 📘 Phạm vi đo được / cái được xây và cấu trúc của nó. |
| Edge case | Trường hợp biên | 📘 Ví dụ: phòng khám đóng cửa, không có dữ liệu, thời gian chờ bằng 0. |
| Progressive disclosure | Hiển thị dần | 📘 Cho thấy thông tin khi người dùng cần, không nhồi một chỗ. |
| Observability | Khả năng quan sát | 📘 Logs, error tracking, dashboards sau khi ship. |
| Accessibility | Khả năng tiếp cận | 📘 Giao diện dùng được với người khuyết tật. ➕ Thường viết tắt là a11y. |
| Information hierarchy | Thứ bậc thông tin | 📘 Trọng lượng thị giác tương ứng với mức độ quan trọng. |
| Feedback (UX) | Phản hồi người dùng | 📘 Cho người dùng biết chuyện gì xảy ra, bước tiếp theo và cách nhận trợ giúp khi có lỗi. |
| Migration | Di chuyển cấu trúc dữ liệu | ➕ Thay đổi có kiểm soát đối với cấu trúc database khi ship. 📘 Khóa học nhắc đến trong phần shipping. |
| Versioning | Quản lý phiên bản | ➕ Đánh số và theo dõi các bản phát hành. 📘 Khóa học nhắc đến trong phần shipping. |
| Rate limit | Giới hạn tần suất | ➕ Giới hạn số yêu cầu trong một khoảng thời gian. 📘 Khóa học nhắc đến trong phần shipping. |
| Feature flag | Cờ tính năng | ➕ Bật hoặc tắt một tính năng mà không cần deploy lại. 📘 Khóa học nhắc đến trong phần shipping. |

---

## Tự kiểm tra toàn khóa / Course Self-check

➕ Các câu hỏi dưới đây được soạn để ôn tập, dựa trên nội dung khóa học. Đây không phải câu hỏi của bài quiz chính thức. Trả lời trước rồi mới mở đáp án.
*Review questions written from the course content, not the official quiz. Answer first, then open the answer.*

### A. Câu hỏi mở / Open questions

**1. Vì sao "ủy thác triển khai là an toàn, còn ủy thác phán đoán thì không"?** / *Why is delegating implementation usually safe but judgment not?*
<details><summary>Đáp án / Answer</summary>

Implementation kiểm chứng được bằng tests và là nơi AI mạnh. Phán đoán (có tốt không, có đúng vấn đề không, có dám ký tên không) cần chuyên môn, tiêu chuẩn và bối cảnh của bạn.
*Implementation is verifiable and AI's strength; judgment needs your expertise, standards, and context.*
</details>

**2. Description Chain có những mắt xích nào? Vì sao prompt engineering chỉ là một mắt xích?** / *What are the links, and why is prompting only one?*
<details><summary>Đáp án / Answer</summary>

User voice → product requirement → technical spec → AI instruction (tests mô tả ý định). Prompt chỉ là khâu cuối; nếu phía trước sai thì prompt hay vẫn xây ra thứ sai.
*A great prompt still builds the wrong thing if something upstream is wrong.*
</details>

**3. Test pass nhưng người dùng không hài lòng cho biết gì?** / *What does a passing test with an unhappy user tell you?*
<details><summary>Đáp án / Answer</summary>

Lỗi Description: test mô tả sai ý định. Truy ngược: hiểu người dùng → requirement → spec → prompt.
*A description failure; trace back up the chain.*
</details>

**4. Kể 5 lens và một lỗi thường gặp cho mỗi lens.** / *Name the five lenses with a failure for each.*
<details><summary>Đáp án / Answer</summary>

Functional Integrity (hỏng với dữ liệu thật), Production Readiness (hỏng khi tải cao), Problem Fit (đúng spec, sai nhu cầu), Experience Quality (UI chung chung gây bối rối), Responsible Impact (nội dung AI trình bày như sự thật, bỏ quên một nhóm người dùng).
</details>

**5. Vì sao accessibility không đúng theo mặc định? Nêu 2 ví dụ.** / *Why isn't accessibility right by default?*
<details><summary>Đáp án / Answer</summary>

AI thiết kế cho "median user". Ví dụ: chữ nhỏ, tín hiệu chỉ bằng màu, thuật ngữ khó, không dùng được bằng bàn phím hoặc screen reader. Cách xử lý: yêu cầu rõ, rồi audit.
*AI designs for the median user; specify it, then audit.*
</details>

**6. Automation, Augmentation, Agency khác nhau thế nào?** / *How do they differ?*
<details><summary>Đáp án / Answer</summary>

AI làm, bạn kiểm tra / hai bên cùng làm / AI hành động trong giới hạn bạn đặt.
*AI does it and you check / you work together / AI operates within your boundaries.*
</details>

**7. Vì sao Diligence là trách nhiệm trọn vẹn, cả sau khi ra mắt?** / *Why does diligence extend past launch?*
<details><summary>Đáp án / Answer</summary>

Bạn sở hữu outcome: sản phẩm có nên tồn tại, có phục vụ người dùng thật không. Một số lỗi chỉ lộ ra khi có người dùng, nên cần logs, error tracking, feature flags và tests.
*You own the outcome; some problems only appear with real users.*
</details>

### B. Tình huống trắc nghiệm / Scenario questions

**8.** AI viết xong trang thời gian chờ, mọi unit test pass. Khi API chậm 5 giây, trang trắng xóa. Lens nào? / *The page goes blank when the API is slow. Which lens?*
A. Functional Integrity · B. Production Readiness · C. Problem Fit · D. Responsible Impact
<details><summary>Đáp án / Answer</summary>

**B** – lỗi xuất hiện trong điều kiện vận hành thật. / *It fails under real-world conditions.*
</details>

**9.** Acceptance test nào tốt nhất? / *Which is the best acceptance test?*
A. "The app is fast." · B. "Users like the design." · C. "When the clinic is closed, the page shows 'Closed' and the next opening time, not a wait time." · D. "The code is clean."
<details><summary>Đáp án / Answer</summary>

**C** – người lạ cũng kiểm được đạt hay không, và phủ một edge case. / *A stranger can pass or fail it, and it covers an edge case.*
</details>

**10.** Bạn đang bàn kiến trúc với AI và phản biện những gì trái ràng buộc. Đây là chế độ nào? / *Which mode is this?*
A. Automation · B. Augmentation · C. Agency
<details><summary>Đáp án / Answer</summary>

**B** – Augmentation: cùng làm.
</details>

**11.** Bệnh nhân hỏi thời gian chờ, nhưng thực ra cần biết có bác sĩ nhi trong 20 phút tới không. Nếu chỉ hiển thị thời gian chờ, lỗi thuộc lens nào và mắt xích nào đáng xem trước? / *Which lens, and which link first?*
<details><summary>Đáp án / Answer</summary>

**Problem Fit**; xem lại bước hiểu người dùng (user voice → requirement). / *Revisit user understanding.*
</details>

**12.** Prototype chạy tốt trên máy bạn, deadline gấp, bạn chưa hiểu một đoạn xử lý dữ liệu bệnh nhân do AI viết. Nên làm gì? / *You don't understand AI-written code that handles patient data. What now?*
A. Ship rồi theo dõi logs · B. Ship và ghi "AI wrote this" · C. Nhờ AI giải thích, hỏi giả định và rủi ro, kiểm chứng và thêm tests trước khi ship
<details><summary>Đáp án / Answer</summary>

**C** – logs và ghi chú minh bạch không thay được việc hiểu và kiểm chứng. / *Logs and disclosure don't replace understanding and verification.*
</details>

---

## Nguồn & ghi chú toàn khóa / Course Sources & Notes

- 📘 **Nguồn nội dung / Content source** (đối chiếu ngày / *checked on* 2027-01-01):
  - [Skilljar](https://anthropic-partners.skilljar.com/path/claude-developer/ai-fluency-for-builders): trang bài học, thời lượng, Builder's Toolkit, Five Lenses, UX Lab, trang giới thiệu quiz. / *Lesson pages, timings, interactive widgets, quiz intro page.*
  - [Claude Academy](https://academy.claude.com/courses/ai-fluency-for-builders): transcript video. / *Video transcripts.*
- 📘 **Bản quyền / License:** Copyright 2026 Anthropic. Khóa học được phát triển cùng CodePath, dựa trên AI Fluency Framework của Prof. Rick Dakan và Prof. Joseph Feller. Phát hành theo giấy phép **CC BY-NC-SA 4.0**. File này chỉ dùng để học tập cá nhân, giữ nguyên ghi nguồn.
  *Released under CC BY-NC-SA 4.0. This file is for personal study only; attribution is kept.*
- ➕ **Hạn chế / Limitations:** Chưa mở câu hỏi của quiz, nên phần tự kiểm tra không phản ánh câu hỏi thật. / *The quiz questions were not opened, so the self-check does not mirror them.*
- ➕ **Phần bổ sung / Additional explanations:** Mục có nhãn ➕ là giải thích thêm, không thuộc khóa học.
  *Items marked ➕ are not course content.*
