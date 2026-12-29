// PreToolUse hook: chặn git commit có từ claude, opus hoặc sonnet trong message.
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const BANNED = /(?<!\p{L})(claude|opus|sonnet)(?!\p{L})/giu;
const COMMIT = /\bgit(?:\.exe)?\b[^;&|\n]*?\scommit(?![-\w])/i;

let input = {};
try { input = JSON.parse(readFileSync(0, 'utf8')); } catch { process.exit(0); }
const command = input.tool_input?.command ?? '';
const commit = command.match(COMMIT);
if (!commit) process.exit(0);

// Message có thể nằm trước lệnh commit (biến, heredoc), nên xét cả phần đó,
// chỉ bỏ qua đường dẫn của các lệnh git khác, ví dụ `git add CLAUDE.md`.
const before = command.slice(0, commit.index).replace(/\bgit\s+(add|status|diff|rm|mv|restore|reset)\b[^;&|\n]*/gi, '');
const after = command.slice(commit.index + commit[0].length);
let text = `${before}\n${after}`;

// Message đọc từ file: git commit -F <file> / --file=<file>
for (const m of after.matchAll(/(?:^|\s)(?:-\w*F\s*|--file[=\s]\s*)(?:"([^"]+)"|'([^']+)'|([^\s;&|]+))/g)) {
  const path = (m[1] ?? m[2] ?? m[3]).replace(/^\/([a-z])\//i, '$1:/');
  try { text += '\n' + readFileSync(resolve(input.cwd ?? '.', path), 'utf8'); } catch { /* '-' hoặc file chưa có */ }
}

const found = [...new Set([...text.matchAll(BANNED)].map(m => m[1].toLowerCase()))];
if (!found.length) process.exit(0);
console.error(
  `Commit bị chặn: message không được có từ "claude", "opus", "sonnet" (tìm thấy: ${found.join(', ')}). ` +
  'Viết lại message, bỏ cả dòng Co-Authored-By có các từ này. ' +
  'Nếu từ đó chỉ nằm trong đường dẫn, chạy git add ở lệnh riêng rồi commit.'
);
process.exit(2);
