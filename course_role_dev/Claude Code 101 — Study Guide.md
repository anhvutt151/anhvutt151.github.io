# Claude Code 101 — Study Guide / Tài liệu ôn tập

> Nguồn / Source: khóa học **[Claude Code 101](https://academy.claude.com/courses/claude-code-101)** (Claude Academy), đối chiếu lại ngày 2027-01-01.
> **EN** là tóm tắt cô đọng nội dung khóa học, giữ nguyên thuật ngữ và lệnh (không phải bản chép nguyên văn). **VI** là bản dịch và giải thích.
> Ghi chú dựa trên phần chữ của trang bài học và transcript video trên Claude Academy. Chỗ video đã cũ thì theo phần đính chính. Chỗ ghi *(bổ sung)* là kiến thức ngoài bài học.
> Ví dụ minh họa và câu hỏi tự kiểm tra là tự soạn, **không phải** quiz của khóa học.

**Cách ôn tập gợi ý / How to study**

| Vòng | EN | VI |
|---|---|---|
| 1 | Read each EN line, cover the VI line and translate it yourself | Đọc câu EN, che dòng VI và tự dịch |
| 2 | Say each Recap aloud without looking | Đọc thuộc Recap mà không nhìn |
| 3 | Do the [self-test](#selftest) before opening the answers | Làm câu tự kiểm tra trước khi mở đáp án |
| 4 | Drill the [confusing pairs](#pairs) and do the [practice tasks](#practice) | Ôn các cặp dễ nhầm và làm bài thực hành |

## Mục lục

| Phần / Section | Bài / Lesson |
|---|---|
| **1. What is Claude Code?** — Claude Code là gì | [1. What is Claude Code?](#b01) · [2. How Claude Code works](#b02) |
| **2. Your first prompt** — Prompt đầu tiên | [3. Installing Claude Code](#b03) · [4. Your first prompt](#b04) |
| **3. Daily workflows** — Quy trình hằng ngày | [5. Explore → Plan → Code → Commit](#b05) · [6. Context management](#b06) · [7. Code review](#b07) |
| **4. Customizing Claude Code** — Tùy biến | [8. CLAUDE.md](#b08) · [9. Subagents](#b09) · [10. Skills](#b10) · [11. MCP](#b11) · [12. Hooks](#b12) |
| Phụ lục / Appendix | [Cheat sheet](#cheatsheet) · [Dễ nhầm](#pairs) · [Glossary](#glossary) · [Self-test](#selftest) · [Thực hành](#practice) · [Đính chính video](#corrections) |

**Mạch của khóa học / The course storyline:**
`agent là gì` → `agentic loop` → `cài đặt` → `permission modes` → `workflow 4 bước` → `quản lý context` → `review` → `CLAUDE.md / subagents / skills / MCP / hooks`

---

## Course overview — Tổng quan khóa học

- **EN:** For developers who are new to software engineering, or experienced engineers who haven't tried AI coding agents yet.
  - **VI:** Dành cho người mới vào nghề lập trình, hoặc kỹ sư đã có kinh nghiệm nhưng chưa dùng AI coding agent.
- **EN:** Prerequisites: basic familiarity with a code editor and the command line, plus a paid Claude plan or an API key.
  - **VI:** Yêu cầu: biết cơ bản về trình soạn code và dòng lệnh, có gói Claude trả phí hoặc API key.
- **EN:** Goals: understand agents, install Claude Code, follow a solid workflow, manage context, and customize it (CLAUDE.md, subagents, MCP, hooks).
  - **VI:** Mục tiêu: hiểu agent, cài Claude Code, làm theo quy trình bài bản, quản lý context và tùy biến công cụ.

---

<a id="b01"></a>

## 1. What is Claude Code? — Claude Code là gì?

- **EN:** Claude Code is an agentic coding tool: it understands your codebase, edits files, runs commands, and connects to your developer tools.
  - **VI:** Claude Code là công cụ lập trình **kiểu agent**: hiểu codebase, sửa file, chạy lệnh và kết nối với công cụ lập trình bạn đang dùng.
- **EN:** Available in the terminal, VS Code, JetBrains IDEs, the Claude Desktop app, and on the web.
  - **VI:** Dùng được trong terminal, VS Code, IDE của JetBrains, app Claude Desktop và trên web.
- **EN:** Unlike Claude.ai, it has direct access to your files and terminal, so you don't copy-paste code back and forth.
  - **VI:** Khác Claude.ai ở chỗ nó truy cập trực tiếp file và terminal. Bạn không phải copy-paste code qua lại, nó tự làm.
- **EN:** An AI Agent is software that interacts with its environment and takes actions to reach a goal, by running a large language model in a loop.
  - **VI:** **AI Agent** là phần mềm tương tác với môi trường và hành động để đạt mục tiêu, bằng cách cho LLM chạy theo vòng lặp. Agent có thể dùng công cụ, dịch vụ ngoài, hoặc agent khác.

### What it can do — Làm được gì

| EN | VI — giải thích |
|---|---|
| **Read and understand** the codebase | Giải thích một tính năng, lần theo một bug |
| **Edit files** across the project | Refactor một hàm và cập nhật mọi nơi gọi nó |
| **Run terminal commands** | Build, test, cài package, rồi dựa vào output để quyết định bước tiếp |
| **Search the web** | Tra tài liệu, API reference mới nhất |

### Three things to keep in mind — Ba điều cần nhớ

- **EN:** **Context window** is Claude's working memory. It is large but limited, so Claude searches strategically instead of loading the whole codebase.
  - **VI:** **Context window** là "trí nhớ làm việc". Lớn nhưng có hạn, nên Claude tìm kiếm có chọn lọc thay vì nạp cả codebase.
- **EN:** **You control permissions**: be hands-on (ask before changes) or hands-off (auto mode with a background safety check).
  - **VI:** **Bạn kiểm soát quyền**: giám sát sát sao (hỏi trước khi sửa) hoặc để tự chạy (auto mode, có bộ kiểm tra an toàn chạy nền). Terminal và VS Code mặc định vào auto mode.
- **EN:** **It can make mistakes**: misread intent, add bugs, or over-engineer. Stay in the loop.
  - **VI:** **Nó có thể sai**: hiểu nhầm ý, sinh bug, làm quá phức tạp. Hãy luôn theo dõi.

**Recap**

- **EN:** Claude Code reads your codebase, edits files, runs commands and connects to external tools. Remember three things: **context, permissions, mistakes**.
  - **VI:** Claude Code đọc code, sửa file, chạy lệnh, nối công cụ ngoài. Ba từ khóa: **context, quyền, sai sót**.

---

<a id="b02"></a>

## 2. How Claude Code works — Cách Claude Code hoạt động

### The agentic loop — Vòng lặp agent

```text
Prompt của bạn
   ↓
Gather context  (thu thập ngữ cảnh)
   ↓
Take action     (sửa file, chạy lệnh)
   ↓
Verify results  (kiểm chứng) ── chưa đạt → quay lại
   ↓ đạt
Xong, chờ prompt tiếp theo
```

- **EN:** Claude gathers context, takes action, verifies the result, and repeats until the goal is met.
  - **VI:** Claude thu thập ngữ cảnh, hành động, kiểm tra kết quả và lặp lại đến khi đạt yêu cầu.
- **EN:** You can add context, interrupt, or steer at any point in the loop.
  - **VI:** Bạn có thể bổ sung thông tin, **ngắt** hoặc **lái hướng** bất cứ lúc nào.

### Context and tools — Ngữ cảnh và công cụ

- **EN:** The context window holds the conversation, file contents, command output, and more. Claude Code compacts it before it reaches the limit.
  - **VI:** Context window chứa hội thoại, nội dung file, output lệnh... Claude Code **compact** (tóm tắt, lược bỏ) trước khi chạm giới hạn.
- **EN:** Tools are the backbone of agents: chat assistants only exchange text, while tools let Claude act.
  - **VI:** **Tools** là xương sống của agent. Chatbot chỉ nhận và trả chữ, còn tools cho phép Claude hành động (đọc file, tìm web...). Claude dựa vào ngữ nghĩa để quyết định khi nào gọi tool.

### Permission modes — Các chế độ quyền

| Mode | EN | VI — giải thích |
|---|---|---|
| **Manual** | Asks before editing or running commands, except built-in read-only ones | Hỏi trước khi sửa file hoặc chạy lệnh, trừ lệnh chỉ đọc như `ls`, `git status` |
| **Accept edits** | Auto-approves edits and common filesystem commands | Tự sửa file và chạy `mkdir`, `cp`, `rm`; lệnh khác vẫn hỏi (trên máy bạn) |
| **Plan** | Explores and plans; told not to edit source. Where auto mode is available, classifier-approved commands run unprompted | Đọc file, chạy lệnh khám phá, lập kế hoạch; được dặn không sửa mã nguồn. Nếu có auto mode, lệnh được bộ phân loại duyệt sẽ chạy không hỏi |
| **Auto** | No routine prompts; a classifier checks actions | Không hỏi vặt; bộ phân loại chạy nền chặn hành động phá hủy, không đảo ngược được, hoặc nhắm ra ngoài môi trường của bạn |

- **EN:** Permissions are configurable in settings. Be careful about skipping them.
  - **VI:** Cấu hình được trong file settings. Cẩn thận khi bỏ qua kiểm tra quyền: lỗi sẽ khó bắt kịp trước khi xảy ra.

> **EN:** In most cloud sessions (Claude Code on the web), most commands run without asking in Accept edits, and there is no ask-before-each-edit mode.
> **VI:** Trên cloud, phần lớn lệnh chạy không hỏi trong Accept edits, và không có chế độ hỏi trước từng lần sửa.

**Recap**

- **EN:** **Agentic loop + context window + tools + permissions**. Claude can verify its own work, which a chat window cannot.
  - **VI:** **Vòng lặp agent + context + công cụ + quyền**. Khả năng tự kiểm chứng công việc là điểm khác với cửa sổ chat.

---

<a id="b03"></a>

## 3. Installing Claude Code — Cài đặt

- **EN:** You need a Pro, Max, Ultra, Team, or Enterprise plan, a Claude Console account, or access via a cloud provider such as Amazon Bedrock. The free plan doesn't include it.
  - **VI:** Cần gói trả phí, tài khoản Claude Console, hoặc truy cập qua nhà cung cấp cloud. **Gói Free không có Claude Code.**

### Terminal

```bash
# macOS, Linux, WSL
curl -fsSL https://claude.ai/install.sh | bash
```

```powershell
# Windows PowerShell (dấu nhắc bắt đầu bằng PS)
irm https://claude.ai/install.ps1 | iex
```

```bat
:: Windows CMD
curl -fsSL https://claude.ai/install.cmd -o install.cmd && install.cmd && del install.cmd
```

- **EN:** Homebrew (`brew install --cask claude-code`) and WinGet (`winget install Anthropic.ClaudeCode`) also work, but don't auto-update by default.
  - **VI:** Cài bằng Homebrew hoặc WinGet cũng được, nhưng **mặc định không tự cập nhật**.
- **EN:** Go to your project folder and run `claude`, then pick a theme and sign in (or use an API key).
  - **VI:** Vào thư mục dự án, chạy `claude`, chọn giao diện và đăng nhập (hoặc dùng API key). Nếu không tìm thấy lệnh, mở terminal mới. Công ty dùng Claude Enterprise thì chọn đúng tùy chọn đó.
- **EN:** Claude can access the folder you start in and its subfolders; depending on the permission mode, it may also work outside it.
  - **VI:** Claude truy cập được thư mục bạn chạy lệnh và thư mục con. Tùy chế độ quyền, nó có thể làm việc với file **bên ngoài** mà không hỏi.

### Other surfaces — Các môi trường khác

| Surface | EN | VI — giải thích |
|---|---|---|
| **VS Code** | Install Anthropic's "Claude Code" extension (blue check) | Cài extension chính chủ, có thể cần khởi động lại; mở bằng `Ctrl/Cmd+Shift+P` → "Claude Code Open in New Tab". Có thể đổi sang giao diện terminal trong settings |
| **JetBrains** | Install the CLI first, then the Marketplace plugin | Cài lệnh `claude` trước, rồi cài plugin và khởi động lại IDE |
| **Desktop** | macOS, Windows, Linux (beta); open the Code tab | Không cần cài bản terminal. Tab Code cần gói trả phí; chọn thư mục, đổi quyền, chạy trên cloud được |
| **Web** | claude.ai/code, or "Code" in the chat app sidebar; GitHub repositories only | Vào claude.ai/code hoặc mục "Code" ở thanh bên app chat; giống Desktop nhưng chỉ làm việc với repo **GitHub** |

### Which one should I use? — Nên dùng cái nào?

| EN: you want | VI: bạn muốn | Chọn |
|---|---|---|
| New features first | Có tính năng mới sớm nhất | **Terminal** |
| Tight editor integration | Gắn liền với trình soạn code | **IDE extension** |
| Claude in the background while you do other work | Cho Claude chạy nền khi bạn làm việc khác | **Desktop** |
| Remote work on a GitHub repo, or several sessions in parallel | Làm từ xa trên repo GitHub, hoặc chạy nhiều phiên song song | **Web** |

**Recap**

- **EN:** Install, go to your project folder, type `claude`.
  - **VI:** Cài đặt → vào thư mục dự án → gõ `claude`.

---

<a id="b04"></a>

## 4. Your first prompt — Prompt đầu tiên

- **EN:** You talk to Claude Code like any AI assistant, but first decide how much oversight you want.
  - **VI:** Nói chuyện như với mọi trợ lý AI, nhưng trước hết hãy chọn mức giám sát.
- **EN:** Press `Shift+Tab` to cycle through permission modes. There is no right or wrong choice.
  - **VI:** Nhấn `Shift+Tab` để chuyển chế độ. Không có đúng sai, tùy mức bạn thấy thoải mái.
- **EN:** Plan mode reads files and runs exploratory commands, asks clarifying questions, then returns a detailed plan.
  - **VI:** **Plan mode** đọc file, chạy lệnh tìm hiểu, hỏi lại khi chưa rõ, rồi đưa kế hoạch chi tiết. Rất hợp cho thay đổi phức tạp, nhiều bước, hoặc review an toàn.
- **EN:** Commands run during planning can still change files.
  - **VI:** Chú ý: lệnh shell chạy trong lúc lập kế hoạch **vẫn có thể làm thay đổi file**.

```bash
claude --permission-mode plan   # vào thẳng plan mode
```

### Ví dụ (tự soạn): thêm tính năng xuất CSV

```text
Trang đơn hàng cần nút "Xuất CSV" cho danh sách đang lọc.
Dùng lại logic lọc hiện có, giữ phong cách nút giống các nút khác,
và viết test cho trường hợp danh sách rỗng.
```

Prompt tốt nêu rõ **vị trí**, **hành vi**, **ràng buộc** và **cách kiểm chứng**.

- **EN:** Before accepting a plan, check that it names the files you expected; if not, say what it missed.
  - **VI:** Trước khi duyệt, xem plan có nhắc đúng những file bạn nghĩ tới không. Thiếu thì chỉ ra và yêu cầu lập lại.

**Recap**

- **EN:** Make prompts as descriptive as you can. Use Plan mode to dig into the details before any code is written.
  - **VI:** Prompt càng cụ thể càng tốt. Dùng Plan mode để đào sâu trước khi viết code.

---

<a id="b05"></a>

## 5. Explore → Plan → Code → Commit — Quy trình 4 bước

> **Đây là bài quan trọng nhất của khóa học.** Bỏ qua quy trình, nhảy thẳng vào viết code thì phải sửa hướng nhiều hơn về sau.

| Bước | EN | VI — giải thích |
|---|---|---|
| **1. Explore** | Give Claude the relevant context | Cho Claude đọc và hiểu phần liên quan |
| **2. Plan** | Agree on a plan that defines success | Chốt kế hoạch, làm thước đo thành công |
| **3. Code** | Iterate until the result is right | Qua lại đến khi ra kết quả |
| **4. Commit** | Review, then commit and push | Review rồi mới đưa code lên |

### Explore & Plan

- **EN:** Plan mode handles both steps. Course-correct here, before any code is written.
  - **VI:** Plan mode làm cả hai bước. **Đây là lúc sửa hướng rẻ nhất**, vì chưa có dòng code nào.
- **EN:** If you only want an overview of the codebase, the Explore subagent works without plan mode.
  - **VI:** Nếu chỉ muốn hiểu codebase mà không định sửa, dùng subagent **Explore** là đủ.
- **EN:** Review the plan. If it misses your criteria, ask Claude to revise specific parts.
  - **VI:** Đọc lại plan. Chưa đạt tiêu chí thì yêu cầu sửa đúng phần còn thiếu.

### Code

- **EN:** Accepting a plan also sets the permission mode: ask before each edit, or run more autonomously.
  - **VI:** Khi duyệt plan, lựa chọn "Yes" nào bạn bấm cũng quyết định chế độ quyền: hỏi từng lần sửa, hoặc tự chạy.
- **EN:** **Define success criteria** so Claude knows what "correct" looks like.
  - **VI:** **Nêu tiêu chí thành công** để Claude biết thế nào là "đúng".
- **EN:** **Add tools** that close the feedback loop, such as Claude in Chrome for testing web UIs.
  - **VI:** **Thêm công cụ** để Claude tự kiểm tra, ví dụ extension Claude in Chrome để thử giao diện web.
- **EN:** **Include a test suite**, and make sure the tests are trustworthy to avoid false positives.
  - **VI:** **Có bộ test** để Claude tự đối chiếu. Test do Claude viết cũng được, nhưng phải kiểm tra độ tin cậy kẻo "xanh giả".
- **EN:** If a problem keeps recurring, have Claude record the fix in CLAUDE.md.
  - **VI:** Lỗi lặp đi lặp lại thì bảo Claude ghi cách xử lý vào CLAUDE.md.

### Commit

- **EN:** Before committing, let a code-reviewer subagent look with fresh eyes, then have Claude write a commit message in your style.
  - **VI:** Trước khi commit, cho subagent review bằng "cặp mắt mới" (không mang định kiến của phiên chính), rồi nhờ Claude viết commit message theo phong cách của bạn.

**Recap**

- **EN:** Explore gives context, Plan defines success, Code iterates, Commit reviews and ships.
  - **VI:** Explore lấy ngữ cảnh → Plan đặt thước đo → Code lặp đến khi đạt → Commit sau khi review.

---

<a id="b06"></a>

## 6. Context management — Quản lý ngữ cảnh

- **EN:** Everything takes up context: files read, commands run, tool results, and your messages.
  - **VI:** Mọi thứ đều chiếm context: file đã đọc, lệnh đã chạy, kết quả tool, tin nhắn của bạn.
- **EN:** Auto-compaction summarizes key details and drops unneeded tool results, but details can be lost.
  - **VI:** **Compaction** tự động giữ ý chính, bỏ kết quả tool thừa, nhưng **có thể mất chi tiết**. Một số model compact khá sớm trước khi đầy.

### Commands — Các lệnh

| Lệnh | EN | VI — dùng khi nào |
|---|---|---|
| `/compact` | Summarize and keep going | Đang làm **cùng một tính năng**, sắp đầy context |
| `/clear` | Start over with no history | Bắt đầu **việc mới**, tránh bị hội thoại cũ làm lệch |
| `/context` | Show what uses the space | Xem dung lượng và thứ gì chiếm nhiều nhất |
| `/autocompact` | See when compaction starts | Xem ngưỡng tự compact |

- **EN:** Put things Claude should remember across sessions into CLAUDE.md.
  - **VI:** Điều cần nhớ qua nhiều phiên thì ghi vào **CLAUDE.md**.

### Saving context — Tiết kiệm context

- **EN:** **Be specific.** A vague prompt looks small but costs more, because Claude has to explore more.
  - **VI:** **Nói cụ thể.** Prompt mơ hồ trông ngắn nhưng tốn hơn, vì Claude phải tự mò mẫm nhiều.
- **EN:** **Manage MCP servers.** Each connected server takes some space; turn off unrelated ones.
  - **VI:** **Quản lý MCP server.** Server nào cũng chiếm một ít; tắt cái không liên quan.
- **EN:** **Use subagents** when you only need the answer; they work in their own context and return a summary.
  - **VI:** **Dùng subagent** khi chỉ cần đáp án (ví dụ "endpoint xác thực nằm ở đâu?"). Chúng làm trong context riêng và trả về tóm tắt.
- **EN:** **Try skills.** Only their name and description load until Claude needs them.
  - **VI:** **Dùng skill.** Chỉ tên và mô tả được nạp cho tới khi Claude cần dùng.

**Recap**

- **EN:** `/compact` summarizes and continues. `/clear` starts over. `/context` shows what uses the space.
  - **VI:** `/compact` gọn lại và làm tiếp. `/clear` làm lại từ đầu. `/context` xem cái gì đang chiếm chỗ.

---

<a id="b07"></a>

## 7. Code review — Review code

- **EN:** Claude's summary can be accurate and still omit changes you care about, and the session that wrote the code is not its best judge.
  - **VI:** Bản tóm tắt của Claude có thể **đúng nhưng vẫn thiếu** thay đổi bạn cần biết. Phiên đã viết code cũng không phải giám khảo tốt nhất.
- **EN:** So check twice: read the diff yourself, then get a review from a clean context.
  - **VI:** Vì vậy kiểm tra hai lần: **tự đọc diff**, rồi **nhờ review từ context sạch**.

### Check 1 — Read the diff

```text
/diff
```

- **EN:** `/diff` shows uncommitted changes and what each turn changed. It relies on git.
  - **VI:** Xem thay đổi chưa commit và từng lượt của Claude đã sửa gì. **Cần dự án dùng git**; chưa có thì nhờ Claude khởi tạo và commit lần đầu.
- **EN:** New untracked files are listed without their lines; open them in your editor.
  - **VI:** File mới chưa `git add` chỉ hiện tên, hãy mở trong editor để đọc.
- **EN:** If the diff opens as a side panel, test files and generated files stay hidden until you click their count line.
  - **VI:** Nếu diff mở thành bảng bên cạnh, **file test và file sinh tự động bị ẩn** cho tới khi bạn bấm vào dòng đếm số file. Đừng quên, vì test bị nới lỏng nằm ở đó.
- **EN:** Not using git? Read the change in your own tool and ask Claude in plain words to review the files it touched. `/rewind` still works.
  - **VI:** Không dùng git thì đọc thay đổi bằng công cụ của bạn và nhờ Claude review bằng lời. `/rewind` vẫn dùng được vì Claude tự theo dõi các lần sửa.

**Ba thứ luôn phải soi:**

| EN | VI |
|---|---|
| Changes you didn't ask for | Thay đổi ngoài yêu cầu (sửa config, viết lại helper) |
| Weakened tests | Test bị skip, xóa, hoặc nới lỏng cho qua |
| New packages and hard-coded values | Thêm dependency, hardcode giá trị hay key |

### Undo — Hoàn tác

- **EN:** `/rewind` (or `Esc` twice on an empty prompt) restores code and conversation.
  - **VI:** Chạy `/rewind` (hoặc nhấn `Esc` hai lần khi ô nhập trống), chọn prompt gây ra thay đổi rồi khôi phục.
- **EN:** It covers Claude's file-editing tools, not files changed only by shell commands. It also reverts later edits to those same files.
  - **VI:** Chỉ hoàn tác file Claude sửa bằng công cụ sửa file. File chỉ bị đổi bởi lệnh shell (ví dụ cài package) **không được khôi phục**. Các chỉnh sửa sau đó (của bạn hoặc của lệnh) trên chính các file ấy **cũng bị hoàn tác**.

### Check 2 — Second opinion

```text
/code-review          # mức mặc định
/code-review low      # chỉ lỗi chắc chắn, ít báo động giả
/code-review high     # quét rộng hơn
```

- **EN:** In the terminal, `/code-review` starts from a clean context and edits nothing unless asked.
  - **VI:** Trong terminal, review chạy với context sạch, chỉ báo cáo, không tự sửa. Có tính vào usage, và mức effort gõ lần cuối được dùng lại.
- **EN:** On desktop and web the review sees the conversation, so run `/clear` first.
  - **VI:** Trên Desktop và web, review thấy cả hội thoại nên hãy `/clear` trước. Thay đổi file vẫn còn, nhưng có thể không rewind được nữa.

### Triage findings — Phân loại phát hiện

| Nhóm | EN | VI |
|---|---|---|
| **Fix now** — Sửa ngay | Real and it matters | Lỗi thật và quan trọng |
| **Ask why** — Hỏi lại | You can't confirm it, or it seems off | Chưa xác nhận được hoặc có vẻ sai; reviewer cũng có thể nhầm |
| **Leave it** — Để sau | Real but small; batch it | Lỗi thật nhưng nhỏ, gom lại xử lý sau |

### Ví dụ (tự soạn): tóm tắt đúng nhưng vẫn phải soi

Yêu cầu: "thêm giới hạn số lần đăng nhập sai". Claude báo: "Đã thêm, mọi test đều qua."

| Trong diff | Vấn đề | Phân loại |
|---|---|---|
| Một test đăng nhập bị thêm `.skip` | "Test qua" vì test không còn chạy | **Fix now** |
| `MAX_ATTEMPTS` viết cứng trong code | Nên đưa vào cấu hình nếu dự án có quy ước đó | **Ask why** |
| Tên biến `cnt` khó đọc | Đúng nhưng nhỏ | **Leave it** |

- **EN:** When asking for a fix, ask for evidence too, such as test output.
  - **VI:** Khi yêu cầu sửa, **đòi bằng chứng** (chạy test và cho xem output). Nếu bản sửa phình to, review lại.
- **EN:** Do both checks when a change is big, risky, or about to be shared.
  - **VI:** Thay đổi một dòng thường chỉ cần liếc diff. Làm đủ hai bước khi thay đổi **lớn, rủi ro, nhạy cảm, hoặc sắp giao cho người khác**.

> `/code-review` khác với **Claude Code Review**, là sản phẩm riêng cho team, tự đăng nhận xét lên pull request GitHub.

**Recap**

- **EN:** Read the diff with `/diff`, get a clean-context opinion with `/code-review`, sort findings into Fix / Ask why / Leave, and ask for evidence with every fix. Repeated issues become a CLAUDE.md rule.
  - **VI:** Đọc `/diff`, review bằng context sạch với `/code-review`, phân loại Sửa / Hỏi / Để sau, đòi bằng chứng cho mỗi bản sửa. Lỗi lặp lại thì ghi quy tắc vào CLAUDE.md.

---

<a id="b08"></a>

## 8. The CLAUDE.md file — File CLAUDE.md

- **EN:** CLAUDE.md gives Claude persistent project memory. It is read automatically at the start of every session.
  - **VI:** CLAUDE.md là **bộ nhớ lâu dài** của dự án, tự được đọc mỗi khi mở phiên. Giống tài liệu onboarding cho codebase.
- **EN:** Without it, Claude must rediscover the project each time and may guess wrong.
  - **VI:** Không có nó, mỗi phiên Claude phải tìm hiểu lại và dễ đoán sai.
- **EN:** If there is no CLAUDE.md or CLAUDE.local.md, Claude Code reads AGENTS.md by default.
  - **VI:** Nếu không có `CLAUDE.md` hay `CLAUDE.local.md` (ở thư mục làm việc và phía trên), mặc định đọc `AGENTS.md`.

### Ví dụ (tự soạn)

```markdown
# Project
API quản lý kho viết bằng FastAPI + PostgreSQL.

# Commands
- Chạy server: `make dev`
- Chạy test: `make test`

# Conventions
- Mọi endpoint mới phải có test
- Không sửa file trong migrations/ đã merge

Xem tổng quan ở @README.md
```

### Hierarchy — Phân cấp

| Level | EN | VI |
|---|---|---|
| **Project** | Project root, shared with the team via version control | Ở gốc dự án, commit để cả team dùng chung |
| **User** | Your config folder (`~/.claude/CLAUDE.md`), applies to all your projects | Nằm trong thư mục cấu hình, chỉ của bạn, áp dụng mọi dự án; ghi sở thích cá nhân |

### Tips — Mẹo

- **EN:** When you keep correcting Claude, ask it to save that rule.
  - **VI:** Phải nhắc Claude cùng một điều nhiều lần thì bảo nó ghi vào file.
- **EN:** Import docs with `@path`, but only what every session needs.
  - **VI:** Dùng `@đường-dẫn` để nhúng tài liệu. File được nạp **mọi phiên**, nên chỉ nhúng thứ luôn cần.
- **EN:** Consider starting without one, see where you keep correcting, then run `/init` and trim the result.
  - **VI:** Khóa học khuyên khởi đầu không có file để biết Claude hay sai ở đâu. Khi sẵn sàng, chạy `/init` để sinh tự động rồi **cắt bớt** dòng thừa.

**Recap**

- **EN:** Start with your stack, preferences and commands, build from there, and keep it short.
  - **VI:** Bắt đầu từ stack, sở thích, lệnh. Bổ sung dần và giữ gọn.

---

<a id="b09"></a>

## 9. Subagents — Agent phụ

- **EN:** Claude delegates tasks to subagents. Each works in its own isolated context window and can run in parallel.
  - **VI:** Claude giao việc cho subagent. Mỗi cái có **context riêng, tách biệt**, có thể chạy song song.
- **EN:** You get the answer without the whole exploration cluttering the main context.
  - **VI:** Bạn nhận kết quả mà context chính không bị đầy bởi quá trình tìm kiếm.

```text
Main agent ──giao việc──▶ Subagent (context riêng: đọc, tìm, thử)
Main agent ◀──tóm tắt─── Subagent
```

### What it receives and returns — Nhận gì, trả gì

- **EN:** A subagent gets its own system prompt plus a task description written by the parent agent. It usually also loads your CLAUDE.md files, a git status snapshot, and preloaded skills.
  - **VI:** Subagent nhận **system prompt** riêng và **mô tả nhiệm vụ** do agent chính viết. Thường còn nạp thêm CLAUDE.md, ảnh chụp git status và các skill nạp sẵn.
- **EN:** Only a summary returns to the main thread; the rest is saved in a separate transcript file.
  - **VI:** Chỉ bản tóm tắt quay về phiên chính; phần còn lại lưu trong transcript riêng.
- **EN:** Trade-off: the main agent doesn't see how the subagent reached its conclusion.
  - **VI:** **Đánh đổi:** phiên chính không thấy subagent đi tới kết luận bằng cách nào và còn phát hiện gì dọc đường.

### Built-in subagents — Subagent có sẵn

| Subagent | EN | VI |
|---|---|---|
| **General-purpose** | Multi-step tasks needing exploration and action | Việc nhiều bước, vừa tìm hiểu vừa hành động |
| **Explore** | Fast codebase search | Tìm kiếm nhanh trong codebase |
| **Plan** | Research during plan mode before presenting a plan | Nghiên cứu codebase trong plan mode trước khi đưa kế hoạch |

### Creating one — Tạo subagent

- **EN:** A subagent is a Markdown file with YAML frontmatter. The easiest way is to ask Claude to generate it.
  - **VI:** Là file Markdown có **YAML frontmatter** (name, description) và prompt. Cách dễ nhất là nhờ Claude tạo. `description` giúp Claude biết khi nào nên gọi.

| Vị trí | Phạm vi |
|---|---|
| `.claude/agents/` | Dự án hiện tại |
| `~/.claude/agents/` | Mọi dự án của bạn |

```text
Tạo subagent "test-writer" trong .claude/agents/, chuyên viết unit test cho code mới.
```

> Không thấy subagent mới thì khởi động lại Claude Code.

### Customization — Tùy biến

- **EN:** Persistent memory lets a subagent remember across conversations.
  - **VI:** **Persistent memory**: nhớ qua nhiều phiên, hữu ích khi dùng thường xuyên cho cùng dự án.
- **EN:** Skills can be preloaded with the `skills` key, and are then loaded in full.
  - **VI:** Nạp sẵn skill bằng khóa `skills`. Khác với phiên chính, **toàn bộ** nội dung skill được đưa vào context.

**Recap**

- **EN:** Need the answer but not the journey? Delegate it to a subagent.
  - **VI:** Cần đáp án, không cần hành trình thì giao cho subagent.

---

<a id="b10"></a>

## 10. Skills — Kỹ năng

> Bài này chủ yếu là video (xem transcript trên [trang bài học](https://academy.claude.com/courses/claude-code-101/skills)). Một vài chi tiết lấy thêm từ tài liệu chính thức [Extend Claude with skills](https://code.claude.com/docs/en/skills).

- **EN (khóa học):** Custom commands have been merged into skills. You can type `/name`, and Claude can also run one when it fits the situation.
  - **VI:** Custom command nay đã gộp vào skills. Bạn gõ `/tên` để gọi, và Claude cũng tự dùng khi thấy phù hợp.
- **EN (khóa học):** Add `disable-model-invocation: true` to stop Claude from running it on its own.
  - **VI:** Thêm dòng này vào frontmatter nếu chỉ muốn **bạn** được gọi.
- **EN:** A skill is a `SKILL.md` file with instructions that extends what Claude can do.
  - **VI:** Skill là file `SKILL.md` chứa hướng dẫn, mở rộng khả năng của Claude.
- **EN:** Create one when you keep pasting the same checklist or procedure.
  - **VI:** Tạo skill khi bạn cứ phải dán lại cùng một checklist hay quy trình, hoặc một mục trong CLAUDE.md đã thành "quy trình" chứ không còn là "sự thật".
- **EN:** A skill's body loads only when used, so long reference material is cheap.
  - **VI:** Nội dung chỉ được nạp **khi dùng**, nên tài liệu dài gần như không tốn context lúc chưa cần.
- **EN (khóa học):** Claude matches your request against skill **descriptions** to decide which to use.
  - **VI:** Claude so yêu cầu của bạn với **description** của các skill để quyết định dùng cái nào. Description viết mơ hồ thì skill khó được gọi đúng lúc.
- **EN (khóa học):** Personal skills hold your own preferences; project skills hold team standards and come with the repo.
  - **VI:** Skill cá nhân chứa sở thích của bạn (kiểu commit message, cách giải thích code); skill dự án chứa chuẩn chung của team, ai clone repo cũng có.

### Cấu trúc (ví dụ tự soạn): `.claude/skills/release-notes/SKILL.md`

```markdown
---
description: Viết release notes từ các commit gần đây. Dùng khi người dùng hỏi về release.
---

1. Đọc các commit từ tag gần nhất.
2. Nhóm thành Tính năng, Sửa lỗi, Thay đổi phá vỡ.
3. Viết ngắn gọn cho người dùng cuối.
```

| Vị trí | Phạm vi |
|---|---|
| `~/.claude/skills/<tên>/SKILL.md` | Mọi dự án trên máy bạn |
| `.claude/skills/<tên>/SKILL.md` | Repo này; commit để chia sẻ |
| `<plugin>/skills/<tên>/SKILL.md` | Nơi plugin được bật |

### CLAUDE.md vs Skill vs Subagent

| | Nạp khi nào | Dùng cho |
|---|---|---|
| **CLAUDE.md** | Mọi phiên | Sự thật và quy ước luôn cần |
| **Skill** | Khi được dùng | Quy trình, tài liệu tham khảo |
| **Subagent** | Khi được giao việc, context riêng | Việc nặng, chỉ cần kết quả |

**Recap**

- **EN:** If you keep explaining the same procedure, turn it into a skill.
  - **VI:** Lặp lại cùng một quy trình thì đóng gói thành skill.

---

<a id="b11"></a>

## 11. MCP — Model Context Protocol

- **EN:** MCP is an open standard connecting Claude Code to external tools and data.
  - **VI:** MCP là **chuẩn mở** để nối Claude Code với công cụ và nguồn dữ liệu bên ngoài.
- **EN:** Much of your context lives outside the codebase, in databases, apps, or repositories.
  - **VI:** Nhiều thông tin nằm ngoài codebase (database, app công việc, repo công khai). MCP là cầu nối.
- **EN:** Examples: a Linear server for issue details, or Context7 for up-to-date docs.
  - **VI:** Ví dụ: MCP của Linear để lấy chi tiết issue; Context7 để lấy tài liệu thư viện mới nhất.

### Adding servers — Thêm server

```bash
# (bổ sung) server HTTP từ xa
claude mcp add --transport http linear https://mcp.linear.app/mcp

# (bổ sung) server stdio chạy trên máy bạn; lệnh khởi động đặt sau dấu --
claude mcp add context7 -- npx -y @upstash/context7-mcp

# thêm cho cả team: ghi vào .mcp.json
claude mcp add --scope project --transport http linear https://mcp.linear.app/mcp
```

```text
/mcp                 # xem trạng thái, tắt server trong phiên
```

| Loại | EN | VI |
|---|---|---|
| **HTTP** | Remote services | Dịch vụ từ xa, nhà cung cấp host, kết nối qua mạng |
| **Stdio** | Local processes | Tiến trình chạy trên máy bạn |

> **Bảo mật:** chỉ thêm server bạn tin tưởng, vì server có thể khiến Claude chạy code.

### Scopes — Phạm vi

| Scope | EN | VI |
|---|---|---|
| **Local** | Current project, only you | Dự án hiện tại, riêng bạn |
| **User** | All your projects | Mọi dự án của bạn |
| **Project** | Shared via `.mcp.json` | Commit `.mcp.json` để cả team có cùng server |

### Context cost — Chi phí context

- **EN:** Tool search is on by default: only tool names and server instructions load at start.
  - **VI:** **Tool search** bật sẵn: đầu phiên chỉ nạp tên tool và chỉ dẫn của server; định nghĩa đầy đủ nạp khi cần.
- **EN:** If a CLI exists (`gh`, `aws`), it is more context-efficient.
  - **VI:** Có CLI tương đương thì ưu tiên CLI, đỡ tốn context.
- **EN:** Pair an MCP server with a skill that teaches Claude how to use its tools well.
  - **VI:** Ghép MCP (cung cấp **khả năng**) với skill (dạy **cách dùng**).

**Recap**

- **EN:** Add servers with `claude mcp add`, share them through `.mcp.json`, and disable the ones you don't use.
  - **VI:** Thêm server bằng `claude mcp add`, chia sẻ qua `.mcp.json`, tắt server không dùng.

---

<a id="b12"></a>

## 12. Hooks — Móc sự kiện

- **EN:** Hooks run commands at set points in Claude Code's lifecycle. They are **deterministic**.
  - **VI:** Hook chạy lệnh tại các thời điểm xác định trong vòng đời. Tính **tất định**: đã cấu hình thì sự kiện xảy ra là chạy.
- **EN:** An instruction in CLAUDE.md is usually followed; a hook does not depend on Claude remembering.
  - **VI:** Dặn trong CLAUDE.md thì *thường* được làm theo; hook thì không phụ thuộc trí nhớ của Claude.
- **EN:** Uses: auto-format, command logging, blocking dangerous actions, notifications.
  - **VI:** Dùng để: tự format, ghi log lệnh, chặn thao tác nguy hiểm, gửi thông báo.

### Events — Sự kiện thường dùng

| Event | VI — chạy khi nào |
|---|---|
| `PreToolUse` | Trước khi gọi tool |
| `PostToolUse` | Sau khi tool chạy **thành công** |
| `PostToolUseFailure` | Sau khi tool **thất bại** |
| `UserPromptSubmit` | Khi bạn gửi prompt, trước khi Claude xử lý |
| `Stop` | Khi Claude trả lời xong |
| `Notification` | Khi Claude gửi thông báo |

- **EN:** Configure them in `settings.json` with an event, an optional matcher, and a command. `/hooks` only lists them.
  - **VI:** Cấu hình bằng cách sửa `settings.json`: sự kiện, **matcher** (lọc tool, không bắt buộc), lệnh. `/hooks` chỉ để xem (read-only).

### Ví dụ (tự soạn): format file Python sau khi sửa

Đặt trong `.claude/settings.json` (cần `jq` và `black`, chạy bằng shell kiểu bash):

```json
{
  "hooks": {
    "PostToolUse": [
      {
        "matcher": "Edit|Write",
        "hooks": [
          {
            "type": "command",
            "command": "f=$(jq -r '.tool_input.file_path'); case \"$f\" in *.py) black \"$f\" ;; esac"
          }
        ]
      }
    ]
  }
}
```

> File bị sửa bằng lệnh shell (như `sed`) **không** kích hoạt hook matcher `Edit|Write`.

### Blocking with PreToolUse — Chặn hành động

Hook nhận tên tool và input dạng JSON qua **stdin**.

| Exit code | EN | VI |
|---|---|---|
| `0` | Proceed | Cho chạy bình thường |
| `2` | Block; stderr goes back to Claude | **Chặn**; thông báo lỗi gửi lại Claude để nó điều chỉnh |
| Khác | Non-blocking error | Báo lỗi cho bạn nhưng **không chặn** |

> Bẫy hay nhớ nhầm: muốn chặn phải là **exit 2**, không phải exit 1.

### Sharing — Chia sẻ với team

- **EN:** Project hooks in `.claude/settings.json` can be committed. Use `CLAUDE_PROJECT_DIR` to reference scripts.
  - **VI:** Commit file để cả team dùng chung. Trỏ tới script bằng biến `CLAUDE_PROJECT_DIR` để vẫn đúng khi Claude đổi thư mục.
- **EN:** Start sessions at the project root, or project settings may be silently skipped.
  - **VI:** Trong terminal, hãy mở phiên ở **thư mục gốc** dự án. Claude Code không tìm settings ở thư mục cha, nên hook có thể bị bỏ qua mà không cảnh báo.

**Recap**

- **EN:** If something must happen every time, don't put it in a prompt; put it in a hook.
  - **VI:** Việc **bắt buộc** phải xảy ra thì dùng hook, đừng chỉ viết trong prompt.

---

<a id="cheatsheet"></a>

## Cheat sheet — Lệnh và phím tắt

| Lệnh / Phím | Công dụng | Bài |
|---|---|---|
| `claude` | Mở Claude Code tại thư mục hiện tại | 3 |
| `claude --permission-mode plan` | Mở ở plan mode | 4 |
| `Shift+Tab` | Chuyển permission mode | 4 |
| `Ctrl/Cmd+Shift+P` | Command palette trong VS Code | 3 |
| `/compact` | Tóm tắt context, làm tiếp | 6 |
| `/clear` | Xóa hội thoại, bắt đầu mới | 6 |
| `/context` | Xem context đang dùng | 6 |
| `/autocompact` | Xem ngưỡng tự compact | 6 |
| `/diff` | Xem thay đổi | 7 |
| `/code-review [low\|high]` | Review code | 7 |
| `/rewind` hoặc `Esc Esc` | Hoàn tác | 7 |
| `/init` | Sinh CLAUDE.md | 8 |
| `@file` | Nhúng file vào CLAUDE.md | 8 |
| `claude mcp add` | Thêm MCP server | 11 |
| `/mcp` | Quản lý MCP server | 11 |
| `/hooks` | Xem hook đã cấu hình | 12 |

### Chọn công cụ nào?

| Bạn cần | Dùng |
|---|---|
| Claude luôn biết quy ước dự án | CLAUDE.md |
| Quy trình lặp lại, nạp khi cần | Skill |
| Việc tốn context, chỉ cần kết quả | Subagent |
| Truy cập dịch vụ / dữ liệu ngoài | MCP |
| Bảo đảm việc gì đó luôn xảy ra hoặc bị chặn | Hook |

---

<a id="pairs"></a>

## Confusing pairs — Các cặp dễ nhầm

| Cặp | EN | VI |
|---|---|---|
| `/compact` vs `/clear` | Summarize and continue vs start empty | Tóm tắt rồi làm tiếp / xóa sạch để làm việc mới |
| `/context` vs `/autocompact` | What fills the window vs when compaction starts | Cái gì đang chiếm chỗ / khi nào tự compact |
| `/diff` vs `/code-review` | You read the change vs Claude reviews it | Bạn tự đọc / Claude review |
| `/code-review` vs Claude Code Review | Command in your session vs team product on GitHub PRs | Lệnh trong phiên của bạn / sản phẩm cho team, nhận xét trên pull request |
| Accept edits vs Auto | Auto-approves edits and file commands vs a classifier screens actions | Tự duyệt sửa file và lệnh file / bộ phân loại kiểm tra hành động |
| Plan mode vs Explore subagent | Plan a change vs get an overview | Lập kế hoạch để sửa / chỉ để hiểu codebase |
| CLAUDE.md vs Hook | Usually followed vs always runs | Thường được làm theo / chắc chắn chạy |
| Skill vs Subagent | Instructions loaded into a context vs a separate context doing work | Hướng dẫn được nạp khi cần / một context riêng đi làm việc |
| MCP vs Skill | Gives the ability vs teaches how to use it | Cung cấp khả năng / dạy cách dùng |
| Exit `1` vs exit `2` in `PreToolUse` | Reports an error vs blocks | Chỉ báo lỗi / chặn |
| `PostToolUse` vs `PostToolUseFailure` | After success vs after failure | Sau khi thành công / sau khi thất bại |

---

<a id="glossary"></a>

## Glossary — Bảng thuật ngữ

| English | Tiếng Việt | Giải thích ngắn |
|---|---|---|
| Agent | Tác tử | LLM chạy vòng lặp, biết hành động để đạt mục tiêu |
| Agentic loop | Vòng lặp tác tử | Thu thập → hành động → kiểm chứng |
| Codebase | Mã nguồn dự án | Toàn bộ code của dự án |
| Context window | Cửa sổ ngữ cảnh | Trí nhớ làm việc có giới hạn |
| Compaction | Nén ngữ cảnh | Tóm tắt để lấy lại chỗ trống |
| Tool | Công cụ | Khả năng hành động: đọc file, chạy lệnh |
| Permission mode | Chế độ quyền | Mức tự chủ của Claude |
| Classifier | Bộ phân loại | Kiểm tra an toàn trong auto mode |
| Diff | Phần khác biệt | Dòng thêm và xóa |
| Commit | Ghi nhận thay đổi | Lưu một mốc trong git |
| Over-engineer | Làm quá phức tạp | Giải pháp cầu kỳ hơn cần thiết |
| False positive | Báo đúng giả | Test qua dù code sai |
| Frontmatter | Phần khai báo đầu file | Khối YAML giữa hai dòng `---` |
| Deterministic | Tất định | Cùng sự kiện thì luôn chạy |
| Matcher | Bộ lọc | Chọn tool nào kích hoạt hook |
| Scope | Phạm vi | Ai và ở đâu dùng được |
| Stdin / stderr | Đầu vào chuẩn / luồng lỗi | Kênh trao đổi của hook |
| System prompt | Chỉ dẫn hệ thống | Hướng dẫn nền định hình cách một agent làm việc |
| Transcript | Bản ghi phiên | Toàn bộ diễn biến hội thoại được lưu lại |
| Surface | Môi trường sử dụng | Terminal, IDE, Desktop, web |
| Course-correct | Chỉnh hướng | Sửa hướng đi của Claude giữa chừng |

---

<a id="selftest"></a>

## Self-test — Câu hỏi tự kiểm tra

> Tự soạn để ôn tập.

**1. What makes Claude Code different from Claude.ai?** — Khác biệt chính?

<details><summary>Đáp án</summary>

It is an agent with direct access to files and the terminal. — Là agent, truy cập trực tiếp file và terminal.
</details>

**2. What are the steps of the agentic loop?** — Các bước của vòng lặp agent?

<details><summary>Đáp án</summary>

Gather context → take action → verify → repeat until done. — Thu thập ngữ cảnh → hành động → kiểm chứng → lặp đến khi đạt.
</details>

**3. Which key cycles permission modes?** — Phím nào đổi chế độ quyền?

<details><summary>Đáp án</summary>

`Shift+Tab`.
</details>

**4. What are the four workflow steps, and where is it cheapest to course-correct?** — Bốn bước, và sửa hướng lúc nào rẻ nhất?

<details><summary>Đáp án</summary>

Explore → Plan → Code → Commit; at the plan stage. — Ở bước Plan, trước khi viết code.
</details>

**5. You're still on the same feature and context is nearly full. `/compact` or `/clear`?**

<details><summary>Đáp án</summary>

`/compact`. Use `/clear` for new work. — `/clear` dành cho việc mới.
</details>

**6. Why review from a clean context?** — Vì sao review bằng context sạch?

<details><summary>Đáp án</summary>

The writing session carries its own assumptions. — Phiên viết code mang sẵn giả định của nó.
</details>

**7. Does `/rewind` undo a package installed by a shell command?**

<details><summary>Đáp án</summary>

No, it doesn't roll back files changed only by shell commands. — Không.
</details>

**8. Where should a rule you keep repeating go?** — Quy tắc hay phải nhắc nên để đâu?

<details><summary>Đáp án</summary>

CLAUDE.md. Use a hook if it must be guaranteed. — CLAUDE.md; nếu bắt buộc thì dùng hook.
</details>

**9. Why do subagents save context?** — Vì sao subagent tiết kiệm context?

<details><summary>Đáp án</summary>

They work in their own window and return only a summary. — Làm trong context riêng, chỉ trả tóm tắt.
</details>

**10. When is a skill's body loaded?** — Nội dung skill được nạp khi nào?

<details><summary>Đáp án</summary>

Only when used (but in full when preloaded into a subagent). — Khi được dùng; riêng skill nạp sẵn cho subagent thì nạp toàn bộ.
</details>

**11. How do you share MCP servers with your team?** — Chia sẻ MCP server thế nào?

<details><summary>Đáp án</summary>

Project scope with a committed `.mcp.json`. — Scope Project, commit `.mcp.json`.
</details>

**12. Which exit code blocks a tool call in `PreToolUse`?**

<details><summary>Đáp án</summary>

`2`.
</details>

### Scenario questions — Câu hỏi tình huống

**13. Which permission mode do new terminal and VS Code sessions start in?** — Phiên terminal và VS Code mới mặc định ở chế độ nào?

<details><summary>Đáp án</summary>

Auto mode, unless a setting picks another mode or it is unavailable. — Auto mode, trừ khi settings chọn khác hoặc không khả dụng.
</details>

**14. In Accept edits mode on your computer, does `npm test` run without asking?** — Ở Accept edits trên máy bạn, `npm test` có chạy không hỏi?

<details><summary>Đáp án</summary>

Not by default. Only edits and common filesystem commands such as `mkdir`, `cp`, `rm` are auto-approved. — Mặc định là không. Chỉ sửa file và lệnh file phổ biến được tự duyệt.
</details>

**15. Does plan mode guarantee that no file changes?** — Plan mode có bảo đảm không file nào bị đổi?

<details><summary>Đáp án</summary>

No. Commands run while planning can still change files. — Không. Lệnh chạy lúc lập kế hoạch vẫn có thể đổi file.
</details>

**16. Why can a vague prompt cost more context than a detailed one?** — Vì sao prompt mơ hồ có thể tốn context hơn?

<details><summary>Đáp án</summary>

Claude has to explore and reason more to fill the gaps. — Claude phải tự tìm hiểu và suy luận nhiều hơn để bù chỗ thiếu.
</details>

**17. All tests pass after a change. Name two things to check in the diff anyway.** — Test đều qua, vẫn cần soi gì trong diff? Nêu hai điều.

<details><summary>Đáp án</summary>

Skipped or loosened tests; unrequested changes; new packages or hard-coded values (any two). — Test bị skip hoặc nới lỏng; thay đổi ngoài yêu cầu; package mới hoặc giá trị viết cứng.
</details>

**18. In the desktop app, what do you do before `/code-review` for a clean context?** — Trên Desktop, làm gì trước `/code-review` để có context sạch?

<details><summary>Đáp án</summary>

Run `/clear`. File changes stay, but you may not be able to rewind them. — Chạy `/clear`. Thay đổi file vẫn còn nhưng có thể không rewind được nữa.
</details>

**19. Which file is read if a project has AGENTS.md but no CLAUDE.md or CLAUDE.local.md?** — Dự án có AGENTS.md mà không có CLAUDE.md hay CLAUDE.local.md thì đọc gì?

<details><summary>Đáp án</summary>

AGENTS.md, by default. — Mặc định đọc AGENTS.md.
</details>

**20. Name the three built-in subagents mentioned in the course.** — Kể ba subagent có sẵn được khóa học nhắc tới.

<details><summary>Đáp án</summary>

General-purpose, Explore, Plan. — General-purpose, Explore, Plan.
</details>

**21. What is the trade-off of using a subagent?** — Dùng subagent thì đánh đổi điều gì?

<details><summary>Đáp án</summary>

The main agent gets the answer but not how it was found. — Phiên chính có đáp án nhưng không thấy quá trình tìm ra.
</details>

**22. How do you stop Claude from running a skill on its own?** — Làm sao để Claude không tự chạy một skill?

<details><summary>Đáp án</summary>

Add `disable-model-invocation: true` to its frontmatter. — Thêm `disable-model-invocation: true` vào frontmatter.
</details>

**23. Your MCP server is for remote services. HTTP or stdio?** — Server cho dịch vụ từ xa dùng HTTP hay stdio?

<details><summary>Đáp án</summary>

HTTP. Stdio is for local processes. — HTTP. Stdio dành cho tiến trình chạy trên máy.
</details>

**24. Claude edits a file with `sed`. Does your `Edit|Write` hook run?** — Claude sửa file bằng `sed`. Hook `Edit|Write` có chạy không?

<details><summary>Đáp án</summary>

No. The file was changed by a shell command, not by the Edit or Write tool. — Không. File bị đổi bởi lệnh shell, không qua tool Edit hay Write.
</details>

**25. You start Claude Code in a subfolder. What can happen to project hooks?** — Mở Claude Code ở thư mục con thì hook dự án có thể ra sao?

<details><summary>Đáp án</summary>

The project `settings.json` in a parent folder is not found, so hooks are skipped without warning. — Không tìm thấy `settings.json` ở thư mục cha, hook bị bỏ qua mà không cảnh báo.
</details>

---

<a id="practice"></a>

## Practice tasks — Bài thực hành

Làm trên một dự án thử, đã dùng git.

| # | EN | VI | Bài |
|---|---|---|---|
| 1 | Start in plan mode and ask for one small change. Does the plan name the files you expected? | Vào plan mode, yêu cầu một thay đổi nhỏ. Plan có nhắc đúng file bạn nghĩ tới? | 4 |
| 2 | Run `/context`, then `/compact` or `/clear`, then `/context` again | Chạy `/context`, rồi `/compact` hoặc `/clear`, rồi xem lại | 6 |
| 3 | Make a change, read `/diff`, run `/code-review`, sort the findings | Sửa code, đọc `/diff`, chạy `/code-review`, phân loại kết quả | 7 |
| 4 | Run `/init`, cut lines a new teammate wouldn't need, add one rule you keep repeating, and test it in a new session | Chạy `/init`, cắt dòng thừa, thêm một quy tắc hay phải nhắc, thử ở phiên mới | 8 |
| 5 | Ask Claude to create a read-only `code-reviewer` subagent | Nhờ Claude tạo subagent `code-reviewer` chỉ đọc | 9 |
| 6 | Turn a procedure you repeat into a skill | Đóng gói một quy trình hay lặp thành skill | 10 |
| 7 | Add a formatting hook, edit a file, check that it ran | Thêm hook format, sửa một file, kiểm tra hook đã chạy | 12 |

---

<a id="corrections"></a>

## Video corrections — Đính chính so với video

Trang khóa học ghi chú rằng một số video đã cũ. **Hãy theo cột bên phải.**

| Video nói | Hiện tại |
|---|---|
| Mặc định Claude hỏi quyền | Phiên mới trên terminal và VS Code mặc định **auto mode** (trừ khi settings chọn khác hoặc không khả dụng) |
| Mọi lệnh shell đều hỏi quyền | Một số lệnh không hỏi |
| Auto Accept vẫn hỏi trước **mọi** lệnh | Các lệnh file phổ biến (`mkdir`, `cp`, `rm`) chạy không hỏi |
| Plan mode chỉ dùng công cụ chỉ đọc | Không chỉ vậy; lệnh được bộ kiểm tra an toàn duyệt vẫn chạy |
| Bấm "approve" để duyệt plan | Chọn một trong các tùy chọn **"Yes"** |
| Danh sách gói thiếu Ultra và Team | Cả hai đều dùng được Claude Code |
| Compaction bắt đầu khi context đầy | Bắt đầu **trước** đó |
| MCP nạp toàn bộ tool vào context; tool search chỉ bật khi quá 10% | Tool search **bật sẵn**; đầu phiên chỉ nạp tên tool và chỉ dẫn server |
| Slash command chỉ chạy khi bạn gõ | Đã gộp vào skills; Claude cũng tự chạy được |
| Subagent nhận hai đầu vào, hội thoại bị bỏ | Thường nạp nhiều hơn, và hội thoại **được lưu** |
| Hook chạy sau mọi lần sửa file, không ngoại lệ | Chạy khi đúng sự kiện xảy ra; sửa bằng `sed` không kích hoạt hook `Edit\|Write` |
| `PostToolUse` chạy sau khi tool kết thúc | Chỉ chạy khi tool **thành công** |
| Quản lý hook trong menu `/hooks` | Trong terminal, `/hooks` chỉ để xem |

---

## Next steps — Học tiếp

| Khóa / Course | EN | VI |
|---|---|---|
| [Introduction to subagents](https://academy.claude.com/courses/introduction-to-subagents) | Design reliable subagents with limited tools and structured output | Thiết kế subagent tin cậy: giới hạn công cụ, định dạng đầu ra, khi nào nên dùng |
| [Introduction to agent skills](https://academy.claude.com/courses/introduction-to-agent-skills) | Write, organize, share and debug skills | Viết, tổ chức, chia sẻ và gỡ lỗi skill |
| [Claude Code in Action](https://academy.claude.com/courses/claude-code-in-action) | Long hands-off sessions: steer, configure, automate, verify | Phiên chạy dài, ít giám sát: lái hướng, cấu hình, tự động hóa, kiểm chứng |