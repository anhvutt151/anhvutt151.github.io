// Stop hook: nhắc Claude khi chỉ một file trong cặp .md/.html ở course_role_dev có thay đổi chưa commit.
// Mỗi trạng thái chỉ nhắc một lần, để thay đổi chỉ về CSS/JS không bị nhắc lại ở mọi lượt.
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
const git = (...args) => execFileSync('git', args, { cwd: root, encoding: 'utf8' });

let input = {};
try { input = JSON.parse(readFileSync(0, 'utf8')); } catch { /* không có stdin hợp lệ */ }
if (input.stop_hook_active) process.exit(0);

const changed = new Set(
  git('status', '--porcelain', '-z', '--no-renames', '--untracked-files=all', '--', 'course_role_dev')
    .split('\0').filter(Boolean).map(entry => entry.slice(3))
);

const lonely = [...changed].flatMap(file => {
  const ext = file.match(/\.(md|html)$/)?.[1];
  if (!ext) return [];
  const other = file.slice(0, -ext.length) + (ext === 'md' ? 'html' : 'md');
  return !changed.has(other) && existsSync(join(root, other)) ? [{ file, other }] : [];
});
if (!lonely.length) process.exit(0);

const hash = createHash('sha256');
for (const { file } of lonely) {
  hash.update(file);
  const path = join(root, file);
  hash.update(existsSync(path) ? readFileSync(path) : 'deleted');
}
const signature = hash.digest('hex');
const stateFile = resolve(root, git('rev-parse', '--git-path', 'claude-sync-check').trim());
if (existsSync(stateFile) && readFileSync(stateFile, 'utf8') === signature) process.exit(0);
writeFileSync(stateFile, signature);

const list = lonely.map(({ file, other }) => `- ${file} đã đổi, ${other} thì chưa`).join('\n');
console.log(JSON.stringify({
  decision: 'block',
  reason: `Cặp .md/.html có thể đang lệch nhau:\n${list}\n` +
    'Xem git diff. Nếu nội dung thay đổi, cập nhật file còn lại cho khớp. ' +
    'Nếu chỉ đổi CSS/JS/định dạng, hoặc người dùng chỉ muốn sửa một file, đừng sửa thêm; nói ngắn gọn lý do.'
}));
