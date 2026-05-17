/**
 * Sprint 00 - Demo Mode
 *
 * 只生成 1 条样本（P01 职场新人 × S01 诗篇 23:1），让你以最低成本（~$0.10）
 * 验证 AI 内核能不能跑通、输出质量怎么样。
 *
 * 用法:
 *   npm run demo
 *
 * 输出: stdout（直接打印到屏幕）+ output/demo.md
 */

import Anthropic from '@anthropic-ai/sdk';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, '..');

const SYSTEM_PROMPT = readFileSync(join(root, 'prompts/system.md'), 'utf-8');
const personas = JSON.parse(readFileSync(join(root, 'data/personas.json'), 'utf-8'));
const scriptures = JSON.parse(readFileSync(join(root, 'data/scriptures.json'), 'utf-8'));

mkdirSync(join(root, 'output'), { recursive: true });

const persona = personas[0]; // P01 职场新人
const scripture = scriptures[0]; // S01 诗篇 23:1

const userMessage = `今日金句:
${scripture.text}
—— ${scripture.ref}

用户上下文:
- 信仰阶段: ${persona.life_stage}
- 近期情绪: ${persona.recent_moods.join('、')}
- 近期话题: ${persona.recent_topics.join('、')}
- 生活处境: ${persona.life_situation}

请按 System Prompt 的要求生成个性化默想。`;

async function main() {
  console.log('━'.repeat(60));
  console.log('Sprint 00 · DEMO MODE');
  console.log('━'.repeat(60));
  console.log('');
  console.log(`画像: ${persona.name} (${persona.id})`);
  console.log(`  ${persona.life_situation}`);
  console.log('');
  console.log(`金句: ${scripture.text}`);
  console.log(`      —— ${scripture.ref}`);
  console.log('');
  console.log('━'.repeat(60));
  console.log('保罗正在思考...');
  console.log('━'.repeat(60));
  console.log('');

  const client = new Anthropic();
  const t0 = Date.now();

  const stream = client.messages.stream({
    model: 'claude-opus-4-7',
    max_tokens: 2048,
    thinking: { type: 'adaptive' },
    output_config: { effort: 'high' },
    system: [
      {
        type: 'text',
        text: SYSTEM_PROMPT,
        cache_control: { type: 'ephemeral' },
      },
    ],
    messages: [{ role: 'user', content: userMessage }],
  });

  // 实时打印文本
  for await (const event of stream) {
    if (
      event.type === 'content_block_delta' &&
      event.delta.type === 'text_delta'
    ) {
      process.stdout.write(event.delta.text);
    }
  }

  const message = await stream.finalMessage();
  const latencyMs = Date.now() - t0;
  const output = message.content
    .filter((b): b is Anthropic.TextBlock => b.type === 'text')
    .map((b) => b.text)
    .join('\n')
    .trim();

  console.log('\n');
  console.log('━'.repeat(60));
  console.log('元数据');
  console.log('━'.repeat(60));
  console.log(`延迟      : ${(latencyMs / 1000).toFixed(1)} 秒`);
  console.log(`输入 tokens: ${message.usage.input_tokens}`);
  console.log(`  缓存写入 : ${message.usage.cache_creation_input_tokens ?? 0}`);
  console.log(`  缓存读取 : ${message.usage.cache_read_input_tokens ?? 0}`);
  console.log(`输出 tokens: ${message.usage.output_tokens}`);

  const inputCost =
    (message.usage.input_tokens * 5 +
      (message.usage.cache_creation_input_tokens ?? 0) * 6.25 +
      (message.usage.cache_read_input_tokens ?? 0) * 0.5) /
    1_000_000;
  const outputCost = (message.usage.output_tokens * 25) / 1_000_000;
  const total = inputCost + outputCost;

  console.log(`本次成本  : $${total.toFixed(4)} USD`);
  console.log('');
  console.log('━'.repeat(60));
  console.log('保存到: output/demo.md');
  console.log('完整 40 条样本运行: npm run generate');
  console.log('━'.repeat(60));

  // 写文件
  const md = `# Demo · ${persona.name} × ${scripture.ref}

生成时间: ${new Date().toLocaleString('zh-CN')}

## 输入

**金句**: ${scripture.text} —— ${scripture.ref}

**画像**: ${persona.name}
- 信仰阶段: ${persona.life_stage}
- 近期情绪: ${persona.recent_moods.join('、')}
- 近期话题: ${persona.recent_topics.join('、')}
- 生活处境: ${persona.life_situation}

## 输出

${output}

## 元数据

- 延迟: ${(latencyMs / 1000).toFixed(1)} 秒
- 输入 tokens: ${message.usage.input_tokens}（缓存读 ${message.usage.cache_read_input_tokens ?? 0}）
- 输出 tokens: ${message.usage.output_tokens}
- 本次成本: $${total.toFixed(4)} USD
`;
  writeFileSync(join(root, 'output', 'demo.md'), md);
}

main().catch((err) => {
  console.error('\n失败:', err instanceof Error ? err.message : err);
  console.error('\n常见原因:');
  console.error('1. 没有设置 ANTHROPIC_API_KEY，或 .env 文件没加载');
  console.error('2. API key 余额不足（前往 console.anthropic.com 充值）');
  console.error('3. 网络问题');
  process.exit(1);
});
