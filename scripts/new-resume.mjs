import { readFileSync, writeFileSync, existsSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, resolve } from 'path';
import readline from 'readline';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = resolve(__dirname, '..');

const PRESETS = [
  { name: '通用', file: 'general.json' },
  { name: '软件工程师', file: 'software-engineer.json' },
  { name: '设计师', file: 'designer.json' },
  { name: '学术/科研', file: 'academic.json' },
  { name: '应届生', file: 'new-grad.json' },
];

const SKELETON_DEFAULTS = {
  header: { name: '', headline: '', contacts: [] },
  richtext: '',
  timeline: [],
  tags: [],
  'rated-list': [],
  'bullet-list': [],
  'key-value': [],
};

function readJson(filePath) {
  return JSON.parse(readFileSync(filePath, 'utf8'));
}

function generateSkeleton(sections) {
  const skeleton = {};
  for (const section of sections) {
    const def = SKELETON_DEFAULTS[section.type];
    skeleton[section.id] = JSON.parse(JSON.stringify(def ?? null));
  }
  return skeleton;
}

// Queue-based input reader: buffers lines so they aren't lost between awaits
function createInputQueue(rl) {
  const lines = [];
  const resolvers = [];
  let closed = false;

  rl.on('line', (line) => {
    if (resolvers.length > 0) {
      resolvers.shift()(line);
    } else {
      lines.push(line);
    }
  });

  rl.on('close', () => {
    closed = true;
    while (resolvers.length > 0) {
      resolvers.shift()('');
    }
  });

  return {
    ask(prompt) {
      process.stdout.write(prompt);
      return new Promise((resolve) => {
        if (lines.length > 0) {
          resolve(lines.shift());
        } else if (closed) {
          resolve('');
        } else {
          resolvers.push(resolve);
        }
      });
    },
  };
}

async function main() {
  const rl = readline.createInterface({ input: process.stdin, terminal: false });
  const input = createInputQueue(rl);

  process.stdout.write('\n请选择简历预设模板：\n\n');
  PRESETS.forEach((p, i) => process.stdout.write(`  ${i + 1}. ${p.name}\n`));
  process.stdout.write('\n');

  let choice;
  while (true) {
    const answer = await input.ask(`请输入序号 (1-${PRESETS.length}): `);
    const n = parseInt(answer, 10);
    if (n >= 1 && n <= PRESETS.length) {
      choice = PRESETS[n - 1];
      break;
    }
    process.stdout.write(`  请输入 1 到 ${PRESETS.length} 之间的数字。\n`);
  }

  const schemaOut = resolve(root, 'resume/schema.json');
  const resumeOut = resolve(root, 'resume/resume.json');

  if (existsSync(schemaOut) || existsSync(resumeOut)) {
    const answer = await input.ask('Files exist. Overwrite? (y/N) ');
    if (answer.trim().toLowerCase() !== 'y') {
      process.stdout.write('已取消。\n');
      rl.close();
      process.exit(0);
    }
  }

  rl.close();

  const presetPath = resolve(root, 'schema/presets', choice.file);
  const presetSchema = readJson(presetPath);

  writeFileSync(schemaOut, JSON.stringify(presetSchema, null, 2) + '\n', 'utf8');

  const skeleton = generateSkeleton(presetSchema.sections);
  writeFileSync(resumeOut, JSON.stringify(skeleton, null, 2) + '\n', 'utf8');

  process.stdout.write('\n✓ 已生成简历文件：\n');
  process.stdout.write(`  resume/schema.json（预设：${choice.name}）\n`);
  process.stdout.write('  resume/resume.json（骨架，请填写内容）\n');
  process.stdout.write('\n运行 npm run dev 开始编辑预览，运行 npm run validate 校验数据。\n\n');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
