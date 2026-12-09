// Builds the Fundraiser Playbook copy of the planner at kit/planner/index.html from the already-built index.html.
// It is the same planner with neutral branding, its own saved-plan keys (so it never shares a saved plan
// with the club page on the same site), and one link to the paid kit page at kit/index.html.
// Run after scripts/build.js:  node scripts/build.js && node scripts/build-sideline.js
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
let html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const swap = (from, to, min) => {
  const n = html.split(from).length - 1;
  if (n < min) throw new Error(`expected at least ${min} of "${from}", found ${n}`);
  html = html.split(from).join(to);
};
swap('Edmonds-Woodway Booster Club', 'The Fundraiser Playbook', 3);
swap("'bfp-plan-v1'", "'skp-plan-v1'", 1);
swap("'bfp-last-step-v1'", "'skp-last-step-v1'", 1);
const bar = `<aside aria-label="Fundraiser Kit" style="max-width:720px;margin:24px auto 32px;padding:16px 18px;border:1px solid #d6d2c4;border-left:6px solid #f2b705;border-radius:8px;background:#fffdf7;color:#14213d;font:400 16px/1.5 system-ui,-apple-system,'Segoe UI',sans-serif">
<strong>Decided to run it?</strong> The Fundraiser Kit has the budget planner, sponsor letters and checklists to carry it out.
<a href="../" style="color:#14213d;font-weight:700">See the kit</a>
<span style="display:block;margin-top:8px;font-size:13px;color:#566079">The Fundraiser Playbook is independent and not affiliated with any school or booster organization. <a href="../legal.html" style="color:#566079">Terms, privacy and refunds</a></span></aside>
`;
if (!html.includes('</body>')) throw new Error('no </body>');
html = html.replace('</body>', bar + '</body>');
fs.mkdirSync(path.join(root, 'kit/planner'), { recursive: true });
fs.writeFileSync(path.join(root, 'kit/planner/index.html'), html);
console.log('built kit/planner/index.html', html.length, 'bytes');
